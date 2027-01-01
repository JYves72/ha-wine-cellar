"""WebSocket API for Wine Cellar frontend communication."""

from __future__ import annotations

import asyncio
import logging
import re
from datetime import datetime, timezone
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.util import dt as dt_util

from .const import (
    CONF_AI_FALLBACK_ALWAYS,
    CONF_VIVINO_KEEP_PHOTO,
    CONF_CHAMBERING_EQUILIBRATION_HOURS,
    CONF_CHAMBERING_TIME_CONSTANT_MINUTES,
    CONF_CHAMBERING_ROOM_SENSOR,
    CONF_DEFAULT_WINE_TYPE,
    CONF_BOTTLE_SIZES,
    CONF_BOTTLE_SIZES_ENABLED,
    CONF_CARD_BACKGROUND,
    CONF_DISMISSED_ARRANGEMENTS,
    CONF_DISPOSITION_DISPLAY,
    CONF_ENABLE_CIDER,
    CONF_ENABLE_WHISKY,
    CONF_METADATA_CURRENCY,
    CONF_METADATA_LANGUAGE,
    CONF_SERVER_BACKUP_KEEP,
    CONF_QUICK_ADD,
    CONF_SHOW_VINTAGE,
    CONF_SHOW_VIVINO_AWARDS,
    CONF_VIVINO_MODE,
    CONF_VOLUME_UNIT,
    CONF_WINE_HISTORY,
    CONF_WINES,
    DEFAULT_CHAMBERING_EQUILIBRATION_HOURS,
    DEFAULT_CHAMBERING_TIME_CONSTANT_MINUTES,
    DEFAULT_DISPOSITION_DISPLAY,
    DEFAULT_SERVER_BACKUP_KEEP,
    DEFAULT_VIVINO_MODE,
    DEFAULT_WINE_TYPE,
    DISPOSITION_DISPLAY_CHOICES,
    DOMAIN,
    VIVINO_MODE_SYNC,
    SERVER_BACKUP_KEEP_CHOICES,
    SPIRIT_TYPES,
    WINE_TYPES,
)
from . import photos
from .bottle_sizes import (
    STANDARD_SIZE,
    VOLUME_UNITS,
    accepted_sizes_error,
    clean_sizes,
    find_size,
    match_volume,
    price_factor,
    merged_sizes,
    size_id,
    size_name,
)
from .placement_rules import MAX_NOTE, placement_rules_error
from .disposition import (
    clamp_peak_window,
    compute_disposition,
    is_non_vintage_sparkling,
    ready_when_sold,
)
from .locales import CURRENCIES, LANGUAGE_NAMES, match_language
from .vivino import SEARCH_PAGE_FIELDS, _search_significant_words
from .vivino_reconcile import sync_id
from .vivino_profile import PROFILE_CLEAR, async_apply_vivino_profile, holds_vintage_id

_LOGGER = logging.getLogger(__name__)


# Generic wine-domain words carry no identifying signal on their own (two
# completely unrelated wines can both be a "Chateau ... Rouge"), so they're
# excluded before comparing name/winery word overlap.
# Shared with the Vivino search's own relevance check, so both fold accents and
# punctuation and ignore the same generic words.
_significant_words = _search_significant_words


def _get_metadata_language(hass: HomeAssistant) -> str:
    """Return the language for Vivino/AI metadata: chosen, else Home Assistant's."""
    storage = hass.data[DOMAIN]["storage"]
    return match_language(
        storage.settings.get(CONF_METADATA_LANGUAGE) or hass.config.language
    )


def _get_metadata_currency(hass: HomeAssistant) -> str:
    """Return the currency for Vivino/AI price data: chosen, else Home Assistant's."""
    storage = hass.data[DOMAIN]["storage"]
    return storage.settings.get(CONF_METADATA_CURRENCY) or hass.config.currency


def _wine_storage_temp(hass: HomeAssistant, wine: dict[str, Any]) -> float | None:
    """Temperature (°C) of the rack a bottle sits in, if that rack has a reading.

    A hand-typed value or a live sensor, same as the card's badge. Rounded to
    a whole degree so a sensor wobbling by tenths doesn't make the AI's answer
    for the same wine drift from one analysis to the next. None when the
    bottle is unassigned, the rack has no temperature source, or the sensor
    is unavailable.
    """
    storage = hass.data[DOMAIN]["storage"]
    cabinet_id = wine.get("cabinet_id")
    if not cabinet_id:
        return None
    cabinet = next((c for c in storage.cabinets if c.get("id") == cabinet_id), None)
    if not cabinet:
        return None
    source = cabinet.get("temp_sensor_entity_id") or ""
    if source == "manual":
        # Typed in Home Assistant's unit system, like the card shows it.
        raw = cabinet.get("temp_manual_value")
        if raw is not None and hass.config.units.temperature_unit == "°F":
            try:
                raw = (float(raw) - 32) * 5 / 9
            except (TypeError, ValueError):
                return None
    elif source:
        state = hass.states.get(source)
        if state is None:
            return None
        raw = state.state
        try:
            value = float(raw)
        except (TypeError, ValueError):
            return None
        if state.attributes.get("unit_of_measurement") == "°F":
            value = (value - 32) * 5 / 9
        return float(round(value))
    else:
        return None
    try:
        return float(round(float(raw)))
    except (TypeError, ValueError):
        return None


def _wine_storage_since(wine: dict[str, Any]) -> str | None:
    """When the bottle entered its current rack (falls back to when it was added)."""
    return wine.get("location_updated_at") or wine.get("added_at") or None


def _get_vivino_mode(hass: HomeAssistant) -> str:
    """Return the configured Vivino mode (import/sync) from the config entry."""
    entries = hass.config_entries.async_entries(DOMAIN)
    if entries:
        return entries[0].options.get(CONF_VIVINO_MODE, DEFAULT_VIVINO_MODE)
    return DEFAULT_VIVINO_MODE


def _get_chambering_room_sensor(hass: HomeAssistant) -> str:
    """Return the configured chambering-room temperature sensor entity_id."""
    entries = hass.config_entries.async_entries(DOMAIN)
    if entries:
        return entries[0].options.get(CONF_CHAMBERING_ROOM_SENSOR, "")
    return ""


def _get_chambering_time_constant_minutes(hass: HomeAssistant) -> int:
    """Return the configured warm-up estimate, in minutes per °C."""
    entries = hass.config_entries.async_entries(DOMAIN)
    if entries:
        return entries[0].options.get(
            CONF_CHAMBERING_TIME_CONSTANT_MINUTES, DEFAULT_CHAMBERING_TIME_CONSTANT_MINUTES
        )
    return DEFAULT_CHAMBERING_TIME_CONSTANT_MINUTES


def _get_chambering_equilibration_hours(hass: HomeAssistant) -> int:
    """Return how long a bottle must sit in a zone before trusting its sensor."""
    entries = hass.config_entries.async_entries(DOMAIN)
    if entries:
        return entries[0].options.get(
            CONF_CHAMBERING_EQUILIBRATION_HOURS, DEFAULT_CHAMBERING_EQUILIBRATION_HOURS
        )
    return DEFAULT_CHAMBERING_EQUILIBRATION_HOURS


def _is_spirit(wine: dict[str, Any]) -> bool:
    """True for the types Vivino has no data for: whisky and other spirits.

    A spirit query never matches on Vivino, and because Vivino answers every
    query with *something*, the "best match" is a random wine. Every Vivino
    path skips spirits up front; AI enrichment still applies. (Cider is *not*
    skipped: Vivino lists ciders under its own type id 25.)
    """
    return wine.get("type") in SPIRIT_TYPES


def _select_wines(storage: Any, wine_ids: list[str] | None) -> list[dict[str, Any]]:
    """All wines, or just the requested ids, keeping the stored order.

    Unknown ids are ignored rather than treated as an error: the frontend's
    list can be a moment stale, and refreshing the wines that do exist beats
    refusing the whole batch.
    """
    if not wine_ids:
        return list(storage.wines)
    wanted = set(wine_ids)
    return [w for w in storage.wines if w.get("id") in wanted]


async def _vivino_drinking_window(hass: HomeAssistant, wine: dict[str, Any]) -> dict[str, str] | None:
    """Vivino's recommended window for this wine's vintage, if it is tied to Vivino.

    Needs a Vivino id and a numeric vintage. Never raises: an unreachable
    Vivino just means the caller keeps the AI's window.
    """
    vivino = hass.data.get(DOMAIN, {}).get("vivino")
    if not vivino or _is_spirit(wine) or not wine.get("vivino_id"):
        return None
    if is_non_vintage_sparkling(wine):
        return None
    try:
        vintage = int(wine.get("vintage"))
    except (TypeError, ValueError):
        return None
    try:
        if holds_vintage_id(wine):
            lookup = await _lookup_known_vivino_id(vivino, wine, _get_metadata_language(hass))
            if not lookup or not lookup.get("drink_window"):
                return None
            window = {"drink_window": lookup["drink_window"], "drink_by": lookup["drink_by"]}
        else:
            window = await vivino.get_drinking_window(wine["vivino_id"], vintage)
        if window:
            window["drink_window"] = ready_when_sold(wine, window["drink_window"])
        return window
    except Exception as err:  # noqa: BLE001
        _LOGGER.debug("Vivino drinking window failed for wine %s: %s", wine.get("id"), err)
        return None


async def _find_vivino_match(hass: HomeAssistant, wine: dict[str, Any]) -> dict[str, Any] | None:
    """Best trustworthy Vivino match for a wine described by name/winery/vintage."""
    vivino = hass.data.get(DOMAIN, {}).get("vivino")
    if not vivino or _is_spirit(wine):
        return None
    parts = [str(wine[k]) for k in ("winery", "name", "vintage") if wine.get(k)]
    query = " ".join(parts)
    if not query:
        return None
    try:
        vintage = int(wine.get("vintage"))
    except (TypeError, ValueError):
        vintage = None
    results = await vivino.search_wine(
        query, _get_metadata_language(hass), _get_metadata_currency(hass), vintage,
        wine_type=wine.get("type"),
    )
    if not results:
        return None
    lookup = results[0]
    if _is_rejected_match(wine, lookup) or not _vivino_match_is_trustworthy(wine, lookup):
        return None
    return lookup


def _apply_vivino_window(
    updates: dict[str, Any], wine: dict[str, Any], window: dict[str, str] | None
) -> None:
    """Make Vivino's window the wine's window (in place), peak kept inside it."""
    if not window or is_non_vintage_sparkling(wine):
        return
    window = {**window, "drink_window": ready_when_sold(wine, window["drink_window"])}
    updates["drink_window"] = window["drink_window"]
    updates["drink_by"] = window["drink_by"]
    peak = updates.get("peak_window") or wine.get("peak_window") or ""
    if peak:
        clamped = clamp_peak_window(peak, window["drink_window"])
        if clamped != wine.get("peak_window"):
            updates["peak_window"] = clamped
    recomputed = compute_disposition({**wine, **updates})
    if recomputed != wine.get("disposition"):
        updates["disposition"] = recomputed


def _build_ai_updates(
    wine: dict[str, Any],
    result: dict[str, Any],
    currency: str = "USD",
    language: str = "en",
    vivino_window: dict[str, str] | None = None,
) -> dict[str, Any]:
    """Build a wine `updates` dict from a Gemini analyze_single_wine result.

    When `vivino_window` is given it replaces the AI's drink_window/drink_by.

    The estimated price replaces the stored one unless the user locked it
    (`price_locked`), in which case a scan never touches it.
    """
    updates: dict[str, Any] = {}
    if result.get("drink_by"):
        updates["drink_by"] = result["drink_by"]

    # Set AI description if wine has no description, has error text, or the
    # description on file isn't tagged as already being in the language now
    # configured — otherwise a description generated back when the user had
    # a different metadata language selected would linger forever, since
    # it's never "empty". description_language is stamped below whenever
    # description is written, so once a wine has been through this check
    # (tagged with the current language) it's left alone until the language
    # actually changes again. A wine with no tag at all — anything that
    # existed before this check was added — is treated the same as a
    # mismatch: there's no record of what language it's in, so it's safer
    # to refresh it than to assume it already matches.
    cur_desc = wine.get("description", "")
    bad_kw = ("forbidden", "underage", "try searching", "page is blocked")
    has_bad_desc = cur_desc and any(kw in cur_desc.lower() for kw in bad_kw)
    stale_language = bool(cur_desc) and wine.get("description_language") != language
    if result.get("description") and (not cur_desc or has_bad_desc or stale_language):
        updates["description"] = result["description"]
        updates["description_language"] = language

    # Same staleness check for food_pairings, which the AI now also
    # generates (see gemini.py) — needed because Vivino's own food_pairings
    # text is community/taxonomy text that isn't reliably translated
    # either, and ws_refresh_wine tags it "en" for that same reason (see
    # there). Without this, a Vivino refresh's English pairings would
    # never get replaced by a proper AI translation.
    cur_food = wine.get("food_pairings", "")
    stale_food_language = bool(cur_food) and wine.get("food_pairings_language") != language
    if result.get("food_pairings") and (not cur_food or stale_food_language):
        updates["food_pairings"] = result["food_pairings"]
        updates["food_pairings_language"] = language

    ai_ratings: dict[str, int] = {}
    for key in ("rating_ws", "rating_rp", "rating_jd", "rating_ag"):
        val = result.get(key)
        if val and isinstance(val, (int, float)) and 50 <= val <= 100:
            ai_ratings[key] = int(val)
    if ai_ratings:
        updates["ai_ratings"] = ai_ratings

    if result.get("drink_window"):
        updates["drink_window"] = result["drink_window"]

    if result.get("peak_window"):
        updates["peak_window"] = result["peak_window"]

    _apply_vivino_window(updates, wine, vivino_window)

    # disposition is never taken from the AI's own guess directly — it's
    # always re-derived from whatever drink_by/drink_window end up on the
    # wine after this update, the same pure rule the daily/startup recompute
    # uses (see disposition.py). The model doesn't reliably apply that exact
    # rule itself: it can hand back a window like "2026-2030" (which the
    # app's own rule reads as Drink Now for a wine bought in 2026 — today is
    # inside the window) alongside a "Hold" disposition that disagrees with
    # its own window. Recomputing from the merged state closes that gap
    # instead of trusting whichever of the two the model got right. Only
    # included in `updates` when it actually changes, same as everything
    # else here — `ai_updated_at` below means "something changed", and an
    # unconditional recompute would make that always true even when nothing
    # did.
    recomputed = compute_disposition({**wine, **updates})
    if recomputed != wine.get("disposition"):
        updates["disposition"] = recomputed

    est_price = result.get("estimated_price")
    if est_price and isinstance(est_price, (int, float)) and est_price > 0:
        if not wine.get("price_locked"):
            updates["retail_price"] = round(float(est_price), 2)
            updates["retail_price_currency"] = currency

    # "region"/"country" are always overwritten by a manual re-analysis —
    # same precedent as Vivino's own manual refresh for these exact two
    # fields (ws_refresh_wine): a re-run is the user asking for fresh data
    # there, most often specifically because the stored value is wrong
    # (wrong language, too broad/narrow a place name — see gemini.py's
    # region rules). The rest only fill a gap, never override what's
    # already there — that's still the right default for grape_variety/
    # alcohol/serving_temp, which don't have that class of problem.
    for key in ("region", "country"):
        val = result.get(key)
        if val:
            updates[key] = val
    for key in ("grape_variety", "alcohol", "serving_temp"):
        val = result.get(key)
        if val and not wine.get(key):
            updates[key] = val

    return updates


