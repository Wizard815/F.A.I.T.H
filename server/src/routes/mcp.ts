import type { FastifyInstance, FastifyRequest } from "fastify";
import type { Agent } from "../harness/agent.js";
import type { Registry } from "../connectors/registry.js";
import type { Caller } from "../scope.js";
import { AuthError } from "../auth/sessions.js";

type Ctx = { agent: Agent; registry: Registry; apiCaller: (req: FastifyRequest) => Caller & { apiKind?: string; mcpTools?: string }; name: () => string };

/** FAITH as an MCP server (Streamable HTTP, stateless JSON): Hermes, Open
 *  WebUI, Claude Desktop or any MCP client can use FAITH's tools with a FAITH
 *  token (`faith token add household|person ...`).
 *  - The token decides the view, exactly as everywhere else: a household
 *    token sees shared things; a person's token sees theirs.
 *  - Every call goes through Agent.wrap: household changes go for approval,
 *    and actions that need a Yes on a screen are refused (nobody can tap it).
 *  - faith_ask hands a whole question to FAITH (its tools, skills, memory).
 *  - An "own" token (`faith token add ... --own`) gets only the tools written
 *    for FAITH (shopping, calendar, meals, photos, inventory, boards...) and
 *    faith_ask, none passed straight on from MCP servers or HA's Assist list;
 *    an "all" token is the one-stop link to every source. faith_ask is narrowed
 *    the same way: the whole turn runs with the link's sources only.
 *  - The link can only narrow what it offers: `?connectors=faith,wiki` keeps
 *    those sources' tools, `?skip=homeassistant` drops some, `?connectors=none`
 *    leaves faith_ask alone, `?skip_tools=wiki_search,ha_*` drops single tools (globs). A client that already has Home Assistant or the
 *    wiki as its own MCP server doesn't need FAITH's copies (README, "FAITH as
 *    an MCP server"). A tool the link leaves out can't be called through it. */
export function registerMcpRoutes(app: FastifyInstance, x: Ctx) {
  const ASK = { name: "faith_ask", description: "Ask FAITH, the family's assistant, a question or give it a job in plain words. It uses the sources this link offers (calendar, wiki, the house, meals, shopping) and answers in text.",
    inputSchema: { type: "object", properties: { question: { type: "string" } }, required: ["question"], additionalProperties: false }, annotations: { readOnlyHint: false } };

  const who = (req: FastifyRequest) => {
    const c = x.apiCaller(req);
    if (c.apiKind === "ha") throw new AuthError(403, "Home Assistant tokens are for the integration. Use a household or person token (`faith token add`).");
    return c;
  };

  /** Which sources this link offers; null = all of them. */
  type Pick = { only: string[] | null; skip: string[]; skipTools: string[]; own: boolean };
  const ids = (v: unknown) => String(v ?? "").split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
  const pickOf = (req: FastifyRequest): Pick => {
    const q: any = req.query || {};
    const only = q.connectors === undefined ? null : ids(q.connectors).filter((x) => x !== "none");
    return { only, skip: ids(q.skip), skipTools: ids(q.skip_tools), own: false };
  };
  /** The caller as this link narrows it. The registry applies `link` to every
   *  tool list, so faith_ask (a whole turn) is narrowed the same as tools/call. */
  const linked = (c: Caller, p: Pick): Caller => ({ ...c, link: { only: c.link?.only && p.only ? p.only.filter((i) => c.link!.only!.includes(i)) : (p.only ?? c.link?.only ?? null),
    skip: [...(c.link?.skip ?? []), ...p.skip], skipTools: [...(c.link?.skipTools ?? []), ...p.skipTools], own: p.own || !!c.link?.own } });
  const toolsFor = async (c: Caller) => (await x.registry.toolsFor(c)).tools;

  const handle = async (c: Caller, m: any): Promise<any> => {
    const ok = (result: unknown) => ({ jsonrpc: "2.0", id: m.id, result });
    const fail = (code: number, message: string) => ({ jsonrpc: "2.0", id: m.id, error: { code, message } });
    switch (m?.method) {
      case "initialize":
        return ok({ protocolVersion: typeof m.params?.protocolVersion === "string" ? m.params.protocolVersion : "2025-06-18", capabilities: { tools: { listChanged: false } },
          serverInfo: { name: "faith", title: x.name(), version: "0.3.0" },
          instructions: `${x.name()} is a family's assistant. Its tools act in the view of the token you use: a household token sees shared things only. Changes from the household view wait for a family member's approval.` });
      case "ping": return ok({});
      case "tools/list": {
        const tools = await toolsFor(c);
        return ok({ tools: [ASK, ...tools.map((t) => ({ name: t.name, description: t.description + (t.approval ? " (A family member approves this first.)" : ""), inputSchema: t.parameters,
          annotations: { readOnlyHint: !t.write, ...(t.confirm && !t.edit ? { destructiveHint: true } : {}) } }))] });
      }
      case "tools/call": {
        const name = String(m.params?.name || ""), args = m.params?.arguments ?? {};
        const text = (v: unknown) => (typeof v === "string" ? v : JSON.stringify(v));
        try {
          if (name === "faith_ask") {
            const q = String(args?.question || "").trim();
            if (!q) return ok({ content: [{ type: "text", text: "Ask something." }], isError: true });
            const r = await x.agent.turn({ caller: c, text: q });
            return ok({ content: [{ type: "text", text: r.text }] });
          }
          if (!(await toolsFor(c)).some((t) => t.name === name))
            return ok({ content: [{ type: "text", text: `${name} isn't offered on this FAITH link. Check the link's ?connectors=, ?skip= or ?skip_tools=.` }], isError: true });
          const r = await x.agent.runTool(c, name, args);
          const out: any = r.out;
          return ok({ content: [{ type: "text", text: text(out) }], ...(out && typeof out === "object" && !Array.isArray(out) ? { structuredContent: out } : {}), isError: !!(out && typeof out === "object" && "error" in out) });
        } catch (e: any) { return ok({ content: [{ type: "text", text: e.message }], isError: true }); }
      }
      default: return fail(-32601, `FAITH doesn't do ${m?.method}.`);
    }
  };

  app.post("/mcp", async (req, reply) => {
    const c0 = who(req), p = { ...pickOf(req), own: c0.mcpTools === "own" }, c = linked(c0, p), body: any = req.body;
    const msgs = Array.isArray(body) ? body : [body];
    const answers = (await Promise.all(msgs.filter((m) => m && m.id !== undefined).map((m) => handle(c, m))));
    if (!answers.length) return reply.status(202).send();
    return Array.isArray(body) ? answers : answers[0];
  });
  // No server-to-client stream: FAITH answers every request directly.
  app.get("/mcp", async (_req, reply) => reply.status(405).header("Allow", "POST").send({ error: "POST JSON-RPC to /mcp." }));
}
