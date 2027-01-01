"""Bottle sizes: catalogue, what a zone takes, and prices kept per size."""
from __future__ import annotations

from functools import partial

import pytest

from homeassistant.exceptions import HomeAssistantError

from custom_components.wine_cellar import _async_register_services
from custom_components.wine_cellar import websocket as ws
from custom_components.wine_cellar.bottle_sizes import (
    accepted_sizes,
    clean_sizes,
    match_volume,
    merged_sizes,
    price_factor,
)
from custom_components.wine_cellar.const import DOMAIN
from custom_components.wine_cellar.gemini import BaseAIClient
from custom_components.wine_cellar.wine_storage import WineCellarStorage


class Connection:
    """Keeps what a websocket command answers."""

    def __init__(self):
        self.result = None
        self.error = None

    def send_result(self, _id, result=None):
        self.result = result

    def send_error(self, _id, code, message, **_kwargs):
        self.error = code


async def send(hass, command, **msg):
    connection = Connection()
    handler = command
    while hasattr(handler, "__wrapped__"):
        handler = handler.__wrapped__
    result = handler(hass, connection, {"id": 1, **msg})
    if result is not None:
        await result
    return connection


@pytest.fixture
async def storage(hass):
    storage = WineCellarStorage(hass)
    await storage.async_load()
    storage.raw_data["cabinets"] = []
    storage.raw_data["wines"] = []
    storage.add_cabinet({
        "id": "rack", "name": "Rack", "rows": 3, "cols": 2,
        "accepted_sizes": ["standard", "half"],
        "storage_rows": [
            {"row": 1, "type": "bulk", "capacity": 3, "accepted_sizes": ["magnum"]},
            {"row": 2, "type": "bulk", "capacity": 3, "accepted_sizes": []},
        ],
    })
    storage.update_settings({"bottle_sizes_enabled": True})
    hass.data.setdefault(DOMAIN, {})["storage"] = storage
    await _async_register_services(hass, storage, vivino=None)
    return storage


def test_catalogue():
    sizes = merged_sizes(None)
    assert [s["ml"] for s in sizes] == sorted(s["ml"] for s in sizes)
    assert {s["id"] for s in sizes if s["enabled"]} == {"half", "standard", "magnum"}

    stored, error = clean_sizes([
        {"id": "standard", "ml": 800, "enabled": False},
        {"id": "magnum", "name": " Mag ", "ml": 1500, "enabled": False},
        {"id": "custom-1", "name": "Pot", "ml": 460, "enabled": True},
    ])
    assert error is None
    by_id = {s["id"]: s for s in merged_sizes(stored)}
    # The standard bottle is what "no size" means: always there, always 75 cl.
    assert by_id["standard"]["ml"] == 750 and by_id["standard"]["enabled"]
    assert by_id["magnum"]["name"] == "Mag" and not by_id["magnum"]["enabled"]
    assert by_id["custom-1"]["ml"] == 460 and not by_id["custom-1"]["builtin"]


@pytest.mark.parametrize("bad", [
    "x",
    [{"id": "custom-1", "ml": 460}],  # no name
    [{"id": "magnum", "ml": 0}],
    [{"id": "magnum", "ml": 1.5}],
    [{"id": "Not ok", "name": "a", "ml": 460}],
    [{"id": "half", "ml": 375}, {"id": "half", "ml": 375}],
])
def test_bad_sizes_are_refused(bad):
    assert clean_sizes(bad)[1]


def test_accepted_sizes_inheritance():
    cabinet = {
        "accepted_sizes": ["half"],
        "storage_rows": [{"row": 0}, {"row": 1, "accepted_sizes": []},
                         {"row": 2, "accepted_sizes": ["magnum"]}],
    }
    assert accepted_sizes(cabinet, "") == ["half"]
    assert accepted_sizes(cabinet, "storage-0") == ["half"]
    assert accepted_sizes(cabinet, "storage-1") == []
    assert accepted_sizes(cabinet, "storage-2") == ["magnum"]
    assert accepted_sizes({}, "storage-9") == []


