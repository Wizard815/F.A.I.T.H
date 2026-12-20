import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { parseConfig, ConfigError } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { policyOf, type Caller } from "../src/scope.js";
import { fakeHa, fakeMcp } from "./fakes.js";

// Guest groups (groups[].guest): the Family tablet, used by relatives FAITH doesn't know. Its screen
// gets only the sources roles.guest.connectors names, only with the group's own token, and no changes.
let ha: Awaited<ReturnType<typeof fakeHa>>, wiki: Awaited<ReturnType<typeof fakeMcp>>, glance: Awaited<ReturnType<typeof fakeMcp>>, A: App;
const seen: string[] = [];
const env: Record<string, string> = { HA: "ha", W_H: "w-house", W_G_FAMILY: "w-family", W_G_HOUSEHOLD: "w-kitchen", G_H: "g-house" };
const WHO: Record<string, string> = {
  "w-house": "You are acting for: FAITH (shared, id faith).",
  "w-family": "You are acting for: Family (group, id family).",
  "w-kitchen": "You are acting for: Kitchen (shared, id kitchen-household).",
  "w-madi": "You are acting for: Madi (member, id madi).",
};
const raw = (extra: any = {}) => ({
  model: { base_url: "http://127.0.0.1:9/v1" },
  people: [{ id: "wizard", name: "Wizard", role: "admin" }, { id: "madi", name: "Madi", role: "adult" }],
  groups: [{ id: "household", name: "Household", members: ["wizard", "madi"] }, { id: "family", name: "Family", guest: true }],
  hub: { devices: [{ id: "kiosk1", name: "Kiosk 1", group: "household" }, { id: "kiosk2", name: "Kiosk 2", group: "family" }] },
  roles: { guest: { connectors: ["wiki", "glance", "homeassistant"] } },
  dashboard: { entities: ["light.kitchen"] },
  apps: [{ id: "unraid", name: "Unraid", url: "https://raid.example.test" }, { id: "plex", name: "Plex", url: "https://plex.example.test", roles: ["guest", "household"] }],
  ...extra,
});

before(async () => {
  ha = await fakeHa({ "light.kitchen": { state: "on" } });
  wiki = await fakeMcp([
    { name: "whoami", readOnly: true, run: (_a, t) => WHO[t] ?? "who?" },
    { name: "notes_search", readOnly: true, run: (_a, t) => { seen.push(t); return { results: [] }; } },
    { name: "notes_write", run: (_a, t) => { seen.push(t); return "ok"; } },
  ]);
  // A source with only a household token: a guest screen must get nothing from it.
  glance = await fakeMcp([{ name: "day", readOnly: true, run: () => ({}) }]);
  const cfg = parseConfig(raw({ connectors: [
    { id: "homeassistant", type: "homeassistant", url: ha.url, token_env: "HA", fast_path: false },
    { id: "wiki", type: "mcp", url: wiki.url, household_token_env: "W_H", group_token_env: "W_G_{ID}" },
    { id: "glance", type: "mcp", url: glance.url, household_token_env: "G_H" },
  ] }), {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env });
});
after(async () => { await A.app.close(); ha.close(); wiki.close(); glance.close(); });

const device = (id: string) => A.auth.resolve({ deviceToken: A.auth.pair(A.auth.pairCode(id)).token })!;

test("config: a guest group has no members, a normal group needs some", () => {
  assert.throws(() => parseConfig(raw({ groups: [{ id: "family", members: [] }] }), {}), (e: any) => e instanceof ConfigError && /needs guest: true/.test(e.message));
  assert.throws(() => parseConfig(raw({ groups: [{ id: "family", guest: true, members: ["madi"] }] }), {}), /a guest group has no members/);
  const c = parseConfig(raw(), {});
  assert.deepEqual(c.hub.devices[1].people, [], "nobody signs in on a guest screen");
  assert.deepEqual(c.roles.guest.connectors, ["wiki", "glance", "homeassistant"]);
  assert.deepEqual(parseConfig(raw({ roles: undefined }), {}).roles.guest.connectors, [], "by default a guest screen has no sources at all");
});

test("a guest screen's caller uses the guest policy; a normal group screen stays household", () => {
  const g = device("kiosk2"), h = device("kiosk1");
  assert.equal(g.guest, true); assert.equal(g.group, "family"); assert.equal(policyOf(g), "guest");
  assert.equal(h.guest, undefined); assert.equal(policyOf(h), "household");
});

