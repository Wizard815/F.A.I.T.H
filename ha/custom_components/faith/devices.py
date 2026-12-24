"""Setting up a new device by asking FAITH: "add the new light to bedroom 4".

A new device has no room and isn't shared with voice, so Assist (and FAITH through it) can't
see it. This view lists the house's devices for FAITH, and puts one in a room, names it and
allows it for voice.

POST /api/faith/devices
  {"action": "list"}             -> {"rooms": [...], "devices": [...]}
  {"action": "setup", "ticket"}  -> {"room", "name", "voice": can voice use it now}

HA normally lets only its admins change these. FAITH's own HA user isn't one, and any HA user
could call this view, so a change is never taken from the request itself. FAITH makes a
one-time ticket, and this integration asks FAITH (at the address and with the token from its
own setup) what that ticket is for. No ticket FAITH made, no change.
"""

from __future__ import annotations

from http import HTTPStatus
from typing import Any

from aiohttp import web

from homeassistant.components.homeassistant.exposed_entities import async_expose_entity
from homeassistant.components.http import KEY_HASS, HomeAssistantView
from homeassistant.core import HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er

from .assist import ASSISTANT, WHERE

# What a person means by "the light" or "the plug": the things a device is for.
MAIN_DOMAINS = {
    "alarm_control_panel", "climate", "cover", "fan", "humidifier", "lawn_mower", "light", "lock",
    "media_player", "siren", "switch", "vacuum", "valve", "water_heater",
}
# Sensors worth asking about. The rest of a device's sensors (signal, voltage, uptime) stay out of voice.
MAIN_SENSORS = {"temperature", "humidity", "carbon_dioxide", "carbon_monoxide", "pm25", "illuminance"}
MAIN_BINARY = {"door", "garage_door", "gas", "lock", "moisture", "motion", "occupancy", "opening", "presence", "smoke", "window"}


def _entity_name(hass: HomeAssistant, entry: er.RegistryEntry) -> str:
    state = hass.states.get(entry.entity_id)
    return str((state and state.attributes.get("friendly_name")) or entry.name or entry.original_name or entry.entity_id)


def _main(entry: er.RegistryEntry) -> bool:
    """Is this one of the things the device is for (not a setting, a diagnostic or a hidden helper)?"""
    if entry.disabled_by or entry.hidden_by or entry.entity_category or WHERE.search(entry.entity_id):
        return False
    kind = entry.device_class or entry.original_device_class
    return (
        entry.domain in MAIN_DOMAINS
        or (entry.domain == "sensor" and kind in MAIN_SENSORS)
        or (entry.domain == "binary_sensor" and kind in MAIN_BINARY)
    )


def _exposed(entry: er.RegistryEntry) -> bool:
    # Read only: HA's async_should_expose() saves a decision for every entity it's asked about.
    return entry.options.get(ASSISTANT, {}).get("should_expose") is True


def _main_entities(hass: HomeAssistant, device_id: str) -> list[er.RegistryEntry]:
    return [e for e in er.async_entries_for_device(er.async_get(hass), device_id) if _main(e)]


@callback
def list_devices(hass: HomeAssistant) -> dict[str, Any]:
    """Every device with something to use, and the rooms."""
    devices = []
    for d in dr.async_get(hass).devices.values():
        if d.disabled_by or d.entry_type is dr.DeviceEntryType.SERVICE:
            continue
        entities = _main_entities(hass, d.id)
        if not entities:
            continue
        devices.append({
            "id": d.id, "name": d.name_by_user or d.name or "Unnamed device", "maker": d.manufacturer, "model": d.model,
            "room": d.area_id, "added": d.created_at.timestamp(),
            "entities": [{
                "id": e.entity_id, "name": _entity_name(hass, e), "kind": e.device_class or e.original_device_class,
                "voice": _exposed(e),
            } for e in entities],
        })
    rooms = [{"id": a.id, "name": a.name, "aliases": sorted(str(x) for x in a.aliases)} for a in ar.async_get(hass).async_list_areas()]
    return {"rooms": rooms, "devices": devices}


@callback
def setup_device(hass: HomeAssistant, job: dict[str, Any]) -> dict[str, Any]:
    """Do one job FAITH confirmed. Everything is checked before anything changes."""
    devices, areas, entities = dr.async_get(hass), ar.async_get(hass), er.async_get(hass)
    device = devices.async_get(str(job.get("device") or ""))
    if device is None:
        raise HomeAssistantError("That device isn't in Home Assistant any more.")
    main = {e.entity_id: e for e in _main_entities(hass, device.id)}
    voice = {str(e): bool(on) for e, on in (job.get("voice") or {}).items()}
    if any(e not in main for e in voice):
        raise HomeAssistantError("That device has changed since FAITH looked. Ask again.")
    area = None
    if job.get("room"):
        area = areas.async_get_area(str(job["room"]))
        if area is None:
            raise HomeAssistantError("That room isn't in Home Assistant any more.")
    elif job.get("new_room"):
        area = areas.async_get_or_create(str(job["new_room"])[:60])

    changes: dict[str, Any] = {}
    if area:
        changes["area_id"] = area.id
    if job.get("name"):
        changes["name_by_user"] = str(job["name"])[:60]
    old = device.name_by_user or device.name or ""
    if changes:
        devices.async_update_device(device.id, **changes)
    for entity_id, entry in main.items():
        # Older integrations put the device's name in each entity's own name: voice would keep the old one.
        said = entry.name or entry.original_name or ""
        if job.get("name") and old and not entry.has_entity_name and said.startswith(old):
            entities.async_update_entity(entity_id, name=changes["name_by_user"] + said[len(old):])
        if area and entry.area_id and entry.area_id != area.id:
            entities.async_update_entity(entity_id, area_id=None)  # its own room would win over the device's
    for entity_id, on in voice.items():
        async_expose_entity(hass, ASSISTANT, entity_id, on)

    device = devices.async_get(device.id)
    room = areas.async_get_area(device.area_id) if device.area_id else None
    return {
        "name": device.name_by_user or device.name, "room": room.name if room else None,
        "voice": any(_exposed(e) for e in _main_entities(hass, device.id)),
    }


class FaithDevicesView(HomeAssistantView):
    """FAITH's door to the device list, and to setting one up."""

    url = "/api/faith/devices"
    name = "api:faith:devices"
    requires_auth = True

    async def post(self, request: web.Request) -> web.Response:
        from . import FaithError, _client  # noqa: PLC0415 - this module is imported by the package

        hass = request.app[KEY_HASS]
        try:
            body = await request.json()
        except ValueError:
            body = None
        if not isinstance(body, dict):
            return self.json({"error": "Send JSON."}, HTTPStatus.BAD_REQUEST)
        try:
            if body.get("action") == "list":
                return self.json(list_devices(hass))
            if body.get("action") == "setup":
                try:
                    job = await _client(hass).request("POST", "/api/ha/devices/ticket", {"ticket": str(body.get("ticket") or "")})
                except FaithError as err:
                    return self.json({"error": f"FAITH didn't confirm this: {err}"}, HTTPStatus.FORBIDDEN)
                return self.json(setup_device(hass, job))
            return self.json({"error": f"Unknown action {body.get('action')}."}, HTTPStatus.BAD_REQUEST)
        except HomeAssistantError as err:
            return self.json({"error": str(err)}, HTTPStatus.BAD_REQUEST)
