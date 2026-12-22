// FAITH's web app on a shared family screen (a wall tablet's browser, paired with a code).
// Nobody signed in = everyone's view: read the board, ask, add simple things. A person signs in
// with their PIN, or their face when the screen allows it, for their own things. FAITH signs them
// out when the screen sits idle, when nobody's there, or when someone else's face shows up, and the
// screen goes back to everyone's view. The server decides all of that; this page only shows it.
import { useEffect, useRef, useState } from "react";
import { Delete, ScanFace, Users } from "lucide-react";
import { Avatar, ErrorText, Sheet, cn } from "@web/ui";
import type { ScreenPerson, State } from "../shared";
import { api, msg } from "./talk";

/** Keeps a shared screen's state fresh: the server may sign someone out at any moment. */
export function useScreen(st: State, setSt: (s: State) => void) {
  const on = !!st.screen;
  useEffect(() => {
    if (!on) return;
    const i = setInterval(() => { api.state().then(setSt).catch(() => {}); }, 10_000);
    // A tap or a key keeps the person's time going (at most one note to FAITH every 20 seconds).
    let last = 0;
    const touch = () => { if (st.person && Date.now() - last > 20_000) { last = Date.now(); void api.activity?.(); } };
    window.addEventListener("pointerdown", touch); window.addEventListener("keydown", touch);
    return () => { clearInterval(i); window.removeEventListener("pointerdown", touch); window.removeEventListener("keydown", touch); };
  }, [on, st.person?.id]);
}

/** The screen's front camera, a small frame every 4 seconds, while the page is visible
 *  (hub.devices[].face_camera: card). FAITH matches each frame and drops it. */
export function useFaceScan(on: boolean, onSeen: (id: string | null) => void) {
  const [err, setErr] = useState("");
  const seen = useRef(onSeen); seen.current = onSeen;
  useEffect(() => {
    if (!on || !api.faceFrame) return;
    if (!navigator.mediaDevices?.getUserMedia) { setErr("This browser can't use the camera here. Open FAITH over https."); return; }
    let stream: MediaStream | undefined, stopped = false, timer: ReturnType<typeof setInterval> | undefined;
    const video = document.createElement("video"); video.muted = true; video.playsInline = true;
    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 640 } }, audio: false });
        if (stopped) { stream.getTracks().forEach((t) => t.stop()); return; }
        video.srcObject = stream; await video.play(); setErr("");
        const canvas = document.createElement("canvas");
        timer = setInterval(async () => {
          if (document.hidden || !video.videoWidth) return;
          const w = Math.min(640, video.videoWidth), h = Math.round((video.videoHeight / video.videoWidth) * w);
          canvas.width = w; canvas.height = h;
          canvas.getContext("2d")!.drawImage(video, 0, 0, w, h);
          try { seen.current(await api.faceFrame!(canvas.toDataURL("image/jpeg", 0.8))); } catch { /* a missed frame is fine */ }
        }, 4000);
      } catch { setErr("FAITH can't use this screen's camera. Allow the camera for this site (in Fully Kiosk: Enable webcam access)."); }
    })();
    return () => { stopped = true; if (timer) clearInterval(timer); stream?.getTracks().forEach((t) => t.stop()); };
  }, [on]);
  return err;
}

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.max(0, s % 60)).padStart(2, "0")}`;

/** The header's left side and buttons on a shared screen. */
export function ScreenHeader({ st, setSt }: { st: State; setSt: (s: State) => void }) {
  const scr = st.screen!;
  const [who, setWho] = useState(false), [note, setNote] = useState("");
  const [seen, setSeen] = useState<string | null>(scr.suggested);
  const [people, setPeople] = useState<ScreenPerson[]>([]);
  const camErr = useFaceScan(scr.faceScan && !who, setSeen);
  const was = useRef(st.person?.id);
  useEffect(() => {
    if (was.current && !st.person) setNote("Signed out. This is everyone's view again.");
    if (st.person) setNote("");
    was.current = st.person?.id;
  }, [st.person?.id]);
  useEffect(() => { api.people?.().then(setPeople).catch(() => {}); }, []);
  // Count down the time left for whoever is signed in.
  const [left, setLeft] = useState(scr.remaining);
  useEffect(() => { setLeft(scr.remaining); if (scr.remaining == null) return; const i = setInterval(() => setLeft((x) => (x == null ? x : Math.max(0, x - 1))), 1000); return () => clearInterval(i); }, [scr.remaining, st.person?.id]);
  const face = !st.person && seen ? people.find((p) => p.id === seen) : undefined;
  const signOut = async () => { try { setSt(await api.signOut()); } catch (e) { setNote(msg(e)); } };
  const faceIn = async (p: ScreenPerson) => {
    if (!scr.faceUnlock) { setWho(true); return; }   // the face only picks the tile; the PIN signs in
    try { setSt(await api.faceSignIn!(p.id)); } catch (e) { setNote(msg(e)); }
  };
  return (
    <>
      <Avatar name={st.person?.name || "Everyone"} color={st.person?.color} size={34} />
      <div className="min-w-0">
        <p className="font-serif text-[19px] font-semibold leading-none">FAITH</p>
        <p className="truncate text-[13px] text-muted">{st.person ? `${st.person.name} on ${scr.name}` : `Everyone · ${scr.name}`}</p>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <p className="sr-only" role="status" aria-live="polite">{note}</p>
        {note && <span className="hidden text-[13px] text-muted sm:inline" aria-hidden="true">{note}</span>}
        {face && <button className="btn-soft min-h-[44px]" onClick={() => faceIn(face)}><ScanFace size={17} />{scr.faceUnlock ? `I'm ${face.name}` : `${face.name}? Enter your PIN`}</button>}
        {st.person
          ? <button className="btn-soft min-h-[44px]" onClick={signOut}>Sign out{left != null && <span className="text-muted"> ({clock(left)})</span>}</button>
          : <button className="btn-primary min-h-[44px]" onClick={() => setWho(true)}><Users size={17} />Who's here?</button>}
      </div>
      {camErr && <span className="sr-only">{camErr}</span>}
      {who && <WhoSheet people={people} first={face?.id} onClose={() => setWho(false)} onDone={(s) => { setWho(false); setSt(s); }} />}
    </>
  );
}

