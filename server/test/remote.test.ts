import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { parseConfig } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { Remotes } from "../src/connectors/remote.js";
import { dial, parseRemoteConfig, Remote, RemoteConfigError } from "../src/remote.js";
import { fakeMcp, fakeModel } from "./fakes.js";

// A second PC with a printer's MCP server, a faith-remote on it that dials in,
// and the main FAITH that shows its tools as the connector "pc2".
const LINK = "link-token-for-pc2-0123456789", HOUSE = "pc2-household-token-0123", WIZ = "pc2-wizard-token-01234567";
let printer: Awaited<ReturnType<typeof fakeMcp>>, model: Awaited<ReturnType<typeof fakeModel>>, A: App, home: string;
const printed: string[] = [];
const stop = new AbortController();

before(async () => {
  printer = await fakeMcp([
    { name: "print_status", readOnly: true, run: () => ({ ink: "62%", queue: printed.length }) },
    { name: "print_page", run: (a) => { printed.push(a.text); return { ok: true }; } },
    { name: "wipe_queue", destructive: true, run: () => { printed.length = 0; return { ok: true }; } },
    { name: "read_disk", readOnly: true, run: () => ({ files: ["taxes.pdf"] }) },   // on the PC, never offered
  ]);
  model = await fakeModel(() => ({ content: "ok" }));
  const cfg = parseConfig({
    model: { base_url: model.url },
    people: [{ id: "wizard", name: "Wizard", role: "admin" }, { id: "robin", name: "Robin", role: "child" }],
    connectors: [{ id: "pc2", type: "remote", household_token_env: "PC2_HOUSEHOLD", person_token_env: "PC2_{ID}", description: "the printer on the office PC" }],
  }, {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { FAITH_REMOTE_LINK_PC2: LINK, PC2_HOUSEHOLD: HOUSE, PC2_WIZARD: WIZ, PC2_ROBIN: "short" } });
  await A.app.listen({ port: 0, host: "127.0.0.1" });
  home = `http://127.0.0.1:${(A.app.server.address() as AddressInfo).port}`;
});
after(async () => { stop.abort(); await A.app.close(); printer.close(); model.close(); });

const P = (i: number) => A.registry["cfg"]().people[i];
const wiz = () => ({ scope: { kind: "person" as const, person: P(0) }, channel: "personal" as const, label: "wizard" });
const robin = () => ({ scope: { kind: "person" as const, person: P(1) }, channel: "personal" as const, label: "robin" });
const house = { scope: { kind: "household" as const }, channel: "hub" as const, label: "kitchen" };

function remote(env: Record<string, string> = {}) {
  const cfg = parseRemoteConfig({
    home, link_token_env: "LINK",
    servers: [{ id: "printer", url: printer.url, token_env: "PRINTER_TOKEN", tools: ["print_*", "wipe_queue"] }],
    views: [{ name: "household", token_env: "HOUSE", tools: ["printer_print_status"] }, { name: "wizard", token_env: "WIZ", tools: ["printer_*"] }],
  });
  return new Remote(cfg, { LINK, HOUSE, WIZ, PRINTER_TOKEN: "printer-own-token", ...env });
}

