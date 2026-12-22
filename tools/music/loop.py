"""Make a music track loop without a gap or a dip (spec: invite-player, Music control).

    python -I tools/music/loop.py <in.wav|in.mp3> <out.mp3> [--xfade 4] [--tail 2] [--trim-end 0] [--lufs -16]

The end of the track is cross-faded (equal power, --xfade seconds) into its start, so the loop body joins itself at
sample level. The body's first --tail seconds are then appended, so the file ends with the same audio the next pass
starts with: the player starts its second audio element at the tail and cross-fades the two, which hides any
decoder gap. --trim-end cuts an existing fade-out first (for tracks made before this tool). The result is
loudness-normalised (two-pass loudnorm) and written as 96 kbps stereo mp3. Needs ffmpeg on PATH and numpy.

Used by tools/reel-styles/music.py; can also be run by hand on any track.
"""
import argparse
import json
import pathlib
import subprocess
import tempfile

import numpy as np

SR = 44100


def decode(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).copy()


def loop_body(x, xfade, trim_end=0.0):
    if trim_end:
        x = x[: len(x) - int(trim_end * SR)]
    n = int(xfade * SR)
    if len(x) < 4 * n:
        raise SystemExit("track too short for the cross-fade")
    body = x[: len(x) - n].copy()
    t = (np.arange(n) + 0.5) / n
    fin, fout = np.sin(t * np.pi / 2)[:, None], np.cos(t * np.pi / 2)[:, None]
    body[:n] = x[:n] * fin + x[len(x) - n:] * fout
    return body


def write_mp3(y, out, lufs):
    out = pathlib.Path(out)
    with tempfile.TemporaryDirectory() as td:
        wav = pathlib.Path(td) / "a.wav"
        pcm = (np.clip(y, -1, 1) * 32767).astype("<i2")
        import wave
        with wave.open(str(wav), "wb") as w:
            w.setnchannels(2)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes(pcm.tobytes())
        first = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(wav), "-af",
                                f"loudnorm=I={lufs}:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"],
                               capture_output=True, text=True, check=True).stderr
        m = json.loads(first[first.rindex("{"): first.rindex("}") + 1])
        af = (f"loudnorm=I={lufs}:TP=-1.5:LRA=11:linear=true:measured_I={m['input_i']}:measured_TP={m['input_tp']}"
              f":measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(wav), "-af", af, "-ar", str(SR), "-ac", "2",
                        "-c:a", "libmp3lame", "-b:a", "96k", str(out)], check=True)


def make_loop(src, out, xfade=4.0, tail=2.0, trim_end=0.0, lufs=-16.0):
    body = loop_body(decode(src), xfade, trim_end)
    y = np.concatenate([body, body[: int(tail * SR)]])
    write_mp3(y, out, lufs)
    return len(body) / SR


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("out")
    ap.add_argument("--xfade", type=float, default=4.0)
    ap.add_argument("--tail", type=float, default=2.0)
    ap.add_argument("--trim-end", type=float, default=0.0)
    ap.add_argument("--lufs", type=float, default=-16.0)
    a = ap.parse_args()
    body = make_loop(a.src, a.out, a.xfade, a.tail, a.trim_end, a.lufs)
    print(f"{a.out}: loop body {body:.2f} s + {a.tail:g} s tail")


if __name__ == "__main__":
    main()
