"""A live conversation from a dashboard card, relayed to FAITH (docs/live-talk.md).

The card sends the microphone over HA's own websocket (binary messages, as Assist does),
so a screen needs no FAITH login and no second address. HA adds its token and the
logged-in user; FAITH decides what that user may see.
"""
from __future__ import annotations

import asyncio
import json
import logging
from typing import Any

import aiohttp
import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

_LOGGER = logging.getLogger(__name__)

# The first byte of each binary message says what follows.
SOUND = 0
CONTROL = 1


@websocket_api.websocket_command({vol.Required("type"): "faith/live", vol.Optional("conversation_id"): str})
@websocket_api.async_response
async def ws_live(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """Open a live conversation. Events carry what FAITH says; binary messages carry what the room says."""
    from . import FaithError, _client  # noqa: PLC0415 - this package

    params = {"user_id": connection.user.id}  # never trust a user id from the browser
    if msg.get("conversation_id"):
        params["conversation_id"] = msg["conversation_id"]
    try:
        client = _client(hass)
        upstream = await client.live(params)
    except FaithError as err:
        connection.send_error(msg["id"], "faith_error", str(err))
        return

    outgoing: asyncio.Queue[bytes] = asyncio.Queue(maxsize=400)  # about 25 s of sound

    @callback
    def from_card(_hass: HomeAssistant, _connection: websocket_api.ActiveConnection, data: bytes) -> None:
        if data and not outgoing.full():
            outgoing.put_nowait(data)

    handler_id, unregister = connection.async_register_binary_handler(from_card)

    async def send_up() -> None:
        while True:
            data = await outgoing.get()
            if data[0] == SOUND:
                await upstream.send_bytes(data[1:])
            elif data[0] == CONTROL:
                await upstream.send_str(data[1:].decode("utf-8", "replace"))

    async def send_down() -> None:
        async for message in upstream:
            if message.type != aiohttp.WSMsgType.TEXT:
                continue
            try:
                event = json.loads(message.data)
            except ValueError:
                continue
            connection.send_message(websocket_api.event_message(msg["id"], event))

    async def relay() -> None:
        up = asyncio.ensure_future(send_up())
        try:
            await send_down()
        except (aiohttp.ClientError, ConnectionError) as err:
            _LOGGER.warning("The live conversation with FAITH dropped: %s", err)
        finally:
            up.cancel()
            unregister()
            await upstream.close()
            connection.send_message(websocket_api.event_message(msg["id"], {"type": "closed"}))

    connection.send_result(msg["id"])
    task = hass.async_create_background_task(relay(), "faith live conversation")

    @callback
    def stop() -> None:
        task.cancel()

    connection.subscriptions[msg["id"]] = stop
    connection.send_message(websocket_api.event_message(msg["id"], {"type": "ready", "handler_id": handler_id}))
