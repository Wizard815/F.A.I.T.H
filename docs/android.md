# The Android app

FAITH on your phone: ask, talk, show it a photo, say Yes to a held change, and get FAITH's messages as notifications. It follows [clients.md](clients.md), like D.A.S.H and the desktop app.

## What it does

- **Sign in once** with your FAITH id and password. The phone keeps a key for you (encrypted with the Android Keystore), never the password. *Sign out of this phone* removes the key on FAITH too.
- **Ask**, typed or by voice: hold the 🎙 button, tap again to send. The answer is written as it comes. *Read answers aloud* uses FAITH's own voice (Argos).
- **Yes / No** cards for held changes (a lock, the garage), on your own phone, by you.
- **Photos.** The 📷 button picks one, or **Share → FAITH** from any app (Photos, the browser). It's made a 1600 px JPEG on the phone first.
- **Notifications** from FAITH's inbox: a bigger job's answer, the doorbell, approvals to decide. Checked every 15 minutes in the background (Android's shortest), and live while the app is open. No Google push: nothing goes through the cloud.
- **The phone's assistant.** Settings → Apps → Default apps → **Digital assistant app** → FAITH. Long-press home (or power, on some phones) opens FAITH listening.
- **Photos from your library:** "show me photos of Robin at the beach" shows them in the answer, from your own Immich account. Tap one to open it in Immich.
- **New topic** starts a fresh conversation.
- **Projects**, the third tab: your family projects ([projects.md](projects.md)). Your own, Family and (for grown-ups) Parents, each with its background threads grouped by stage: needs you, working, ready for review, done and put away. Tap one to read it, send it more to do, or put it away. *Start a thread* picks the project. Words going to Family or Parents show a Yes card first, because everyone there reads them. Tick *Throwaway* (your own project only) for a private thread that keeps nothing and is deleted when you put it away.
- **Board**, the second tab: the info board ([dashboard.md](dashboard.md)). Your morning brief (*Write it now*), the weather, FAITH's day cards, your projects (tap the status to move one), your log (*Log it*), news, and for admins uptime and FAITH's server. Bringing projects over from Pondering Orb is on the desktop app.

## Three layouts

Pick one in Settings (the ⋮ menu → Voice focus / Voice panel / Voice dashboard). Each person picks their own, on each device.

| Layout | For | What's on screen |
|---|---|---|
| **Voice focus** | Just talking: a desk, a bedside, when you don't need a screen | FAITH (tap it, to talk), what it heard, its answer, and a Yes for a held change. Every answer is read aloud. A small *Projects: 1 needs you* button shows when a thread wants you. |
| **Voice panel** | A kitchen or hallway screen, like a smart speaker with a display | A big clock, the weather and a few panels: your brief, next up, dinner, shopping, the house, projects. Tap a panel and FAITH tells you about it (Projects opens the list). A big Talk button. |
| **Voice dashboard** | Everything | Ask, the Board (projects, log, brief, weather, news), Projects (the family threads) and the Inbox. |

- In both voice layouts FAITH answers in a few plain sentences, made for reading aloud, and can still use everything you can (your calendar, the house, your notes, the board).
- They start on a clean screen. The conversation carries on behind it, so "and tomorrow?" still works.
- A change that needs a Yes (a lock, the garage) always shows Yes and No on the screen, in every layout.
- Voice panel goes back to its panels after half a minute of quiet.
- Both show FAITH's emblem, as on the web screens: the d20 with its hive of bees. It turns slowly when idle, draws in and glows with your voice while it listens, spins up while it thinks, and pulses while it speaks. With Android's animations off (Accessibility → Remove animations) it stays still.

**What goes wrong:**
- Nothing is read aloud: FAITH's voice (Argos's text-to-speech) isn't set up, or the computer's sound is off. The answer still shows.
- A panel is missing: that part isn't set up on FAITH (no meal plan, no shopping list, no weather entity), so there's nothing to show.

## Get the APK

Every change to `android/` on main makes a release with **FAITH-android.apk**, signed with FAITH's one permanent key, so each new one installs over the last and you stay signed in.

**With Obtainium (updates by themselves):**

1. In Obtainium, tap **Add App** and paste `https://github.com/Wizard815/F.A.I.T.H`.
2. Set **Filter release titles by regular expression** to `^FAITH for Android` (the repository also has desktop releases).
3. Tap **Add**, then **Install**. Obtainium tells you when a newer `android-v0.2.<n>` is out.

