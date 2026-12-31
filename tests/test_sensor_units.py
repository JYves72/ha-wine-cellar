"""Bottle sensors: one unit in the state, translated for each viewer by Home Assistant."""
from __future__ import annotations

from unittest.mock import patch

import pytest

from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.translation import async_get_translations
from pytest_homeassistant_custom_component.common import MockConfigEntry


class Cellar:
    wines = [1] * 44
    cabinets = [{"id": "c1", "name": "Cave Haier zone 2", "rows": 1, "cols": 1}]

    def get_stats(self):
        return {"by_type": {}, "by_cabinet": {}, "total_capacity": 100,
                "total_bottles": 44, "available_slots": 56}

    def get_wines_in_cabinet(self, cabinet_id):
        return self.wines

    def cabinet_capacity(self, cabinet):
        return 77

    def get_vivino_sync_status(self):
        return {"cellar_total": 3, "my_wines_total": 0}


@pytest.mark.parametrize("language, unit", [
    ("fr", "bouteilles"), ("nl", "flessen"), ("de", "Flaschen"),
    ("da", "flasker"), ("en", "bottles"), ("es", "bottles"),
])
async def test_unit_follows_the_viewer(hass, language, unit):
    hass.config.language = language
    hass.data["wine_cellar"] = {"storage": Cellar(), "vivino_account": 1}
    entry = MockConfigEntry(domain="wine_cellar", entry_id="e1")
    entry.add_to_hass(hass)

    async def setup(hass, entry):
        await hass.config_entries.async_forward_entry_setups(entry, ["sensor"])
        return True

    with (
        patch("custom_components.wine_cellar.async_setup_entry", setup),
        patch("homeassistant.setup.async_process_deps_reqs"),
        patch("homeassistant.config_entries.async_process_deps_reqs"),
    ):
        hass.config.components.add("wine_cellar")
        assert await hass.config_entries.async_setup("e1")
        await hass.async_block_till_done()

    state = hass.states.get("sensor.cork_dork_cave_haier_zone_2")
    # Names are never translated, and the state itself does not depend on the
    # server's language.
    assert (state.name, state.state) == ("Cork Dork Cave Haier zone 2", "44")
    assert state.attributes["unit_of_measurement"] == "bottles"
    assert er.async_get(hass).async_get(state.entity_id).translation_key == "bottle_count"
    texts = await async_get_translations(hass, language, "entity", ["wine_cellar"])
    assert texts["component.wine_cellar.entity.sensor.bottle_count.unit_of_measurement"] == unit
