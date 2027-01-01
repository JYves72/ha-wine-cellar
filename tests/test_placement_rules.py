"""Placement rules of racks, and the AI placement plan."""
from __future__ import annotations

from types import SimpleNamespace
from unittest.mock import AsyncMock, MagicMock

import pytest

from custom_components.wine_cellar import gemini
from custom_components.wine_cellar import websocket as ws
from custom_components.wine_cellar.const import DOMAIN
from custom_components.wine_cellar.wine_storage import WineCellarStorage


@pytest.mark.parametrize(
    ("rules", "ok"),
    [
        (None, True),
        ({}, True),
        ({"types": ["red"], "stage": "soon", "note": "Bordeaux"}, True),
        ([], False),
        ({"types": "red"}, False),
        ({"stage": "later"}, False),
        ({"note": "x" * 201}, False),
        ({"color": "red"}, False),
    ],
)
def test_rules_are_checked_on_racks_and_zones(rules, ok):
    assert (ws._cabinet_shape_error({"placement_rules": rules}) is None) is ok
    row = {"row": 0, "placement_rules": rules}
    assert (ws._cabinet_shape_error({"storage_rows": [row]}) is None) is ok


async def test_new_rack_keeps_its_rules(hass):
    storage = WineCellarStorage(hass)
    await storage.async_load()
    assert storage.add_cabinet({"name": "A", "placement_rules": {"stage": "keep"}})["placement_rules"] == {"stage": "keep"}
    assert storage.add_cabinet({"name": "B"})["placement_rules"] == {}


PLACES = [
    {"id": "P1", "name": "Fridge", "free": 2, "types": ["white"], "stage": "", "note": "", "holds": []},
    {"id": "P2", "name": "Zone 2", "free": 1, "types": ["red"], "stage": "keep", "note": "Bordeaux", "holds": ["2x Talbot"]},
]


async def _plan(answer):
    client = gemini.BaseAIClient(MagicMock())
    client._call_ai = AsyncMock(return_value=answer)
    wines = [{"id": "a", "name": "Chablis", "type": "white"}, {"id": "b", "name": "Talbot", "type": "red"}]
    return await client.plan_placement(wines, PLACES, "fr"), client._call_ai.call_args.args[0]


async def test_plan_keeps_only_known_bottles_and_places():
    result, prompt = await _plan({"placements": [
        {"bottle": "W1", "place": "P1", "reason": "Blanc"},
        {"bottle": "W1", "place": "P2", "reason": "twice"},
        {"bottle": "W2", "place": "P9", "reason": "no such place"},
        {"bottle": "W7", "place": "P1"},
        "junk",
    ]})
    assert result == {"placements": {"a": {"place": "P1", "reason": "Blanc"}}}
    assert "types: red; bottles to keep for later; note: Bordeaux" in prompt


@pytest.mark.parametrize("answer", [{"error": "quota"}, [], {"placements": "P1"}])
async def test_plan_reports_a_bad_answer(answer):
    result, _ = await _plan(answer)
    assert result["error"]


async def test_plan_command_moves_nothing(hass):
    storage = WineCellarStorage(hass)
    await storage.async_load()
    wine = storage.add_wine({"name": "Chablis", "type": "white"})
    ai = SimpleNamespace(plan_placement=AsyncMock(return_value={"placements": {}}))
    hass.data[DOMAIN] = {"storage": storage, "gemini": ai}
    connection = MagicMock()
    await ws.ws_plan_placement.__wrapped__(
        hass, connection, {"id": 1, "wine_ids": [wine["id"], "gone"], "places": PLACES}
    )
    connection.send_result.assert_called_once_with(1, {"placements": {}})
    assert [w["id"] for w in ai.plan_placement.call_args.args[0]] == [wine["id"]]
    assert not storage.get_wine(wine["id"]).get("cabinet_id")
