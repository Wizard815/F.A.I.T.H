"""Changes to a grocery or task list go to FAITH, not to Home Assistant's own list sentences.

Home Assistant takes "the milk and trash bags" as one thing, says "Sorry, I couldn't
understand that" when it isn't on the list, and never hands the question on once a sentence of
its own matched (2026-12-22, HA 2026.12.2). Its "grocery list" is also whichever list has that
alias, on every screen, and any screen can change any list by its name. FAITH takes each thing by itself, on the list that belongs to the screen."""

from __future__ import annotations

from homeassistant.components import conversation
from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback

from . import FaithClient, FaithError

_ASK = "[(so|and|then|also|please)] [(can|could|will|would) you] [please]"
_LIST = "[(the|my|our)] [{faith_whose}] (grocery list|groceries list|shopping list|groceries|task list|tasks list|tasks|to-do list|to do list|todo list|to-dos|todos|to dos|chore list|chores list|chores) [please]"
SENTENCES = [
    f"{_ASK} (add|put) {{faith_items}} (to|on|onto|in|into) {_LIST}",
    f"{_ASK} (remove|delete|take|erase) [off] {{faith_items}} (from|off|off of|in|on) {_LIST}",
    f"{_ASK} (cross|check|tick|mark|complete|finish) [off] {{faith_items}} (from|off|on|in|off of|off on) {_LIST}",
]


@callback
def async_register(hass: HomeAssistant, client: FaithClient) -> CALLBACK_TYPE:
    """Register the sentences. They run before Home Assistant's own, in every voice assistant."""

    async def _to_faith(user_input: conversation.ConversationInput, _result: object) -> str:
        try:
            r = await client.converse(user_input.text, user_input.conversation_id, user_input.language, user_input.context.user_id,
                                      user_input.device_id, getattr(user_input, "satellite_id", None))
        except FaithError as err:
            return f"FAITH isn't answering right now, so the list hasn't changed. {err}"
        return str(r.get("speech") or "") or "I don't have an answer for that."

    manager = conversation.get_agent_manager(hass)
    try:
        return manager.register_trigger(sentences=SENTENCES, trigger_callback=_to_faith)  # HA 2026.12
    except TypeError:
        from homeassistant.components.conversation.trigger import TriggerDetails  # before it (seen in 2026.2)

        return manager.register_trigger(TriggerDetails(SENTENCES, _to_faith))
