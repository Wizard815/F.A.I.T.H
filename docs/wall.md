# The family wall calendar

A Skylight-style calendar for the kitchen screen: the family's week (or day, or month), each person in their own colour, with tonight's dinner, chores, points and countdowns beside it. It's a Home Assistant card, `faith-wall-card`, so it runs on the same wall tablet as the hub card.

Idea credit: NetworkChuck's [The Burrow](https://github.com/theNetworkChuck/the-burrow) (MIT). No code was copied; the look is FAITH's brass and honey.

| Week, by day | Week, at night |
|---|---|
| ![The week on the wall](screenshots/wall-week-light.png) | ![The week in the dark theme](screenshots/wall-week-dark.png) |
| ![The month](screenshots/wall-month-light.png) | ![The day, a column per person](screenshots/wall-day-dark.png) |
| ![Adding from the shared screen waits for a grown-up](screenshots/wall-add-pending.png) | ![On a phone the week is a list](screenshots/wall-phone.png) |
| ![Notes on the wall, in the rail](screenshots/wall-notes.png) | ![Zone Mode: pick a chore, who and how long](screenshots/wall-zone-setup.png) |
| ![Zone Mode's timer fills the screen](screenshots/wall-zone.png) | ![The idle photo screen (a stand-in picture)](screenshots/wall-photos.png) |

## What's on it

- **Week** (the default): seven columns, today in gold. All-day events sit on top, then the timed ones. Dinner from the meal plan is at the foot of each day.
- **Day**: a column per person who has something on, plus *Everyone* for family events.
- **Month**: the grid, up to three events a day. Tap a day to open it.
- **Filter by person**: tap faces at the top. *Everyone* shows all again.
- **Tap an event** for its time, place, calendar and who it's for.
- **The rail**: tonight's dinner, what's next today, chores per person (a ring fills as they're done, with children's points when [rewards](rewards.md) are on), and countdowns.
- **Add**: type or say it the way you'd tell someone ("Robin's dentist Tuesday at 3:30"). FAITH picks the day and the calendar.
- FAITH's cards load again every minute, and at once when `sensor.house_data_changed` changes. That sensor comes from ALLGlance's `examples/home-assistant/live_updates.yaml`; without it only the minute timer runs.
- After two quiet minutes it goes back to this week, so the next person sees today.
- **Notes**: anyone at the screen can leave a short note ("Out of milk"). Tick it off when it's done. A full board drops the oldest; notes go away after `wall.notes.days`. A signed-in person's note is in their colour.
- **Zone Mode**: tap *Zone Mode* on the chores card, pick the chore, who and how long. A big timer takes over the screen. With `wall.zone.script`, FAITH tells that HA script when it starts and ends (`phase`: start, end or stop; plus `chore`, `minutes`, `person`), so the house can join in: music on, lights up, a chime at the end.
- **Photos when it's quiet**: after `wall.photos.after_minutes` with no touch, the family's photos from Immich fill the screen, with the time and what's next. A touch brings the calendar back. It uses the family account's key (`household_key_env` on the Immich connector), never a person's own library. Getting Immich ready: [immich.md](immich.md).
- A narrow screen (a phone) turns the week into a list of days.

**Whose colour?** A calendar with a `person` is that person's colour (`people[].color`). On a shared calendar, an event is coloured by the first person its title names ("Robin's swim lesson" is Robin's).

## Set it up

1. List the calendars under the Home Assistant connector. Any HA calendar works: Local Calendar, CalDAV, Google.

```yaml
connectors:
  - id: homeassistant
    type: homeassistant
    # ...
    calendars:
      - entity: calendar.family
        name: Family
        add: true                  # FAITH may add events here
      - entity: calendar.partner_work
        person: partner            # coloured as that person
      - entity: calendar.wizard_private
        person: wizard
        private: true              # only Wizard, signed in, sees it
      - entity: calendar.birthdays
        countdown: true            # its all-day days count down on the wall

wall:                              # all optional
  week_starts: sunday              # or monday
  countdown_days: 60
  chores: true                     # chores from ALLGlance beside the calendar
  nets: [lan]                      # where the shared screen works (below); [] turns the fence off
  notes: { enabled: true, max: 12, days: 14 }
  zone: { minutes: [10, 15, 20], script: script.zone_mode }
  photos: { enabled: true, album: Wall, after_minutes: 10, seconds: 20 }
```

2. Add the card. The ready-made dashboard ([`ha/dashboards/faith-family.yaml`](../ha/dashboards/faith-family.yaml)) has it as the *Calendar* view.

```yaml
- type: custom:faith-wall-card
  screen: kitchen          # the paired wall tablet (faith pair kitchen)
  view: week               # day, week or month
  # title: "Our family"    # the small line at the top
```

For a kiosk, put it alone on a panel view with the *FAITH* theme. `--faith-wall-height` in a theme sets the calendar's height if the panel's isn't right.

Dinner comes from `meal_calendars`, the weather from `board.weather_entity`, chores from ALLGlance's `allglance_list_chores`, points from FAITH's rewards (off unless `rewards.enabled`). A part with no source doesn't show.

## Privacy and changes

- **It only works from home.** The shared screen needs no sign-in, so FAITH checks where it's used from (`wall.nets`; the default `lan` is private and loopback addresses). Every hop counts: the connection, a reverse proxy's `X-Forwarded-For`, and the tablet's own address, which the HA integration (0.5.2 or later) passes on. A Cloudflare tunnel is refused. Someone on their own HA account isn't fenced: they signed in as themselves. Idea from The Burrow's wall subnet fence.
- The card reads with the viewer's own view: the shared screen is the household. It sees every listed calendar **except private ones**.
- A private calendar shows only to its own person: signed in on the wall (the hub or who card), or on their own phone (their HA user, `ha_user_id`). Not to the other parent, not to an admin.
- A calendar that isn't listed never shows, and FAITH can't read it.
- **Add** goes through FAITH like any other request, so the usual rules hold. On the shared screen, adding waits in *Waiting for approval* until a grown-up says yes. A signed-in adult's add happens at once. Children's roles don't have `calendar_add` unless you add it to their `allow_writes`.
- FAITH can only add to calendars with `add: true`, and only ones the asker can see.

FAITH's tools, everywhere (chat, Mattermost, voice): `calendar_events` (read, same privacy), `calendar_add`, and the notes: `note_board`, `note_board_add`, `note_board_done`. FAITH's own apps can read the same view at `GET /api/wall?start=YYYY-MM-DD&days=7`.

## What goes wrong

- **"No calendars yet"**: nothing is listed under `connectors.homeassistant.calendars`, or HA isn't connected for this view.
- **"Some of the calendar didn't load: Family: Home Assistant answered 404"**: the entity name is wrong. Check it in HA's Developer tools → States.
- **An event has no colour**: it's on a shared calendar and its title names nobody. Give the calendar a `color`, or put the event on that person's calendar.
- **Add says it can't**: no calendar has `add: true`, or the asker's role can't write (children). On the shared screen it's waiting for approval; look in the hub's *Waiting for approval*.
- **Add put it on the wrong day**: FAITH reads "Tuesday" as the next Tuesday. Say the date if it's further away.
- **The card says "Custom element doesn't exist"**: update the FAITH integration (0.5.2 or later) and reload the browser.
- **"The family screen only works at home (… isn't on the home network)"**: the tablet, or a proxy in front of FAITH, is outside `wall.nets`. Add its network (`192.168.50.0/24`), or sign in to HA as yourself. Behind HA's own reverse proxy, set HA's `trusted_proxies` so HA sees the tablet's real address.
- **Zone Mode runs but the house doesn't join in**: `wall.zone.script` isn't set, or the script failed (the card says why). The timer runs either way.
- **No photos when it's quiet**: no family Immich key, or the album isn't shared with that account ([immich.md](immich.md)).
- **Times are off by hours**: FAITH's container and HA need the same `TZ`.
