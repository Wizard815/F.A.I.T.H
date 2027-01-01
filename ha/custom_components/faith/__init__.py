"""FAITH for Home Assistant.

FAITH runs in its own container; this integration connects the two:
- the family's dashboard: FAITH cards (custom:faith-card, -chat-card, -who-card,
  -rewards-card) that ask FAITH as the HA user who is looking,
- Assist: FAITH is a conversation agent and knows which HA user is speaking,
- phones: Approve / Deny on a notification becomes that person's decision,
- actions: faith.send_message (family / parents chat, a person's chat and phone),
  faith.look (a camera described by FAITH's vision model, optionally sent on)
  and faith.award_points,
- sensors with family-wide numbers (never anyone's private things),
- a "FAITH Admin" sidebar page (HA admins only) for FAITH's own admin console.
"""

from __future__ import annotations

from collections.abc import AsyncIterator
from dataclasses import dataclass
from datetime import timedelta
import json
import logging
from pathlib import Path
from typing import Any

import aiohttp
import voluptuous as vol

from homeassistant.components import frontend, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import Event, HomeAssistant, ServiceCall, ServiceResponse, SupportsResponse, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed

from .const import CONF_PANEL_URL, CONF_TOKEN, CONF_URL, DOMAIN, PANEL_PATH, SCAN_SECONDS

_LOGGER = logging.getLogger(__name__)
PLATFORMS = [Platform.CONVERSATION, Platform.SENSOR]
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
VERSION = "0.7.0"
CARDS_URL = "/faith_static"

# What the cards may ask FAITH. Every call gets the logged-in HA user added here.
CARD_PATHS = {
    "/api/ha/view", "/api/ha/wall", "/api/ha/wall/note", "/api/ha/wall/zone", "/api/ha/wall/photos", "/api/ha/wall/photo", "/api/ha/chat", "/api/ha/chat/history", "/api/ha/speak", "/api/ha/prefs/cards", "/api/ha/approvals", "/api/ha/rewards",
    "/api/ha/rewards/claim", "/api/ha/rewards/redeem", "/api/ha/rewards/award",
    "/api/ha/hub/people", "/api/ha/hub/pair", "/api/ha/hub/signin", "/api/ha/hub/signout", "/api/ha/hub/activity", "/api/ha/hub/face", "/api/ha/hub/teach", "/api/ha/shopping/done",
    "/api/ha/activity", "/api/ha/whiteboard", "/api/ha/whiteboard/strokes", "/api/ha/whiteboard/undo", "/api/ha/whiteboard/clear", "/api/ha/whiteboard/restore",
}
CARD_PREFIXES = ("/api/ha/confirm/", "/api/ha/approvals/")


class FaithError(HomeAssistantError):
    """FAITH answered with an error."""


class FaithAuthError(FaithError):
    """FAITH refused the token."""


class FaithNoStream(FaithError):
    """This FAITH is older than the streaming route."""


