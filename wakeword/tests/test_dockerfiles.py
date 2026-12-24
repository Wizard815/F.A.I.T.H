"""Every Python file the wake-word server imports is copied into both images (confirm.py was left out once)."""
import pathlib
import re

HERE = pathlib.Path(__file__).resolve().parent.parent
LOCAL = {p.stem for p in HERE.glob("*.py")} - {"fetch_models"}


def imported(path: pathlib.Path) -> set[str]:
    names = re.findall(r"^\s*(?:from|import)\s+([A-Za-z_]\w*)", path.read_text(), re.M)
    return {n for n in names if n in LOCAL}


def needed() -> set[str]:
    todo, seen = ["server"], set()
    while todo:
        n = todo.pop()
        if n in seen:
            continue
        seen.add(n)
        todo += imported(HERE / f"{n}.py")
    return seen


def test_both_dockerfiles_copy_every_module_the_server_imports():
    for df in (HERE / "Dockerfile", HERE.parent / "Dockerfile.all-in-one"):
        text = df.read_text()
        missing = [n for n in sorted(needed()) if f"{n}.py" not in text]
        assert not missing, f"{df.name} doesn't copy {missing}"
