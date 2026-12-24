"""The second check for ESP32 voice nodes, spoken to the way Home Assistant 2026.12's voice_support client does."""

import asyncio
import json
import urllib.error
import urllib.request

import pytest

import verify
from conftest import HERE, needs_models

RATE = 16000


class FakeVerifier:
    """Hears whatever the clip's first byte says."""
    wake_words = {"hey faith or okay faith": ["hey faith", "okay faith"]}
    clips: list[int]

    def __init__(self, broken=False):
        self.clips, self.broken = [], broken

    knows = verify.Verifier.knows
    info = verify.Verifier.info

    def end_of_speech(self, silence_seconds, skip_ms):
        class Ends:
            fed = 0

            def feed(eos, pcm):
                if self.broken:
                    raise RuntimeError("boom")
                before, eos.fed = eos.fed, eos.fed + len(pcm)
                return [("stt-vad-start", 500)] * (before < 16000 <= eos.fed) + [("stt-vad-end", 1500)] * (before < 48000 <= eos.fed)

        return Ends()

    def heard(self, pcm, phrases):
        self.clips.append(len(pcm))
        if self.broken:
            raise RuntimeError("boom")
        return "hey faith" if pcm[0] == 1 else None


async def talk(verifier, *, phrase="Hey Faith or Okay Faith", ms=1500, audio=b"\0", seconds=2.0, end=False):
    """One run. Returns what the service said before it closed (nothing = the wake counts)."""
    from websockets.asyncio.client import connect

    async with verify.server(verifier, "127.0.0.1", 0) as srv:
        port = srv.sockets[0].getsockname()[1]
        async with connect(f"ws://127.0.0.1:{port}/run") as ws:
            await ws.send(json.dumps({"type": "run-start", "satellite_id": "assist_satellite.kitchen", "wake_word_phrase": phrase, "wake_word_audio_ms": ms, "silence_seconds": 0.7}))
            pcm = (audio * int(RATE * 2 * seconds))[: int(RATE * 2 * seconds)] if len(audio) == 1 else audio
            try:
                for k in range(0, len(pcm), 1024):
                    await ws.send(pcm[k : k + 1024])
                if end:
                    await ws.send(json.dumps({"type": "audio-end"}))
            except Exception:
                pass  # it may answer and close before it has everything
            return [json.loads(m) async for m in ws]


def test_a_wake_that_is_there_closes_without_a_word():
    v = FakeVerifier()
    assert asyncio.run(talk(v, audio=b"\1")) == []
    assert v.clips == [1500 * 32]  # only the wake word's audio, not the command


def test_a_wake_that_isnt_there_is_rejected_after_a_second_look():
    v = FakeVerifier()
    said = asyncio.run(talk(v))
    assert [m["type"] for m in said] == ["wake-word-rejected"]
    assert v.clips == [1500 * 32, 1800 * 32]


def test_a_word_that_isnt_ours_counts():
    v = FakeVerifier()
    assert asyncio.run(talk(v, phrase="Okay Nabu")) == [] and v.clips == []


async def listen_only(verifier):
    """A run with no wake word to check (a tablet, a button). Is it still open after the audio, and what was said?"""
    from websockets.asyncio.client import connect

    async with verify.server(verifier, "127.0.0.1", 0) as srv:
        async with connect(f"ws://127.0.0.1:{srv.sockets[0].getsockname()[1]}/run") as ws:
            await ws.send(json.dumps({"type": "run-start", "satellite_id": None, "wake_word_phrase": None, "wake_word_audio_ms": 0, "silence_seconds": 0.7}))
            said = []
            for _ in range(70):
                await ws.send(b"\0" * 1024)
            try:
                while True:
                    said.append(json.loads(await asyncio.wait_for(ws.recv(), 0.5)))
            except TimeoutError:
                return True, said
            except Exception:
                return False, said


