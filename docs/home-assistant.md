# FAITH and Home Assistant

## Container, not an add-on

FAITH runs as its own container on Unraid, next to Argos and the other apps on `ai_net`. A small integration inside HA connects the two.

Why not install it inside the HA VM:
- **Restarts.** HA restarts often (updates, YAML reloads). The family's assistant, its sign-in sessions and its chats shouldn't go down with it.
- **Reach.** FAITH needs the apps on `ai_net` (wiki, ALLGlance, Coinpile, Orb, Hermes, Argos). From the HA VM that's an extra network hop and more firewall rules.
- **Separation.** FAITH holds the family's sign-in secrets and is the one place that decides who sees what. HA's admin users shouldn't be able to read its database.

HA is still where the family meets FAITH: the kiosk, the voice and the automations. If you'd rather run it as an HA add-on later, the same image works; OpenFamily ships one this way.

## What the integration does (`ha/custom_components/faith`)

- **Sidebar page.** FAITH appears in HA's sidebar ("FAITH", a heart-house icon) for everyone. A wall tablet running the HA app or Fully Kiosk with that page is the family's command point, with the HA dashboards one tap away.
- **Assist agent.** Pick FAITH as the conversation agent of an Assist pipeline (Settings → Voice assistants).
  - Voice satellites, the HA app's Assist button and automations then talk to FAITH.
  - The answer streams: HA starts speaking after FAITH's first sentence, not after the last word.
  - Each request carries the HA user. When it matches a person's `ha_user_id` (and `trust_ha_users` is on), FAITH answers in that person's view. Satellites and unknown users get the household view, where changes need approval.
- **Sensors:**

  | Sensor | Value | Attributes |
  |---|---|---|
  | `sensor.faith_today` | count | the items |
  | `sensor.faith_shopping_list` | count | the items |
  | `sensor.faith_next_meal` | the next meal | |
  | `sensor.faith_chores` | count | |
  | `sensor.faith_<screen>_screen` | who's signed in there, or "Household" | |

  The summary also counts changes waiting for approval (`pending_approvals`).

## Install

1. Get the integration into HA, either way:
   - **HACS (updates show up in HA):** HACS → ⋮ → Custom repositories → `https://github.com/Wizard815/F.A.I.T.H`, type *Integration* → install **FAITH** → restart HA. Each `ha-v<version>` tag (the same version as `manifest.json`) publishes `faith.zip` for HACS (`.github/workflows/ha-release.yml`).
   - **By hand:** copy `ha/custom_components/faith` to `/config/custom_components/faith` on the HA VM (Samba, SSH or the File editor add-on), then restart HA.
2. On Unraid, make a token: `docker exec faith faith token add ha homeassistant`.
3. HA → Settings → Devices & services → Add → **FAITH**:
   - **FAITH URL:** how HA reaches it, e.g. `http://<server-ip>:8097`.
   - **Token:** the one from step 2.
   - **Address for the sidebar page:** how the family's browsers reach it, e.g. `https://faith.home.lan/admin`. Leave it empty to use the FAITH URL with `/admin` (the admin console; `/` is the family app).
4. Voice: Settings → Voice assistants → your pipeline → Conversation agent → **FAITH**.
5. People: Settings → People → each person → their HA user's id goes in `ha_user_id` in `faith.yaml`.

## The sidebar page and sign-in

The sidebar page is FAITH inside a frame. Browsers only send FAITH's sign-in cookie inside the frame when FAITH and HA count as the *same site*. Two setups work:

- **One domain behind your reverse proxy (recommended):** `ha.home.lan` and `faith.home.lan` are the same site, so keep `embed.cookie_samesite: strict`.
  - Add HA's address to `embed.allow_from` (FAITH refuses to be framed by anything else).
  - Face ID needs this setup anyway, because passkeys need https.
- **Different hosts or IPs:** set `embed.cookie_samesite: none`. This requires https (`public_url` starting with `https://`); without https, signing in inside the frame won't stick.

## Presence and faces (for auto sign-out)

Point each screen's `presence_entity` at a sensor that says someone is in front of it: Frigate's person occupancy for that camera zone, an mmWave sensor, and so on.
- FAITH signs a person out once nobody's been there, and nobody has touched the screen, for `away_seconds`.
- A hard limit (`max_idle_seconds`) applies even if someone stays in the room.
- Someone else's face (FAITH's own face ID, or `face_entity`) signs the person out at once, back to the shared view. Turn it off with `hub.new_face_signs_out: false`. The hub card keeps looking while someone's signed in for this; an unknown face doesn't count.

`face_entity` is optional: a sensor whose state is the recognised person's name (Frigate face recognition, Double Take).
- It highlights that person's tile.
- With `face_unlock: true` it signs them in on its own. Leave that off for screens children use: a face match is a weaker check than a PIN.

### FAITH's own face ID (tablets, phones, cameras)

FAITH can tell family faces apart itself, with no Frigate or Double Take. The `voiceid` service also reads faces (`POST /face`: YuNet finds them, SFace turns each into 128 numbers). Both models are small, run on the CPU, and ship inside the image. FAITH keeps a few of those numbers per person, never the photos.

