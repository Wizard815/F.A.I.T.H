# Handoff: F.A.I.T.H

For any model or person picking this repo up without the earlier chats. Written 2026-12-24. Code and docs in this repo win over this page when they differ.

FAITH is the family's assistant: a server, a web app, a Home Assistant integration, an Android app and voice nodes.

## Read first
- `AGENTS.md`: layout and rules.
- `docs/architecture.md`, then `docs/speed.md`, `docs/lean.md` and `docs/devices.md` if your branch has it.
- Handoff share: `threads/ha-instant-updates.md`, `faith-device-setup.md`, `faith-spoken-answers.md`, `hey-faith-and-ha-model.md`, `esp32-voice-nodes.md`, `rewards-and-money.md`.

## Where things stand
- **What runs live since 2026-12-24 is `main` at `37305b8`** (PRs 12, 14, 16 and 18 to 21), plus one Dockerfile line that is in PR 22.
- **Merge PR 22 before the next build from `main`.** Without it the image misses `wakeword/confirm.py` and wake words don't start.
- `lean.tools` (a fixed tool list for the small model) is on in the live setup.
- PR 17 and branch `rewards`: points, edits that ask first, money view on a tablet. Wizard wants this kept **out of main**. `rewards` has PR 17 and PR 18, but may lack the newest `main`.
- The small model stays Gemma 4 E2B for now. LFM3-VL-2B, Wizard's pick to follow it, still lost to E2B on FAITH's own test requests on 2026-12-24.

## Next steps
- Have someone try the voice fixes by voice: list changes, "this coming week", tomorrow's weather.
- Merge PR 22 (Wizard's yes).
- The small model often offers to check tasks and chores instead of checking. Give those direct answers in code, as for groceries and weather, and send a warm-up question after a restart.
- Train LFM3-VL-2B only when the graphics cards are safe, and switch only if it beats E2B in `server/scripts/eval.ts`.
- Record 20 to 50 real samples per person to improve the wake word.

## Build and check
- `npm test`; `npm run build -w web`; after touching cards `npm run build:cards -w web`.
- `cd ha && pytest`. Android: `cd android && ./gradlew assembleDebug testDebugUnitTest`.
- The whole thing with fakes: `node --import tsx server/scripts/demo.ts`.

## Don't
- Don't push the servers' own local FAITH branches: two commits in them hold private details. Use `handoff/faith-live-20261224`.
- Don't change any app signing key. Installed apps would stop updating.
- Don't put a changing line (such as the time) near the top of the system prompt. It breaks the prompt cache and makes every answer slow.
- Don't put addresses, hostnames, logins, people's names or keys in this repo. Secrets live in environment files on the servers; docs name the variable only.
- Don't deploy, restart or change live settings without Wizard's OK. Tag the running image first so there is a way back.

## The rest of the notes
The full handoff (all systems, live paths, per-topic notes, project memory) is on the homelab NAS share: `HomeLab/handoff/START-HERE.md`. It isn't in this repo because it holds private details.
