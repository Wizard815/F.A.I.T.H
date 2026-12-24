"""Second check for wake words heard on an ESP32 voice node.

The node's own chip hears "Hey Faith" with a tiny model, which also fires on
some sound-alikes and noise. Home Assistant 2026.12 can ask a "Voice support"
service whether the wake word was really said, using the audio from just before
the wake. HA's own service only knows Okay Nabu, Hey Jarvis and Hey Mycroft, so
this one speaks the same protocol (version 1) for FAITH's words:

    GET /info   what this is, and which wake words it checks
    WS  /run    run-start (JSON), then 16 kHz mono 16-bit audio

Not heard: it answers `wake-word-rejected` and HA drops the wake, silently.
Heard: it says nothing and closes. HA then takes the wake as real, cuts the
wake word off at the point the node gave, and listens for the end of the
command itself. Anything that goes wrong also closes, so a fault here never
blocks a real wake.

HA also opens a run for everything else that listens (a tablet, a button, a
follow-up question, another wake word), and there it leaves the end of the
command to this service. Closing such a run would cut the person off, so those
get `stt-vad-start` and `stt-vad-end` from a small voice activity model.
"""

from __future__ import annotations

import asyncio
import json
import logging

from pathlib import Path

import numpy as np

from engines import RATE

log = logging.getLogger("wakeword.verify")

API_VERSION = 1
BYTES_PER_MS = RATE * 2 // 1000
MAX_WAKE_MS = 5000   # the longest ESPHome's buffer can be
TAIL_MS = 300        # the node can fire just before the word ends
WAIT_S = 1.4         # HA and the node give up after 2 s


def phrases_of(wake_word: str) -> list[str]:
    """"Hey Faith or Okay Faith" (one model, two phrases) -> both phrases."""
    parts = " ".join(wake_word.lower().replace("-", " ").replace("_", " ").split()).split(" or ")
    return [p.strip() for p in parts if p.strip()]


class EndOfSpeech:
    """Where a spoken command starts and ends (Silero's voice activity model). Times are in ms of the run's audio."""

    FRAME = 512          # samples: 32 ms, what the model takes
    START_MS = 200       # this much speech is a command, not a click
    BACK_MS = 100        # this much speech during a pause means they went on talking
    COMMAND_MS = 800     # nothing ends sooner than this after it starts
    GIVE_UP_MS = 15_000  # HA's own limit

    def __init__(self, session, silence_seconds: float, skip_ms: int = 0):
        self.session, self.silence_ms, self.skip = session, silence_seconds * 1000, skip_ms * BYTES_PER_MS
        self.h = self.c = np.zeros((2, 1, 64), np.float32)
        self.left, self.at_ms = b"", float(skip_ms)
        self.speech = self.quiet = 0.0
        self.started: float | None = None
        self.ended = False

    def probability(self, frame: bytes) -> float:
        x = np.frombuffer(frame, "<i2").astype(np.float32)[None] / 32768
        out, self.h, self.c = self.session.run(None, {"input": x, "sr": np.array(RATE, np.int64), "h": self.h, "c": self.c})
        return float(out[0][0])

    def feed(self, pcm: bytes) -> list[tuple[str, int]]:
        """New events: ("stt-vad-start" or "stt-vad-end", ms)."""
        if self.ended:
            return []
        if self.skip:  # the wake word at the front isn't the command
            cut = min(self.skip, len(pcm))
            self.skip, pcm = self.skip - cut, pcm[cut:]
        self.left += pcm
        events: list[tuple[str, int]] = []
        size, step = self.FRAME * 2, self.FRAME / RATE * 1000
        while len(self.left) >= size:
            frame, self.left = self.left[:size], self.left[size:]
            self.at_ms += step
            talking = self.probability(frame) > 0.5
            if self.started is None:
                self.speech = self.speech + step if talking else self.speech
                self.quiet = 0.0 if talking else self.quiet + step
                if self.quiet >= 1000:
                    self.speech = 0.0
                if self.speech >= self.START_MS:
                    self.started, self.speech, self.quiet = self.at_ms, 0.0, 0.0
                    events.append(("stt-vad-start", int(self.at_ms)))
            else:
                self.speech = self.speech + step if talking else 0.0
                self.quiet = 0.0 if self.speech >= self.BACK_MS else self.quiet + step
                if self.quiet >= self.silence_ms and self.at_ms - self.started >= self.COMMAND_MS:
                    self.ended = True
                    return [*events, ("stt-vad-end", int(self.at_ms))]
            if self.at_ms >= self.GIVE_UP_MS:
                self.ended = True
                return [*events, ("stt-vad-end", int(self.at_ms))]
        return events


