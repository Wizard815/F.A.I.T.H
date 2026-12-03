import { timingSafeEqual } from "node:crypto";
import { envValue, type Config, type McpConnector as McpCfg, type RemoteConnector as RemoteCfg } from "../config.js";
import { newId, sha256 } from "../secrets.js";
import { McpConnector, type McpTool, type ToolClient } from "./mcp.js";
import { ToolError } from "./types.js";

/** One question FAITH sends a remote: its tools for a view's token, or a call with that token. */
export type RemoteCall = { id: string; op: "tools" | "call"; token: string; name?: string; args?: Record<string, unknown> };
export type RemoteReply = { ok: boolean; error?: string; tools?: McpTool[]; result?: { isError: boolean; text: string; structured?: unknown } };
export type RemoteStatus = { id: string; online: boolean; last_seen: number | null; version: string | null };

type Waiting = { resolve: (r: RemoteReply) => void };
type State = { lastSeen: number; version: string | null; queue: RemoteCall[]; poller?: (c: RemoteCall | null) => void; pending: Map<string, Waiting> };

/** FAITH's side of its remotes: who is connected, and the calls waiting for each.
 *  A remote dials in with its link token and asks for work (a long poll), so the
 *  other PC opens no port. The link token only lets it pick up calls and answer
 *  them; every call carries the asking view's own token, which the remote checks. */
export class Remotes {
  static POLL_MS = 25_000;
  static OFFLINE_MS = 45_000;
  static ANSWER_MS = 60_000;
  private state = new Map<string, State>();
  now = () => Date.now();
  constructor(private cfg: () => Config, private env: NodeJS.ProcessEnv = process.env) {}

  private configured() { return this.cfg().connectors.filter((c): c is RemoteCfg => c.type === "remote"); }

  /** The remote a link token belongs to, or undefined. Tokens under 16 characters never count. */
  linkOf(bearer: string | undefined) {
    if (!bearer) return undefined;
    const got = Buffer.from(sha256(bearer), "hex");
    let found: string | undefined;
    for (const c of this.configured()) {
      const want = envValue(c.link_token_env, this.env);
      if (!want || want.length < 16) continue;
      if (timingSafeEqual(Buffer.from(sha256(want), "hex"), got)) found = c.id;
    }
    return found;
  }

  private get(id: string) {
    let s = this.state.get(id);
    if (!s) { s = { lastSeen: 0, version: null, queue: [], pending: new Map() }; this.state.set(id, s); }
    return s;
  }

  online(id: string) { const s = this.state.get(id); return !!s && this.now() - s.lastSeen < Remotes.OFFLINE_MS; }

  status(): RemoteStatus[] {
    return this.configured().map((c) => { const s = this.state.get(c.id); return { id: c.id, online: this.online(c.id), last_seen: s?.lastSeen || null, version: s?.version ?? null }; });
  }

  /** A remote asks for work: the next call, or null after POLL_MS (or when it hangs up). */
  poll(id: string, version: string | undefined, closed: AbortSignal): Promise<RemoteCall | null> {
    const s = this.get(id);
    s.lastSeen = this.now(); if (version) s.version = version.slice(0, 40);
    const next = () => { while (s.queue.length) { const c = s.queue.shift()!; if (s.pending.has(c.id)) return c; } return null; };
    const ready = next();
    if (ready) return Promise.resolve(ready);
    s.poller?.(null);   // one poll at a time: an older one ends empty
    return new Promise((resolve) => {
      const done = (c: RemoteCall | null) => { clearTimeout(t); closed.removeEventListener("abort", hangUp); if (s.poller === done) s.poller = undefined; s.lastSeen = this.now(); resolve(c); };
      const hangUp = () => { done(null); };
      const t = setTimeout(() => done(null), Remotes.POLL_MS);
      closed.addEventListener("abort", hangUp);
      s.poller = done;
    });
  }

  /** A remote's answer to one of its own calls. False when nobody is waiting for it. */
  answer(id: string, callId: string, reply: RemoteReply) {
    const s = this.state.get(id), w = s?.pending.get(callId);
    if (!s || !w) return false;
    s.pending.delete(callId); s.lastSeen = this.now();
    w.resolve(reply);
    return true;
  }

  /** Send a call to a remote and wait for its answer. */
  async ask(id: string, call: Omit<RemoteCall, "id">): Promise<RemoteReply> {
    if (!this.online(id)) throw new ToolError(`The FAITH remote "${id}" isn't connected. Check that faith-remote is running on that PC.`);
    const s = this.get(id);
    if (s.pending.size >= 16) throw new ToolError(`The FAITH remote "${id}" has too much waiting. Try again in a minute.`);
    const c: RemoteCall = { id: newId(), ...call };
    const reply = new Promise<RemoteReply>((resolve, reject) => {
      const t = setTimeout(() => { s.pending.delete(c.id); reject(new ToolError(`The FAITH remote "${id}" didn't answer in time.`)); }, Remotes.ANSWER_MS);
      s.pending.set(c.id, { resolve: (r) => { clearTimeout(t); resolve(r); } });
    });
    if (s.poller) s.poller(c); else s.queue.push(c);
    const r = await reply;
    if (!r.ok) throw new ToolError(`${id}: ${String(r.error || "the remote refused").slice(0, 300)}`);
    return r;
  }
}

/** A remote's MCP servers as one connector. Everything else (which token a view
 *  uses, read-only or not, Yes for destructive tools) is the mcp connector's. */
export class RemoteToolsConnector extends McpConnector {
  constructor(private rcfg: RemoteCfg, env: NodeJS.ProcessEnv, private hub: Remotes) {
    super({ ...rcfg, type: "mcp", auth: "token", check_identity: false } as unknown as McpCfg, env);
  }
  describe() { return this.rcfg.description || `${this.id} (tools on another PC)`; }
  protected async ready() {
    if (!this.hub.online(this.id)) throw new ToolError(`The FAITH remote "${this.id}" isn't connected. Check that faith-remote is running on that PC.`);
  }
  protected makeClient(_url: string, token: string | undefined): ToolClient {
    const id = this.id, hub = this.hub, tok = token ?? "";
    return {
      async tools() { return (await hub.ask(id, { op: "tools", token: tok })).tools ?? []; },
      async call(name, args) { return (await hub.ask(id, { op: "call", token: tok, name, args })).result ?? { isError: true, text: "the remote sent no result" }; },
    };
  }
}
