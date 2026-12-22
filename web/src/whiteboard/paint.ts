// The family whiteboard's drawing, shared by FAITH's web app and the Home Assistant home card.
// Lines are points 0-1000 (x, y, x, y...) and a width relative to 1000, so every screen matches.
export type Stroke = { c: string; w: number; p: number[] };

/** Draw lines on a canvas sized to its box (points 0-1000, width relative to 1000). */
export function paint(cv: HTMLCanvasElement, strokes: Stroke[], live?: Stroke | null) {
  const r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
  const W = Math.max(1, Math.round(r.width * dpr)), H = Math.max(1, Math.round(r.height * dpr));
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const g = cv.getContext("2d")!;
  g.clearRect(0, 0, W, H);
  g.lineCap = "round"; g.lineJoin = "round";
  for (const s of live ? [...strokes, live] : strokes) {
    g.globalCompositeOperation = s.c === "erase" ? "destination-out" : "source-over";
    g.strokeStyle = s.c === "erase" ? "#000" : s.c;
    g.lineWidth = Math.max(1, (s.w * W) / 1000);
    g.beginPath();
    g.moveTo((s.p[0] * W) / 1000, (s.p[1] * H) / 1000);
    if (s.p.length === 2) g.lineTo((s.p[0] * W) / 1000 + 0.1, (s.p[1] * H) / 1000);
    for (let i = 2; i < s.p.length; i += 2) g.lineTo((s.p[i] * W) / 1000, (s.p[i + 1] * H) / 1000);
    g.stroke();
  }
  g.globalCompositeOperation = "source-over";
}


/** Where a pointer is on the board, as 0-1000 points. */
export function toPoint(cv: HTMLCanvasElement, x: number, y: number): [number, number] {
  const r = cv.getBoundingClientRect(), k = (v: number) => Math.max(0, Math.min(1000, Math.round(v)));
  return [k(((x - r.left) / r.width) * 1000), k(((y - r.top) / r.height) * 1000)];
}
