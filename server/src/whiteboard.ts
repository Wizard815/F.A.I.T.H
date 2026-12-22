import type { Config } from "./config.js";
import type { Db } from "./db.js";
import type { Caller } from "./scope.js";

/** The family whiteboard (docs/web.md): finger drawing on a shared board, like the one on the fridge.
 *  Which board you see comes from where you are, decided here and not by the page:
 *  - a shared screen bound to a group (hub.devices[].group) draws on that group's board;
 *  - any other shared screen draws on the family board;
 *  - a person on their own phone or computer gets the family board and each group they're a member of.
 *  A board is the family's, never private; there's no model in the loop. */
export type Stroke = { c: string; w: number; p: number[] };
export type BoardRef = { id: string; name: string };
export class WhiteboardError extends Error { constructor(public status: number, message: string) { super(message); } }

const MAX_STROKES = 1500, MAX_POINTS = 4000;
const COLOR = /^(#[0-9a-f]{6}|erase)$/i;

export class Whiteboards {
  constructor(private db: Db, private cfg: () => Config, private now: () => number = Date.now) {
    db.exec("CREATE TABLE IF NOT EXISTS whiteboards (id TEXT PRIMARY KEY, strokes TEXT NOT NULL, cleared TEXT, version INTEGER NOT NULL, updated_at INTEGER NOT NULL, updated_by TEXT)");
  }

  /** The boards this caller may see and draw on, the first one being where they are. */
  boardsFor(c: Caller): BoardRef[] {
    const cfg = this.cfg(), name = (g: string) => cfg.groups.find((x) => x.id === g)?.name || g;
    const family = { id: "family", name: "Everyone" };
    if (c.channel === "hub" && c.deviceId) {
      const g = cfg.hub.devices.find((d) => d.id === c.deviceId)?.group;
      return [g ? { id: `group:${g}`, name: name(g) } : family];
    }
    if (c.channel === "ha") {
      // Home Assistant's cards: a paired or kiosk screen ("ha:<screen>") is that screen's board;
      // an HA user mapped to a person gets their own list; anything else the family board.
      const screen = c.deviceId?.startsWith("ha:") ? c.deviceId.slice(3) : undefined;
      const dev = screen ? cfg.hub.devices.find((d) => d.id === screen) : undefined;
      if (dev) return [dev.group ? { id: `group:${dev.group}`, name: name(dev.group) } : family];
      if (c.scope.kind !== "person") return [family];
    }
    if ((c.channel === "personal" || c.channel === "ha") && c.scope.kind === "person") {
      const me = c.scope.person.id;
      return [...cfg.groups.filter((g) => g.members.includes(me)).map((g) => ({ id: `group:${g.id}`, name: name(g.id) })), family];
    }
    return [];
  }

  private pick(c: Caller, id?: string): BoardRef {
    const boards = this.boardsFor(c);
    if (!boards.length) throw new WhiteboardError(403, "The whiteboard is for the family's screens and your own FAITH app.");
    if (!id) return boards[0];
    const b = boards.find((x) => x.id === id);
    if (!b) throw new WhiteboardError(403, "That whiteboard isn't one you can see here.");
    return b;
  }
  private row(id: string): { strokes: Stroke[]; cleared: Stroke[] | null; version: number; updated_at: number; updated_by: string | null } {
    const r = this.db.prepare("SELECT * FROM whiteboards WHERE id = ?").get(id) as any;
    if (!r) return { strokes: [], cleared: null, version: 0, updated_at: 0, updated_by: null };
    return { strokes: JSON.parse(r.strokes), cleared: r.cleared ? JSON.parse(r.cleared) : null, version: Number(r.version), updated_at: Number(r.updated_at), updated_by: r.updated_by };
  }
  private save(id: string, strokes: Stroke[], cleared: Stroke[] | null, version: number, by: string) {
    this.db.prepare("INSERT INTO whiteboards (id, strokes, cleared, version, updated_at, updated_by) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET strokes = excluded.strokes, cleared = excluded.cleared, version = excluded.version, updated_at = excluded.updated_at, updated_by = excluded.updated_by")
      .run(id, JSON.stringify(strokes), cleared ? JSON.stringify(cleared) : null, version, this.now(), by);
  }

  /** The board, or only its version when the caller already has it (`since`): cheap to poll. */
  view(c: Caller, id?: string, since?: number) {
    const b = this.pick(c, id), r = this.row(b.id), boards = this.boardsFor(c);
    if (since !== undefined && since === r.version) return { boards, board: { ...b, version: r.version, unchanged: true } };
    return { boards, board: { ...b, version: r.version, strokes: r.strokes, can_restore: !!r.cleared?.length, updated_at: r.updated_at ? new Date(r.updated_at).toISOString() : null, updated_by: r.updated_by } };
  }

  add(c: Caller, id: string, s: unknown, by: string) {
    const b = this.pick(c, id), stroke = clean(s), r = this.row(b.id);
    if (r.strokes.length >= MAX_STROKES) throw new WhiteboardError(409, "The whiteboard is full. Clear it (you can bring it back right after).");
    this.save(b.id, [...r.strokes, { ...stroke }], r.cleared, r.version + 1, by);
    return { version: r.version + 1 };
  }
  /** Takes off the newest line. */
  undo(c: Caller, id: string, by: string) {
    const b = this.pick(c, id), r = this.row(b.id);
    if (!r.strokes.length) throw new WhiteboardError(409, "Nothing to undo: the whiteboard is empty.");
    this.save(b.id, r.strokes.slice(0, -1), r.cleared, r.version + 1, by);
    return { version: r.version + 1 };
  }
  /** Wipes the board, keeping one copy to bring back. */
  clear(c: Caller, id: string, by: string) {
    const b = this.pick(c, id), r = this.row(b.id);
    if (!r.strokes.length) return { version: r.version };
    this.save(b.id, [], r.strokes, r.version + 1, by);
    return { version: r.version + 1 };
  }
  restore(c: Caller, id: string, by: string) {
    const b = this.pick(c, id), r = this.row(b.id);
    if (!r.cleared?.length) throw new WhiteboardError(409, "There's nothing to bring back.");
    this.save(b.id, [...r.cleared, ...r.strokes].slice(-MAX_STROKES), null, r.version + 1, by);
    return { version: r.version + 1 };
  }
}

/** A line from the page: a colour from #rrggbb (or "erase"), a width, and points as whole
 *  numbers 0-1000 (x, y, x, y, ...) so the board looks the same on every screen size. */
function clean(s: unknown): Stroke {
  const o: any = s && typeof s === "object" ? s : {};
  const c = String(o.c ?? ""), w = Number(o.w), p = Array.isArray(o.p) ? o.p : [];
  if (!COLOR.test(c)) throw new WhiteboardError(400, "Pick a pen colour.");
  if (!Number.isFinite(w) || w < 1 || w > 60) throw new WhiteboardError(400, "The pen size must be 1 to 60.");
  if (p.length < 2 || p.length % 2 || p.length > MAX_POINTS * 2) throw new WhiteboardError(400, "That line didn't come through. Draw it again.");
  const pts = p.map((v: unknown) => Math.round(Number(v)));
  if (pts.some((v: number) => !Number.isFinite(v) || v < 0 || v > 1000)) throw new WhiteboardError(400, "That line didn't come through. Draw it again.");
  return { c: c.toLowerCase(), w: Math.round(w), p: pts };
}
