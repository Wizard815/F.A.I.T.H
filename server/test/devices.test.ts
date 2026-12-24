import test, { after, before, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { parseConfig } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import type { Caller } from "../src/scope.js";
import { asksMore, asksWaiting, inTheirWords, pickedOption, plainSetup, wantsSetup } from "../src/connectors/devices.js";
import { claimsChange } from "../src/harness/lean.js";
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
  assert.match(model.calls.at(-1).messages.at(-1).content, /nothing was set up yet/);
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

// The small way (lean): plain requests need no model, and FAITH's own words say what happened.
const leanly = async (fn: (B: App, calls: () => number) => Promise<void>, answer: (req: any) => any = () => ({ content: "Done." })) => {
  const cfg = parseConfig({ model: { base_url: model.url, model: "big" }, lean: { channels: ["ha", "voice"], model: "small" },
    people: [{ id: "wizard", name: "Wizard", role: "admin" }, { id: "sam", name: "Sam", role: "parent" }], groups: [{ id: "family", name: "Family", guest: true }],
    connectors: [{ id: "homeassistant", type: "homeassistant", url: ha.url, token_env: "HA", assist_api: true }] }, {});
  const B = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { HA: "ha" } }), key = B.auth.addToken("ha", "ha-lean");
  house.claim = async (ticket: string) => { const r = await B.app.inject({ method: "POST", url: "/api/ha/devices/ticket", headers: { authorization: `Bearer ${key}` }, payload: { ticket } }); return r.statusCode === 200 ? r.json() : undefined; };
  script = answer;
  const from = model.calls.length;
  try { await fn(B, () => model.calls.length - from); } finally { house.claim = (t: string) => claim(t); await B.app.close(); }
};
const room = (i = 0) => house.devices[i].room;

test("said plainly: no model, the right room and name, and what happened in FAITH's own words", () => leanly(async (B, calls) => {
  const say = async (text: string, c = own()) => (await B.agent.turn({ caller: c, text })).text;
  assert.equal(await say("add the new light to bedroom 4"), "Hue color lamp is in Bedroom 4 now, and voice can use it.");
  assert.equal(room(), "b4");
  house.devices = [dev("n", "Hue color lamp", "light.hue")];
  assert.equal(await say("put the new lamp in bedroom four and call it reading lamp"), "Reading lamp is in Bedroom 4 now, and voice can use it.");
  assert.deepEqual([room(), house.devices[0].name], ["b4", "Reading lamp"]);
  house.devices = [dev("p", "TP-Link HS110", "switch.plug")];
  assert.match(await say("I just plugged in a new smart plug, it goes in the garage"), /^TP-Link HS110 is in Garage now/);
  assert.equal(room(), "gar");
  assert.equal(await say("add the new light to bedroom 4"), "I don't see that one in Home Assistant yet. It has to join there first.");
  house.devices = [dev("l", "Side door", "lock.side")];
  const r = await B.agent.turn({ caller: own(), text: "add the new lock to the garage" });
  assert.equal(r.pending.length, 1);
  assert.match(r.text, /needs your Yes first.*Nothing has changed yet/);
  assert.match(await say("add the new lock to the garage", porch(0)), /needs a Yes on your own phone.*Nothing has changed/);
  assert.match(await say("add the new lock to the garage", porch(1)), /Only an admin/);
  assert.equal(room(), null);
  assert.equal(await say("what new devices aren't set up?"), "One device isn't set up: Side door (no room yet, voice can't use it).");
  assert.equal(calls(), 0, "no model");
}));

