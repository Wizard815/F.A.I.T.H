/** How a card talks to FAITH: Home Assistant's websocket, through the FAITH
 *  integration ("faith/call"), which adds the logged-in HA user itself. A
 *  shared tablet's sign-in (from the who card) is kept per screen and shared
 *  by every FAITH card on that tablet. */
export type Hass = { callWS: <T>(msg: Record<string, unknown>) => Promise<T>;
  /** Home Assistant's own websocket, for the live conversation's sound (liveClient.ts). */
  connection?: { socket?: { readyState: number; send: (d: Uint8Array) => void }; subscribeMessage: (cb: (e: any) => void, msg: Record<string, unknown>, opts?: { resubscribe?: boolean }) => Promise<() => unknown> };
  auth?: { external?: { fireMessage: (m: Record<string, unknown>) => void } }; states?: Record<string, { state: string } | undefined>; user?: { id: string; name: string; is_admin: boolean }; themes?: { darkMode?: boolean } };
export type CardConfig = { screen?: string; title?: string; cards?: string[]; [k: string]: unknown };
export type Api = { hass: () => Hass | undefined; call: <T = any>(path: string, body?: Record<string, unknown>) => Promise<T>; screen?: string; user?: Hass["user"]; dark: boolean };

const key = (screen: string) => `faith.hub.${screen}`;
export const hubSession = (screen?: string) => { if (!screen) return undefined; try { return localStorage.getItem(key(screen)) || undefined; } catch { return undefined; } };
export function setHubSession(screen: string, token: string | null) {
  try { token ? localStorage.setItem(key(screen), token) : localStorage.removeItem(key(screen)); } catch { /* private mode: this tablet just won't remember */ }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen } }));
}

/** This tablet's pairing as a screen (from `faith pair <screen>`), kept on the tablet. */
const devKey = (screen: string) => `faith.device.${screen}`;
export const deviceToken = (screen?: string) => { if (!screen) return undefined; try { return localStorage.getItem(devKey(screen)) || undefined; } catch { return undefined; } };
export function setDeviceToken(screen: string, token: string) {
  try { localStorage.setItem(devKey(screen), token); } catch { /* private mode: pairing won't stick */ }
  window.dispatchEvent(new CustomEvent("faith-hub-changed", { detail: { screen } }));
}

/** Home Assistant stamps this sensor when a calendar, list or meal changes (ALLGlance's
 *  live_updates.yaml). Every FAITH card on the page then loads again at once instead of
 *  waiting for its next minute. Without the sensor nothing changes. */
export const DATA_CHANGED = "faith-data-changed";
const CHANGE_SENSOR = "sensor.house_data_changed";
let lastChange: string | undefined;
export function noticeChange(hass: Hass) {
  const s = hass.states?.[CHANGE_SENSOR]?.state;
  if (!s || s === "unavailable" || s === lastChange) return;
  const first = lastChange === undefined;
  lastChange = s;
  if (!first) window.dispatchEvent(new Event(DATA_CHANGED));
}

export function makeApi(getHass: () => Hass | undefined, config: CardConfig): Api {
  return {
    screen: config.screen,
    hass: getHass,
    get user() { return getHass()?.user; },
    get dark() { return !!getHass()?.themes?.darkMode; },
    call: async <T,>(path: string, body: Record<string, unknown> = {}) => {
      const hass = getHass();
      if (!hass) throw new Error("Home Assistant isn't ready yet.");
      const hs = hubSession(config.screen), dev = deviceToken(config.screen);
      try {
        return await hass.callWS<T>({ type: "faith/call", path, body: { ...body, ...(config.screen ? { screen: config.screen } : {}), ...(hs ? { hub_session: hs } : {}), ...(dev ? { device_token: dev } : {}) } });
      } catch (e: any) { throw new Error(e?.message || e?.code || "FAITH didn't answer."); }
    },
  };
}
