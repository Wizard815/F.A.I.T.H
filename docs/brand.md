# FAITH's look: brass & honey

**The idea.** FAITH keeps the family's hive. The emblem is a turning d20 (an icosahedron) holding a small hive of low-poly bees. Thread ties the bees to each other and to a glowing hexagon core, and one to three gold rings turn around the whole thing.
- The bees are the family and the apps FAITH connects.
- The threads are how they reach each other.
- The core is the agent.
- The rings keep watch.

Open [`brand/emblem.html`](brand/emblem.html) in a browser to see it move. Rebuild it with `node web/scripts/emblem-preview.mjs`.

**The emblem shows what FAITH is doing.**

| State | What you see |
|---|---|
| idle | a slow turn, a few sparks along the threads |
| listening | the hive draws in, and the core brightens with the voice |
| thinking | a faster turn; the rings spin up and sparks race along every thread |
| speaking | the core pulses |

**The rings show what is doing the work.** One ring is always there: FAITH is ready, or answered from the data without a model. Two rings mean the small model is working, three the big one. They stay about 4 seconds after the answer.

**A bee leaves the hive and flies off the screen for each task FAITH sends off** (looking something up, adding to a list, handing over to the big model). It comes back in when the answer is ready.

- Each bee flies its own way, at one speed that suits the screen, so a far edge takes longer than a near one.
- Out of sight it keeps circling the screen. After a quick answer it comes back in near where it left; after a slow one, further round.
- They come home at the speed that lands them as FAITH starts talking (about 0.9 s after the answer), at most 2.2 times as fast as they left. When more are out they land one right after the other.
- With two emblems on a page, only the bigger one sends bees.
- The sums are in `web/src/emblem/flight-math.ts` (tested in `server/test/flight.test.ts`); `flight.ts` draws them on a see-through layer that never takes a touch and is gone when no bee is in sight.

- Every FAITH emblem in Home Assistant follows its own screen, also for a question asked with the wake word. FAITH tells the card only the numbers (`POST /api/ha/activity`), never what was asked.
- The rings and the bee need FAITH and its Home Assistant integration 0.6.1 together. With an older one there's one ring and no bee.
- It's `web/src/emblem/renderer.ts`: canvas 2D with no dependencies. `Emblem.tsx` wraps it for React.
- It uses `tone: "dark"` on dark backgrounds and `"light"` on paper.
- With reduced motion turned on, it draws a single still frame.

**Colours.**

| Name | Hex | Use |
|---|---|---|
| Espresso | `#18110C` | night background |
| Walnut | `#241A13` | night cards |
| Saddle | `#5C4030` | lines, quiet text |
| Bronze | `#9A6B1F` | the accent on paper (gold that still reads on white) |
| Gold | `#DEB25A` | the accent at night |
| Honey | `#F4D68C` | highlights, sparks |
| Parchment | `#F6EFE4` | day background |
| Cream | `#F5ECDC` | night text |

- Tokens live in `web/src/index.css`. Change them there, not in components.
- Pale gold on paper fails contrast, so light mode uses bronze for text and buttons.

**The feel.**
- Warm, not techy.
- Thin gold hairlines and ring ticks, like a brass instrument.
- Hexagons for the hive: the core now, and face tiles and points later.
- Fraunces for headings, Instrument Sans for text, both bundled.

**Home Assistant.** Copy `ha/themes/faith.yaml` to HA's `config/themes/` and pick *FAITH*. The FAITH cards use `--faith-accent`, which defaults to gold, so they match even without the theme.

## The clickable preview

`docs/brand/faith-hub.html` is FAITH's family interface as one page you can click through:
- the wall-tablet hub with the emblem, which listens, thinks and speaks;
- the family day card, which you can arrange;
- chat with FAITH;
- points and the kid's card;
- the admin's approvals and integrations watch.

It runs on example data with a scripted FAITH, so nothing in it touches your system. Changes carry across screens: a "we need bread" from the shared tablet waits in Admin until you approve it.

The source is `web/preview/app.tsx` (React and FAITH's real emblem renderer). Rebuild the page with `node web/scripts/preview.mjs`.
