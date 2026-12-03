#!/usr/bin/env node
/** faith-remote: FAITH's helper on another PC.
 *
 *  It offers that PC's own MCP servers (files, a printer, a local app) to the
 *  main FAITH, which shows them as one connector. It dials in and asks for work
 *  (a long poll), so this PC opens no port.
 *
 *  Two kinds of token:
 *   - the link token (link_token_env) only lets it pick up calls and answer;
 *   - each call carries the asking view's own token, and `views:` here says
 *     which tools that token may use. A token not listed gets nothing.
 *  Approvals, Yes and the action log stay on the main FAITH (Agent.wrap). */
import { readFileSync } from "node:fs";
import { timingSafeEqual } from "node:crypto";
import { parse } from "yaml";
import { envValue, glob } from "./config.js";
import { McpClient, type McpTool, type ToolClient } from "./connectors/mcp.js";
import type { RemoteCall, RemoteReply } from "./connectors/remote.js";
import { sha256 } from "./secrets.js";

export const VERSION = "0.1.0";

export type RemoteServer = { id: string; url: string; token_env?: string; tools: string[] };
export type RemoteView = { name: string; token_env: string; tools: string[] };
export type RemoteConfig = { home: string; link_token_env: string; servers: RemoteServer[]; views: RemoteView[] };

export class RemoteConfigError extends Error {}
const ID = /^[a-z0-9][a-z0-9_-]{0,31}$/;
const list = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : typeof v === "string" && v ? [v] : []);