Turn it on with `face_id:` in `faith.yaml` (it needs `voice_id.url`), then give a screen a `face_camera`:

- **`face_camera: card`**: the FAITH hub card on that tablet uses its front camera. While nobody's signed in, it sends a small frame (640 px) every 4 seconds, only while the page is showing. FAITH matches it and drops it. This is the simple way for the Samsung tablets, and it works the same on a phone running the HA app (a Z Fold's front camera just gives sharper frames).
  - Fully Kiosk: turn on *Web content settings > Enable webcam access*, and open HA over https. Without that the card says it can't use the camera.
- **`face_camera: camera.kiosk_1`**: FAITH takes HA snapshots of that camera itself, every `face_id.every_s` (5 s), only while the screen's `presence_entity` says someone's there. Use it for Fully Kiosk's camera entity (Fully's motion detection on), an IP camera, or an old phone running an IP camera app.

### Coinpile on a wall tablet (Money)

With `coinpile:` in `faith.yaml`, someone signed in on a listed screen gets a **Money** button. It opens Coinpile's look-only page on that tablet: balances, this month's spending, bills, goals and the latest transactions.

It only opens when all of these are true, and FAITH checks each one on the server:
1. They're signed in to their own FAITH account on that screen. Signed out, there's no button and no money.
2. The camera sees **their** face at that moment. This is asked every time, also when a face signed them in. With two people equally close it refuses.
3. They're in `coinpile.people`, the screen is in `coinpile.screens`, and Coinpile's own `COINPILE_SCREEN_PEOPLE` names them.

It closes when they go back, after 2 minutes without a tap, after 10 minutes at most, when the screen turns off, and within a few seconds of their FAITH sign-in on that tablet ending (they sign out, or idle too long). Nobody has to sign in to Coinpile on the tablet, and shouldn't.

Set it up:
1. Make one key (`openssl rand -hex 32`) and set it as `COINPILE_SCREEN_KEY` on both containers.
2. On Coinpile, set `COINPILE_SCREEN_PEOPLE`, for example `wizard=alex`. For a kid, list their accounts (`robin=alex/ff:12`). Coinpile refuses a kid without a list.
3. Fill in `coinpile:` in `faith.yaml`.
4. Fully Kiosk: allow Coinpile's address. That list is for the whole tablet, so it isn't the lock. Coinpile is: without FAITH's link the page stays closed.
5. The tablet must reach `/screen` at that address without an Authentik login page in front.

What it doesn't protect against: a good photo of someone's face can fool a camera, so the PIN sign-in stays the stronger half. With `face_unlock: true` on that screen, a photo could pass both checks.

Teach each person's face:
- On the tablet: sign in with your PIN, tap **Teach FAITH me**, then **Teach my face**. It takes three photos. Light and angle match that screen, so this works best. **Teach my voice** records a voice sample the same way.
- Or in FAITH's admin page (People): **Add a face photo**, one face per photo. **Test a face** says who FAITH thinks it is.
- Three to five photos per person, a few days apart (glasses, hair), work well. FAITH keeps the newest 12.

What it does with a match is the same as the face sensor above: it lights up that person's tile ("I see you"), signs them in when the screen has `face_unlock: true`, and checks voices at that screen (below).

**What goes wrong:**
- No face found: too dark, too far, or turned away. Faces smaller than 60 px in the frame are skipped on purpose.
- Two people about the same size in view: nobody counts, so a passer-by can't stand in for the person at the screen. The one clearly closest counts.
- Look-alike siblings: raise `face_id.threshold` (0.5 by default; 0.55 or 0.6 is stricter). Too many "don't know"s: lower it a little.
- A printed photo or a phone showing someone's face can fool it. Treat a match as "probably Sam", like a voice. Leave `face_unlock` off on screens children use.
- The voiceid image was built before faces existed: FAITH says "The voiceid service has no face models". Rebuild the image.

### Screens for some of the family (people and groups)

A screen can belong to some of the family, like the wiki's groups. The kitchen tablet is the couple's; the family tablet is everyone's.

```yaml
groups:
  - id: household          # the same id as the wiki's group (groups/household/)
    name: Household
    members: [wizard, partner]
hub:
  devices:
    - id: kitchen
      group: household     # its people are the group's members (or set people: yourself)
      face_camera: card
    - id: family
      people: []           # nobody signs in here: a family-only tablet
```

- **Only its people:** a screen with `people:` (or a `group:`, whose members it takes when `people:` is unset) shows only their faces, matches only their faces and voices, and lets only them sign in. Anyone else gets the shared view there.
- **`people: []`:** nobody signs in, so the card doesn't look for faces there. A voice can still say who's asking (for approvals), matched against everyone.
- **The group's own notes:** with `group_token_env` on a connector (`WIKI_TOKEN_GROUP_{ID}`), the screen's shared view uses that group's token, so the kitchen tablet can show the Household's notes from `groups/household/`. Without it, the screen uses the household token as before.
  - In the wiki, make a shared agent and let it read the group: `family-setup.mjs add-shared faith-household "FAITH household"`, `family-setup.mjs update-group household --reader faith-household`, then `family-setup.mjs token faith-household`.
  - FAITH checks that token with `whoami`. A person's own token here would show their private notes on a shared screen, so FAITH refuses it and the wiki isn't offered there.
  - Anyone standing at the screen sees what that token reads. Bind a group to a screen only in that group's own room.
  - A change from that screen that waits for approval runs with the household's tokens, as always.

