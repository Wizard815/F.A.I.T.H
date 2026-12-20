"""Fetch the two face models into a folder, checked by sha256.

The Dockerfile runs this once at build time; for local development run
`python fetch_face_models.py models` and set VOICEID_FACE_MODELS=models.
Models: OpenCV Zoo's YuNet (MIT) and SFace (Apache-2.0).
"""

import hashlib
import os
import sys
import urllib.request

ZOO = "https://media.githubusercontent.com/media/opencv/opencv_zoo/main/models"
MODELS = {
    "face_detection_yunet/face_detection_yunet_2023mar.onnx":
        "8f2383e4dd3cfbb4553ea8718107fc0423210dc964f9f4280604804ed2552fa4",
    "face_recognition_sface/face_recognition_sface_2021dec.onnx":
        "0ba9fbfa01b5270c96627c4ef784da859931e02f04419c829e83484087c34e79",
}


def main(out: str) -> None:
    os.makedirs(out, exist_ok=True)
    for path, sha in MODELS.items():
        dst = os.path.join(out, path.rsplit("/", 1)[1])
        if os.path.isfile(dst) and hashlib.sha256(open(dst, "rb").read()).hexdigest() == sha:
            continue
        data = urllib.request.urlopen(f"{ZOO}/{path}", timeout=120).read()
        got = hashlib.sha256(data).hexdigest()
        if got != sha:
            sys.exit(f"{path}: sha256 {got}, expected {sha}. Not saved.")
        with open(dst, "wb") as f:
            f.write(data)
        print(f"saved {dst}")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "models")
