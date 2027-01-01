"""The live conversation relay: the card's sound goes to FAITH as the logged-in user."""

import asyncio
import json
from types import SimpleNamespace

import aiohttp
from homeassistant.core import HomeAssistant
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from custom_components.faith import FaithClient, FaithError

from .test_faith import _setup


class FakeFaith:
    """FAITH's end of the socket."""

    def __init__(self) -> None:
        self.got: list = []
        self.out: asyncio.Queue = asyncio.Queue()
        self.closed = asyncio.Event()

    async def send_bytes(self, data: bytes) -> None:
        self.got.append(data)

    async def send_str(self, data: str) -> None:
        self.got.append(data)

    async def close(self) -> None:
        self.closed.set()

    def __aiter__(self):
        return self

    async def __anext__(self):
        item = await self.out.get()
        if item is None:
            raise StopAsyncIteration
        return SimpleNamespace(type=aiohttp.WSMsgType.TEXT, data=json.dumps(item))


async def test_live_relays_sound_and_words(hass: HomeAssistant, aioclient_mock: AiohttpClientMocker, hass_ws_client, monkeypatch) -> None:
    await _setup(hass, aioclient_mock)
    faith, asked = FakeFaith(), []

    async def live(_self, params):
        asked.append(params)
        return faith

    monkeypatch.setattr(FaithClient, "live", live)
    ws = await hass_ws_client(hass)
    await ws.send_json({"id": 7, "type": "faith/live"})
    assert (await ws.receive_json())["success"]
    ready = (await ws.receive_json())["event"]
    assert ready["type"] == "ready"
    assert asked[0]["user_id"]  # HA's own idea of who is logged in

    handler = bytes([ready["handler_id"]])
    await ws.send_bytes(handler + b"\x00" + b"\x01\x02\x03\x04")
    await ws.send_bytes(handler + b"\x01" + b'{"type":"stop"}')
    for _ in range(100):
        if len(faith.got) == 2:
            break
        await asyncio.sleep(0.01)
    assert faith.got == [b"\x01\x02\x03\x04", '{"type":"stop"}']

    faith.out.put_nowait({"type": "duck"})
    assert (await ws.receive_json())["event"] == {"type": "duck"}

    # Leaving the page closes FAITH's end too.
    await ws.send_json({"id": 8, "type": "unsubscribe_events", "subscription": 7})
    await asyncio.wait_for(faith.closed.wait(), 2)


async def test_live_says_why_it_cannot_start(hass: HomeAssistant, aioclient_mock: AiohttpClientMocker, hass_ws_client, monkeypatch) -> None:
    await _setup(hass, aioclient_mock)

    async def live(_self, _params):
        raise FaithError("This FAITH can't talk live yet. Update FAITH.")

    monkeypatch.setattr(FaithClient, "live", live)
    ws = await hass_ws_client(hass)
    await ws.send_json({"id": 1, "type": "faith/live"})
    r = await ws.receive_json()
    assert not r["success"] and "Update FAITH" in r["error"]["message"]