def test_other_listeners_get_the_end_of_the_command_and_are_never_cut_off():
    # HA takes a closed run as "they stopped talking", so it must stay open, also when the model breaks.
    assert asyncio.run(listen_only(FakeVerifier())) == (True, [{"type": "stt-vad-start", "timestamp": 500}, {"type": "stt-vad-end", "timestamp": 1500}])
    assert asyncio.run(listen_only(FakeVerifier(broken=True))) == (True, [])


def test_trouble_never_blocks_a_wake(monkeypatch):
    assert asyncio.run(talk(FakeVerifier(broken=True))) == []           # the check broke
    assert asyncio.run(talk(FakeVerifier(), seconds=0.5, end=True)) == []  # the audio stopped early
    monkeypatch.setattr(verify, "WAIT_S", 0.2)
    assert asyncio.run(talk(FakeVerifier(), seconds=0.5)) == []         # the audio never came


def test_info_says_which_words_and_nothing_else_is_served():
    async def go():
        async with verify.server(FakeVerifier(), "127.0.0.1", 0) as srv:
            base = f"http://127.0.0.1:{srv.sockets[0].getsockname()[1]}"

            def get(path):
                with urllib.request.urlopen(base + path, timeout=5) as r:
                    return r.headers["Content-Type"], json.loads(r.read())

            kind, info = await asyncio.to_thread(get, "/info")
            assert kind == "application/json" and info["api_version"] == 1
            assert info["wake_words"] == [{"id": "hey faith or okay faith", "phrase": "hey faith or okay faith"}]
            with pytest.raises(urllib.error.HTTPError):
                await asyncio.to_thread(get, "/etc/passwd")

    asyncio.run(go())


@pytest.fixture(scope="module")
def real():
    if not (HERE / "oww" / "silero_vad.onnx").is_file():
        pytest.skip("silero_vad.onnx not downloaded")
    import vosk

    vosk.SetLogLevel(-1)
    common = [w for line in (HERE / "common_en.txt").read_text().splitlines() if not line.startswith("#") for w in line.split()]
    return verify.Verifier(vosk.Model(str(HERE / "vosk-model")), ["Hey Faith or Okay Faith", "hey zzyzx"], common, HERE / "oww" / "silero_vad.onnx")


@needs_models
def test_real_speech(real, say):
    assert list(real.wake_words) == ["hey faith or okay faith"]  # a word it can't hear isn't offered
    both = real.knows("Hey Faith or Okay Faith")
    for text in ["hey faith", "okay faith"]:
        assert real.heard(say(text)[RATE:-RATE * 2], both) == text
    for text in ["turn off the kitchen lights", "what's the weather", "hey there"]:
        assert real.heard(say(text)[RATE:-RATE * 2], both) is None, text


@needs_models
def test_the_end_of_a_real_command(real, say):
    def events(pcm, **k):
        eos = real.end_of_speech(0.7, k.get("skip_ms", 0))
        return [e for i in range(0, len(pcm), 1024) for e in eos.feed(pcm[i : i + 1024])]

    for text in ["turn on the kitchen lights", "stop"]:
        pcm = say(text)  # a second of silence on both sides
        (start, s_ms), (end, e_ms) = events(pcm + b"\0" * RATE)
        talk_ends = len(pcm) / 32 - 1000  # espeak adds up to half a second of its own silence
        assert (start, end) == ("stt-vad-start", "stt-vad-end")
        assert 1000 < s_ms < e_ms and talk_ends < e_ms < talk_ends + 1300, text
    # A short breath in the middle doesn't end it.
    quiet = b"\0" * (400 * 32)
    a, b = say("turn on the lights").strip(b"\0"), say("in the kitchen and the hallway")
    a = a[: len(a) // 2 * 2]
    assert events(a + quiet + b[RATE * 2 :])[-1][1] > (len(a) + len(quiet)) / 32 + 1000
    assert events(b"\0" * (RATE * 2 * 10)) == []  # nobody spoke
    # The wake word at the front isn't the command.
    wake = say("hey faith")
    assert events(wake, skip_ms=len(wake) // 32) == []
