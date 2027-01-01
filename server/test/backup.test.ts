import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { DatabaseSync } from "node:sqlite";
import { parseConfig } from "../src/config.js";
import { buildApp } from "../src/app.js";
import { NOT_IN_THE_EXPORT, exportData, restoreData, restoreDrill } from "../src/backup.js";

// Export, restore and the drill (docs/backup.md): an export restores to the same data, and sign-in secrets never leave.
const setup = async () => {
  const cfg = parseConfig({ model: { base_url: "http://m" }, people: [{ id: "wizard", name: "Wizard", role: "admin" }, { id: "robin", name: "Robin", role: "child" }], mattermost: { url: "http://mm", team: "x" } }, {});
  const A = await buildApp({ config: () => cfg, dataFile: ":memory:", env: {} });
  A.auth.setPin("wizard", "4821");
  A.auth.addToken("ha", "homeassistant");
  A.goals.set("wizard", "mission", "Build one homelab the whole family trusts.");
  A.notes.add("Out of milk", "the kitchen screen");
  A.rewards.award("robin", { points: 2, reason: "Bins out" }, "wizard");
  A.agent.audit({ scope: { kind: "household" }, channel: "hub", label: "x" } as any, "test", "a \"quoted\" ünicode line", true);
  return A;
};

test("TestBackup: every table FAITH makes has a decision: exported, or left out with a reason", async () => {
  const A = await setup();
  const all = (A.db.prepare("SELECT name FROM sqlite_master WHERE type = 'table'").all() as any[]).map((r) => r.name).sort();
  const exported = ["audit", "board_briefs", "board_log", "board_projects", "conversations", "faceprints", "goals", "inbox", "journal", "messages", "mm_state", "omi_seen", "payouts", "person_prefs", "points_ledger", "project_threads", "projects", "requests", "reward_activities", "reward_catalog", "routines", "settings", "voiceprints", "wall_notes", "whiteboards", "widgets"];
  const undecided = all.filter((t) => !exported.includes(t) && !(t in NOT_IN_THE_EXPORT));
  assert.deepEqual(undecided, [], "a new table: add it to this list (it's exported) or to NOT_IN_THE_EXPORT with the reason");
  await A.app.close();
});

test("TestBackup: the drill passes, and secrets stay home", async () => {
  const A = await setup();
  const d = restoreDrill(A.db);
  assert.equal(d.ok, true, d.problems.join("; "));
  assert.ok(d.tables.find((t) => t.name === "goals")!.rows === 1);
  assert.ok(d.skipped.includes("person_auth") && d.skipped.includes("api_tokens"));

  const dir = mkdtempSync(join(tmpdir(), "faith-export-"));
  const m = exportData(A.db, dir);
  assert.ok(!existsSync(join(dir, "tables", "person_auth.json")) && !existsSync(join(dir, "tables", "api_tokens.json")));
  const everything = Object.keys(m.tables).map((t) => readFileSync(join(dir, "tables", `${t}.json`), "utf8")).join("\n");
  assert.ok(!/pin_hash|token_hash|password_hash/.test(everything), "no hashes of secrets anywhere");
  assert.match(readFileSync(join(dir, "tables", "goals.json"), "utf8"), /whole family trusts/, "readable JSON");

  const file = join(dir, "restored.db");
  restoreData(dir, file);
  const r = new DatabaseSync(file);
  assert.equal((r.prepare("SELECT text FROM wall_notes").get() as any).text, "Out of milk");
  assert.equal((r.prepare("SELECT summary FROM audit WHERE tool = 'test'").get() as any).summary, "a \"quoted\" ünicode line");
  r.close();
  assert.throws(() => restoreData(dir, file), /already exists/, "never over an existing file");

  // A hand-edited export is refused: its checksum doesn't match.
  const g = join(dir, "tables", "goals.json");
  writeFileSync(g, readFileSync(g, "utf8").replace("trusts", "fears"));
  assert.throws(() => restoreData(dir, join(dir, "again.db")), /changed since the export/);
  assert.ok(!existsSync(join(dir, "again.db")), "a failed restore leaves no half-made file");
  await A.app.close();
});

test("TestBackup: projects are kept, throwaway threads and what they said are not", async () => {
  const A = await setup();
  const wiz = { scope: { kind: "person", person: { id: "wizard", name: "Wizard", role: "admin" } }, channel: "personal", label: "wizard" } as any;
  const keep = A.projects.start(wiz, "mine", { title: "Plan the garden", brief: "keep me" });
  const gone = A.projects.start(wiz, "mine", { title: "Secret gift idea", brief: "forget me", throwaway: true });
  await A.projects.idle?.();
  for (const t of [keep, gone]) {
    const conv = (A.db.prepare("SELECT conversation_id FROM project_threads WHERE id = ?").get(t.id) as any)?.conversation_id;
    if (conv) A.db.prepare("INSERT INTO messages (conversation_id, role, content, created_at) VALUES (?, 'user', ?, ?)").run(conv, t.id === gone.id ? "the secret gift" : "the garden", Date.now());
  }
  const dir = mkdtempSync(join(tmpdir(), "faith-export-"));
  exportData(A.db, dir);
  const all = ["projects", "project_threads", "conversations", "messages"].map((t) => existsSync(join(dir, "tables", `${t}.json`)) ? readFileSync(join(dir, "tables", `${t}.json`), "utf8") : "").join("\n");
  assert.match(all, /Plan the garden/);
  assert.ok(!/Secret gift|forget me|secret gift/.test(all), "nothing of the throwaway thread in the backup");
  assert.equal(restoreDrill(A.db).ok, true);
  await A.app.close();
});
