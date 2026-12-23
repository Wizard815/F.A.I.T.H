/** The sums behind a bee's flight: how far the edge of the screen is the way it's heading,
 *  how long that takes, and when each bee must turn for home so they all land together.
 *  No drawing and no DOM here, so it can be tested. Pixels, seconds and radians. */

export type Screen = { w: number; h: number };

/** Seconds it takes to get up to speed; landing is the same, backwards. */
const RAMP = 0.35;
/** The least time spent out of sight before turning round, and the gap between two landings. */
export const TURNAROUND = 0.3, LANDING_GAP = 0.12;
/** FAITH starts talking about this long after the answer is there: bees hurry home to land by then,
 *  at up to this many times their speed on the way out. */
export const TALKS_AFTER = 0.9, HURRY = 2.2;

/** Flying speed: just over half the screen's diagonal a second, so it looks the same on a phone and a wall tablet. */
export const speed = (s: Screen) => 0.55 * Math.hypot(s.w, s.h);

/** From (x, y) heading `ang`, how far until it's `margin` past the edge of the screen. */
export function exitDistance(x: number, y: number, ang: number, s: Screen, margin: number) {
  const c = Math.cos(ang), n = Math.sin(ang);
  const across = c > 1e-9 ? (s.w + margin - x) / c : c < -1e-9 ? (-margin - x) / c : Infinity;
  const down = n > 1e-9 ? (s.h + margin - y) / n : n < -1e-9 ? (-margin - y) / n : Infinity;
  return Math.max(0, Math.min(across, down));
}

/** How far a bee has flown `t` seconds after taking off: a soft start, then a steady speed. */
export const flown = (t: number, v: number) => (t <= 0 ? 0 : v * (t - RAMP * (1 - Math.exp(-t / RAMP))));

/** How long `distance` takes from a standstill (the other way round of `flown`). */
export function flightTime(distance: number, v: number) {
  if (distance <= 0) return 0;
  let lo = 0, hi = distance / v + RAMP;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (flown(m, v) < distance) lo = m; else hi = m; }
  return hi;
}

export type Out = { ang: number; turn: 1 | -1; start: number };
export type Home = { ang: number; land: number; v: number };

/** The answer is ready at `now`: which way each bee comes back in, and when it lands.
 *  Out of sight a bee keeps circling the screen at its own speed, so a quick answer brings it back
 *  close to where it left and a slow one further round. One that hasn't left yet leaves first.
 *  Each takes the speed that lands it as FAITH starts talking, or flies as fast as it may if that's
 *  too soon, and they land one right after the other. */
export function comeHome(bees: Out[], now: number, x: number, y: number, s: Screen, margin: number): Home[] {
  const v = speed(s), round = v / (Math.hypot(s.w, s.h) / 2);
  const plan = bees.map((b, i) => {
    const gone = b.start + flightTime(exitDistance(x, y, b.ang, s, margin), v);
    const turnAt = Math.max(now, gone + TURNAROUND);
    const ang = b.ang + b.turn * round * (turnAt - gone);
    const far = exitDistance(x, y, ang, s, margin);
    return { i, ang, turnAt, far, easy: turnAt + flightTime(far, v), soonest: turnAt + flightTime(far, v * HURRY) };
  });
  const first = Math.max(...plan.map((p) => p.soonest), Math.min(now + TALKS_AFTER, Math.max(...plan.map((p) => p.easy))));
  const out: Home[] = [];
  [...plan].sort((a, b) => a.easy - b.easy).forEach((p, n) => {
    const land = first + n * LANDING_GAP;
    let lo = v, hi = v * HURRY;   // the slowest speed that still gets it there in time
    if (p.easy <= land) hi = v;
    else for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (p.turnAt + flightTime(p.far, m) > land) lo = m; else hi = m; }
    out[p.i] = { ang: p.ang, land, v: hi };
  });
  return out;
}
