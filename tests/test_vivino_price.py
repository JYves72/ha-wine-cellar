"""The merchant price on a wine's public Vivino page, and where it is used.

The page excerpts follow what Vivino served in December 2026: offers of any
vintage and bottle size, in the caller's currency, once as plain JSON and once
HTML-escaped, next to subscription plans that are not wine prices.
"""
from __future__ import annotations

import pytest

from homeassistant.setup import async_setup_component

from custom_components.wine_cellar import websocket as ws
from custom_components.wine_cellar.const import DOMAIN
from custom_components.wine_cellar.vivino import parse_page_price
from custom_components.wine_cellar.wine_storage import WineCellarStorage


def offer(vintage_id, amount, bottle=1, currency="EUR"):
    return (
        f'"prices":[{{"id":9{vintage_id},"vintage_id":{vintage_id},"amount":{amount},"type":"ppc",'
        f'"currency":{{"code":"{currency}","name":"Euros","prefix":"€","suffix":null}},'
        f'"bottle_type_id":{bottle},"inventory_bottles_count":null}}]'
    )


def vintage(vintage_id, year):
    return f'{{"id":{vintage_id},"seo_name":"wine-{year}","name":"Wine {year}","year":{year},"wine":{{"id":1}}}}'


PLAN = '"plans":[{"amount":4.99,"currency_code":"EUR"},{"amount":47.9,"currency_code":"EUR"}]'
PAGE = " ".join([
    PLAN, vintage(100, 2019), vintage(101, 2018), vintage(102, 2021), vintage(103, 2025),
    offer(103, 30), offer(103, 28.5), offer(102, 41), offer(101, 20, bottle=3), offer(101, 95, bottle=4),
])


def test_no_offer_is_no_price():
    assert parse_page_price(PLAN, 2015, "EUR") is None
    # Halves and magnums are not the price of a bottle.
    assert parse_page_price(vintage(101, 2018) + offer(101, 20, bottle=3), 2018, "EUR") is None


def test_the_bottles_own_vintage_wins():
    page = PAGE + offer(100, 60) + offer(100, 55)
    assert parse_page_price(page, 2019, "EUR") == {
        "price": 55.0, "currency": "EUR", "vintage": 2019, "exact": True}


def test_else_the_nearest_vintage_and_it_says_so():
    assert parse_page_price(PAGE, 2019, "EUR") == {
        "price": 41.0, "currency": "EUR", "vintage": 2021, "exact": False}
    assert parse_page_price(offer(555, 12), 2019, "EUR") == {
        "price": 12.0, "currency": "EUR", "vintage": None, "exact": False}


def test_non_vintage_wine():
    page = '{"id":7,"seo_name":"brut","year":0}' + offer(7, 62.45) + offer(7, 44.5) + offer(7, 30, bottle=3)
    assert parse_page_price(page, None, "EUR") == {
        "price": 44.5, "currency": "EUR", "vintage": None, "exact": True}
    # Without a vintage, a dated offer is not the same wine for sure.
    assert parse_page_price(PAGE, None, "EUR")["exact"] is False


def test_escaped_page_and_other_currency():
    page = PAGE.replace('"', "&quot;")
    assert parse_page_price(page, 2025, "EUR")["price"] == 28.5
    assert parse_page_price(page, 2025, "CHF") is None


class PriceVivino:
    """Vivino answering a wine lookup, and an offer on its page."""

    def __init__(self, found):
        self.found, self.asked = found, []

    async def get_search_page_details(self, lookup, language="en"):
        return {}

    async def get_vintage_price(self, vivino_id, vintage=None, currency=None):
        self.asked.append((vivino_id, vintage, currency))
        return self.found

    async def get_wine_by_id(self, vivino_id, vintage=None, language="en"):
        return {"name": "Primitivo", "winery": "Example", "vivino_id": vivino_id, "vintage": vintage,
                "type": "red", "rating": 4.1, "price": None}

    async def get_wine_by_vintage_id(self, vintage_id, vintage=None, language="en"):
        return None


@pytest.fixture
async def cellar(hass):
    await hass.config.async_update(currency="EUR")
    assert await async_setup_component(hass, "websocket_api", {})
    storage = WineCellarStorage(hass)
    await storage.async_load()
    storage.raw_data["wines"] = []
    hass.data[DOMAIN] = {"storage": storage}
    ws.async_register_websocket_commands(hass)
    return storage


EXACT = {"price": 55.0, "currency": "EUR", "vintage": 2019, "exact": True}
OTHER = {"price": 30.0, "currency": "EUR", "vintage": 2025, "exact": False}


@pytest.mark.parametrize("found, fields, expected", [
    (EXACT, {}, 55.0),
    (EXACT, {"retail_price": 40}, 55.0),                        # real data replaces an estimate
    (EXACT, {"retail_price": 40, "price_locked": True}, 40),    # frozen by the user
    (OTHER, {}, 30.0),
    (OTHER, {"retail_price": 40}, 40),                          # another vintage never replaces
    (None, {"retail_price": 40}, 40),
])
async def test_refresh_uses_the_page_price(hass, hass_ws_client, cellar, monkeypatch, found, fields, expected):
    async def no_profile(*args, **kwargs):
        return None
    monkeypatch.setattr(ws, "async_apply_vivino_profile", no_profile)
    hass.data[DOMAIN]["vivino"] = PriceVivino(found)
    wine = cellar.add_wine({"name": "Primitivo", "winery": "Example", "vintage": 2019, "vivino_id": 42, "price": 12})
    if fields:
        cellar.update_wine(wine["id"], fields)
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "wine_cellar/refresh_wine", "wine_id": wine["id"]})
    msg = await client.receive_json()
    assert msg["success"], msg
    after = cellar.get_wine(wine["id"])
    assert after["retail_price"] == expected
    assert after["price"] == 12  # what was paid is never touched


async def test_price_command_and_buy_list_date(hass, hass_ws_client, cellar, freezer):
    await hass.config.async_set_time_zone("Europe/Brussels")
    vivino = hass.data[DOMAIN]["vivino"] = PriceVivino(EXACT)
    client = await hass_ws_client(hass)
    await client.send_json({"id": 1, "type": "wine_cellar/get_vivino_price", "vivino_id": 42, "vintage": 2019})
    assert (await client.receive_json())["result"] == {"offer": EXACT}
    assert vivino.asked == [(42, 2019, "EUR")]

    freezer.move_to("2026-12-31 23:30:00+00:00")
    item = cellar.add_buy_list_item({"name": "Wanted"})
    await client.send_json({"id": 2, "type": "wine_cellar/move_to_cellar", "item_id": item["id"], "cabinet_id": ""})
    # Already the next day in Brussels.
    assert (await client.receive_json())["result"]["wine"]["purchase_date"] == "2027-01-01"