async def test_moves(hass, storage):
    magnum = storage.add_wine({"name": "M", "bottle_size": "magnum"})["id"]
    plain = storage.add_wine({"name": "P"})["id"]

    async def move(wine_id, **target):
        return (await send(hass, ws.ws_move_wine, wine_id=wine_id, cabinet_id="rack", **target)).error

    assert await move(magnum, row=0, col=0) == "size_not_accepted"
    assert storage.get_wine(magnum)["cabinet_id"] == ""
    assert await move(magnum, zone="storage-1") is None
    assert await move(plain, zone="storage-1", depth=1) == "size_not_accepted"
    assert await move(plain, zone="storage-2") is None
    assert await move(plain, row=0, col=0) is None

    with pytest.raises(HomeAssistantError, match="does not take"):
        await hass.services.async_call(
            DOMAIN, "move_wine",
            {"wine_id": magnum, "cabinet_id": "rack", "next_free": True}, blocking=True,
        )

    # Option off: every place takes every bottle again.
    storage.update_settings({"bottle_sizes_enabled": False})
    assert await move(magnum, row=0, col=1) is None
    # Back on: it may move inside its zone and leave it, not change size.
    storage.update_settings({"bottle_sizes_enabled": True})
    assert await move(magnum, row=0, col=1, depth=0) is None
    res = await send(hass, ws.ws_update_wine, wine_id=magnum, updates={"notes": "kept"})
    assert res.error is None and storage.get_wine(magnum)["notes"] == "kept"
    res = await send(hass, ws.ws_update_wine, wine_id=magnum, updates={"bottle_size": "jeroboam"})
    assert res.error == "size_not_accepted"
    res = await send(hass, ws.ws_update_wine, wine_id=magnum, updates={"bottle_size": "half"})
    assert res.error is None


async def test_add_service(hass, storage):
    async def add(**data):
        await hass.services.async_call(DOMAIN, "add_wine", {"name": "A", **data}, blocking=True)

    with pytest.raises(HomeAssistantError, match="Unknown bottle size"):
        await add(bottle_size="huge")
    with pytest.raises(HomeAssistantError, match="does not take"):
        await add(bottle_size="magnum", cabinet_id="rack", row=0, col=0)
    await add(bottle_size="magnum")
    assert storage.wines[-1]["bottle_size"] == "magnum"


async def test_import_skips_a_refused_place(hass, storage):
    row = {"name": "I", "bottle_size": "magnum", "cabinet": "Rack", "row": 1, "col": 1}
    counts = storage.import_wines([row])
    assert counts["location_skipped"] == 1 and storage.wines[-1]["cabinet_id"] == ""
    assert storage.wines[-1]["bottle_size"] == "magnum"


async def test_settings(hass, storage):
    custom = {"id": "custom-1", "name": "Pot", "ml": 460, "enabled": True}
    res = await send(hass, ws.ws_update_settings, updates={"bottle_sizes": [custom], "volume_unit": "l"})
    assert "error" not in res.result
    storage.add_wine({"name": "P", "bottle_size": "custom-1"})
    res = await send(hass, ws.ws_update_settings, updates={"bottle_sizes": []})
    assert "still used" in res.result["error"]
    res = await send(hass, ws.ws_update_settings, updates={"volume_unit": "pint"})
    assert "error" in res.result
    assert ws._cabinet_shape_error({"accepted_sizes": "magnum"})
    assert ws._cabinet_shape_error({"storage_rows": [{"row": 0, "accepted_sizes": [1]}]})
    assert ws._cabinet_shape_error({"accepted_sizes": ["magnum"]}) is None


async def test_prices_stay_with_their_size(hass, storage):
    same = {"name": "W", "winery": "X", "vintage": 2020}
    bottle = storage.add_wine(same)
    twin = storage.add_wine(same)
    magnum = storage.add_wine({**same, "bottle_size": "magnum", "retail_price": 90})
    updates = {"retail_price": 40, "description": "d", "bottle_size": "half"}
    ws._propagate_to_duplicates(storage, bottle, updates)
    assert twin["retail_price"] == 40 and twin["bottle_size"] == ""
    assert magnum["retail_price"] == 90 and magnum["description"] == "d"


@pytest.mark.parametrize("ml, wine_type, factor", [
    (200, "red", 0.32), (375, "red", 0.6), (620, "white", 1), (700, "whisky", 1), (750, "red", 1),
    (1500, "sparkling", 2.2), (3000, "red", 5), (350, "whisky", 0.6),
])
def test_price_factor(ml, wine_type, factor):
    assert price_factor({"ml": ml}, wine_type) == pytest.approx(factor)


async def test_vivino_price_is_brought_to_the_size(hass, storage):
    class Vivino:
        async def get_vintage_price(self, *_args):
            return {"price": 20.0, "currency": "EUR", "vintage": None, "exact": True}

    hass.data[DOMAIN]["vivino"] = Vivino()
    half = storage.add_wine({"name": "W", "bottle_size": "half"})
    assert (await ws._vivino_page_price(hass, half, 5))["retail_price"] == 12


