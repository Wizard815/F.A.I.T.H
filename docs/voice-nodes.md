# ESP32 voice nodes: "Hey Faith" in every room

A voice node is a small ESP32 board with a microphone and a speaker, running [ESPHome](https://esphome.io). It hears "Hey Faith" or "Okay Faith" itself, then Home Assistant does the rest with the FAITH assistant.

```
node: "Hey Faith" (its own chip) -> HA: was it really said? (FAITH, port 10900)
  -> speech-to-text -> FAITH -> FAITH's voice -> the node's speaker
```

No sound leaves the node until it wakes.

## Which boards

| Board | File | Second check |
|---|---|---|
| **Waveshare ESP32-S3-AUDIO-Board** (also sold as Wonrabai's "AI Smart Speaker Dev Board") | `esphome/faith-waveshare-audio.yaml` | yes |
| Home Assistant Voice Preview Edition | `esphome/faith-voice-pe.yaml` | yes |
| ESP32-S3-BOX-3 | `esphome/faith-s3-box-3.yaml` | yes |
| ESP32-S3-BOX (the first one) | `esphome/faith-s3-box.yaml` | yes |
| M5Stack Atom Echo | `esphome/faith-atom-echo.yaml` | no, it has too little memory |

Each file is ESPHome's own firmware for that board, at a fixed version (for the Waveshare board, [Michal Zaniewicz's](https://github.com/MichalZaniewicz/esphome-waveshare-esp32-s3-audio-va), MIT), with FAITH's wake word in place of Okay Nabu, Hey Jarvis and Hey Mycroft. The Voice PE keeps "stop", its lights, its dial and its timers.

The Waveshare board removes its own sound from the microphone, so "Hey Faith" works while it talks or plays music. It's also a speaker for Music Assistant, with timers, a light ring and volume buttons.

Another ESP32-S3 board with PSRAM can use `faith-s3.wake.yaml` the same way. It needs its own pins.

## Set up

You need Home Assistant 2026.12 or newer and ESPHome 2026.12.1 or newer.

**1. FAITH.** Update FAITH's container and publish port 10900 (it's in the compose examples). Check it from another computer: `http://<server-ip>:10900/info` lists "hey faith or okay faith".

**2. Home Assistant's second check.**

1. Settings → System → Labs: turn on **Next-generation voice**.
2. On Home Assistant OS this installs HA's own Voice Support app by itself. That app doesn't know "Hey Faith". Go to Settings → Devices & services → **Voice support** and delete that entry. HA removes the app with it.
3. Add integration → **Voice support**. Clear **Use the official Voice Support app**, then enter `<server-ip>` and port `10900`.

HA can use only one of these. While it uses FAITH's, "Okay Nabu" and the other built-in words get no second check on other satellites. They still work.

This changes more than the nodes: HA then asks FAITH where every spoken command ends, on the wall tablets too. Test one tablet after you turn it on. To go back, delete the Voice support entry and turn the Labs feature off. HA then does it itself again.

**3. The node.**

1. Copy the whole `esphome/` folder into the ESPHome add-on's folder (`/config/esphome`), with `models/`.
2. Put the four values from `secrets.example.yaml` in ESPHome's Secrets.
3. Open the board's file. Change `name` and `friendly_name` for the room (`faith-kitchen`, "Kitchen FAITH"). For a second node of the same kind, copy the file under another name.
4. Connect the board by USB and choose **Install**. Later updates go over Wi-Fi. If the computer doesn't see the board, hold BOOT while you plug it in.
5. HA finds the node. Add it, choose its area, and set its **Assistant** to the FAITH one.

The area matters: "turn off the lights" means the lights in the node's room.

**4. Check it.** Say "Hey Faith, what time is it?". FAITH's log says `heard 'hey faith'` with the node's name. If it never does, HA isn't asking for the second check: see below.

## Always listening: what is kept

| Step | Where the sound goes | Kept? |
|---|---|---|
| Waiting for "Hey Faith" | Only the board's own memory. The last 2 seconds are written over again and again | No |
| It woke | Those 2 seconds go to FAITH for the second check | No. FAITH logs only the node's name, and whether the wake word was there |
| Your command | Home Assistant, then speech-to-text | The sound isn't kept by FAITH. The words are, as a chat, like anything you ask her |

- The board's log is set to INFO. At DEBUG (these firmwares' own setting) it would write every spoken sentence and answer in the log.
- Home Assistant keeps the words of the last few voice runs in memory for its Assist debug view. They're gone after a restart. Don't set `debug_recording_dir`: it saves the sound to files.
- **Microphone Mute** on the node's page in HA stops the listening.

## What the board does by itself

