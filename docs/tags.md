# House tags

FAITH reads the house tags in what people say. The rules for every app are on
the wiki's [House tags](https://github.com/Wizard815/C.E.N.T.E.R/blob/main/docs/tags.md)
page. In short: `[[plex]]` an app, `#kitchen` a place or topic, `{6:30pm}` an
exact time, `"dinner"` next to a time an event.

## What FAITH does with them

- Each turn, `server/src/tags.ts` finds the tags. If there are any, the model
  gets one line in its instructions, like
  `Tags: event "dinner"; place kitchen (Kitchen); time {6:30pm} = 2026-12-12T18:30:00-06:00, marked exact`.
- Times use the house time zone (`TZ`). `{tomorrow}` becomes a date.
- Tags are names, never orders. The line says so. Every tool call still goes
  through `Agent.wrap`.
- Places are Home Assistant's areas, read with the caller's own HA token, plus
  `tags.places`. If HA can't answer, the config list is used alone.

## Config

```yaml
tags:
  apps: ["Sonarr|tv", "Radarr"]        # on top of the house apps
  places: "Back Porch, Shed"           # on top of HA's areas
  ha_areas: true                       # default
```

`FAITH_TAG_APPS` and `FAITH_TAG_PLACES` add more (commas, aliases after `|`).

## What goes wrong

- An area HA doesn't know, and not in `tags.places`, is a topic, not a place.
- `{after dinner}` is a time tag with no time; the model is told it couldn't
  read it.
- The parser is a copy of Radio Tower's Go one. Both run
  `server/test/tags-cases.json` (in Radio Tower `internal/tags/testdata/cases.json`).
  Change both, or they drift.
