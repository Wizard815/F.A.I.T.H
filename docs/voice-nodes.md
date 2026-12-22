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
- **The node can't join Wi-Fi.** These boards only use 2.4 GHz.
- **Port 10900 has no password.** HA's protocol has none, and the audio isn't encrypted. Keep it on your home network, and never publish it to the internet.
- **HA changes the protocol.** This is a Labs feature and may change. HA then says "unsupported version", and wakes count without the check.

A node is a shared screen without a screen: it gets the household view, and changes need approval as on any satellite. See [who's speaking](home-assistant.md#voice-a-jarvis-for-the-house) for voice ID.
