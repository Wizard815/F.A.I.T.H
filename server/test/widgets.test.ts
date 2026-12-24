import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { parseConfig } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";
import { cleanPack } from "../src/widgets/widgets.js";
import { fakeModel } from "./fakes.js";

// Home screen widgets (docs/widgets.md): Hermes Studio designs them, an admin
// installs them, and each app sees them filled from its own person's board.
let model: Awaited<ReturnType<typeof fakeModel>>, A: App;
let sam = "", robin = "", wizard = "", wizardScript = "";
const as = (token: string) => ({ authorization: `Bearer ${token}` });

const PACK = {
  title: "My day", color: "teal", icon: "home",
  custom: { layout: { type: "column", children: [
    { type: "text", text: "{{feed.board.person.name}} · {{now.at|date}}" },
    { type: "chip", text: "{{feed.approvals.count}} waiting", bg: "glass" },
    { type: "list", source: "feed.board.projects", item: "{{item.name}}: {{item.next}}", limit: 3 },
    { type: "button", text: "Ask FAITH", action: { do: "chat", text: "What's on today?" } },
    { type: "button", text: "Projects", action: { do: "open", path: "/projects" } },
    { type: "button", text: "Elsewhere", action: { do: "open", path: "/admin" } },
    { type: "button", text: "Lights", action: { do: "ha", service: "scene.turn_on", entity: "scene.movie" } },
    { type: "button", text: "+1", action: { do: "counter.add", counter: "x" } },
  ] }, counters: { x: { goal: 3 } } },
};

before(async () => {
  model = await fakeModel(() => ({ content: "ok" }));
  const cfg = parseConfig({
    model: { base_url: model.url },
    people: [{ id: "wizard", name: "Wizard", role: "admin" }, { id: "sam", name: "Sam", role: "adult" }, { id: "robin", name: "Robin", role: "child" }],
    connectors: [],
  }, {});
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: {} });
  sam = A.auth.addToken("client", "sam-phone", "sam");
  robin = A.auth.addToken("client", "robin-phone", "robin");
  wizard = A.auth.addToken("client", "wizard-studio", "wizard");
  wizardScript = A.auth.addToken("person", "wizard-script", "wizard");
});
after(async () => { await A.app.close(); model.close(); });

test("widgets: only listed screens, chat and refresh survive; no counters, lists or Home Assistant", () => {
  const p = cleanPack({ id: "my-day", ...PACK });
  const kids = p.custom.layout.children!;
  assert.deepEqual(kids.filter((k) => k.type === "button").map((k) => k.text), ["Ask FAITH", "Projects"]);
  assert.deepEqual(p.custom.counters, {});
  assert.throws(() => cleanPack({ id: "Bad Id", ...PACK }), /lower-case/);
  assert.throws(() => cleanPack({ id: "empty", custom: { layout: { type: "nope" } } }), /no layout/);
  const loose = cleanPack({ id: "loose", layout: { type: "text", text: "Hi" } });
  assert.equal(loose.custom.layout.text, "Hi", "a layout beside the fields is taken too");
});

test("widgets: only an admin installs, with an app token, not a script token", async () => {
  assert.equal((await A.app.inject({ method: "PUT", url: "/api/admin/widgets/my-day", headers: as(sam), payload: PACK })).statusCode, 403);
  assert.equal((await A.app.inject({ method: "PUT", url: "/api/admin/widgets/my-day", headers: as(wizardScript), payload: PACK })).statusCode, 401);
  const r = await A.app.inject({ method: "PUT", url: "/api/admin/widgets/my-day", headers: as(wizard), payload: PACK });
  assert.equal(r.statusCode, 200, r.body);
  assert.equal(r.json().id, "my-day");
  assert.equal((await A.app.inject({ method: "PUT", url: "/api/admin/widgets/x", headers: as(wizard), payload: { custom: { layout: { type: "zzz" } } } })).statusCode, 400);
  assert.deepEqual((await A.app.inject({ url: "/api/admin/widgets", headers: as(wizard) })).json().widgets.map((w: any) => w.id), ["faith-today", "faith-projects", "faith-approvals", "faith-news", "my-day"]);
  assert.equal((await A.app.inject({ method: "PUT", url: "/api/admin/widgets/faith-today", headers: as(wizard), payload: PACK })).statusCode, 400, "FAITH's own widgets can't be replaced");
});

test("widgets: each app sees its own person's board, filled; children see no approvals", async () => {
  await A.app.inject({ method: "POST", url: "/api/board/projects", headers: as(sam), payload: { name: "Garden shed", status: "active", next: "Order the timber" } });
  assert.equal((await A.app.inject({ url: "/api/widgets" })).statusCode, 401);
  const all = (await A.app.inject({ url: "/api/widgets", headers: as(sam) })).json().widgets;
  const mine = all.find((w: any) => w.id === "my-day");
  const projects = all.find((w: any) => w.id === "faith-projects").view.root;
  assert.deepEqual(projects.children[1].items.map((i: any) => i.title), ["Garden shed · Order the timber"], "FAITH's own Projects widget");
  const today = JSON.stringify(all.find((w: any) => w.id === "faith-today").view.root);
  assert.ok(today.includes("Sam · ") && !today.includes("High"), "no weather set up: its lines are left out, not shown empty");
  const root = mine.view.root;
  assert.match(root.children[0].text, /^Sam · /);
  assert.equal(root.children[2].type, "list");
  assert.deepEqual(root.children[2].items.map((i: any) => i.title), ["Garden shed: Order the timber"]);
  assert.deepEqual(root.children.filter((k: any) => k.tap).map((k: any) => k.chat ?? k.open), ["What's on today?", "/projects"]);
  const kid = (await A.app.inject({ url: "/api/widgets", headers: as(robin) })).json().widgets.find((w: any) => w.id === "my-day").view.root;
  assert.match(kid.children[0].text, /^Robin · /);
  assert.equal(kid.children[1].text, "0 waiting");
  assert.deepEqual(kid.children[2].items, [], "Sam's projects stay Sam's");
});

test("widgets: an admin removes one", async () => {
  assert.equal((await A.app.inject({ method: "DELETE", url: "/api/admin/widgets/my-day", headers: as(sam) })).statusCode, 403);
  assert.equal((await A.app.inject({ method: "DELETE", url: "/api/admin/widgets/my-day", headers: as(wizard) })).statusCode, 200);
  assert.equal((await A.app.inject({ method: "DELETE", url: "/api/admin/widgets/my-day", headers: as(wizard) })).statusCode, 404);
  assert.deepEqual((await A.app.inject({ url: "/api/widgets", headers: as(sam) })).json().widgets.map((w: any) => w.id), ["faith-today", "faith-projects", "faith-approvals", "faith-news"]);
});