**A screen for relatives (guest groups):** the Family tablet is used by relatives FAITH doesn't know. Make a group with `guest: true` (no members) and bind the screen to it:

```yaml
groups:
  - { id: family, name: Family, guest: true }
hub:
  devices:
    - { id: kiosk2, name: Family tablet, group: family }
roles:
  guest:
    connectors: [wiki]     # nothing at all until you name sources here
connectors:
  - { id: wiki, type: mcp, url: ..., household_token_env: WIKI_TOKEN_HOUSEHOLD, group_token_env: WIKI_TOKEN_GROUP_{ID} }
```

- The screen gets only the sources in `roles.guest.connectors`, and only MCP sources with `group_token_env` set. It uses the group's own token (`WIKI_TOKEN_GROUP_FAMILY`), never the household's. A source with no token for the group offers nothing there.
- In the wiki, the token is the group's own login: `family-setup.mjs token family`. It reads only `groups/family/`. FAITH refuses a shared agent's or a person's token on this screen.
- Never on a guest screen, whatever `roles:` says: changes, Home Assistant, photos, money, Hermes, Studio, inventory, FAITH's own household tools, the approvals card. Apps show only when their `roles:` lists `guest`.
- Nobody signs in there. FAITH isn't told the family roster on that screen.

**Try it before the tablets:** `server/scripts/demo-faces.ts` runs the real voiceid service against a folder of your photos (one subfolder per person, `guest*` folders for strangers) with a fake Home Assistant. It teaches each person a few photos, matches the rest, and walks the kitchen screen: sign in by face, a stranger, two people, voice and face together. How to run it is at the top of the file.

### Voice and face together

With voice ID on (below), a screen's face sensor (or FAITH's own face ID) also checks who's talking at that screen. List the voice satellites next to it in `satellites` (their HA device id or `assist_satellite.*` entity), and its camera checks their voices too.

- **They disagree** (the camera sees Robin, the voice sounds like Sam): nobody's voice counts. FAITH answers in the family's view. On a screen where Sam is signed in, that question gets the family's view too.
- **A close call:** a voice a little under `voice_id.threshold` counts when the camera sees that same person (`voice_id.face_helps`, default 0.08). That only makes them the speaker in the family's view.
- **Both agree, and the screen allows it** (`voice_and_face: true`, off by default): FAITH answers that one question in that person's own view, without a sign-in. On a satellite, the answer is said out loud.
  - It needs `face_unlock: true` on that screen too. If a face alone shouldn't sign in there, voice and face shouldn't either.
  - Changes that need a Yes (locks, the garage, anything after a photo) still need a real sign-in with the PIN. FAITH says so.
  - A close call never counts here: both have to be sure.

```yaml
hub:
  devices:
    - id: kitchen
      face_entity: sensor.kitchen_last_recognized_face
      face_unlock: true
      satellites: [assist_satellite.kitchen]   # voice satellites next to this camera
      voice_and_face: true                    # optional: both agree = their own view for that question
```

**What goes wrong:**
- Someone walks past the camera while another person talks: they disagree, and FAITH answers in the family's view. Ask again once they're out of view (a face counts for 30 seconds).
- A photo held up to the camera and a recording of someone's voice could fool it. That's why it's off by default and never says Yes to locks.
- An AI clone of someone's voice is mostly caught (see "Fake voices" below), but a real recording played back isn't.
- Face anti-spoofing isn't built. We tested small CPU models (MiniFASNet V2 and V1SE, a 600 KB MiniFAS port) and blink watching on 70 webcam videos in 2026-12. Screens held up were caught fairly often (AUC 0.87 to 0.92). Printed photos, cut-out prints and masks were close to a coin flip, and paper photos "blinked" as often as people. None of them was good enough to rely on, so a face is still only a hint.

## Voice: a JARVIS for the house

The fully local path, through HA:

```
satellite (wake word) -> HA Assist pipeline -> speech-to-text -> FAITH (conversation agent) -> text-to-speech -> satellite
```

