"""Original music for the Reel-style sample invites, one distinct track per invite (the owner's rule:
"No same musics different everytime").

    python -I tools/reel-styles/music.py --engine <path to invites/insta> [--only 27,28] [--jobs 4]

For each design NN-*.json it writes public/music/<invite slug>.mp3: a seamless 48 s loop from the Reel engine's own
generator (engine/score.py), rendered 4 s longer and cross-faded into its own start by tools/music/loop.py, plus the
2 s overlap tail the player cross-fades at the loop point; 96 kbps mp3 at -16 LUFS. Needs ffmpeg on PATH and numpy.
Designs 1 to 16 use their own score spec (design 1 the engine's Bollywood generator). Designs 17 to 41 all name
score:chinar in their files, so each gets its own spec here: a fitting base spec with a new seed, key (sa), tempo
and lead instrument, so no two invites share a track.
"""
import argparse
import copy
import json
import pathlib
import sys
import tempfile
from concurrent.futures import ProcessPoolExecutor

REPO = pathlib.Path(__file__).resolve().parents[2]
SECONDS = 48.0  # loop body
XFADE = 4.0  # rendered past the body and cross-faded into its start
sys.path.insert(0, str(REPO / "tools" / "music"))
from loop import make_loop  # noqa: E402

# style -> (base score spec, lead instrument) for the designs that share score:chinar in their files
BASES = {
    "bluecity": ("haldi", "sarangi"), "mehendi": ("haldi", "harmonium"), "pichwai": ("kanjeevaram", "bansuri"),
    "bells": ("kasavu", "nadaswaram"), "peony": ("minimal", "synth"), "starry": ("pastel", "bansuri"),
    "paithani": ("warli", "shehnai"), "poster": ("neon", "synth"), "monsoon": ("chinar", "bansuri"),
    "chikan": ("nikah", "sarangi"), "kolam": ("kanjeevaram", "nadaswaram"), "lanterns": ("beach", "harmonium"),
    "ghats": ("alpana", "shehnai"), "jhoola": ("pastel", "harmonium"), "kutch": ("bandhani", "harmonium"),
    "ajrakh": ("bandhani", "shehnai"), "bihu": ("warli", "bansuri"), "hampi": ("kasavu", "bansuri"),
    "tanjore": ("kanjeevaram", "shehnai"), "coorg": ("beach", "bansuri"), "patta": ("alpana", "bansuri"),
    "dunes": ("chinar", "sarangi"), "postcard": ("deco", "harmonium"), "kalamkari": ("kanjeevaram", "nadaswaram"),
    "papercut": ("minimal", "bansuri"),
}


def slug_for(d):
    return d["slug"] if "-" in d["slug"] else f'{d["slug"]}-{d["event"].replace(" ", "-")}'


def spec_for(d, score):
    m = d.get("music", "")
    if m.startswith("score:") and d["style"] not in BASES:
        return copy.deepcopy(score.SPECS[m[6:]])
    base, lead = BASES[d["style"]]
    sp = copy.deepcopy(score.SPECS[base])
    i = d["id"]
    sp["seed"] = 5000 + i * 37
    sp["sa"] = round(sp["sa"] * 2 ** ((((i * 5) % 7) - 3) / 12), 2)  # new key, within a fourth of the base
    sp["bpm"] = round(sp["bpm"] * (1 + ((i % 5) - 2) * .04))
    sp["lead"] = lead
    if sp.get("intro") == "alaap" and lead in ("synth", "harmonium"):
        sp["intro"] = "arp"
    return sp


def make_one(args):
    eng, path = args
    sys.path.insert(0, str(eng))
    from engine import score, bolly  # noqa: E402
    d = json.loads(pathlib.Path(path).read_text())
    out = REPO / "public" / "music" / f"{slug_for(d)}.mp3"
    with tempfile.TemporaryDirectory() as td:
        wav = pathlib.Path(td) / "a.wav"
        if d.get("music") == "bollywood":
            bolly.make(str(wav), SECONDS + XFADE, seed=d.get("music_seed", d.get("seed", 1)))
        else:
            score.make(str(wav), SECONDS + XFADE, spec_for(d, score))
        make_loop(wav, out, xfade=XFADE)
    return out.name


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", required=True)
    ap.add_argument("--only", help="comma-separated design ids, e.g. 27,28")
    ap.add_argument("--jobs", type=int, default=4)
    a = ap.parse_args()
    eng = pathlib.Path(a.engine).resolve()
    files = sorted((eng / "designs").glob("*.json"))
    if a.only:
        ids = {int(x) for x in a.only.split(",")}
        files = [f for f in files if json.loads(f.read_text())["id"] in ids]
    (REPO / "public" / "music").mkdir(parents=True, exist_ok=True)
    with ProcessPoolExecutor(a.jobs) as ex:
        for name in ex.map(make_one, [(eng, str(f)) for f in files]):
            print("music", name, flush=True)


if __name__ == "__main__":
    main()
