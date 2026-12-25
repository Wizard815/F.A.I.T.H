# FAITH: Family Agent for Intelligent Tasks & Help

[![License: PolyForm Shield 1.0.0](https://img.shields.io/badge/license-PolyForm%20Shield%201.0.0-blue)](LICENSE)

One assistant the whole family talks to, by text or voice, running entirely on
your own hardware. FAITH is the family's front door: a home screen and
homepage for every app, and an agent that can use all of them. Home Assistant
is its hands, and Argos (local models) is its brain.

```
 wall tablet (HA kiosk) ──┐   phone / laptop ──┐   HA Assist voice ──┐   Mattermost ──┐   other apps (OpenAI API)
                          ▼                    ▼                     ▼                ▼                 ▼
               ┌──────────────────────── FAITH (one container, :8097) ────────────────────────┐
               │ home screen + app launcher · sign-in (PIN, password, Face ID, camera)         │
               │ household view ⇄ person view · approvals · chat · voice in/out · photos      │
               │ the harness: family prompt, tool policy per role, confirm & approve, log     │
               └──┬─────────┬───────────┬──────────────┬──────────┬────────┬────────┬─────────┘
                  │ model   │ MCP       │ MCP          │ REST     │ MCP    │ MCP    │ REST
                  ▼         ▼           ▼              ▼          ▼        ▼        ▼
               Argos     family wiki  ALLGlance     Home         Coinpile  Orb     Hermes /
          (chat, vision, (memory,     (calendar,    Assistant    (money)   (Wiz's  Hermes Studio
           speech in/out) notes)      tasks, chores) (+ Mealie:            own)
                                                     shopping, meals)
```

## How it works

**Two kinds of view, enforced by the backends themselves.**
- Nobody signed in is the *household* view. FAITH uses the blanket family tokens (the wiki's shared-agent token, ALLGlance's household token), so private notes, tasks and money aren't visible to it at all.
- Once someone signs in, FAITH switches to *their* tokens and sees their private things as well.
- Privacy doesn't depend on the prompt: a household token can't read what it isn't allowed to. A source with no token for a view simply isn't offered (money has no household token, for example).

**Like a home hub.**
- A paired wall screen shows the household view to anyone.
- Tap *Sign in*, pick your face tile, and use a PIN, Face ID (a passkey), a password, or let the camera recognise you if you turn that on.
- You're signed out when the camera sees nobody and nobody has touched the screen for a while, after a hard idle limit, or when you tap *Sign out*.
- On your own phone you sign in with a password or Face ID and stay signed in.

**Changes from the household view need approval.**
- Anyone can ask the shared screen to add bread or turn on a light. The change waits until a signed-in adult taps Approve (any adult can), and it then runs with the household's own access.
- The admin can overrule a denial.
- Locks, alarms and the garage always wait for an on-screen Yes, even for adults. Unlocking, disarming or opening can't be asked for from the shared view or a voice at all: a grown-up signs in and does it.
- Children get a short list of what they may change, and only lights, media and fans.

**One agent, all the integrations.** FAITH runs its own tool loop against Argos, so every call goes through its checks:

| Source | What FAITH gets |
|---|---|
| Wiki | memory, notes, each person's context; it loads `context_for` when someone new starts talking |
| ALLGlance | the day, tasks, chores, life events |
| Home Assistant | devices and sensors, plus Mealie's shopping lists and meal plan through HA's Mealie integration |
| Homebox | the house inventory: where things are, tags, adding and moving items ([setup](docs/setup.md#homebox-the-house-inventory)) |
| Coinpile | money, only for that person |
| Pondering Orb | Wizard's own dashboard, only for Wizard |
| Hermes | big jobs, run in each person's own Hermes profile |
| Hermes Studio | that person's chats, and starting a job there |
| Mattermost | FAITH as a bot: a personal DM each, a family channel, a parents' channel where approvals land ([details](docs/mattermost.md)) |
| Argos | speech-to-text for the mic, text-to-speech for replies, and a vision model for photos and videos |

**Home Assistant is part of it, both ways.**
- FAITH controls the house through HA's API.
- The integration in [`ha/custom_components/faith`](ha/custom_components/faith):
  - makes FAITH the Assist voice agent, and tells FAITH which HA user is speaking;
  - adds FAITH to HA's sidebar, so a tablet running HA is the family kiosk;
  - adds sensors: today, shopping, next meal, chores, who's signed in on each screen, and changes waiting for approval.

| | |
|---|---|
| ![The hub card on a wall tablet, at night](docs/screenshots/ha-hub.png) | ![The hub card by day](docs/screenshots/ha-hub-light.png) |
| ![The family wall calendar](docs/screenshots/wall-week-light.png) | ![The wall calendar at night](docs/screenshots/wall-week-dark.png) |
| ![Zone Mode, a chore timer on the wall](docs/screenshots/wall-zone.png) | ![Notes on the wall](docs/screenshots/wall-notes.png) |
| ![Signing in on the tablet](docs/screenshots/ha-sign-in.png) | ![FAITH's admin page](docs/screenshots/admin.png) |

## Where the family meets FAITH

- **Home Assistant:** FAITH's cards on the family dashboard, with the hub card as the wall tablet's home (tap FAITH to talk, it answers out loud) and a Skylight-style family wall calendar with notes, a Zone Mode chore timer and family photos when it's quiet, usable only from home ([docs/wall.md](docs/wall.md)); voice satellites that know who's talking ([how](docs/home-assistant.md#voice-a-jarvis-for-the-house)); Assist voice; phone notifications ([docs](docs/home-assistant.md#the-family-dashboard-faiths-cards)).
- **Mattermost:** a personal chat each, a family channel, a parents' channel ([docs](docs/mattermost.md)).
- **FAITH's apps:** the Android app (`android/`, [docs](docs/android.md)), the desktop app (`desktop/`, [docs](docs/desktop.md)) and D.A.S.H the pocket handheld, all on one contract: sign in as one person, ask, speak, say Yes, and an inbox for notifications ([docs/clients.md](docs/clients.md)). Beside Ask, the apps have a **Board**: Pondering Orb's dashboard inside FAITH, with each person's projects, log and morning brief ([docs/dashboard.md](docs/dashboard.md)).
- **Family projects:** a background project for each person, plus Family and Parents. FAITH works on a job there and reports back, with that project's own tokens ([docs/projects.md](docs/projects.md)).
- **FAITH's own page** is the family app at `/` (ask, board, projects, inbox; signed in through Authentik or a password) and the admin console at `/admin`, for admins: health, people and voices, skills, routines, points and rewards, approvals, tokens ([web.md](docs/web.md)).

## Try it without your homelab

```bash
npm install && npm run build
node --import tsx server/scripts/demo.ts
```

The demo prints a pairing code and PINs. A made-up family, wiki, ALLGlance and Home Assistant stand in for the real ones, and a scripted model stands in for Argos.

## Install on Unraid

1. **Get the files.**
   ```bash
   cd /mnt/user/appdata && git clone https://github.com/Wizard815/F.A.I.T.H faith-src && cd faith-src
   cp docker-compose.example.yml docker-compose.yml && cp .env.example .env && chmod 600 .env
   mkdir -p /mnt/user/appdata/faith/{data,config} && cp config/faith.example.yaml /mnt/user/appdata/faith/config/faith.yaml
   chown -R 1000:1000 /mnt/user/appdata/faith        # the container runs as node (uid 1000)
   ```
   That's one container: FAITH carries the wake words for Home Assistant inside it (`Dockerfile.all-in-one`, port 10400). The older two-container layout is `docker-compose.split.example.yml`.
2. **Let FAITH find your services**, or fill the config in by hand.
   - `docker compose build && docker compose run --rm faith faith init --hosts <server-ip>,<ha-ip>`
   - It looks for each service on those hosts (and its usual container name) and asks who's in the family.
   - It writes `faith.yaml` with what it found, and `faith.env.todo` listing every token to make and exactly how to make it.
   - It only reads: nothing changes on your services, and it won't overwrite an existing `faith.yaml` without `--force`.
3. **Fill in the config.**
   - Put your family, connectors, screens and apps in `faith.yaml`.
   - Put the tokens in `.env`. [docs/setup.md](docs/setup.md) says how to make each one.
4. **Start it.** Run `docker compose up -d --build`, then `docker exec faith faith doctor`. Doctor checks every source with every person's token and the household's.
5. **Set people up.**
   - `docker exec -it faith faith set-pin wizard` and `faith set-password wizard`.
   - Face ID is added from Settings on each device, and needs https: see [docs/hub.md](docs/hub.md).
6. **Pair the wall tablet.** Run `docker exec faith faith pair kitchen`, then type the code into the FAITH card on the tablet (its `screen:` is `kitchen`). Until a tablet is paired, nobody can sign in on it.
7. **Connect Home Assistant.**
   - Copy `ha/custom_components/faith` into HA's `config/custom_components/` and restart HA.
   - Make a token with `docker exec faith faith token add ha homeassistant`.
   - Add the *FAITH* integration and pick it as the agent of your Assist pipeline. See [docs/home-assistant.md](docs/home-assistant.md).

## Repository

| Path | What |
|---|---|
| `server/` | Fastify + `node:sqlite` service: auth, harness, connectors, API (`npm test`) |
| `web/` | React + Tailwind app: wall view, home, chat, apps, sign-in, approvals (design: [architecture](docs/architecture.md#the-screens)) |
| `ha/custom_components/faith` | the Home Assistant integration (`cd ha && pytest`) |
| `voiceid/` | telling family voices apart, for FAITH ([README](voiceid/README.md)) |
| `android/` · `desktop/` | FAITH's own apps: [Android](docs/android.md), [desktop](docs/desktop.md) (Windows, macOS, Linux) |
| `wakeword/` | wake words for HA's satellites: any phrase, as many as you like ([README](wakeword/README.md)) |
| `config/faith.example.yaml` | every setting, commented |
| `docs/` | [brand](docs/brand.md) · [rewards](docs/rewards.md) · [architecture](docs/architecture.md) · [small models](docs/lean.md) · [faster answers](docs/speed.md) · [setup](docs/setup.md) · [home assistant](docs/home-assistant.md) · [ESP32 voice nodes](docs/voice-nodes.md) · [hub & sign-in](docs/hub.md) · [mattermost](docs/mattermost.md) · [apps](docs/clients.md) · [in a browser](docs/web.md) · [tools on another PC](docs/remote.md) · [wall calendar](docs/wall.md) · [approval checker](docs/checker.md) · [goals file](docs/goals.md) · [backup & restore drill](docs/backup.md) · [Immich checklist](docs/immich.md) · [decisions](docs/decisions.md) · [roadmap](docs/roadmap.md) |

## API

| Route | Who | What |
|---|---|---|
| `GET /api/session`, `/api/dashboard`, `/api/apps` | screen / person | the home screen |
| `POST /api/chat` | screen / person | a turn, as server-sent events (`text`, `tool`, `confirm`, `approval`, `done`) |
| `POST /api/chat/confirm/:id` | the same person | Yes or No on a held action |
| `GET /api/approvals`, `POST /api/approvals/:id` | adults | approve or deny household changes |
| `POST /api/voice/transcribe`, `/api/voice/speak` | screen / person | speech in and out through Argos |
| `POST /v1/chat/completions`, `GET /v1/models` | `faith token` | FAITH as an OpenAI-compatible model called `faith`, as that token's view |
| `POST /mcp` | `faith token` | FAITH as an MCP server: its tools plus `faith_ask`, in that token's view (Hermes, Open WebUI, Claude Desktop) |
| `POST /api/ha/conversation`, `GET /api/ha/summary` | `ha` token | for the HA integration |

## Using FAITH from other agents

FAITH is also an MCP server at `http://faith:8097/mcp`. Hermes, Open WebUI, Claude Desktop or any MCP client can use it with a FAITH token:
- `faith token add household open-webui`: shared things only. Changes go to the parents for approval.
- `faith token add person wizard hermes`: Wizard's view, private things included.
- Add `--own` to either for an **own tools** token. It gets only the tools written for FAITH (shopping, calendar, meals, photos, inventory, boards, projects, rewards) plus `faith_ask`, and none passed straight on from other apps' MCP servers or Home Assistant's Assist list. Use it for an agent that already links those apps itself. Without `--own` the token is **all tools**: the one-stop link to every source. The admin page's *Tokens & screens* form has the same choice. The same narrowing holds for `faith_ask` and `/v1/chat/completions`: a question in plain words runs with only the sources the token (and the link's `?connectors=`, `?skip=`, `?skip_tools=`) offers. An own token still sees FAITH's own tools in that person's view.
- `faith token add audit overseer`: an **action log** token. It reads `GET /api/admin/audit` and nothing else: no `/mcp`, no `faith_ask`, no chat, no admin page. Give it to Overseer instead of a person token, so Overseer can't ask FAITH about private things such as money.

It offers FAITH's tools, plus `faith_ask`, which hands a whole question to FAITH. Actions that need a Yes on a screen (locks, alarm, garage, anything destructive) are refused, because nobody is there to tap it.

It offers every tool from every FAITH source, which can be 100 or more. An agent that already has Home Assistant or the wiki as its own MCP server gets them twice, and a small model gets lost. Narrow the link instead. It can only take tools away, never add them:
- `http://faith:8097/mcp?skip=homeassistant,wiki`: drop those sources' tools.
- `http://faith:8097/mcp?connectors=faith,allglance`: keep only those sources.
- `http://faith:8097/mcp?connectors=none`: only `faith_ask`.
- `http://faith:8097/mcp?skip_tools=wiki_search,wiki_notes_*`: drop single tools (`*` matches anything).

The names are the `id`s under `connectors:` in FAITH's config (FAITH's own tools are `faith`). A tool the link leaves out can't be called through it either.

## Look and feel

<img src="docs/brand/emblem.png" alt="FAITH emblem: a gold d20 holding low-poly bees joined by thread, inside two gold rings" width="320">

FAITH's theme is **brass & honey**: espresso and walnut browns at night, parchment by day, gold as the one accent. The emblem is a turning d20 holding a hive of low-poly bees tied together by thread, inside two gold rings. It shows what the agent is doing (idle, listening, thinking, speaking) in the admin page and the chat card. See [docs/brand.md](docs/brand.md) and open [`docs/brand/emblem.html`](docs/brand/emblem.html) in a browser to see it move. [`ha/themes/faith.yaml`](ha/themes/faith.yaml) gives the whole Home Assistant dashboard the same look.

## Sources

FAITH ties these together. Each is its own repository:

| Repository | What FAITH uses it for |
|---|---|
| [Wizard815/argos](https://github.com/Wizard815/argos) | the engine: local chat, embeddings, vision, speech-to-text and text-to-speech (llama-swap based) |
| [Wizard815/LLM-will-remember-this](https://github.com/Wizard815/LLM-will-remember-this) | the family wiki: memory, notes, each person's context (household and personal tokens) |
| [Wizard815/ALLGlance](https://github.com/Wizard815/ALLGlance) | the day: calendar, tasks, chores, life events (household and personal `alg_` tokens) |
| [Wizard815/hermes-agent](https://github.com/Wizard815/hermes-agent) | big jobs, run in each person's own Hermes profile |
| [Wizard815/hermes-studio](https://github.com/Wizard815/hermes-studio) | each person's Hermes chats and jobs |
| [Wizard815/coinpile](https://github.com/Wizard815/coinpile) | money, only in a person's own view |
| [Wizard815/omi-local](https://github.com/Wizard815/omi-local) | each person's recorded conversations, read with their own key ([omi.md](docs/omi.md)) |
| [Wizard815/pondering-orb](https://github.com/Wizard815/pondering-orb) | Wizard's own dashboard; FAITH's agent loop started from Orb's |
| [Wizard815/omi-local](https://github.com/Wizard815/omi-local) | Omi memories, through ALLGlance |
| [Wizard815/plaid-firefly-connector](https://github.com/Wizard815/plaid-firefly-connector) and [Wizard815/firefly-iii](https://github.com/Wizard815/firefly-iii) | the kid's card: approved money rewards are recorded as transfers to the child's account ([how](docs/rewards.md)) |
| [home-assistant/core](https://github.com/home-assistant/core) | the house, Assist voice, phones, and the family dashboard |
| [mealie-recipes/mealie](https://github.com/mealie-recipes/mealie) | meals and shopping lists, through Home Assistant's Mealie integration |
| [sysadminsmedia/homebox](https://github.com/sysadminsmedia/homebox) | the house inventory: items, locations and tags |
| [mattermost/mattermost](https://github.com/mattermost/mattermost) | the family's chats: a personal chat each, family, parents |

Design references (not code FAITH uses):

| Repository | What we looked at |
|---|---|
| [NexaFlowFrance/OpenFamily](https://github.com/NexaFlowFrance/OpenFamily) | the family-organizer look and features (AGPL: a reference only, no code copied) |
| [tianhaoz95/family-agent](https://github.com/tianhaoz95/family-agent) | one agent for the whole family, per-person memory |
| [adgapar/teya](https://github.com/adgapar/teya) | a home assistant agent's tools and voice |
| [TencentCloud/Octop](https://github.com/TencentCloud/Octop) | agent orchestration ideas |

## License

FAITH is source-available under the
[PolyForm Shield License 1.0.0](LICENSE). You can read, run, change and share
it for free, including at work. You can't sell it or offer it as a competing
product or hosted service without permission: open an issue titled
"License request" to ask. [docs/LICENSING.md](docs/LICENSING.md) explains it
in plain English. Versions published before the switch stay under MIT.
