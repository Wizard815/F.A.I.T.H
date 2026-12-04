import { BlockList, isIP } from "node:net";
import type { FastifyRequest } from "fastify";

/** The wall's network fence (wall.nets, docs/wall.md). Idea from NetworkChuck's The Burrow (MIT):
 *  the shared kitchen screen needs no sign-in, so it only works from home. Every address a request
 *  came through must be in the list: the connection itself, each X-Forwarded-For hop, and, for the
 *  HA cards, the browser's address that the integration passes on. A tunnel (Cloudflare) is refused. */
const LAN: [string, number, "ipv4" | "ipv6"][] = [
  ["127.0.0.0", 8, "ipv4"], ["10.0.0.0", 8, "ipv4"], ["172.16.0.0", 12, "ipv4"], ["192.168.0.0", 16, "ipv4"], ["169.254.0.0", 16, "ipv4"],
  ["::1", 128, "ipv6"], ["fc00::", 7, "ipv6"], ["fe80::", 10, "ipv6"],
];

export function netList(nets: string[]) {
  const b = new BlockList();
  for (const n of nets) {
    if (n === "lan") { for (const [a, p, t] of LAN) b.addSubnet(a, p, t); continue; }
    const [addr, bits] = n.split("/"), t = isIP(addr) === 6 ? "ipv6" : "ipv4";
    if (!isIP(addr)) continue;
    if (bits === undefined) b.addAddress(addr, t); else b.addSubnet(addr, Number(bits), t);
  }
  return b;
}

const plain = (ip: string) => ip.trim().replace(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/i, "$1").replace(/^\[|\]$/g, "");
export function inNets(list: BlockList, ip: string) {
  const a = plain(ip), t = isIP(a);
  return t === 4 ? list.check(a, "ipv4") : t === 6 ? list.check(a, "ipv6") : false;
}

/** Why this request is outside the fence, or null. `browser`: the address HA saw for the card. */
export function outside(nets: string[], req: FastifyRequest, browser?: string): string | null {
  if (!nets.length) return null;
  const h = req.headers;
  if (h["cf-connecting-ip"] || h["true-client-ip"]) return "it came through a tunnel";
  const list = netList(nets);
  const hops = [String(req.socket.remoteAddress || ""), ...String(h["x-forwarded-for"] || "").split(",").filter((s) => s.trim()), ...(browser ? [browser] : [])];
  const bad = hops.find((ip) => !inNets(list, ip));
  return bad ? `${plain(bad)} isn't on the home network` : null;
}
