import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, mkdtempSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { DatabaseSync } from "node:sqlite";
import type { Db } from "./db.js";

/** Export, restore and the restore drill (docs/backup.md). Idea from NetworkChuck's The Burrow (MIT):
 *  a backup you've never restored isn't a backup. `faith export` writes every lasting table as plain
 *  JSON (one file a table, readable and diffable); `faith restore` builds a new database from those
 *  files alone; `faith restore-drill` does both into a throwaway folder and proves nothing was lost:
 *  the restored database exports byte for byte the same. Sign-in secrets never leave the database. */

/** Tables that are never exported, and why. Every other table is. A new table must be thought about:
 *  the backup test lists the tables FAITH makes, so adding one without a decision fails it. */
export const NOT_IN_THE_EXPORT: Record<string, string> = {
  person_auth: "PIN and password hashes: set them again with faith set-pin / set-password",
  passkeys: "Face ID keys: add them again on each phone",
  sessions: "sign-ins: everyone signs in again",
  api_tokens: "token hashes: make new tokens with faith token add",
  devices: "paired screens: pair them again with faith pair",
  challenges: "passkey challenges, gone in minutes",
  pair_codes: "pairing codes, gone in ten minutes",
  pending: "Yes buttons waiting on a screen, gone in ten minutes",
  sqlite_sequence: "SQLite's own counters, rebuilt from the rows",
};

/** Rows that are never exported, and why: throwaway project threads promise to keep nothing,
 *  so a backup mustn't keep them either (docs/projects.md). */
export const ROWS_NOT_IN_THE_EXPORT: Record<string, { where: string; why: string }> = {
  project_threads: { where: "throwaway = 1", why: "throwaway threads keep nothing" },
  conversations: { where: "id IN (SELECT conversation_id FROM project_threads WHERE throwaway = 1)", why: "a throwaway thread's conversation" },
  messages: { where: "conversation_id IN (SELECT conversation_id FROM project_threads WHERE throwaway = 1)", why: "a throwaway thread's messages" },
};

type TableFile = { table: string; schema: string; indexes: string[]; columns: string[]; rows: unknown[][] };
export type Manifest = { faith_export: 1; exported_at: string; tables: Record<string, { rows: number; sha256: string }>; skipped: Record<string, string> };

const cell = (v: unknown) => (v instanceof Uint8Array ? { $b64: Buffer.from(v).toString("base64") } : typeof v === "bigint" ? Number(v) : v);
const uncell = (v: any) => (v && typeof v === "object" && typeof v.$b64 === "string" ? Buffer.from(v.$b64, "base64") : v);
const sha = (s: string) => createHash("sha256").update(s).digest("hex");
const q = (name: string) => `"${name.replace(/"/g, '""')}"`;

function tables(db: Db) {
  return (db.prepare("SELECT name, sql FROM sqlite_master WHERE type = 'table' ORDER BY name").all() as any[]).map((r) => ({ name: String(r.name), sql: String(r.sql || "") }));
}

/** One table as JSON text, rows in a fixed order, so the same data always gives the same bytes. */
function dump(db: Db, name: string, schema: string): string {
  const indexes = (db.prepare("SELECT sql FROM sqlite_master WHERE type = 'index' AND tbl_name = ? AND sql IS NOT NULL ORDER BY name").all(name) as any[]).map((r) => String(r.sql));
  const columns = (db.prepare(`PRAGMA table_info(${q(name)})`).all() as any[]).map((c) => String(c.name));
  const left = ROWS_NOT_IN_THE_EXPORT[name];
  const where = left && tables(db).some((t) => t.name === "project_threads") ? ` WHERE NOT (${left.where})` : "";
  let rows: any[];
  try { rows = db.prepare(`SELECT * FROM ${q(name)}${where} ORDER BY rowid`).all() as any[]; }
  catch { rows = db.prepare(`SELECT * FROM ${q(name)}${where} ORDER BY ${columns.map((_, i) => i + 1).join(", ")}`).all() as any[]; }
  const t: TableFile = { table: name, schema, indexes, columns, rows: rows.map((r) => columns.map((c) => cell(r[c]))) };
  return JSON.stringify(t, null, 1) + "\n";
}