class Verifier:
    """Speech recognition limited to the wake phrases and everyday words, on one short clip.
    Looser than the spotter that listens all day: the node already heard something, so the
    phrase may come after other words, and less confidence is enough."""

    def __init__(self, model, wake_words: list[str], common: list[str], vad_file: Path, min_confidence: float = 0.4):
        import onnxruntime as ort

        opts = ort.SessionOptions()
        opts.inter_op_num_threads = opts.intra_op_num_threads = 1
        self.vad = ort.InferenceSession(str(vad_file), opts, providers=["CPUExecutionProvider"])
        self.model, self.min_confidence = model, min_confidence
        self.wake_words: dict[str, list[str]] = {}
        for w in wake_words:
            phrases = phrases_of(w)
            unknown = {p for ph in phrases for p in ph.split() if model.vosk_model_find_word(p) < 0}
            if not phrases or unknown:
                log.warning("can't check %r: the speech model doesn't know %s", w, ", ".join(sorted(unknown)) or "any words in it")
                continue
            self.wake_words[" or ".join(phrases)] = phrases
        all_phrases = sorted({p for v in self.wake_words.values() for p in v})
        parts = sorted({p for ph in all_phrases for p in ph.split()})
        self.grammar = json.dumps(all_phrases + parts + [c for c in common if c not in parts] + ["[unk]"])

    def knows(self, wake_word: str) -> list[str] | None:
        return self.wake_words.get(" or ".join(phrases_of(wake_word)))

    def heard(self, pcm: bytes, phrases: list[str]) -> str | None:
        from vosk import KaldiRecognizer

        rec = KaldiRecognizer(self.model, RATE, self.grammar)
        rec.SetWords(True)
        words: list[dict] = []
        pcm = pcm[: len(pcm) // 2 * 2] + b"\0" * (300 * BYTES_PER_MS)  # a pause at the end settles the last word
        for k in range(0, len(pcm), 8000):
            if rec.AcceptWaveform(pcm[k : k + 8000]):
                words += json.loads(rec.Result()).get("result", [])
        words += json.loads(rec.FinalResult()).get("result", [])
        said = [w["word"] for w in words]
        for phrase in phrases:
            parts = phrase.split()
            for i in range(len(said) - len(parts) + 1):
                if said[i : i + len(parts)] == parts and min(w["conf"] for w in words[i : i + len(parts)]) >= self.min_confidence:
                    return phrase
        return None

    def end_of_speech(self, silence_seconds: float, skip_ms: int) -> EndOfSpeech:
        return EndOfSpeech(self.vad, silence_seconds, skip_ms)

    def info(self) -> dict:
        return {"name": "FAITH wake words", "version": "1.0.0", "api_version": API_VERSION,
                "wake_words": [{"id": w, "phrase": w} for w in self.wake_words]}


async def find_end(ws, eos) -> None:
    """Say where the command starts and ends, and stay open until HA closes: HA takes a close as the end."""
    done = False
    async for msg in ws:
        if done or not isinstance(msg, bytes):
            continue
        try:
            events = await asyncio.to_thread(eos.feed, msg)
        except Exception:
            log.exception("couldn't look for the end of a command: Home Assistant ends it after 15 s")
            done = True
            continue
        for kind, ms in events:
            await ws.send(json.dumps({"type": kind, "timestamp": ms}))
            done = done or kind == "stt-vad-end"


async def check(ws, verifier: Verifier) -> None:
    """One run: hear the clip, and say so only if the wake word isn't in it."""
    start = json.loads(await ws.recv())
    if start.get("type") != "run-start":
        return
    wake_ms = int(start.get("wake_word_audio_ms") or 0)
    if not start.get("wake_word_phrase"):  # nothing to check: HA only wants the end of the command
        await find_end(ws, verifier.end_of_speech(float(start.get("silence_seconds") or 0.7), wake_ms))
        return
    phrases = verifier.knows(str(start["wake_word_phrase"]))
    if not phrases or not 0 < wake_ms <= MAX_WAKE_MS:
        return
    audio, ended = bytearray(), False
    deadline = asyncio.get_running_loop().time() + WAIT_S

    async def fill(ms: int) -> None:
        nonlocal ended
        while not ended and len(audio) < ms * BYTES_PER_MS:
            left = deadline - asyncio.get_running_loop().time()
            msg = await asyncio.wait_for(ws.recv(), max(left, 0.01))
            if isinstance(msg, bytes):
                audio.extend(msg)
            elif json.loads(msg).get("type") == "audio-end":
                ended = True

    await fill(wake_ms)
    if len(audio) < wake_ms * BYTES_PER_MS:
        return  # the node stopped before the whole clip came: not enough to judge
    hit = await asyncio.to_thread(verifier.heard, bytes(audio[: wake_ms * BYTES_PER_MS]), phrases)
    if not hit:
        await fill(wake_ms + TAIL_MS)
        hit = await asyncio.to_thread(verifier.heard, bytes(audio[: (wake_ms + TAIL_MS) * BYTES_PER_MS]), phrases)
    where = start.get("satellite_id") or "a voice node"
    if hit:
        log.info("%s: heard %r", where, hit)
        return
    log.info("%s: woke, but the wake word wasn't there, dropped", where)
    await ws.send(json.dumps({"type": "wake-word-rejected", "wake_word_output": {"reason": "not heard by FAITH"}}))
    # HA closes once it has read that. Closing first is fine too: the answer is already on its way.


def server(verifier: Verifier, host: str, port: int):
    """An async context manager: `async with server(...)`."""
    from websockets.asyncio.server import serve
    from websockets.datastructures import Headers
    from websockets.exceptions import ConnectionClosed
    from websockets.http11 import Response

    def reply(status: int, reason: str, body: dict) -> Response:
        data = json.dumps(body).encode()
        return Response(status, reason, Headers({"Content-Type": "application/json", "Content-Length": str(len(data)), "Connection": "close"}), data)

    def request(_conn, req):
        path = req.path.split("?")[0]
        if path == "/info":
            return reply(200, "OK", verifier.info())
        if path != "/run":
            return reply(404, "Not Found", {"error": "only /info and /run"})
        return None

    async def handler(ws) -> None:
        try:
            await check(ws, verifier)
        except (ConnectionClosed, TimeoutError):
            log.info("a check ended early: the wake counts as heard")
        except Exception:
            log.exception("a check failed: the wake counts as heard")

    logging.getLogger("websockets.server").setLevel(logging.WARNING)  # not a line per connection
    return serve(handler, host, port, process_request=request, max_size=1 << 20, max_queue=64, compression=None)