class FaithClient:
    """Talks to FAITH's /api/ha endpoints."""

    def __init__(self, session: aiohttp.ClientSession, url: str, token: str) -> None:
        self._session = session
        self.url = url.rstrip("/")
        self._token = token

    async def request(self, method: str, path: str, body: dict[str, Any] | None = None, timeout: int = 20) -> dict[str, Any]:
        try:
            async with self._session.request(
                method, f"{self.url}{path}", json=body,
                headers={"Authorization": f"Bearer {self._token}"},
                timeout=aiohttp.ClientTimeout(total=timeout),
            ) as resp:
                data = await resp.json(content_type=None)
                if resp.status in (401, 403) and path == "/api/ha/summary":
                    raise FaithAuthError((data or {}).get("error", "unauthorized"))
                if resp.status >= 400:
                    raise FaithError((data or {}).get("error", f"HTTP {resp.status}"))
                return data or {}
        except (aiohttp.ClientError, TimeoutError) as err:
            _LOGGER.warning("Couldn't reach FAITH at %s: %s", self.url, err)
            raise FaithError("FAITH isn't answering. Check that its container is running and the address in the FAITH integration.") from err

    async def live(self, params: dict[str, str]) -> aiohttp.ClientWebSocketResponse:
        """A live conversation's socket (live.py)."""
        try:
            return await self._session.ws_connect(
                f"{self.url}/api/ha/live", params=params, headers={"Authorization": f"Bearer {self._token}"},
                heartbeat=20, max_msg_size=8 * 1024 * 1024,
            )
        except aiohttp.WSServerHandshakeError as err:
            raise FaithError("This FAITH can't talk live yet. Update FAITH." if err.status == 404 else f"FAITH refused the live conversation ({err.status}).") from err
        except (aiohttp.ClientError, TimeoutError) as err:
            _LOGGER.warning("Couldn't reach FAITH at %s: %s", self.url, err)
            raise FaithError("FAITH isn't answering. Check that its container is running and the address in the FAITH integration.") from err

    async def summary(self) -> dict[str, Any]:
        return await self.request("GET", "/api/ha/summary")

    async def converse(self, text: str, conversation_id: str | None, language: str, user_id: str | None, device_id: str | None, satellite_id: str | None) -> dict[str, Any]:
        return await self.request("POST", "/api/ha/conversation",
            {"text": text, "conversation_id": conversation_id, "language": language, "user_id": user_id, "device_id": device_id, "satellite_id": satellite_id}, timeout=180)

    async def converse_stream(self, text: str, conversation_id: str | None, language: str, user_id: str | None, device_id: str | None, satellite_id: str | None) -> AsyncIterator[dict[str, Any]]:
        """FAITH's answer as it's written: {"text": ...} pieces, then {"done": {...}}.
        An older FAITH without the streaming route gets FaithNoStream, and the caller asks the old way."""
        body = {"text": text, "conversation_id": conversation_id, "language": language, "user_id": user_id, "device_id": device_id, "satellite_id": satellite_id}
        try:
            async with self._session.post(
                f"{self.url}/api/ha/conversation/stream", json=body,
                headers={"Authorization": f"Bearer {self._token}"},
                timeout=aiohttp.ClientTimeout(total=180),
            ) as resp:
                if resp.status == 404:
                    raise FaithNoStream
                if resp.status >= 400:
                    data = await resp.json(content_type=None)
                    raise FaithError((data or {}).get("error", f"HTTP {resp.status}"))
                async for raw in resp.content:
                    line = raw.decode("utf-8", "replace").strip()
                    if not line:
                        continue
                    try:
                        msg = json.loads(line)
                    except ValueError:
                        continue
                    if "error" in msg:
                        raise FaithError(str(msg["error"]))
                    yield msg
        except (aiohttp.ClientError, TimeoutError) as err:
            _LOGGER.warning("Couldn't reach FAITH at %s: %s", self.url, err)
            raise FaithError("FAITH isn't answering. Check that its container is running and the address in the FAITH integration.") from err


@dataclass
class FaithData:
    client: FaithClient
    coordinator: DataUpdateCoordinator[dict[str, Any]]


type FaithConfigEntry = ConfigEntry[FaithData]


def _client(hass: HomeAssistant) -> FaithClient:
    for entry in hass.config_entries.async_loaded_entries(DOMAIN):
        return entry.runtime_data.client
    raise FaithError("FAITH isn't set up.")


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    """Things that exist once, whatever the number of entries."""
    await hass.http.async_register_static_paths([StaticPathConfig(CARDS_URL, str(Path(__file__).parent / "www"), False)])
    # The file time is in the URL, so a tablet never keeps an old copy of the cards after an update.
    cards_stamp = int((Path(__file__).parent / "www" / "faith-cards.js").stat().st_mtime)
    frontend.add_extra_js_url(hass, f"{CARDS_URL}/faith-cards.js?v={VERSION}-{cards_stamp}")
    websocket_api.async_register_command(hass, ws_call)
    from .live import ws_live  # noqa: PLC0415 - imports this package
    websocket_api.async_register_command(hass, ws_live)
    # FAITH's door to HA's Assist API (areas, aliases, intents, exposure): see assist.py.
    from .assist import FaithAssistView  # noqa: PLC0415
    hass.http.register_view(FaithAssistView())
    # Setting up a new device by asking FAITH: see devices.py.
    from .devices import FaithDevicesView  # noqa: PLC0415
    hass.http.register_view(FaithDevicesView())

    async def send_message(call: ServiceCall) -> ServiceResponse:
        return await _client(hass).request("POST", "/api/ha/send", {"to": call.data["to"], "message": call.data["message"], "user_id": call.context.user_id})

    async def look(call: ServiceCall) -> ServiceResponse:
        body = {"camera": call.data["camera"], "question": call.data.get("question", ""), "to": call.data.get("to", ""), "user_id": call.context.user_id}
        return await _client(hass).request("POST", "/api/ha/look", body, timeout=120)  # the vision model takes a while

    async def award_points(call: ServiceCall) -> ServiceResponse:
        body = {"user_id": call.context.user_id, "args": {"person": call.data["person"], "points": call.data["points"], "reason": call.data["reason"]}}
        return await _client(hass).request("POST", "/api/ha/rewards/award", body)

    hass.services.async_register(DOMAIN, "send_message", send_message,
        schema=vol.Schema({vol.Required("to"): cv.string, vol.Required("message"): cv.string}), supports_response=SupportsResponse.OPTIONAL)
    hass.services.async_register(DOMAIN, "look", look,
        schema=vol.Schema({vol.Required("camera"): cv.entity_id, vol.Optional("question"): cv.string, vol.Optional("to"): cv.string}), supports_response=SupportsResponse.OPTIONAL)
    hass.services.async_register(DOMAIN, "award_points", award_points,
        schema=vol.Schema({vol.Required("person"): cv.string, vol.Required("points"): vol.Coerce(float), vol.Required("reason"): cv.string}), supports_response=SupportsResponse.OPTIONAL)

    @callback
    def notification_action(event: Event) -> None:
        """Approve / Deny tapped on a FAITH push: decide as the HA user who tapped."""
        action = str(event.data.get("action", ""))
        for prefix, approve in (("FAITH_APPROVE_", True), ("FAITH_DENY_", False)):
            if action.startswith(prefix):
                request_id = action[len(prefix):]
                hass.async_create_task(_decide(hass, request_id, approve, event.context.user_id))

    hass.bus.async_listen("mobile_app_notification_action", notification_action)
    return True


