# FAITH agent guide

FAITH is the family's front-end agent: one container (server + web app) and a Home Assistant integration. Read `docs/architecture.md` before changing auth, connectors or the harness.

## Layout

| Path | What | Check |
|---|---|---|
| `server/` | Fastify + `node:sqlite`: auth, connectors, harness, API | `npm test` (node:test with fake model, MCP and HA servers in `server/test/fakes.ts`) |
| `web/` | React + Tailwind | `npm run build -w web` |
| `ha/custom_components/faith` | HA integration | `cd ha && pytest` (needs `pytest-homeassistant-custom-component`) |
| `server/scripts/demo.ts` | the whole thing with fakes | `node --import tsx server/scripts/demo.ts` |
| `server/scripts/eval.ts` | 15 family requests against a real model (Argos by default), with checks | `EVAL_MODEL_URL=… EVAL_MODEL=… node --import tsx server/scripts/eval.ts`; after prompt or tool changes |
| `server/scripts/eval-live.ts` | the same idea against a real setup (`FAITH_CONFIG`), checking HA, Firefly and the wiki afterwards; it changes things, so use a test setup | `FAITH_CONFIG=… FAITH_DATA=… EVAL_VAULT=… node --import tsx server/scripts/eval-live.ts` |
| `server/scripts/eval-projects.ts` | family projects against a real model: thread stages, throwaways, a private note that tries to leak into Family | `EVAL_MODEL_URL=… EVAL_MODEL=… node --import tsx server/scripts/eval-projects.ts`; after projects prompt or tool changes |
| `server/scripts/eval-devices.ts` | "add the new light to bedroom 4" against a real model and a made-up house | `EVAL_MODEL_URL=… EVAL_MODEL=… EVAL_LEAN=1 node --import tsx server/scripts/eval-devices.ts`; after device set-up or lean changes |
| `server/scripts/sft-lean.ts` | a training set for the small model: FAITH's lean prompt and tools, a made-up house, a local teacher model, right answers only ([docs/train-small-model.md](docs/train-small-model.md)) | `SFT_DRY=1 node --import tsx server/scripts/sft-lean.ts` |
| `wakeword/` | wake words for HA's voice pipeline (Wyoming, Python): any phrase (Vosk) and trained openWakeWord models | `cd wakeword && python fetch_models.py --example && python -m pytest` (needs espeak-ng, ffmpeg) |
| `esphome/` | firmware for ESP32 voice nodes with "Hey Faith" ([docs/voice-nodes.md](docs/voice-nodes.md)); `wakeword/verify.py` is their second check | `cd esphome && esphome config faith-voice-pe.yaml` (needs a `secrets.yaml`) |
| `server/src/wyoming.ts` | speech-to-text for HA's voice pipeline (Wyoming), which also notes who spoke | `npm test`; HA's own client: see `docs/home-assistant.md` |
| `android/` | the Android app ([docs/android.md](docs/android.md)) and its home screen widgets ([docs/widgets.md](docs/widgets.md)), on the [clients contract](docs/clients.md) | `cd android && ./gradlew assembleDebug testDebugUnitTest` |
| `desktop/` | the desktop app (Electron; [docs/desktop.md](docs/desktop.md)), on the clients contract; its own npm package, outside the workspaces | `cd desktop && npm ci && npm test && npm run build && xvfb-run -a npm run e2e` |
| `server/src/remote.ts` | faith-remote: another PC's MCP servers as one connector; it dials in ([docs/remote.md](docs/remote.md)) | `npm test` (`server/test/remote.test.ts`) |
| `server/src/live/` | live conversations you can talk over, from the `faith-live-card` ([docs/live-talk.md](docs/live-talk.md)) | `npm test` (`server/test/live.test.ts`) |
| `server/src/mattermost.ts` | the Mattermost bot (personal, family, parents chats) | `npm test`; real Mattermost: `server/scripts/mattermost/` (see `docs/mattermost.md`) |

## Rules

- **Privacy comes from tokens, not prompts.**
  - Never give the household view a person's token, and never run an approved household request with the approver's token.
  - A source without a token for a view must offer no tools.
  - Group chats (Mattermost family and parents) answer with the household (or parents) tokens, never the speaker's: everyone in the chat reads the answer.
- **Every tool call goes through `Agent.wrap`:** approval, confirmation, then the action log. New tools must not bypass it.
- **Secrets go in env vars only.** Config names the variable (`*_env`, `{ID}` templates). Store hashes, never tokens.
- **Local models only.** Don't add calls to cloud services or fetch fonts or assets from the internet.
- **UI:**
  - Use the tokens in `web/src/index.css` and the components in `web/src/ui.tsx`: warm paper or neutral dark, Fraunces headings, hairline cards.
  - OpenFamily (AGPL) is a design reference only. Don't copy its code.
  - Accessibility basics (from hueyexe/frontend-agent-skills):
    - every control has a name; icon-only buttons get `aria-label`;
    - every input has a label, and a placeholder is only a hint;
    - keyboard focus always shows (the gold ring);
    - state is shown with text, not colour alone (`aria-current`, badges with words);
    - changing results are announced (`role="status"`, `aria-live`);
    - touch targets are 44 px or more.
  - Errors say what happened and what to do, in plain words ("FAITH isn't answering. Check that its container is running").
- **Dependencies:** pin exact versions, at least two weeks old.
- **New behaviour gets a test** against the fakes; security rules (scopes, roles, approvals, confirmations) especially.
- Keep docs in plain, short sentences that say what goes wrong.

Where the work stands and what is next (2026-12-24): [HANDOFF.md](HANDOFF.md).
