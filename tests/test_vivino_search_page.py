"""What a refresh takes from Vivino's search page when the by-id lookup has little.

Causes found by ionflarelabs/ha-wine-cellar: grapes written with their id
first, descriptions over 500 characters, and by-id lookups without either.
"""
from __future__ import annotations

from html import escape

import pytest

from homeassistant.setup import async_setup_component

from custom_components.wine_cellar import websocket as ws
from custom_components.wine_cellar.const import DOMAIN
from custom_components.wine_cellar.vivino import VivinoClient, _parse_vivino_html
from custom_components.wine_cellar.wine_storage import WineCellarStorage

LONG = "Un rouge \\u00e9pic\\u00e9 du Sud. " * 40


def entry(wine_id, name, grapes, description=LONG):
    return (
        f'{{"vintage":{{"id":9{wine_id},"seo_name":"w-{wine_id}","name":"{name}",'
        f'"wine":{{"id":{wine_id},"type_id":1,"style":{{"description":"{description}",'
        f'"grapes":[{grapes}],"food":[{{"id":4,"name":"Beef"}}]}}}}}}}}'
    )


PAGE = escape(
    entry(1, "Other 2020", '{"id":5,"name":"Merlot"}')
    + entry(2, "Mine 2020", '{"id":92,"name":"Primitivo","seo_name":"p"},{"name":"N\\u00e9grette"}')
)


def test_every_grape_and_the_whole_description_are_read():
    first, second = _parse_vivino_html(PAGE)
    assert first["grape_variety"] == "Merlot"
    assert second["grape_variety"] == "Primitivo, Négrette"
    assert len(second["description"]) > 500 and second["description"].startswith("Un rouge épicé")


def test_placeholder_and_error_texts_are_not_descriptions():
    assert _parse_vivino_html(entry(1, "A", "", "short"))[0]["description"] == ""
    assert _parse_vivino_html(entry(1, "A", "", "This page is blocked"))[0]["description"] == ""


async def test_only_the_same_wine_is_used(hass, monkeypatch):
    queries = []

    async def search(_self, query, _language="en"):
        queries.append(query)
        return _parse_vivino_html(PAGE)

    monkeypatch.setattr(VivinoClient, "_search_vivino_html", search)
    client = VivinoClient(hass)
    lookup = {"vivino_id": 2, "winery": "W", "name": "Mine", "vintage": 2020}
    found = await client.get_search_page_details(lookup)
    assert found["grape_variety"] == "Primitivo, Négrette" and found["food_pairings"] == "Beef"
    assert await client.get_search_page_details({**lookup, "vivino_id": 3}) == {}
    assert queries[0] == "W Mine 2020"


class Vivino:
    """A by-id lookup that knows the wine but not its grapes."""

    def __init__(self):
        self.pages = 0

    async def get_wine_by_id(self, wine_id, vintage=None, _language="en"):
        return {"vivino_id": wine_id, "name": "Mine", "winery": "W", "type": "red",
                "vintage": vintage, "rating": 4.1, "grape_variety": "", "description": ""}

    async def get_wine_by_vintage_id(self, *_args):
        return None

    async def get_search_page_details(self, _lookup, _language="en"):
        self.pages += 1
        return {"grape_variety": "Primitivo", "description": "From the page", "food_pairings": "Beef"}

    async def get_vintage_price(self, *_args):
        return None

    async def get_vivino_profile(self, *_args):
        return None

    async def find_vintage_id(self, *_args):
        return None


@pytest.fixture
async def cellar(hass):
    assert await async_setup_component(hass, "websocket_api", {})
    storage = WineCellarStorage(hass)
    await storage.async_load()
    hass.data[DOMAIN] = {"storage": storage, "vivino": Vivino()}
    ws.async_register_websocket_commands(hass)
    return storage


def add(storage, **fields):
    return storage.add_wine({
        "name": "Mine", "winery": "W", "type": "red", "vintage": 2020, "vivino_id": 2, **fields})["id"]


async def refresh(client, number, wine_id):
    await client.send_json({"id": number, "type": "wine_cellar/refresh_wine", "wine_id": wine_id})
    assert (await client.receive_json())["success"]


async def test_refresh_fills_only_what_is_empty(hass, cellar, hass_ws_client):
    vivino = hass.data[DOMAIN]["vivino"]
    wine_id = add(cellar, grape_variety="Merlot 80%, Malbec 20%")
    client = await hass_ws_client(hass)
    await refresh(client, 1, wine_id)
    wine = cellar.get_wine(wine_id)
    assert wine["grape_variety"] == "Merlot 80%, Malbec 20%"
    assert (wine["description"], wine["food_pairings"]) == ("From the page", "Beef")
    assert vivino.pages == 1

    # Nothing left to fill: no further page is read.
    await refresh(client, 2, wine_id)
    assert vivino.pages == 1


async def test_batch_refresh_reads_no_page(hass, cellar, hass_ws_client):
    add(cellar)
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "wine_cellar/batch_refresh_vivino"})
    assert (await client.receive_json())["success"]
    await hass.async_block_till_done()
    assert hass.data[DOMAIN]["vivino"].pages == 0
