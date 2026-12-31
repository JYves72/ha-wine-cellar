"""Bottle sizes: catalogue, what a zone takes, and prices kept per size."""
from __future__ import annotations

import pytest

from homeassistant.exceptions import HomeAssistantError

from custom_components.wine_cellar import _async_register_services
from custom_components.wine_cellar import websocket as ws
from custom_components.wine_cellar.bottle_sizes import (
    accepted_sizes,
    clean_sizes,
    merged_sizes,
)
from custom_components.wine_cellar.const import DOMAIN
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
    # No Vivino price for a magnum: nothing is even looked up (no client here).
    assert await ws._vivino_page_price(hass, magnum, 5) == {}
    assert ws._bottle_size_text(hass, magnum) == "Magnum, 1500 ml"
    assert ws._bottle_size_text(hass, bottle) is None
