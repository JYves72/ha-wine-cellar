"""Wine lookup via Vivino, UPC Item DB, and Open Food Facts."""

from __future__ import annotations

import asyncio
import json
import logging
import re
import unicodedata
from html import unescape
from typing import Any
from urllib.parse import quote, quote_plus

import aiohttp

from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.core import HomeAssistant

from .country_names import COUNTRY_CODE_NAMES

_LOGGER = logging.getLogger(__name__)

VIVINO_API_URL = "https://www.vivino.com/api/explore/explore"
VIVINO_SEARCH_URL = "https://www.vivino.com/search/wines?q={query}"
OFF_API_URL = "https://world.openfoodfacts.org/api/v0/product/{barcode}.json"
UPC_DB_URL = "https://api.upcitemdb.com/prod/trial/lookup?upc={barcode}"

# Vivino's mobile-app-facing backend. Unlike the site's search (broken for
# automated `q` queries) and HTML scraping (price is boilerplate/fake), this
# needs no special headers, cookies, or session — but still has no price
# endpoint. Only useful once a wine's id is already known from a prior
# match; it's a by-id lookup, not a search.
VIVINO_MOBILE_API_URL = "https://api.vivino.com"

# vivino.com's own search box queries this Algolia index with a search-only
# key that its public JavaScript ships. If Vivino rotates it the request fails
# and search_wine falls back to the older routes.
ALGOLIA_APP_ID = "9TAKGWJUXL"
ALGOLIA_SEARCH_KEY = "60c11b2f1068885161d95ca068d3a6ae"
ALGOLIA_URL = f"https://{ALGOLIA_APP_ID.lower()}-dsn.algolia.net/1/indexes/WINES_prod/query"


def _fix_mojibake(text: str) -> str:
    """Repair UTF-8 text that was decoded as Latin-1 ("CuvÃ©e" -> "Cuvée")."""
    try:
        return (text or "").encode("latin-1").decode("utf-8")
    except (UnicodeEncodeError, UnicodeDecodeError):
        return text or ""

# Small, stable reference tables — fetched/cached once per process instead
# of per-wine. Grape names are proper nouns (Grenache, Syrah...) that don't
# meaningfully vary by language, but food names very much do ("Vegetarian"
# vs "Végétarien") — keyed by (language, id) so a first fetch in one
# language doesn't permanently poison every other language for the rest of
# the process's life.
_GRAPE_NAME_CACHE: dict[int, str] = {}
_FOOD_NAME_CACHE: dict[tuple[str, int], str] = {}

# All Vivino wine type IDs (required filter for explore API)
ALL_WINE_TYPE_IDS = [1, 2, 3, 4, 7]  # red, white, sparkling, rosé, dessert

# Vivino itself knows no whisky, but the generic barcode databases it falls
# back to (Open Food Facts, UPC Item DB) do. These words in a product title
# or category mark the hit as type "whisky" instead of the default "red".
WHISKY_KEYWORDS = ("whisky", "whiskey", "bourbon", "scotch", "single malt")


CIDER_KEYWORDS = ("cider", "cidre", "sidra", "sidre", "perry", "poiré", "poire")


def _looks_like_cider(text: str) -> bool:
    """True when a barcode-database title/category reads as cider or perry."""
    text = text.lower()
    return any(kw in text for kw in CIDER_KEYWORDS)


# Other spirits, as whole words ("gin" must not match "original" or "Virgin").
_SPIRIT_RE = re.compile(
    r"\b(rum|rhum|gin|vodka|cognac|armagnac|brandy|calvados|tequila|mezcal"
    r"|grappa|spirits|spiritueux|eaux?[- ]de[- ]vie|liqueurs?)\b",
    re.IGNORECASE,
)


def _looks_like_spirit(text: str) -> bool:
    """True when a barcode-database title/category reads as a spirit other than whisky."""
    return bool(_SPIRIT_RE.search(text))


def _looks_like_whisky(text: str) -> bool:
    text = text.lower()
    return any(kw in text for kw in WHISKY_KEYWORDS)

# The public page of one wine, and the merchant offers it carries. An offer
# looks like {"id":..,"vintage_id":..,"amount":44.5,"type":"ppc",
# "currency":{"code":"EUR",..},"bottle_type_id":1,..}. Other "amount" values on
# the page are Vivino's subscription plans, without the "ppc" type.
VIVINO_WINE_PAGE_URL = "https://www.vivino.com/w"
_OFFER_RE = re.compile(r'"amount"\s*:\s*([0-9]+(?:\.[0-9]+)?)\s*,\s*"type"\s*:\s*"ppc"')
_OFFER_BOTTLE_RE = re.compile(r'"bottle_type_id"\s*:\s*([0-9]+)')
_OFFER_CURRENCY_RE = re.compile(r'"currency"\s*:\s*\{\s*"code"\s*:\s*"([A-Z]{3})"')
_OFFER_VINTAGE_RE = re.compile(r'"vintage_id"\s*:\s*([0-9]+)')
# 1 is the standard 75 cl bottle; 3 is a half, 4 a magnum.
_STANDARD_BOTTLE_TYPE_ID = 1


def parse_page_price(
    html: str, vintage: int | None = None, currency: str | None = None
) -> dict[str, Any] | None:
    """The best standard-bottle offer on a Vivino wine page, or None.

    Vivino lists whatever vintage is for sale, not only the one asked for, so
    the offers of `vintage` win, then those of the nearest year; the cheapest
    within that vintage is returned as {"price", "currency", "vintage",
    "exact"}. "exact" is False when the offer is for another (or an unknown)
    vintage. Vivino picks the currency from the caller's IP address: offers in
    another currency than `currency` are ignored, never relabelled.
    """
    text = html.replace("&quot;", '"')
    years: dict[int, int | None] = {}

    def year_of(vintage_id: int) -> int | None:
        if vintage_id not in years:
            found = re.search(
                r'"id"\s*:\s*%d\s*,[^{}]{0,300}?"year"\s*:\s*"?(\d{1,4})\b' % vintage_id, text
            ) or re.search(
                r'"id"\s*:\s*%d\s*,\s*"seo_name"\s*:\s*"[^"]*-(\d{4})"' % vintage_id, text
            )
            years[vintage_id] = int(found.group(1)) if found else None
        return years[vintage_id]

    wanted = int(vintage) if vintage else 0  # Vivino's year 0 is non-vintage
    best: tuple[tuple[int, float], dict[str, Any]] | None = None
    for match in _OFFER_RE.finditer(text):
        after = text[match.end() : match.end() + 250]
        bottle = _OFFER_BOTTLE_RE.search(after)
        code = _OFFER_CURRENCY_RE.search(after)
        if not bottle or int(bottle.group(1)) != _STANDARD_BOTTLE_TYPE_ID or not code:
            continue
        if currency and code.group(1) != currency:
            continue
        price = round(float(match.group(1)), 2)
        if price <= 0:
            continue
        # The vintage is written just before the amount; take the nearest one.
        before = _OFFER_VINTAGE_RE.findall(text[max(0, match.start() - 250) : match.start()])
        year = year_of(int(before[-1])) if before else None
        exact = year == wanted
        distance = 0 if exact else abs(year - wanted) if year and wanted else 9999
        rank = (distance, price)
        if best is None or rank < best[0]:
            best = (rank, {
                "price": price,
                "currency": code.group(1),
                "vintage": year or None,
                "exact": exact,
            })
    return best[1] if best else None

# The explore API requires both a country and a currency code — pick a
# country whose market Vivino actually prices in the chosen currency for.
CURRENCY_COUNTRY_CODE = {
    "USD": "US",
    "EUR": "DE",
    "GBP": "GB",
    "CHF": "CH",
    "AUD": "AU",
    "BRL": "BR",
    "CAD": "CA",
    "CNY": "CN",
    "CZK": "CZ",
    "DKK": "DK",
    "HKD": "HK",
    "HUF": "HU",
    "JPY": "JP",
    "MXN": "MX",
    "NOK": "NO",
    "NZD": "NZ",
    "PLN": "PL",
    "RON": "RO",
    "SEK": "SE",
    "SGD": "SG",
    "ZAR": "ZA",
}

# The mobile API's region.country is a bare ISO code ("fr"), not a display
# name. COUNTRY_CODE_NAMES covers the common wine-producing countries in every
# offered language: a name that comes back in the wrong language means the
# same country ends up as two filter entries (one from here, one from the AI's
# already-localized output).


def _country_name(code: str, language: str) -> str:
    names = COUNTRY_CODE_NAMES.get((code or "").lower())
    if not names:
        return ""
    return names.get(language) or names["en"]


