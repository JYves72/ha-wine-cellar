"""AI prompts and Gemini settings."""
from __future__ import annotations

from custom_components.wine_cellar import gemini


def test_prompts_ask_for_the_configured_currency():
    for template in (gemini.LABEL_PROMPT, gemini.WINE_LIST_PROMPT):
        text = template.format(current_year=2026, next_year=2027, currency="AUD")
        assert "AUD" in text
        assert "US retail" not in text


def test_gemini_thinking_config():
    assert gemini.gemini_thinking_config("gemini-3.6-flash") == {"thinkingLevel": "low"}
    assert gemini.gemini_thinking_config("gemini-2.0-flash") is None
    # The aliases now resolve to Gemini 3 or later.
    assert gemini.gemini_thinking_config("gemini-flash-lite-latest") == {"thinkingLevel": "low"}
