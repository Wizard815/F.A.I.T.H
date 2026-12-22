"""FAITH as an Assist conversation agent."""

from __future__ import annotations

from collections.abc import AsyncIterator
from typing import Any, Literal

from homeassistant.components import conversation
from homeassistant.core import HomeAssistant
from homeassistant.helpers import intent
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from . import FaithConfigEntry, FaithError, FaithNoStream


async def async_setup_entry(hass: HomeAssistant, entry: FaithConfigEntry, async_add_entities: AddConfigEntryEntitiesCallback) -> None:
    async_add_entities([FaithAgent(entry)])


class FaithAgent(conversation.ConversationEntity, conversation.AbstractConversationAgent):
    """Sends what was said to FAITH, with the HA user so FAITH knows who's asking.

    The answer streams into HA's chat log, so a voice pipeline starts speaking after
    the first sentence instead of waiting for FAITH's last word."""

    _attr_has_entity_name = True
    _attr_name = None
    _attr_supports_streaming = True

    def __init__(self, entry: FaithConfigEntry) -> None:
        self.entry = entry
        self._attr_unique_id = f"{entry.entry_id}_agent"
        self._attr_device_info = {"identifiers": {("faith", entry.entry_id)}, "name": "FAITH", "manufacturer": "FAITH"}

    @property
    def supported_languages(self) -> list[str] | Literal["*"]:
        return "*"

    async def _async_handle_message(self, user_input: conversation.ConversationInput, chat_log: conversation.ChatLog) -> conversation.ConversationResult:
        client = self.entry.runtime_data.client
        args = (user_input.text, chat_log.conversation_id, user_input.language, user_input.context.user_id, user_input.device_id, getattr(user_input, "satellite_id", None))
        said: list[str] = []

        async def pieces() -> AsyncIterator[dict[str, Any]]:
            yield {"role": "assistant"}
            try:
                async for msg in client.converse_stream(*args):
                    if msg.get("text"):
                        said.append(msg["text"])
                        yield {"content": msg["text"]}
            except FaithNoStream:
                # An older FAITH: the whole answer at once.
                result = await client.converse(*args)
                text = str(result.get("speech") or "")
                said.append(text)
                yield {"content": text}

        try:
            async for _ in chat_log.async_add_delta_content_stream(self.entity_id, pieces()):
                pass
        except FaithError as err:
            if not said:
                response = intent.IntentResponse(language=user_input.language)
                response.async_set_error(intent.IntentResponseErrorCode.UNKNOWN, f"FAITH isn't answering right now. {err}")
                return conversation.ConversationResult(response=response, conversation_id=chat_log.conversation_id)
            # Part of the answer was already said: finish it with what went wrong.
            chat_log.async_add_assistant_content_without_tools(conversation.AssistantContent(agent_id=self.entity_id, content="".join(said) + f" Sorry, FAITH stopped there. {err}"))
        if not "".join(said).strip():
            chat_log.async_add_assistant_content_without_tools(conversation.AssistantContent(agent_id=self.entity_id, content="I don't have an answer for that."))
        return conversation.async_get_result_from_chat_log(user_input, chat_log)