# Fields that describe one physical bottle, not the wine itself — never
# copied to other bottles of the same wine even though everything else
# (description, ratings, photo, tasting profile, etc.) now is. A cellar
# routinely holds several bottles of the same wine (same name + winery +
# vintage), each in its own slot, so this is what lets a Vivino/AI lookup
# on any one of them update the rest instead of having to be repeated per
# bottle. barcode is deliberately NOT here — identical bottles share the
# same product barcode. "notes" (the free-text personal note, distinct
# from the AI tasting profile) is here on purpose: a note like "opened
# for the anniversary" is about one specific bottle, so it only
# propagates when the user explicitly opts in (see propagate_notes below).
_INSTANCE_ONLY_FIELDS = {
    "id", "cabinet_id", "row", "col", "zone", "depth",
    "price", "purchase_date", "gift", "added_at", "notes", "vivino_sync_id",
    "bottle_size",
}

# Another size of the same wine has its own price and its own barcode.
_SIZE_FIELDS = {"retail_price", "retail_price_currency", "price_locked", "barcode"}


def _price_factor(hass: HomeAssistant, wine: dict[str, Any]) -> float:
    """What this bottle's size costs compared with the usual 75 cl one."""
    sizes = hass.data[DOMAIN]["storage"].settings.get(CONF_BOTTLE_SIZES)
    return price_factor(find_size(sizes, wine), wine.get("type"))


def _propagate_to_duplicates(
    storage: Any,
    wine: dict[str, Any],
    updates: dict[str, Any],
    extra_fields: set[str] | None = None,
    respect_price_lock: bool = True,
) -> None:
    """Copy the shared (non-instance) fields of `updates` onto every other
    bottle of the same wine (same name + winery + vintage) in the cellar.

    `extra_fields` opts specific normally-excluded fields back in for this
    call only — used for "notes", which the user must explicitly confirm
    propagating rather than have it happen silently.

    `respect_price_lock` keeps automatic lookups from overwriting the price
    of a bottle the user locked; a manual edit passes False.
    """
    excluded = _INSTANCE_ONLY_FIELDS - (extra_fields or set())
    shared = {k: v for k, v in updates.items() if k not in excluded}
    if not shared:
        return
    name = wine.get("name", "")
    winery = wine.get("winery", "")
    vintage = wine.get("vintage")
    for other in storage.wines:
        if (
            other["id"] != wine["id"]
            and other.get("name") == name
            and other.get("winery") == winery
            and other.get("vintage") == vintage
        ):
            skip: set[str] = set()
            if respect_price_lock and other.get("price_locked"):
                skip |= {"retail_price", "retail_price_currency"}
            if size_id(other) != size_id(wine):
                skip |= _SIZE_FIELDS
            kept = {k: v for k, v in shared.items() if k not in skip}
            if kept:
                storage.update_wine(other["id"], kept)


def _is_rejected_match(wine: dict[str, Any], lookup: dict[str, Any]) -> bool:
    """True when the user already said this Vivino page is not their wine.

    A rejected page would otherwise come straight back at the next search,
    since the same text query ranks it first every time.
    """
    vid = lookup.get("vivino_id")
    return bool(vid) and vid in (wine.get("vivino_rejected_ids") or [])


def _parse_vivino_url(raw: str) -> tuple[int, int | None] | None:
    """Pull the wine id (and the vintage year, if any) out of a Vivino link.

    Accepts a full page link such as
    https://www.vivino.com/fr/piana-del-sole-primitivo/w/12054042?year=2024
    or a bare numeric wine id. Returns None for anything else (short share
    links, other sites, ...) so the caller can report an invalid link.
    """
    raw = (raw or "").strip()
    if raw.isdigit():
        return int(raw), None
    match = re.search(r"vivino\.com/(?:[^?#\s]*/)?w/(\d+)", raw)
    if not match:
        return None
    year_match = re.search(r"[?&]year=(\d{4})", raw)
    return int(match.group(1)), int(year_match.group(1)) if year_match else None


def _vivino_match_is_trustworthy(subject: dict[str, Any], lookup: dict[str, Any]) -> bool:
    """Guard against Vivino's fuzzy search returning an unrelated wine.

    Vivino's text search can rank an unrelated (often pricier) bottle first
    for uncommon/regional wines, and the caller has no other way to tell —
    so compare winery+name against what was actually searched for and
    refuse the match if it shares no distinctive words, rather than
    silently writing another wine's price/rating/description onto this one.

    Also refuses a match whose wine type disagrees with the subject's own
    known type — a producer can sell a red, rosé and white under the exact
    same name (e.g. "Bronzinelle"), so name/winery overlap alone isn't
    enough to tell them apart. Better to report no match at all than to
    confidently apply the wrong variant's photo/description/rating.
    """
    subject_type = subject.get("type")
    lookup_type = lookup.get("type")
    # Cider is exempt: Vivino files many ciders under sparkling/red/white
    # rather than its own bucket, and a cider has no colour variants to tell
    # apart. A cider typed before the "cider" type existed also still reads
    # as sparkling here.
    if (
        subject_type
        and lookup_type
        and subject_type != lookup_type
        and "cider" not in (subject_type, lookup_type)
    ):
        return False
    subject_words = _significant_words(f"{subject.get('winery', '')} {subject.get('name', '')}")
    lookup_words = _significant_words(f"{lookup.get('winery', '')} {lookup.get('name', '')}")
    if not subject_words or not lookup_words:
        return True
    overlap = len(subject_words & lookup_words) / len(subject_words | lookup_words)
    if overlap >= 0.15:
        return True
    # Vivino often appends the appellation to a wine's name ("Le Mourre de la
    # Caille Vacqueyras"), which dilutes the overlap above. If the wine's own
    # name is entirely found in the result and the winery shares a word with
    # it, name and producer agree: it is the same wine.
    name_words = _significant_words(subject.get("name", ""))
    winery_words = _significant_words(subject.get("winery", ""))
    return bool(
        name_words
        and name_words <= lookup_words
        and (not winery_words or winery_words & lookup_words)
    )


def _apply_vivino_facts(
    updates: dict[str, Any], wine: dict[str, Any], lookup: dict[str, Any]
) -> None:
    """Merge Vivino's rating, alcohol and grapes into `updates`, in place.

    A grape list Vivino gives without shares can be incomplete: it only fills
    an empty field.
    """
    for key in ("rating", "ratings_count", "alcohol", "grape_variety"):
        val = lookup.get(key)
        if not val:
            continue
        if key == "grape_variety" and lookup.get("grapes_partial") and wine.get(key):
            continue
        updates[key] = val


def _apply_vivino_text_fields(
    updates: dict[str, Any], wine: dict[str, Any], lookup: dict[str, Any], language: str
) -> None:
    """Merge Vivino's description/food_pairings into `updates`, in place.

    Both are free text that Vivino does not actually translate per
    Accept-Language despite the header sent with every request (confirmed:
    forcing the header does not change the language of either field) — so
    on a refresh in a non-English cellar, blindly taking Vivino's fresh
    value would silently overwrite text the AI already correctly
    translated. When the configured language is English (presumably
    Vivino's own source language) the fresh value always wins, same as
    before; otherwise it only fills a gap. Either way the result is tagged
    "en" so a later AI analysis still detects the mismatch and translates
    it, instead of wrongly assuming it already matches.
    """
    for key, lang_key in (
        ("description", "description_language"),
        ("food_pairings", "food_pairings_language"),
    ):
        val = lookup.get(key)
        if not val:
            continue
        if language == "en" or not wine.get(key):
            updates[key] = val
            updates[lang_key] = "en"


# Racks are described by plain numbers that the storage layer writes wherever
# it is told. A negative or absurd row count is not a shape any cellar has, and
# once written it makes every position calculation nonsense, so it is refused
# at the edge rather than repaired later.
_CABINET_LIMITS = {"rows": (1, 50), "cols": (1, 50), "depth": (1, 20)}

# Where the card puts a rack: after the previous one if there is room, always
# at the start of a new line, or alone on a full-width line.
_CABINET_LAYOUTS = ("auto", "new_line", "full_width")


def _cabinet_shape_error(fields: dict[str, Any]) -> str | None:
    """Say what is wrong with a cabinet's dimensions, or None if nothing is."""
    for key, (low, high) in _CABINET_LIMITS.items():
        if key not in fields or fields[key] is None:
            continue
        value = fields[key]
        if isinstance(value, bool) or not isinstance(value, int):
            return f"{key} must be a whole number"
        if not low <= value <= high:
            return f"{key} must be between {low} and {high}"

    layout = fields.get("layout")
    if layout is not None and layout not in _CABINET_LAYOUTS:
        return f"layout must be one of {', '.join(_CABINET_LAYOUTS)}"

    if problem := accepted_sizes_error(fields.get("accepted_sizes")):
        return problem
    if problem := placement_rules_error(fields.get("placement_rules")):
        return problem

    row_cols = fields.get("row_cols")
    if row_cols is not None:
        if not isinstance(row_cols, list) or len(row_cols) > _CABINET_LIMITS["rows"][1]:
            return "row_cols must be a list with one entry per row"
        low, high = _CABINET_LIMITS["cols"]
        for n in row_cols:
            if n is None:
                # A full row, as the original integration writes it.
                continue
            if isinstance(n, bool) or not isinstance(n, int) or not low <= n <= high:
                return f"each row's slot count must be between {low} and {high}"

    rows = fields.get("storage_rows")
    if rows is not None:
        if not isinstance(rows, list):
            return "storage_rows must be a list"
        for entry in rows:
            if not isinstance(entry, dict):
                return "each storage row must be an object"
            row = entry.get("row")
            if isinstance(row, bool) or not isinstance(row, int) or row < 0:
                return "each storage row needs a row index of 0 or more"
            if problem := accepted_sizes_error(entry.get("accepted_sizes")):
                return problem
            if problem := placement_rules_error(entry.get("placement_rules")):
                return problem
            capacity = entry.get("capacity")
            if capacity is not None and (
                isinstance(capacity, bool) or not isinstance(capacity, int) or capacity < 0
            ):
                return "a storage row's capacity cannot be negative"
            boxes = entry.get("boxes")
            if boxes is not None:
                if not isinstance(boxes, list) or any(
                    isinstance(b, bool) or not isinstance(b, int) or b < 0 for b in boxes
                ):
                    return "box sizes must be whole numbers of 0 or more"
            shelf_levels = entry.get("shelf_levels")
            if shelf_levels is not None:
                if not isinstance(shelf_levels, list) or any(
                    not isinstance(level, dict)
                    or any(
                        isinstance(level.get(lane), bool) or not isinstance(level.get(lane, 0), int) or level.get(lane, 0) < 0
                        for lane in ("front", "back")
                    )
                    for level in shelf_levels
                ):
                    return "shelf levels must have whole-number front/back counts of 0 or more"
            stepped_levels = entry.get("stepped_levels")
            if stepped_levels is not None:
                if not isinstance(stepped_levels, list) or any(
                    isinstance(n, bool) or not isinstance(n, int) or n < 0
                    for n in stepped_levels
                ):
                    return "stepped levels must be whole numbers of 0 or more"
    return None


def _keeps_vivino_id(wine: dict[str, Any]) -> bool:
    """An account-synced bottle's id is what matches it to the Vivino cellar.

    It is a vintage id; a refresh must not swap it for the wine id.
    """
    return bool(wine.get("vivino_id")) and holds_vintage_id(wine)


async def _lookup_known_vivino_id(
    vivino: Any, wine: dict[str, Any], language: str
) -> dict[str, Any] | None:
    """Look a wine up by the ``vivino_id`` it already has, and verify it.

    ``vivino_id`` holds a wine id for bottles matched by search, but a
    *vintage* id for bottles imported by the account sync. The two id spaces
    overlap: vintage 1213615 is a Monial Champagne, wine 1213615 a Montresor
    Recioto. So the id is read as what the bottle's origin says it is, the
    result is checked like a search result, and the other reading is tried
    when it is not this wine. None means "fall back to search".
    """
    vid = wine.get("vivino_id")
    if not vid:
        return None
    lookups = [vivino.get_wine_by_id, vivino.get_wine_by_vintage_id]
    if holds_vintage_id(wine):
        lookups.reverse()
    for get in lookups:
        lookup = await get(vid, wine.get("vintage"), language)
        if lookup and _vivino_match_is_trustworthy(wine, lookup):
            return lookup
    _LOGGER.debug(
        "Vivino id %s for '%s %s' matches neither a wine nor a vintage of it",
        vid, wine.get("winery"), wine.get("name"),
    )
    return None


async def _fill_from_search_page(
    vivino: Any, wine: dict[str, Any], lookup: dict[str, Any], language: str
) -> None:
    """Complete `lookup`, in place, with what neither it nor the bottle has.

    The search page describes the wine's style, which is less exact than what
    a bottle already has: it only fills an empty field. One more page per
    wine, so the batch refresh does not do it.
    """
    missing = [
        key for key in SEARCH_PAGE_FIELDS if not lookup.get(key) and not wine.get(key)
    ]
    if not missing:
        return
    found = await vivino.get_search_page_details(lookup, language)
    lookup.update({key: found[key] for key in missing if found.get(key)})


async def _vivino_page_price(
    hass: HomeAssistant, wine: dict[str, Any], wine_id: Any
) -> dict[str, Any]:
    """retail_price updates from the wine's Vivino page, or {}.

    `wine_id` is Vivino's wine id (what a lookup returns), not a synced
    bottle's vintage id. An offer for the bottle's own vintage replaces the
    stored price; one for another vintage only fills an empty field. Vivino's
    prices are for 75 cl bottles: another size's is worked out from it.
    """
    if not wine_id or wine.get("price_locked") or _is_spirit(wine):
        return {}
    currency = _get_metadata_currency(hass)
    offer = await hass.data[DOMAIN]["vivino"].get_vintage_price(
        wine_id, wine.get("vintage"), currency
    )
    if not offer:
        return {}
    has_price = wine.get("retail_price") and wine.get("retail_price_currency") in (None, "", currency)
    if has_price and not offer["exact"]:
        return {}
    return {
        "retail_price": round(offer["price"] * _price_factor(hass, wine), 2),
        "retail_price_currency": offer["currency"],
    }


