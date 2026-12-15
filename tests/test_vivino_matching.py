"""Is a Vivino result the wine that was looked up? Accents and punctuation must not decide."""
from __future__ import annotations

import pytest

from custom_components.wine_cellar.vivino import _explore_result_matches_query, significant_words
from custom_components.wine_cellar.websocket import _vivino_match_is_trustworthy


@pytest.mark.parametrize("text", [
    "Château de la Ligière", "chateau de la ligiere", "CHÂTEAU-DE-LA-LIGIÈRE",
])
def test_spellings_of_a_name_give_the_same_words(text):
    assert significant_words(text) == {"ligiere"}


@pytest.mark.parametrize("winery, name, vivino_winery, vivino_name", [
    ("Chateau de la Ligiere", "", "Château de la Ligière", "Vacqueyras"),
    ("Gerard Bertrand", "Legende", "Gérard Bertrand", "Légende"),
    ("", "Chateauneuf-du-Pape", "", "Châteauneuf du Pape"),
    ("Moët & Chandon", "Impérial", "Moet-Chandon", "Imperial Brut"),
])
def test_same_wine_spelled_differently_is_accepted(winery, name, vivino_winery, vivino_name):
    result = {"winery": vivino_winery, "name": vivino_name}
    assert _vivino_match_is_trustworthy({"winery": winery, "name": name}, result)
    assert _explore_result_matches_query(f"{winery} {name}", result)


def test_unrelated_wine_is_still_refused():
    result = {"winery": "Château Pétrus", "name": "Pomerol"}
    assert not _vivino_match_is_trustworthy({"winery": "Château Gloria", "name": "Saint-Julien"}, result)
    assert not _explore_result_matches_query("Château Gloria Saint-Julien", result)


def test_generic_words_alone_do_not_match():
    assert significant_words("Château Rosé Grand Cru") == set()
