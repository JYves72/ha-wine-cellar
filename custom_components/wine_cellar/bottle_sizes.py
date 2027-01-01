"""Bottle sizes: the known formats, the user's own, and which rack takes what.

A bottle keeps only the id of its size (``bottle_size``); no id means the
standard 75 cl bottle, so a cellar that never used sizes needs no migration.
The card shows built-in sizes under a translated name unless the user renamed
them, which is why a built-in's stored ``name`` may be empty.
"""

from __future__ import annotations

import re
from typing import Any

from .const import SPIRIT_TYPES

STANDARD_SIZE = "standard"
STANDARD_ML = 750

# id -> (volume in ml, English name)
BUILTIN_SIZES: dict[str, tuple[int, str]] = {
    "quarter": (200, "Quarter bottle"),
    "chopine": (250, "Chopine"),
    "half": (375, "Half bottle"),
    "half_litre": (500, "Half litre"),
    "clavelin": (620, "Clavelin"),
    "spirits": (700, "Spirits bottle"),
    STANDARD_SIZE: (STANDARD_ML, "Bottle"),
    "litre": (1000, "Litre"),
    "magnum": (1500, "Magnum"),
    "jeroboam": (3000, "Jeroboam"),
    "rehoboam": (4500, "Rehoboam"),
    "methuselah": (6000, "Methuselah"),
    "salmanazar": (9000, "Salmanazar"),
    "balthazar": (12000, "Balthazar"),
    "nebuchadnezzar": (15000, "Nebuchadnezzar"),
}
DEFAULT_ENABLED = {"half", STANDARD_SIZE, "magnum"}

# "" follows Home Assistant's country and unit system (worked out by the card).
VOLUME_UNITS = ("", "cl", "ml", "l", "fl_oz")

MIN_ML, MAX_ML = 50, 30000
MAX_NAME = 40
MAX_SIZES = 60
_ID = re.compile(r"[a-z0-9_-]{1,40}")


def size_id(item: dict[str, Any]) -> str:
    """The size id of a bottle or buy-list item."""
    return item.get("bottle_size") or STANDARD_SIZE


def merged_sizes(stored: list[dict[str, Any]] | None) -> list[dict[str, Any]]:
    """The whole catalogue: built-in sizes with the user's changes, plus theirs."""
    sizes = {
        sid: {"id": sid, "name": "", "ml": ml, "enabled": sid in DEFAULT_ENABLED, "builtin": True}
        for sid, (ml, _name) in BUILTIN_SIZES.items()
    }
    for entry in stored or []:
        sid = entry["id"]
        base = sizes.get(sid, {"builtin": False})
        sizes[sid] = {
            "id": sid,
            "name": entry.get("name", ""),
            "ml": entry["ml"],
            "enabled": bool(entry.get("enabled")),
            "builtin": base["builtin"],
        }
    sizes[STANDARD_SIZE].update(ml=STANDARD_ML, enabled=True)
    return sorted(sizes.values(), key=lambda s: s["ml"])


def clean_sizes(raw: Any) -> tuple[list[dict[str, Any]], str | None]:
    """Validate a size list sent by the card: (list to store, error)."""
    if not isinstance(raw, list) or len(raw) > MAX_SIZES:
        return [], "bottle_sizes must be a list"
    cleaned: list[dict[str, Any]] = []
    seen: set[str] = set()
    for entry in raw:
        if not isinstance(entry, dict):
            return [], "each bottle size must be an object"
        sid, ml = entry.get("id"), entry.get("ml")
        name = entry.get("name") or ""
        if not isinstance(sid, str) or not _ID.fullmatch(sid) or sid in seen:
            return [], "each bottle size needs its own id"
        if not isinstance(name, str) or len(name.strip()) > MAX_NAME:
            return [], f"a bottle size's name is at most {MAX_NAME} characters"
        if sid not in BUILTIN_SIZES and not name.strip():
            return [], "a bottle size needs a name"
        if isinstance(ml, bool) or not isinstance(ml, int) or not MIN_ML <= ml <= MAX_ML:
            return [], f"a bottle size must be between {MIN_ML} and {MAX_ML} ml"
        seen.add(sid)
        cleaned.append(
            {"id": sid, "name": name.strip(), "ml": ml, "enabled": bool(entry.get("enabled"))}
        )
    return cleaned, None


def find_size(stored: list[dict[str, Any]] | None, item: dict[str, Any]) -> dict[str, Any]:
    """The size of a bottle; an id that no longer exists reads as standard."""
    sizes = {s["id"]: s for s in merged_sizes(stored)}
    return sizes.get(size_id(item)) or sizes[STANDARD_SIZE]


def match_volume(
    stored: list[dict[str, Any]] | None, ml: int, tolerance: int = 5
) -> str | None:
    """The size id for a volume printed on a label, or None if none matches.

    Sizes in use win over those switched off. A full bottle of another kind
    (70 cl of whisky, 62 cl of vin jaune) stays a standard one unless the user
    switched that size on: racks that take "standard" must keep taking it.
    """
    near = [s for s in merged_sizes(stored) if abs(s["ml"] - ml) <= tolerance]
    used = [s for s in near if s["enabled"]]
    if not used and 600 <= ml <= 800:
        return STANDARD_SIZE
    near = used or near
    return min(near, key=lambda s: abs(s["ml"] - ml))["id"] if near else None


def price_factor(size: dict[str, Any], wine_type: str | None = None) -> float:
    """What a bottle of this size costs compared with the usual bottle.

    Vivino's prices are for 75 cl, and the AI answers with the 75 cl price
    whatever size it is told about, so other sizes are worked out from that
    price. Per litre, small bottles cost more than a 75 cl one and so do
    magnums and up: usual trade ratios (half 0.6, magnum 2.2, jeroboam 5), an
    estimate rather than a quotation. 60 to 80 cl is a full bottle of its kind
    (a clavelin of vin jaune, 70 cl of whisky).
    """
    ml = size["ml"]
    if 600 <= ml <= 800:
        return 1.0
    usual = 700 if wine_type in SPIRIT_TYPES else STANDARD_ML
    if ml < 600:
        per_litre = 1.2 if ml < 450 else 1.1
    elif ml < 1400:
        per_litre = 1.0
    else:
        per_litre = 1.1 if ml < 2500 else 1.25
    return ml / usual * per_litre


def size_name(size: dict[str, Any]) -> str:
    """Name in English, for service errors, logs and the AI prompt."""
    return size["name"] or BUILTIN_SIZES[size["id"]][1]


def accepted_sizes(cabinet: dict[str, Any], zone: str | None) -> list[str]:
    """Size ids a zone of a rack takes; empty means all of them.

    A bin, crate or shelf may have its own list (an empty one lifts the
    rack's); without one it follows the rack's.
    """
    if zone:
        for row in cabinet.get("storage_rows") or []:
            if f"storage-{row.get('row')}" == zone:
                own = row.get("accepted_sizes")
                if own is not None:
                    return own
    return cabinet.get("accepted_sizes") or []


def accepted_sizes_error(value: Any) -> str | None:
    """What is wrong with an ``accepted_sizes`` list, or None."""
    if value is None:
        return None
    if (
        not isinstance(value, list)
        or len(value) > MAX_SIZES
        or not all(isinstance(v, str) and _ID.fullmatch(v) for v in value)
    ):
        return "accepted_sizes must be a list of bottle size ids"
    return None
