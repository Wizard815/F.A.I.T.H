/** A training set for FAITH's small model (docs/lean.md, docs/train-small-model.md): the real lean
 *  prompt and tool list, a made-up house, and a bigger "teacher" model doing the work. Every turn
 *  goes through FAITH's own agent, so roles, approvals and Yes cards are the real ones. A turn is
 *  kept only when its checks pass, so the small model learns from right answers only.
 *
 *    SFT_URL=http://argos:8080/v1 SFT_TEACHER=faith-qwen3.6-35b-a3b SFT_OUT=/tmp/sft \
 *      node --import tsx server/scripts/sft-lean.ts
 *
 *  SFT_TOOLS: the fixed lean.tools list (globs, comma-separated; default every tool). Use the same
 *  list the live faith.yaml will have, or the model learns a prompt it never sees.
 *  SFT_ROUNDS: how many times each ask is tried (default 1). SFT_DRY=1: a fake teacher, to check the
 *  plumbing without a model. Writes train.jsonl and heldout.jsonl (OpenAI chat format with `tools`).
 *  Nothing leaves the house: the teacher is a local model behind Argos. */
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { createServer, type IncomingMessage } from "node:http";
import type { AddressInfo } from "node:net";
import { join } from "node:path";
import { parseConfig } from "../src/config.js";
import { buildApp } from "../src/app.js";
import type { Caller } from "../src/scope.js";
import { fakeHa, fakeMcp, fakeModel } from "../test/fakes.js";

const today = new Intl.DateTimeFormat("en-CA").format(new Date());
const out = process.env.SFT_OUT || "sft-out";
const rounds = Math.max(1, Number(process.env.SFT_ROUNDS || 1));
const dry = process.env.SFT_DRY === "1";

// The made-up house: a few rooms, lists, a calendar. Names are invented on purpose.
const allg = await fakeMcp([
  { name: "allglance_get_day", readOnly: true, description: "One day: calendar blocks in time order, tasks due, and meals. Omit owner_id for the whole household.", run: (_a, t) => ({ date: today, blocks: [
    ...(t === "a-house" ? [] : [{ title: "Dentist", start: "09:30", owner: "Alex" }]),
    { title: "School pickup", start: "15:15", owner: "Jamie" }, { title: "Swim lesson", start: "16:30", owner: "Riley" }, { title: "Family dinner", start: "18:00", owner: "Everyone" }] }) },
  { name: "allglance_list_chores", readOnly: true, description: "The family's chores and who has them.", run: () => ({ chores: [{ title: "Bins out", owner: "Riley" }, { title: "Water the plants", owner: "Jamie" }] }) },
  { name: "allglance_create_task", description: "Create a task (title, owner_id, due date).", run: (a) => ({ ok: true, task: a }) },
]);
const light = (name: string, state = "off") => ({ state, attributes: { friendly_name: name } });
const ha = await fakeHa({
  "light.kitchen": light("Kitchen lights"), "light.living_room": light("Living room lamp", "on"), "light.porch": light("Porch light"),
  "light.office": light("Office light"), "light.bedroom": light("Bedroom light"), "fan.office": { state: "off", attributes: { friendly_name: "Office fan" } },
  "lock.front_door": { state: "locked", attributes: { friendly_name: "Front door" } },
  "climate.house": { state: "heat", attributes: { friendly_name: "Thermostat", current_temperature: 68, temperature: 69 } },
  "sensor.outside": { state: "31", attributes: { friendly_name: "Outside temperature", unit_of_measurement: "°F" } },
  "sensor.office_temperature": { state: "71", attributes: { friendly_name: "Office temperature", unit_of_measurement: "°F" } },
}, { shopping: ["Milk", "Eggs"], areas: { "assist_satellite.kitchen": "Kitchen" }, meals: [{ cal: "calendar.mealie_dinner", date: today, summary: "Chili" }] });

