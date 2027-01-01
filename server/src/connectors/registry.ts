import { anyGlob, isKid, KID_NEVER_TOOLS, type Config } from "../config.js";
import { policyOf, type Caller } from "../scope.js";
import { Hermes } from "./hermes.js";
import { HomeAssistant } from "./homeassistant.js";
import { Homebox } from "./homebox.js";
import { McpConnector } from "./mcp.js";
import { Immich } from "./immich.js";
import { Mealie } from "./mealie.js";
import { Remotes, RemoteToolsConnector } from "./remote.js";
import { Studio } from "./studio.js";
import { WebSearch } from "./web.js";
import type { Connector, Tool } from "./types.js";

export type ToolSet = { tools: Tool[]; sources: string[]; problems: string[] };

/** All configured sources, and the policy that decides which tools a caller gets:
 *   1. the connector must allow the caller's role (or "household"),
 *   2. the source must have a token for the caller's scope (no token, no tool),
 *   3. the role's deny list and write rules filter what's left.
 *  What a token can *see* is enforced by the backend, not here. */
/** Never on a guest screen, whatever roles.guest says (money, the house, photos, Hermes). */
const GUEST_NEVER_TOOLS = [...KID_NEVER_TOOLS, "hermes_*", "studio_*", "photos_*", "Hass*", "home_*", "inventory_*"];

export class Registry {
  connectors: Connector[] = [];
  ha?: HomeAssistant;
  /** FAITH's helpers on other PCs (faith-remote), which dial in. */
  remotes: Remotes;
  /** Add a connector that isn't in the config (FAITH's own tools). */
  add(c: Connector) { this.connectors.push(c); }

  constructor(private cfg: () => Config, env: NodeJS.ProcessEnv = process.env) {
    this.remotes = new Remotes(cfg, env);
    for (const c of cfg().connectors) {
      if (c.type === "remote") this.connectors.push(new RemoteToolsConnector(c, env, this.remotes));
      else if (c.type === "mcp") this.connectors.push(new McpConnector(c, env));
      else if (c.type === "homeassistant") { this.ha = new HomeAssistant(c, cfg, env); this.connectors.push(this.ha); }
      else if (c.type === "hermes") this.connectors.push(new Hermes(c, env));
      else if (c.type === "studio") this.connectors.push(new Studio(c, env));
      else if (c.type === "mealie") this.connectors.push(new Mealie(c, env));
      else if (c.type === "immich") this.connectors.push(new Immich(c, cfg, env));
      else if (c.type === "homebox") this.connectors.push(new Homebox(c, env));
    }
    if (WebSearch.on(cfg(), env) && !cfg().connectors.some((c) => c.id === "web")) this.connectors.push(new WebSearch(cfg, env));
  }

  /** A money app (Coinpile, Firefly) is connected, whoever may use it. */
  hasMoney() { return this.cfg().connectors.some((c) => /coinpile|firefly/i.test(c.id)); }
  allowedConnector(caller: Caller, id: string) {
    const cfg = this.cfg(), role = policyOf(caller);
    const c = cfg.connectors.find((x) => x.id === id);
    // A guest screen: only MCP sources named in roles.guest.connectors that have a token for that group.
    // Never FAITH's own tools, Home Assistant, photos or any other household source.
    if (caller.guest) return !!c && c.type === "mcp" && !!c.group_token_env && !!cfg.roles.guest.connectors?.includes(id);
    if (caller.link && ((caller.link.only && !caller.link.only.includes(id)) || caller.link.skip.includes(id))) return false; // the token or link leaves it out
    if (!c && id !== "faith" && id !== "board" && id !== "projects" && id !== "web") return false; // FAITH's own tools, always there
    if (c?.roles && !c.roles.includes(role)) return false;
    const pol = cfg.roles[role];
    return !pol.connectors || pol.connectors.includes(id);
  }

