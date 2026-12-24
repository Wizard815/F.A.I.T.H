/** The emblem's colours and one low-poly bee, shared by the hive and the bees out on a task. */

export const PALETTE = {
  dark: {
    edge: [244, 214, 140], edgeBack: [176, 132, 62], face: [226, 178, 88], thread: [238, 206, 140], spark: [255, 236, 180],
    ringHi: [246, 216, 132], ringLo: [128, 92, 38], glow: [232, 166, 58],
    bee: [[232, 184, 82], [246, 212, 128], [196, 146, 58]], stripe: [46, 30, 18], head: [52, 34, 20], wing: [255, 242, 214], core: [255, 222, 140],
  },
  light: {
    edge: [112, 74, 20], edgeBack: [168, 130, 76], face: [176, 128, 44], thread: [104, 70, 36], spark: [204, 136, 26],
    ringHi: [176, 122, 30], ringLo: [138, 104, 60], glow: [222, 170, 80],
    bee: [[214, 160, 60], [236, 192, 102], [176, 124, 40]], stripe: [52, 34, 20], head: [58, 38, 22], wing: [255, 248, 230], core: [214, 156, 50],
  },
} as const;
export type Pal = (typeof PALETTE)["dark"];
export const rgba = (c: readonly number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a))})`;

/** One low-poly bee seen from above, facing +x in its own space. */
export function drawBee(ctx: CanvasRenderingContext2D, x: number, y: number, k: number, ang: number, flap: number, alpha: number, pal: Pal) {
  ctx.save();
  ctx.translate(x, y); ctx.rotate(ang); ctx.scale(k, k);
  ctx.globalAlpha = alpha;
  const poly = (pts: number[][]) => { ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); };
  // stinger
  ctx.fillStyle = rgba(pal.head, 1); poly([[-1.02, -0.08], [-1.28, 0], [-1.02, 0.08]]); ctx.fill();
  // abdomen and thorax as facets
  const body = [[-1.05, 0], [-0.78, -0.4], [-0.2, -0.5], [0.28, -0.36], [0.46, 0], [0.28, 0.36], [-0.2, 0.5], [-0.78, 0.4]];
  const c = [-0.3, 0];
  for (let i = 0; i < body.length; i++) { ctx.fillStyle = rgba(pal.bee[i % 3], 1); poly([c, body[i], body[(i + 1) % body.length]]); ctx.fill(); }
  ctx.save(); poly(body); ctx.clip();
  ctx.fillStyle = rgba(pal.stripe, 0.92);
  poly([[-0.26, -0.6], [-0.44, -0.6], [-0.5, 0.6], [-0.32, 0.6]]); ctx.fill();
  poly([[-0.64, -0.6], [-0.8, -0.6], [-0.86, 0.6], [-0.7, 0.6]]); ctx.fill();
  ctx.restore();
  // head, eyes, feelers
  ctx.fillStyle = rgba(pal.head, 1); poly([[0.42, 0], [0.58, -0.27], [0.86, -0.2], [0.95, 0], [0.86, 0.2], [0.58, 0.27]]); ctx.fill();
  ctx.fillStyle = rgba(pal.bee[1], 0.9); poly([[0.7, -0.2], [0.84, -0.14], [0.74, -0.08]]); ctx.fill(); poly([[0.7, 0.2], [0.84, 0.14], [0.74, 0.08]]); ctx.fill();
  ctx.strokeStyle = rgba(pal.head, 1); ctx.lineWidth = 0.06; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(0.9, -0.1); ctx.lineTo(1.08, -0.2); ctx.lineTo(1.2, -0.4); ctx.moveTo(0.9, 0.1); ctx.lineTo(1.08, 0.2); ctx.lineTo(1.2, 0.4); ctx.stroke();
  // wings (the span beats)
  for (const side of [-1, 1]) {
    const f = side * flap;
    const wing = [[0.22, 0.16 * side], [0.05, 1.08 * f], [-0.5, 0.92 * f], [-0.22, 0.24 * side]];
    ctx.fillStyle = rgba(pal.wing, 0.38); poly(wing); ctx.fill();
    ctx.strokeStyle = rgba(pal.bee[1], 0.85); ctx.lineWidth = 0.04; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0.05, 0.2 * side); ctx.lineTo(-0.22, 0.95 * f); ctx.stroke();
  }
  ctx.restore();
}
