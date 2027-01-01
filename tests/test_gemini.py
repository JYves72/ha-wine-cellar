"""AI prompts and Gemini settings."""
from __future__ import annotations

import json

import pytest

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


def _chat(content, finish_reason="stop"):
    return json.dumps(
        {"choices": [{"message": {"content": content}, "finish_reason": finish_reason}]}
    )


@pytest.mark.parametrize(
    ("body", "empty"),
    [
        (_chat(""), True),
        (_chat(None), True),
        (_chat("  \n"), True),
        (_chat("pong"), False),
        # Cut short by max_tokens: says nothing about the model.
        (_chat("", "length"), False),
        ("not json", False),
        ("{}", False),
    ],
)
def test_empty_chat_reply(body, empty):
    assert gemini.is_empty_chat_reply(body) is empty


async def test_empty_answer_names_the_model(hass, aioclient_mock):
    aioclient_mock.post("https://ai.example/v1/chat/completions", text=_chat(""))
    client = gemini.OpenAICompatibleClient(hass, "https://ai.example", "key", "old-model")
    result = await client.recognize_label("data:image/jpeg;base64,AAAA")
    assert "old-model" in result["error"]
    assert "empty response" in result["error"]