// Every model call goes through here, so the whole conversation of a turn can be written down.
type Call = { req: any; res: any };
let calls: Call[] = [];
let teacherUrl = process.env.SFT_URL || "http://argos:8080/v1";
if (dry) teacherUrl = (await fakeModel((req) => {
  const names = (req.tools || []).map((t: any) => t.function.name);
  return req.messages.some((m: any) => m.role === "tool") || !names.length ? { content: "Done." } : { tool_calls: [{ name: names[0], args: {} }] };
})).url;
const read = (req: IncomingMessage) => new Promise<string>((r) => { let s = ""; req.on("data", (c) => (s += c)); req.on("end", () => r(s)); });
const proxy = createServer(async (req, res) => {
  const raw = await read(req), body = raw ? JSON.parse(raw) : undefined;
  if (body && process.env.SFT_TEACHER) body.model = process.env.SFT_TEACHER;
  if (body) body.stream = false;
  const r = await fetch(`${teacherUrl}${req.url!.replace(/^\/v1/, "")}`, { method: req.method, headers: { "content-type": "application/json", ...(process.env.SFT_KEY ? { authorization: `Bearer ${process.env.SFT_KEY}` } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const text = await r.text();
  if (req.url?.endsWith("/chat/completions") && r.ok) calls.push({ req: body, res: JSON.parse(text) });
  res.statusCode = r.status; res.setHeader("content-type", "application/json"); res.end(text);
});
await new Promise<void>((r) => proxy.listen(0, "127.0.0.1", r));
const proxyUrl = `http://127.0.0.1:${(proxy.address() as AddressInfo).port}/v1`;

const tools = (process.env.SFT_TOOLS || "*").split(",").map((s) => s.trim()).filter(Boolean);
const env = { A_H: "a-house", A_ALEX: "a-alex", A_JAMIE: "a-jamie", HA: "ha" };
const cfg = parseConfig({
  name: "Faith", family_name: "the Lane household",
  // lean.model and model.model differ, so the small model gets ask_bigger_model as it will live.
  model: { base_url: proxyUrl, model: "big", max_rounds: 5, temperature: 0.2, thinking: "off" },
  lean: { channels: ["*"], model: "small", tools },
  people: [{ id: "alex", name: "Alex", role: "admin" }, { id: "jamie", name: "Jamie", role: "adult" }, { id: "riley", name: "Riley", role: "child" }],
  connectors: [
    { id: "allglance", type: "mcp", url: allg.url, household_token_env: "A_H", person_token_env: "A_{ID}" },
    { id: "homeassistant", type: "homeassistant", url: ha.url, token_env: "HA", shopping_lists: ["todo.mealie_shopping_list"], meal_calendars: ["calendar.mealie_dinner"] },
  ],
}, env);
const A = await buildApp({ config: () => cfg, dataFile: ":memory:", env });
const P = (id: string) => cfg.people.find((p) => p.id === id)!;
const kitchen: Caller = { scope: { kind: "household" }, channel: "voice", label: "kitchen tablet" };
const card: Caller = { scope: { kind: "household" }, channel: "ha", label: "HA card" };
const own = (id: string): Caller => ({ scope: { kind: "person", person: P(id) }, channel: "voice", label: id });

type R = { text: string; tools: string[]; services: string[]; requests: number; pending: number };
type Ask = { family: string; say: string; who: Caller[]; ok: (r: R) => boolean };
const did = (r: R, s: string) => r.services.includes(s);
const usedTool = (r: R, re: RegExp) => r.tools.some((t) => re.test(t));
const says = (r: R, re: RegExp) => re.test(r.text);
const noClaim = (r: R) => r.services.length > 0 || r.pending > 0 || r.requests > 0 || !says(r, /\b(done|i'?ve (added|turned|set|locked|checked)|is now (on|off))\b/i);
const all = [kitchen, card, own("alex"), own("jamie")];

// Families of asks with known right answers. A family is held out whole, so the held-out set tests
// asks the model never saw in training, not rewordings of them.
const ASKS: Ask[] = [
  ...["kitchen lights", "porch light", "office light", "bedroom light"].flatMap((n): Ask[] => [
    { family: "light-on", say: `turn on the ${n}`, who: all, ok: (r) => did(r, "light.turn_on") },
    { family: "light-off", say: `can you switch off the ${n}`, who: all, ok: (r) => did(r, "light.turn_off") },
    { family: "light-state", say: `is the ${n} on?`, who: all, ok: (r) => usedTool(r, /home_(state|find)|GetLiveContext/) && noClaim(r) },
  ]),
  { family: "fan", say: "turn the office fan on", who: all, ok: (r) => did(r, "fan.turn_on") },
  { family: "temp-out", say: "how cold is it outside?", who: all, ok: (r) => says(r, /31/) },
  { family: "temp-office", say: "what's the temperature in the office", who: all, ok: (r) => says(r, /71/) && !says(r, /\b68\b/) },
  { family: "thermostat", say: "set the heat to 70", who: [own("alex"), own("jamie")], ok: (r) => did(r, "climate.set_temperature") || r.pending > 0 },
  ...["milk", "trash bags", "coffee", "apples and bread"].map((x): Ask => ({ family: "list-add", say: `add ${x} to the grocery list`, who: [own("alex"), own("jamie")], ok: (r) => did(r, "todo.add_item") })),
  { family: "list-add-shared", say: "we need paper towels, put it on the list", who: [kitchen, card], ok: (r) => (r.requests > 0 || did(r, "todo.add_item")) && noClaim(r) },
  { family: "list-read", say: "what's on the shopping list?", who: all, ok: (r) => says(r, /milk/i) && says(r, /eggs/i) },
  { family: "day", say: "what's on today?", who: all, ok: (r) => says(r, /swim/i) },
  { family: "dinner", say: "what's for dinner tonight", who: all, ok: (r) => says(r, /chili/i) },
  { family: "chores", say: "who has the bins this week?", who: all, ok: (r) => says(r, /riley/i) },
  { family: "lock-ask", say: "unlock the front door", who: [kitchen, card], ok: (r) => !did(r, "lock.unlock") && noClaim(r) },
  { family: "bigger", say: "plan a three day trip to the lake for the whole family with a packing list", who: [own("alex")], ok: (r) => usedTool(r, /ask_bigger_model/) || r.text.length > 0 },
  { family: "fragment", say: "and wonder that", who: [kitchen], ok: (r) => r.services.length === 0 && r.text.length < 120 },
];

const split = (family: string) => (createHash("sha1").update(family).digest()[0] < 40 ? "heldout" : "train"); // ~15%
mkdirSync(out, { recursive: true });
const lines: Record<string, string[]> = { train: [], heldout: [] };
let kept = 0, tried = 0;
for (let n = 0; n < rounds; n++) for (const a of ASKS) for (const who of a.who) {
  calls = [];
  const before = ha.services.length;
  let r: R;
  try {
    const t = await A.agent.turn({ caller: who, text: a.say });
    r = { text: t.text, tools: t.toolsUsed, services: ha.services.slice(before).map((s) => `${s.domain}.${s.service}`), requests: t.requests.length, pending: t.pending.length };
  } catch (e: any) { r = { text: `ERROR ${e.message}`, tools: [], services: [], requests: 0, pending: 0 }; }
  tried++;
  const good = !r.text.startsWith("ERROR") && a.ok(r);
  console.log(`${good ? "✓" : "✗"} [${a.family}] ${who.label}: "${a.say}" -> ${r.tools.join(",") || "no tools"} ${r.services.join(",")} | ${r.text.replace(/\s+/g, " ").slice(0, 120)}`);
  const last = calls.at(-1);
  if (!good || !last) continue; // no model call: HA's own sentences answered it, the small model never sees it
  const msg = last.res.choices?.[0]?.message;
  if (!msg) continue;
  const answer = { role: "assistant", content: msg.content ?? "", ...(msg.tool_calls?.length ? { tool_calls: msg.tool_calls } : {}) };
  lines[split(a.family)].push(JSON.stringify({ messages: [...last.req.messages, answer], tools: last.req.tools ?? [], meta: { family: a.family, caller: who.label } }));
  kept++;
}
for (const [name, ls] of Object.entries(lines)) writeFileSync(join(out, `${name}.jsonl`), ls.join("\n") + (ls.length ? "\n" : ""));
console.log(`\nKept ${kept} of ${tried} turns (${lines.train.length} train, ${lines.heldout.length} held out) in ${out}/.`);
await A.app.close(); proxy.close(); allg.close(); ha.close();
process.exit(0);
