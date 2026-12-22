import { envValue, isKid, type Config, type Person } from "./config.js";
import { AuthError, type Auth } from "./auth/sessions.js";

type View = { view: string; session: string; screen: string; person: string };

/** Someone's money on a shared tablet: Coinpile's own look-only page, opened for a moment.
 *  Whoever calls open() has already checked that the person is signed in on that screen and that its
 *  camera sees them right now (routes/ha.ts). Coinpile decides which money each person may see; FAITH only
 *  gets a one-use link, never an amount. While a page is open, FAITH closes it when the person's sign-in
 *  on that screen ends; Coinpile closes it by itself too, so a stopped FAITH leaves nothing open. */
export class CoinpileScreens {
  private views = new Map<string, View>();
  private busy = false;
  constructor(private cfg: () => Config, private auth: Auth, private env: NodeJS.ProcessEnv, private warn: (o: object, m: string) => void = () => {}) {}

  /** May this person open money on this screen at all? (The button; open() asks again.) */
  offers(person: Person, screen: string | undefined) {
    const c = this.cfg().coinpile;
    return !!c && !!screen && c.screens.includes(screen) && c.people.includes(person.id);
  }

  private async call(path: string, body: object): Promise<any> {
    const c = this.cfg().coinpile;
    const key = c && envValue(c.key_env, this.env);
    if (!c || !key) throw new AuthError(503, `Coinpile isn't connected: set ${c?.key_env ?? "coinpile.key_env"} on FAITH's container.`);
    let r: Response;
    try { r = await fetch(`${c.internal_url}/screen/api/${path}`, { method: "POST", redirect: "error", headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` }, body: JSON.stringify(body), signal: AbortSignal.timeout(8000) }); }
    catch { throw new AuthError(502, "Coinpile isn't answering. Check that its container is running."); }
    const d: any = await r.json().catch(() => ({}));
    if (r.status === 401) throw new AuthError(502, "Coinpile refused FAITH's key. COINPILE_SCREEN_KEY has to be the same on both.");
    if (!r.ok) throw new AuthError(r.status === 403 || r.status === 404 || r.status === 409 ? 403 : 502, typeof d.detail === "string" ? `Coinpile said: ${d.detail}.` : `Coinpile answered ${r.status}.`);
    return d;
  }

  async open(person: Person, screen: string, session: string) {
    if (!this.offers(person, screen)) throw new AuthError(403, "Money isn't turned on for you on this screen.");
    const d = await this.call("ticket", { person: person.id, limited: isKid(person.role) });
    if (typeof d.ticket !== "string" || typeof d.view !== "string") throw new AuthError(502, "Coinpile's answer had no link in it. Is it up to date?");
    const v: View = { view: d.view, session, screen, person: person.id };
    this.views.set(v.view, v);
    // They may have signed out while Coinpile was answering.
    if (!this.auth.hubOpen(session)) { await this.check(); throw new AuthError(403, "You were signed out. Sign in and try again."); }
    // After the #: a link's fragment is never sent to a server, so the ticket stays out of proxy logs.
    return { url: `${this.cfg().coinpile!.url}/screen#t=${encodeURIComponent(d.ticket)}` };
  }

  /** Every few seconds, and at once on sign-out. Taps in Coinpile keep the FAITH sign-in alive; an ended sign-in closes Coinpile. */
  async check() {
    if (this.busy) return;
    this.busy = true;
    try {
      for (const v of [...this.views.values()]) {
        try {
          const person = this.cfg().people.find((p) => p.id === v.person);
          if (!this.auth.hubOpen(v.session) || !person || !this.offers(person, v.screen)) { await this.call("end", { view: v.view }); this.views.delete(v.view); continue; }
          const s = await this.call("status", { view: v.view });
          if (!s.open) this.views.delete(v.view);
          else if (!s.waiting && s.idle_seconds < 6) this.auth.touch(v.session);
        } catch (e: any) { this.warn({ err: e?.message }, "couldn't check an open Coinpile page (it closes by itself)"); if (!this.cfg().coinpile) this.views.delete(v.view); }
      }
    } finally { this.busy = false; }
  }
  /** How many pages FAITH is watching. */
  get watching() { return this.views.size; }
}
