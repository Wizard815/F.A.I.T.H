"""The fake-voice check: windowing, calibration, the HTTP field, and (when the
model is built) that synthetic speech scores as AI.

Real model: python convert_fakevoice.py models (needs requirements-convert.txt),
or set VOICEID_FAKEVOICE_MODEL. Optional VOICEID_FAKEVOICE_SAMPLES: a folder
with real/ and ai/ subfolders of clips, to check both sides.
"""

import http.client
import json
import math
import os
import threading
from pathlib import Path

import numpy as np
import pytest

import server
from conftest import SENTENCES

MODEL = os.environ.get("VOICEID_FAKEVOICE_MODEL", str(Path(__file__).resolve().parents[1] / "models" / "fakevoice.onnx"))
SAMPLES = os.environ.get("VOICEID_FAKEVOICE_SAMPLES", "")


class StubSession:
    """Answers a fixed logit per window and remembers what it was given."""

    def __init__(self, logit):
        self.logit, self.seen = logit, []

    def run(self, _names, feeds):
        self.seen.append(feeds["wav"].shape)
        return [np.full((feeds["wav"].shape[0],), self.logit, dtype=np.float32)]


def stub(logit=0.0):
    fv = object.__new__(server.FakeVoice)
    fv.name, fv.window, fv.a, fv.b = "stub", 64600, 1.5, 1.3
    fv.session, fv._slots = StubSession(logit), threading.BoundedSemaphore(1)
    return fv


def test_windows_short_clip_is_repeated():
    w = stub().windows(np.arange(1000, dtype=np.float32))
    assert w.shape == (1, 64600)
    assert w[0, 1000] == 0 and w[0, 1999] == 999


def test_windows_long_clip_takes_at_most_three():
    fv = stub()
    assert fv.windows(np.zeros(64600 * 10, dtype=np.float32)).shape == (3, 64600)
    assert fv.windows(np.zeros(64600 + 100, dtype=np.float32)).shape == (1, 64600)
    with pytest.raises(server.AudioError):
        fv.windows(np.zeros(0, dtype=np.float32))


def test_score_uses_the_models_calibration():
    assert stub(0.0).score(np.ones(16000)) == round(1 / (1 + math.exp(-1.3)), 4)
    assert stub(8.0).score(np.ones(16000)) > 0.99
    assert stub(-8.0).score(np.ones(16000)) < 0.01


def test_load_fakevoice_off_or_missing(monkeypatch, tmp_path):
    monkeypatch.setenv("VOICEID_FAKEVOICE_MODEL", str(tmp_path / "nope.onnx"))
    assert server.load_fakevoice() is None
    monkeypatch.setenv("VOICEID_FAKEVOICE", "off")
    assert server.load_fakevoice() is None


def _post(port, body):
    conn = http.client.HTTPConnection("127.0.0.1", port, timeout=60)
    conn.request("POST", "/embed", body=body, headers={"Content-Type": "audio/wav"})
    r = conn.getresponse()
    out = r.status, json.loads(r.read())
    conn.close()
    return out


def _serve(embedder, fake):
    httpd = server.make_server("127.0.0.1", 0, embedder=embedder, faces=None, fake=fake)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd


def test_embed_reports_ai_only_when_the_model_is_there(embedder, speak):
    clip = speak("low", SENTENCES[0])
    on, off = _serve(embedder, stub(3.0)), _serve(embedder, None)
    try:
        status, body = _post(on.server_address[1], clip)
        assert status == 200 and len(body["embedding"]) == server.EMBEDDING_DIM
        assert 0.99 < body["ai"] <= 1
        conn = http.client.HTTPConnection("127.0.0.1", on.server_address[1], timeout=10)
        conn.request("GET", "/health")
        assert json.loads(conn.getresponse().read())["fakevoice"] == {"model": "stub"}
        status, body = _post(off.server_address[1], clip)
        assert status == 200 and "ai" not in body
    finally:
        for h in (on, off):
            h.shutdown()
            h.server_close()


@pytest.fixture(scope="module")
def real_model():
    try:
        return server.FakeVoice(MODEL)
    except (FileNotFoundError, ImportError):
        pytest.skip("fake-voice model not built (python convert_fakevoice.py models)")


def test_real_model_flags_synthetic_speech(real_model, speak):
    for s in SENTENCES[:2]:
        wav = server.decode_audio(speak("high", s))
        assert real_model.score(wav) > 0.5


def test_real_model_on_samples(real_model):
    if not SAMPLES:
        pytest.skip("set VOICEID_FAKEVOICE_SAMPLES to a folder with real/ and ai/ clips")
    scores = {}
    for kind in ("real", "ai"):
        files = sorted(p for p in Path(SAMPLES, kind).iterdir() if p.is_file())
        scores[kind] = [real_model.score(server.decode_audio(p.read_bytes())) for p in files]
    real_kept = np.mean(np.array(scores["real"]) < 0.2)
    ai_caught = np.mean(np.array(scores["ai"]) >= 0.2)
    print(f"real kept {real_kept:.0%}, AI caught {ai_caught:.0%}")
    assert real_kept >= 0.85 and ai_caught >= 0.85
