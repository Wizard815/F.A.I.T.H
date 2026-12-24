"""A second opinion on each wake: a speech model on Argos writes down the last
couple of seconds, and the wake counts only if that text has the wake phrase.

The first stage (any-phrase spotting or a trained model) is quick and loose;
this stage is slower and much harder to fool ("hey Fay", "they say faith").
It is off unless WAKE_CONFIRM_URL is set.
"""

from __future__ import annotations

import io
import logging
import re
import wave
from collections import deque
from dataclasses import dataclass

log = logging.getLogger("wakeword")

RATE = 16000

# Spellings a speech model may write for the same spoken word.
SAME = {"ok": "okay", "o.k.": "okay", "k": "okay", "hay": "hey", "hei": "hey"}


def words_of(text: str) -> list[str]:
    """Lowercase words, punctuation dropped, common spellings made the same."""
    found = re.findall(r"[a-z0-9.']+", text.lower())
    return [SAME.get(w, SAME.get(w.strip(".'"), w.strip(".'"))) for w in found if w.strip(".'")]


def says(text: str, phrase: str) -> bool:
    """Whether the words of [phrase] come one after another in [text]."""
    want, got = words_of(phrase), words_of(text)
    return bool(want) and any(got[i : i + len(want)] == want for i in range(len(got) - len(want) + 1))


def wav_of(pcm: bytes) -> bytes:
    out = io.BytesIO()
    with wave.open(out, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(RATE)
        w.writeframes(pcm)
    return out.getvalue()


class Recent:
    """The last [ms] of a stream, for the check."""

    def __init__(self, ms: int):
        self.size = RATE * 2 * ms // 1000
        self.parts: deque[bytes] = deque()
        self.length = 0

    def add(self, pcm: bytes) -> None:
        self.parts.append(pcm)
        self.length += len(pcm)
        while self.length - len(self.parts[0]) >= self.size:
            self.length -= len(self.parts.popleft())

    def clip(self) -> bytes:
        return b"".join(self.parts)[-self.size :]


@dataclass
class Confirmer:
    """Asks an OpenAI-style transcription endpoint (Argos) what was said.

    on_error: what a failed check means, "accept" (the first stage decides, the
    default so the wake word keeps working when Argos is down) or "reject".
    """

    url: str
    model: str
    key: str = ""
    timeout_s: float = 3.0
    clip_ms: int = 2500
    on_error: str = "accept"

    def transcribe(self, pcm: bytes) -> str:
        import requests

        headers = {"X-Argos-Priority": "high"}
        if self.key:
            headers["Authorization"] = f"Bearer {self.key}"
        r = requests.post(
            self.url,
            headers=headers,
            data={"model": self.model, "response_format": "json", "language": "en"},
            files={"file": ("wake.wav", wav_of(pcm), "audio/wav")},
            timeout=self.timeout_s,
        )
        r.raise_for_status()
        return str(r.json().get("text", ""))

    def confirms(self, pcm: bytes, phrases: list[str]) -> bool:
        try:
            text = self.transcribe(pcm)
        except Exception as e:  # network, HTTP or JSON: never stop listening over it
            log.warning("wake check failed (%s), %s the wake", e.__class__.__name__, "keeping" if self.on_error == "accept" else "dropping")
            return self.on_error == "accept"
        ok = any(says(text, p) for p in phrases)
        # The words are what someone said near the tablet: log only whether it matched.
        log.info("wake check: %s", "heard the wake phrase" if ok else "not the wake phrase, ignored")
        return ok


def confirmer_from_env(env) -> Confirmer | None:
    url = env("WAKE_CONFIRM_URL", "")
    if not url:
        return None
    return Confirmer(
        url=url,
        model=env("WAKE_CONFIRM_MODEL", "cohere-transcribe"),
        key=env(env("WAKE_CONFIRM_KEY_ENV", "WAKE_CONFIRM_KEY"), ""),
        timeout_s=float(env("WAKE_CONFIRM_TIMEOUT_S", "3")),
        clip_ms=int(env("WAKE_CONFIRM_CLIP_MS", "2500")),
        on_error=env("WAKE_CONFIRM_ON_ERROR", "accept"),
    )
