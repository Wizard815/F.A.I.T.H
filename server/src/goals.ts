import type { Config } from "./config.js";
import type { Db } from "./db.js";

/** Each person's goals file (docs/goals.md). The idea is Daniel Miessler's TELOS from LifeOS (MIT):
 *  write down where you are and where you're going, and let the assistant keep it in mind.
 *  It's one person's own: only they read or change it, FAITH puts a short part of it in their
 *  own chats, and never in a shared screen, a group chat or anyone else's view. */
export const SECTIONS = ["mission", "now", "goals", "challenges", "projects", "ideas"] as const;
export type Section = (typeof SECTIONS)[number];
export const TITLES: Record<Section, string> = {
  mission: "Mission", now: "Where I am now", goals: "Goals", challenges: "Challenges", projects: "Projects", ideas: "Ideas",
};

export class GoalsError extends Error { constructor(public status: number, message: string) { super(message); } }

export class Goals {
  constructor(private db: Db, private cfg: () => Config) {
    db.exec("CREATE TABLE IF NOT EXISTS goals (person_id TEXT NOT NULL, section TEXT NOT NULL, text TEXT NOT NULL, updated_at INTEGER NOT NULL, PRIMARY KEY (person_id, section))");
  }
  get(person: string): Record<Section, string> & { updated_at: number | null } {
    const rows = this.db.prepare("SELECT section, text, updated_at FROM goals WHERE person_id = ?").all(person) as any[];
    const out: any = Object.fromEntries(SECTIONS.map((s) => [s, ""]));
    let at = 0;
    for (const r of rows) if ((SECTIONS as readonly string[]).includes(r.section)) { out[r.section] = String(r.text); at = Math.max(at, Number(r.updated_at)); }
    out.updated_at = at || null;
    return out;
  }
  /** Replace a section, or add a line to it. The whole file stays under goals.max_chars. */
  set(person: string, section: string, text: string, mode: "replace" | "add" = "replace") {
    if (!(SECTIONS as readonly string[]).includes(section)) throw new GoalsError(400, `The goals file's parts are ${SECTIONS.join(", ")}.`);
    const now = this.get(person), clean = String(text ?? "").replace(/\r/g, "").trim();
    const next = mode === "add" ? [now[section as Section], clean.startsWith("-") ? clean : `- ${clean}`].filter(Boolean).join("\n") : clean;
    const total = SECTIONS.reduce((n, s) => n + (s === section ? next.length : now[s].length), 0);
    if (total > this.cfg().goals.max_chars) throw new GoalsError(400, `That would make the goals file longer than ${this.cfg().goals.max_chars} characters. Shorten a part first.`);
    if (!next) this.db.prepare("DELETE FROM goals WHERE person_id = ? AND section = ?").run(person, section);
    else this.db.prepare("INSERT INTO goals (person_id, section, text, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT (person_id, section) DO UPDATE SET text = excluded.text, updated_at = excluded.updated_at").run(person, section, next, Date.now());
    return this.get(person);
  }
  markdown(person: string) {
    const g = this.get(person);
    return SECTIONS.filter((s) => g[s]).map((s) => `## ${TITLES[s]}\n\n${g[s]}`).join("\n\n");
  }
  /** The short part that goes in their own chats: mission and goals first. */
  promptLine(person: string) {
    const max = this.cfg().goals.prompt_chars;
    if (!this.cfg().goals.enabled || !max) return undefined;
    const g = this.get(person);
    const parts = (["mission", "goals", "projects", "now"] as Section[]).filter((s) => g[s]).map((s) => `${TITLES[s]}: ${g[s].replace(/\n+/g, "; ")}`);
    if (!parts.length) return undefined;
    const s = parts.join("\n");
    return s.length > max ? s.slice(0, max - 1).replace(/\s+\S*$/, "") + "…" : s;
  }
}
