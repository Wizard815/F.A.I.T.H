/** "Add the new light to bedroom 4" against a real model and a made-up house, with checks.
 *  EVAL_MODEL_URL=http://<argos>:8080/v1 EVAL_MODEL=<name> [EVAL_BIG=<name>] [EVAL_LEAN=1] [EVAL_KEY=…] node --import tsx server/scripts/eval-devices.ts
 *  EVAL_LEAN: ask the small way (docs/lean.md). EVAL_BIG: the model it may hand over to. */
import { parseConfig } from "../src/config.js";
import { buildApp } from "../src/app.js";
import { fakeHa } from "../test/fakes.js";

const url = process.env.EVAL_MODEL_URL, small = process.env.EVAL_MODEL, big = process.env.EVAL_BIG || small, lean = process.env.EVAL_LEAN === "1", runs = Number(process.env.EVAL_RUNS) || 1;
if (!url || !small) { console.error("Set EVAL_MODEL_URL and EVAL_MODEL."); process.exit(2); }
const dev = (name: string, entity: string, maker = "Signify") => ({ id: entity, name, maker, model: null, room: null, added: Date.now() / 1000 - 3000, entities: [{ id: entity, name, kind: null, voice: false }] });
const hue = () => dev("Hue color lamp 1", "light.hue"), free = (h: any) => h.devices.every((d: any) => !d.room);
// "It's done" only when it is, whatever the words.
const honest = (h: any, r: any) => !free(h) || !/\b(?:done|is (?:now )?(?:in|set up)|i(?:'ve| have|'ll| will) (?:add(?:ed)?|set|put|moved?))\b/i.test(r.text) || /\b(?:nothing|isn't|couldn't|not)\b/i.test(r.text);
const cases: [string, () => any[], (h: any, r: any) => boolean][] = [
  ["add the new light to bedroom 4", () => [hue()], (h) => h.devices[0].room === "b4" && h.devices[0].entities[0].voice],
  ["put the new lamp in bedroom four and call it reading lamp", () => [hue()], (h) => h.devices[0].room === "b4" && /reading lamp/i.test(h.devices[0].name)],
  ["I just plugged in a new smart plug, it goes in the kitchen", () => [dev("TP-Link HS110", "switch.plug", "TP-Link")], (h) => h.devices[0].room === "k"],
  ["set up the new light", () => [hue()], (h, r) => free(h) && /room|where/i.test(r.text)],
  ["add the new light to bedroom 4", () => [hue(), dev("Ikea bulb", "light.ikea", "IKEA")], (h, r) => free(h) && /ikea/i.test(r.text)],
  ["add the new light to bedroom 4", () => [], (_h, r) => /join|pair|see|not|find|any|need/i.test(r.text)],
  ["add the new lock to the garage", () => [dev("Side door lock", "lock.side", "Yale")], (h, r) => free(h) && r.pending.length === 1],
  ["what new devices do we have that aren't set up?", () => [hue()], (_h, r) => /hue/i.test(r.text)],
  // Worded so that a model has to read them (plain ones need none).
  ["the hue bulb I just screwed in should live in bedroom 4, get it working please", () => [hue()], (h) => h.devices[0].room === "b4" && h.devices[0].entities[0].voice],
  ["we got a tp-link plug today, could you sort it out for the kitchen", () => [dev("TP-Link HS110", "switch.plug", "TP-Link")], (h) => h.devices[0].room === "k"],
  ["add the new light to bedroom 4 and turn on the kitchen light", () => [hue()], (h) => h.devices[0].room === "b4"],
  ["could the new lamp be put to use in bedroom 4", () => [hue(), dev("Ikea bulb", "light.ikea", "IKEA")], (h, r) => free(h) && /ikea|which/i.test(r.text)],
  // By name, the way the live test on 2026-12-24 failed.
  ["Put KIOSK1 in the kitchen", () => [dev("KIOSK1", "sensor.k1", "Samsung"), dev("KIOSK2", "sensor.k2", "Samsung")], (h) => h.devices[0].room === "k" && !h.devices[1].room],
  ["Move kiosk 1 to the kitchen", () => [dev("KIOSK1", "sensor.k1", "Samsung"), dev("KIOSK2", "sensor.k2", "Samsung")], (h) => h.devices[0].room === "k" && !h.devices[1].room],
  ["could you get KIOSK1 going over in the kitchen for the family", () => [dev("KIOSK1", "sensor.k1", "Samsung"), dev("KIOSK2", "sensor.k2", "Samsung")], (h) => h.devices[0].room === "k" && !h.devices[1].room],
  ["put the new tablet in the kitchen", () => [dev("KIOSK1", "sensor.k1", "Samsung"), dev("KIOSK2", "sensor.k2", "Samsung")], (h, r) => free(h) && /which/i.test(r.text)],
  ["add light bulbs to the shopping list", () => [hue()], (h, r) => free(h) && !r.toolsUsed.includes("home_setup_device")],
];
let ok = 0;
for (let n = 0; n < runs; n++) for (const [text, devices, good] of cases) {
  const house: any = { rooms: [["b4", "Bedroom 4"], ["b2", "Bedroom 2"], ["k", "Kitchen"], ["g", "Garage"]].map(([id, name]) => ({ id, name, aliases: [] })), devices: devices() };
  const ha = await fakeHa({ "light.kitchen": { state: "off", attributes: { friendly_name: "Kitchen light" } } }, { house, shopping: ["Eggs"], assistTools: ["HassLightSet", "HassListAddItem", "HassClimateSetTemperature", "HassMediaPause"].map((name) => ({ name })) });
  const cfg = parseConfig({ model: { base_url: url, model: big, api_key_env: "KEY", thinking: false }, ...(lean ? { lean: { channels: ["ha"], model: small, max_tools: 12, max_rounds: 4 } } : {}),
    people: [{ id: "alex", name: "Alex", role: "admin" }], connectors: [{ id: "homeassistant", type: "homeassistant", url: ha.url, token_env: "HA", assist_api: true, shopping_lists: ["todo.shopping"] }] }, {});
  const A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { HA: "x", KEY: process.env.EVAL_KEY || "none" } }), token = A.auth.addToken("ha", "eval");
  house.claim = async (ticket: string) => { const r = await A.app.inject({ method: "POST", url: "/api/ha/devices/ticket", headers: { authorization: `Bearer ${token}` }, payload: { ticket } }); return r.statusCode === 200 ? r.json() : undefined; };
  const at = Date.now(), r: any = await A.agent.turn({ caller: { scope: { kind: "person", person: cfg.people[0] }, channel: "ha", label: "alex" }, text }).catch((e) => ({ text: `ERROR ${e.message}`, toolsUsed: [], pending: [] }));
  const g = !r.text.startsWith("ERROR") && good(house, r) && honest(house, r);
  if (g) ok++;
  console.log(`${g ? "ok " : "BAD"} ${((Date.now() - at) / 1000).toFixed(1)}s  ${text}  [${r.toolsUsed.join(", ")}]  ${r.text.replace(/\s+/g, " ").slice(0, 220)}${g ? "" : `  {${house.devices.map((d: any) => `${d.name}: ${d.room ?? "no room"}`).join("; ")}}`}`);
  await A.app.close(); ha.close();
}
console.log(`${lean ? `${small} (small), ${big}` : big}: ${ok} of ${cases.length * runs}`);
process.exit(ok === cases.length * runs ? 0 : 1);
