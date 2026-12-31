"""The Vivino cellar page and what the sync reads from it: purchase dates and prices.

The deferred-props and purchase-date cases come from ionflarelabs/ha-wine-cellar.
"""
from __future__ import annotations

import json

import pytest

from custom_components.wine_cellar import vivino_account as va
from custom_components.wine_cellar.wine_storage import WineCellarStorage


# ── Vivino cellar page: Inertia deferred props (#39) ─────────────────

ENTRY = {"id": 1, "vintage": {"id": 555, "year": 2020, "wine": {"id": 9, "name": "Test",
         "winery": {"name": "W"}}}, "user_vintage": {"cellar_count": 2}}
DEFERRED_PAGE = {
    "component": "cellars/show_v2", "version": "v1",
    "props": {"auth": {"user": {}}, "errors": {}, "page": 1},
    "deferredProps": {"cellar": ["entries", "total_count"], "overview": ["overview"]},
}


def html_page(page_obj):
    blob = json.dumps(page_obj).replace('"', "&quot;")
    return f'<div id="app" data-page="{blob}"></div>'


class FakeResp:
    def __init__(self, status, body):
        self.status, self._body = status, body

    async def text(self):
        return self._body

    async def __aenter__(self):
        return self

    async def __aexit__(self, *exc):
        return False


class FakeSession:
    def __init__(self, responses):
        self.responses, self.calls = list(responses), []

    def get(self, url, headers=None, **kwargs):
        self.calls.append((url, dict(headers or {})))
        return FakeResp(*self.responses.pop(0))


def account_client(hass, responses):
    client = va.VivinoAccountClient(hass, "session=abc", "https://www.vivino.com/users/x/cellars/42")
    session = FakeSession(responses)
    client._get_session = lambda: session
    return client, session


def test_deferred_prop_names():
    assert va._deferred_prop_names(DEFERRED_PAGE) == ["entries", "total_count", "overview"]
    assert va._deferred_prop_names({"props": {}}) == []


async def test_page_one_loads_deferred_entries(hass):
    client, session = account_client(hass, [
        (200, html_page(DEFERRED_PAGE)),
        (200, json.dumps({"component": "cellars/show_v2",
                          "props": {"entries": [ENTRY], "total_count": 1}})),
    ])
    props = await client._get_props(1)
    assert props["entries"] == [ENTRY] and props["page"] == 1
    url, headers = session.calls[1]
    assert url.endswith("/cellars/42")
    assert headers["X-Inertia-Partial-Component"] == "cellars/show_v2"
    assert headers["X-Inertia-Partial-Data"] == "entries,total_count,overview"
    assert headers["X-Inertia"] == "true" and headers["X-Inertia-Version"] == "v1"


async def test_nothing_deferred_is_one_request(hass):
    plain = {"component": "cellars/show_v2", "version": "v1", "props": {"entries": [ENTRY]}}
    client, session = account_client(hass, [(200, html_page(plain))])
    assert (await client._get_props(1))["entries"] == [ENTRY]
    assert len(session.calls) == 1


async def test_later_pages_load_deferred_entries(hass):
    client, session = account_client(hass, [
        (200, json.dumps({**DEFERRED_PAGE, "props": {"page": 2}})),
        (200, json.dumps({"props": {"entries": [ENTRY]}})),
    ])
    assert (await client._get_props(2))["entries"] == [ENTRY]
    assert session.calls[1][0].endswith("?page=2")


async def test_redirect_on_deferred_request_is_an_auth_error(hass):
    client, _ = account_client(hass, [(200, html_page(DEFERRED_PAGE)), (302, "")])
    with pytest.raises(va.VivinoAuthError):
        await client._get_props(1)


# ── Purchase dates and prices of the cellar's bottles ────────────────

RECORD = {
    "vintage": {"id": 555, "year": 2019, "wine": {"id": 42, "name": "Primitivo", "type_id": 1,
                                                  "winery": {"name": "Example"}}},
    "extras": {"bottles": [
        {"id": 2, "bottle_size_id": 1, "purchase_date": "2026-01-02T00:00:00Z", "deleted_at": "2026-10-01"},
        {"id": 1, "bottle_size_id": 1, "purchase_date": "2026-09-25T00:00:00Z", "purchase_price": 18.5},
        {"id": 3, "bottle_size_id": 1, "purchase_date": "2026-09-25T00:00:00Z"},
    ]},
}


def test_parse_reads_extras_bottles():
    w = va._parse_user_wine(RECORD)
    assert w["owned_count"] == 2  # one is deleted (drunk)
    assert (w["purchase_date"], w["price"], w["vivino_id"]) == ("2026-09-25", 18.5, "555")


def test_parse_still_reads_cellar_bottles():
    # Older pages, and what our Vivino app client hands over.
    w = va._parse_user_wine({**RECORD, "extras": {"cellar_bottles": [{"purchase_date": "2025-05-05T00:00:00Z"}]}})
    assert (w["owned_count"], w["purchase_date"], w["price"]) == (1, "2025-05-05", None)


def test_parse_without_bottles_has_empty_date():
    w = va._parse_user_wine({**RECORD, "extras": {}, "user_vintage": {"cellar_count": 3}})
    assert (w["owned_count"], w["purchase_date"], w["price"]) == (3, "", None)


async def test_sync_fills_empty_dates_and_prices_only(hass):
    storage = WineCellarStorage(hass)
    await storage.async_load()
    storage.raw_data["wines"] = []
    base = {"name": "Primitivo", "vivino_id": "555", "source": "vivino_cellar"}
    empty = storage.add_wine(dict(base))["id"]
    typed = storage.add_wine({**base, "purchase_date": "2020-01-01", "price": 9})["id"]
    gift = storage.add_wine({**base, "gift": True})["id"]
    cellar = [va._parse_user_wine({**RECORD, "extras": {"bottles": RECORD["extras"]["bottles"] + [
        {"id": 4, "purchase_date": "2026-09-25T00:00:00Z"}]}})]  # three live bottles
    await va._reconcile_cellar(hass, storage, None, cellar, {"errors": []}, va.VIVINO_MODE_IMPORT)

    def dated(wine_id):
        w = storage.get_wine(wine_id)
        return w["purchase_date"], w["price"]
    assert dated(empty) == ("2026-09-25", 18.5)
    assert dated(typed) == ("2020-01-01", 9)
    assert dated(gift) == ("2026-09-25", None)
