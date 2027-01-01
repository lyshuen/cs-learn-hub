"""Run with Python 3 and Git. All changes stay in disposable repositories."""
from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory
import os

with TemporaryDirectory() as folder:
    base = Path(folder)
    local = base / "desk"
    local.mkdir()
    env = {k: v for k, v in os.environ.items() if not k.startswith("GIT_")}
    env.update(GIT_CONFIG_NOSYSTEM="1", GIT_CONFIG_GLOBAL=os.devnull)

    def git(*args, cwd=local, check=True):
        print("$ git", *args, flush=True)
        return run(["git", "-c", "user.name=Guide", "-c", "user.email=guide@example.invalid",
                    *args], cwd=cwd, env=env, check=check)

    git("init", "-b", "main")
    card = local / "trip.txt"
    card.write_text("Bay 8am\n")
    git("add", "trip.txt")
    git("commit", "-m", "Publish timetable")
    peer = base / "peer"
    git("clone", str(local), str(peer))
    (peer / "trip.txt").write_text("Hill 8am\n")
    git("commit", "-am", "Move departure", cwd=peer)
    card.write_text("Bay 9am\n")
    git("commit", "-am", "Change time")
    git("fetch", str(peer), "main")
    merge = git("merge", "FETCH_HEAD", check=False)
    assert merge.returncode == 1
    print(card.read_text())
    card.write_text("Hill 9am\n")
    git("add", "trip.txt")
    git("commit", "-m", "Keep pier and time")
    assert card.read_text() == "Hill 9am\n"
    card.write_text("Hill 3am\n")
    git("commit", "-am", "Mistyped hour")
    git("revert", "--no-edit", "HEAD")
    git("log", "--oneline", "--graph")
    assert card.read_text() == "Hill 9am\n"