  /** Is this write offered to the caller's role (outright, or as a request to approve)? */
  writeAllowed(caller: Caller, name: string) {
    const pol = this.cfg().roles[policyOf(caller)];
    return pol.writes === "allow" || pol.writes === "approve" || (pol.writes === "allowlist" && (anyGlob(pol.allow_writes, name) || anyGlob(pol.approve_writes, name)));
  }

  /** Household changes wait for approval, unless a known grown-up asked
   *  (e.g. a parent writing in the family chat): they are the approver.
   *  A kid's approve_writes (kid-lite's shopping list) wait for a parent too. */
  needsApproval(caller: Caller, name: string) {
    const cfg = this.cfg(), pol = cfg.roles[policyOf(caller)];
    if (pol.writes === "allowlist") return !anyGlob(pol.allow_writes, name) && anyGlob(pol.approve_writes, name);
    if (pol.writes !== "approve" || anyGlob(pol.approve_skip, name)) return false;
    return !(caller.speaker && cfg.approvals.approvers.includes(caller.speaker.role));
  }

  /** The wiki's memory_log with the household's token, for the house line FAITH writes herself.
   *  Roles don't apply (it's never offered to a model or a screen), so shared screens can stay
   *  without any wiki tool. Only ever the household token. */
  async houseNoteTool(): Promise<Tool | undefined> {
    const c: Caller = { scope: { kind: "household" }, channel: "routine", label: "house summary" };
    for (const k of this.connectors) {
      if (!this.cfg().connectors.some((x) => x.id === k.id && x.type === "mcp")) continue;
      try {
        const t = (await k.tools(c)).find((x) => /(^|_)memory_log$/.test(x.name));
        if (t) return { ...t, approval: false };
      } catch (e: any) { console.warn(`${k.id}: ${e.message}`); }
    }
    return undefined;
  }

  async toolsFor(caller: Caller): Promise<ToolSet> {
    const pol = this.cfg().roles[policyOf(caller)], kid = isKid(policyOf(caller));
    const out: Tool[] = [], sources: string[] = [], problems: string[] = [];
    await Promise.all(this.connectors.map(async (c) => {
      if (!this.allowedConnector(caller, c.id)) return;
      try {
        const ts = await c.tools(caller);
        if (ts.length) sources.push(c.id);
        for (const t of ts) {
          if (anyGlob(pol.deny_tools, t.name)) continue;
          if (caller.link && ((caller.link.own && t.passedOn) || anyGlob(caller.link.skipTools, t.name.toLowerCase()))) continue; // left out by the token or link
          if (kid && anyGlob(KID_NEVER_TOOLS, t.name)) continue;   // money: never for a kid, whatever roles: says
          if (t.write && !this.writeAllowed(caller, t.name)) continue;
          // A throwaway thread only looks things up: a change (or a note to the wiki, or a
          // question to Hermes, which remembers) would outlive it.
          if (t.write && caller.work?.throwaway) continue;
          if (caller.guest && (t.write || anyGlob(GUEST_NEVER_TOOLS, t.name))) continue;  // guests only look, whatever roles: says
          out.push(t.write && !t.selfApproves && this.needsApproval(caller, t.name) ? { ...t, approval: true } : t);
        }
      } catch (e: any) { problems.push(`${c.id}: ${e.message}`); }
    }));
    // Stable order (connector order from the config, then the server's order) keeps prompts cacheable.
    const order = new Map(this.connectors.map((c, i) => [c.id, i]));
    out.sort((a, b) => (order.get(a.connector)! - order.get(b.connector)!));
    const seen = new Set<string>();
    return { tools: out.filter((t) => (seen.has(t.name) ? false : (seen.add(t.name), true))), sources: sources.sort((a, b) => order.get(a)! - order.get(b)!), problems };
  }

  describe(ids: string[]) { return this.connectors.filter((c) => ids.includes(c.id)).map((c) => `- ${c.describe()}`).join("\n"); }
}
