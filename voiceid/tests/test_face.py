"""/face: faces in a photo -> 128-number embeddings (YuNet + SFace).

The HTTP checks need only the models (`python fetch_face_models.py models`,
then VOICEID_FACE_MODELS=models). The "same person is closer" check also needs
two photos of two different people: VOICEID_FACE_SAMPLES=<folder with a.jpg and b.jpg>.
Without them those tests are skipped.
"""

import http.client
import json
import os
import threading
from pathlib import Path

import numpy as np
import pytest

import server

MODELS = os.environ.get("VOICEID_FACE_MODELS", str(Path(__file__).resolve().parents[1] / "models"))
SAMPLES = os.environ.get("VOICEID_FACE_SAMPLES", "")


class NoVoice:
    """The voice side isn't under test here (it would load torch)."""

    def embed_bytes(self, data, fake=None):
        raise server.AudioError("not in this test")


@pytest.fixture(scope="module")
def faces():
    try:
        return server.FaceEmbedder(MODELS)
    except (FileNotFoundError, ImportError):
        pytest.skip("face models or OpenCV not installed (python fetch_face_models.py models)")


def _start(**kw):
    httpd = server.make_server("127.0.0.1", 0, embedder=NoVoice(), fake=None, **kw)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd


def call(port, path, body, ctype="image/jpeg", headers=None):
    conn = http.client.HTTPConnection("127.0.0.1", port, timeout=60)
    conn.request("POST", path, body=body, headers={"Content-Type": ctype, **(headers or {})})
    r = conn.getresponse()
    data = json.loads(r.read() or b"null")
    conn.close()
    return r.status, data


def jpeg(img):
    import cv2
    ok, buf = cv2.imencode(".jpg", img)
    assert ok
    return buf.tobytes()


@pytest.fixture(scope="module")
def srv(faces):
    httpd = _start(faces=faces, token="t0ken")
    yield httpd.server_address[1]
    httpd.shutdown()
    httpd.server_close()


AUTH = {"Authorization": "Bearer t0ken"}


def test_Face_HealthSaysFacesOn(srv):
    conn = http.client.HTTPConnection("127.0.0.1", srv, timeout=10)
    conn.request("GET", "/health")
    body = json.loads(conn.getresponse().read())
    assert body["faces"] == {"model": server.FACE_MODEL_NAME, "dim": 128}


def test_Face_NoFaceIsAnEmptyList(srv):
    blank = np.full((480, 640, 3), 200, dtype=np.uint8)
    status, body = call(srv, "/face", jpeg(blank), headers=AUTH)
    assert status == 200, body
    assert body == {"faces": [], "width": 640, "height": 480}


def test_Face_NeedsTheToken(srv):
    blank = np.full((64, 64, 3), 200, dtype=np.uint8)
    assert call(srv, "/face", jpeg(blank))[0] == 401


@pytest.mark.parametrize("payload,ctype,status", [
    (b"", "image/jpeg", 400),
    (b"\x00garbage" * 100, "image/jpeg", 400),
    (b"x", "audio/wav", 415),
    (b"{}", "application/json", 415),
])
def test_Face_BadPhotos(srv, payload, ctype, status):
    assert call(srv, "/face", payload, ctype, AUTH)[0] == status


def test_Face_OffWithoutModels():
    httpd = _start(faces=None)
    try:
        status, body = call(httpd.server_address[1], "/face", b"x")
        assert status == 503 and "face models" in body["error"]
    finally:
        httpd.shutdown()
        httpd.server_close()


def test_Face_SamePersonIsCloserThanSomeoneElse(faces):
    if not SAMPLES or not (Path(SAMPLES) / "a.jpg").is_file() or not (Path(SAMPLES) / "b.jpg").is_file():
        pytest.skip("VOICEID_FACE_SAMPLES (a.jpg, b.jpg: two different people) not set")
    import cv2
    a = cv2.imread(str(Path(SAMPLES) / "a.jpg"))
    b = cv2.imread(str(Path(SAMPLES) / "b.jpg"))
    # Faces under VOICEID_FACE_MIN_PIXELS (60) are skipped, so blow small sample photos up.
    if max(b.shape[:2]) < 1000:
        b = cv2.resize(b, None, fx=3, fy=3)
    # The same photo, darker, cropped and mirrored: like another frame from the same camera.
    h, w = a.shape[:2]
    a2 = cv2.flip(cv2.convertScaleAbs(a[h // 20:, w // 20:], alpha=0.8, beta=15), 1)

    def emb(img):
        f = faces.embed_bytes(jpeg(img))["faces"]
        assert f, "no face found in a sample photo"
        assert len(f[0]["embedding"]) == 128
        return np.array(f[0]["embedding"])

    ea, ea2, eb = emb(a), emb(a2), emb(b)
    assert abs(np.linalg.norm(ea) - 1) < 1e-5
    same, other = float(ea @ ea2), float(ea @ eb)
    assert same > 0.6, same
    assert other < 0.36, other  # SFace's own cut-off for "different people" is 0.363