test("before the remote dials in, its tools aren't there and the health check says why", async () => {
  const set = await A.registry.toolsFor(wiz());
  assert.ok(!set.tools.some((t) => t.connector === "pc2"));
  assert.match(set.problems.join("\n"), /pc2.*isn't connected/);
  assert.equal((await A.app.inject({ url: "/api/remote/poll" })).statusCode, 401);
  assert.equal((await A.app.inject({ url: "/api/remote/poll", headers: { authorization: `Bearer ${HOUSE}` } })).statusCode, 401, "a view token isn't a link token");
});

test("once it dials in, each view gets what its own token allows there", async () => {
  dial(remote(), { signal: stop.signal, log: () => {}, retryMs: 100 });
  for (let i = 0; i < 100 && !A.registry.remotes.online("pc2"); i++) await new Promise((r) => setTimeout(r, 20));
  assert.ok(A.registry.remotes.online("pc2"));

  const names = async (c: any) => (await A.registry.toolsFor(c)).tools.filter((t) => t.connector === "pc2").map((t) => t.name).sort();
  assert.deepEqual(await names(wiz()), ["pc2_printer_print_page", "pc2_printer_print_status", "pc2_printer_wipe_queue"]);
  assert.deepEqual(await names(house), ["pc2_printer_print_status"]);
  assert.deepEqual(await names(robin()), [], "a token the remote doesn't know offers nothing");
  assert.ok(!(await names(wiz())).some((n) => n.includes("read_disk")), "only what the PC's own list offers");

  const st = (await A.registry.toolsFor(wiz())).tools.find((t) => t.name === "pc2_printer_print_status")!;
  assert.deepEqual(JSON.parse(String(await st.run({}))), { ink: "62%", queue: 0 });
  const calls = printer.seen.filter((s) => s.method === "tools/call");
  assert.ok(calls.length && calls.every((s) => s.token === "printer-own-token"), "the view's token stays with the remote");
});

test("calls go through Agent.wrap: a destructive one waits for Wizard's own Yes", async () => {
  const p = await A.agent.runTool(wiz(), "pc2_printer_print_page", { text: "shopping list" });
  assert.deepEqual(printed, ["shopping list"]);
  assert.equal(p.pending.length, 0);
  const w = await A.agent.runTool(wiz(), "pc2_printer_wipe_queue", {});
  assert.equal(w.pending.length, 1, "destructive: a Yes first");
  assert.deepEqual(printed, ["shopping list"], "nothing wiped yet");
  await assert.rejects(A.agent.runTool(house, "pc2_printer_print_page", { text: "x" }), /can't do that/);
});

test("the remote refuses what a view's token doesn't allow, even if asked directly", async () => {
  await assert.rejects(A.registry.remotes.ask("pc2", { op: "call", token: HOUSE, name: "printer_print_page", args: { text: "sneaky" } }), /isn't offered to household/);
  await assert.rejects(A.registry.remotes.ask("pc2", { op: "call", token: WIZ, name: "printer_read_disk" }), /isn't offered/);
  await assert.rejects(A.registry.remotes.ask("pc2", { op: "tools", token: "made-up-token-0123456789" }), /doesn't know that view's token/);
  assert.ok(!printed.includes("sneaky"));
  const r = await remote({ WIZ: "short" }).handle({ id: "1", op: "tools", token: "short" });
  assert.equal(r.ok, false, "a token under 16 characters never counts");
});

test("the admin list shows the remote; an answer nobody waits for is refused", async () => {
  const s = A.registry.remotes.status();
  assert.deepEqual(s.map((x) => [x.id, x.online, x.version]), [["pc2", true, "0.1.0"]]);
  const r = await A.app.inject({ method: "POST", url: "/api/remote/result/nope", headers: { authorization: `Bearer ${LINK}` }, payload: { ok: true } });
  assert.equal(r.statusCode, 404);
});

test("a remote goes offline after a quiet spell", () => {
  const hub = new Remotes(() => parseConfig({ model: { base_url: "http://x" }, connectors: [{ id: "pc3", type: "remote" }] }, {}), { FAITH_REMOTE_LINK_PC3: "x".repeat(20) });
  assert.equal(hub.linkOf("x".repeat(20)), "pc3");
  assert.equal(hub.linkOf("y".repeat(20)), undefined);
  const ctl = new AbortController();
  hub.poll("pc3", "1", ctl.signal); ctl.abort();
  assert.ok(hub.online("pc3"));
  const t0 = Date.now(); hub.now = () => t0 + Remotes.OFFLINE_MS + 1;
  assert.ok(!hub.online("pc3"));
});

test("remote.yaml: nothing is offered unless listed", () => {
  const base = { home: "http://faith:8090", servers: [{ id: "printer", url: "http://127.0.0.1:9", tools: ["*"] }], views: [{ name: "wizard", token_env: "W", tools: ["*"] }] };
  assert.doesNotThrow(() => parseRemoteConfig(base));
  assert.throws(() => parseRemoteConfig({ ...base, views: [] }), RemoteConfigError);
  assert.throws(() => parseRemoteConfig({ ...base, servers: [{ id: "printer", url: "http://127.0.0.1:9" }] }), /Nothing is offered by default/);
  assert.throws(() => parseRemoteConfig({ ...base, home: "faith" }), /home/);
  assert.throws(() => parseConfig({ model: { base_url: "http://x" }, connectors: [{ id: "pc2", type: "remote", url: "http://pc2" }] }, {}), /has no url/);
});