async def _auto_enrich_wine(hass: HomeAssistant, wine: dict[str, Any]) -> None:
    """Background task: enrich a newly added wine with Vivino data."""
    try:
        vivino = hass.data[DOMAIN].get("vivino")
        if not vivino or _is_spirit(wine):
            return
        parts = []
        if wine.get("winery"):
            parts.append(wine["winery"])
        if wine.get("name"):
            parts.append(wine["name"])
        if wine.get("vintage"):
            parts.append(str(wine["vintage"]))
        query = " ".join(parts) if parts else ""
        if not query:
            return

        currency = _get_metadata_currency(hass)
        if wine.get("vivino_id"):
            # Already tied to a Vivino page (barcode, search or label step):
            # look that exact wine up instead of searching again, which could
            # land on a different page.
            if holds_vintage_id(wine):
                lookup = await _lookup_known_vivino_id(
                    vivino, wine, _get_metadata_language(hass)
                )
            else:
                lookup = await vivino.get_wine_by_id(
                    wine["vivino_id"], wine.get("vintage"), _get_metadata_language(hass)
                )
            if not lookup:
                return
        else:
            result = await vivino.search_wine(
                query, _get_metadata_language(hass), currency, wine.get("vintage"),
                wine_type=wine.get("type"),
            )
            if not result:
                return
            lookup = result[0]
        if not wine.get("vivino_id") and not _vivino_match_is_trustworthy(wine, lookup):
            _LOGGER.debug(
                "Auto-enrich: Vivino match for '%s' looks unrelated (%s %s), skipping",
                query, lookup.get("winery"), lookup.get("name"),
            )
            return

        await _fill_from_search_page(vivino, wine, lookup, _get_metadata_language(hass))
        storage = hass.data[DOMAIN]["storage"]
        updates: dict[str, Any] = {}

        # Enrichment fields from Vivino
        for key in ("rating", "ratings_count", "image_url", "description",
                    "food_pairings", "alcohol", "grape_variety"):
            val = lookup.get(key)
            if val and not wine.get(key):
                updates[key] = val

        # Vivino price as retail_price, but only into an empty field. Every
        # other field here fills gaps rather than overwriting; this one used to
        # replace whatever was there, including an AI estimate the user had
        # already seen on screen.
        if (
            lookup.get("price")
            and not wine.get("retail_price") and not wine.get("price_locked")
        ):
            updates["retail_price"] = round(lookup["price"] * _price_factor(hass, wine), 2)
            updates["retail_price_currency"] = currency
        elif not wine.get("retail_price"):
            updates.update(await _vivino_page_price(hass, wine, lookup.get("vivino_id")))

        # Fill empty fields
        for key in ("region", "country", "type"):
            val = lookup.get(key)
            if val and not wine.get(key):
                updates[key] = val

        window = (
            {"drink_window": lookup["drink_window"], "drink_by": lookup["drink_by"]}
            if lookup.get("drink_window")
            else await _vivino_drinking_window(
                hass, {**wine, "vivino_id": lookup.get("vivino_id"), "source": ""}
            )
        )
        _apply_vivino_window(updates, wine, window)

        if updates:
            updates["vivino_updated_at"] = datetime.now(timezone.utc).isoformat()
            if lookup.get("vivino_id") and not _keeps_vivino_id(wine):
                updates["vivino_id"] = lookup["vivino_id"]
            _LOGGER.debug("Auto-enrich wine %s: %s", wine.get("id"), list(updates.keys()))
            storage.update_wine(wine["id"], updates)
            _propagate_to_duplicates(storage, wine, updates)
            await storage.async_save()
            hass.bus.async_fire(f"{DOMAIN}_updated")
        # Taste, flavours, style, awards, critics of the now-known vintage.
        await async_apply_vivino_profile(hass, wine["id"])
    except Exception as err:
        _LOGGER.warning("Auto-enrich failed for wine %s: %s", wine.get("id"), err)


async def _auto_enrich_buy_list_item(hass: HomeAssistant, item: dict[str, Any]) -> None:
    """Background task: enrich a buy list item with Vivino data."""
    try:
        vivino = hass.data[DOMAIN].get("vivino")
        if not vivino or _is_spirit(item):
            return
        parts = []
        if item.get("winery"):
            parts.append(item["winery"])
        if item.get("name"):
            parts.append(item["name"])
        if item.get("vintage"):
            parts.append(str(item["vintage"]))
        query = " ".join(parts) if parts else ""
        if not query:
            return

        currency = _get_metadata_currency(hass)
        result = await vivino.search_wine(
            query, _get_metadata_language(hass), currency, item.get("vintage"),
            wine_type=item.get("type"),
        )
        if not result:
            return

        lookup = result[0]
        if not _vivino_match_is_trustworthy(item, lookup):
            _LOGGER.debug(
                "Auto-enrich: Vivino match for '%s' looks unrelated (%s %s), skipping",
                query, lookup.get("winery"), lookup.get("name"),
            )
            return

        await _fill_from_search_page(vivino, item, lookup, _get_metadata_language(hass))
        storage = hass.data[DOMAIN]["storage"]
        updates: dict[str, Any] = {}

        for key in ("rating", "ratings_count", "image_url", "description",
                    "food_pairings", "alcohol", "grape_variety"):
            val = lookup.get(key)
            if val and not item.get(key):
                updates[key] = val

        if lookup.get("price"):
            updates["retail_price"] = round(lookup["price"] * _price_factor(hass, item), 2)
            updates["retail_price_currency"] = currency
        elif not item.get("retail_price"):
            updates.update(await _vivino_page_price(hass, item, lookup.get("vivino_id")))

        for key in ("region", "country", "type"):
            val = lookup.get(key)
            if val and not item.get(key):
                updates[key] = val

        if updates:
            updates["vivino_updated_at"] = datetime.now(timezone.utc).isoformat()
            if lookup.get("vivino_id") and not _keeps_vivino_id(item):
                updates["vivino_id"] = lookup["vivino_id"]
            storage.update_buy_list_item(item["id"], updates)
            await storage.async_save()
            hass.bus.async_fire(f"{DOMAIN}_updated")
    except Exception as err:
        _LOGGER.warning("Auto-enrich failed for buy list item %s: %s", item.get("id"), err)


def async_register_websocket_commands(hass: HomeAssistant) -> None:
    """Register WebSocket commands."""
    websocket_api.async_register_command(hass, ws_get_wines)
    websocket_api.async_register_command(hass, ws_get_cabinets)
    websocket_api.async_register_command(hass, ws_add_wine)
    websocket_api.async_register_command(hass, ws_remove_wine)
    websocket_api.async_register_command(hass, ws_get_pending_removals)
    websocket_api.async_register_command(hass, ws_resolve_vivino_removal)
    websocket_api.async_register_command(hass, ws_resolve_vivino_conflict)
    websocket_api.async_register_command(hass, ws_update_wine)
    websocket_api.async_register_command(hass, ws_update_wines)
    websocket_api.async_register_command(hass, ws_move_wine)
    websocket_api.async_register_command(hass, ws_lookup_barcode)
    websocket_api.async_register_command(hass, ws_search_wine)
    websocket_api.async_register_command(hass, ws_get_vivino_price)
    websocket_api.async_register_command(hass, ws_get_stats)
    websocket_api.async_register_command(hass, ws_update_cabinet)
    websocket_api.async_register_command(hass, ws_add_cabinet)
    websocket_api.async_register_command(hass, ws_remove_cabinet)
    websocket_api.async_register_command(hass, ws_recognize_label)
    websocket_api.async_register_command(hass, ws_get_capabilities)
    websocket_api.async_register_command(hass, ws_update_settings)
    websocket_api.async_register_command(hass, ws_set_card_background)
    websocket_api.async_register_command(hass, ws_analyze_wines)
    websocket_api.async_register_command(hass, ws_refresh_wine)
    websocket_api.async_register_command(hass, ws_revert_vivino_match)
    websocket_api.async_register_command(hass, ws_unlink_vivino)
    websocket_api.async_register_command(hass, ws_analyze_single_wine)
    websocket_api.async_register_command(hass, ws_reset_ai_content)
    websocket_api.async_register_command(hass, ws_batch_analyze_wines)
    websocket_api.async_register_command(hass, ws_batch_refresh_vivino)
    websocket_api.async_register_command(hass, ws_extract_wine_list)
    websocket_api.async_register_command(hass, ws_plan_placement)
    websocket_api.async_register_command(hass, ws_enrich_wine_vivino)
    websocket_api.async_register_command(hass, ws_analyze_wine_transient)
    websocket_api.async_register_command(hass, ws_get_buy_list)
    websocket_api.async_register_command(hass, ws_add_to_buy_list)
    websocket_api.async_register_command(hass, ws_update_buy_list_item)
    websocket_api.async_register_command(hass, ws_remove_from_buy_list)
    websocket_api.async_register_command(hass, ws_move_to_cellar)
    websocket_api.async_register_command(hass, ws_get_wine_history)
    websocket_api.async_register_command(hass, ws_clear_wine_history)
    websocket_api.async_register_command(hass, ws_delete_history_entry)
    websocket_api.async_register_command(hass, ws_restore_wine)
    websocket_api.async_register_command(hass, ws_update_history_entry)
    websocket_api.async_register_command(hass, ws_get_backup)
    websocket_api.async_register_command(hass, ws_restore_backup)
    websocket_api.async_register_command(hass, ws_import_wines)
    websocket_api.async_register_command(hass, ws_reorder_zone)
    websocket_api.async_register_command(hass, ws_server_backup_delete)
    websocket_api.async_register_command(hass, ws_get_storage_info)
    websocket_api.async_register_command(hass, ws_server_backup_save)
    websocket_api.async_register_command(hass, ws_server_backup_list)
    websocket_api.async_register_command(hass, ws_server_backup_restore)
    websocket_api.async_register_command(hass, ws_sync_vivino)
    websocket_api.async_register_command(hass, ws_vivino_status)


@websocket_api.websocket_command({vol.Required("type"): "wine_cellar/get_wines"})
@callback
def ws_get_wines(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return all wines."""
    storage = hass.data[DOMAIN]["storage"]
    connection.send_result(msg["id"], {"wines": storage.wines})


@websocket_api.websocket_command({vol.Required("type"): "wine_cellar/get_cabinets"})
@callback
def ws_get_cabinets(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return all cabinets."""
    storage = hass.data[DOMAIN]["storage"]
    connection.send_result(msg["id"], {"cabinets": storage.cabinets})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/reorder_zone",
        vol.Required("cabinet_id"): str,
        vol.Required("zone"): str,
        vol.Required("wine_ids"): [str],
    }
)
@websocket_api.async_response
async def ws_reorder_zone(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Renumber a bin's slots in one pass, instead of a move per bottle."""
    storage = hass.data[DOMAIN]["storage"]
    count = storage.reorder_zone(msg["cabinet_id"], msg["zone"], msg["wine_ids"])
    if count:
        await storage.async_save()
        hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"reordered": count})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/add_wine",
        vol.Required("wine"): dict,
    }
)
@websocket_api.async_response
async def ws_add_wine(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Add a new wine, then auto-enrich with Vivino data."""
    storage = hass.data[DOMAIN]["storage"]
    wine_data = dict(msg["wine"])
    problem = storage.size_problem(wine_data)
    if problem:
        connection.send_error(msg["id"], "size_not_accepted", problem)
        return
    # A wine tied to Vivino starts with Vivino's own drinking window, whatever
    # route brought it here (barcode, name search, label photo).
    window_updates: dict[str, Any] = {}
    _apply_vivino_window(window_updates, wine_data, await _vivino_drinking_window(hass, wine_data))
    wine_data.update(window_updates)
    wine = storage.add_wine(wine_data)
    # A photo arrives inline from the camera; it goes to disk immediately so it
    # never becomes part of what every later page load has to carry.
    await photos.store_wine_photos(hass, wine)
    await storage.async_save()
    hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"wine": wine})

    # Auto-enrich: run Vivino lookup in background after adding
    hass.async_create_task(_auto_enrich_wine(hass, wine))


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/remove_wine",
        vol.Required("wine_id"): str,
        vol.Optional("reason", default="other"): str,
        vol.Optional("personal_rating"): vol.Any(
            None, vol.All(vol.Coerce(float), vol.Range(min=0, max=5))
        ),
        vol.Optional("drink_notes"): str,
        vol.Optional("buy_again"): bool,
        vol.Optional("archive", default=True): bool,
    }
)
@websocket_api.async_response
async def ws_remove_wine(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Remove a wine by ID, archiving to history unless ``archive`` is false."""
    storage = hass.data[DOMAIN]["storage"]
    drink_info = {k: msg[k] for k in _HISTORY_LOG_KEYS if k in msg}
    success = storage.remove_wine(
        msg["wine_id"],
        reason=msg.get("reason", "other"),
        drink_info=drink_info,
        archive=msg["archive"],
    )
    if success:
        await storage.async_save()
        hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"success": success})


