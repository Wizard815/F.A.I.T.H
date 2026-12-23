"""Setting up a new device through FAITH: its room, its name and voice, and only when FAITH confirms it."""

import pytest

from homeassistant.components.homeassistant.const import DATA_EXPOSED_ENTITIES
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry
from pytest_homeassistant_custom_component.test_util.aiohttp import AiohttpClientMocker

from .test_faith import URL, _setup

TICKET = f"{URL}/api/ha/devices/ticket"


@pytest.fixture
async def bulb(hass: HomeAssistant) -> dr.DeviceEntry:
    for c in ("homeassistant", "intent", "conversation"):
        assert await async_setup_component(hass, c, {})
    hass.data[DATA_EXPOSED_ENTITIES].async_set_expose_new_entities("conversation", False)
    ar.async_get(hass).async_create("Bedroom 4")
    ar.async_get(hass).async_create("Kitchen")
    entry = MockConfigEntry(domain="hue")
    entry.add_to_hass(hass)
    device = dr.async_get(hass).async_get_or_create(config_entry_id=entry.entry_id, identifiers={("hue", "1")}, name="Hue lamp", manufacturer="Signify")
    reg = er.async_get(hass)
    reg.async_get_or_create("light", "hue", "1", device_id=device.id, suggested_object_id="hue_lamp", original_name="Hue lamp")
    reg.async_get_or_create("switch", "hue", "2", device_id=device.id, suggested_object_id="hue_led", entity_category=EntityCategory.CONFIG)
    reg.async_get_or_create("sensor", "hue", "3", device_id=device.id, suggested_object_id="hue_signal", original_device_class="signal_strength")
    hass.states.async_set("light.hue_lamp", "off", {"friendly_name": "Hue lamp"})
    return device


def _exposed(hass: HomeAssistant, entity_id: str) -> bool | None:
    return er.async_get(hass).async_get(entity_id).options.get("conversation", {}).get("should_expose")


async def test_list_then_set_up(hass: HomeAssistant, aioclient_mock: AiohttpClientMocker, hass_client, bulb) -> None:
    await _setup(hass, aioclient_mock)
    client = await hass_client()
    ask = lambda body: client.post("/api/faith/devices", json=body)  # noqa: E731

    house = await (await ask({"action": "list"})).json()
    assert [r["name"] for r in house["rooms"]] == ["Bedroom 4", "Kitchen"]
    [d] = house["devices"]
    assert (d["name"], d["maker"], d["room"]) == ("Hue lamp", "Signify", None)
    assert d["entities"] == [{"id": "light.hue_lamp", "name": "Hue lamp", "kind": None, "voice": False}], "the lamp, not its settings or signal"
    assert not _exposed(hass, "light.hue_lamp"), "listing allows nothing"

    room = next(r["id"] for r in house["rooms"] if r["name"] == "Bedroom 4")
    aioclient_mock.post(TICKET, json={"device": bulb.id, "room": room, "name": "Bedside lamp", "voice": {"light.hue_lamp": True}})
    r = await ask({"action": "setup", "ticket": "t1", "device": "someone-elses-idea"})
    assert r.status == 200, await r.text()
    assert await r.json() == {"name": "Bedside lamp", "room": "Bedroom 4", "voice": True}
    sent = aioclient_mock.mock_calls[-1]
    assert sent[2] == {"ticket": "t1"} and sent[3]["Authorization"] == "Bearer fha_x"
    after = dr.async_get(hass).async_get(bulb.id)
    assert (after.area_id, after.name_by_user) == (room, "Bedside lamp")
    assert er.async_get(hass).async_get("light.hue_lamp").name == "Bedside lamp", "voice knows it by the new name"
    assert _exposed(hass, "light.hue_lamp") is True
    assert not _exposed(hass, "switch.hue_led"), "its settings stay out of voice"

    d = await (await client.post("/api/faith/assist", json={"action": "describe"})).json()
    assert "Bedroom 4" in d["prompt"], "voice sees it in its room straight away"
    turn_on = next(x["name"] for x in d["tools"] if x["name"].endswith("HassTurnOn"))  # HA 2026.12 may put its namespace in front
    t = await (await client.post("/api/faith/assist", json={"action": "targets", "tool": turn_on, "args": {"area": "Bedroom 4", "domain": ["light"]}})).json()
    assert t["targets"] == ["light.hue_lamp"]


async def test_no_ticket_no_change(hass: HomeAssistant, aioclient_mock: AiohttpClientMocker, hass_client, hass_client_no_auth, bulb) -> None:
    await _setup(hass, aioclient_mock)
    aioclient_mock.post(TICKET, status=403, json={"error": "FAITH didn't ask for that"})
    client = await hass_client()
    body = {"action": "setup", "ticket": "made-up", "device": bulb.id, "voice": {"light.hue_lamp": True}}
    assert (await client.post("/api/faith/devices", json=body)).status == 403
    assert (await (await hass_client_no_auth()).post("/api/faith/devices", json=body)).status == 401
    assert not _exposed(hass, "light.hue_lamp")


async def test_a_job_that_no_longer_fits_changes_nothing(hass: HomeAssistant, aioclient_mock: AiohttpClientMocker, hass_client, bulb) -> None:
    await _setup(hass, aioclient_mock)
    client = await hass_client()
    room = ar.async_get(hass).async_get_area_by_name("Kitchen").id
    aioclient_mock.post(TICKET, json={"device": bulb.id, "room": room, "voice": {"lock.front_door": True}})
    assert (await client.post("/api/faith/devices", json={"action": "setup", "ticket": "t"})).status == 400
    assert dr.async_get(hass).async_get(bulb.id).area_id is None
