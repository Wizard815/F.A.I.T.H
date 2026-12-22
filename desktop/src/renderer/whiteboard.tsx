// The family whiteboard on the Board tab: a small panel that shows the board, and a full-screen
// view to draw on with a finger, pen or mouse. FAITH decides which board this screen or person
// gets (server/src/whiteboard.ts); lines are stored as points 0-1000 so every screen size matches.
import { useCallback, useEffect, useRef, useState } from "react";
import { Eraser, Maximize2, PenLine, RotateCcw, Trash2, Undo2, X } from "lucide-react";
import { Card, ErrorText, cn } from "@web/ui";
import type { Stroke, WhiteboardView } from "../shared";
import { api, msg } from "./talk";

type Board = WhiteboardView["board"] & { strokes: Stroke[] };
const PENS: [string, string][] = [["#1f2937", "Black"], ["#b91c1c", "Red"], ["#1d4ed8", "Blue"], ["#15803d", "Green"], ["#a16207", "Brown"], ["#7c3aed", "Purple"]];
const SIZES: [number, string][] = [[4, "Thin"], [10, "Thick"]];

/** Keeps a board fresh: polls every few seconds, asking only whether it changed. */
function useBoard(pick?: string) {
  const [view, setView] = useState<{ boards: WhiteboardView["boards"]; board: Board } | null>(null);
  const [err, setErr] = useState("");
  const ver = useRef<number | undefined>(undefined), which = useRef<string | undefined>(undefined);
  const load = useCallback(async (fresh = false) => {
    if (!api.whiteboard) return;
    try {
      const same = !fresh && which.current === pick;
      const d = await api.whiteboard(pick, same ? ver.current : undefined);
      setErr("");
      if (d.board.unchanged) return;
      ver.current = d.board.version; which.current = pick;
      setView({ boards: d.boards, board: { ...d.board, strokes: d.board.strokes ?? [] } });
    } catch (e) { setErr(msg(e)); }
  }, [pick]);
  useEffect(() => {
    void load(true);
    const i = setInterval(() => { if (!document.hidden) void load(); }, 4000);
    return () => clearInterval(i);
  }, [load]);
  return { view, setView, err, setErr, load, ver };
}