test("which one, which room: asked by name, and the answer does it", () => leanly(async (B, calls) => {
  house.devices = [dev("a", "Hue color lamp", "light.hue"), dev("b", "Ikea bulb", "light.ikea")];
  const say = async (text: string, conversationId?: string) => B.agent.turn({ caller: own(), text, conversationId });
  const q = await say("add the new light to bedroom 4");
  assert.equal(q.text, "Which one do you mean: Hue color lamp or Ikea bulb?");
  assert.equal((await say("the ikea one", q.conversationId)).text, "Ikea bulb is in Bedroom 4 now, and voice can use it.");
  assert.deepEqual(house.devices.map((d: any) => d.room), [null, "b4"]);
  const w = await say("set up the new light");
  assert.equal(w.text, "Which room does Hue color lamp go in?");
  await say("bedroom two", w.conversationId);
  assert.deepEqual(house.devices.map((d: any) => d.room), ["b2", "b4"]);
  assert.equal(calls(), 0, "no model");
}));

test("the model's own words never stand in for what happened", () => leanly(async (B) => {
  house.devices = [dev("a", "Hue color lamp", "light.hue"), dev("b", "Ikea bulb", "light.ikea")];
  const r = await B.agent.turn({ caller: own(), text: "could the new light we got yesterday be put to use over in bedroom 4" });
  assert.equal(r.text, "Which one do you mean: Hue color lamp or Ikea bulb?");
  assert.deepEqual(house.devices.map((d: any) => d.room), [null, null]);
}, () => ({ content: "Done. It's in bedroom 4.", tool_calls: [{ name: "home_setup_device", args: { device: "new light", room: "bedroom 4" } }] })));

