"""Sparkling wines: no guessed vintage, and no waiting for a bottle on sale."""
from __future__ import annotations

import pytest

from custom_components.wine_cellar import gemini, vivino
from custom_components.wine_cellar import websocket as ws
from custom_components.wine_cellar.disposition import is_non_vintage_sparkling, ready_when_sold

CHAMPAGNE = {
    "name": "Cuvée Prestige Brut", "type": "sparkling", "region": "Champagne", "vintage": 2025,
    "purchase_date": "2026-12-31", "drink_by": "2045",
}


@pytest.mark.parametrize("changes, expected", [
    ({}, True),                                        # too young to be on sale
    ({"vintage": None}, True),
    ({"vintage": 2015}, False),
    ({"region": "Languedoc", "vintage": 2025}, False),  # a crémant or cava can be
    ({"type": "red", "vintage": None}, False),
])
def test_non_vintage(changes, expected):
    assert is_non_vintage_sparkling({**CHAMPAGNE, **changes}, current_year=2026) is expected


def test_a_sparkling_wine_is_ready_when_sold():
    assert ready_when_sold(CHAMPAGNE, "2033-2045", current_year=2027) == "2026-2045"
    assert ready_when_sold(CHAMPAGNE, "2020-2030", current_year=2027) == "2020-2030"
    assert ready_when_sold({**CHAMPAGNE, "type": "red"}, "2033-2045") == "2033-2045"


def test_vivinos_vintage_window_is_not_used_for_a_plain_champagne():
    window = {"drink_window": "2033-2045", "drink_by": "2045"}
    updates = {}
    ws._apply_vivino_window(updates, CHAMPAGNE, window)
    assert updates == {}
    ws._apply_vivino_window(updates, {**CHAMPAGNE, "vintage": 2015}, window)
    assert updates["drink_window"] == "2026-2045" and updates["disposition"] == "D"


async def test_analysis_prices_the_size_and_ignores_the_guessed_year(hass, monkeypatch):
    seen = {}

    async def call(self, prompt, *_args, **_kwargs):
        seen["prompt"] = prompt
        return {"drink_window": "2026-2029", "peak_window": "2026", "estimated_price": 35}

    client = object.__new__(gemini.BaseAIClient)
    monkeypatch.setattr(gemini.BaseAIClient, "_call_ai", call, raising=False)
    result = await client.analyze_single_wine(CHAMPAGNE, "fr", "EUR", price_factor=0.6)
    assert result["estimated_price"] == 21 and result["peak_window"] == "2026-2029"
    assert "Vintage: NV" in seen["prompt"] and "2045" not in seen["prompt"]
    assert "usual 75 cl bottle" in seen["prompt"]


@pytest.mark.parametrize("type_id, years, expected", [
    (3, ["2024", "2025"], None), (1, ["2020", "2021"], 2021), (1, ["2021", "N.V."], None),
])
async def test_search_does_not_invent_a_year(hass, monkeypatch, type_id, years, expected):
    class Resp:
        status = 200

        async def __aenter__(self):
            return self

        async def __aexit__(self, *_args):
            return False

        async def json(self, **_kwargs):
            return {"hits": [{"id": 1, "name": "W", "type_id": type_id,
                              "vintages": [{"year": y} for y in years]}]}

    class Session:
        def post(self, *_args, **_kwargs):
            return Resp()

    monkeypatch.setattr(vivino, "async_get_clientsession", lambda _hass: Session())
    client = object.__new__(vivino.VivinoClient)
    client._hass = hass
    assert (await client._search_vivino_algolia("w"))[0]["vintage"] == expected