/** Draw lines on a canvas sized to its box (points 0-1000, width relative to 1000). */
function paint(cv: HTMLCanvasElement, strokes: Stroke[], live?: Stroke | null) {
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

function Canvas({ strokes, draw, label }: { strokes: Stroke[]; draw?: { pen: string; size: number; onLine: (s: Stroke) => void }; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null), live = useRef<Stroke | null>(null);
  const redraw = useCallback(() => { if (ref.current) paint(ref.current, strokes, live.current); }, [strokes]);
  useEffect(() => {
    redraw();
    const o = new ResizeObserver(redraw); if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, [redraw]);
  const at = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    const k = (v: number) => Math.max(0, Math.min(1000, Math.round(v)));
    return [k(((e.clientX - r.left) / r.width) * 1000), k(((e.clientY - r.top) / r.height) * 1000)];
  };
  const handlers = draw ? {
    onPointerDown: (e: React.PointerEvent) => { e.currentTarget.setPointerCapture(e.pointerId); live.current = { c: draw.pen, w: draw.pen === "erase" ? draw.size * 3 : draw.size, p: at(e) }; redraw(); },
    onPointerMove: (e: React.PointerEvent) => {
      const l = live.current; if (!l) return;
      const [x, y] = at(e), n = l.p.length;
      if (Math.abs(x - l.p[n - 2]) + Math.abs(y - l.p[n - 1]) < 3 || n >= 8000) return;
      l.p.push(x, y); redraw();
    },
    onPointerUp: () => { const l = live.current; live.current = null; if (l) draw.onLine(l); },
    onPointerCancel: () => { live.current = null; redraw(); },
  } : {};
  return <canvas ref={ref} className={cn("h-full w-full rounded-input bg-white", draw && "cursor-crosshair touch-none")} role="img" aria-label={label} {...handlers} />;
}

/** The panel on the Board tab. Hidden where the app has no whiteboard (the desktop app). */
export function WhiteboardCard() {
  const [open, setOpen] = useState(false), [pick, setPick] = useState<string | undefined>();
  const b = useBoard(pick);
  if (!api.whiteboard || (b.err && !b.view)) return null;   // not for this caller (e.g. a token)
  const board = b.view?.board;
  return (
    <>
      <Card icon={<PenLine size={18} />} title={board && b.view!.boards.length > 1 ? `Whiteboard: ${board.name}` : "Whiteboard"}
        action={<button className="btn-soft min-h-[44px] px-3 text-[14px]" onClick={() => setOpen(true)}><Maximize2 size={15} />Draw</button>}>
        <button className="block aspect-[4/3] w-full overflow-hidden rounded-input border border-border" onClick={() => setOpen(true)} aria-label="Open the whiteboard to draw">
          {board ? <Canvas strokes={board.strokes} label={board.strokes.length ? `The whiteboard, ${board.strokes.length} lines` : "The whiteboard, empty"} /> : null}
        </button>
        {board && !board.strokes.length && <p className="mt-2 text-[13px] text-muted">Empty. Tap it to draw or write something for everyone.</p>}
      </Card>
      {open && <Big b={b} pick={pick} setPick={setPick} onClose={() => setOpen(false)} />}
    </>
  );
}

function Big({ b, pick, setPick, onClose }: { b: ReturnType<typeof useBoard>; pick?: string; setPick: (id: string) => void; onClose: () => void }) {
  const [pen, setPen] = useState(PENS[0][0]), [size, setSize] = useState(SIZES[0][0]), [status, setStatus] = useState("");
  const board = b.view?.board;
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && onClose(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [onClose]);
  const act = async (op: "undo" | "clear" | "restore", done: string) => {
    if (!board) return;
    try { await api.whiteboardDo!(op, board.id); setStatus(done); await b.load(true); } catch (e) { setStatus(msg(e)); }
  };
  const onLine = async (s: Stroke) => {
    if (!board) return;
    // Shown at once; FAITH keeps it. If it's refused, the next look at the board takes it off again.
    b.setView((v) => (v ? { ...v, board: { ...v.board, strokes: [...v.board.strokes, s] } } : v));
    try { const r = await api.whiteboardDo!("strokes", board.id, s); b.ver.current = r.version; } catch (e) { setStatus(msg(e)); await b.load(true); }
  };
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-background" role="dialog" aria-modal="true" aria-label="Whiteboard">
      <div className="flex flex-wrap items-center gap-2 border-b border-border px-3 py-2">
        <h2 className="mr-2 font-serif text-[20px] font-semibold">Whiteboard</h2>
        {b.view && b.view.boards.length > 1 && (
          <select className="field w-auto min-w-[140px] py-1.5" aria-label="Which whiteboard" value={pick ?? b.view.board.id} onChange={(e) => setPick(e.target.value)}>
            {b.view.boards.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select>
        )}
        <div className="flex items-center gap-1" role="radiogroup" aria-label="Pen">
          {PENS.map(([c, name]) => (
            <button key={c} role="radio" aria-checked={pen === c} aria-label={name} onClick={() => setPen(c)}
              className={cn("grid h-11 w-11 place-items-center rounded-full border-2", pen === c ? "border-primary" : "border-transparent")}>
              <span className="h-7 w-7 rounded-full" style={{ background: c }} />
            </button>
          ))}
          <button role="radio" aria-checked={pen === "erase"} onClick={() => setPen("erase")} className={cn("btn-soft min-h-[44px] px-3", pen === "erase" && "border-primary bg-primary-soft")}><Eraser size={17} />Eraser</button>
        </div>
        <div className="flex items-center gap-1" role="radiogroup" aria-label="Pen size">
          {SIZES.map(([w, name]) => <button key={w} role="radio" aria-checked={size === w} onClick={() => setSize(w)} className={cn("btn-soft min-h-[44px] px-3 text-[14px]", size === w && "border-primary bg-primary-soft")}>{name}</button>)}
        </div>
        <div className="ml-auto flex items-center gap-1">
          <button className="btn-soft min-h-[44px] px-3" onClick={() => act("undo", "Took off the last line.")} disabled={!board?.strokes.length}><Undo2 size={17} />Undo</button>
          {board?.can_restore && !board.strokes.length
            ? <button className="btn-soft min-h-[44px] px-3" onClick={() => act("restore", "Brought it back.")}><RotateCcw size={17} />Bring it back</button>
            : <button className="btn-soft min-h-[44px] px-3" onClick={() => act("clear", "Cleared. Bring it back with the button if that was a mistake.")} disabled={!board?.strokes.length}><Trash2 size={17} />Clear</button>}
          <button className="icon-btn" aria-label="Close the whiteboard" onClick={onClose}><X size={18} /></button>
        </div>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{status}</p>
      {status && <p className="px-4 pt-2 text-[14px] text-muted" aria-hidden="true">{status}</p>}
      {b.err && <div className="px-4 pt-2" role="alert"><ErrorText>{b.err}</ErrorText></div>}
      <div className="grid min-h-0 flex-1 place-items-center p-3">
        <div className="aspect-[4/3] max-h-full w-full max-w-[calc((100vh-140px)*4/3)] overflow-hidden rounded-input border border-border shadow-sm">
          {board && <Canvas strokes={board.strokes} draw={{ pen, size, onLine }} label="The whiteboard. Draw with a finger, pen or mouse." />}
        </div>
      </div>
    </div>
  );
}