async def test_changing_the_size_brings_the_value_along(hass, storage):
    wine = storage.add_wine({"name": "W", "retail_price": 35})
    save = partial(send, hass, ws.ws_update_wine, wine_id=wine["id"])
    await save(updates={"bottle_size": "half", "retail_price": 35})
    assert storage.get_wine(wine["id"])["retail_price"] == 21
    # A value typed at the same time, or a locked one, is left alone.
    await save(updates={"bottle_size": "magnum", "retail_price": 80})
    assert storage.get_wine(wine["id"])["retail_price"] == 80
    await save(updates={"bottle_size": "half", "price_locked": True})
    assert storage.get_wine(wine["id"])["retail_price"] == 80


@pytest.mark.parametrize(
    ("ml", "expected"),
    [
        (750, "standard"),
        (375, "half"),
        (1500, "magnum"),
        # Known but switched off: still the truth about the bottle.
        (3000, "jeroboam"),
        # Whisky: racks that take standard bottles must keep taking it.
        (700, "standard"),
        (330, None),
    ],
)
def test_volume_on_a_label(ml, expected):
    assert match_volume(None, ml) == expected


def test_volume_prefers_the_sizes_in_use():
    spirits = [{"id": "spirits", "name": "", "ml": 700, "enabled": True}]
    assert match_volume(spirits, 700) == "spirits"
    own = [{"id": "can", "name": "Can", "ml": 330, "enabled": True}]
    assert match_volume(own, 330) == "can"


class LabelAI(BaseAIClient):
    """Answers every call with the same label and keeps the prompts."""

    def __init__(self, hass, **fields):
        super().__init__(hass)
        self.reply = {"name": "Cuvée", "type": "red", "estimated_price": 20, **fields}
        self.prompts = []

    async def _call_ai(self, prompt, *_args, **_kwargs):
        self.prompts.append(prompt)
        return dict(self.reply)


class LabelScan:
    """Vivino's label recognition."""

    def __init__(self, wine):
        self.wine = wine

    async def async_scan_label(self, _image):
        return {"wine": self.wine, "message": "no match"}


async def scan_label(hass, storage, ai, account=None, enabled=True):
    storage.settings["bottle_sizes_enabled"] = enabled
    hass.data[DOMAIN] = {"storage": storage, "gemini": ai, "vivino_account": account}
    return (await send(hass, ws.ws_recognize_label, image="x")).result["result"]


async def test_label_photo_gives_the_size_and_its_price(hass, storage):
    result = await scan_label(hass, storage, LabelAI(hass, volume_ml="1500"))
    assert result["bottle_size"] == "magnum"
    assert result["estimated_price"] == 44


@pytest.mark.parametrize("volume", [None, "", "75 cl", 0, 330])
async def test_label_photo_without_a_known_volume(hass, storage, volume):
    result = await scan_label(hass, storage, LabelAI(hass, volume_ml=volume))
    assert "bottle_size" not in result
    assert result["volume_ml"] == (330 if volume == 330 else None)
    assert result["estimated_price"] == 20


async def test_label_photo_ignores_the_volume_when_sizes_are_off(hass, storage):
    ai = LabelAI(hass, volume_ml=1500)
    result = await scan_label(hass, storage, ai, enabled=False)
    assert "bottle_size" not in result
    assert "volume_ml" not in ai.prompts[0]


async def test_label_known_to_vivino_still_gets_its_size(hass, storage):
    ai = LabelAI(hass, volume_ml=375)
    result = await scan_label(hass, storage, ai, LabelScan({"name": "Cuvée", "type": "red"}))
    assert result["source"] == "vivino_label"
    assert result["bottle_size"] == "half"
    assert len(ai.prompts) == 1


async def test_label_known_to_vivino_when_the_ai_fails(hass, storage):
    ai = LabelAI(hass)
    ai.reply = {"error": "quota"}
    result = await scan_label(hass, storage, ai, LabelScan({"name": "Cuvée", "type": "red"}))
    assert result["name"] == "Cuvée"
    assert "bottle_size" not in result


async def test_label_unknown_to_vivino_is_read_in_full(hass, storage):
    ai = LabelAI(hass, volume_ml=1500)
    result = await scan_label(hass, storage, ai, LabelScan(None))
    assert result["source"] == "gemini"
    assert result["bottle_size"] == "magnum"