@websocket_api.websocket_command(
    {vol.Required("type"): "wine_cellar/get_pending_removals"}
)
@callback
def ws_get_pending_removals(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return Vivino-side removals awaiting the user's bottle choice.

    Also carries the sync conflicts (both sides changed a wine differently),
    so the card can offer manual resolution instead of burying them in the
    sync sensor's attributes.
    """
    storage = hass.data[DOMAIN]["storage"]
    status = storage.get_vivino_sync_status() or {}
    connection.send_result(
        msg["id"],
        {
            "pending_removals": storage.get_vivino_pending_removals(),
            "conflicts": status.get("conflicts_detail") or [],
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/resolve_vivino_removal",
        vol.Required("wine_id"): str,
    }
)
@websocket_api.async_response
async def ws_resolve_vivino_removal(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Remove the bottle the user picked for a pending Vivino removal."""
    storage = hass.data[DOMAIN]["storage"]
    wine = next(
        (w for w in storage.wines if w.get("id") == msg["wine_id"]), None
    )
    if not wine:
        connection.send_result(msg["id"], {"error": "Wine not found."})
        return
    vid = str(sync_id(wine) or "")
    pending = storage.get_vivino_pending_removals()
    entry = pending.get(vid)
    if not entry:
        connection.send_result(
            msg["id"], {"error": "No pending Vivino removal for this wine."}
        )
        return
    success = storage.remove_wine(msg["wine_id"], reason="removed_on_vivino")
    if success:
        entry["count"] = int(entry.get("count", 1)) - 1
        if entry["count"] <= 0:
            pending.pop(vid, None)
        storage.set_vivino_pending_removals(pending)
        await storage.async_save()
        hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(
        msg["id"], {"success": success, "pending_removals": pending}
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/resolve_vivino_conflict",
        vol.Required("vivino_id"): str,
    }
)
@websocket_api.async_response
async def ws_resolve_vivino_conflict(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Resolve a sync conflict by declaring Cork Dork's count the truth.

    The user has reviewed (and possibly corrected) their local bottles, so
    Vivino is adjusted to match Cork Dork's current count and the baseline
    is advanced, closing the conflict.
    """
    from .vivino_reconcile import build_corkdork_state

    domain_data = hass.data[DOMAIN]
    storage = domain_data["storage"]
    client = domain_data.get("vivino_account")
    if not client:
        connection.send_result(msg["id"], {"error": "No Vivino account configured."})
        return
    if _get_vivino_mode(hass) != VIVINO_MODE_SYNC:
        connection.send_result(
            msg["id"],
            {"error": "Import mode never writes to Vivino — switch the Vivino "
                      "mode to Synchronize to push this count."},
        )
        return

    vid = str(msg["vivino_id"])
    cd_count = build_corkdork_state(storage.wines).get(vid, 0)
    try:
        vivino_count = await client._count_for_vintage(int(vid))
        delta = cd_count - vivino_count
        ok = delta == 0
        if not ok:
            res = await client.async_change_bottles(
                int(vid), delta, comment="Cork Dork conflict resolution"
            )
            ok = bool(res.get("ok"))
            if not ok:
                # Vivino often serves a stale count right after accepting its
                # own write, which makes an applied change look failed. Give
                # it a moment and verify against a fresh read before ruling.
                await asyncio.sleep(3)
                ok = await client._count_for_vintage(int(vid)) == cd_count
        if not ok:
            connection.send_result(
                msg["id"],
                {"error": f"Vivino did not accept the change ({vivino_count} -> {cd_count})."},
            )
            return
    except Exception as err:  # noqa: BLE001 - surfaced to the card
        connection.send_result(msg["id"], {"error": f"Vivino update failed: {err}"})
        return

    # Advance the baseline so the next sync sees an agreed state
    baseline = storage.get_vivino_baseline()
    entry = dict(baseline.get(vid) or {})
    local = next(
        (w for w in storage.wines if str(sync_id(w) or "") == vid), {}
    )
    entry.update({
        "count": cd_count,
        "name": entry.get("name") or local.get("name", ""),
        "winery": entry.get("winery") or local.get("winery", ""),
        "vintage": entry.get("vintage", local.get("vintage")),
    })
    if cd_count > 0:
        baseline[vid] = entry
    else:
        baseline.pop(vid, None)
    storage.set_vivino_baseline(baseline)

    # Clear the conflict from the stored sync snapshot so the card updates
    status = storage.get_vivino_sync_status() or {}
    details = [
        c for c in (status.get("conflicts_detail") or [])
        if str(c.get("vintage_id")) != vid
    ]
    status["conflicts_detail"] = details
    status["cellar_conflicts"] = len(details)
    storage.set_vivino_sync_status(status)
    hass.data[DOMAIN]["vivino_sync_status"] = status

    await storage.async_save()
    hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(
        msg["id"],
        {"success": True, "vivino_count": cd_count, "delta": delta,
         "conflicts": details},
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/update_wine",
        vol.Required("wine_id"): str,
        vol.Required("updates"): dict,
        # User opted in (via a confirm prompt) to also copying the personal
        # "notes" text onto every other bottle of this same wine — normally
        # excluded from the automatic propagation below since it's usually
        # about one specific bottle.
        vol.Optional("propagate_notes"): bool,
    }
)
@websocket_api.async_response
async def ws_update_wine(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Update a wine's details."""
    storage = hass.data[DOMAIN]["storage"]
    updates = msg["updates"]
    before = storage.get_wine(msg["wine_id"])
    problem = before and storage.size_problem({**before, **updates}, before)
    if problem:
        connection.send_error(msg["id"], "size_not_accepted", problem)
        return
    # The value was worked out for the previous size, unless it was typed in or
    # locked just now: bring it to the new one.
    if before and "bottle_size" in updates and before.get("retail_price"):
        old_price = before["retail_price"]
        ratio = _price_factor(hass, {**before, **updates}) / _price_factor(hass, before)
        if (
            ratio != 1
            and updates.get("retail_price", old_price) == old_price
            and not updates.get("price_locked", before.get("price_locked"))
        ):
            updates = {**updates, "retail_price": round(old_price * ratio, 2)}
    wine = storage.update_wine(msg["wine_id"], updates)
    if wine:
        await photos.store_wine_photos(hass, wine)
        extra = {"notes"} if msg.get("propagate_notes") else None
        _propagate_to_duplicates(storage, wine, updates, extra, respect_price_lock=False)
        await storage.async_save()
        hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"wine": wine})