/** Write every lasting table to dir/tables/<name>.json, and dir/manifest.json. */
export function exportData(db: Db, dir: string): Manifest {
  mkdirSync(join(dir, "tables"), { recursive: true });
  for (const f of readdirSync(join(dir, "tables"))) if (f.endsWith(".json")) rmSync(join(dir, "tables", f));
  const m: Manifest = { faith_export: 1, exported_at: new Date().toISOString(), tables: {}, skipped: {} };
  db.exec("BEGIN");   // one snapshot: a chat going on meanwhile doesn't tear the export
  try {
    for (const t of tables(db)) {
      if (t.name in NOT_IN_THE_EXPORT) { m.skipped[t.name] = NOT_IN_THE_EXPORT[t.name]; continue; }
      const text = dump(db, t.name, t.sql);
      writeFileSync(join(dir, "tables", `${t.name}.json`), text);
      m.tables[t.name] = { rows: (JSON.parse(text) as TableFile).rows.length, sha256: sha(text) };
    }
  } finally { db.exec("COMMIT"); }
  writeFileSync(join(dir, "manifest.json"), JSON.stringify(m, null, 2) + "\n");
  return m;
}

export class RestoreError extends Error {}

/** Build a new database file from an export alone. It never writes over an existing file. */
export function restoreData(dir: string, file: string): Manifest {
  if (file !== ":memory:" && existsSync(file)) throw new RestoreError(`${file} already exists. Restore into a new file, then swap it in while FAITH is stopped.`);
  const mf = join(dir, "manifest.json");
  if (!existsSync(mf)) throw new RestoreError(`${dir} has no manifest.json: it isn't a FAITH export.`);
  const m = JSON.parse(readFileSync(mf, "utf8")) as Manifest;
  if (m.faith_export !== 1) throw new RestoreError(`${dir} is an export FAITH doesn't know (version ${m.faith_export}).`);
  const db = new DatabaseSync(file);
  try {
    db.exec("PRAGMA foreign_keys = OFF; BEGIN");
    for (const [name, want] of Object.entries(m.tables)) {
      const text = readFileSync(join(dir, "tables", `${name}.json`), "utf8");
      if (sha(text) !== want.sha256) throw new RestoreError(`tables/${name}.json changed since the export (its checksum doesn't match). Use an untouched export.`);
      const t = JSON.parse(text) as TableFile;
      db.exec(t.schema);
      for (const ix of t.indexes) db.exec(ix);
      if (!t.rows.length) continue;
      const ins = db.prepare(`INSERT INTO ${q(name)} (${t.columns.map(q).join(", ")}) VALUES (${t.columns.map(() => "?").join(", ")})`);
      for (const r of t.rows) ins.run(...(r.map(uncell) as any[]));
    }
    db.exec("COMMIT; PRAGMA foreign_keys = ON");
  } catch (e) { try { db.exec("ROLLBACK"); } catch { /* not in a transaction */ } db.close(); if (file !== ":memory:") rmSync(file, { force: true }); throw e; }
  db.close();
  return m;
}

export type Drill = { ok: boolean; tables: { name: string; rows: number; live: number; same: boolean }[]; skipped: string[]; problems: string[] };

/** The restore drill: export the live database, restore it into a throwaway file, export that again,
 *  and compare. Every table must come back with the same rows, byte for byte. */
export function restoreDrill(db: Db, keep?: string): Drill {
  const root = keep ?? mkdtempSync(join(tmpdir(), "faith-drill-"));
  try {
    const a = join(root, "export"), b = join(root, "again"), file = join(root, "restored.db");
    const first = exportData(db, a);
    restoreData(a, file);
    const rdb = new DatabaseSync(file);
    let second: Manifest;
    try { second = exportData(rdb, b); } finally { rdb.close(); }
    const problems: string[] = [];
    const out = Object.entries(first.tables).map(([name, t]) => {
      const live = Number((db.prepare(`SELECT COUNT(*) AS n FROM ${q(name)}`).get() as any).n);
      const same = second.tables[name]?.sha256 === t.sha256;
      if (!same) problems.push(`${name}: the restored copy isn't the same as the export`);
      if (live < t.rows) problems.push(`${name}: the live database has fewer rows than the export`);
      return { name, rows: t.rows, live, same };
    });
    for (const name of Object.keys(second.tables)) if (!(name in first.tables)) problems.push(`${name}: came back from nowhere`);
    return { ok: !problems.length, tables: out, skipped: Object.keys(first.skipped), problems };
  } finally { if (!keep) rmSync(root, { recursive: true, force: true }); }
}
