import type { Config } from "./config.js";
import type { Registry } from "./connectors/registry.js";
import type { Db } from "./db.js";
import type { Agent } from "./harness/agent.js";
import type { Caller } from "./scope.js";
import { houseZone } from "./tags.js";

/** What FAITH writes in the wiki by herself: finished chats (each person's own), and once a day one
 *  line about the house in the household's daily note. The line is put together in code, with no
 *  model, from what the household view can already see: never anyone's own chats, calendar or actions. */
export class Journal {
  private timer?: NodeJS.Timeout;
  private busy = false;
  constructor(private db: Db, private cfg: () => Config, private registry: Registry, private agent: Agent,
    private log: { warn: (o: any, m?: string) => void }) {
    db.exec("CREATE TABLE IF NOT EXISTS journal (day TEXT PRIMARY KEY, at INTEGER NOT NULL, text TEXT NOT NULL)");
  }
  start(everyMs = 10 * 60_000) { this.timer = setInterval(() => { this.tick().catch((e) => this.log.warn({ err: e.message }, "journal failed")); }, everyMs); this.timer.unref(); }
  stop() { if (this.timer) clearInterval(this.timer); }

  async tick(now = new Date()) {
    if (this.busy) return;
    this.busy = true;
    try {
      await this.agent.fileQuietChats(now.getTime());
      await this.summary(now);
    } finally { this.busy = false; }
  }

  private day(d: Date) { return new Intl.DateTimeFormat("en-CA", { timeZone: houseZone(), year: "numeric", month: "2-digit", day: "2-digit" }).format(d); }
  private time(d: Date) { return new Intl.DateTimeFormat("en-GB", { timeZone: houseZone(), hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(d); }

  /** Today's line, written once after `at`. Returns it, or nothing when there's nothing to say or it isn't time. */
  async summary(now = new Date()) {
    const want = this.cfg().memory.house_summary;
    if (!want || this.time(now) < want.at) return;
    const day = this.day(now);
    if (this.db.prepare("SELECT 1 FROM journal WHERE day = ?").get(day)) return;
    const c: Caller = { scope: { kind: "household" }, channel: "routine", label: "house summary" };
    const t = (await this.registry.toolsFor(c)).tools.find((x) => /(^|_)memory_log$/.test(x.name));
    if (!t || t.approval) { this.log.warn({}, "The house summary wasn't written. The household view needs the wiki's memory_log without approval: add it to roles.household.approve_skip."); return; }
    const text = (await this.line(c, now, day)).slice(0, 600);
    if (!text) return;
    const out: any = await this.agent.act(c, t, { person: "household", text, source: "faith" });
    if (out && typeof out === "object" && "error" in out) return;   // tried again at the next check
    this.db.prepare("INSERT INTO journal (day, at, text) VALUES (?, ?, ?)").run(day, now.getTime(), text);
    return text;
  }

  private async line(c: Caller, now: Date, day: string) {
    const parts: string[] = [], ha = this.registry.ha;
    if (ha) {
      try {
        const titles = (await ha.events(day, 1, c)).events.map((e) => e.title);
        if (titles.length) parts.push(`On the calendar: ${[...new Set(titles)].join(", ")}.`);
      } catch (e: any) { this.log.warn({ err: e.message }, "house summary: the calendar didn't answer"); }
    }
    // Midnight at home, near enough for a summary.
    const [h, m] = this.time(now).split(":").map(Number);
    const midnight = new Date(now.getTime() - (h * 60 + m) * 60_000);
    const done = (this.db.prepare("SELECT tool, summary FROM audit WHERE ok = 1 AND at >= ? AND at <= ? AND (who = 'household' OR who LIKE 'household@%') ORDER BY id").all(midnight.getTime(), now.getTime()) as any[])
      .filter((r) => !/(^|_)(memory_|conversation_log|coinpile|firefly)/.test(r.tool))
      .map((r) => {
        let what = "";
        try { const a = JSON.parse(r.summary.replace(/ \(asked: .*\)$/, "")); what = String(a.item ?? a.title ?? a.name ?? a.entity_id ?? a.area ?? ""); } catch { /* not JSON: the tool's name says enough */ }
        return `${String(r.tool).replace(/_/g, " ")}${what ? ` ${what}` : ""}`;
      });
    if (done.length) parts.push(`Done through FAITH: ${[...new Set(done)].slice(0, 12).join("; ")}.`);
    for (const id of ha ? this.cfg().memory.house_summary!.entities : []) {
      try {
        const changes = (await ha!.history(id, midnight)).slice(1).filter((x) => !["unknown", "unavailable"].includes(x.state));
        if (changes.length) parts.push(`${changes[0].name ?? id}: ${changes.slice(-4).map((x) => `${x.state} ${this.time(new Date(x.at))}`).join(", ")}.`);
      } catch (e: any) { this.log.warn({ err: e.message }, `house summary: no history for ${id}`); }
    }
    return parts.join(" ");
  }
}
