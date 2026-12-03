import type { FastifyInstance, FastifyRequest } from "fastify";
import { AuthError } from "../auth/sessions.js";
import type { Registry } from "../connectors/registry.js";
import type { RemoteReply } from "../connectors/remote.js";

/** The two calls a remote (faith-remote on another PC) makes, with its link
 *  token: ask for work (a long poll), and answer it. Plus the admin's list. */
export function registerRemoteRoutes(app: FastifyInstance, ctx: { registry: Registry; needAdmin: (req: FastifyRequest) => unknown }) {
  const hub = ctx.registry.remotes;
  const link = (req: FastifyRequest) => {
    const h = String(req.headers.authorization || "");
    const id = hub.linkOf(/^Bearer\s+/i.test(h) ? h.replace(/^Bearer\s+/i, "").trim() : undefined);
    if (!id) throw new AuthError(401, "That isn't a remote's link token. It must match the link_token_env of a remote connector in faith.yaml.");
    return id;
  };

  app.get("/api/remote/poll", async (req, reply) => {
    const id = link(req);
    const ctl = new AbortController();
    req.raw.on("close", () => ctl.abort());
    const call = await hub.poll(id, String(req.headers["x-faith-remote-version"] || "") || undefined, ctl.signal);
    if (!call) return reply.status(204).send();
    return call;
  });

  app.post("/api/remote/result/:id", { bodyLimit: 4_000_000 }, async (req, reply) => {
    const id = link(req), b = (req.body || {}) as RemoteReply;
    const r: RemoteReply = { ok: !!b.ok, error: b.error ? String(b.error) : undefined, tools: Array.isArray(b.tools) ? b.tools : undefined, result: b.result && typeof b.result === "object" ? b.result : undefined };
    if (!hub.answer(id, (req.params as any).id, r)) return reply.status(404).send({ error: "Nobody is waiting for that call any more." });
    return { ok: true };
  });

  app.get("/api/admin/remotes", async (req) => { ctx.needAdmin(req); return hub.status(); });
}
