import test, { after, before, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { parseConfig } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import type { Caller } from "../src/scope.js";
import { wantsSetup } from "../src/connectors/devices.js";
import { fakeHa, fakeModel } from "./fakes.js";

// "Add the new light to bedroom 4": a device voice can't see yet gets its room and is allowed for voice.
const now = () => Date.now() / 1000, DAY = 86400;
const dev = (id: string, name: string, entity: string, more: any = {}) => ({ id, name, maker: null, model: null, room: null, added: now() - 3600, entities: [{ id: entity, name, kind: null, voice: false }], ...more });
const house: any = { rooms: [], devices: [] };
let ha: Awaited<ReturnType<typeof fakeHa>>, model: Awaited<ReturnType<typeof fakeModel>>, A: App, tok = "";
let script: (req: any) => any = () => ({ content: "ok" });
const claim = async (ticket: string, token = tok) => {
  const r = await A.app.inject({ method: "POST", url: "/api/ha/devices/ticket", headers: { authorization: `Bearer ${token}` }, payload: { ticket } });
  return r.statusCode === 200 ? r.json() : undefined;
};
before(async () => {
  house.claim = (t: string) => claim(t);
  ha = await fakeHa({}, { house });
  model = await fakeModel((req) => script(req));
  const cfg = parseConfig({
    model: { base_url: model.url }, voice: { confirm_on_voice: true },
    people: [{ id: "wizard", name: "Wizard", role: "admin" }, { id: "sam", name: "Sam", role: "parent" }, { id: "robin", name: "Robin", role: "child" }],
    groups: [{ id: "family", name: "Family", guest: true }],
    connectors: [{ id: "homeassistant", type: "homeassistant", url: ha.url, token_env: "HA", assist_api: true, expose: { domains: ["light", "switch", "lock", "cover", "climate"] } }],
  }, {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { HA: "ha" } });
  tok = A.auth.addToken("ha", "ha-test");
});
after(async () => { await A.app.close(); ha.close(); model.close(); });
beforeEach(() => {
  house.rooms = [{ id: "b4", name: "Bedroom 4", aliases: ["Guest room"] }, { id: "b2", name: "Bedroom 2", aliases: [] }, { id: "gar", name: "Garage", aliases: [] }];
  house.devices = [dev("new", "Hue color lamp", "light.hue_color_lamp", { maker: "Signify" })];
});
const P = (i: number) => A.registry["cfg"]().people[i];
const own = (i = 0, channel: Caller["channel"] = "ha"): Caller => ({ scope: { kind: "person", person: P(i) }, channel, label: "own" });
const porch = (i?: number): Caller => ({ scope: { kind: "household" }, channel: "voice", label: "porch", ...(i === undefined ? {} : { speaker: P(i) }) });
const setup = async (c: Caller, args: any) => { const r = await A.agent.runTool(c, "home_setup_device", args); return { ...r, out: r.out as any }; };
const names = async (c: Caller) => (await A.registry.toolsFor(c)).tools.filter((t) => t.name.startsWith("home_")).map((t) => `${t.name}${t.write ? "!" : ""}`);

test("\"add the new light to bedroom 4\": its room, and voice may use it", async () => {
  script = (req) => req.messages.some((m: any) => m.role === "tool") ? { content: "It's in Bedroom 4 now." } : { tool_calls: [{ name: "home_setup_device", args: { device: "new light", room: "bedroom 4" } }] };
  const r = await A.agent.turn({ caller: own(), text: "add the new light to bedroom 4" });
  assert.deepEqual(r.toolsUsed, ["home_setup_device"]);
  assert.equal(r.pending.length, 0, "a light needs no Yes");
  assert.equal(house.devices[0].room, "b4");
  assert.equal(house.devices[0].entities[0].voice, true);
  assert.equal((A.db.prepare("SELECT tool, ok FROM audit ORDER BY id DESC LIMIT 1").get() as any).tool, "home_setup_device", "in the action log");
});

test("asked in so many words: the model is held to the set-up tool, and lists stay lists", async () => {
  for (const t of ["add the new light to bedroom 4", "Hey Faith, put my new Hue lamp in the guest room", "can you set up the new smart plug in the garage?", "move the new sensors to bedroom 2"]) assert.ok(wantsSetup(t), t);
  for (const t of ["add a new light bulb to the shopping list", "add milk to the list", "turn on the new light in bedroom 4", "put the new fan party on the calendar", "add a new chore for Robin", "is the new light in bedroom 4?"]) assert.ok(!wantsSetup(t), t);
  let n = 0;
  script = (req) => { n++; return n === 1 ? { content: "Done, it's added." } : req.messages.some((m: any) => m.role === "tool") ? { content: "It's in Bedroom 4 now." } : { tool_calls: [{ name: "home_setup_device", args: { device: "new light", room: "bedroom 4" } }] }; };
  await A.agent.turn({ caller: own(), text: "add the new light to bedroom 4" });
  assert.match(model.calls.at(-2).messages.at(-1).content, /nothing was set up yet/);
  assert.equal(house.devices[0].room, "b4");
});

test("rooms as people and speech-to-text say them", async () => {
  for (const [room, id] of [["Bedroom four", "b4"], ["bedroom for", "b4"], ["the guest room", "b4"], ["bedroom to", "b2"], ["Bed Room #2", "b2"], ["garage", "gar"]]) {
    house.devices[0].room = null; house.devices[0].entities[0].voice = false;
    assert.equal((await setup(own(), { device: "new light", room })).out.ok, true, room);
    assert.equal(house.devices[0].room, id, room);
  }
  house.devices[0].room = null; house.devices[0].entities[0].voice = false;
  for (const room of ["bedroom", "attic"]) assert.match((await setup(own(), { device: "new light", room })).out.error, /no one room called/);
  assert.equal(house.devices[0].room, null);
  assert.equal((await setup(own(), { device: "new light", room: "Attic", make_room: true })).out.room, "Attic");
});

test("which one: today's new light, or a question; never an old one by mistake", async () => {
  house.devices.push(dev("old", "Porch light", "light.porch", { added: now() - 300 * DAY }));
  assert.equal((await setup(own(), { device: "the new light", room: "bedroom 4" })).out.device, "Hue color lamp");
  assert.equal(house.devices[1].room, null);
  // The new one is done, so only an old one waits: it isn't "the new light".
  const old = await setup(own(), { device: "new light", room: "bedroom 2" });
  assert.match(old.out.error, /Porch light, and it isn't new/);
  assert.equal(house.devices[1].room, null);
  assert.equal((await setup(own(), { device: "porch light", room: "garage" })).out.ok, true, "by its name it's fine");
  house.devices.push(dev("a", "Lamp A", "light.a"), dev("b", "Lamp B", "light.b"));
  const two = await setup(own(), { device: "new light", room: "bedroom 2" });
  assert.match(two.out.error, /More than one/);
  assert.deepEqual(two.out.choices.map((x: any) => x.name).sort(), ["Lamp A", "Lamp B"]);
  assert.equal((await setup(own(), { device: "lamp b", room: "bedroom 2", name: "Reading lamp" })).out.device, "Reading lamp");
  assert.match((await setup(own(), { device: "new lock", room: "garage" })).out.error, /Nothing new .* fits/);
});

test("when it isn't clear which one, the person says, not the model", async () => {
  house.devices = [dev("a", "Lamp A", "light.a"), dev("b", "Lamp B", "light.b")];
  let n = 0;
  script = () => [{ tool_calls: [{ name: "home_setup_device", args: { device: "new light", room: "bedroom 4" } }] }, { tool_calls: [{ name: "home_setup_device", args: { device: "Lamp A", room: "bedroom 4" } }] }, { content: "Lamp A or Lamp B?" }][Math.min(n++, 2)];
  await A.agent.turn({ caller: own(), text: "add the new light to bedroom 4" });
  assert.deepEqual(house.devices.map((d: any) => d.room), [null, null]);
  assert.ok(!model.calls.at(-1).tools.some((t: any) => t.function.name === "home_new_devices"), "no list to pick from");
  n = 0; script = () => (n++ ? { content: "Lamp B is in Bedroom 4." } : { tool_calls: [{ name: "home_setup_device", args: { device: "Lamp B", room: "bedroom 4" } }] });
  await A.agent.turn({ caller: own(), text: "Lamp B" });
  assert.deepEqual(house.devices.map((d: any) => d.room), [null, "b4"]);
});

test("moving something voice already uses doesn't open up the rest of it", async () => {
  house.devices = [dev("p", "Desk plug", "switch.desk", { room: "b2", entities: [{ id: "switch.desk", name: "Desk plug", voice: true }, { id: "switch.usb", name: "Desk USB", voice: false }] })];
  await setup(own(), { device: "desk plug", room: "bedroom 4" });
  assert.equal(house.devices[0].room, "b4");
  assert.deepEqual(house.devices[0].entities.map((e: any) => e.voice), [true, false]);
  await setup(own(), { device: "desk plug", voice: false });
  assert.deepEqual(house.devices[0].entities.map((e: any) => e.voice), [false, false]);
});

test("locks, garage doors, heaters and a plug with a heater on it wait for a Yes from their own account", async () => {
  for (const [name, entity] of [["Side door", "lock.side"], ["Big door", "cover.big"], ["Hall thermostat", "climate.hall"], ["Space heater", "switch.plug_7"]]) {
    house.devices = [dev("x", name, entity)];
    const spoken = await setup(porch(0), { device: name, room: "garage" });
    assert.match(spoken.out.error, /needs a Yes on their own phone/, `${name}: by voice, even with confirm_on_voice`);
    const r = await setup(own(), { device: name, room: "garage" });
    assert.equal(r.pending.length, 1, name);
    assert.equal(r.pending[0].summary, `put ${name} in Garage and let voice use ${name}`);
    assert.equal(house.devices[0].room, null, "nothing yet");
    // Another one with the same name joins before the Yes: the Yes was for the first.
    house.devices.unshift(dev("y", name, `${entity}_2`));
    assert.equal((await A.agent.confirm(own(), r.pending[0].id, true)).ok, true);
    assert.deepEqual(house.devices.map((d: any) => [d.id, d.room]), [["y", null], ["x", "gar"]]);
  }
  house.devices = [dev("x", "Side door", "lock.side")];
  const quiet = await setup(porch(0), { device: "side door", room: "garage", voice: false });
  assert.equal(quiet.out.ok, true, "its room alone needs no Yes");
  assert.equal(house.devices[0].entities[0].voice, false);
});

test("only an admin: their account, or their voice; nobody else, and never a group chat, a guest screen or an app", async () => {
  const both = ["home_new_devices", "home_setup_device!"];
  assert.deepEqual(await names(own(0)), both);
  assert.deepEqual(await names(porch(0)), both);
  assert.deepEqual(await names(own(1)), [], "a parent");
  assert.deepEqual(await names(own(2)), [], "a child");
  assert.deepEqual(await names(own(0, "api")), []);
  assert.deepEqual(await names(own(0, "routine")), []);
  assert.deepEqual(await names({ scope: { kind: "household" }, channel: "mattermost", audience: "family", speaker: P(0), label: "chat" }), []);
  assert.deepEqual(await names({ scope: { kind: "household" }, channel: "voice", group: "family", guest: true, speaker: P(0), label: "family tablet" }), []);
  for (const c of [porch(), porch(1)]) {
    const r = await setup(c, { device: "new light", room: "bedroom 4" });
    assert.match(r.out.error, /Only an admin/);
    assert.equal(r.requests.length, 0, "not even as a request someone else could approve");
  }
  assert.equal(house.devices[0].room, null);
});

test("a ticket is FAITH's own, for Home Assistant only, once", async () => {
  let seen = "", twice: any = "unset", stolen: any = "unset";
  const other = A.auth.addToken("household", "not-ha");
  house.claim = async (t: string) => { seen = t; stolen = await claim(t, other); const job = await claim(t); twice = await claim(t); return job; };
  assert.equal((await setup(own(), { device: "new light", room: "bedroom 4" })).out.ok, true);
  house.claim = (t: string) => claim(t);
  assert.ok(seen);
  assert.equal(stolen, undefined, "another kind of token gets nothing");
  assert.equal(twice, undefined);
  assert.equal(await claim("made-up"), undefined);
});
