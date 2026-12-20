import type { Db } from "../db.js";
import type { Caller } from "../scope.js";
import {
  bindingsOf, FEED_LIST, fillNumber, fillText, readPath, sanitizeCustom,
  type CustomLayout, type LayoutNode, type RenderedNode,
} from "./layout.js";

/** Home screen widgets for FAITH's Android app (docs/widgets.md).
 *  Hermes Studio's widget maker designs them; an admin installs them here as
 *  checked data (a layout of listed pieces, never code). Each viewer's widgets
 *  are filled from that viewer's own board, with their own token: the same
 *  view as /api/board, nothing more. */

/** The data a FAITH widget may read: {{feed.board...}}, {{feed.approvals...}}, {{now.at}}, {{item...}} in feed lists. */
export const WIDGET_FEEDS = ["board", "approvals"] as const;
/** Screens a widget may open in the app. */
export const WIDGET_SCREENS = ["/chat", "/board", "/projects"] as const;
const COLORS = ["green", "blue", "red", "olive", "purple", "slate", "amber", "teal"] as const;  // Studio's WIDGET_COLORS
const ICONS = ["calendar", "drop", "bag", "clock", "check", "star", "note", "bolt", "home", "heart", "pill", "dumbbell"] as const;
const ID = /^[a-z0-9][a-z0-9-]{0,39}$/;

export class WidgetError extends Error { constructor(readonly status: number, message: string) { super(message); } }

export type WidgetPack = { id: string; title: string; color: string; icon: string; custom: CustomLayout };
export type ShownWidget = { id: string; title: string; color: string; icon: string; view: { kind: "custom"; root: RenderedNode }; error: string };

