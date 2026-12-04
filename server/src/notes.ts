import type { Config } from "./config.js";
import type { Db } from "./db.js";

/** Notes on the wall (docs/wall.md): short notes anyone at the kitchen screen can leave
 *  ("Out of milk", "Robin: practice at 5"). They're the family's, so they're never private;
 *  they go away when ticked off or after wall.notes.days. */
export type Note = { id: number; text: string; by: string; at: string; color?: string };
export class NoteError extends Error { constructor(public status: number, message: string) { super(message); } }

export class Notes {
  constructor(private db: Db, private cfg: () => Config, private now: () => number = Date.now) {
    db.exec("CREATE TABLE IF NOT EXISTS wall_notes (id INTEGER PRIMARY KEY AUTOINCREMENT, text TEXT NOT NULL, by TEXT NOT NULL, color TEXT, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL, done_at INTEGER)");
  }
  list(): Note[] {
    const rows = this.db.prepare("SELECT * FROM wall_notes WHERE done_at IS NULL AND expires_at > ? ORDER BY id DESC LIMIT ?").all(this.now(), this.cfg().wall.notes.max) as any[];
    return rows.map((r) => ({ id: Number(r.id), text: String(r.text), by: String(r.by), at: new Date(Number(r.created_at)).toISOString(), ...(r.color ? { color: String(r.color) } : {}) }));
  }
  add(text: string, by: string, color?: string): Note {
    if (!this.cfg().wall.notes.enabled) throw new NoteError(403, "Notes are off (wall.notes.enabled).");
    const t = String(text ?? "").replace(/\s+/g, " ").trim();
    if (!t) throw new NoteError(400, "Write something on the note first.");
    if (t.length > 200) throw new NoteError(400, "A note is 200 characters at most. Make it shorter.");
    const c = color && /^#[0-9a-f]{6}$/i.test(color) ? color : null;
    const at = this.now(), r = this.db.prepare("INSERT INTO wall_notes (text, by, color, created_at, expires_at) VALUES (?, ?, ?, ?, ?)").run(t, by.slice(0, 60), c, at, at + this.cfg().wall.notes.days * 86400_000);
    // A full board: the oldest note comes off.
    const extra = this.db.prepare("SELECT id FROM wall_notes WHERE done_at IS NULL AND expires_at > ? ORDER BY id DESC LIMIT -1 OFFSET ?").all(at, this.cfg().wall.notes.max) as any[];
    for (const e of extra) this.db.prepare("UPDATE wall_notes SET done_at = ? WHERE id = ?").run(at, e.id);
    return { id: Number(r.lastInsertRowid), text: t, by, at: new Date(at).toISOString(), ...(c ? { color: c } : {}) };
  }
  done(id: number) {
    const r = this.db.prepare("UPDATE wall_notes SET done_at = ? WHERE id = ? AND done_at IS NULL").run(this.now(), Number(id));
    if (!Number(r.changes)) throw new NoteError(404, "That note is already gone.");
    return { ok: true };
  }
}
