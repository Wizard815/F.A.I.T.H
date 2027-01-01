import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { parseConfig } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { fakeMcp, fakeModel } from "./fakes.js";

// What FAITH writes in the wiki by herself: quiet chats, and one house line a day.
let wiki: Awaited<ReturnType<typeof fakeMcp>>, model: Awaited<ReturnType<typeof fakeModel>>;
let A: App, down = false;
const logged: { tool: string; args: any; token: string }[] = [];
before(async () => {
  wiki = await fakeMcp([
    { name: "memory_log", run: (a, t) => { logged.push({ tool: "memory_log", args: a, token: t }); return { ok: true }; } },
    { name: "conversation_log", run: (a, t) => { if (down) return { fail: "wiki down" }; logged.push({ tool: "conversation_log", args: a, token: t }); return { filed: true }; } },
  ]);
  model = await fakeModel(() => ({ content: "Sure." }));
  const cfg = parseConfig({
    model: { base_url: model.url },
    people: [{ id: "wizard", name: "Wizard", role: "admin" }],
    connectors: [{ id: "wiki", type: "mcp", url: wiki.url, household_token_env: "W_H", person_token_env: "W_{ID}" }],
    memory: { house_summary: { at: "00:00" } },
    // Shared screens get no wiki at all; the house line is written anyway.
    roles: { household: { connectors: ["faith"], deny_tools: ["wiki_*"] } },
  }, {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: { W_H: "w-house", W_WIZARD: "w-wiz" } });
});
after(async () => { await A.app.close(); wiki.close(); model.close(); });

const HOUR = 3600_000;
function chat(id: string, owner: string, person: string | null, extId: string | null, hoursAgo: number, users = 2) {
  const at = Date.now() - hoursAgo * HOUR;
  A.db.prepare("INSERT INTO conversations (id, owner_key, person_id, channel, ext_id, created_at, updated_at) VALUES (?, ?, ?, 'personal', ?, ?, ?)").run(id, owner, person, extId, at, at);
  for (let i = 0; i < users; i++) {
    A.db.prepare("INSERT INTO messages (conversation_id, role, content, created_at) VALUES (?, 'user', ?, ?)").run(id, `${id} question ${i}`, at);
    A.db.prepare("INSERT INTO messages (conversation_id, role, content, created_at) VALUES (?, 'assistant', 'ok', ?)").run(id, at);
  }
}

test("a person's quiet chat is filed once, with their own token; nothing else is", async () => {
  chat("old", "person:wizard|personal|", "wizard", null, 5);
  chat("fresh", "person:wizard|personal|", "wizard", null, 1);
  chat("short", "person:wizard|personal|", "wizard", null, 5, 1);
  chat("ancient", "person:wizard|personal|", "wizard", null, 24 * 40);
  chat("shared", "household|personal|", null, null, 5);
  chat("group", "person:wizard:family|personal|", "wizard", null, 5);
  chat("thread", "person:wizard|personal|", "wizard", "project:mine:thread:1", 5);
  chat("brief", "person:wizard|personal|", "wizard", "brief:wizard:2027-01-01", 5);
  down = true;
  assert.equal(await A.agent.fileQuietChats(), 0, "the wiki is down: nothing is marked filed");
  down = false;
  assert.equal(await A.agent.fileQuietChats(), 1);
  assert.equal(await A.agent.fileQuietChats(), 0, "never twice");
  const filed = logged.filter((x) => x.tool === "conversation_log");
  assert.deepEqual(filed.map((f) => [f.args.id, f.token]), [["faith-old", "w-wiz"]]);
});

test("the house line is written once a day, from household things only", async () => {
  const now = new Date(); now.setHours(23, 59, 0, 0);
  const add = (who: string, tool: string, args: any, ok = 1) => A.db.prepare("INSERT INTO audit (at, who, channel, tool, summary, ok) VALUES (?, ?, 'hub', ?, ?, ?)").run(now.getTime() - 60_000, who, tool, JSON.stringify(args), ok);
  add("household@kiosk", "shopping_add", { item: "milk" });
  add("wizard", "shopping_add", { item: "a ring" });
  add("household", "shopping_add", { item: "held" }, 0);
  const screen = await A.registry.toolsFor({ scope: { kind: "household" }, channel: "hub", label: "kiosk" });
  assert.ok(!screen.tools.some((x) => x.name.startsWith("wiki_")), "a shared screen still has no wiki tool");
  const text = await A.journal.summary(now);
  assert.equal(text, "Done through FAITH: shopping add milk.");
  assert.equal(await A.journal.summary(now), undefined, "once a day");
  const line = logged.filter((x) => x.tool === "memory_log");
  assert.deepEqual(line.map((l) => [l.args.person, l.token]), [["household", "w-house"]]);
});

test("a bad time for the house summary is refused", () => {
  assert.throws(() => parseConfig({ memory: { house_summary: { at: "9pm" } } }, {}), /house_summary\.at/);
});
