import type { FastifyInstance, FastifyRequest } from "fastify";
import type { Caller } from "../scope.js";
import type { Board } from "../board/board.js";
import type { Approvals } from "../approvals.js";
import { Widgets, WidgetError } from "../widgets/widgets.js";

type Ctx = {
  widgets: Widgets; board: Board; approvals: Approvals;
  need: (req: FastifyRequest) => Caller;
  needAdmin: (req: FastifyRequest) => Caller;
};

/** Home screen widgets (docs/widgets.md). Any signed-in app reads its own
 *  filled widgets; only an admin installs or removes them (Hermes Studio sends
 *  them with an admin's app token). */
export function registerWidgetRoutes(app: FastifyInstance, x: Ctx) {
  const { widgets, board, approvals } = x;
  const fail = (e: unknown) => { if (e instanceof WidgetError) { const err: any = new Error(e.message); err.statusCode = e.status; throw err; } throw e; };

  app.get("/api/widgets", async (req) => {
    const c = x.need(req);
    return {
      widgets: await widgets.shown(c, {
        board: (who) => board.view(who),
        approvals: (who) => {
          if (!approvals.canApprove(who)) return { count: 0, requests: [] };
          const list = approvals.list();
          return { count: list.length, requests: list.slice(0, 8).map((r) => ({ summary: r.summary })) };
        },
      }),
    };
  });

  app.get("/api/admin/widgets", async (req) => { x.needAdmin(req); return { widgets: widgets.packs() }; });
  app.put("/api/admin/widgets/:id", async (req) => {
    x.needAdmin(req);
    try { return widgets.put({ ...((req.body as object) || {}), id: (req.params as any).id }); } catch (e) { return fail(e); }
  });
  app.delete("/api/admin/widgets/:id", async (req) => {
    x.needAdmin(req);
    if (!widgets.remove(String((req.params as any).id))) { const err: any = new Error("No widget with that id."); err.statusCode = 404; throw err; }
    return { ok: true };
  });
}
