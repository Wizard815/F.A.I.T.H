# FAITH in a browser

FAITH's own address (`https://faith.<your domain>`, or `http://<server>:8097` at home) has two pages:

| Page | Who | What |
|---|---|---|
| `/` | everyone in `people:` | The family app: **Ask** (typed, 🎙, photos, Yes/No), **Board**, **Projects** and **Inbox**. The same screens as the desktop app ([desktop.md](desktop.md)), and the same three layouts. |
| `/admin` | admins only | The admin console: Overview, People, Skills, Routines, Rewards, Approvals, Access. An admin sees an **Admin console** button on `/`, and in Settings. |

## Signing in

- **Through Authentik** (the gated reverse proxy, `FAITH_AUTHENTIK_GATE_SECRET`): open the https address and you're in. Your Authentik name maps to your FAITH person (`authentik:` in `people:`), and your Authentik group must reach your FAITH role ([setup.md](setup.md)).
- **With a FAITH password:** at home, or without Authentik. A grown-up sets it on the admin page (People → Set).
- The browser keeps a session cookie only, never a key. FAITH decides what you see, with your own tokens, as on your phone.

## A shared family screen

A tablet's browser can be a family screen, like the HA cards on the kiosks ([home-assistant.md](home-assistant.md)).

1. On the admin page: Tokens & screens → type the screen's id (from `hub.devices`) → **Pairing code**.
2. On the tablet, open FAITH: **Set this up as a shared family screen**, type the code.

Then:

- **Nobody signed in is everyone's view.** No sign-in or PIN: the family's board, lists, simple questions and simple adds, with the shared (household or group) tokens. Changes that need a grown-up still wait for an approval. There is no inbox: that's each person's own.
- **Who's here?** opens the people allowed on this screen (`hub.devices[].people` or its `group`). A tap and a PIN signs a person in to their own view: their calendar, notes and changes.
- **Face ID** (`face_camera: card` and `face_id:` in faith.yaml): the screen's front camera sends a small frame every 4 seconds, FAITH matches it and drops it. The person it sees gets a button. With `face_unlock: true` that button signs them in; without it, it opens their PIN pad.
- **Back to everyone's view on its own:** after `hub.idle_seconds` without a tap (or `away_seconds` once nobody's there, with a presence sensor), after `max_hours`, or as soon as someone else's face shows up (`hub.new_face_signs_out`, on by default). The header counts down the time left.
- A screen never signs anyone in through Authentik: a paired browser shows everyone's view until someone uses their PIN or face.

## The whiteboard

A panel on the Board tab shows the family whiteboard. Tap it (or **Draw**) to open it full screen and draw with a finger, pen or mouse: six colours, an eraser, thin or thick, Undo, Clear (and **Bring it back** right after a clear).

- **Which board** is decided by FAITH, not the page: a screen bound to a group (`hub.devices[].group`) draws on that group's board; any other screen draws on the family board ("Everyone"); on your own phone or computer you get the family board and each group you're in (a picker in the full-screen view).
- Anyone who can see a board can draw on it, signed in or not. It's the family's, never private, and no model reads it.
- Other screens show new lines within a few seconds.
- A board holds 1500 lines. When it's full, clear it.

## How it's built

`web/src/main.tsx` picks the page by path. `/` loads the desktop app's page (`desktop/src/renderer`) with a browser bridge (`web/src/family/bridge.ts`) in place of Electron's. The bridge follows the apps contract ([clients.md](clients.md)) with the session cookie. A change to the desktop page shows up in both.

## What goes wrong

- **The sign-in form shows on the https address.** Authentik didn't vouch for you: your Authentik name isn't in `people:`, your group is lower than your FAITH role, or the proxy doesn't send the gate secret. FAITH's log says "signed in through Authentik" when it works.
- **Signed in on `http://<server>:8097` but it forgets you.** That's the LAN address with an old secure cookie. Use the https address, or clear the site's cookies.
- **Signing out doesn't stick on the https address.** Authentik signs you in again on the next visit. Sign out of Authentik too.
- **🎙 does nothing.** Browsers only allow the microphone on https (or localhost).
- **No notifications.** They work only while the page is open, and the browser has to allow them (Settings → Notifications).
- **A shared screen asks for a code again.** The screen cookie is gone (cleared site data, another browser profile). Make a new code. Remove old screens on the admin page.
- **The camera doesn't work on a shared screen.** Browsers allow the camera only on https (or localhost). In Fully Kiosk, also turn on *Enable webcam access*. The header says what's wrong when the camera is refused.
- **The face button never shows.** The screen needs `face_camera: card`, FAITH needs `face_id:`, and the person needs to have taught FAITH their face (on the HA hub card, after a PIN sign-in, or on the admin page).
- **`/admin` says it's for admins only.** It is. A parent's FAITH is on `/`.