const line = (v: unknown, max: number) => String(v ?? "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max);
const pick = <T extends string>(v: unknown, list: readonly T[], fallback: T): T => (list as readonly string[]).includes(String(v)) ? (v as T) : fallback;

/** Keep only what FAITH's widgets can do: no counters or lists of their own,
 *  no Home Assistant, only open (a listed screen), chat and refresh. */
function trim(node: LayoutNode): LayoutNode | null {
  const out: LayoutNode = { ...node };
  if (out.action) {
    const a = out.action;
    const ok = a.do === "refresh" || a.do === "chat" || (a.do === "open" && (WIDGET_SCREENS as readonly string[]).includes(a.path ?? ""));
    if (!ok) { if (out.type === "button") return null; delete out.action; }
  }
  if (out.type === "list" && !(out.source && FEED_LIST.test(out.source))) return null;
  if (out.children) out.children = out.children.map(trim).filter((k): k is LayoutNode => !!k);
  return out;
}

/** An install from Studio, checked. Throws with a plain reason. */
export function cleanPack(raw: unknown): WidgetPack {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, any>;
  const id = String(r.id ?? "");
  if (!ID.test(id)) throw new WidgetError(400, "A widget id is 1-40 lower-case letters, digits or dashes.");
  const custom = sanitizeCustom(r.custom ?? (r.layout ? { layout: r.layout } : undefined));
  const layout = custom && trim(custom.layout);
  if (!custom || !layout) throw new WidgetError(400, "That widget has no layout FAITH can show. Make it again in Studio.");
  return {
    id,
    title: line(r.title, 40) || "FAITH",
    color: pick(r.color, COLORS, "blue"),
    icon: pick(r.icon, ICONS, "heart"),
    custom: { layout, counters: {}, lists: {} },
  };
}

/** FAITH's own widgets, made by Claude: there from the start, for everyone, each filled from their own board. */
export const BUILT_IN: WidgetPack[] = [
  { id: "faith-today", title: "Today", color: "teal", icon: "home", custom: { layout: { type: "column", gap: 6, children: [
    { type: "text", text: "{{feed.board.person.name}} · {{now.at|date}}", size: "s", color: "muted" },
    { type: "row", gap: 10, align: "center", children: [
      { type: "text", text: "{{feed.board.weather.temperature|round}}{{feed.board.weather.unit}}", size: "xl", bold: true },
      { type: "column", children: [
        { type: "text", text: "{{feed.board.weather.condition}}", size: "m", lines: 1 },
        { type: "text", text: "High {{feed.board.weather.days.0.high|round}} · Low {{feed.board.weather.days.0.low|round}}", size: "xs", color: "muted", lines: 1 },
      ] },
    ] },
    { type: "row", gap: 8, children: [
      { type: "chip", text: "{{feed.approvals.count}} waiting", bg: "glass" },
      { type: "spacer" },
      { type: "button", text: "Ask FAITH", action: { do: "chat", text: "What's on today?" } },
    ] },
  ] } } },
  { id: "faith-projects", title: "Projects", color: "purple", icon: "star", custom: { layout: { type: "column", gap: 6, children: [
    { type: "text", text: "⭐ Projects", size: "s", color: "muted" },
    { type: "list", source: "feed.board.projects", item: "{{item.name}} · {{item.next}}", limit: 4 },
    { type: "button", text: "Open projects", action: { do: "open", path: "/projects" } },
  ] } } },
  { id: "faith-approvals", title: "Waiting for a Yes", color: "amber", icon: "check", custom: { layout: { type: "column", gap: 6, children: [
    { type: "text", text: "{{feed.approvals.count}} waiting for a Yes", size: "l", bold: true },
    { type: "list", source: "feed.approvals.requests", item: "{{item.summary}}", limit: 3 },
    { type: "button", text: "Open FAITH", action: { do: "open", path: "/chat" } },
  ] } } },
  { id: "faith-news", title: "News", color: "slate", icon: "note", custom: { layout: { type: "column", gap: 6, children: [
    { type: "text", text: "📰 News", size: "s", color: "muted" },
    { type: "list", source: "feed.board.news.items", item: "{{item.title}}", limit: 4 },
    { type: "button", text: "Open the board", action: { do: "open", path: "/board" } },
  ] } } },
].map((p) => cleanPack(p));

export class Widgets {
  constructor(private db: Db) {
    db.exec(`CREATE TABLE IF NOT EXISTS widgets (id TEXT PRIMARY KEY, pack TEXT NOT NULL, updated_at INTEGER NOT NULL)`);
  }

  packs(): WidgetPack[] {
    const rows = this.db.prepare("SELECT pack FROM widgets ORDER BY id").all() as { pack: string }[];
    const added = rows.flatMap((row) => { try { return [cleanPack(JSON.parse(row.pack))]; } catch { return []; } });
    return [...BUILT_IN, ...added.filter((p) => !BUILT_IN.some((b) => b.id === p.id))];
  }

  put(raw: unknown): WidgetPack {
    const pack = cleanPack(raw);
    if (BUILT_IN.some((b) => b.id === pack.id)) throw new WidgetError(400, "That id is one of FAITH's own widgets. Pick another.");
    if (!this.packs().some((p) => p.id === pack.id) && this.packs().length >= 30 + BUILT_IN.length) throw new WidgetError(400, "FAITH keeps 30 widgets at most. Remove one first.");
    this.db.prepare("INSERT INTO widgets (id, pack, updated_at) VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET pack = excluded.pack, updated_at = excluded.updated_at")
      .run(pack.id, JSON.stringify(pack), Date.now());
    return pack;
  }

  remove(id: string): boolean {
    return Number(this.db.prepare("DELETE FROM widgets WHERE id = ?").run(id).changes) > 0;
  }

  /** Every widget, filled for this viewer. A part that fails leaves its values empty and says why. */
  async shown(c: Caller, sources: { board: (c: Caller) => Promise<unknown>; approvals: (c: Caller) => { count: number; requests: { summary: string }[] } }, now = Date.now()): Promise<ShownWidget[]> {
    const packs = this.packs();
    const used = new Set(packs.flatMap((p) => bindingsOf(p.custom)).map((b) => b.split(".")[1]));
    const feed: Record<string, unknown> = {};
    const errors: string[] = [];
    if (used.has("board")) {
      try { feed.board = await sources.board(c); } catch (e: any) { errors.push(`The board didn't load: ${String(e?.message ?? e).slice(0, 100)}`); }
    }
    if (used.has("approvals")) feed.approvals = sources.approvals(c);
    const data = { feed, now: { at: now } };
    return packs.map((p) => ({ id: p.id, title: p.title, color: p.color, icon: p.icon, view: { kind: "custom" as const, root: render(p.custom.layout, data, now) }, error: errors.join(" · ") }));
  }
}

/** Fill one layout, like Studio's renderCustom, for FAITH's feeds only. */
export function render(layout: LayoutNode, data: Record<string, unknown>, now: number): RenderedNode {
  const ctx = { now };
  const walk = (node: LayoutNode, id: string): RenderedNode => {
    const out: RenderedNode = { id, type: node.type };
    for (const key of ["size", "bold", "color", "bg", "align", "gap", "pad", "lines", "icon"] as const) {
      if (node[key] !== undefined) (out as any)[key] = node[key];
    }
    if (node.text !== undefined) out.text = fillText(node.text, data, ctx);
    if (node.type === "progress") {
      const max = fillNumber(node.max, data) || 100;
      out.progress = Math.max(0, Math.min(1000, Math.round((fillNumber(node.value, data) / max) * 1000)));
    }
    if (node.type === "spark") {
      const raw = readPath(data, String(node.values || "").replace(/^\{\{\s*|\s*\}\}$/g, ""));
      out.points = Array.isArray(raw) ? raw.map(Number).filter(Number.isFinite).slice(-40) : [];
    }
    if (node.type === "timer") out.at = fillNumber(node.to, data);
    if (node.type === "list" && node.source) {
      const raw = readPath(data, node.source);
      const rows = Array.isArray(raw) ? raw.slice(0, node.limit || 4) : [];
      out.items = rows.map((row, i) => ({ id: `f${i}`, title: fillText(node.item || "{{item}}", { ...data, item: row }, ctx), done: false }));
      out.checkable = false;
    }
    if (node.action) {
      out.tap = true;
      if (node.action.do === "open") out.open = node.action.path;
      if (node.action.do === "chat") out.chat = node.action.text;
    }
    if (node.children) out.children = node.children.flatMap((kid, i) => blank(kid) ? [] : [walk(kid, `${id}.${i}`)]).filter((kid) => !(kid.type === "chip" && !kid.text?.trim()));
    return out;
  };
  // Text whose every value came out empty (no weather set up, say) is left out, not shown as "High  · Low".
  const blank = (node: LayoutNode) => {
    if (node.type !== "text" && node.type !== "chip") return false;
    const values = [...String(node.text ?? "").matchAll(/\{\{[^}]*\}\}/g)].map((m) => fillText(m[0], data, ctx));
    return values.length > 0 && values.every((v) => !v.trim());
  };
  return walk(layout, "0");
}