- **On the board:** hearing the wake word, hearing "Stop", removing its own sound, volume, lights, sounds, and a running timer's countdown and ring.
- **Not on the board:** understanding a free sentence, FAITH's answers and her voice. The chip is far too small for that. It needs Wi-Fi, Home Assistant and FAITH.
- **Possible, not built:** a few fixed phrases ("lights off"), each trained as its own small wake word. Espressif's own [MultiNet](https://docs.espressif.com/projects/esp-sr/en/latest/esp32s3/speech_command_recognition/README.html) knows up to 200 fixed phrases, but ESPHome doesn't include it, so it would mean other firmware. Without Wi-Fi such a phrase could still only work something wired to the board.

## The Waveshare board's buttons and connectors

| Part | What it does with this firmware |
|---|---|
| K1 | Volume down |
| K2 | Play or pause. While a timer rings: silence it |
| K3 | Volume up |
| BOOT | Hold it while plugging in USB to flash. Otherwise nothing |
| RESET | Restarts the board |
| SD card slot | Not used. It could hold sounds or music for when the network is down, with an [outside ESPHome part](https://github.com/n-serrette/esphome_sd_card). It doesn't help the wake word, the speed or the memory. Don't use it to record |
| Screen connector (18 pins, SPI) | Not used. ESPHome can drive small SPI screens, for a clock, timers or FAITH's answer. Waveshare's demos use its 1.47 inch touch screen |
| Camera connector (24 pins) | Not used. Leave it empty: a camera shares pins that decide whether the board starts, and shares lines with USB |
| Pin headers | They carry the screen's pins, so it's a screen or your own parts, not both. Sensors that use I2C (temperature, presence) can share GPIO10 and GPIO11 |
| Battery plug (MX1.25, 3.7 V lithium) | Runs the board without USB. It listens all the time, so expect hours, not weeks. The battery level can't be read without soldering |
| Clock battery | Not needed: the time comes from Home Assistant |

## Tuning

- **Waveshare board and Voice PE:** the node's page has **Wake word sensitivity**. Try "Moderately sensitive" if it misses you. On the Waveshare board, turn **mic gain** up too, or set `aec_mic_slot: '2'` under `substitutions:` to use its other microphone.
- **BOX:** change the number in `faith-s3.wake.yaml`. 217 is 0.85, 191 is 0.75.
- With the second check on, the node listens more eagerly (0.85), because FAITH drops the mistakes. Without it, it's stricter (0.97), and it misses more.

The model was trained on computer voices. On voices it never heard, it caught 91 of 108 at 0.85 and about 3 in 4 at 0.97. These were test recordings, not these boards' microphones across a room. The real fix for a voice it misses is 20 to 50 recordings of that person near a node, then training again.

The model in `esphome/models/` was trained with sound collections that allow only non-commercial use. Keep it for the house.

## What goes wrong

- **It wakes by itself, and FAITH's log never mentions the node.** The second check isn't on. Look at the Voice support entry in HA: it must point to port 10900, not to HA's app. The node's active wake word must be "Hey Faith or Okay Faith".
- **It wakes by itself, and the log says `heard`.** Something said close to "Hey Faith" ("hey Fay") passes both checks.
- **The Atom Echo wakes by itself.** It has no second check. On its page in HA, set **Wake word engine location** to "In Home Assistant", and add FAITH's wake word service to the assistant ([home-assistant.md](home-assistant.md#wake-words-hey-faith-or-any-phrase)). It then streams sound to HA all the time.
- **Commands are cut off, or it waits too long after you stop.** Change **Finished speaking detection** on the node's page in HA. FAITH uses that time.
- **"No text recognized" after a wake.** Speech-to-text started too late or heard nothing. Look at the assistant's debug view in HA.
- **Two nodes hear you.** HA keeps the first one and drops the other, if both wake within two seconds. The one it keeps may not be the closest.
- **A wall tablet answers too.** HA's rule may not cover the tablets, because they check the wake word their own way. Don't put a node in the same room as a tablet, or turn off wake word listening on that tablet.
- **The Waveshare board starts with no microphone and dark lights** after it was unplugged. Some boards do this. Press its reset button.
- **The node can't join Wi-Fi.** These boards only use 2.4 GHz. A hidden Wi-Fi name works.
- **The node is on another network than Home Assistant (an IoT VLAN), and HA doesn't find it.** Discovery doesn't cross networks. Give the node a fixed address, and add it in HA by hand: Add integration → ESPHome → that address. HA must reach it on TCP 6053, and 3232 for updates.
- **It hears you, but doesn't answer aloud, from another network.** It fetches the answer from HA on TCP 8123: allow that. HA's local address (Settings → System → Network) must be one the node can reach: an IP, not `homeassistant.local`.
- **Port 10900 has no password.** HA's protocol has none, and the audio isn't encrypted. Keep it on your home network, and never publish it to the internet.
- **HA changes the protocol.** This is a Labs feature and may change. HA then says "unsupported version", and wakes count without the check.

A node is a shared screen without a screen: it gets the household view, and changes need approval as on any satellite. See [who's speaking](home-assistant.md#voice-a-jarvis-for-the-house) for voice ID.