test("guest screen: only listed MCP sources with the group's own token, read only, never Home Assistant", async () => {
  const set = await A.registry.toolsFor(device("kiosk2"));
  const names = set.tools.map((t) => t.name);
  assert.ok(names.includes("wiki_notes_search"), names.join(","));
  assert.ok(!names.includes("wiki_notes_write"), "no changes on a guest screen");
  assert.ok(!names.some((n) => n.startsWith("glance_")), "a source with no token for the group offers nothing (no household fallback)");
  assert.ok(!names.some((n) => /^Hass|^home_/.test(n)), "never Home Assistant, even when roles.guest lists it");
  assert.ok(!names.some((n) => n.startsWith("faith_") || n.startsWith("board_") || n.startsWith("project")), "never FAITH's own household tools");
  seen.length = 0;
  await set.tools.find((t) => t.name === "wiki_notes_search")!.run({ q: "x" });
  assert.deepEqual(seen, ["w-family"], "the group's own wiki token, never the household's");
});

test("guest screen: a source without group_token_env is never used, and writes stay off whatever roles say", async () => {
  const cfg = parseConfig(raw({ roles: { guest: { connectors: ["wiki"], writes: "allow", deny_tools: [] } }, connectors: [
    { id: "wiki", type: "mcp", url: wiki.url, household_token_env: "W_H", group_token_env: "W_G_{ID}" },
  ] }), {});
  const B = await buildApp({ config: () => cfg, dataFile: ":memory:", env });
  try {
    const c: Caller = { scope: { kind: "household" }, channel: "hub", group: "family", guest: true, label: "t" };
    const names = (await B.registry.toolsFor(c)).tools.map((t) => t.name);
    assert.ok(names.includes("wiki_notes_search") && !names.includes("wiki_notes_write"), names.join(","));
  } finally { await B.app.close(); }
});

test("guest screen's home view: no house cards, and only apps that name guest", async () => {
  const get = async (id: string, url: string) => (await A.app.inject({ url, cookies: { faith_device: A.auth.pair(A.auth.pairCode(id)).token } })).json();
  const house = await get("kiosk1", "/api/dashboard"), fam = await get("kiosk2", "/api/dashboard");
  assert.ok(house.cards.some((k: any) => k.id === "home"), "the household screen shows the house (the test can see a difference)");
  assert.ok(!fam.cards.some((k: any) => ["home", "shopping", "meals", "approvals"].includes(k.id)), JSON.stringify(fam.cards));
  assert.deepEqual((await get("kiosk2", "/api/apps")).map((a: any) => a.id), ["plex"]);
  assert.deepEqual((await get("kiosk1", "/api/apps")).map((a: any) => a.id), ["unraid", "plex"]);
});

test("guest screen's prompt: its own rules, and no family roster", async () => {
  const { systemPrompt } = await import("../src/harness/prompt.js");
  const cfg = parseConfig(raw(), {});
  const g = systemPrompt(cfg, { scope: { kind: "household" }, channel: "hub", group: "family", guest: true, label: "t" }, "");
  assert.match(g, /relatives and visitors/);
  assert.match(g, /talking with a relative on the family's shared screen/, "the guest policy's prompt is used");
  assert.doesNotMatch(g, /Madi \(id madi/, "a guest screen isn't told the roster");
  assert.match(systemPrompt(cfg, { scope: { kind: "household" }, channel: "hub", label: "t" }, ""), /Madi \(id madi/);
});

test("guest screen: the wiki's family group login fits; a shared agent's or a person's token is refused", async () => {
  const c: Caller = { scope: { kind: "household" }, channel: "hub", group: "family", guest: true, label: "t" };
  const tools = async (tok: string) => {
    const cfg = parseConfig(raw({ roles: { guest: { connectors: ["wiki"] } }, connectors: [{ id: "wiki", type: "mcp", url: wiki.url, household_token_env: "W_H", group_token_env: "W_G_{ID}" }] }), {});
    const B = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { ...env, W_G_FAMILY: tok } });
    try { return (await B.registry.toolsFor(c)).tools.map((t) => t.name); } finally { await B.app.close(); }
  };
  assert.ok((await tools("w-family")).includes("wiki_notes_search"));
  assert.ok(!(await tools("w-house")).includes("wiki_notes_search"), "a shared agent reads household/: not on a guest screen");
  assert.ok(!(await tools("w-madi")).includes("wiki_notes_search"), "a person's own token: never");
  assert.ok(!(await tools("w-kitchen")).includes("wiki_notes_search"));
});
