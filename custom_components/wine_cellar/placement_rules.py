"""Which bottles the user wants in a rack or zone.

Wishes, not prohibitions: the card follows them when it suggests a place, and
nothing here ever refuses a bottle. Stored as ``placement_rules`` on a cabinet
and on its storage rows, with the same inheritance as ``accepted_sizes``.
"""
from __future__ import annotations

from typing import Any

MAX_NOTE = 200
MAX_TYPES = 20
_STAGES = ("", "soon", "keep")
_KEYS = {"types", "stage", "note"}


def placement_rules_error(value: Any) -> str | None:
    """What is wrong with a ``placement_rules`` object, or None."""
    if value is None:
        return None
    if not isinstance(value, dict) or not set(value) <= _KEYS:
        return "placement_rules must be an object with types, stage and note"
    types = value.get("types")
    if types is not None and (
        not isinstance(types, list)
        or len(types) > MAX_TYPES
        or not all(isinstance(t, str) and 0 < len(t) <= 20 for t in types)
    ):
        return "placement_rules.types must be a list of wine types"
    if (value.get("stage") or "") not in _STAGES:
        return "placement_rules.stage must be empty, soon or keep"
    note = value.get("note")
    if note is not None and (not isinstance(note, str) or len(note) > MAX_NOTE):
        return f"placement_rules.note must be a text of at most {MAX_NOTE} characters"
    return None
