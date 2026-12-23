/** Bees out on a task. One leaves its place in the hive, flies off the edge of the screen, and
 *  comes back in when the answer is ready. The emblem's own canvas is too small for that, so they
 *  fly on a see-through canvas over the whole page, there only while a bee is in the air. It never
 *  takes a touch. The sums are in flight-math.ts. */

import { PALETTE, type Pal, drawBee, rgba } from "./bee";
import { type Home, type Screen, comeHome, exitDistance, flown, speed } from "./flight-math";

/** The hive a bee belongs to: an emblem on the page. */
export type Nest = {
  tone: "dark" | "light";
  leave(): number | undefined;
  back(n: number): void;
  place(n: number): { x: number; y: number; k: number } | undefined;
};
type Bee = { nest: Nest; n: number; ang: number; turn: 1 | -1; start: number; home?: Home };

const TAU = Math.PI * 2, GOLDEN = 2.39996;
let bees: Bee[] = [], sent = 0, sky: HTMLCanvasElement | undefined, raf = 0, dirty: [number, number, number, number][] = [];
const now = () => performance.now() / 1000;
const view = (): Screen => ({ w: innerWidth, h: innerHeight });
/** Out in the open a bee is this big, however small the emblem is. */
const size = (s: Screen) => Math.max(11, Math.min(24, Math.min(s.w, s.h) * 0.02));
const sway = (s: Screen) => Math.min(s.w, s.h) * 0.018;
const margin = (s: Screen) => size(s) * 1.4 + sway(s);

export function sendBee(nest: Nest, after = 0) {
  if (document.hidden) return;
  const n = nest.leave();
  if (n === undefined) return;
  const i = sent++;
  // The golden angle keeps one bee's way out clear of the last one's.
  bees.push({ nest, n, ang: -0.9 + i * GOLDEN, turn: i % 2 ? -1 : 1, start: now() + after });
  if (!raf) raf = requestAnimationFrame(frame);
}

/** The answer is ready: every bee of this hive that's out comes home. */
export function callHome(nest: Nest) {
  const mine = bees.filter((b) => b.nest === nest && !b.home), s = view();
  const from = mine.length ? nest.place(mine[0].n) : undefined;
  if (!from) { mine.forEach(drop); return; }
  comeHome(mine, now(), from.x, from.y, s, margin(s)).forEach((h, i) => { mine[i].home = h; });
  if (!raf) raf = requestAnimationFrame(frame);
}

/** The emblem is gone: so are its bees. */
export function forget(nest: Nest) { bees.filter((b) => b.nest === nest).forEach(drop); }
function drop(b: Bee) { bees = bees.filter((x) => x !== b); b.nest.back(b.n); }

function frame() {
  raf = 0;
  const s = view(), t = now(), ctx = canvas(s).getContext("2d")!, v = speed(s), big = size(s), swing = sway(s), wave = Math.hypot(s.w, s.h) * 0.24;
  for (const [x, y, w, h] of dirty) ctx.clearRect(x, y, w, h);
  dirty = [];
  let flying = false;
  for (const b of [...bees]) {
    const o = b.nest.place(b.n);
    if (!o || (b.home && t >= b.home.land)) { drop(b); continue; }
    const edge = exitDistance(o.x, o.y, b.ang, s, margin(s)), out = flown(t - b.start, v) < edge;
    if (!out && !b.home) continue;                              // out of sight, until the answer
    flying = true;
    if (t < b.start) continue;
    const ang = out ? b.ang : b.home!.ang, far = out ? edge : exitDistance(o.x, o.y, ang, s, margin(s));
    const dist = (at: number) => (out ? flown(at - b.start, v) : flown(b.home!.land - at, b.home!.v));
    const pos = (at: number) => {
      const r = dist(at), side = swing * Math.sin((TAU * r) / wave) * Math.min(1, r / (swing * 4));
      return [o.x + r * Math.cos(ang) - side * Math.sin(ang), o.y + r * Math.sin(ang) + side * Math.cos(ang), r];
    };
    const [x, y, r] = pos(t);
    if (r >= far) continue;                                     // called, but not back in sight yet
    const [nx, ny] = pos(t + 0.02), pal = PALETTE[b.nest.tone] as Pal;
    const k = o.k + (big - o.k) * Math.min(1, r / (big * 5));    // grows as it leaves the emblem
    let x0 = x - k * 1.6, y0 = y - k * 1.6, x1 = x + k * 1.6, y1 = y + k * 1.6;
    for (let i = 1; i <= 10; i++) {
      const at = t - i * 0.035;
      if (out && at < b.start) break;
      const [tx, ty] = pos(at), d = Math.max(1, k * 0.11 * (1 - i / 14));
      ctx.fillStyle = rgba(pal.spark, 0.7 * (1 - i / 11));
      ctx.beginPath(); ctx.arc(tx, ty, d, 0, TAU); ctx.fill();
      x0 = Math.min(x0, tx - 3); y0 = Math.min(y0, ty - 3); x1 = Math.max(x1, tx + 3); y1 = Math.max(y1, ty + 3);
    }
    drawBee(ctx, x, y, k, Math.atan2(ny - y, nx - x), 0.35 + 0.65 * Math.abs(Math.sin(t * 30 + b.n)), 1, pal);
    dirty.push([Math.floor(x0) - 1, Math.floor(y0) - 1, Math.ceil(x1 - x0) + 3, Math.ceil(y1 - y0) + 3]);
  }
  if (flying) raf = requestAnimationFrame(frame);
  else { sky?.remove(); sky = undefined; dirty = []; }          // nothing in sight: nothing to draw, nothing on the page
}

function canvas(s: Screen) {
  const dpr = Math.min(2, devicePixelRatio || 1), w = Math.round(s.w * dpr), h = Math.round(s.h * dpr);
  if (!sky) {
    sky = document.createElement("canvas");
    sky.setAttribute("aria-hidden", "true");
    sky.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483000";
    document.body.append(sky);
  }
  if (sky.width !== w || sky.height !== h) { sky.width = w; sky.height = h; sky.getContext("2d")!.scale(dpr, dpr); }
  return sky;
}