export function parseRemoteConfig(raw: any): RemoteConfig {
  if (!raw || typeof raw !== "object") throw new RemoteConfigError("remote.yaml is empty.");
  const home = String(raw.home || "").replace(/\/+$/, "");
  if (!/^https?:\/\//.test(home)) throw new RemoteConfigError("home must be the main FAITH's address, e.g. http://192.168.1.10:8090.");
  const servers: RemoteServer[] = (raw.servers || []).map((s: any, i: number) => {
    const id = String(s?.id || "");
    if (!ID.test(id)) throw new RemoteConfigError(`servers[${i}].id "${id}" must be lowercase letters, digits, - or _.`);
    const url = String(s.url || "");
    if (!/^https?:\/\//.test(url)) throw new RemoteConfigError(`servers.${id}.url must start with http:// or https://.`);
    const tools = list(s.tools);
    if (!tools.length) throw new RemoteConfigError(`servers.${id}.tools: list the tools this PC offers (globs, e.g. ["print_*"]). Nothing is offered by default.`);
    return { id, url, token_env: s.token_env ? String(s.token_env) : undefined, tools };
  });
  if (!servers.length) throw new RemoteConfigError("servers: name at least one MCP server on this PC.");
  if (new Set(servers.map((s) => s.id)).size !== servers.length) throw new RemoteConfigError("Two servers have the same id.");
  const views: RemoteView[] = (raw.views || []).map((v: any, i: number) => {
    const name = String(v?.name || `view${i}`);
    if (!v?.token_env) throw new RemoteConfigError(`views.${name}: token_env names the env var with that view's token.`);
    return { name, token_env: String(v.token_env), tools: list(v.tools) };
  });
  if (!views.length) throw new RemoteConfigError("views: list the tokens FAITH may use here and the tools each gets. Without one, nothing is offered.");
  return { home, link_token_env: String(raw.link_token_env || "FAITH_REMOTE_LINK"), servers, views };
}

const same = (a: string, b: string) => timingSafeEqual(Buffer.from(sha256(a), "hex"), Buffer.from(sha256(b), "hex"));

/** Answers FAITH's calls from this PC's MCP servers, as each view's token allows. */
export class Remote {
  private clients = new Map<string, ToolClient>();
  private listed = new Map<string, { at: number; tools: McpTool[] }>();
  constructor(public cfg: RemoteConfig, readonly env: NodeJS.ProcessEnv = process.env,
    private makeClient: (url: string, token?: string) => ToolClient = (u, t) => new McpClient(u, t)) {}

  /** The view a token belongs to. Tokens under 16 characters never count. */
  view(token: string) {
    let found: RemoteView | undefined;
    for (const v of this.cfg.views) {
      const want = envValue(v.token_env, this.env);
      if (want && want.length >= 16 && token && same(want, token)) found = v;
    }
    return found;
  }

  private client(s: RemoteServer) {
    let c = this.clients.get(s.id);
    if (!c) { c = this.makeClient(s.url, envValue(s.token_env, this.env)); this.clients.set(s.id, c); }
    return c;
  }
  /** What FAITH sees a tool as: <server>_<tool>, unless the name already starts with the server's id. */
  static exposed(s: RemoteServer, name: string) { return (name.startsWith(`${s.id}_`) ? name : `${s.id}_${name}`).replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 64); }

  /** Every tool this PC offers at all (each server's own list), by the name FAITH sees. */
  async offered() {
    const out = new Map<string, { server: RemoteServer; tool: McpTool }>();
    for (const s of this.cfg.servers) {
      let hit = this.listed.get(s.id);
      if (!hit || Date.now() - hit.at > 60_000) { hit = { at: Date.now(), tools: await this.client(s).tools() }; this.listed.set(s.id, hit); }
      for (const t of hit.tools) if (s.tools.some((p) => glob(p, t.name))) out.set(Remote.exposed(s, t.name), { server: s, tool: t });
    }
    return out;
  }

  async handle(call: RemoteCall): Promise<RemoteReply> {
    const v = this.view(call.token);
    if (!v) return { ok: false, error: "this remote doesn't know that view's token. Add it under views: in its remote.yaml." };
    try {
      const offered = await this.offered();
      const allowed = (name: string) => v.tools.some((p) => glob(p, name));
      if (call.op === "tools")
        return { ok: true, tools: [...offered].filter(([n]) => allowed(n)).map(([name, { tool }]) => ({ ...tool, name })) };
      if (call.op === "call") {
        const name = String(call.name || ""), hit = offered.get(name);
        if (!hit || !allowed(name)) return { ok: false, error: `${name} isn't offered to ${v.name} on this PC.` };
        return { ok: true, result: await this.client(hit.server).call(hit.tool.name, call.args && typeof call.args === "object" ? call.args : {}) };
      }
      return { ok: false, error: `unknown call ${String(call.op)}` };
    } catch (e: any) { return { ok: false, error: String(e?.message || e).slice(0, 300) }; }
  }
}

/** Ask the main FAITH for work and answer it, until stopped. */
export async function dial(r: Remote, opts: { signal?: AbortSignal; env?: NodeJS.ProcessEnv; log?: (msg: string) => void; retryMs?: number } = {}) {
  const env = opts.env ?? r.env, log = opts.log ?? ((m) => console.log(m));
  const link = envValue(r.cfg.link_token_env, env);
  if (!link) throw new RemoteConfigError(`${r.cfg.link_token_env} is empty: it's the link token the main FAITH has for this remote.`);
  const headers = { Authorization: `Bearer ${link}`, "X-Faith-Remote-Version": VERSION };
  let last = "start";
  const say = (m: string) => { if (m !== last) { log(m); last = m; } };
  while (!opts.signal?.aborted) {
    try {
      const res = await fetch(`${r.cfg.home}/api/remote/poll`, { headers, signal: AbortSignal.any([AbortSignal.timeout(40_000), ...(opts.signal ? [opts.signal] : [])]) });
      if (res.status === 204) { say(`connected to FAITH at ${r.cfg.home}`); continue; }
      if (!res.ok) throw new Error(`FAITH answered ${res.status}: ${(await res.text()).slice(0, 200)}`);
      say(`connected to FAITH at ${r.cfg.home}`);
      const call = (await res.json()) as RemoteCall;
      const reply = await r.handle(call);
      await fetch(`${r.cfg.home}/api/remote/result/${encodeURIComponent(call.id)}`, { method: "POST", headers: { ...headers, "Content-Type": "application/json" }, body: JSON.stringify(reply), signal: AbortSignal.timeout(30_000) });
    } catch (e: any) {
      if (opts.signal?.aborted) break;
      say(`can't reach FAITH at ${r.cfg.home}: ${e?.cause?.code || e?.message || e}`);
      await new Promise((ok) => setTimeout(ok, opts.retryMs ?? 5000));
    }
  }
}

const main = process.argv[1] && /remote\.(js|ts)$/.test(process.argv[1]);
if (main) {
  const file = process.env.FAITH_REMOTE_CONFIG || "/config/remote.yaml";
  try {
    const r = new Remote(parseRemoteConfig(parse(readFileSync(file, "utf8"))));
    if (process.argv[2] === "check") {
      const offered = await r.offered();
      console.log(`servers: ${r.cfg.servers.map((s) => s.id).join(", ")}`);
      console.log(`tools offered: ${[...offered.keys()].join(", ") || "none"}`);
      for (const v of r.cfg.views) console.log(`${v.name}: ${envValue(v.token_env) ? [...offered.keys()].filter((n) => v.tools.some((p) => glob(p, n))).join(", ") || "no tools" : `${v.token_env} is empty`}`);
    } else {
      const stop = new AbortController();
      for (const sig of ["SIGINT", "SIGTERM"] as const) process.on(sig, () => stop.abort());
      console.log(`faith-remote ${VERSION}: ${r.cfg.servers.length} server(s), ${r.cfg.views.length} view(s)`);
      await dial(r, { signal: stop.signal });
    }
  } catch (e: any) { console.error(`faith-remote: ${e.message}`); process.exit(1); }
}