# Reverse of COUNTRY_CODE_NAMES's English name, for sources that hand back a
# plain country name instead of an ISO code — Open Food Facts does this, in
# whatever language its own product data happens to be tagged in (usually
# English), regardless of the language this integration is configured for.
_EN_COUNTRY_NAME_TO_TRANSLATIONS = {
    names["en"].lower(): names for names in COUNTRY_CODE_NAMES.values()
}


def _translate_country_name(name: str, language: str) -> str:
    """Best-effort translation of a plain (usually English) country name.

    Falls back to the name as given for anything not in the small
    wine-producing-country table above — better than an error, and no
    worse than what came in.
    """
    if not name or language == "en":
        return name
    # A multi-value field ("Italy,France") only ever needs its first entry
    # translated — the rest is unusual enough for a wine that guessing
    # further would do more harm than good.
    first = name.split(",")[0].strip()
    names = _EN_COUNTRY_NAME_TO_TRANSLATIONS.get(first.lower())
    return names.get(language, name) if names else name


HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 "
        "(KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36"
    ),
    "Accept": "application/json",
}

# Without an explicit Accept-Language, Vivino's HTML page (food pairings,
# description) comes back server-side-localized based on IP/session
# heuristics rather than a fixed language — pin it to whatever the user has
# picked instead of leaving it to chance.
def _accept_language(language: str) -> str:
    if language == "en":
        return "en-US,en;q=0.9"
    base = language.split("-")[0]
    preferred = language if base == language else f"{language},{base};q=0.9"
    return f"{preferred},en;q=0.5"


# Generic wine-domain words carry no identifying signal on their own, so
# they're excluded before comparing query/result word overlap.
def _fold(text: str) -> str:
    """Lower-case, strip accents and turn punctuation into spaces.

    "Château de la Ligière", "chateau de la ligiere" and "CHÂTEAU-DE-LA-LIGIÈRE"
    all fold to the same words, so how a wine was typed (or how Vivino spells
    it — it often drops accents the label has) no longer decides whether two
    names match. Vivino's own search ignores accents already; this keeps our
    relevance checks from being stricter than the search itself.
    """
    text = unicodedata.normalize("NFKD", text or "")
    text = "".join(c for c in text if not unicodedata.combining(c))
    return re.sub(r"[\W_]+", " ", text.casefold()).strip()


_GENERIC_SEARCH_WORDS = {
    _fold(w) for w in (
        "chateau", "château", "domaine", "domaines", "clos", "cave", "caves", "cellar", "cellars",
        "winery", "wine", "wines", "vineyard", "vineyards", "estate", "vignoble",
        "azienda", "agricola", "agricole", "tenuta", "bodega", "bodegas", "weingut", "maison",
        "rouge", "blanc", "rose", "rosé", "red", "white", "sparkling", "nv",
        "de", "du", "des", "la", "le", "les", "et", "the", "of", "and",
        "grand", "cru", "premier",
    )
}


def _search_significant_words(text: str) -> set[str]:
    return {w for w in _fold(text).split() if w not in _GENERIC_SEARCH_WORDS and len(w) > 2}


# api.vivino.com/competitions: an award only carries the competition's id.
_COMPETITIONS = {
    1: "Decanter World Wine Awards",
    2: "International Wine Challenge",
    3: "San Francisco Chronicle Wine Competition",
    4: "International Wine & Spirit Competition",
    5: "Le Guide Hachette des Vins",
    6: "Mundus Vini",
    7: "Decanter Asia Wine Awards",
    8: "Chardonnay du Monde",
    9: "Concours Général Agricole",
    10: "Concours Mondial de Bruxelles",
    11: "Hong Kong International Wine & Spirit Competition",
    12: "Vinalies Internationales",
    13: "Six Nations Wine Challenge",
    14: "Concurso Internacional de Vinos Akatavino Sumilleres de España",
    15: "Dan Berger's International Wine and Cider Competitions",
    16: "50 Great Greek Wines",
    17: "Concours International de Lyon",
}


def _parse_awards(raw: Any) -> list[dict[str, str]]:
    """Competition awards of a vintage, newest first."""
    awards = []
    for a in raw or []:
        if not isinstance(a, dict) or a.get("Visible") is False:
            continue
        entry = {
            key: _fix_mojibake(str(value))
            for key, value in (
                ("medal", a.get("Medal")),
                ("trophy", a.get("Trophy")),
                ("score", a.get("Score")),
                ("year", a.get("Edition")),
            )
            if value not in (None, "")
        }
        if not entry.get("medal") and not entry.get("trophy"):
            continue
        competition = _COMPETITIONS.get(a.get("CompetitionID"))
        if competition:
            entry["competition"] = competition
        awards.append(entry)
    return sorted(awards, key=lambda e: e.get("year", ""), reverse=True)


def _explore_result_matches_query(query: str, result: dict[str, Any]) -> bool:
    """Guard against the explore API silently ignoring `q`.

    It has been observed to return a fixed "trending wines" list unrelated
    to the query instead of an empty/error response, so an empty result
    list isn't a reliable-enough signal on its own that the search failed.
    """
    # The vintage is part of the query but never of the result's winery/name,
    # so it would only dilute the comparison.
    query_words = {
        w for w in _search_significant_words(query) if not re.fullmatch(r"(19|20)\d\d", w)
    }
    result_words = _search_significant_words(f"{result.get('winery', '')} {result.get('name', '')}")
    if not query_words or not result_words:
        return True
    shared = query_words & result_words
    if len(shared) / len(query_words | result_words) >= 0.15:
        return True
    # Vivino often adds the appellation to a wine's name ("Le Mourre de la
    # Caille Vacqueyras"), or the query carries extra words: when almost
    # everything on the shorter side is found on the other, it is the same wine.
    return len(shared) >= 2 and len(shared) / min(len(query_words), len(result_words)) >= 0.75


def _covers_query(query: str, result: dict[str, Any]) -> bool:
    """Strict check for what the user typed: at least half of its identifying
    words must appear in the result (accent- and punctuation-insensitive).

    Vivino's own search is fuzzy ("point" finds "Pointe", an appellation alone
    finds its neighbours), which is right for a refresh but misleading in a
    list the user picks from — better to show nothing than unrelated wines.
    """
    query_words = {
        w for w in _search_significant_words(query) if not re.fullmatch(r"(19|20)\d\d", w)
    }
    if not query_words:
        return True
    result_words = _search_significant_words(f"{result.get('winery', '')} {result.get('name', '')}")
    return len(query_words & result_words) / len(query_words) >= 0.5


def _prefer_matching_type(
    results: list[dict[str, Any]], wine_type: str | None
) -> list[dict[str, Any]]:
    """Reorder results to put ones matching the wine's own type first.

    The same producer can sell a Bronzinelle (say) as a red, a rosé and a
    white under the identical name — nothing in the query text or in
    _explore_result_matches_query's word-overlap check (which deliberately
    excludes colour words like "rouge"/"rosé" as too generic to be a
    reliable signal on their own) tells those three apart, so without this
    Vivino's own ranking decides which one comes back, and a red can
    silently pick up a rosé's rating, photo and tasting notes. Reorders
    rather than filters, for the same reason _prefer_matching_vintage
    does: a type Vivino doesn't have indexed under that exact name is
    still a better fallback than nothing.
    """
    if not wine_type or not results:
        return results
    matching = [r for r in results if r.get("type") == wine_type]
    if not matching or len(matching) == len(results):
        return results
    non_matching = [r for r in results if r.get("type") != wine_type]
    return matching + non_matching


def _prefer_matching_vintage(
    results: list[dict[str, Any]], vintage: int | None
) -> list[dict[str, Any]]:
    """Reorder results to put an exact vintage match first, if one exists.

    Vivino's search commonly returns several vintages of the same wine —
    each has its own rating/price/photo — and the query text alone doesn't
    guarantee the best-ranked result is the one for the wine's actual
    vintage. Reorders rather than filters: the rest are kept as fallback so
    a wine whose exact vintage isn't indexed still gets a close match.
    """
    if not vintage or not results:
        return results
    for i, r in enumerate(results):
        if r.get("vintage") == vintage:
            if i == 0:
                return results
            return [r] + results[:i] + results[i + 1:]
    return results