# Fields the Inventory's "Edit selection" may set on many bottles at once.
# All of them belong to one bottle (purchase details), so nothing here is
# propagated to identical bottles.
_BULK_EDIT_FIELDS = {
    vol.Optional("price"): vol.Any(None, vol.Coerce(float)),
    vol.Optional("gift"): bool,
    vol.Optional("purchase_date"): str,
}


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/update_wines",
        vol.Required("wine_ids"): [str],
        vol.Required("updates"): vol.Schema(_BULK_EDIT_FIELDS),
    }
)
@websocket_api.async_response
async def ws_update_wines(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Apply the same purchase details to several bottles, saved once."""
    storage = hass.data[DOMAIN]["storage"]
    updates = dict(msg["updates"])
    # A gift has no purchase price.
    if updates.get("gift"):
        updates["price"] = None
    if updates.get("price") is not None and updates["price"] <= 0:
        updates["price"] = None
    updated = []
    if updates:
        for wine_id in dict.fromkeys(msg["wine_ids"]):
            wine = storage.update_wine(wine_id, updates)
            if wine:
                updated.append(wine)
        if updated:
            await storage.async_save()
            hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"updated": len(updated), "wines": updated})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/move_wine",
        vol.Required("wine_id"): str,
        vol.Required("cabinet_id"): str,
        vol.Optional("row"): int,
        vol.Optional("col"): int,
        vol.Optional("zone", default=""): str,
        vol.Optional("depth", default=0): int,
    }
)
@websocket_api.async_response
async def ws_move_wine(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Move a wine to a new location."""
    storage = hass.data[DOMAIN]["storage"]
    before = storage.get_wine(msg["wine_id"])
    target = {"cabinet_id": msg["cabinet_id"], "zone": msg.get("zone", "")}
    problem = before and storage.size_problem({**before, **target}, before)
    if problem:
        connection.send_error(msg["id"], "size_not_accepted", problem)
        return
    wine = storage.move_wine(
        msg["wine_id"],
        msg["cabinet_id"],
        msg.get("row"),
        msg.get("col"),
        msg.get("zone", ""),
        msg.get("depth", 0),
    )
    if wine:
        await storage.async_save()
        hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"wine": wine})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/lookup_barcode",
        vol.Required("barcode"): str,
    }
)
@websocket_api.async_response
async def ws_lookup_barcode(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Look up wine info by barcode."""
    storage = hass.data[DOMAIN]["storage"]
    vivino = hass.data[DOMAIN]["vivino"]
    barcode = msg["barcode"]

    cached = storage.get_cached_barcode(barcode)
    if cached:
        connection.send_result(msg["id"], {"result": cached, "cached": True})
        return

    result = await vivino.lookup_barcode(barcode, _get_metadata_language(hass))
    if result:
        storage.cache_barcode(barcode, result)
        await storage.async_save()
    connection.send_result(msg["id"], {"result": result, "cached": False})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/search_wine",
        vol.Required("query"): str,
    }
)
@websocket_api.async_response
async def ws_search_wine(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Search for wines on Vivino."""
    vivino = hass.data[DOMAIN]["vivino"]
    results = await vivino.search_wine(
        msg["query"], _get_metadata_language(hass), _get_metadata_currency(hass), strict=True
    )
    connection.send_result(msg["id"], {"results": results})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/get_vivino_price",
        vol.Required("vivino_id"): vol.All(vol.Coerce(int), vol.Range(min=1)),
        vol.Optional("vintage"): vol.Any(None, int),
    }
)
@websocket_api.async_response
async def ws_get_vivino_price(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Current Vivino price of a wine being added, in the configured currency."""
    offer = await hass.data[DOMAIN]["vivino"].get_vintage_price(
        msg["vivino_id"], msg.get("vintage"), _get_metadata_currency(hass)
    )
    connection.send_result(msg["id"], {"offer": offer})


@websocket_api.websocket_command({vol.Required("type"): "wine_cellar/get_stats"})
@callback
def ws_get_stats(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return cellar statistics."""
    storage = hass.data[DOMAIN]["storage"]
    connection.send_result(msg["id"], storage.get_stats())


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/update_cabinet",
        vol.Required("cabinet_id"): str,
        vol.Required("updates"): dict,
    }
)
@websocket_api.async_response
async def ws_update_cabinet(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Update a cabinet."""
    storage = hass.data[DOMAIN]["storage"]
    problem = _cabinet_shape_error(msg["updates"])
    if problem:
        connection.send_result(msg["id"], {"error": problem})
        return
    cabinet = storage.update_cabinet(msg["cabinet_id"], msg["updates"])
    if cabinet:
        await storage.async_save()
        hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"cabinet": cabinet})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/add_cabinet",
        vol.Required("cabinet"): dict,
    }
)
@websocket_api.async_response
async def ws_add_cabinet(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Add a new cabinet."""
    storage = hass.data[DOMAIN]["storage"]
    problem = _cabinet_shape_error(msg["cabinet"])
    if problem:
        connection.send_result(msg["id"], {"error": problem})
        return
    cabinet = storage.add_cabinet(msg["cabinet"])
    await storage.async_save()
    hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"cabinet": cabinet})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/remove_cabinet",
        vol.Required("cabinet_id"): str,
    }
)
@websocket_api.async_response
async def ws_remove_cabinet(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Remove a cabinet."""
    storage = hass.data[DOMAIN]["storage"]
    success = storage.remove_cabinet(msg["cabinet_id"])
    if success:
        await storage.async_save()
        hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"success": success})


def _apply_label_volume(
    hass: HomeAssistant, result: dict[str, Any], ml: int | None
) -> None:
    """Turn the volume read on a label into one of the user's sizes.

    ``volume_ml`` stays in the answer so the card can say that a volume was
    read but matches no size. The AI's price is for the usual bottle.
    """
    result["volume_ml"] = ml
    if not ml:
        return
    sizes = hass.data[DOMAIN]["storage"].settings.get(CONF_BOTTLE_SIZES)
    size = match_volume(sizes, ml)
    if not size:
        return
    result["bottle_size"] = size
    if result.get("estimated_price"):
        result["estimated_price"] = round(
            result["estimated_price"] * _price_factor(hass, result), 2
        )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/recognize_label",
        vol.Required("image"): str,
        vol.Optional("back_image"): str,
    }
)
@websocket_api.async_response
async def ws_recognize_label(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Recognize a wine from a label photo.

    With the Vivino app sign-in, Vivino's own label recognition is tried
    first: it identifies the exact vintage in Vivino's database (so the
    bottle gets its vivino_id, rating and details at once). AI vision is the
    fallback when Vivino does not recognise the label, and the only path
    without the app sign-in.

    With bottle sizes on, the AI also reads the printed volume. Vivino does
    not give it, so a short AI call runs beside Vivino's recognition.
    """
    domain_data = hass.data[DOMAIN]
    gemini = domain_data.get("gemini")
    account = domain_data.get("vivino_account")
    vivino_error = ""
    read_volume = bool(domain_data["storage"].settings.get(CONF_BOTTLE_SIZES_ENABLED))

    if account is not None and hasattr(account, "async_scan_label"):
        volume_task = (
            hass.async_create_task(gemini.read_volume(msg["image"], msg.get("back_image")))
            if read_volume and gemini
            else None
        )
        try:
            scan = await account.async_scan_label(msg["image"])
        except Exception as err:  # noqa: BLE001 - fall back to AI, say why
            _LOGGER.warning("Vivino label recognition failed: %s", err)
            scan = {"wine": None, "message": str(err)}
        wine = scan.get("wine")
        if volume_task and not wine:
            volume_task.cancel()  # the full AI reading below includes it
        if wine:
            result = {
                key: wine.get(key)
                for key in ("name", "winery", "type", "vintage", "region", "country",
                            "grape_variety", "rating", "ratings_count", "alcohol",
                            "vivino_id")
                if wine.get(key) not in (None, "")
            }
            result["source"] = "vivino_label"
            if wine.get("drink_window"):
                # Same rule as after an AI reading: Vivino's window is the
                # wine's window, and the disposition follows from it.
                window_updates: dict[str, Any] = {}
                _apply_vivino_window(
                    window_updates, result,
                    {"drink_window": wine["drink_window"], "drink_by": wine["drink_by"]},
                )
                result.update(window_updates)
            if volume_task:
                try:
                    _apply_label_volume(hass, result, await volume_task)
                except Exception as err:  # noqa: BLE001 - the wine itself is known
                    _LOGGER.debug("Reading the volume on the label failed: %s", err)
            connection.send_result(msg["id"], {"result": result, "error": None})
            return
        vivino_error = scan.get("message") or "Vivino did not recognise this label"
        _LOGGER.debug("Vivino label scan: %s", vivino_error)

    if not gemini:
        connection.send_result(
            msg["id"],
            {
                "result": None,
                "error": vivino_error
                or "Gemini API key not configured. Go to Settings > Integrations > Wine Cellar > Configure.",
            },
        )
        return

    _LOGGER.debug("Recognizing label image (%d chars)", len(msg["image"]))
    result = await gemini.recognize_label(
        msg["image"],
        _get_metadata_language(hass),
        back_image_base64=msg.get("back_image"),
        currency=_get_metadata_currency(hass),
        read_volume=read_volume,
    )

    # The gemini client now returns {"error": "..."} on failure
    if "error" in result:
        _LOGGER.warning("Label recognition failed: %s", result["error"])
        error = result["error"]
        if vivino_error:
            error = f"{vivino_error}; AI: {error}"
        connection.send_result(msg["id"], {"result": None, "error": error})
    else:
        _apply_label_volume(hass, result, result.get("volume_ml"))
        # As soon as the wine is recognised, tie it to Vivino (rating, id and
        # Vivino's drinking window). Best effort: the AI's reading stands if
        # Vivino is unreachable or finds nothing it trusts.
        try:
            match = await _find_vivino_match(hass, result)
            if match and match.get("vivino_id"):
                result["vivino_id"] = match["vivino_id"]
                if match.get("rating"):
                    result["rating"] = match["rating"]
                    result["ratings_count"] = match.get("ratings_count")
                window_updates: dict[str, Any] = {}
                _apply_vivino_window(
                    window_updates, result, await _vivino_drinking_window(hass, result)
                )
                result.update(window_updates)
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("Vivino step after label recognition failed: %s", err)
        connection.send_result(msg["id"], {"result": result, "error": None})


@websocket_api.websocket_command(
    {vol.Required("type"): "wine_cellar/get_capabilities"}
)
@callback
def ws_get_capabilities(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return integration capabilities."""
    domain_data = hass.data.get(DOMAIN, {})
    connection.send_result(
        msg["id"],
        {
            "has_gemini": "gemini" in domain_data,
            "has_vivino_account": "vivino_account" in domain_data,
            # Vivino's own label recognition needs the app sign-in (the
            # cookie client cannot upload scans); AI is its fallback.
            "vivino_label_scan": hasattr(
                domain_data.get("vivino_account"), "async_scan_label"
            ),
            "vivino_mode": _get_vivino_mode(hass),
            "metadata_language": _get_metadata_language(hass),
            "metadata_language_setting": hass.data[DOMAIN]["storage"].settings.get(
                CONF_METADATA_LANGUAGE, ""
            ),
            "ha_language": match_language(hass.config.language),
            "supported_languages": list(LANGUAGE_NAMES),
            "metadata_currency": _get_metadata_currency(hass),
            "metadata_currency_setting": hass.data[DOMAIN]["storage"].settings.get(
                CONF_METADATA_CURRENCY, ""
            ),
            "ha_currency": hass.config.currency,
            "supported_currencies": CURRENCIES,
            "ai_fallback_always": bool(
                hass.data[DOMAIN]["storage"].settings.get(CONF_AI_FALLBACK_ALWAYS, False)
            ),
            "vivino_keep_photo": bool(
                hass.data[DOMAIN]["storage"].settings.get(CONF_VIVINO_KEEP_PHOTO, False)
            ),
            "enable_whisky": bool(
                hass.data[DOMAIN]["storage"].settings.get(CONF_ENABLE_WHISKY, False)
            ),
            "enable_cider": bool(
                hass.data[DOMAIN]["storage"].settings.get(CONF_ENABLE_CIDER, False)
            ),
            "bottle_sizes_enabled": bool(
                hass.data[DOMAIN]["storage"].settings.get(CONF_BOTTLE_SIZES_ENABLED, False)
            ),
            "bottle_sizes": merged_sizes(
                hass.data[DOMAIN]["storage"].settings.get(CONF_BOTTLE_SIZES)
            ),
            "volume_unit": hass.data[DOMAIN]["storage"].settings.get(CONF_VOLUME_UNIT, ""),
            "show_vivino_awards": bool(
                hass.data[DOMAIN]["storage"].settings.get(CONF_SHOW_VIVINO_AWARDS, False)
            ),
            "show_vintage": bool(
                hass.data[DOMAIN]["storage"].settings.get(CONF_SHOW_VINTAGE, False)
            ),
            "quick_add": bool(
                hass.data[DOMAIN]["storage"].settings.get(CONF_QUICK_ADD, False)
            ),
            "default_wine_type": hass.data[DOMAIN]["storage"].settings.get(
                CONF_DEFAULT_WINE_TYPE, DEFAULT_WINE_TYPE
            ),
            "disposition_display": hass.data[DOMAIN]["storage"].settings.get(
                CONF_DISPOSITION_DISPLAY, DEFAULT_DISPOSITION_DISPLAY
            ),
            "server_backup_keep": _get_backup_keep(hass),
            "server_backup_keep_choices": SERVER_BACKUP_KEEP_CHOICES,
            "dismissed_arrangements": list(
                hass.data[DOMAIN]["storage"].settings.get(
                    CONF_DISMISSED_ARRANGEMENTS, []
                )
            ),
            "chambering_room_sensor": _get_chambering_room_sensor(hass),
            "chambering_time_constant_minutes": _get_chambering_time_constant_minutes(hass),
            "chambering_equilibration_hours": _get_chambering_equilibration_hours(hass),
            "card_background": hass.data[DOMAIN]["storage"].settings.get(CONF_CARD_BACKGROUND),
        },
    )


def _removed_size_in_use(storage: Any, sizes: list[dict[str, Any]]) -> str | None:
    """Refuse to drop one of the user's sizes while something still has it."""
    kept = {s["id"] for s in merged_sizes(sizes)}
    for size in merged_sizes(storage.settings.get(CONF_BOTTLE_SIZES)):
        if size["id"] in kept:
            continue
        in_use = any(size_id(w) == size["id"] for w in [*storage.wines, *storage.buy_list]) or any(
            size["id"] in (holder.get("accepted_sizes") or [])
            for cabinet in storage.cabinets
            for holder in (cabinet, *(cabinet.get("storage_rows") or []))
        )
        if in_use:
            return f"{size_name(size)} is still used by a bottle or a rack"
    return None


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/update_settings",
        vol.Required("updates"): dict,
    }
)
@websocket_api.async_response
async def ws_update_settings(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Update app-wide settings (e.g. metadata language)."""
    storage = hass.data[DOMAIN]["storage"]
    updates = dict(msg["updates"])
    lang = updates.get(CONF_METADATA_LANGUAGE)
    if lang and lang not in LANGUAGE_NAMES:
        connection.send_result(msg["id"], {"error": f"Unsupported language: {lang}"})
        return
    currency = updates.get(CONF_METADATA_CURRENCY)
    if currency and currency not in CURRENCIES:
        connection.send_result(msg["id"], {"error": f"Unsupported currency: {currency}"})
        return
    disposition_display = updates.get(CONF_DISPOSITION_DISPLAY)
    if disposition_display is not None and disposition_display not in DISPOSITION_DISPLAY_CHOICES:
        connection.send_result(
            msg["id"], {"error": f"Unsupported disposition display: {disposition_display}"}
        )
        return
    default_wine_type = updates.get(CONF_DEFAULT_WINE_TYPE)
    if default_wine_type is not None and default_wine_type not in WINE_TYPES:
        connection.send_result(
            msg["id"], {"error": f"Unsupported wine type: {default_wine_type}"}
        )
        return
    keep = updates.get(CONF_SERVER_BACKUP_KEEP)
    if keep is not None:
        try:
            updates[CONF_SERVER_BACKUP_KEEP] = max(0, int(keep))
        except (TypeError, ValueError):
            connection.send_result(
                msg["id"], {"error": f"Invalid backup retention: {keep}"}
            )
            return
    dismissed = updates.get(CONF_DISMISSED_ARRANGEMENTS)
    if dismissed is not None:
        if not isinstance(dismissed, list) or not all(
            isinstance(item, str) for item in dismissed
        ):
            connection.send_result(
                msg["id"], {"error": "Dismissed arrangements must be a list of ids"}
            )
            return
        # Deduplicate and cap: this list only ever grows, and a finding id the
        # cellar can no longer produce would otherwise sit there forever.
        updates[CONF_DISMISSED_ARRANGEMENTS] = list(dict.fromkeys(dismissed))[-500:]
    if CONF_BOTTLE_SIZES in updates:
        sizes, problem = clean_sizes(updates[CONF_BOTTLE_SIZES])
        if not problem:
            problem = _removed_size_in_use(storage, sizes)
        if problem:
            connection.send_result(msg["id"], {"error": problem})
            return
        updates[CONF_BOTTLE_SIZES] = sizes
    if updates.get(CONF_VOLUME_UNIT, "") not in VOLUME_UNITS:
        connection.send_result(
            msg["id"], {"error": f"Unsupported unit: {updates[CONF_VOLUME_UNIT]}"}
        )
        return
    # Only set_card_background may change this: it owns the file on disk.
    updates.pop(CONF_CARD_BACKGROUND, None)
    settings = storage.update_settings(updates)
    await storage.async_save()
    connection.send_result(msg["id"], {"settings": settings})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/set_card_background",
        vol.Optional("image"): vol.Any(str, None),
    }
)
@websocket_api.async_response
async def ws_set_card_background(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Upload (image = data URL) or clear (no image) the card background."""
    storage = hass.data[DOMAIN]["storage"]
    image = msg.get("image")
    url = await photos.store_background(hass, image)
    if image and not url:
        connection.send_error(msg["id"], "invalid_image", "Could not read that image")
        return
    storage.update_settings({CONF_CARD_BACKGROUND: url})
    await storage.async_save()
    connection.send_result(msg["id"], {"card_background": url})


@websocket_api.websocket_command(
    {vol.Required("type"): "wine_cellar/analyze_wines"}
)
@websocket_api.async_response
async def ws_analyze_wines(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Analyze wines with Gemini to get drink/hold dispositions."""
    gemini = hass.data[DOMAIN].get("gemini")
    if not gemini:
        connection.send_result(
            msg["id"],
            {"error": "Gemini API key not configured."},
        )
        return

    storage = hass.data[DOMAIN]["storage"]
    wines = storage.wines
    if not wines:
        connection.send_result(msg["id"], {"error": "No wines to analyze."})
        return

    result = await gemini.analyze_collection(wines)
    if "error" in result:
        connection.send_result(msg["id"], {"error": result["error"]})
        return

    # Apply dispositions to wines
    dispositions = result.get("dispositions", {})
    updated = 0
    for wine_id, disposition in dispositions.items():
        wine = storage.update_wine(wine_id, {"disposition": disposition})
        if wine:
            updated += 1

    if updated:
        await storage.async_save()
        hass.bus.async_fire(f"{DOMAIN}_updated")

    connection.send_result(
        msg["id"], {"updated": updated, "total": len(wines)}
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/refresh_wine",
        vol.Required("wine_id"): str,
        # A Vivino page link the user picked by hand. Becomes this wine's
        # reference: the relevance guard is skipped, since the user chose it.
        vol.Optional("vivino_url"): str,
    }
)
@websocket_api.async_response
async def ws_refresh_wine(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Re-lookup wine data from Vivino and update stored fields."""
    storage = hass.data[DOMAIN]["storage"]
    vivino = hass.data[DOMAIN]["vivino"]
    language = _get_metadata_language(hass)
    currency = _get_metadata_currency(hass)
    ai_fallback_always = bool(storage.settings.get(CONF_AI_FALLBACK_ALWAYS, False))
    wine = storage.get_wine(msg["wine_id"])
    if not wine:
        connection.send_result(msg["id"], {"error": "Wine not found."})
        return

    # Build search query from wine name + winery + vintage (used for the
    # text-search fallback below and for error messages)
    parts = []
    if wine.get("winery"):
        parts.append(wine["winery"])
    if wine.get("name"):
        parts.append(wine["name"])
    if wine.get("vintage"):
        parts.append(str(wine["vintage"]))
    query = " ".join(parts) if parts else ""

    # If this wine's Vivino id is already known from a prior match, look it
    # up directly — no query ambiguity, and its full vintage list lets us
    # pick the exact matching vintage rather than guess from search ranking.
    # A whisky is never looked up: Vivino has no data for it, so it goes
    # straight to the no-match path and the AI offer below.
    lookup = None
    linking = False
    if msg.get("vivino_url"):
        parsed = _parse_vivino_url(msg["vivino_url"])
        if not parsed:
            connection.send_result(msg["id"], {"error": "Invalid Vivino link.", "link_error": "invalid_url"})
            return
        link_id, link_year = parsed
        lookup = await vivino.get_wine_by_id(link_id, wine.get("vintage") or link_year, language)
        if not lookup:
            connection.send_result(msg["id"], {"error": "Vivino wine not found.", "link_error": "not_found"})
            return
        linking = True
    elif wine.get("vivino_id") and wine.get("vivino_linked") and not _is_spirit(wine):
        # Chosen by the user: no relevance check, and no text-search fallback
        # that could replace it with a guess if Vivino is briefly unreachable.
        lookup = await vivino.get_wine_by_id(wine["vivino_id"], wine.get("vintage"), language)
    elif wine.get("vivino_id") and not _is_spirit(wine):
        lookup = await _lookup_known_vivino_id(vivino, wine, language)

    if not lookup and not _is_spirit(wine) and not wine.get("vivino_linked"):
        if not query:
            connection.send_result(msg["id"], {"error": "No name/winery to search."})
            return

        result = await vivino.search_wine(query, language, currency, wine.get("vintage"), wine_type=wine.get("type"))
        lookup = result[0] if result else None
        if lookup and (
            not _vivino_match_is_trustworthy(wine, lookup) or _is_rejected_match(wine, lookup)
        ):
            _LOGGER.debug(
                "Vivino match for '%s' looks unrelated or was rejected (%s %s), falling back to AI",
                query, lookup.get("winery"), lookup.get("name"),
            )
            lookup = None

    if not lookup:
        # No usable Vivino match (no results, or the best match looks
        # unrelated). Don't silently fall back to AI — flag it so the
        # frontend can ask the user first (unless they've opted into
        # always-use-AI). The attempt is still recorded — as a *check*, not
        # an update — so the wine stops being reported as never looked up
        # while still showing that Vivino had nothing for it.
        storage.update_wine(
            msg["wine_id"], {"vivino_checked_at": datetime.now(timezone.utc).isoformat()}
        )
        await storage.async_save()
        connection.send_result(msg["id"], {
            "error": (
                "Vivino does not list whisky or other spirits."
                if _is_spirit(wine)
                else f"No confident Vivino match for '{query}'."
            ),
            "no_vivino_match": True,
            "ai_available": hass.data[DOMAIN].get("gemini") is not None,
        })
        return

    await _fill_from_search_page(vivino, wine, lookup, language)

    # Merge: only overwrite fields that are empty/missing or enrichment fields
    updates: dict[str, Any] = {}
    ai_price_used = False
    # Always update enrichment fields from Vivino
    _apply_vivino_facts(updates, wine, lookup)
    _apply_vivino_text_fields(updates, wine, lookup, language)

    # Photo: never silently overwrite a photo the user already has. If the
    # wine has no photo yet, apply Vivino's automatically. Otherwise surface
    # the candidate separately so the frontend can ask the user first.
    vivino_image_url = None
    candidate_image = lookup.get("image_url")
    _LOGGER.debug(
        "Vivino photo check for '%s': candidate=%r current=%r",
        query, candidate_image, wine.get("image_url"),
    )
    if candidate_image and candidate_image != wine.get("image_url"):
        if not wine.get("image_url"):
            updates["image_url"] = candidate_image
        elif not (
            wine.get("keep_photo")  # refused for this wine
            or storage.settings.get(CONF_VIVINO_KEEP_PHOTO, False)
        ):
            vivino_image_url = candidate_image

    # Store Vivino price as retail_price (always update — Vivino is real market data)
    _LOGGER.debug("Vivino lookup price: %s", lookup.get("price"))
    price_needs_ai = False
    if wine.get("price_locked"):
        pass  # the user froze this price: no scan may change it
    elif lookup.get("price"):
        updates["retail_price"] = round(lookup["price"] * _price_factor(hass, wine), 2)
        updates["retail_price_currency"] = currency
    elif page_price := await _vivino_page_price(hass, wine, lookup.get("vivino_id")):
        updates.update(page_price)
    elif not wine.get("retail_price") or wine.get("retail_price_currency") != currency:
        # No usable Vivino price — also true when the stored price was
        # captured in a different currency, since an unconverted number in
        # the wrong currency is worse than no number at all.
        gemini = hass.data[DOMAIN].get("gemini")
        if ai_fallback_always and gemini:
            try:
                ai_result = await gemini.analyze_single_wine(wine, language, currency, price_factor=_price_factor(hass, wine))
                ai_price = ai_result.get("estimated_price")
                if ai_price:
                    _LOGGER.debug("Using Gemini estimated price: %s", ai_price)
                    updates["retail_price"] = ai_price
                    updates["retail_price_currency"] = currency
                    ai_price_used = True
            except Exception as err:
                _LOGGER.debug("Gemini price fallback failed: %s", err)
        elif gemini:
            # AI could estimate it, but the user hasn't opted into
            # always-use — flag it so the frontend can ask first, same as
            # the no-confident-match flow. A plain "Vivino" click must
            # never call AI silently.
            price_needs_ai = True

    # Clear bad descriptions (Vivino error page text)
    cur_desc = wine.get("description", "")
    bad_keywords = ("forbidden", "underage", "try searching", "page is blocked")
    if cur_desc and any(kw in cur_desc.lower() for kw in bad_keywords):
        if "description" not in updates:
            updates["description"] = ""
    # Country is always overwritten — a manual refresh means the user wants
    # fresh Vivino data. Region is fill-empty-only: Vivino's region name is
    # really the appellation ("Vacqueyras"), and overwriting would replace
    # the broader region the user has ("Vallée du Rhône") with it. Type stays
    # fill-empty-only too: two different wines can share the same name (e.g.
    # a producer's red and rosé of the same cuvée), so a refresh that matches
    # the wrong one on Vivino must not flip a type the user already set.
    if lookup.get("country"):
        updates["country"] = lookup["country"]
    if not wine.get("region") and lookup.get("region"):
        updates["region"] = lookup["region"]
    if not wine.get("type") and lookup.get("type"):
        updates["type"] = lookup["type"]
    if lookup.get("drink_window"):
        _apply_vivino_window(
            updates, wine,
            {"drink_window": lookup["drink_window"], "drink_by": lookup["drink_by"]},
        )

    # The field list reported to the frontend is the real changes only; the
    # bookkeeping keys added below would otherwise show up as "1 field
    # updated" on a lookup that changed nothing.
    changed_fields = list(updates.keys())
    now = datetime.now(timezone.utc).isoformat()

    # checked_at records every completed lookup; updated_at only moves when
    # the wine actually gained something. Comparing the two is what tells a
    # fruitless retry apart from a fruitful one.
    updates["vivino_checked_at"] = now
    if changed_fields:
        updates["vivino_updated_at"] = now
    # Keep an id the wine already has: for an account-synced bottle it is a
    # vintage id, and it is what matches the bottle to the Vivino cellar.
    # (A link pasted by the user always wins.)
    if lookup.get("vivino_id") and (linking or not _keeps_vivino_id(wine)):
        updates["vivino_id"] = lookup["vivino_id"]
    if linking:
        updates["vivino_linked"] = True
    if ai_price_used:
        updates["ai_updated_at"] = now
        updates["ai_checked_at"] = now

    # What these fields held before: lets the user say "that's not my wine"
    # right after a lookup and get everything the lookup wrote put back. Not
    # offered after a hand-made link, which the user chose themselves.
    previous = None if linking else {key: wine.get(key) for key in updates}

    updated_wine = storage.update_wine(msg["wine_id"], updates)
    if updated_wine:
        _propagate_to_duplicates(storage, updated_wine, updates)
    await storage.async_save()
    hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {
        "wine": updated_wine,
        "updated_fields": changed_fields,
        "vivino_image_url": vivino_image_url,
        "price_needs_ai": price_needs_ai,
        "previous": previous,
    })
    # Vivino profile (taste, flavours, style, awards, critics): a few more
    # requests, so it follows in the background and the card reloads.
    if updated_wine and updated_wine.get("vivino_id"):
        hass.async_create_task(async_apply_vivino_profile(hass, updated_wine["id"]))


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/revert_vivino_match",
        vol.Required("wine_id"): str,
        vol.Optional("previous", default={}): dict,
    }
)
@websocket_api.async_response
async def ws_revert_vivino_match(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Undo a Vivino lookup the user says matched the wrong wine.

    `previous` is the snapshot ws_refresh_wine returned (empty when rejecting
    a match made earlier). The rejected Vivino page is remembered and the
    wine's tie to it is cut: its id, link flag and the Vivino rating, which
    came from that page. Only when the snapshot holds a different Vivino page
    (a good one the lookup replaced) is that one put back instead.
    """
    storage = hass.data[DOMAIN]["storage"]
    wine = storage.get_wine(msg["wine_id"])
    if not wine:
        connection.send_result(msg["id"], {"error": "Wine not found."})
        return
    restore = {k: v for k, v in msg["previous"].items() if k not in _INSTANCE_ONLY_FIELDS}
    rejected = list(wine.get("vivino_rejected_ids") or [])
    bad_id = wine.get("vivino_id")
    if bad_id and bad_id not in rejected:
        rejected.append(bad_id)
    restore["vivino_rejected_ids"] = rejected
    if restore.get("vivino_id") in (None, bad_id):
        restore.update({
            "vivino_id": None, "vivino_linked": False,
            "rating": None, "ratings_count": None,
            # The profile came from that page too.
            **PROFILE_CLEAR,
        })
    updated = storage.update_wine(msg["wine_id"], restore)
    if updated:
        _propagate_to_duplicates(storage, updated, restore)
    await storage.async_save()
    hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"wine": updated})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/unlink_vivino",
        vol.Required("wine_id"): str,
    }
)
@websocket_api.async_response
async def ws_unlink_vivino(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Remove the Vivino page tied to a wine (the data already fetched stays)."""
    storage = hass.data[DOMAIN]["storage"]
    updates = {"vivino_linked": False, "vivino_id": None}
    updated = storage.update_wine(msg["wine_id"], updates)
    if not updated:
        connection.send_result(msg["id"], {"error": "Wine not found."})
        return
    _propagate_to_duplicates(storage, updated, updates)
    await storage.async_save()
    hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"wine": updated})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/analyze_single_wine",
        vol.Required("wine_id"): str,
    }
)
@websocket_api.async_response
async def ws_analyze_single_wine(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Analyze a single wine with AI for disposition, drink dates, and ratings."""
    gemini = hass.data[DOMAIN].get("gemini")
    if not gemini:
        connection.send_result(
            msg["id"],
            {"error": "Gemini API key not configured."},
        )
        return

    storage = hass.data[DOMAIN]["storage"]
    wine = storage.get_wine(msg["wine_id"])
    if not wine:
        connection.send_result(msg["id"], {"error": "Wine not found."})
        return

    currency = _get_metadata_currency(hass)
    language = _get_metadata_language(hass)
    vivino_window = await _vivino_drinking_window(hass, wine)
    result = await gemini.analyze_single_wine(
        wine, language, currency, price_factor=_price_factor(hass, wine), storage_temp=_wine_storage_temp(hass, wine),
        storage_since=_wine_storage_since(wine), vivino_window=vivino_window,
    )
    if "error" in result:
        connection.send_result(msg["id"], {"error": result["error"]})
        return

    # Apply results to wine
    updates = _build_ai_updates(wine, result, currency, language, vivino_window)

    _LOGGER.debug("Final updates for wine %s: %s", msg["wine_id"], list(updates.keys()))
    # Same split as the Vivino path: the check is always recorded, the update
    # only when the AI actually added something.
    now = datetime.now(timezone.utc).isoformat()
    if updates:
        updates["ai_updated_at"] = now
    updates["ai_checked_at"] = now
    updated_wine = storage.update_wine(msg["wine_id"], updates)
    if updated_wine:
        _propagate_to_duplicates(storage, updated_wine, updates)
    await storage.async_save()
    hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"wine": updated_wine, "analysis": result})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/reset_ai_content",
        vol.Required("wine_id"): str,
    }
)
@websocket_api.async_response
async def ws_reset_ai_content(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Clear a wine's description/food_pairings so the next AI or Vivino
    lookup regenerates them from scratch, instead of being silently kept
    because the field isn't "empty" and its language tag (wrongly or not)
    already claims to match. A manual escape hatch for text that's stuck
    in the wrong language despite the staleness checks in _build_ai_updates
    and _apply_vivino_text_fields — safer than trying to guess every case
    those checks should also cover.
    """
    storage = hass.data[DOMAIN]["storage"]
    wine = storage.get_wine(msg["wine_id"])
    if not wine:
        connection.send_result(msg["id"], {"error": "Wine not found."})
        return

    updates = {
        "description": "",
        "description_language": "",
        "food_pairings": "",
        "food_pairings_language": "",
    }
    updated_wine = storage.update_wine(msg["wine_id"], updates)
    if updated_wine:
        _propagate_to_duplicates(storage, updated_wine, updates)
    await storage.async_save()
    hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"wine": updated_wine})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/batch_analyze_wines",
        vol.Optional("wine_ids"): [str],
    }
)
@websocket_api.async_response
async def ws_batch_analyze_wines(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Batch AI analysis: run analyze_single_wine on every wine, or a subset."""
    gemini = hass.data[DOMAIN].get("gemini")
    if not gemini:
        connection.send_result(
            msg["id"],
            {"error": "Gemini API key not configured."},
        )
        return

    storage = hass.data[DOMAIN]["storage"]
    wines = _select_wines(storage, msg.get("wine_ids"))
    if not wines:
        connection.send_result(msg["id"], {"error": "No wines to analyze."})
        return

    language = _get_metadata_language(hass)
    currency = _get_metadata_currency(hass)
    updated = 0
    unchanged = 0
    errors = 0
    total = len(wines)

    # Identical bottles (same name + winery + vintage — the key
    # _propagate_to_duplicates matches on) share the result of one AI call:
    # analyze one representative and let propagation fill in its twins.
    # Counters stay per bottle so they add up to `total`.
    groups: dict[tuple, list[dict[str, Any]]] = {}
    for wine in wines:
        key = (
            wine.get("name", ""), wine.get("winery", ""), wine.get("vintage"), size_id(wine),
        )
        groups.setdefault(key, []).append(wine)

    for members in groups.values():
        wine = members[0]
        n = len(members)
        try:
            vivino_window = await _vivino_drinking_window(hass, wine)
            result = await gemini.analyze_single_wine(
                wine, language, currency, price_factor=_price_factor(hass, wine), storage_temp=_wine_storage_temp(hass, wine),
                storage_since=_wine_storage_since(wine), vivino_window=vivino_window,
            )
            if "error" in result:
                _LOGGER.warning(
                    "Batch AI: error for wine %s: %s",
                    wine.get("id"), result["error"],
                )
                errors += n
                continue

            updates = _build_ai_updates(wine, result, currency, language, vivino_window)
            had_changes = bool(updates)

            # The check is always recorded; the update timestamp only moves
            # when the AI actually added something. A checked_at newer than
            # updated_at is exactly "this retry found nothing new".
            now = datetime.now(timezone.utc).isoformat()
            if had_changes:
                updates["ai_updated_at"] = now
            updates["ai_checked_at"] = now
            storage.update_wine(wine["id"], updates)
            _propagate_to_duplicates(storage, wine, updates)
            if had_changes:
                updated += n
            else:
                unchanged += n

            # Small delay between API calls to avoid rate limits
            await asyncio.sleep(0.5)

        except Exception as err:
            _LOGGER.warning(
                "Batch AI: exception for wine %s: %s", wine.get("id"), err
            )
            errors += n

    if updated or unchanged:
        await storage.async_save()
        hass.bus.async_fire(f"{DOMAIN}_updated")

    connection.send_result(
        msg["id"],
        {"updated": updated, "unchanged": unchanged, "total": total, "errors": errors},
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/batch_refresh_vivino",
        vol.Optional("photo_mode", default="keep"): vol.In(["keep", "replace"]),
        vol.Optional("ai_fallback", default="skip"): vol.In(["skip", "use"]),
        vol.Optional("wine_ids"): [str],
    }
)
@websocket_api.async_response
async def ws_batch_refresh_vivino(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Batch Vivino refresh: look up every wine on Vivino, or a subset."""
    vivino = hass.data[DOMAIN].get("vivino")
    if not vivino:
        connection.send_result(
            msg["id"],
            {"error": "Vivino client not available."},
        )
        return

    storage = hass.data[DOMAIN]["storage"]
    wines = _select_wines(storage, msg.get("wine_ids"))
    if not wines:
        connection.send_result(msg["id"], {"error": "No wines to refresh."})
        return

    photo_mode = msg.get("photo_mode", "keep")
    ai_fallback_mode = msg.get("ai_fallback", "skip")  # "skip" | "use" — chosen upfront by the user
    language = _get_metadata_language(hass)
    currency = _get_metadata_currency(hass)
    updated = 0
    unchanged = 0
    errors = 0
    photos_updated = 0
    photos_kept = 0
    mismatched = 0
    ai_fallback_used = 0
    total = len(wines)

    # Identical bottles (same name + winery + vintage) share one lookup —
    # and one possible AI call — via _propagate_to_duplicates. Counters stay
    # per bottle so they add up to `total`.
    groups: dict[tuple, list[dict[str, Any]]] = {}
    for wine in wines:
        key = (
            wine.get("name", ""), wine.get("winery", ""), wine.get("vintage"), size_id(wine),
        )
        groups.setdefault(key, []).append(wine)

    for members in groups.values():
        wine = members[0]
        n = len(members)
        try:
            # Build search query
            parts = []
            if wine.get("winery"):
                parts.append(wine["winery"])
            if wine.get("name"):
                parts.append(wine["name"])
            if wine.get("vintage"):
                parts.append(str(wine["vintage"]))
            query = " ".join(parts) if parts else ""

            # If this wine's Vivino id is already known, look it up
            # directly — no query ambiguity, exact vintage from its own
            # vintage list. Falls back to text search if that fails.
            # A whisky skips Vivino altogether and only gets the AI
            # fallback below, if the user opted into it for this run.
            lookup = None
            if wine.get("vivino_id") and wine.get("vivino_linked") and not _is_spirit(wine):
                # User-chosen link: trusted as is, never re-searched.
                lookup = await vivino.get_wine_by_id(wine["vivino_id"], wine.get("vintage"), language)
            elif wine.get("vivino_id") and not _is_spirit(wine):
                lookup = await _lookup_known_vivino_id(vivino, wine, language)

            if not lookup and not _is_spirit(wine) and not wine.get("vivino_linked"):
                if not query:
                    continue

                # fetch_extras=False: skip the extra description/food_pairings
                # HTML request here — it would ~double request volume across a
                # whole cellar's worth of wines. Individual refresh still does it.
                result = await vivino.search_wine(
                    query, language, currency, wine.get("vintage"), fetch_extras=False, wine_type=wine.get("type"),
                )
                lookup = result[0] if result else None
                if lookup and (
                    not _vivino_match_is_trustworthy(wine, lookup) or _is_rejected_match(wine, lookup)
                ):
                    _LOGGER.debug(
                        "Batch Vivino: match for '%s' looks unrelated (%s %s), falling back to AI",
                        query, lookup.get("winery"), lookup.get("name"),
                    )
                    lookup = None

            if not lookup:
                # No usable Vivino match. Only fall back to AI if the user
                # opted into it upfront for this batch run — never silently.
                mismatched += n
                gained_data = False
                gemini = hass.data[DOMAIN].get("gemini") if ai_fallback_mode == "use" else None
                if gemini:
                    try:
                        fb_window = await _vivino_drinking_window(hass, wine)
                        ai_result = await gemini.analyze_single_wine(
                            wine, language, currency, price_factor=_price_factor(hass, wine), storage_temp=_wine_storage_temp(hass, wine),
                            storage_since=_wine_storage_since(wine), vivino_window=fb_window,
                        )
                        if "error" not in ai_result:
                            ai_updates = _build_ai_updates(
                                wine, ai_result, currency, language, fb_window,
                            )
                            had_ai_changes = bool(ai_updates)
                            ai_now = datetime.now(timezone.utc).isoformat()
                            if had_ai_changes:
                                ai_updates["ai_updated_at"] = ai_now
                            ai_updates["ai_checked_at"] = ai_now
                            storage.update_wine(wine["id"], ai_updates)
                            _propagate_to_duplicates(storage, wine, ai_updates)
                            if had_ai_changes:
                                updated += n
                                ai_fallback_used += n
                                gained_data = True
                    except Exception as err:
                        _LOGGER.debug(
                            "Batch: AI fallback failed for wine %s: %s", wine.get("id"), err
                        )
                # Record the Vivino check even though it found nothing, or the
                # wine is reported as never looked up forever. It stays a
                # check, not an update — nothing was learned. Counted as
                # unchanged only when the AI fallback didn't rescue it either,
                # so no wine lands in both totals.
                storage.update_wine(
                    wine["id"],
                    {"vivino_checked_at": datetime.now(timezone.utc).isoformat()},
                )
                if not gained_data:
                    unchanged += n
                await asyncio.sleep(1.0)
                continue

            updates: dict[str, Any] = {}
            ai_price_used = False

            # Always update enrichment fields from Vivino
            _apply_vivino_facts(updates, wine, lookup)
            _apply_vivino_text_fields(updates, wine, lookup, language)
            if lookup.get("drink_window"):
                _apply_vivino_window(
                    updates, wine,
                    {"drink_window": lookup["drink_window"], "drink_by": lookup["drink_by"]},
                )

            # Photo: only overwrite an existing photo when the user opted in
            # via photo_mode="replace"; otherwise leave the user's photo alone.
            candidate_image = lookup.get("image_url")
            if candidate_image and candidate_image != wine.get("image_url"):
                if not wine.get("image_url") or photo_mode == "replace":
                    updates["image_url"] = candidate_image
                    photos_updated += n
                else:
                    photos_kept += n

            # Vivino price as retail_price
            if wine.get("price_locked"):
                pass  # the user froze this price: no scan may change it
            elif lookup.get("price"):
                updates["retail_price"] = round(lookup["price"] * _price_factor(hass, wine), 2)
                updates["retail_price_currency"] = currency
            elif ai_fallback_mode == "use" and (
                not wine.get("retail_price") or wine.get("retail_price_currency") != currency
            ):
                # Fallback: use Gemini AI to estimate retail price — also
                # fires when the stored price is in a different currency.
                # Only when the user opted into AI for this batch run.
                gemini = hass.data[DOMAIN].get("gemini")
                if gemini:
                    try:
                        ai_result = await gemini.analyze_single_wine(
                            wine, language, currency, price_factor=_price_factor(hass, wine), storage_temp=_wine_storage_temp(hass, wine), storage_since=_wine_storage_since(wine)
                        )
                        ai_price = ai_result.get("estimated_price")
                        if ai_price:
                            _LOGGER.debug(
                                "Batch: Gemini estimated price for %s: %s",
                                wine.get("id"), ai_price,
                            )
                            updates["retail_price"] = ai_price
                            updates["retail_price_currency"] = currency
                            ai_price_used = True
                    except Exception as err:
                        _LOGGER.debug("Batch: Gemini price fallback failed: %s", err)

            # Clear bad descriptions
            cur_desc = wine.get("description", "")
            bad_keywords = ("forbidden", "underage", "try searching", "page is blocked")
            if cur_desc and any(kw in cur_desc.lower() for kw in bad_keywords):
                if "description" not in updates:
                    updates["description"] = ""

            # Only fill in fields that are currently empty
            for key in ("region", "country", "type"):
                val = lookup.get(key)
                if val and not wine.get(key):
                    updates[key] = val

            had_changes = bool(updates)
            now = datetime.now(timezone.utc).isoformat()
            updates["vivino_checked_at"] = now
            if had_changes:
                updates["vivino_updated_at"] = now
            # Keep an existing id (a vintage id for account-synced bottles).
            if lookup.get("vivino_id") and not _keeps_vivino_id(wine):
                updates["vivino_id"] = lookup["vivino_id"]
            if ai_price_used:
                updates["ai_updated_at"] = now
                updates["ai_checked_at"] = now
            storage.update_wine(wine["id"], updates)
            _propagate_to_duplicates(storage, wine, updates)
            # Profile of the vintage (propagated to identical bottles too).
            await async_apply_vivino_profile(hass, wine["id"], save=False)
            if had_changes:
                updated += n
            else:
                unchanged += n

            # Small delay to avoid rate limits
            await asyncio.sleep(1.0)

        except Exception as err:
            _LOGGER.warning(
                "Batch Vivino: exception for wine %s: %s", wine.get("id"), err
            )
            errors += n

    if updated or unchanged:
        await storage.async_save()
        hass.bus.async_fire(f"{DOMAIN}_updated")

    connection.send_result(
        msg["id"],
        {
            "updated": updated,
            "unchanged": unchanged,
            "total": total,
            "errors": errors,
            "photos_updated": photos_updated,
            "photos_kept": photos_kept,
            "mismatched": mismatched,
            "ai_fallback_used": ai_fallback_used,
        },
    )


# --- AI placement plan ---

# The card sends the free places it knows about and applies the answer itself,
# once the user has agreed: this command moves nothing.
_PLAN_PLACE = vol.Schema(
    {
        vol.Required("id"): vol.All(str, vol.Length(min=1, max=10)),
        vol.Required("name"): vol.All(str, vol.Length(max=200)),
        vol.Required("free"): vol.All(int, vol.Range(min=1)),
        vol.Optional("types", default=[]): [str],
        vol.Optional("stage", default=""): vol.In(["", "soon", "keep"]),
        vol.Optional("note", default=""): vol.All(str, vol.Length(max=MAX_NOTE)),
        vol.Optional("holds", default=[]): vol.All([vol.All(str, vol.Length(max=200))], vol.Length(max=20)),
    }
)


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/plan_placement",
        vol.Required("wine_ids"): vol.All([str], vol.Length(min=1, max=40)),
        vol.Required("places"): vol.All([_PLAN_PLACE], vol.Length(min=1, max=100)),
    }
)
@websocket_api.async_response
async def ws_plan_placement(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Ask the AI where a batch of unassigned bottles should go."""
    gemini = hass.data[DOMAIN].get("gemini")
    if not gemini:
        connection.send_result(msg["id"], {"error": "AI is not configured."})
        return
    storage = hass.data[DOMAIN]["storage"]
    wines = [w for w in map(storage.get_wine, msg["wine_ids"]) if w]
    if not wines:
        connection.send_result(msg["id"], {"placements": {}})
        return
    connection.send_result(
        msg["id"],
        await gemini.plan_placement(wines, msg["places"], _get_metadata_language(hass)),
    )


# --- Wine List Scanner ---


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/extract_wine_list",
        vol.Required("image"): str,
    }
)
@websocket_api.async_response
async def ws_extract_wine_list(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Extract wines from a restaurant wine list photo using Gemini Vision."""
    gemini = hass.data[DOMAIN].get("gemini")
    if not gemini:
        connection.send_result(
            msg["id"],
            {"error": "Gemini API key not configured."},
        )
        return

    result = await gemini.extract_wine_list(
        msg["image"], _get_metadata_language(hass), _get_metadata_currency(hass)
    )

    # Send result directly — on success it contains {wines, restaurant_name, currency}
    # On error it contains {error: "message"}
    connection.send_result(msg["id"], result)


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/enrich_wine_vivino",
        vol.Required("wine"): dict,
    }
)
@websocket_api.async_response
async def ws_enrich_wine_vivino(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Look up a transient wine on Vivino (not stored in cellar)."""
    vivino = hass.data[DOMAIN].get("vivino")
    if not vivino:
        connection.send_result(msg["id"], {"result": None, "error": "Vivino not available."})
        return

    wine = msg["wine"]
    if _is_spirit(wine):
        connection.send_result(msg["id"], {"result": None})
        return

    parts = []
    if wine.get("winery"):
        parts.append(wine["winery"])
    if wine.get("name"):
        parts.append(wine["name"])
    if wine.get("vintage"):
        parts.append(str(wine["vintage"]))
    query = " ".join(parts)

    if not query:
        connection.send_result(msg["id"], {"result": None, "error": "No search query."})
        return

    try:
        result = await vivino.search_wine(
            query, _get_metadata_language(hass), _get_metadata_currency(hass), wine.get("vintage"),
            wine_type=wine.get("type"),
        )
        if not result:
            connection.send_result(msg["id"], {"result": None})
            return
        lookup = result[0]
        if not _vivino_match_is_trustworthy(wine, lookup) or _is_rejected_match(wine, lookup):
            connection.send_result(msg["id"], {"result": None})
            return
        await _fill_from_search_page(vivino, wine, lookup, _get_metadata_language(hass))
        connection.send_result(msg["id"], {"result": lookup})
    except Exception as err:
        _LOGGER.warning("Vivino enrich error: %s", err)
        connection.send_result(msg["id"], {"result": None, "error": str(err)})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/analyze_wine_transient",
        vol.Required("wine"): dict,
    }
)
@websocket_api.async_response
async def ws_analyze_wine_transient(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """AI analysis for a transient wine (not stored in cellar)."""
    gemini = hass.data[DOMAIN].get("gemini")
    if not gemini:
        connection.send_result(msg["id"], {"result": None, "error": "Gemini not configured."})
        return

    try:
        result = await gemini.analyze_single_wine(msg["wine"], _get_metadata_language(hass), _get_metadata_currency(hass), price_factor=_price_factor(hass, msg["wine"]))
        if "error" in result:
            connection.send_result(msg["id"], {"result": None, "error": result["error"]})
        else:
            connection.send_result(msg["id"], {"result": result})
    except Exception as err:
        _LOGGER.warning("Transient AI analysis error: %s", err)
        connection.send_result(msg["id"], {"result": None, "error": str(err)})


# ── Buy List ──────────────────────────────────────────────────────────


@websocket_api.websocket_command({vol.Required("type"): "wine_cellar/get_buy_list"})
@callback
def ws_get_buy_list(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return all buy list items."""
    storage = hass.data[DOMAIN]["storage"]
    connection.send_result(msg["id"], {"buy_list": storage.buy_list})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/add_to_buy_list",
        vol.Required("wine"): dict,
    }
)
@websocket_api.async_response
async def ws_add_to_buy_list(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Add a wine to the buy list, then auto-enrich with Vivino."""
    storage = hass.data[DOMAIN]["storage"]
    item = storage.add_buy_list_item(msg["wine"])
    await storage.async_save()
    hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"item": item})

    # Auto-enrich in background
    hass.async_create_task(_auto_enrich_buy_list_item(hass, item))


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/update_buy_list_item",
        vol.Required("item_id"): str,
        vol.Required("updates"): dict,
    }
)
@websocket_api.async_response
async def ws_update_buy_list_item(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Update a buy list item's fields."""
    storage = hass.data[DOMAIN]["storage"]
    item = storage.update_buy_list_item(msg["item_id"], msg["updates"])
    if item:
        await storage.async_save()
        hass.bus.async_fire(f"{DOMAIN}_updated")
        connection.send_result(msg["id"], {"item": item})
    else:
        connection.send_result(msg["id"], {"error": "Item not found."})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/remove_from_buy_list",
        vol.Required("item_id"): str,
    }
)
@websocket_api.async_response
async def ws_remove_from_buy_list(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Remove a wine from the buy list."""
    storage = hass.data[DOMAIN]["storage"]
    success = storage.remove_buy_list_item(msg["item_id"])
    if success:
        await storage.async_save()
        hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"success": success})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/move_to_cellar",
        vol.Required("item_id"): str,
        vol.Required("cabinet_id"): str,
        vol.Optional("row"): int,
        vol.Optional("col"): int,
        vol.Optional("zone", default=""): str,
        vol.Optional("depth", default=0): int,
    }
)
@websocket_api.async_response
async def ws_move_to_cellar(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Move a wine from buy list to cellar."""
    storage = hass.data[DOMAIN]["storage"]
    item = storage.get_buy_list_item(msg["item_id"])
    if not item:
        connection.send_result(msg["id"], {"error": "Item not found in buy list."})
        return

    # Build wine data from buy list item + location
    wine_data = {**item}
    wine_data.pop("id", None)
    wine_data["cabinet_id"] = msg["cabinet_id"]
    wine_data["row"] = msg.get("row")
    wine_data["col"] = msg.get("col")
    wine_data["zone"] = msg.get("zone", "")
    wine_data["depth"] = msg.get("depth", 0)
    problem = storage.size_problem(wine_data)
    if problem:
        connection.send_error(msg["id"], "size_not_accepted", problem)
        return
    # Bought now, as far as we know; editable on the bottle afterwards.
    wine_data["purchase_date"] = item.get("purchase_date") or dt_util.now().date().isoformat()

    wine = storage.add_wine(wine_data)
    storage.remove_buy_list_item(msg["item_id"])
    await storage.async_save()
    hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"wine": wine})