- **Speech-to-text:** FAITH itself (`wyoming:` in `faith.yaml`). It passes the audio to Argos's `/v1/audio/transcriptions` and also recognises the voice (below). HA's Wyoming faster-whisper container works too, without voice ID.
- **Text-to-speech:** FAITH too. The same Wyoming entry also offers text-to-speech "faith" (Argos's `/v1/audio/speech`), so the satellites sound like FAITH's screens. Argos's speech model must be able to return `wav`. HA's Piper container works as well.
- **Which room:** assign each satellite to an area in HA. FAITH looks the area up for every request, so "turn the lights off" or "it's cold in here" means that room.
  - omi-local's `omi-audio` already runs faster-whisper and Piper.
  - hermes-agent's plugin catalog has a `wyoming-voice-bridge`.
- **Wake word:** FAITH's wake word service (`wakeword/`). Any phrase, as many as you like (below).
- **On FAITH's own screen:** 🎤 records in the browser and Argos transcribes it; the reply is spoken back through Argos.

### Wake words: "Hey Faith", or any phrase

FAITH's wake word service (`wakeword/`, container `faith-wake`) listens for any phrases you write in a file: "hey faith", "okay faith", each child's own. All of them work at once. Details, tuning and testing with your own voice: [wakeword/README.md](../wakeword/README.md).

1. **Run it.** It runs inside FAITH's own container (`docker-compose.example.yml`, port 10400, folder mounted at `/wake-config`), or as its own `faith-wake` container in `docker-compose.split.example.yml`. It writes `wake_words.txt` with "hey faith" and "okay faith" on first start. Edit it: one phrase per line.
2. **Add it to HA:** Settings → Devices & services → Add integration → **Wyoming Protocol** → host `<server-ip>`, port `10400`.
3. **Use it in the assistant:** Settings → Voice assistants → your FAITH assistant → ⋮ → **Add streaming wake word processing**. Choose `faith-wake` and a word, or **any** to listen for all of them.
4. **The satellites:**
   - An ESP32 node can hear "Hey Faith" itself, with no sound on the network until it wakes. See [voice-nodes.md](voice-nodes.md). What follows is for nodes that keep their own firmware.
   - Home Assistant Voice PE and other ESPHome satellites: on the device's page, set **Wake word engine location** to **In Home Assistant** (where it's offered). The satellite then streams sound to HA all the time, about 32 KB/s on your network.
   - A Raspberry Pi with `wyoming-satellite`: `--wake-uri tcp://<server-ip>:10400 --wake-word-name any` (or one `--wake-word-name` per word).

**What goes wrong:**
- It wakes on the TV or on talk: raise that word's level (`hey faith @ 0.95`), pick a longer phrase, or train a model for your main word (better at telling it from similar words; see the README).
- It misses you: test a recording of your voice with `docker exec faith-wake python server.py --test /config/test.m4a`, then lower that word's level.
- A new word isn't in HA's list: reload the Wyoming integration. The service itself picks new words up without a restart.

**Knowing who's speaking.** HA hands conversation agents the *text*, never the audio. So FAITH can also be the pipeline's speech-to-text, which does hear the voice:

```
satellite -> HA Assist pipeline -> FAITH speech-to-text (Wyoming) -> FAITH conversation agent -> text-to-speech -> satellite
                                     |  Argos: the words             ^ "Wizard said this a moment ago"
                                     |  voice ID: who said them  ----+
```

1. In `faith.yaml`, add `wyoming: { port: 10300 }`, and `voice_id:` pointing at the [voiceid](../voiceid/README.md) service.
2. Publish port 10300 in docker compose.
3. Enrol each person's voice in FAITH's admin page (*People*, three short clips each).
4. In HA, add the **Wyoming Protocol** integration with FAITH's address and port 10300. It shows up as speech-to-text "faith".
5. In *Settings → Voice assistants*, make a pipeline with **speech-to-text: faith**, **conversation agent: FAITH** and **text-to-speech: faith**, then give it to your satellites.

What a recognised voice does:
- **It counts as that person speaking in the family's shared view.** A parent's change goes straight through; a child's or an unknown voice's waits for approval.
- **It never unlocks private things.** The answer is still the household view, because everyone in the room hears it.
- **Locks, alarm and garage** still need a Yes on a screen. Unlocking, disarming or opening can't be asked for by voice from the shared view at all. Locking can, and waits for a parent's approval.
- Set `voice_id.trust_for_changes: false` to log who spoke without letting it skip approvals.

**Fake voices.** voiceid also says how likely each clip is an AI-made voice (a voice clone or text-to-speech; the model is tropa-voice-mini, see [voiceid/README.md](../voiceid/README.md)). At `voice_id.fake_above` (default 0.2) or more:
- the voice counts as nobody, even if it sounds like Wizard and the camera sees Wizard. A change then waits for approval, like an unknown voice's;
- on a screen where someone is signed in, the question gets the family's view, never theirs;
- FAITH won't learn it ("Teach FAITH me" and the admin page refuse it), so a clone can't be taught as someone;
- the log says "an AI-sounding voice". The admin page's "Test a voice" shows the number.

What goes wrong: a real recording of a real person, played back, isn't caught. In our tests (simulated room and speaker) it caught 86% of AI voices played through a speaker and kept 93% of real people. If your own voice gets flagged in a noisy room, raise `fake_above` (0.3 kept 95% and caught 78%). `fake_above: 1` turns it off; a voiceid without the model never flags anything.

How FAITH ties the two together:
- It remembers who said what for one minute and matches it to HA's conversation by the exact words.
- Each match is used once.