# Vivino wine type id -> red, white, sparkling, rosé, dessert, fortified.
_STYLE_TYPE_IDS = (1, 2, 3, 4, 7, 24)
_STYLE_TYPE_WORDS = {
    "cs": ("Červené", "Bílé", "Šumivé", "Růžové", "Dezertní", "Fortifikované"),
    "da": ("Rød", "Hvid", "Mousserende", "Rosé", "Dessert", "Hedvin"),
    "de": ("Rot", "Weiß", "Schaumwein", "Rosé", "Dessertwein", "Likörwein"),
    "es": ("Tinto", "Blanco", "Espumoso", "Rosado", "Dulce", "Generoso"),
    "fi": ("Punaviini", "Valkoviini", "Kuohuviini", "Roseeviini", "Jälkiruokaviini", "Väkevä viini"),
    "fr": ("Rouge", "Blanc", "Mousseux", "Rosé", "Sucré", "Muté"),
    "it": ("Rosso", "Bianco", "Spumante", "Rosato", "Dolce", "Liquoroso"),
    "nb": ("Rød", "Hvit", "Musserende", "Rosé", "Dessert", "Sterkvin"),
    "nl": ("Rood", "Wit", "Mousserend", "Rosé", "Dessert", "Versterkt"),
    "pl": ("Czerwone", "Białe", "Musujące", "Różowe", "Deserowe", "Wzmacniane"),
    "pt": ("Tinto", "Branco", "Espumante", "Rosé", "Doce", "Fortificado"),
    "sv": ("Rött", "Vitt", "Mousserande", "Rosé", "Dessert", "Starkvin"),
}
# How an English style name starts or ends, as opposed to a proper name
# such as "Champagne" or "Cornas".
_ENGLISH_STYLE = re.compile(
    r"^(French|Italian|Spanish|Portuguese|German|Austrian|Swiss|Greek|Hungarian"
    r"|American|Californian|Oregon|Washington|Argentinian|Chilean|Australian"
    r"|New Zealand|South African) "
    r"| (Red|White|Sparkling|Rosé|Dessert Wine|Fortified Wine)$"
)


# Regions Vivino translates word for word, by (language, region seo_name):
# use the names the local wine trade does.
_REGION_NAMES = {
    ("fr", "upper-loire"): "Centre-Loire",
    ("fr", "middle-loire"): "Anjou-Saumur et Touraine",
    ("fr", "lower-loire"): "Pays Nantais",
}


def _style_name(style: dict[str, Any], language: str) -> str:
    """The style's name, composed from its parts when Vivino has no translation.

    Some styles are only named in English whatever language is asked for
    ("French Middle Loire Cabernet Franc Red"). Their parts still come
    through usably: the region is localized ("Loire moyenne") and grapes are
    proper names, so the name becomes "Rouge · Cabernet franc · Loire
    moyenne". An untranslated name slugs to the style's (English) ``seo_name``.
    """
    name = style.get("name") or ""
    base = language.split("-")[0]
    if base == "en" or not _ENGLISH_STYLE.search(name):
        return name
    plain = unicodedata.normalize("NFKD", name).encode("ascii", "ignore").decode()
    if re.sub(r"[^a-z0-9]+", "-", plain.lower()).strip("-") != style.get("seo_name"):
        return name

    kind = ""
    type_id = style.get("wine_type_id")
    if base in _STYLE_TYPE_WORDS and type_id in _STYLE_TYPE_IDS:
        kind = _STYLE_TYPE_WORDS[base][_STYLE_TYPE_IDS.index(type_id)]
    variety = (style.get("varietal_name") or "").casefold()
    grape = next(
        (g["name"] for g in style.get("grapes") or []
         if (g.get("name") or "").casefold() == variety and variety),
        "",
    )
    region = style.get("region") or {}
    place = (
        _REGION_NAMES.get((base, region.get("seo_name")))
        or region.get("name")
        or _country_name(style.get("country") or "", language)
    )
    if not (grape or place):
        return name
    return " · ".join(part for part in (kind, grape, place) if part)


async def _none() -> None:
    return None


def _rating_stats(vintage_stats: Any, wine_stats: Any) -> dict[str, Any]:
    """The vintage's own statistics when Vivino rates it, else the wine's.

    A vintage with too few ratings answers with an average of 0.
    """
    if isinstance(vintage_stats, dict) and (vintage_stats.get("ratings_average") or 0) > 0:
        return vintage_stats
    return wine_stats or {}


# What the search page can add to a by-id lookup.
SEARCH_PAGE_FIELDS = ("grape_variety", "description", "food_pairings")


