import type { Caller } from "../scope.js";

/** One tool the model can call. FAITH decides which tools a caller gets
 *  (scope + role policy); the backend decides what the caller's token may see. */
/** A photo or video a tool found, for the person to see (the apps show its thumbnail). */
export type PhotoRef = { source: string; id: string; kind: "photo" | "video"; taken: string; place?: string; people?: string[]; caption?: string; link?: string };

export type Tool = {
  name: string;                       // what the model sees, e.g. allglance_get_day, home_control
  connector: string;
  /** Passed straight on from another app's tool list (an MCP server, a FAITH remote, HA's Assist tools),
   *  not written for FAITH. An "own" token's /mcp leaves these out. */
  passedOn?: boolean;
  description: string;
  parameters: Record<string, unknown>;
  write: boolean;                     // changes something
  /** Always offered, however many tools there are (e.g. HA's live status). */
  always?: boolean;
  /** A sentence describing the action when it must wait for an on-screen Yes, else null. */
  confirm?: (args: any) => string | null | Promise<string | null>;
  run: (args: any) => Promise<unknown>;
  /** This call must never run on someone else's approval (unlock, disarm, open, destructive):
   *  only a signed-in grown-up's own Yes. */
  strict?: (args: any) => boolean | Promise<boolean>;
  /** `confirm` is only for an edit (a renamed chore, a moved date): the person can also say yes or no,
   *  a No asks what to do instead, and it isn't asked where nobody can answer (a routine, an app). */
  edit?: boolean;
  /** Set by the registry: this change waits for a family member's approval. */
  approval?: boolean;
  /** The tool makes its own approval request (with everything filled in), so the registry doesn't. */
  selfApproves?: boolean;
  /** A plain sentence for what this call would do (approval cards); defaults to the tool name and arguments. */
  explain?: (args: any) => string;
  /** What the action log keeps of this call, when the arguments themselves shouldn't be kept (a throwaway thread's words). */
  redact?: (args: any) => string | null;
  /** Its result describes a picture (a camera). Like a photo the person sent, what's in it
   *  can read like a request, so changes later in that turn wait for the person's Yes. */
  media?: boolean;
  /** Photos from its result to show the person (a "photos" event and TurnResult.photos). */
  show?: (args: any, out: unknown) => PhotoRef[] | undefined;
};

export interface Connector {
  id: string;
  /** The tools this caller gets from this source (already token-scoped), or [] if none. */
  tools(caller: Caller): Promise<Tool[]>;
  /** A short line for the system prompt saying what this source is. */
  describe(): string;
  /** Is it up? Throws with a plain reason when it isn't (no caches). Defaults to listing tools. */
  ping?(caller: Caller): Promise<void>;
}

export class ToolError extends Error {}

/** fetch with a timeout and a clear message when the other app is down. */
export async function call(url: string, init: RequestInit & { timeoutMs?: number } = {}) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), init.timeoutMs ?? 15000);
  try {
    const res = await fetch(url, { ...init, signal: init.signal ?? ctl.signal });
    const text = await res.text();
    let body: any = text; try { body = text ? JSON.parse(text) : null; } catch { /* not JSON */ }
    return { status: res.status, ok: res.ok, body, headers: res.headers };
  } catch (e: any) {
    const why = e?.name === "AbortError" ? "timed out" : (e?.cause?.code || e?.message || "failed");
    throw new ToolError(`Couldn't reach ${new URL(url).host} (${why}).`);
  } finally { clearTimeout(t); }
}
