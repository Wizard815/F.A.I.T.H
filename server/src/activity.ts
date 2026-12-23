import type { Caller } from "./scope.js";

/** What FAITH is doing right now on one screen (or in one person's own view), for the emblem:
 *  `level` 1 = nothing or a plain look-up without a model, 2 = the small model, 3 = the big one;
 *  `jobs` counts up each time FAITH sends off a task (a tool), and the emblem lets a bee out.
 *  Only these numbers leave here: never what was asked, or by whom. */
export type Level = 1 | 2 | 3;
export type Doing = { version: number; busy: boolean; level: Level; jobs: number };
export type Act = { level(l: Level): void; job(): void; end(): void };

/** The view a turn belongs to: the wall screen it was asked on (by voice or by touch), else the person. */
export function activityKey(c: Caller): string | undefined {
  if (c.channel !== "ha" && c.channel !== "voice") return undefined;   // "voice": asked through HA's Assist (a wake word)
  if (c.deviceId?.startsWith("ha:")) return `screen:${c.deviceId.slice(3)}`;
  return c.scope.kind === "person" ? `person:${c.scope.person.id}` : undefined;
}

type Row = { version: number; jobs: number; running: Map<symbol, Level>; waiting: Set<() => void> };
export class Activity {
  private rows = new Map<string, Row>();
  private row(key: string) {
    let r = this.rows.get(key);
    // Starts at the clock, so a card that was watching before a restart sees a new number.
    if (!r) this.rows.set(key, (r = { version: Date.now(), jobs: 0, running: new Map(), waiting: new Set() }));
    return r;
  }
  private changed(r: Row) { r.version++; for (const w of [...r.waiting]) w(); }

  begin(c: Caller): Act | undefined {
    const key = activityKey(c);
    if (!key) return undefined;
    const r = this.row(key), id = Symbol();
    r.running.set(id, 1); this.changed(r);
    return {
      level: (l) => { if (r.running.has(id) && r.running.get(id) !== l) { r.running.set(id, l); this.changed(r); } },
      job: () => { if (r.running.has(id)) { r.jobs++; this.changed(r); } },
      end: () => { if (r.running.delete(id)) this.changed(r); },
    };
  }

  view(c: Caller): Doing {
    const key = activityKey(c), r = key ? this.row(key) : undefined;
    return { version: r?.version ?? 0, busy: !!r?.running.size, level: Math.max(1, ...(r?.running.values() ?? [])) as Level, jobs: r?.jobs ?? 0 };
  }

  /** The view once it differs from `since`, or as it is after `ms`: a card asks again and again, and hears at once. */
  async wait(c: Caller, since: number | undefined, ms: number, signal?: AbortSignal): Promise<Doing> {
    const key = activityKey(c), r = key ? this.row(key) : undefined;
    if (r && (since !== r.version || r.waiting.size >= 20)) return this.view(c);
    await new Promise<void>((done) => {
      const stop = () => { clearTimeout(t); r?.waiting.delete(stop); signal?.removeEventListener("abort", stop); done(); };
      const t = setTimeout(stop, ms);
      r?.waiting.add(stop);
      signal?.addEventListener("abort", stop);
      if (signal?.aborted) stop();
    });
    return this.view(c);
  }
}