class VivinoClient:
    """Client for looking up wine data from multiple sources."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize the client."""
        self._hass = hass

    async def lookup_barcode(self, barcode: str, language: str = "en") -> dict[str, Any] | None:
        """Look up a wine by barcode using multiple sources.

        The two barcode databases are asked at the same time and the answer is
        then picked by preference, not by whichever replied first — UPC Item DB
        still wins over Open Food Facts. They used to be tried one after the
        other, so a barcode neither of them knew paid both waits end to end
        before anything else could happen. That is the common case for wine:
        most bottles are not in a grocery barcode database, and the caller
        falls back to photographing the label, so the "no match" verdict is
        worth reaching quickly.

        Vivino's HTML search stays out of that pair deliberately. It is the
        slow one and it rarely recognises a barcode at all, so firing it every
        time would add a heavy request to every successful scan to save a
        rounding error on the rare one it answers.
        """
        upc_result, off_result = await asyncio.gather(
            self._lookup_upc_itemdb(barcode),
            self._search_open_food_facts(barcode, language),
            return_exceptions=True,
        )
        for result in (upc_result, off_result):
            if result and not isinstance(result, BaseException):
                return result

        html_results = await self._search_vivino_html(barcode, language)
        if html_results:
            return html_results[0]

        _LOGGER.warning("No results found for barcode: %s", barcode)
        return None

    # ── Vivino Mobile API (by-id lookup) ──────────────────────────────

    async def _get_json(self, path: str, params: Any = None, timeout: int = 15) -> Any:
        """GET a public api.vivino.com path; None on any failure."""
        session = async_get_clientsession(self._hass)
        try:
            async with session.get(
                f"{VIVINO_MOBILE_API_URL}{path}",
                params=params,
                headers={"Accept": "application/json"},
                timeout=aiohttp.ClientTimeout(total=timeout),
            ) as resp:
                if resp.status != 200:
                    return None
                return await resp.json(content_type=None)
        except Exception as err:  # noqa: BLE001 - best-effort details
            _LOGGER.debug("Vivino %s failed: %s", path, err)
            return None

    async def find_vintage_id(self, wine_id: int | str, year: int | str | None) -> int | None:
        """The vintage id of a wine for a given year.

        Without a year, the wine's only vintage or its non-vintage entry
        (listed with an empty year, e.g. most Champagnes).
        """
        data = await self._get_json(f"/wines/{wine_id}")
        vintages = [v for v in ((data or {}).get("vintages") or []) if isinstance(v, dict)]
        if not vintages:
            return None
        if year:
            for v in vintages:
                if str(v.get("year")) == str(year):
                    return v.get("id")
            return None
        # Non-vintage or unknown year: a single vintage is unambiguous;
        # otherwise only the non-vintage entry is not a guess.
        if len(vintages) == 1:
            return vintages[0].get("id")
        return next(
            (v.get("id") for v in vintages if str(v.get("year") or "0") in ("0", "N.V.")),
            None,
        )

    async def get_vivino_profile(self, vintage_id: int | str, language: str = "en") -> dict[str, Any] | None:
        """What Vivino's app shows about a vintage beyond the basics.

        All public endpoints:
        - ``/v/9.1.1/_vintages?full=1`` — recommended drinking window, awards,
          critic reviews, the wine's style id (and name/winery, so the caller
          can check this is the right wine);
        - ``/v/9.0.0/wines/{wine_id}/tastes`` — taste structure (1-5 scales)
          and the community's flavour keywords;
        - ``/wine-styles/{id}`` — the style's name.

        Returns None if the vintage itself cannot be read; every other part is
        optional and simply missing when Vivino has nothing.
        """
        body = await self._get_json(
            "/v/9.1.1/_vintages", params=[("full", 1), ("ids[]", vintage_id)]
        )
        vintage = None
        if isinstance(body, dict):
            vintage = body.get(str(vintage_id)) or next(
                (v for v in body.values() if isinstance(v, dict) and str(v.get("id")) == str(vintage_id)),
                None,
            )
        if not isinstance(vintage, dict):
            return None
        wine = vintage.get("wine") or {}
        profile: dict[str, Any] = {
            "vintage_id": vintage.get("id"),
            "wine_id": wine.get("id"),
            "name": wine.get("name") or vintage.get("name"),
            "winery": (wine.get("winery") or {}).get("name", ""),
        }

        window = vintage.get("recommended_drinking_window") or {}
        start, end = window.get("start_year"), window.get("end_year")
        if isinstance(start, int) and isinstance(end, int) and 1900 < start <= end < 2200:
            profile["drink_window"] = f"{start}-{end}"
            profile["drink_by"] = str(end)
            profile["drink_from"] = start

        profile["vivino_awards"] = _parse_awards(vintage.get("awards"))

        critics = []
        for r in vintage.get("wine_critic_reviews") or []:
            if not isinstance(r, dict):
                continue
            critic = r.get("wine_critic") or r.get("critic") or {}
            entry = {
                k: v for k, v in {
                    "critic": critic.get("name") if isinstance(critic, dict) else None,
                    "score": r.get("score"),
                    "score_max": critic.get("score_max") if isinstance(critic, dict) else None,
                }.items() if v not in (None, "")
            }
            if entry.get("score"):
                critics.append(entry)
        profile["vivino_critics"] = critics

        style_id = wine.get("style_id")
        wine_id = wine.get("id")
        style, tastes = await asyncio.gather(
            self._get_json(f"/wine-styles/{style_id}", params={"language": language}) if style_id else _none(),
            self._get_json(f"/v/9.0.0/wines/{wine_id}/tastes", params={"language": language}) if wine_id else _none(),
        )
        if isinstance(style, dict) and style.get("name"):
            profile["vivino_style"] = _style_name(style, language)

        tastes = (tastes or {}).get("tastes", tastes) if isinstance(tastes, dict) else None
        if isinstance(tastes, dict):
            structure = tastes.get("structure") or {}
            taste = {
                key: round(float(structure[key]), 1)
                for key in ("intensity", "sweetness", "tannin", "acidity", "fizziness")
                if isinstance(structure.get(key), (int, float))
            }
            if taste:
                profile["vivino_taste"] = taste
            flavors: list[str] = []
            groups = sorted(
                (g for g in tastes.get("flavor") or [] if isinstance(g, dict)),
                key=lambda g: -((g.get("stats") or {}).get("count") or 0),
            )
            for group in groups[:4]:
                keywords = sorted(
                    (k for k in group.get("primary_keywords") or [] if isinstance(k, dict) and k.get("name")),
                    key=lambda k: -(k.get("count") or 0),
                )
                for k in keywords[:3]:
                    if k["name"] not in flavors:
                        flavors.append(k["name"])
            if flavors:
                profile["vivino_flavors"] = flavors[:10]
        return profile


    async def get_wine_by_vintage_id(
        self, vintage_id: int | str, vintage: int | None = None, language: str = "en"
    ) -> dict[str, Any] | None:
        """Look up a wine from a Vivino *vintage* id.

        The account sync stores the vintage id in ``vivino_id`` (that is how
        Vivino's cellar identifies a bottle), while the rest of the app
        stores the wine id. The two id spaces overlap, so a vintage id passed
        to ``get_wine_by_id`` silently returns an unrelated wine. This
        resolves the vintage to its wine first, then looks that up.
        """
        session = async_get_clientsession(self._hass)
        try:
            async with session.get(
                f"{VIVINO_MOBILE_API_URL}/vintages/{vintage_id}",
                headers={"Accept": "application/json"},
                timeout=aiohttp.ClientTimeout(total=15),
            ) as resp:
                if resp.status != 200:
                    return None
                data = await resp.json()
        except Exception as err:
            _LOGGER.debug("Vivino vintage lookup failed for id %s: %s", vintage_id, err)
            return None
        wine_id = ((data or {}).get("wine") or {}).get("id")
        if not wine_id:
            return None
        year = data.get("year")
        if vintage is None and isinstance(year, int):
            vintage = year
        return await self.get_wine_by_id(wine_id, vintage, language)

    async def get_wine_by_id(
        self, vivino_id: int, vintage: int | None = None, language: str = "en"
    ) -> dict[str, Any] | None:
        """Look up a wine directly by its Vivino wine id.

        Far more reliable than text search for a wine we've already
        matched once (no query ambiguity, no relevance guessing) — but
        it's a lookup, not a search, so it only helps once `vivino_id` is
        already known. It has no price; see get_vintage_price.
        """
        session = async_get_clientsession(self._hass)
        try:
            timeout = aiohttp.ClientTimeout(total=15)
            async with session.get(
                f"{VIVINO_MOBILE_API_URL}/wines/{vivino_id}",
                headers={"Accept": "application/json", "Accept-Language": _accept_language(language)},
                timeout=timeout,
            ) as resp:
                if resp.status != 200:
                    _LOGGER.debug(
                        "Vivino mobile API status %s for wine id %s", resp.status, vivino_id
                    )
                    return None
                wine_data = await resp.json()
        except Exception as err:
            _LOGGER.debug("Vivino mobile API wine lookup failed for id %s: %s", vivino_id, err)
            return None

        winery = (wine_data.get("winery") or {}).get("name", "")
        region_obj = wine_data.get("region") or {}
        region = region_obj.get("name", "")
        country = _country_name(region_obj.get("country") or "", language)
        wine_type = _map_wine_type(wine_data.get("type_id"))
        year_stats = next(
            (v.get("statistics") for v in wine_data.get("vintages") or []
             if vintage and str(v.get("year")) == str(vintage)),
            None,
        )
        stats = _rating_stats(year_stats, wine_data.get("statistics"))
        rating = stats.get("ratings_average")
        if rating and isinstance(rating, (int, float)) and rating > 0:
            rating = round(float(rating), 1)
        else:
            rating = None

        # Find the entry for the wine's actual vintage year, if given —
        # the wine-level id above covers every vintage, but
        # image/description/alcohol/grapes are per-vintage.
        vintage_id = None
        if vintage:
            for v in wine_data.get("vintages") or []:
                if str(v.get("year")) == str(vintage):
                    vintage_id = v.get("id")
                    break

        result: dict[str, Any] = {
            "name": wine_data.get("name", ""),
            "winery": winery,
            "region": region,
            "country": country,
            "vintage": vintage,
            "type": wine_type,
            "grape_variety": "",
            "rating": rating,
            "ratings_count": stats.get("ratings_count"),
            "image_url": "",
            "price": None,
            "alcohol": "",
            "description": "",
            "food_pairings": "",
            "vivino_id": vivino_id,
            "source": "vivino_api",
        }

        if vintage_id:
            result.update(await self._get_vintage_details(vintage_id, language))

        return result

    async def get_search_page_details(
        self, lookup: dict[str, Any], language: str = "en"
    ) -> dict[str, str]:
        """Grape, description and food pairings from the HTML search page.

        They describe the wine's regional style, for a wine whose own page
        says nothing. A style's list of several grapes is dropped: it gives
        Pinot noir to a blanc de blancs, and a filled field would also keep
        the AI from finding the real ones. Only the result with the lookup's own `vivino_id` (a wine id) is
        used: Vivino answers every query with something, and a near miss would
        write another wine's grapes. Found by the original integration
        (ionflarelabs/ha-wine-cellar).
        """
        wine_id = lookup.get("vivino_id")
        query = " ".join(
            str(lookup[key]) for key in ("winery", "name", "vintage") if lookup.get(key)
        )
        if not wine_id or not query:
            return {}
        for candidate in await self._search_vivino_html(query, language):
            if str(candidate.get("vivino_id")) == str(wine_id):
                return {
                    key: candidate[key] for key in SEARCH_PAGE_FIELDS
                    if candidate.get(key)
                    and not (key == "grape_variety" and "," in candidate[key])
                }
        _LOGGER.debug("Vivino search page has no wine %s for '%s'", wine_id, query)
        return {}

    async def get_vintage_price(
        self, vivino_id: int | str, vintage: int | None = None, currency: str | None = None
    ) -> dict[str, Any] | None:
        """Current merchant price from the wine's own public page, or None.

        `vivino_id` is a wine id. See parse_page_price for what is returned.
        The page needs a browser User-Agent (403 otherwise) and an HTML Accept
        header (415 otherwise). Found by the original integration
        (ionflarelabs/ha-wine-cellar); it is the only place Vivino publishes a
        price to anonymous visitors.
        """
        url = f"{VIVINO_WINE_PAGE_URL}/{vivino_id}"
        params = {"year": str(vintage)} if vintage else None
        headers = {**HEADERS, "Accept": "text/html,application/xhtml+xml"}
        session = async_get_clientsession(self._hass)
        try:
            async with session.get(
                url, params=params, headers=headers, timeout=aiohttp.ClientTimeout(total=15)
            ) as resp:
                if resp.status != 200:
                    log = _LOGGER.warning if resp.status in (403, 415) else _LOGGER.debug
                    log("Vivino wine page %s returned HTTP %s", url, resp.status)
                    return None
                html = await resp.text()
        except (aiohttp.ClientError, TimeoutError, UnicodeDecodeError) as err:
            _LOGGER.debug("Vivino wine page fetch failed: %s", err)
            return None
        # A page is around a megabyte: keep the search out of the event loop.
        found = await self._hass.async_add_executor_job(
            parse_page_price, html, vintage, currency
        )
        _LOGGER.debug("Vivino page price for wine %s (%s): %s", vivino_id, vintage, found)
        return found

    async def get_drinking_window(self, vivino_id: int, vintage: int) -> dict[str, str] | None:
        """Vivino's recommended drinking window for one vintage, or None.

        Two cheap by-id requests (wine -> vintage id -> vintage), no search.
        Returns {"drink_window": "2024-2032", "drink_by": "2032"}.
        """
        session = async_get_clientsession(self._hass)
        headers = {"Accept": "application/json"}
        timeout = aiohttp.ClientTimeout(total=15)
        try:
            async with session.get(
                f"{VIVINO_MOBILE_API_URL}/wines/{vivino_id}", headers=headers, timeout=timeout
            ) as resp:
                if resp.status != 200:
                    return None
                wine_data = await resp.json()
            vintage_id = next(
                (v.get("id") for v in wine_data.get("vintages") or []
                 if str(v.get("year")) == str(vintage)),
                None,
            )
            if not vintage_id:
                return None
            async with session.get(
                f"{VIVINO_MOBILE_API_URL}/vintages/{vintage_id}", headers=headers, timeout=timeout
            ) as resp:
                if resp.status != 200:
                    return None
                data = await resp.json()
        except Exception as err:
            _LOGGER.debug("Vivino drinking window lookup failed for id %s: %s", vivino_id, err)
            return None
        window = data.get("recommended_drinking_window") or {}
        start, end = window.get("start_year"), window.get("end_year")
        if isinstance(start, int) and isinstance(end, int) and 1900 < start <= end < 2200:
            return {"drink_window": f"{start}-{end}", "drink_by": str(end)}
        return None

    async def _get_vintage_details(self, vintage_id: int, language: str = "en") -> dict[str, Any]:
        """Fetch vintage-specific extras: image, description, alcohol, grapes, food."""
        session = async_get_clientsession(self._hass)
        details: dict[str, Any] = {}
        try:
            timeout = aiohttp.ClientTimeout(total=15)
            async with session.get(
                f"{VIVINO_MOBILE_API_URL}/vintages/{vintage_id}",
                headers={"Accept": "application/json", "Accept-Language": _accept_language(language)},
                timeout=timeout,
            ) as resp:
                if resp.status != 200:
                    return details
                data = await resp.json()
        except Exception as err:
            _LOGGER.debug("Vivino mobile API vintage lookup failed for id %s: %s", vintage_id, err)
            return details

        image_url = (data.get("image") or {}).get("location", "")
        if image_url:
            if image_url.startswith("//"):
                image_url = "https:" + image_url
            details["image_url"] = image_url

        wine_obj = data.get("wine") or {}

        # The vintage's own text is often empty while the wine's is not.
        description = data.get("description") or wine_obj.get("description") or ""
        if description:
            details["description"] = description

        # Vivino's own recommended drinking window for this exact vintage.
        window = data.get("recommended_drinking_window") or {}
        start, end = window.get("start_year"), window.get("end_year")
        if (
            isinstance(start, int) and isinstance(end, int)
            and 1900 < start <= end < 2200
        ):
            details["drink_window"] = f"{start}-{end}"
            details["drink_by"] = str(end)

        wine_facts = data.get("wine_facts") or {}
        alcohol = wine_facts.get("alcohol")
        if alcohol and isinstance(alcohol, (int, float)) and alcohol > 0:
            details["alcohol"] = f"{alcohol}%"

        grape_composition = data.get("grape_composition") or {}
        if grape_composition:
            grape_parts = await self._resolve_grape_composition(grape_composition)
            if grape_parts:
                details["grape_variety"] = ", ".join(grape_parts)
        elif wine_obj.get("grapes"):
            # The wine's grapes, without shares and not always all of them:
            # flagged so that they never replace what the bottle has.
            names = await asyncio.gather(
                *(self._resolve_grape_name(gid) for gid in wine_obj["grapes"][:8]
                  if isinstance(gid, int))
            )
            if any(names):
                details["grape_variety"] = ", ".join(n for n in names if n)
                details["grapes_partial"] = True

        food_ids = wine_obj.get("foods") or []
        if food_ids:
            food_names = await self._resolve_food_names(food_ids, language)
            if food_names:
                details["food_pairings"] = ", ".join(food_names)

        return details

    async def _resolve_grape_composition(self, composition: dict[str, Any]) -> list[str]:
        """Resolve grape ids to names, prefixed with blend % for actual blends.

        `composition` is `{grape_id: percent}`. A single-grape wine just
        shows the name ("Merlot"); a blend shows each share ("70% Cabernet
        Sauvignon, 30% Merlot") sorted by descending percentage.
        """
        entries = sorted(
            composition.items(), key=lambda kv: -(kv[1] or 0)
        )
        show_percent = len(entries) > 1
        wanted: list[tuple[int, Any]] = []
        for gid_str, pct in entries[:5]:
            try:
                wanted.append((int(gid_str), pct))
            except (TypeError, ValueError):
                continue
        if not wanted:
            return []

        # One request per grape, asked together rather than one after the
        # other: a five-grape blend used to serialise five round trips to
        # build one string. Results stay in blend order regardless of which
        # replies first.
        names = await asyncio.gather(
            *(self._resolve_grape_name(gid) for gid, _ in wanted),
            return_exceptions=True,
        )

        parts: list[str] = []
        for (_, pct), name in zip(wanted, names):
            if not name or isinstance(name, BaseException):
                continue
            parts.append(f"{pct:g}% {name}" if show_percent and pct else name)
        return parts

    async def _resolve_grape_name(self, gid: int) -> str | None:
        """Resolve a single grape id to its name (cached)."""
        if gid in _GRAPE_NAME_CACHE:
            return _GRAPE_NAME_CACHE[gid]
        session = async_get_clientsession(self._hass)
        try:
            timeout = aiohttp.ClientTimeout(total=10)
            async with session.get(
                f"{VIVINO_MOBILE_API_URL}/grapes/{gid}",
                headers={"Accept": "application/json"},
                timeout=timeout,
            ) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    name = data.get("name")
                    if name:
                        _GRAPE_NAME_CACHE[gid] = name
                        return name
        except Exception as err:
            _LOGGER.debug("Vivino grape lookup failed for id %s: %s", gid, err)
        return None

    async def _resolve_food_names(self, food_ids: list[int], language: str = "en") -> list[str]:
        """Resolve food ids to names via the small (~20-entry) foods table."""
        if not any((language, fid) in _FOOD_NAME_CACHE for fid in food_ids):
            session = async_get_clientsession(self._hass)
            try:
                timeout = aiohttp.ClientTimeout(total=10)
                async with session.get(
                    f"{VIVINO_MOBILE_API_URL}/foods",
                    headers={"Accept": "application/json", "Accept-Language": _accept_language(language)},
                    timeout=timeout,
                ) as resp:
                    if resp.status == 200:
                        data = await resp.json()
                        for item in data:
                            if item.get("id") is not None and item.get("name"):
                                _FOOD_NAME_CACHE[(language, item["id"])] = item["name"]
            except Exception as err:
                _LOGGER.debug("Vivino foods table fetch failed: %s", err)
        return [_FOOD_NAME_CACHE[(language, fid)] for fid in food_ids if (language, fid) in _FOOD_NAME_CACHE]

    async def search_wine(
        self,
        query: str,
        language: str = "en",
        currency: str = "USD",
        vintage: int | None = None,
        fetch_extras: bool = True,
        wine_type: str | None = None,
        strict: bool = False,
    ) -> list[dict[str, Any]]:
        """Search for wines by name/text query (see `_search_wine`).

        `strict` (the interactive name search) additionally drops results
        that don't contain at least half of the words the user typed.
        """
        if strict:
            # Same engine as vivino.com's search box; the old routes are the fallback.
            site_results = await self._search_vivino_algolia(query, language)
            if site_results:
                return site_results
        else:
            # Refreshes, batches, label recognition and auto-enrich: same engine,
            # then the wine's own page for description, grapes and window.
            site_result = await self._search_by_site(query, language, vintage, wine_type)
            if site_result:
                return site_result
        results = await self._search_wine(
            query, language, currency, vintage, fetch_extras, wine_type
        )
        if strict:
            results = [r for r in results if _covers_query(query, r)]
        return results

    async def _search_wine(
        self,
        query: str,
        language: str = "en",
        currency: str = "USD",
        vintage: int | None = None,
        fetch_extras: bool = True,
        wine_type: str | None = None,
    ) -> list[dict[str, Any]]:
        """Search for wines by name/text query.

        Uses the explore API (structured JSON, reliable prices) with the HTML
        scrape as both backfill and fallback. The explore API never returns
        `description` or `food_pairings` — those only come from the HTML page.
        For a well-indexed wine the explore API almost always succeeds, so
        without this backfill those two fields would never get set at all
        (only obscure wines that fail the explore API would ever reach the
        HTML path).

        Interactively the two are fetched **concurrently**: neither depends on
        the other, and the common path needed both regardless, so running them
        in sequence just added the waits together. `fetch_extras=False` keeps
        the old sequential shape, asking for the HTML page only if the explore
        API disappoints — batch refresh crosses the whole cellar and should
        not double its request volume for a field it is not collecting.

        The explore API has been observed to silently ignore `q` for some
        queries and return a generic "trending wines" list instead of an
        actual search match (confirmed live: identical top results for
        unrelated queries). Since that list is never empty, the old code
        would accept it as-is and never try the HTML search page, which
        still performs real text search. So the explore API's top result is
        checked for basic relevance to the query before trusting it.

        `vintage`, when given, reorders results so an exact vintage match is
        used instead of whatever Vivino ranked first — the query text alone
        (which includes the year) influences ranking but doesn't guarantee
        the top hit is the right vintage among several Vivino returns.
        """
        html_results: list[dict[str, Any]] | None = None
        if fetch_extras:
            # The two requests do not depend on each other, and the common
            # path needed both anyway — one for structured data and prices,
            # the other for description and food pairings. Running them one
            # after the other simply added the two waits together.
            explore_raw, html_raw = await asyncio.gather(
                self._search_vivino_explore(query, language, currency),
                self._search_vivino_html(query, language),
                return_exceptions=True,
            )
            if isinstance(explore_raw, BaseException):
                _LOGGER.warning("Vivino explore API failed for '%s': %s", query, explore_raw)
                explore_raw = []
            if isinstance(html_raw, BaseException):
                _LOGGER.debug("Vivino HTML search failed for '%s': %s", query, html_raw)
                html_raw = []
            results, html_results = explore_raw, html_raw
        else:
            # Batch refresh walks the whole cellar, so the HTML page is only
            # fetched when the explore API actually comes up short — the point
            # of fetch_extras=False is to not double the request volume.
            results = await self._search_vivino_explore(query, language, currency)

        results = _prefer_matching_type(results, wine_type)
        results = _prefer_matching_vintage(results, vintage)
        if results and _explore_result_matches_query(query, results[0]):
            # Only the top hit was vetted above; the rest of Vivino's "trending"
            # filler can be unrelated wines, so drop whatever doesn't fit.
            results = [r for r in results if _explore_result_matches_query(query, r)]
            if html_results and not results[0].get("description") and not results[0].get("food_pairings"):
                ranked = _prefer_matching_type(html_results, wine_type)
                ranked = _prefer_matching_vintage(ranked, vintage)
                if ranked:
                    top = ranked[0]
                    if top.get("description"):
                        results[0]["description"] = top["description"]
                    if top.get("food_pairings"):
                        results[0]["food_pairings"] = top["food_pairings"]
            return results

        # Explore API returned nothing, or its top result doesn't look
        # related to the query — fall back to HTML search (no price data,
        # only the explore API has prices, but a real match beats a
        # confident-looking wrong one).
        _LOGGER.debug(
            "Vivino explore API result for '%s' empty or unrelated, falling back to HTML scrape", query
        )
        if html_results is None:
            html_results = await self._search_vivino_html(query, language)
        html_results = _prefer_matching_type(html_results, wine_type)
        html_results = _prefer_matching_vintage(html_results, vintage)
        if html_results:
            return html_results

        # Nothing better available. The explore API only echoes its generic
        # "trending" list when it ignores the query, so unrelated results are
        # noise: return only what actually resembles the query (usually nothing)
        # rather than showing the user Masseto and Krug for "gren'age".
        return [r for r in results if _explore_result_matches_query(query, r)]

    # ── Vivino site search (Algolia) ────────────────────────────────

    async def _search_by_site(
        self, query: str, language: str, vintage: int | None, wine_type: str | None
    ) -> list[dict[str, Any]]:
        """Site-search candidates, the best one completed from its own page.

        Returns [] when the site search fails or finds nothing related, so the
        caller falls back to the explore API / HTML scrape. Those never carry a
        price either way (see CLAUDE.md), so nothing is lost on that side.
        """
        hits = await self._search_vivino_algolia(query, language, vintage_hint=vintage)
        hits = [h for h in hits if _explore_result_matches_query(query, h)]
        if not hits:
            return []
        hits = _prefer_matching_type(hits, wine_type)
        top = hits[0]
        extra = await self.get_wine_by_id(top["vivino_id"], top.get("vintage"), language)
        if extra:
            rating = top.get("rating")
            for key, value in extra.items():
                if value not in ("", None):
                    top[key] = value
            if rating is not None:  # vintage-specific beats the wine-wide average
                top["rating"] = rating
            top["source"] = "vivino_search"
        return hits

    async def _search_vivino_algolia(
        self, query: str, language: str = "en", limit: int = 8, vintage_hint: int | None = None
    ) -> list[dict[str, Any]]:
        """Search the way vivino.com's own search box does.

        The site's autocomplete queries Algolia with a search-only key that is
        shipped in its public JavaScript. It is a real text search (unlike the
        explore API, which ignores `q`) and finds wines the HTML search misses.
        Returns [] on any failure so callers can fall back to the older routes.
        """
        session = async_get_clientsession(self._hass)
        years = re.findall(r"\b(?:19|20)\d\d\b", query)
        query_year = int(years[0]) if years else vintage_hint
        # The year only dilutes the text match; it picks the vintage below.
        text = re.sub(r"\b(?:19|20)\d\d\b", " ", query).strip() or query
        try:
            timeout = aiohttp.ClientTimeout(total=10)
            async with session.post(
                ALGOLIA_URL,
                headers={
                    "X-Algolia-Application-Id": ALGOLIA_APP_ID,
                    "X-Algolia-API-Key": ALGOLIA_SEARCH_KEY,
                    "Content-Type": "application/json",
                },
                json={"params": f"query={quote(text)}&hitsPerPage={limit}"},
                timeout=timeout,
            ) as resp:
                if resp.status != 200:
                    _LOGGER.debug("Vivino Algolia search status %s", resp.status)
                    return []
                data = await resp.json(content_type=None)
        except Exception as err:
            _LOGGER.debug("Vivino Algolia search failed for '%s': %s", query, err)
            return []

        results: list[dict[str, Any]] = []
        for hit in data.get("hits") or []:
            if hit.get("hidden") or not hit.get("id"):
                continue
            winery_obj = hit.get("winery") or {}
            region_obj = hit.get("region") or {}
            vintages = [
                v for v in hit.get("vintages") or []
                if str(v.get("year") or "").isdigit()
            ]
            vintage = query_year
            # No year asked for: show the latest one, but not for a wine that
            # is also sold without a vintage. A plain Champagne is not a 2025.
            wine_type = _map_wine_type(hit.get("type_id"))
            sold_without_year = wine_type == "sparkling" or any(
                str(v.get("year") or "0").upper() in ("0", "N.V.", "NV")
                for v in hit.get("vintages") or []
            )
            if vintage is None and vintages and not sold_without_year:
                vintage = max(int(v["year"]) for v in vintages)
            stats = hit.get("statistics") or {}
            for v in vintages:
                if vintage is not None and int(v["year"]) == vintage:
                    vstats = v.get("statistics") or {}
                    if (vstats.get("ratings_average") or 0) > 0:
                        stats = vstats
                    break
            rating = stats.get("ratings_average")
            rating = round(float(rating), 1) if isinstance(rating, (int, float)) and rating > 0 else None
            image = (hit.get("image") or {}).get("variations") or {}
            image_url = image.get("large") or image.get("medium") or ""
            if image_url.startswith("//"):
                image_url = "https:" + image_url
            results.append({
                "name": _fix_mojibake(hit.get("name", "")),
                "winery": _fix_mojibake(winery_obj.get("name", "")),
                "region": _fix_mojibake(region_obj.get("name", "")),
                "country": _country_name(region_obj.get("country") or "", language),
                "vintage": vintage,
                "type": wine_type,
                "grape_variety": "",
                "rating": rating,
                "ratings_count": stats.get("ratings_count"),
                "image_url": image_url,
                "price": None,
                "alcohol": "",
                "description": "",
                "food_pairings": "",
                "vivino_id": hit["id"],
                "source": "vivino_search",
            })
        return results

    # ── Vivino Explore API ──────────────────────────────────────────

    async def _search_vivino_explore(
        self, query: str, language: str = "en", currency: str = "USD"
    ) -> list[dict[str, Any]]:
        """Use Vivino's explore API to search for wines."""
        session = async_get_clientsession(self._hass)
        results: list[dict[str, Any]] = []
        country_code = CURRENCY_COUNTRY_CODE.get(currency, "US")

        try:
            timeout = aiohttp.ClientTimeout(total=15)
            # Vivino API requires at least one wine_type_ids[] filter
            params: list[tuple[str, str]] = [
                ("q", query),
                ("page", "1"),
                ("page_size", "5"),
                ("country_code", country_code),
                ("currency_code", currency),
                ("language", language),
            ]
            # Add all wine type IDs as required filter
            for wt_id in ALL_WINE_TYPE_IDS:
                params.append(("wine_type_ids[]", str(wt_id)))

            headers = {**HEADERS, "Accept-Language": _accept_language(language)}
            async with session.get(
                VIVINO_API_URL, params=params, headers=headers, timeout=timeout
            ) as resp:
                if resp.status != 200:
                    _LOGGER.warning(
                        "Vivino API status %s for query '%s'", resp.status, query
                    )
                    return []

                data = await resp.json()
                matches = (data.get("explore_vintage") or {}).get("matches") or []
                _LOGGER.debug(
                    "Vivino search for '%s' returned %d matches",
                    query,
                    len(matches),
                )

                for match in matches[:5]:
                    # Vivino can return explicit `null` (not just omit the key) for
                    # any of these nested objects, e.g. for obscure/regional wines —
                    # `.get(key, {})` only guards a missing key, not an explicit null,
                    # so every level here is re-defaulted with `or {}`.
                    vintage = match.get("vintage") or {}
                    wine = vintage.get("wine") or {}
                    winery = wine.get("winery") or {}
                    region = wine.get("region") or {}
                    country = region.get("country") or {}
                    wine_type = _map_wine_type(wine.get("type_id"))

                    # Extract price from explore API response
                    price = None
                    price_info = match.get("price") or {}
                    # A market Vivino has no prices for can answer in another
                    # currency; an unconverted number would be mislabelled.
                    price_code = (price_info.get("currency") or {}).get("code")
                    if price_info and price_code in (None, currency):
                        amt = price_info.get("amount")
                        if amt and isinstance(amt, (int, float)) and amt >= 6.0:
                            price = round(float(amt), 2)

                    # Extract grape variety
                    grape = ""
                    grapes = wine.get("grapes") or []
                    if grapes:
                        grape = ", ".join(
                            g.get("name", "") for g in grapes if g and g.get("name")
                        )

                    # Extract ratings count
                    stats = _rating_stats(vintage.get("statistics"), wine.get("statistics"))
                    rating = stats.get("ratings_average")
                    if rating and isinstance(rating, (int, float)) and rating > 0:
                        rating = round(float(rating), 1)
                    else:
                        rating = None
                    ratings_count = stats.get("ratings_count")

                    # Extract alcohol
                    alcohol = ""
                    alc = wine.get("alcohol")
                    if alc and isinstance(alc, (int, float)) and alc > 0:
                        alcohol = f"{alc}%"

                    # Image URL
                    image_url = (vintage.get("image") or {}).get("location", "")
                    if image_url and image_url.startswith("//"):
                        image_url = "https:" + image_url

                    results.append(
                        {
                            "name": wine.get("name", ""),
                            "winery": winery.get("name", ""),
                            "region": region.get("name", ""),
                            "country": country.get("name", ""),
                            "vintage": vintage.get("year"),
                            "type": wine_type,
                            "grape_variety": grape,
                            "rating": rating,
                            "ratings_count": ratings_count,
                            "image_url": image_url,
                            "price": price,
                            "alcohol": alcohol,
                            "vivino_id": wine.get("id"),
                            "source": "vivino",
                        }
                    )

        except Exception as err:
            _LOGGER.warning("Vivino explore API error for '%s': %s", query, err)

        return results

    # ── Vivino HTML Search (scrape) ──────────────────────────────────

    async def _search_vivino_html(self, query: str, language: str = "en") -> list[dict[str, Any]]:
        """Search Vivino by scraping the HTML search results page."""
        session = async_get_clientsession(self._hass)

        try:
            url = VIVINO_SEARCH_URL.format(query=quote_plus(query))
            timeout = aiohttp.ClientTimeout(total=15)
            headers = {**HEADERS, "Accept": "text/html", "Accept-Language": _accept_language(language)}

            async with session.get(
                url, headers=headers, timeout=timeout, allow_redirects=True
            ) as resp:
                if resp.status != 200:
                    _LOGGER.debug("Vivino HTML search status %s", resp.status)
                    return []

                html_text = await resp.text()

                # Vivino embeds wine data as HTML-encoded JSON in React component props
                results = _parse_vivino_html(html_text)
                if results:
                    _LOGGER.debug(
                        "Vivino HTML search found %d results", len(results)
                    )
                    return results

        except Exception as err:
            _LOGGER.debug("Vivino HTML search error: %s", err)

        return []

    # ── UPC Item DB ──────────────────────────────────────────────────

    async def _lookup_upc_itemdb(self, barcode: str) -> dict[str, Any] | None:
        """Look up barcode via UPC Item DB (free trial API)."""
        session = async_get_clientsession(self._hass)

        try:
            url = UPC_DB_URL.format(barcode=barcode)
            timeout = aiohttp.ClientTimeout(total=10)
            async with session.get(url, timeout=timeout) as resp:
                if resp.status != 200:
                    _LOGGER.debug("UPC Item DB status %s for %s", resp.status, barcode)
                    return None

                data = await resp.json()
                items = data.get("items", [])
                if not items:
                    return None

                item = items[0]
                title = item.get("title", "")
                brand = item.get("brand", "")

                if not title:
                    return None

                # Check if this looks like a wine product
                title_lower = title.lower()
                wine_keywords = [
                    "wine",
                    "cabernet",
                    "merlot",
                    "chardonnay",
                    "pinot",
                    "sauvignon",
                    "blend",
                    "red",
                    "white",
                    "rosé",
                    "rose",
                    "champagne",
                    "prosecco",
                    "brut",
                    "750ml",
                    "bottle",
                ]
                is_wine = any(kw in title_lower for kw in wine_keywords)
                is_whisky = _looks_like_whisky(title_lower)
                is_cider = _looks_like_cider(title_lower)
                is_spirit = _looks_like_spirit(title_lower)
                if not (is_wine or is_whisky or is_cider or is_spirit):
                    _LOGGER.debug(
                        "UPC Item DB result doesn't look like wine: %s", title
                    )
                    return None

                # Infer wine type from title
                wine_type = "red"
                if is_whisky:
                    wine_type = "whisky"
                elif is_cider:
                    wine_type = "cider"
                elif is_spirit:
                    wine_type = "spirit"
                elif "white" in title_lower or "chardonnay" in title_lower:
                    wine_type = "white"
                elif "rosé" in title_lower or "rose" in title_lower:
                    wine_type = "rosé"
                elif any(
                    kw in title_lower
                    for kw in ["sparkling", "champagne", "prosecco", "brut"]
                ):
                    wine_type = "sparkling"

                # Try to extract vintage from title
                vintage = None
                year_match = re.search(r"\b(19|20)\d{2}\b", title)
                if year_match:
                    vintage = int(year_match.group())

                return {
                    "name": title,
                    "winery": brand,
                    "region": "",
                    "country": "",
                    "vintage": vintage,
                    "type": wine_type,
                    "grape_variety": "",
                    "rating": None,
                    "image_url": "",
                    "price": None,
                    "source": "upc_itemdb",
                }

        except Exception as err:
            _LOGGER.debug("UPC Item DB error: %s", err)

        return None

    # ── Open Food Facts ──────────────────────────────────────────────

    async def _search_open_food_facts(self, barcode: str, language: str = "en") -> dict[str, Any] | None:
        """Fall back to Open Food Facts for barcode lookup."""
        session = async_get_clientsession(self._hass)

        try:
            # Try both the original and zero-padded barcode
            for bc in [barcode, barcode.zfill(13)]:
                url = OFF_API_URL.format(barcode=bc)
                timeout = aiohttp.ClientTimeout(total=10)
                async with session.get(url, timeout=timeout) as resp:
                    if resp.status != 200:
                        continue

                    data = await resp.json()
                    if data.get("status") != 1:
                        continue

                    product = data.get("product") or {}
                    name = product.get("product_name", "")
                    if not name:
                        continue

                    brand = product.get("brands", "")
                    categories = product.get("categories", "").lower()
                    image = product.get("image_url", "")
                    origin = product.get("origins", "")
                    country = _translate_country_name(product.get("countries", ""), language)

                    wine_type = "red"
                    if _looks_like_whisky(categories) or _looks_like_whisky(name):
                        wine_type = "whisky"
                    elif _looks_like_cider(categories) or _looks_like_cider(name):
                        wine_type = "cider"
                    elif _looks_like_spirit(categories) or _looks_like_spirit(name):
                        wine_type = "spirit"
                    elif "white" in categories or "blanc" in categories:
                        wine_type = "white"
                    elif "rosé" in categories or "rose" in categories:
                        wine_type = "rosé"
                    elif "sparkling" in categories or "champagne" in categories:
                        wine_type = "sparkling"

                    vintage = None
                    year_match = re.search(r"(19|20)\d{2}", name)
                    if year_match:
                        vintage = int(year_match.group())

                    return {
                        "name": name,
                        "winery": brand,
                        "region": origin,
                        "country": country,
                        "vintage": vintage,
                        "type": wine_type,
                        "grape_variety": "",
                        "rating": None,
                        "image_url": image,
                        "price": None,
                        "source": "open_food_facts",
                    }

        except Exception as err:
            _LOGGER.debug("Open Food Facts lookup error: %s", err)

        return None