test("Home Assistant does less than asked: she says so", () => leanly(async (B) => {
  const real = house.claim;
  house.claim = async (t: string) => { const job = await real(t); return job && { ...job, room: undefined, voice: {} }; };
  assert.equal((await B.agent.turn({ caller: own(), text: "add the new light to bedroom 4" })).text, "Home Assistant didn't do all of that for Hue color lamp: it's not in a room and voice can't use it.");
  house.claim = async () => undefined;
  assert.match((await B.agent.turn({ caller: own(), text: "add the new light to bedroom 4" })).text, /^I couldn't set that up\./);
}));

test("two lamps fit and the model names one itself: the person is asked", () => leanly(async (B) => {
  house.devices = [dev("a", "Hue color lamp", "light.hue"), dev("b", "Ikea bulb", "light.ikea")];
  const q = await B.agent.turn({ caller: own(), text: "could the new lamp be put to use over in bedroom 4" });
  assert.equal(q.text, "Which one do you mean: Hue color lamp or Ikea bulb?");
  assert.deepEqual(house.devices.map((d: any) => d.room), [null, null]);
  // Choosing in other words: the name was on offer, so the model may use it.
  await B.agent.turn({ caller: own(), text: "the first of those two would be great, thank you so much", conversationId: q.conversationId });
  assert.deepEqual(house.devices.map((d: any) => d.room), ["b4", null]);
}, () => ({ tool_calls: [{ name: "home_setup_device", args: { device: "Hue color lamp", room: "bedroom 4" } }] })));

test("a new name only when they gave one", () => leanly(async (B) => {
  house.devices = [dev("p", "TP-Link HS110", "switch.plug")];
  const r = await B.agent.turn({ caller: own(), text: "we got a tp-link plug today, could you sort it out for the garage" });
  assert.equal(r.text, "TP-Link HS110 is in Garage now, and voice can use it.");
  await B.agent.turn({ caller: own(), text: "sort out the tp-link plug for the garage, its name should be Garage Plug" });
  assert.equal(house.devices[0].name, "Garage Plug");
}, () => ({ tool_calls: [{ name: "home_setup_device", args: { device: "tp-link plug", room: "garage", name: "Garage Plug" } }] })));

test("by its own name: put in the room, whatever the spacing, with no model", () => leanly(async (B, calls) => {
  const tablets = () => { house.devices = [dev("k1", "KIOSK1", "sensor.k1", { entities: [{ id: "sensor.k1", name: "KIOSK1 battery", kind: null, voice: true }] }), dev("k2", "KIOSK2", "sensor.k2"), dev("tv", "Den TV", "media_player.den", { room: "b2", entities: [{ id: "media_player.den", name: "Den TV", kind: null, voice: true }] })]; };
  const say = async (text: string, c = own()) => (await B.agent.turn({ caller: c, text })).text;
  for (const t of ["Put KIOSK1 in the garage", "Move KIOSK1 to the garage", "can you add kiosk 1 to the garage please", "kiosk one goes in the garage"]) {
    tablets();
    assert.equal(await say(t), "KIOSK1 is in Garage now, and voice can use it.", t);
    assert.deepEqual(house.devices.map((d: any) => d.room), ["gar", null, "b2"], t);
  }
  assert.equal(await say("move the den TV to bedroom 4"), "Den TV is in Bedroom 4 now, and voice can use it.");
  tablets();
  assert.equal(await say("set up KIOSK1"), "Which room does KIOSK1 go in?");
  assert.match(await say("put KIOSK1 in the attic"), /^I don't know which room "the attic" is/);
  assert.equal(await say("put the new tablet in the garage"), "Which one do you mean: KIOSK1 or KIOSK2?");
  assert.match(await say("put KIOSK1 in the garage", porch(1)), /Only an admin/);
  assert.deepEqual(house.devices.map((d: any) => d.room), [null, null, "b2"]);
  assert.equal(calls(), 0, "no model");
}));

test("worded so a model reads it, and it only says so: held to the tool, then the truth", () => leanly(async (B) => {
  house.devices = [dev("k1", "KIOSK1", "sensor.k1")];
  const r = await B.agent.turn({ caller: own(), text: "could you get KIOSK1 going over in the garage for the kids" });
  assert.equal(house.devices[0].room, null);
  assert.match(r.text, /I didn't manage to do that, so nothing has changed/);
  assert.ok(model.calls.some((q) => /nothing was set up yet/.test(JSON.stringify(q.messages))), "told once to use the tool");
}, () => ({ content: "I will put KIOSK1 in the garage now." })));

test("what counts as said plainly", () => {
  assert.deepEqual(plainSetup("Hey Faith, can you set up the new smart plug in the garage please?"), { device: "the new smart plug", room: "the garage" });
  for (const t of ["add the new light to bedroom 4 and turn it on", "add a new light bulb to the shopping list", "set up a new alarm for 7", "put the new fan party on the calendar", "turn on the new light", "I bought a new lamp and it is ugly", "add the new light to bedroom 4 when I get home"]) assert.equal(plainSetup(t), undefined, t);
  assert.equal(inTheirWords("TP-Link HS110", "we got a tp-link plug today"), "tp link");
  assert.equal(inTheirWords("Signify thing", "set up what I bought"), "new device");
  assert.ok(wantsSetup("the hue bulb I just screwed in should live in bedroom 4, get it working please"));
  assert.ok(!wantsSetup("I just plugged in my phone, is the light on?"));
  assert.ok(asksMore("add the new light to bedroom 4 and turn it on"));
  assert.ok(!asksMore("put the new lamp in bedroom 4 and call it reading lamp"));
  assert.equal(pickedOption("yes", ["Porch light"]), "Porch light");
  for (const t of ["what's the weather?", "bedroom", "yes"]) assert.equal(pickedOption(t, ["Bedroom 4", "Bedroom 2"]), undefined, t);
  assert.ok(asksWaiting("what new devices do we have that aren't set up?"));
  assert.ok(!asksWaiting("what new devices should I buy?"));
  assert.equal(inTheirWords("KIOSK1", "put kiosk 1 in the garage"), "KIOSK1");
  assert.ok(claimsChange("I will put KIOSK1 in the kitchen now. I have two more new devices."));
  for (const t of ["Which list? I'll add it there.", "I'll turn it on once you say which one.", "I'll be here."]) assert.ok(!claimsChange(t), t);
  assert.ok(claimsChange("Done. I have added it."), "\"Done\" with nothing done goes to the bigger model");
});
