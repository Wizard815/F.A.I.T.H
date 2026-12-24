"""The second check on Argos: a fake transcription endpoint, no speech models needed."""

import json
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer

import pytest

from confirm import Confirmer, Recent, says, words_of


def test_words_and_spellings():
    assert words_of("Hey, Faith.") == ["hey", "faith"]
    assert words_of("OK Faith!") == ["okay", "faith"]
    assert says("Okay, Faith, what time is it?", "okay faith")
    assert says("so hey faith turn on the lights", "hey faith")


def test_near_misses_are_not_the_phrase():
    assert not says("Hey Fay.", "hey faith")
    assert not says("I have faith", "hey faith")
    assert not says("Okay, face it.", "okay faith")
    assert not says("", "hey faith")


def test_recent_keeps_the_last_part():
    r = Recent(100)  # 100 ms = 3200 bytes
    for _ in range(10):
        r.add(b"\1" * 1000)
    r.add(b"\2" * 1000)
    clip = r.clip()
    assert len(clip) == 3200 and clip.endswith(b"\2" * 1000)


@pytest.fixture
def endpoint():
    """A stand-in for Argos's /v1/audio/transcriptions; says back whatever `reply` holds."""
    state = {"reply": "Hey Faith.", "status": 200, "seen": []}

    class H(BaseHTTPRequestHandler):
        def do_POST(self):
            body = self.rfile.read(int(self.headers["Content-Length"]))
            state["seen"].append({"auth": self.headers.get("Authorization"), "wav": b"RIFF" in body, "model": b"cohere-transcribe" in body})
            self.send_response(state["status"])
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(json.dumps({"text": state["reply"]}).encode())

        def log_message(self, *a):
            pass

    srv = HTTPServer(("127.0.0.1", 0), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    state["url"] = f"http://127.0.0.1:{srv.server_port}/v1/audio/transcriptions"
    yield state
    srv.shutdown()


def test_the_wake_counts_only_when_argos_hears_the_phrase(endpoint):
    c = Confirmer(url=endpoint["url"], model="cohere-transcribe", key="k-123")
    assert c.confirms(b"\0" * 32000, ["hey faith"])
    endpoint["reply"] = "Hey Fay, what's up"
    assert not c.confirms(b"\0" * 32000, ["hey faith"])
    assert endpoint["seen"][0] == {"auth": "Bearer k-123", "wav": True, "model": True}


def test_when_argos_fails_the_first_stage_decides(endpoint):
    endpoint["status"] = 500
    assert Confirmer(url=endpoint["url"], model="m").confirms(b"\0" * 3200, ["hey faith"])
    assert not Confirmer(url=endpoint["url"], model="m", on_error="reject").confirms(b"\0" * 3200, ["hey faith"])


def test_when_argos_is_unreachable_it_does_not_hang():
    c = Confirmer(url="http://127.0.0.1:9/v1/audio/transcriptions", model="m", timeout_s=0.5, on_error="reject")
    assert not c.confirms(b"\0" * 3200, ["hey faith"])


def test_listener_drops_a_wake_argos_does_not_confirm(endpoint, tmp_path):
    import server
    from engines import Word

    class FakeLib:
        confirmer = Confirmer(url=endpoint["url"], model="m")

    listener = server.Listener.__new__(server.Listener)
    listener.words, listener.heard_ms, listener.quiet_until = [], 0.0, 0.0
    listener.confirmer, listener.recent = FakeLib.confirmer, Recent(2500)
    hey = Word(phrase="hey faith", name="hey_faith", model=None, level=None)

    class Fires:
        def feed(self, pcm):
            return hey

    listener.spotter, listener.trained = Fires(), None
    assert listener.feed(b"\0" * 3200) is hey
    endpoint["reply"] = "they say faith"
    listener.quiet_until = 0.0
    assert listener.feed(b"\0" * 3200) is None
