import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { parseConfig } from "../src/config.js";
import { buildApp, type App } from "../src/app.js";

// The family whiteboard: where you are decides the board (a group's screen, another screen, your own
// app), never the page. Lines are checked; clear keeps one copy to bring back.
let A: App;
const cfg = parseConfig({
  model: { base_url: "http://127.0.0.1:9/v1" },
  people: [{ id: "wizard", name: "Wizard", role: "admin" }, { id: "partner", name: "Partner", role: "parent" }, { id: "robin", name: "Robin", role: "kid-lite" }],
  groups: [{ id: "household", name: "Household", members: ["wizard", "partner"] }],
  hub: { devices: [{ id: "kitchen", name: "Kitchen", group: "household" }, { id: "hall", name: "Hall" }] },
}, {});
before(async () => {
  A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: {} });
  A.auth.setPassword("wizard", "wizard-password");
  A.auth.setPassword("robin", "robin-password");
});
after(async () => { await A.app.close(); });

const cookieOf = (r: any, name: string) => String(r.cookies.find((c: any) => c.name === name)!.value);
const screen = async (id: string) => ({ faith_device: cookieOf(await A.app.inject({ method: "POST", url: "/api/pair", payload: { code: A.auth.pairCode(id) } }), "faith_device") });
const personal = async (person: string, password: string) => ({ faith_session: cookieOf(await A.app.inject({ method: "POST", url: "/api/auth/password", payload: { person, password } }), "faith_session") });
const line = { c: "#1e40af", w: 6, p: [100, 100, 200, 150, 300, 180] };

test("each place gets its own board: a group's screen, another screen, a person's own app", async () => {
  const kitchen = await screen("kitchen"), hall = await screen("hall");
  const get = async (cookies: Record<string, string>, q = "") => (await A.app.inject({ url: `/api/whiteboard${q}`, cookies })).json();
  assert.equal((await get(kitchen)).board.id, "group:household");
  assert.equal((await get(hall)).board.id, "family");

  const wiz = await personal("wizard", "wizard-password"), robin = await personal("robin", "robin-password");
  assert.deepEqual((await get(wiz)).boards.map((b: any) => b.id), ["group:household", "family"]);
  assert.deepEqual((await get(robin)).boards.map((b: any) => b.id), ["family"], "Robin isn't in the Household group");
  const peek = await A.app.inject({ url: "/api/whiteboard?board=group:household", cookies: robin });
  assert.equal(peek.statusCode, 403);
  const hallPeek = await A.app.inject({ method: "POST", url: "/api/whiteboard/strokes", cookies: hall, payload: { board: "group:household", stroke: line } });
  assert.equal(hallPeek.statusCode, 403, "the hall screen can't draw on the Household's board");
  assert.equal((await A.app.inject({ url: "/api/whiteboard" })).statusCode, 401);
});

test("drawing, polling by version, undo, clear and bring it back", async () => {
  const hall = await screen("hall");
  const post = (op: string, payload: any) => A.app.inject({ method: "POST", url: `/api/whiteboard/${op}`, cookies: hall, payload });
  const start = (await A.app.inject({ url: "/api/whiteboard", cookies: hall })).json().board;
  let r = await post("strokes", { stroke: line });
  assert.equal(r.statusCode, 200, r.body);
  const v = r.json().version;
  assert.equal(v, start.version + 1);
  await post("strokes", { stroke: { ...line, c: "erase", w: 20 } });
  const same = (await A.app.inject({ url: `/api/whiteboard?since=${v + 1}`, cookies: hall })).json().board;
  assert.equal(same.unchanged, true);
  assert.equal(same.strokes, undefined, "nothing new: no lines sent");
  let b = (await A.app.inject({ url: `/api/whiteboard?since=${v}`, cookies: hall })).json().board;
  assert.equal(b.strokes.length, start.strokes.length + 2);

  await post("undo", {});
  await post("clear", {});
  b = (await A.app.inject({ url: "/api/whiteboard", cookies: hall })).json().board;
  assert.deepEqual(b.strokes, []);
  assert.equal(b.can_restore, true);
  await post("restore", {});
  b = (await A.app.inject({ url: "/api/whiteboard", cookies: hall })).json().board;
  assert.equal(b.strokes.length, start.strokes.length + 1);
  assert.equal(b.updated_by, "everyone");
});

test("bad lines are refused", async () => {
  const hall = await screen("hall");
  for (const stroke of [{ ...line, c: "red; x" }, { ...line, w: 500 }, { ...line, p: [1, 2, 3] }, { ...line, p: [0, 0, 2000, 5] }, null]) {
    const r = await A.app.inject({ method: "POST", url: "/api/whiteboard/strokes", cookies: hall, payload: { stroke } });
    assert.equal(r.statusCode, 400, JSON.stringify(stroke));
  }
});

test("Home Assistant's cards: the screen's board, or the family board", async () => {
  const tok = A.auth.addToken("ha", "homeassistant");
  const H = (url: string, payload: any) => A.app.inject({ method: "POST", url, headers: { authorization: `Bearer ${tok}` }, payload });
  const plainHa = (await H("/api/ha/whiteboard", { user_id: "ha-someone" })).json();
  assert.deepEqual(plainHa.boards.map((b: any) => b.id), ["family"]);
  const kitchen = { user_id: "ha-family", screen: "kitchen", device_token: A.auth.pair(A.auth.pairCode("kitchen")).token };
  assert.equal((await H("/api/ha/whiteboard", kitchen)).json().board.id, "group:household");
  const r = await H("/api/ha/whiteboard/strokes", { ...kitchen, stroke: line });
  assert.equal(r.statusCode, 200, r.body);
  assert.equal((await H("/api/ha/whiteboard/strokes", { ...kitchen, board: "family", stroke: line })).statusCode, 403, "the Household's tablet draws only on its own board");
});