**By hand:** open **Releases** on the repository's front page and download FAITH-android.apk from the newest *FAITH for Android* release, or use the fixed link `https://github.com/Wizard815/F.A.I.T.H/releases/download/apps-latest/FAITH-android.apk`. Open it on the phone and allow installing from that app once.

- Pull requests and other branches build the APK too: **Actions → android**, the run's **faith-android-apk**. Those are for testing; they don't make a release.
- The run also checks the screen snapshots. If a screen changed on purpose, run `./gradlew recordPaparazziDebug` and commit the images; the run's **paparazzi-diffs** shows what changed.

### Signing key

One key signs every release, forever. Android refuses an update signed with a different key: you'd have to uninstall, install again and sign in again on every phone.

- It lives in the repository secrets `FAITH_KEYSTORE_B64` (the `.jks` file, base64) and `FAITH_KEYSTORE_PASSWORD`. The alias is `faith` (override with `FAITH_KEY_ALIAS`). Keep a backup of the `.jks` and its password somewhere safe.
- Without those secrets the run still builds an APK, signed with a throwaway key, and makes **no** release, so no phone gets an APK it can't update.
- Never make a new key. If the key is lost, every phone has to uninstall and install again.
- Added the secrets after the last change to `android/`? Open **Actions → android → Run workflow** on main to make the first release.
- The version number is the workflow's run number. Don't rename or delete `.github/workflows/android.yml`: the count would start again at 1, and phones refuse an older version.

## Build it

Needs JDK 17+ and the Android SDK (Android Studio, or the command-line tools with `platforms;android-35` and `build-tools;35.0.0`).

```bash
cd android
echo "sdk.dir=$HOME/Android/Sdk" > local.properties
./gradlew assembleDebug testDebugUnitTest
```

The APK is `android/app/build/outputs/apk/debug/app-debug.apk`. Copy it to the phone and open it (allow installing from that app once).

- A release build (`./gradlew assembleRelease`) is signed with the debug key unless you set `FAITH_KEYSTORE` (path to the `.jks`) and `FAITH_KEYSTORE_PASSWORD`. Keep the key out of git.
- **See the screens without a phone:** `./gradlew recordPaparazziDebug` draws the emblem, Voice focus (light and dark, and with a project waiting), Voice panel, and the Projects list and a thread into `app/src/test/snapshots/images/`.
- **Check it against your FAITH** without a phone: `FAITH_URL=http://<faith>:8097 FAITH_PERSON=sam FAITH_PASSWORD=… ./gradlew testDebugUnitTest --tests '*LiveContractTest*'`. It signs in, asks, says No to a held lock, and signs out. Add `FAITH_HA_TOKEN` (the HA integration's FAITH token) to test the inbox, `FAITH_AUDIO=talk.m4a` to test speech-to-text, and `FAITH_TTS=1` to test reading aloud.

## On the phone

- FAITH's address is usually `http://<server>:8097` on the home Wi-Fi. The app allows plain http for that. Outside the house, use your reverse proxy's `https://` address. That only works if the proxy lets the app reach `/api/` without its own login page: behind Authentik, the app says the address sends it to a web login page, and you need the home address (or a VPN).
- Every person needs a FAITH password to sign in (FAITH's admin page → People → Set).
- Children can use it. FAITH's rules for children still apply.
- Home screen widgets: long-press the home screen → Widgets → FAITH, then pick one ([docs/widgets.md](widgets.md)).

**What goes wrong:**
- "FAITH isn't answering": you're not on the home Wi-Fi, or FAITH is down.
- The board is missing a part (weather, news, uptime): it isn't set up in `board:` in faith.yaml, or it's not for your role.
- "This phone isn't signed in to FAITH any more": the key was removed (*Tokens & screens* on the admin page, or `faith token revoke`). Sign in again.
- No notifications: allow them for FAITH in Android's settings, and don't put FAITH in battery "Restricted" mode (it can't check the inbox then).
- The assistant gesture opens Google: pick FAITH as the digital assistant app (above).

## Not built yet

- Photos taken straight from the camera (the 📷 button picks existing photos for now). Sideways phone photos are turned upright before sending.
- A home screen widget with today's plan.
- Approving the household's requests from the board (the desktop app has it).
- Signing in with a passkey instead of a password.