Other ways FAITH knows who's talking:
- **The HA app:** the request carries the signed-in HA user.
- **FAITH's cards on a shared screen:** the person signed in, or the voice from the card's microphone.

**Checked in a real Home Assistant (2026.2.3)** with its own Wyoming integration and a pipeline:
- Wizard's voice saying "We need bread" added bread straight away.
- The same words in an unknown voice went to the parents for approval.
- Recognition scores were 0.94 (Wizard) and 0.95 (Sam) on new sentences, with the real voiceid service and synthetic voices.
- Port 10300 has no password in the Wyoming protocol. Set `wyoming.allow_from: [<HA's IP>]` so only Home Assistant can use it (`faith init` does this when it finds HA).
- A voice only counts for requests that come from a satellite. Typed Assist never borrows a voice heard a moment ago.

## Knowing the house: HA's Assist API

Set `assist_api: true` on the `homeassistant` connector (FAITH's HA integration 0.4 or newer). FAITH then controls the house the way HA's own AI agents do. It uses the same Assist API that HA's OpenAI and Ollama integrations use, through the FAITH integration.

```yaml
connectors:
  - id: homeassistant
    type: homeassistant
    url: http://<ha-ip>:8123
    token_env: HA_TOKEN
    assist_api: true
```

What FAITH gets from Home Assistant:
- **The house, described.** HA's overview of your areas, devices and their aliases goes into FAITH's instructions, so "the lights in the kitchen" or a device's nickname just works.
- **HA's own intents** in place of FAITH's generic device tools: `HassTurnOn`, `HassLightSet`, `HassClimateSetTemperature`, `HassSetPosition`, media, fans, vacuums, list items, your exposed scripts, and `GetLiveContext` for "is anything on?".
- **The satellite's room.** A request from a voice satellite carries its device, so Assist prefers that room, and timers work on satellites that support them.
- **Your exposure settings.** Only what you've exposed under *Settings → Voice assistants → Expose* is there. HA leaves locks unexposed by default.

FAITH's rules still apply on top:
- Before any change, FAITH asks HA which entities the call would touch, then checks them.
  - Locks, alarms and covers wait for a Yes.
  - Unlocking, disarming or opening can't be asked for from the shared view at all.
  - A child stays within their kinds of device.
  - `expose.exclude` still applies.
- `GetLiveContext` shows people and trackers only as home or away, and leaves out location, address and GPS sensors. FAITH does this itself too (`server/src/connectors/livecontext.ts`), on any result shape and over HA's MCP server, because HA 2026.12 moved the text to `data.result` and the integration's check missed it.
- Assist from a wall tablet's own kiosk account (`hub.devices[].ha_user_id`) counts as that screen, with its group: on Kiosk 1, "the grocery list" means Household's.
- Reads never wait for approval, from any screen: list items (`todo__get_items`, once `todo_get_items`), calendar events (`calendar__get_events`), `GetLiveContext` and `HassGet…`. HA 2026 renamed these and marks its reads `read_only`; the integration passes that on. Before this, a Family tablet asking "anything in groceries?" got "a family member has to approve that". A tool whose name says it changes something (add, complete, turn, set, script…) still counts as a change, whatever HA says.
- The same holds through HA's own MCP server (`homeassistant__GetLiveContext`). FAITH splits CamelCase names into words before guessing, and takes HA's fixed reads as reads even when HA sends "not read-only" for them. Words like play, turn, start, lock and add still make a tool a change.
- Mealie's shopping list and meal plan stay FAITH's own tools.

**Checked in a real Home Assistant 2026.2.3** (its demo house) with a real model:
- lights on and off;
- "what's the Ecobee set to?" (live context);
- the heat pump (it read °F from the live state and set 72);
- the shared screen couldn't open the garage;
- closing it waited for a Yes;
- a child could switch lights but not move a window.

## Simple commands without the model (the fast path)

With `assist_api: true`, FAITH first asks HA's own sentence matcher (the built-in "Home Assistant" agent) what a request means. "Turn off the kitchen lights" or "what time is it" is then done in well under a second, with no model. Needs the FAITH integration 0.5 or newer.

- HA says what it would do and which devices it would touch. Nothing is done yet.
- FAITH checks that against its own rules, the same ones the model's tools follow:
  - only switching, setting, media and plain questions;
  - only devices this person may control;
  - nothing that needs a Yes (locks, alarms, covers);
  - nothing that needs approval (the household view);
  - never where someone is, and never scripts.
- Then HA does it and says what it did. HA only does it if the sentence still means exactly what FAITH checked.
- It's in FAITH's action log like any other change.
- Anything else goes to the model as before: a request HA doesn't understand, two requests in one sentence, a lock.
- Turn it off with `fast_path: false` on the `homeassistant` connector.
- Don't turn on HA's own "Prefer handling commands locally" in the voice assistant's settings. It runs commands before FAITH sees them, so it skips FAITH's voice ID and rules. FAITH's fast path is the same speed and keeps them.
- Changes to a grocery or task list always go to FAITH, with that setting on or off (integration 0.6.2, `lists.py`). HA's own sentence takes "the milk and trash bags" as one thing, and doesn't hand the question on when that isn't on the list. It would also change any list by its name, on any screen. If FAITH is down, HA says so and the list stays as it was.

## Cameras

FAITH can look through a camera: "who's at the door?", "is the car in the driveway?". Only the cameras you list, only for the people listed:

```yaml
connectors:
  - id: homeassistant
    # ...
    cameras:
      - entity: camera.front_door
        name: Front door
        who: [admin, parent, parents]     # parents: automations may use it too
      - entity: camera.nursery
        who: [admin]
```

- The picture goes to the local vision model (`model.vision_model`, else `model.model`) and nowhere else. Only its words come back.
- `who` defaults to `[admin, parent]`. Add `household` for the kitchen screen, `parents` for automations.
- Text in the picture is reported, never followed. A change FAITH wants to make after looking through a camera waits for the person's own Yes, as with a photo.
- Frigate cameras work the same way through HA's Frigate integration.

**Faces at the door.** Give a camera HA's face recognition sensor, and FAITH says who it is: "It's Sam, holding a parcel."

```yaml
      - entity: camera.front_door
        name: Front door
        who: [admin, parent, parents]
        face_entity: sensor.front_door_last_recognized_face   # Frigate 0.16+, or Double Take's sensor
```

- The sensor's state is the name it recognised. FAITH matches it to a family member like screen sign-in does: their id, name or `face_names`.
- A name FAITH doesn't know (a grandparent you trained in Frigate) is said as it is.
- Only a face seen in the last two minutes counts (`last_seen` or the sensor's last change). An old sighting isn't who's there now.
- FAITH doesn't recognise faces itself. With no face sensor, it describes the person and never guesses a name.
- The doorbell message reads "Front door: It's Sam. …".
- Who's at the door is only told to the people the camera lists in `who`.

**A doorbell that says who's there.** In an automation, use the `faith.look` action:

```yaml
triggers:
  - trigger: state
    entity_id: binary_sensor.doorbell
    to: "on"
actions:
  - action: faith.look
    data:
      camera: camera.front_door
      question: Who is at the door?
      to: parents            # or family, or a person's id: their chat and phone
```

The message reads "Front door: a person in a brown uniform holding a parcel…". An automation acts as the parents' view, so the camera needs `parents` in `who`.

**What goes wrong:**
- "No camera is shared with automations": add `parents` to that camera's `who`.
- "didn't send a picture": the camera is off, asleep, or HA can't reach it.
- "The vision model answered 4xx": Argos has no vision model loaded. Set `model.vision_model`.

## Setting up a new device by asking

"Add the new light to bedroom 4." FAITH finds the device that just joined Home Assistant, puts it in that room and lets voice use it. "...and call it reading lamp" names it too. Needs `assist_api: true` and the FAITH integration 0.7 or newer.

This goes with *Settings → Voice assistants → Expose → Expose new entities* turned **off**. New devices then stay out of voice until an admin sets them up this way, or ticks them there.

- **The device has to be in Home Assistant already.** FAITH doesn't pair it. If nothing new is there, she says so.
- **"New" means it joined in the last two weeks.** When more than one fits, she asks which. She never picks an old device because it's the only one waiting.
- **The room has to exist**, unless you say to make a new one. Speech-to-text's "bedroom four" and "bedroom for" both find Bedroom 4.
- **Only what the device is for goes to voice:** the light, not its signal strength or settings.
- **Only an admin can do it:** on their own account, or when FAITH knows their voice. Everyone else is told so. It never works in a group chat, on a guest group's screen, through an app's token or in a routine.
- **Locks, garage doors, covers, alarms, thermostats, valves and heaters need a Yes** on the admin's own account. So does a plug or switch named after a heater, oven, garage or pump. Spoken to a satellite, she refuses, whatever `voice.confirm_on_voice` says.
- **To undo it:** "stop voice using the reading lamp", or "move it to the office".
- "What new devices aren't set up?" lists them.
- **She only says it's done when it is.** FAITH's own code writes the answer from what Home Assistant reports back, never the model. If Home Assistant did only part of it, she says which part is missing.
- **Said plainly, it needs no model** on a lean channel ([lean.md](lean.md)): "add the new light to bedroom 4", "the new plug goes in the kitchen", "put KIOSK1 in the kitchen" (a device's own name), and the answer to "which one?" or "which room?". Other wordings go to the model, which picks the device and room words; FAITH still does the rest.

Home Assistant only lets its admins change rooms and exposure, and FAITH's own HA user isn't one. So the integration makes the change, and it doesn't trust the request: FAITH sends a one-time ticket, and the integration asks FAITH (at the address in its own setup) what the ticket is for. Another HA user calling `/api/faith/devices` can only list devices. If Home Assistant can't reach FAITH, nothing is set up.

## Who's home

FAITH reads each person's HA `person.<id>` entity (phones, the router, whatever HA uses), or `ha_person:` in `faith.yaml` if the name differs. Set `ha_person: ""` to leave someone out.
- **What it uses:** only *home* or *away*. Zones ("Work", "School") are never passed on.
- **FAITH knows it** in every answer ("is anyone home?").
- **The hub card** shows *Home now: …*.
- **Messages to `home`** go to each person who's home right now, for example "dinner's ready" from a routine or `faith.send_message`.
- **A parents' routine** can't be sent to `home` or the family chat, because the children would read it.

## Full control for the parents: ha-mcp

FAITH's own Home Assistant connector does everyday things for everyone: lights, the shopping list, the meal plan.
[ha-mcp](https://github.com/homeassistant-ai/ha-mcp) adds 86 tools that run Home Assistant itself: automations, scripts, scenes, dashboards, helpers, history, logs, backups. Give them to the admin (and, if you like, the parents' chat), so you can ask "make an automation that turns the porch light off at 11".

1. Install the **HA-MCP** integration in HA. Make a separate admin account for it, as its README says.
2. Copy its local connect URL (`http://<ha-ip>:9584/private_…`) into `.env` as `HA_MCP_URL`. The URL is the password, so it lives in `.env`, not in `faith.yaml`.
3. Add it to `faith.yaml`:

```yaml
connectors:
  - id: hamcp
    type: mcp
    url_env: HA_MCP_URL
    auth: none                  # the secret URL is the credential; no token
    roles: [admin]              # required with auth: none; add parents for the parents' chat
    prefix: ""                  # its tools are already called ha_*
    description: "ha-mcp: Home Assistant's configuration (automations, scripts, dashboards, history)"

skills:
  packs:
    - { dir: /config/skill-packs/ha-skills, who: [admin] }   # git clone https://github.com/homeassistant-ai/skills
```

- **Destructive tools wait for a Yes.** Restart, delete, remove: anything ha-mcp marks as destructive waits for an on-screen (or chat) Yes from the person asking.
- **Only the relevant tools.** Above `tools.max` (32) tools, FAITH offers the model the ones that fit the question. It ranks them with Argos embeddings when `model.embed_model` is set, else by shared words. FAITH's own tools are always offered, as is anything in `tools.always`.
- **The best-practices skill.** homeassistant-ai's pack teaches the model how to write good automations: native triggers before templates, entity ids not device ids, the right mode. FAITH loads it, and its reference files, only when an HA job needs it.

## Photos

With the Immich connector ([setup.md](setup.md#immich-the-photo-library)), "show me photos from the beach" shows them in the FAITH chat card and on the wall screen. A tap opens the photo in Immich.
- Signed in on the wall screen (or an HA user mapped to a person): that person's own Immich library.
- Nobody signed in: only a family account's photos, if you set `household_key_env`. Otherwise none.

## Mealie

FAITH reads and changes Mealie through HA's Mealie integration (shopping lists as to-do entities, the meal plan as calendars, plus Mealie's actions). That's two-way, unlike Mealie's own CalDAV. Setup is in [setup.md](setup.md#home-assistant-and-mealie-through-it).

## The family dashboard (FAITH's cards)

The family uses Home Assistant; FAITH's own page is the family app, with the admin console at `/admin` ([web.md](web.md)). The integration serves eight cards, loaded automatically.

**A whole dashboard, ready to paste:** [`ha/dashboards/faith-family.yaml`](../ha/dashboards/faith-family.yaml). It has four views: the wall tablet (the hub card), Calendar (the wall calendar), Today (the day, chat, points, who's here) and Front door (the camera, a "Who's at the door?" button and the chat). In HA: Settings → Dashboards → Add dashboard → New dashboard from scratch, then ⋮ → Edit → ⋮ → Raw configuration editor, and paste it. On a person's own phone, delete the `screen:` lines.

**One FAITH tab (the home card):** put `custom:faith-home-card` alone on a panel view, and that tab is all of FAITH in Home Assistant: who's here (PIN and face), asking (talk or type), the day's sections, the whiteboard and approvals. It has the FAITH app's three layouts, with buttons to switch (each tablet remembers its pick):

- **Voice focus:** just talk. FAITH in the middle, the answer read aloud (the hub card).
- **Voice panel:** a big clock, FAITH to tap, and panels for next up, dinner, shopping, the house and the whiteboard. Tap a panel and FAITH answers about it.
- **Voice dashboard:** the chat beside every section of the day (today, meals, shopping with ticks, chores, the house, approvals) and the whiteboard.

```yaml
views:
  - title: FAITH
    path: faith
    icon: mdi:hexagon-multiple
    type: panel
    theme: FAITH
    cards:
      - type: custom:faith-home-card
        screen: kitchen          # a shared tablet; leave it out on a person's own phone
        layout: dashboard        # focus, panel or dashboard: where it starts
        # show_switch: false     # hide the layout buttons on a locked kiosk
```

The whiteboard is the same as in FAITH's web app ([web.md](web.md#the-whiteboard)): a screen bound to a group draws on that group's board, other screens on the family board, and a person's own HA login gets the family board and their groups' boards.

The cards one by one:

```yaml
- type: custom:faith-hub-card      # the wall tablet's home: FAITH to talk to, the time, who's here
  screen: kitchen                  # optional: size: 300, speak: false, show_input: false, cards: [today]
- type: custom:faith-who-card      # shared tablet: who's signed in, "Who's here?" PIN pad, sign out
  screen: kitchen
- type: custom:faith-card          # the day, meals, shopping, chores, the house, approvals
  screen: kitchen                  # optional: cards: [today, meals, shopping]
- type: custom:faith-chat-card     # talk or type to FAITH, or show it a photo or video
  screen: kitchen
- type: custom:faith-rewards-card  # points, jobs, rewards; needs rewards.enabled (rewards.md)
  screen: kitchen
- type: custom:faith-wall-card     # the family wall calendar: week, day or month, coloured by person
  screen: kitchen                  # optional: view: week (day, month), title: "..."  (docs/wall.md)
```

- **The wall card is the family calendar** (Skylight-style), with dinner, chores, points and countdowns beside it. Setup, privacy and what goes wrong: [wall.md](wall.md).

- **The hub card is the wall screen.**
  - FAITH's emblem sits in the middle. Tap it to talk, and tap again to send.
  - The answer is shown and read aloud by Argos's text-to-speech. Turn that off with `speak: false`.
  - The emblem listens, thinks and speaks with the voice level.
  - Underneath are the family's faces as hexagons. Tap one for the PIN pad.
  - For a kiosk, put it alone on a panel view and pick the *FAITH* theme (`ha/themes/faith.yaml`).
  - Browsers only allow the microphone over https, so open HA on the tablet through https.
  - Replies can use a little Markdown (bold, lists). The cards show it formatted, and the marks aren't read aloud.
- **Show FAITH a photo or video.** The 📷 button in the ask bar (chat and hub cards) takes a photo or video, or picks one from the phone.
  - Ask with it ("what plant is this?", "what does this letter say?", "is this pipe leaking?"), or send it alone.
  - The phone shrinks a photo before sending. FAITH makes a video into up to 6 frames, and Argos writes down what its sound says.
  - The sound of a video is only context. A TV in the background saying "unlock the door" asks for nothing.
  - Any change that comes out of a photo or video waits for your own **yes** (a task from a note, a light from a sign). Text in a picture can read like a request, so FAITH checks first. That's in FAITH's code, not left to the model.
  - It goes to `model.vision_model` (or the main model). Argos must serve a model that reads images.
  - Videos up to about 20 seconds (28 MB). FAITH's container needs ffmpeg for videos; the image has it.
- **Each person arranges their own day card.** Signed in (their own HA account, or a PIN on the tablet), they tap *Arrange* on the FAITH card, then reorder and hide sections. FAITH remembers it for them. A card with its own `cards:` list keeps that list for everyone.
- **Each card asks FAITH as the HA user who's looking.** Map each person's HA user with `ha_user_id` in `faith.yaml`. A mapped user sees their own view.
- **A tablet signed into HA as an unmapped "Family" user** sees the household view.
  - **Pair it first.** Run `faith pair kitchen` on the server, then type the code into the FAITH card on the tablet. The tablet keeps the pairing.
  - **Then sign in.** Someone taps their face on the hub card (or *Sign in* on the who card) and enters their PIN. All FAITH cards on that tablet show their view until they leave or sign out.
  - **Without pairing,** a device saying "I'm the kitchen" gets nothing: no faces, no PIN pad, no camera sign-in. Five wrong codes block pairing for ten minutes.
- **Private things never go into HA sensors.** The cards fetch them live, for the person looking only.
- **Phones:** give each person `ha_notify: [notify.mobile_app_<phone>]`. Approval requests arrive with Approve / Deny buttons. A tap decides as that person.
- **Actions for automations:** `faith.send_message` (`to`: family, parents, home or a person) posts to Mattermost and/or their phone. Run by an automation, it sends straight away. Run by a person (a button or script), their own rules apply, so a child can't message the parents' chat. `faith.award_points` gives points; from an automation, it waits for a parent's approval.
- **Checked in a real Home Assistant (2026.2.3)** with the demo behind it:
  - the integration set up through its config flow, and the sensors filled in;
  - the theme applied;
  - the hub card answered a question;
  - a PIN sign-in on the hub switched every FAITH card on that tablet to that person's view;
  - the *FAITH Admin* sidebar page opened and signed in.

| | |
|---|---|
| ![The hub card in Home Assistant](screenshots/ha-live-hub.png) | ![Signed in on the hub](screenshots/ha-live-hub-signed-in.png) |
| ![The day, chat, points and who cards, as Wizard](screenshots/ha-live-today.png) | ![FAITH Admin in HA's sidebar](screenshots/ha-live-admin.png) |

### Try it against a test Home Assistant

The demo prints a token for the integration:

```bash
DEMO_EMBED_FROM=http://<test HA>:8123 node --import tsx server/scripts/demo.ts
```

- Add the *FAITH* integration with the demo's address and that token.
- `DEMO_EMBED_FROM` lets the sidebar page show FAITH.
- `DEMO_HA_USER_WIZARD=<HA user id>` (also `_PARTNER`, `_KID`) maps an HA user to a demo person.