async def _decide(hass: HomeAssistant, request_id: str, approve: bool, user_id: str | None) -> None:
    try:
        await _client(hass).request("POST", f"/api/ha/approvals/{request_id}", {"approve": approve, "user_id": user_id})
    except FaithError as err:
        _LOGGER.warning("FAITH couldn't take that decision: %s", err)


def _browser_ip() -> str | None:
    """The address HA saw for this browser (HA applies its own trusted_proxies), or None."""
    try:
        from homeassistant.helpers.http import current_request

        req = current_request.get()
        return str(req.remote) if req is not None and req.remote else None
    except Exception:  # noqa: BLE001 - older HA: the fence falls back to HA's own address
        return None


@websocket_api.websocket_command({vol.Required("type"): "faith/call", vol.Required("path"): str, vol.Optional("body", default={}): dict})
@websocket_api.async_response
async def ws_call(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    """The cards' only way to FAITH: a fixed list of paths, as the logged-in user."""
    path = msg["path"]
    if path not in CARD_PATHS and not any(path.startswith(p) and path[len(p):].replace("-", "").replace("_", "").isalnum() for p in CARD_PREFIXES):
        connection.send_error(msg["id"], "not_allowed", f"Cards can't call {path}")
        return
    body = {**msg["body"], "user_id": connection.user.id}  # never trust a user id from the browser
    body.pop("client_ip", None)
    ip = _browser_ip()
    if ip:
        body["client_ip"] = ip  # the wall's network fence (wall.nets) checks where the tablet is
    try:
        result = await _client(hass).request("POST", path, body, timeout=180 if path in ("/api/ha/chat", "/api/ha/speak") else 30)
    except FaithError as err:
        connection.send_error(msg["id"], "faith_error", str(err))
        return
    connection.send_result(msg["id"], result)


async def async_setup_entry(hass: HomeAssistant, entry: FaithConfigEntry) -> bool:
    client = FaithClient(async_get_clientsession(hass), entry.data[CONF_URL], entry.data[CONF_TOKEN])

    async def _update() -> dict[str, Any]:
        try:
            return await client.summary()
        except FaithError as err:
            raise UpdateFailed(str(err)) from err

    coordinator = DataUpdateCoordinator(hass, _LOGGER, config_entry=entry, name=DOMAIN, update_method=_update, update_interval=timedelta(seconds=SCAN_SECONDS))
    await coordinator.async_config_entry_first_refresh()
    entry.runtime_data = FaithData(client, coordinator)
    # FAITH's admin console (/admin on FAITH's own page): a sidebar entry for HA admins only.
    panel_url = entry.data.get(CONF_PANEL_URL) or entry.data[CONF_URL].rstrip("/") + "/admin"
    frontend.async_register_built_in_panel(hass, "iframe", sidebar_title="FAITH Admin", sidebar_icon="mdi:home-heart", frontend_url_path=PANEL_PATH, config={"url": panel_url}, require_admin=True, update=True)
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    from .lists import async_register as register_lists  # imports this module

    try:
        entry.async_on_unload(register_lists(hass, client))
    except Exception:  # noqa: BLE001 - HA's own code, which changes: the rest of FAITH mustn't go down with it
        _LOGGER.exception("Grocery list sentences stay with Home Assistant")
    return True


async def async_unload_entry(hass: HomeAssistant, entry: FaithConfigEntry) -> bool:
    frontend.async_remove_panel(hass, PANEL_PATH, warn_if_unknown=False)
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
