# FAITH in a browser

FAITH's own address (`https://faith.<your domain>`, or `http://<server>:8097` at home) has two pages:

| Page | Who | What |
|---|---|---|
| `/` | everyone in `people:` | The family app: **Ask** (typed, 🎙, photos, Yes/No), **Board**, **Projects** and **Inbox**. The same screens as the desktop app ([desktop.md](desktop.md)), and the same three layouts. |
| `/admin` | admins only | The admin console: Overview, People, Skills, Routines, Rewards, Approvals, Access. An admin sees an **Admin console** button on `/`. |

## Signing in

- **Through Authentik** (the gated reverse proxy, `FAITH_AUTHENTIK_GATE_SECRET`): open the https address and you're in. Your Authentik name maps to your FAITH person (`authentik:` in `people:`), and your Authentik group must reach your FAITH role ([setup.md](setup.md)).
- **With a FAITH password:** at home, or without Authentik. A grown-up sets it on the admin page (People → Set).
- The browser keeps a session cookie only, never a key. FAITH decides what you see, with your own tokens, as on your phone.

## How it's built

`web/src/main.tsx` picks the page by path. `/` loads the desktop app's page (`desktop/src/renderer`) with a browser bridge (`web/src/family/bridge.ts`) in place of Electron's. The bridge follows the apps contract ([clients.md](clients.md)) with the session cookie. A change to the desktop page shows up in both.

## What goes wrong

- **The sign-in form shows on the https address.** Authentik didn't vouch for you: your Authentik name isn't in `people:`, your group is lower than your FAITH role, or the proxy doesn't send the gate secret. FAITH's log says "signed in through Authentik" when it works.
- **Signed in on `http://<server>:8097` but it forgets you.** That's the LAN address with an old secure cookie. Use the https address, or clear the site's cookies.
- **Signing out doesn't stick on the https address.** Authentik signs you in again on the next visit. Sign out of Authentik too.
- **🎙 does nothing.** Browsers only allow the microphone on https (or localhost).
- **No notifications.** They work only while the page is open, and the browser has to allow them (Settings → Notifications).
- **`/admin` says it's for admins only.** It is. A parent's FAITH is on `/`.