# The search page embeds JSON inside HTML, and these fields are pulled out of
# it by regex rather than parsed. That means the captured text still carries
# JSON escapes — \u00e2 for â, \" for a quote, \/ for a slash — which nothing
# decoded, so a French winery reached the cellar spelled "Ch\u00e2teau".
_JSON_STR = r'((?:[^"\\]|\\.)*)'


def _json_text(value: str) -> str:
    """Decode a JSON string body captured by regex."""
    if "\\" not in value:
        return value
    try:
        decoded = json.loads(f'"{value}"')
    except (json.JSONDecodeError, ValueError):
        return value
    return decoded if isinstance(decoded, str) else value


def _as_float(value: str) -> float | None:
    """A number, or None — the pattern that finds these accepts "4.5.6"."""
    try:
        return float(value)
    except (TypeError, ValueError):
        return None


def _as_int(value: str) -> int | None:
    try:
        return int(value)
    except (TypeError, ValueError):
        return None


def _parse_vivino_html(html: str) -> list[dict[str, Any]]:
    """Extract wine results from Vivino's HTML search page.

    Vivino embeds wine data as JSON in the HTML. We extract up to 5
    wine results using regex patterns against the decoded HTML.
    """
    results: list[dict[str, Any]] = []
    try:
        decoded = unescape(html)

        # Find wines via "seo_name":"slug","name":"Wine Name" pattern
        wine_iter = list(re.finditer(
            rf'"seo_name":"{_JSON_STR}","name":"{_JSON_STR}"', decoded
        ))
        if not wine_iter:
            return []

        seen_names: set[str] = set()

        for idx, match in enumerate(wine_iter[:10]):  # scan up to 10, keep up to 5
            wine_name = _json_text(match.group(2))

            # Skip duplicates
            if wine_name in seen_names:
                continue
            seen_names.add(wine_name)

            # The slice of page this wine's fields are read from. It used to
            # reach 200 characters past where the next wine's entry begins,
            # and back into the previous one — so a wine missing a winery or
            # a rating silently picked up its neighbour's. Confirmed on a
            # synthetic page: the first wine came back with the second one's
            # producer. Bounded by the neighbours now.
            lower = wine_iter[idx - 1].end() if idx else 0
            start = max(lower, match.start() - 200)
            if idx + 1 < len(wine_iter):
                end = wine_iter[idx + 1].start()
            else:
                # Measured on a real page: the grapes come up to 20,000
                # characters after the name.
                end = min(len(decoded), match.end() + 30000)
            segment = decoded[start:end]
            # The style's texts come after the name: what precedes it is the
            # end of the previous wine, with that wine's grapes.
            after_name = decoded[match.start():end]

            # Extract vintage from wine name
            vintage = None
            year_match = re.search(r"\b(19|20)\d{2}\b", wine_name)
            if year_match:
                vintage = int(year_match.group())

            # Extract winery name
            winery = ""
            winery_match = re.search(
                rf'"winery":{{"id":\d+,"name":"{_JSON_STR}"', segment
            )
            if winery_match:
                winery = _json_text(winery_match.group(1))

            # Extract region name
            region = ""
            region_match = re.search(
                rf'"region":{{"id":\d+,"name":"{_JSON_STR}"', segment
            )
            if region_match:
                region = _json_text(region_match.group(1))

            # Extract country name
            country = ""
            country_match = re.search(
                rf'"country":{{"code":"[^"]*","name":"{_JSON_STR}"', segment
            )
            if country_match:
                country = _json_text(country_match.group(1))

            # Extract wine type
            type_match = re.search(r'"type_id":(\d+)', segment)
            wine_type = _map_wine_type(
                _as_int(type_match.group(1)) if type_match else None
            )

            # Extract rating
            rating = None
            for pattern in [r'"wine_ratings_average":([\d.]+)',
                            r'"ratings_average":([\d.]+)']:
                m = re.search(pattern, segment)
                if m:
                    val = _as_float(m.group(1))
                    if val and val > 0:
                        rating = round(val, 1)
                        break

            # Extract image URL
            image_url = ""
            for img_pattern in [
                r'"location":"((?:https?:)?//[^"]+images\.vivino\.com[^"]+)"',
                r'"image":\{"location":"((?:https?:)?//[^"]+)"',
                r'"image":\{[^}]*"location":"((?:https?:)?//[^"]+)"',
                r'"bottle_large":"((?:https?:)?//[^"]+)"',
                r'"bottle_medium":"((?:https?:)?//[^"]+)"',
            ]:
                img_match = re.search(img_pattern, segment)
                if img_match:
                    image_url = img_match.group(1)
                    if image_url.startswith("//"):
                        image_url = "https:" + image_url
                    break

            # Extract grape variety. Vivino writes {"id":92,"name":"Primitivo",...},
            # so `name` is not always the first key; keep every grape of a blend.
            grape = ""
            grapes_match = re.search(r'"grapes":\[([^\]]*)\]', after_name)
            if grapes_match:
                grape = ", ".join(dict.fromkeys(
                    _json_text(name) for name in re.findall(
                        rf'\{{(?:"id":\d+,)?"name":"{_JSON_STR}"', grapes_match.group(1)
                    ) if name
                ))

            # Extract ratings count
            ratings_count = None
            for rc_pattern in [
                r'"wine_ratings_count":(\d+)',
                r'"ratings_count":(\d+)',
            ]:
                rc_match = re.search(rc_pattern, segment)
                if rc_match:
                    count = _as_int(rc_match.group(1))
                    if count and count > 0:
                        ratings_count = count
                        break

            # Extract wine style description: the first text long enough not to
            # be a placeholder, whatever its length.
            description = ""
            error_keywords = ("forbidden", "underage", "try searching", "page is blocked")
            for desc_match in re.finditer(rf'"description":"{_JSON_STR}"', after_name):
                desc_text = " ".join(_json_text(desc_match.group(1)).split())
                if len(desc_text) < 10:
                    continue
                if not any(kw in desc_text.lower() for kw in error_keywords):
                    description = desc_text
                break

            # Extract food pairings
            food_pairings = ""
            food_matches = re.findall(
                r'"food":\[([^\]]+)\]', after_name
            )
            if food_matches:
                food_names = re.findall(r'"name":"([^"]+)"', food_matches[0])
                if food_names:
                    food_pairings = ", ".join(food_names)

            # Extract alcohol content
            alcohol = ""
            alc_match = re.search(r'"alcohol":([\d.]+)', segment)
            if alc_match:
                alcohol = f"{alc_match.group(1)}%"

            # NOTE: Do NOT extract price from HTML scraping — the page contains
            # boilerplate/template prices that are the same for every search query.
            # Only the Vivino Explore API returns reliable per-wine pricing.
            price = None

            # Extract Vivino's own numeric wine id — vivino.com/w/{id} always
            # redirects to the wine's real page regardless of slug, so this
            # alone is enough to link to it without reconstructing the slug.
            vivino_id = None
            id_match = re.search(r'"wine":\{"id":(\d+)', segment)
            if id_match:
                vivino_id = _as_int(id_match.group(1))

            results.append({
                "name": wine_name,
                "winery": winery,
                "region": region,
                "country": country,
                "vintage": vintage,
                "type": wine_type,
                "grape_variety": grape,
                "rating": rating,
                "ratings_count": ratings_count,
                "image_url": image_url,
                "description": description,
                "food_pairings": food_pairings,
                "alcohol": alcohol,
                "price": price,
                "vivino_id": vivino_id,
                "source": "vivino",
            })

            if len(results) >= 5:
                break

    except Exception as err:
        _LOGGER.debug("Failed to parse Vivino HTML: %s", err)

    return results


def _map_wine_type(type_id: int | None) -> str:
    """Map Vivino wine type ID to our type string."""
    mapping = {
        1: "red",
        2: "white",
        3: "sparkling",
        4: "rosé",
        7: "dessert",
        25: "cider",  # Vivino's "other" bucket: mostly cider/perry
    }
    return mapping.get(type_id, "red") if type_id else "red"
