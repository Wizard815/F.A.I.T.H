// Authentik header sign-in. Behind the gated reverse proxy, NPM passes who
// Authentik signed in as X-authentik-* headers plus a shared secret,
// X-Authentik-Gate. With FAITH_AUTHENTIK_GATE_SECRET set, a browser with no
// FAITH session gets a normal personal session for the matching person.
//
// - The person is matched by `authentik:` in people (else the same id). Nobody
//   is created this way.
// - FAITH's role stays. The Authentik group must be at least as high as the
//   person's FAITH role (a kid's Authentik login never opens an admin), else no
//   sign-in. The house tiers count too: `admin` up to admin, `household` and
//   `family` up to parent (a kid keeps their kid role from FAITH's people list).
//   `friends` and `guests` never open FAITH.
// - Never on a paired family screen (the hub keeps its PIN / face sign-in).
import { timingSafeEqual } from "node:crypto";
import type { Config, Person, Role } from "../config.js";

const RANK: Record<Role, number> = { "kid-lite": 0, "kid-pro": 1, parent: 2, admin: 3 };
// Authentik group -> the highest FAITH role it can open. The tier names are the
// house's (shared with Cloudflare Access); the role names are FAITH's own.
const CEILING: Record<string, number> = { ...RANK, household: RANK.parent, family: RANK.parent };

export type AuthentikHeaders = Record<string, string | string[] | undefined>;

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

function same(a: string, b: string) {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** The FAITH person the proxy vouches for, or null. */
export function authentikPerson(cfg: Config, secret: string | undefined, h: AuthentikHeaders): Person | null {
  if (!secret) return null;
  const gate = one(h["x-authentik-gate"]);
  if (!gate || !same(gate, secret)) return null;
  const user = one(h["x-authentik-username"]).trim().toLowerCase();
  if (!user) return null;
  const p = cfg.people.find((x) => (x.authentik ?? x.id).toLowerCase() === user);
  if (!p) return null;
  const groups = one(h["x-authentik-groups"]).split("|").map((g) => g.trim().toLowerCase());
  const best = Math.max(-1, ...groups.filter((g) => Object.hasOwn(CEILING, g)).map((g) => CEILING[g]));
  return best >= RANK[p.role] ? p : null;
}
