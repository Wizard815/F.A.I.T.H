# Home screen widgets

FAITH's Android app has a home screen widget. Each one shows a FAITH widget,
filled with **the phone owner's own data**, read with their own token: the
same view as `/api/board`, nothing more.

![Four FAITH widgets on the emulator](screenshots/android-widgets.png)

## The built-in widgets

| Id | Shows | Tap |
|---|---|---|
| `faith-today` | name, date, weather, how many asks wait for a Yes | Ask FAITH (opens Ask with a starter question) |
| `faith-projects` | your projects and each one's next step | Projects |
| `faith-approvals` | asks waiting for a Yes (parents only; others see 0) | Ask |
| `faith-news` | the board's news headlines | Board |

Add the widget from the home screen widget list, then pick which one it
shows. It refreshes about every 15 minutes and when you open the app. Tap a
button to refresh by hand.

## Making your own

Widgets are data, never code: a layout of listed pieces (text, chips, lists,
buttons and so on) with `{{feed.board...}}` and `{{feed.approvals...}}`
bindings. The layout language is Hermes Studio's
(`server/src/widgets/layout.ts` is a copy of Studio's
`packages/shared/widget-layout.ts`; keep the two the same).

An admin installs one with an admin app token:

```
PUT /api/admin/widgets/<id>      body: { title, color, icon, custom: { layout } }
DELETE /api/admin/widgets/<id>
GET /api/admin/widgets           every widget, built-ins first
```

FAITH checks every install (`cleanPack`):

- Only `open` (to `/chat`, `/board` or `/projects`), `chat` and `refresh`
  actions survive. A button with any other action is dropped.
- Lists must read a feed (`feed.board.projects`, `feed.approvals.requests`).
- No counters, no own lists, no Home Assistant.
- At most 30 installed widgets. Built-in ids can't be replaced.

## What goes wrong

- **"Sign in to FAITH first"** on the widget: the app has no token. Open the
  app and sign in.
- **"This widget is gone"**: an admin removed the widget it showed. Long-press
  the widget and pick another, or remove it.
- **Lines missing**: a line whose every binding is empty is left out (no
  weather set up means no weather line). That is on purpose.
- **Old data**: Android runs the refresh at most every 15 minutes. Open the
  app or tap a button.
- **An install is refused with 403**: a person's script token can't install
  widgets. Use an admin's app token.