function WhoSheet({ people, first, onClose, onDone }: { people: ScreenPerson[]; first?: string; onClose: () => void; onDone: (s: State) => void }) {
  const [pick, setPick] = useState<ScreenPerson | undefined>(people.find((p) => p.id === first && p.pin));
  const can = people.filter((p) => p.pin);
  return (
    <Sheet title={pick ? `Hi ${pick.name}` : "Who's here?"} onClose={onClose}>
      {pick ? <PinPad person={pick} onBack={() => setPick(undefined)} onDone={onDone} /> : (
        <div className="flex flex-col gap-3">
          {!can.length && <p className="text-muted">Nobody can sign in on this screen yet. A grown-up sets a PIN on FAITH's admin page (People → PIN).</p>}
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {can.map((p) => (
              <li key={p.id}><button className="card flex min-h-[96px] w-full flex-col items-center justify-center gap-2 p-3 hover:border-primary" onClick={() => setPick(p)}>
                <Avatar name={p.name} color={p.color} size={44} /><span className="font-medium">{p.name}</span>
              </button></li>
            ))}
          </ul>
          <p className="text-[13px] text-muted">Everyone's view needs no sign-in: the family's board, lists and simple questions. Sign in for your own calendar, notes and changes.</p>
        </div>
      )}
    </Sheet>
  );
}

function PinPad({ person, onBack, onDone }: { person: ScreenPerson; onBack: () => void; onDone: (s: State) => void }) {
  const [pin, setPin] = useState(""), [err, setErr] = useState(""), [busy, setBusy] = useState(false);
  const go = async (p = pin) => {
    if (busy || p.length < 4) return;
    setBusy(true); setErr("");
    try { onDone(await api.pinSignIn!(person.id, p)); } catch (e) { setErr(msg(e)); setPin(""); } finally { setBusy(false); }
  };
  const press = (d: string) => setPin((p) => (p + d).slice(0, 8));
  return (
    <form className="mx-auto flex max-w-xs flex-col gap-3" onSubmit={(e) => { e.preventDefault(); void go(); }}>
      <label className="label">Your PIN
        <input className="field text-center text-[24px] tracking-[0.4em]" type="password" inputMode="numeric" autoComplete="off" autoFocus value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 8))} />
      </label>
      <div className="grid grid-cols-3 gap-2">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => <button key={d} type="button" className="btn-soft min-h-[56px] text-[22px]" onClick={() => press(d)}>{d}</button>)}
        <button type="button" className="btn-ghost min-h-[56px]" onClick={onBack}>Back</button>
        <button type="button" className="btn-soft min-h-[56px] text-[22px]" onClick={() => press("0")}>0</button>
        <button type="button" className="btn-ghost min-h-[56px]" aria-label="Delete a digit" onClick={() => setPin((p) => p.slice(0, -1))}><Delete size={20} /></button>
      </div>
      {err && <div role="alert"><ErrorText>{err}</ErrorText></div>}
      <button className={cn("btn-primary min-h-[48px]")} disabled={busy || pin.length < 4}>{busy ? "Checking…" : "Sign in"}</button>
    </form>
  );
}

/** On the sign-in page: make this browser a family screen. */
export function PairForm({ onDone }: { onDone: (s: State) => void }) {
  const [open, setOpen] = useState(false), [code, setCode] = useState(""), [err, setErr] = useState(""), [busy, setBusy] = useState(false);
  if (!api.pair) return null;
  if (!open) return <button type="button" className="btn-ghost min-h-[44px] w-full text-[14px]" onClick={() => setOpen(true)}>Set this up as a shared family screen</button>;
  return (
    <form className="flex flex-col gap-2" onSubmit={async (e) => {
      e.preventDefault(); setBusy(true); setErr("");
      try { onDone(await api.pair!(code)); } catch (x) { setErr(msg(x)); } finally { setBusy(false); }
    }}>
      <label className="label">Screen code
        <input className="field" value={code} onChange={(e) => setCode(e.target.value)} required autoCapitalize="characters" autoComplete="off" aria-describedby="pair-hint" />
      </label>
      <span id="pair-hint" className="text-[13px] text-muted">An admin makes one on FAITH's admin page (Tokens & screens → Pairing code) or with <code>faith pair &lt;screen&gt;</code>. Everyone can then use this screen without signing in.</span>
      {err && <div role="alert"><ErrorText>{err}</ErrorText></div>}
      <button className="btn-soft" disabled={busy || !code.trim()}>{busy ? "Pairing…" : "Pair this screen"}</button>
    </form>
  );
}