# ── Wine History ─────────────────────────────────────────────────────


@websocket_api.websocket_command({vol.Required("type"): "wine_cellar/get_wine_history"})
@callback
def ws_get_wine_history(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return wine removal history."""
    storage = hass.data[DOMAIN]["storage"]
    connection.send_result(msg["id"], {"history": storage.wine_history})


@websocket_api.websocket_command({vol.Required("type"): "wine_cellar/clear_wine_history"})
@websocket_api.async_response
async def ws_clear_wine_history(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Clear all wine removal history."""
    storage = hass.data[DOMAIN]["storage"]
    storage._data["wine_history"] = []
    await storage.async_save()
    connection.send_result(msg["id"], {"success": True})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/delete_history_entry",
        vol.Required("history_id"): str,
    }
)
@websocket_api.async_response
async def ws_delete_history_entry(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Delete a single history entry permanently."""
    storage = hass.data[DOMAIN]["storage"]
    if not storage.delete_history_entry(msg["history_id"]):
        connection.send_error(msg["id"], "not_found", "History entry not found")
        return
    await storage.async_save()
    connection.send_result(msg["id"], {"success": True})


_HISTORY_LOG_KEYS = ("personal_rating", "drink_notes", "buy_again")


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/update_history_entry",
        vol.Required("history_id"): str,
        vol.Optional("personal_rating"): vol.Any(
            None, vol.All(vol.Coerce(float), vol.Range(min=0, max=5))
        ),
        vol.Optional("drink_notes"): str,
        vol.Optional("buy_again"): bool,
    }
)
@websocket_api.async_response
async def ws_update_history_entry(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Save the tasting log (rating, notes, buy again) of a history entry."""
    storage = hass.data[DOMAIN]["storage"]
    updates = {k: msg[k] for k in _HISTORY_LOG_KEYS if k in msg}
    entry = storage.update_history_entry(msg["history_id"], updates)
    if entry is None:
        connection.send_error(msg["id"], "not_found", "History entry not found")
        return
    await storage.async_save()
    # Buy again adds/removes a Buy List item, which the card shows.
    hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"entry": entry})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/restore_wine",
        vol.Required("history_id"): str,
    }
)
@websocket_api.async_response
async def ws_restore_wine(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Restore a wine from history back into the cellar as unassigned."""
    storage = hass.data[DOMAIN]["storage"]
    wine = storage.restore_wine(msg["history_id"])
    if wine:
        await storage.async_save()
        hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"wine": wine})


# ── Backup / Restore / Import ────────────────────────────────────────


@websocket_api.websocket_command({vol.Required("type"): "wine_cellar/get_backup"})
@websocket_api.async_response
async def ws_get_backup(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return a full backup of all cellar data."""
    storage = hass.data[DOMAIN]["storage"]
    backup = storage.get_backup_data()
    # Photos live on disk now, but a backup has to stand on its own: read them
    # back inline so restoring onto a fresh install does not depend on files
    # this backup never carried. Paid once per backup, not once per page load.
    backup[CONF_WINES] = await photos.inline_for_backup(hass, backup[CONF_WINES])
    backup[CONF_WINE_HISTORY] = await photos.inline_for_backup(
        hass, backup[CONF_WINE_HISTORY]
    )
    backup["version"] = "1.0"
    backup["timestamp"] = datetime.now(timezone.utc).isoformat()
    connection.send_result(msg["id"], backup)


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/restore_backup",
        vol.Required("backup"): dict,
    }
)
@websocket_api.async_response
async def ws_restore_backup(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Restore cellar data from a backup JSON."""
    storage = hass.data[DOMAIN]["storage"]
    backup = msg["backup"]

    wines = backup.get("wines", [])
    cabinets = backup.get("cabinets", [])
    buy_list = backup.get("buy_list", [])
    wine_history = backup.get("wine_history", [])
    settings = backup.get("settings")

    if not isinstance(wines, list) or not isinstance(cabinets, list):
        connection.send_result(
            msg["id"],
            {"error": "Invalid backup format: wines and cabinets must be arrays."},
        )
        return

    counts = storage.restore_data(wines, cabinets, buy_list, wine_history, settings)
    # A backup carries its photos inline; put them back on disk, and drop any
    # file the restored cellar no longer refers to.
    await photos.externalise_all(hass, storage.wines)
    await photos.externalise_all(hass, storage.wine_history)
    await photos.prune(hass, storage.wines, storage.wine_history, storage.buy_list)
    await storage.async_save()
    hass.bus.async_fire(f"{DOMAIN}_updated")

    _LOGGER.info(
        "Backup restored: %d wines, %d cabinets, %d buy list items",
        counts["wines"], counts["cabinets"], counts["buy_list"],
    )
    connection.send_result(msg["id"], {"success": True, **counts})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/import_wines",
        vol.Required("wines"): list,
        vol.Optional("mode", default="add"): vol.In(["add", "update"]),
    }
)
@websocket_api.async_response
async def ws_import_wines(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Batch import wines: add as new, or update existing ones by id."""
    storage = hass.data[DOMAIN]["storage"]
    counts = storage.import_wines(msg["wines"], msg.get("mode", "add"))
    await storage.async_save()
    hass.bus.async_fire(f"{DOMAIN}_updated")

    _LOGGER.info(
        "CSV import (%s): %d added, %d updated, %d locations skipped",
        msg.get("mode", "add"), counts["added"], counts["updated"],
        counts["location_skipped"],
    )
    connection.send_result(
        msg["id"],
        {
            "imported": counts["added"],
            "updated": counts["updated"],
            "location_skipped": counts["location_skipped"],
        },
    )


# ── Vivino Account Sync ──────────────────────────────────────────────


@websocket_api.websocket_command(
    {
        vol.Required("type"): "wine_cellar/sync_vivino",
        vol.Optional("target", default="all"): vol.In(
            ["all", "cellar", "wishlist", "my_wines"]
        ),
    }
)
@websocket_api.async_response
async def ws_sync_vivino(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Sync the user's Vivino cellar/wishlist into local storage."""
    client = hass.data[DOMAIN].get("vivino_account")
    if not client:
        connection.send_result(
            msg["id"],
            {
                "error": "No Vivino account configured. Add your Vivino email "
                "and password via Settings > Integrations > Cork Dork > Configure.",
            },
        )
        return

    from .vivino_account import VivinoAuthError, async_sync_from_vivino

    storage = hass.data[DOMAIN]["storage"]
    target = msg.get("target", "all")
    try:
        result = await async_sync_from_vivino(
            hass,
            storage,
            client,
            sync_cellar=target in ("all", "cellar"),
            sync_wishlist=target in ("all", "wishlist"),
            sync_my_wines=target in ("all", "my_wines"),
        )
    except VivinoAuthError as err:
        connection.send_result(msg["id"], {"error": f"Vivino login failed: {err}"})
        return
    except Exception as err:
        _LOGGER.warning("Vivino sync failed: %s", err)
        connection.send_result(msg["id"], {"error": str(err)})
        return

    connection.send_result(msg["id"], result)


@websocket_api.websocket_command({vol.Required("type"): "wine_cellar/vivino_status"})
@callback
def ws_vivino_status(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return Vivino account connection status and last sync result."""
    domain_data = hass.data.get(DOMAIN, {})
    client = domain_data.get("vivino_account")
    storage = domain_data.get("storage")
    last_sync = None
    if storage:
        last_sync = storage.get_vivino_sync_status()
    if not last_sync:
        last_sync = domain_data.get("vivino_sync_status")
    connection.send_result(
        msg["id"],
        {
            "configured": client is not None,
            "user_id": client.user_id if client else None,
            "alias": client.alias if client else "",
            "last_sync": last_sync,
        },
    )


# ── Cloud Sync (save/load backup file) ─────────────────────────────


import json
from pathlib import Path


def _get_backup_keep(hass: HomeAssistant) -> int:
    """How many server backups to retain (0 = keep everything)."""
    raw = hass.data[DOMAIN]["storage"].settings.get(
        CONF_SERVER_BACKUP_KEEP, DEFAULT_SERVER_BACKUP_KEEP
    )
    try:
        return max(0, int(raw))
    except (TypeError, ValueError):
        return DEFAULT_SERVER_BACKUP_KEEP


def _get_server_backup_dir(hass: HomeAssistant) -> Path:
    """Return the server backup directory path (no filesystem access).

    Creating it is left to the executor jobs below: mkdir() blocks, and every
    caller here runs on the event loop.
    """
    return Path(hass.config.config_dir) / "wine_cellar_backups"


@websocket_api.websocket_command({vol.Required("type"): "wine_cellar/server_backup_save"})
@websocket_api.async_response
async def ws_server_backup_save(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Save a timestamped cellar backup to the HA server."""
    storage = hass.data[DOMAIN]["storage"]
    backup = storage.get_backup_data()
    backup["version"] = "1.0"
    now = datetime.now(timezone.utc)
    backup["timestamp"] = now.isoformat()

    filename = f"wine_cellar_{now.strftime('%Y%m%d_%H%M%S')}.json"
    backup_dir = _get_server_backup_dir(hass)
    backup_path = backup_dir / filename

    keep = _get_backup_keep(hass)

    def _write() -> int:
        backup_dir.mkdir(exist_ok=True)
        backup_path.write_text(json.dumps(backup, indent=2), "utf-8")
        if keep <= 0:
            return 0
        # Newest first, so everything past the retention count is the tail.
        existing = sorted(backup_dir.glob("wine_cellar_*.json"), reverse=True)
        pruned = 0
        for old_file in existing[keep:]:
            try:
                old_file.unlink()
                pruned += 1
            except OSError as err:
                _LOGGER.warning("Could not prune old backup %s: %s", old_file, err)
        return pruned

    try:
        pruned = await hass.async_add_executor_job(_write)
        _LOGGER.info("Server backup saved to %s (pruned %d old)", backup_path, pruned)
        connection.send_result(msg["id"], {
            "success": True,
            "filename": filename,
            "wines": len(backup.get("wines", [])),
            "cabinets": len(backup.get("cabinets", [])),
            "buy_list": len(backup.get("buy_list", [])),
            "timestamp": backup["timestamp"],
            "pruned": pruned,
        })
    except Exception as err:
        _LOGGER.error("Failed to save server backup: %s", err)
        connection.send_result(msg["id"], {"error": str(err)})


@websocket_api.websocket_command({vol.Required("type"): "wine_cellar/server_backup_list"})
@websocket_api.async_response
async def ws_server_backup_list(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """List available server backups."""
    backup_dir = _get_server_backup_dir(hass)

    def _list_backups() -> list[dict]:
        if not backup_dir.is_dir():
            return []
        files = sorted(backup_dir.glob("wine_cellar_*.json"), reverse=True)
        result = []
        for f in files:
            try:
                data = json.loads(f.read_text("utf-8"))
                result.append({
                    "filename": f.name,
                    "timestamp": data.get("timestamp", ""),
                    "wines": len(data.get("wines", [])),
                    "cabinets": len(data.get("cabinets", [])),
                    "buy_list": len(data.get("buy_list", [])),
                    "size": f.stat().st_size,
                })
            except Exception:
                result.append({"filename": f.name, "error": "unreadable"})
        return result

    try:
        backups = await hass.async_add_executor_job(_list_backups)
        connection.send_result(msg["id"], {
            "backups": backups,
            "keep": _get_backup_keep(hass),
            "keep_choices": SERVER_BACKUP_KEEP_CHOICES,
        })
    except Exception as err:
        _LOGGER.error("Failed to list server backups: %s", err)
        connection.send_result(msg["id"], {"error": str(err)})


@websocket_api.websocket_command({
    vol.Required("type"): "wine_cellar/server_backup_delete",
    vol.Required("filename"): str,
})
@websocket_api.async_response
async def ws_server_backup_delete(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Delete a single server backup file."""
    backup_dir = _get_server_backup_dir(hass)
    backup_path = backup_dir / msg["filename"]

    # Same guard as restore: never let a crafted name escape the directory.
    if backup_path.resolve().parent != backup_dir.resolve():
        connection.send_result(msg["id"], {"error": "Invalid filename."})
        return
    if not backup_path.name.startswith("wine_cellar_") or backup_path.suffix != ".json":
        connection.send_result(msg["id"], {"error": "Not a cellar backup file."})
        return

    def _delete() -> bool:
        if not backup_path.exists():
            return False
        backup_path.unlink()
        return True

    try:
        deleted = await hass.async_add_executor_job(_delete)
        if not deleted:
            connection.send_result(msg["id"], {"error": f"Backup not found: {msg['filename']}"})
            return
        _LOGGER.info("Server backup deleted: %s", backup_path)
        connection.send_result(msg["id"], {"success": True, "filename": msg["filename"]})
    except Exception as err:
        _LOGGER.error("Failed to delete server backup: %s", err)
        connection.send_result(msg["id"], {"error": str(err)})


@websocket_api.websocket_command({
    vol.Required("type"): "wine_cellar/server_backup_restore",
    vol.Required("filename"): str,
})
@websocket_api.async_response
async def ws_server_backup_restore(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Restore cellar from a server backup file."""
    backup_dir = _get_server_backup_dir(hass)
    backup_path = backup_dir / msg["filename"]

    # Prevent path traversal
    if not backup_path.resolve().parent == backup_dir.resolve():
        connection.send_result(msg["id"], {"error": "Invalid filename."})
        return

    if not backup_path.exists():
        connection.send_result(msg["id"], {"error": f"Backup not found: {msg['filename']}"})
        return

    try:
        text = await hass.async_add_executor_job(backup_path.read_text, "utf-8")
        data = json.loads(text)

        wines = data.get("wines", [])
        cabinets = data.get("cabinets", [])
        buy_list = data.get("buy_list", [])
        wine_history = data.get("wine_history", [])
        settings = data.get("settings")

        if not isinstance(wines, list) or not isinstance(cabinets, list):
            connection.send_result(msg["id"], {"error": "Invalid backup file format."})
            return

        storage = hass.data[DOMAIN]["storage"]
        counts = storage.restore_data(wines, cabinets, buy_list, wine_history, settings)
        await storage.async_save()
        hass.bus.async_fire(f"{DOMAIN}_updated")

        _LOGGER.info(
            "Server restore from %s: %d wines, %d cabinets, %d buy list items",
            backup_path, counts["wines"], counts["cabinets"], counts["buy_list"],
        )
        connection.send_result(msg["id"], {
            "success": True,
            "filename": msg["filename"],
            "timestamp": data.get("timestamp", ""),
            **counts,
        })
    except Exception as err:
        _LOGGER.error("Failed to restore server backup: %s", err)
        connection.send_result(msg["id"], {"error": str(err)})


@websocket_api.websocket_command({vol.Required("type"): "wine_cellar/get_storage_info"})
@callback
def ws_get_storage_info(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Report the serialized size of each stored section.

    Home Assistant keeps this store in memory and rewrites the whole file on
    every save, so an unbounded history makes *every* wine edit slower, not
    just the history view. Surfacing the numbers lets the user decide when a
    purge is worth it instead of imposing an arbitrary cap.
    """
    storage = hass.data[DOMAIN]["storage"]

    def _size(value: Any) -> int:
        return len(json.dumps(value, ensure_ascii=False).encode("utf-8"))

    history = storage.wine_history
    wines = storage.wines
    cache = storage.barcode_cache

    connection.send_result(msg["id"], {
        "total_bytes": _size(storage.raw_data),
        "wines_bytes": _size(wines),
        "wines_count": len(wines),
        "history_bytes": _size(history),
        "history_count": len(history),
        "barcode_cache_bytes": _size(cache),
        "barcode_cache_count": len(cache),
    })
