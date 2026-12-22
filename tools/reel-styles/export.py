"""Export the Instagram Reel design styles for the website's reel-styles template.

    python -I tools/reel-styles/export.py --engine <path to invites/insta> [--only kolam,ghats] [--skip-images]

For every style used by the Reel designs (designs/NN-*.json) this writes, from the repo root:
  public/styles/<key>/bg-p.webp, orn-p.webp   portrait 1080x1920 background and ornament layers
  public/styles/<key>/bg-l.webp, orn-l.webp   landscape 1920x1080 versions for laptops and phones held sideways
  src/fonts/reel/*.woff2                       the fonts the styles use (subset woff2 from the engine's TTFs)
  src/fonts-reel.ts                            next/font/local declarations for those fonts (generated)
  src/templates/reel-styles/palettes.json      colours, gold gradient, fonts and contrast-checked text colours

Needs Python 3.10+ with numpy, scipy, pillow, resvg_py and fonttools (+ brotli):
    python -m pip install numpy scipy pillow resvg_py fonttools brotli
Run with -I so nothing from the current folder shadows the engine's modules; the script adds --engine to sys.path itself.
"""
import argparse
import json
import pathlib
import re
import sys

REPO = pathlib.Path(__file__).resolve().parents[2]
sys.path.insert(0, str(REPO / "tools" / "fonts"))
from subset import subset_font  # noqa: E402
SIZES = {"p": (1080, 1920), "l": (1920, 1080)}
ROLES = ("names", "script", "body", "label", "native")


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def hexrgb(h):
    h = h.lstrip("#")[:6]
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


def lum(h):
    def ch(c):
        return c / 12.92 if c <= .03928 else ((c + .055) / 1.055) ** 2.4
    r, g, b = (ch(c) for c in hexrgb(h))
    return .2126 * r + .7152 * g + .0722 * b


def contrast(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + .05) / (lb + .05)


def mix(a, b, t):
    ra, rb = hexrgb(a), hexrgb(b)
    return "#" + "".join(f"{round((x + (y - x) * t) * 255):02x}" for x, y in zip(ra, rb))


def mix_until(c, toward, other, need):
    """Move colour c toward black or white in small steps until `other` reads on it at `need`:1."""
    for t in [i / 20 for i in range(21)]:
        m = mix(c, toward, t)
        if contrast(m, other) >= need:
            return m
    return toward


def char_width(path, upper):
    """Average advance of a letter in em for the font at path (names, events and the gate use it to fit one line)."""
    from fontTools.ttLib import TTFont
    t = TTFont(str(path))
    cmap, hm, upm = t.getBestCmap(), t["hmtx"], t["head"].unitsPerEm
    sample = "Mehendi night Sangeet Haldi Reception Aarav and Meera Kavya Vihaan"
    sample = sample.upper() if upper else sample
    adv = [hm[cmap[ord(ch)]][0] for ch in sample if ord(ch) in cmap]
    return round(sum(adv) / len(adv) / upm * 1.1, 3)


# the website draws its own text: words baked into a Reel style's artwork (e.g. the poster's "NOW SHOWING") are left out
TEXT = re.compile(r"<text\b[^>]*>.*?</text>", re.S)


def pick(bg, cands, need):
    for c in cands:
        if contrast(c, bg) >= need:
            return c
    return max(cands + ["#000000", "#ffffff"], key=lambda c: contrast(c, bg))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--engine", required=True, help="folder that holds engine/, designs/ and fonts/")
    ap.add_argument("--only", help="comma-separated style keys")
    ap.add_argument("--skip-images", action="store_true", help="only rewrite palettes.json and fonts")
    ap.add_argument("--quality", type=int, default=78)
    a = ap.parse_args()
    eng = pathlib.Path(a.engine).resolve()
    sys.path.insert(0, str(eng))
    from engine.styles import STYLES  # noqa: E402  (registers every style module)
    from engine.core import render, svg_doc, font_file  # noqa: E402

    designs = [json.loads(p.read_text()) for p in sorted((eng / "designs").glob("*.json"))]
    only = set(a.only.split(",")) if a.only else None
    pal_path = REPO / "src/templates/reel-styles/palettes.json"
    palettes = json.loads(pal_path.read_text()) if pal_path.exists() else {}
    fonts = {}  # family -> set of (weight, italic)

    for d in designs:
        st = STYLES[d["style"]](d)
        key = st.key
        f = {}
        for role in ROLES:
            fam, w, it = st.fonts[role]
            f[role] = {"family": fam, "weight": w, "style": "italic" if it else "normal", "var": f"--rf-{slug(fam)}"}
            fonts.setdefault(fam, set()).add((w, it))
        # display faces whose "&" does not read as an ampersand: use the names font for the joiner
        f["amp"] = f["names"] if st.fonts["script"][0] in ("Monoton", "Limelight") else f["script"]
        body = st.fonts["body"]
        fonts[body[0]].add((700, False))  # buttons and bold lines
        col = st.col
        bg = col["bg"][:7]
        light = lum(bg) > .35
        ink = pick(bg, [col["ink"][:7]], 4.5)
        heading = pick(bg, [col["accent"][:7], col["line"][:7], ink], 3.0)
        nf = st.names_fill
        if nf.startswith("url("):
            stops = list(st.gold)
            # on light backgrounds the palest stop of the gold vanishes: darken the gradient until its middle reads
            if contrast(stops[len(stops) // 2], bg) < 1.6:
                stops = [mix(c, "#000000", .25) for c in stops]
            names = {"kind": "gold", "stops": stops}
        else:
            c = pick(bg, [nf[:7], ink], 3.0)
            names = {"kind": "solid", "stops": [c, mix(c, "#ffffff" if not light else "#000000", .28), c]}
        btn = col["accent"][:7]
        if contrast(btn, bg) < 1.8:
            btn = heading
        btn_ink = max([bg, ink, "#ffffff", "#1a1a1a"], key=lambda c: contrast(c, btn))
        if contrast(btn_ink, btn) < 4.6:  # button text is body-size: shade the fill until its text reads at 4.5:1
            btn = mix_until(btn, "#ffffff" if lum(btn_ink) < .2 else "#000000", btn_ink, 4.6)
        bok = getattr(st, "bokeh", None)
        x0, y0, x1, y1 = st.box(1080, 1920, "reel")  # where the Reel puts its text, clear of the artwork
        palettes[key] = {
            "key": key,
            "design": d["slug"],
            "theme": d.get("theme", key),
            "light": light,
            "bg": bg, "ink": ink, "heading": heading,
            "soft": col["soft"][:7], "accent": col["accent"][:7], "line": col["line"][:7],
            "card": col["card"],
            "btn": btn, "btnInk": btn_ink,
            "names": names,
            "namesSolid": max(names["stops"], key=lambda c: contrast(c, bg)),
            "namesUpper": bool(st.names_upper),
            "charWidth": char_width(font_file(*st.fonts["names"]), st.names_upper),  # average letter width in em
            "bokeh": (bok[0] if bok else ("#ffffff" if light else col["accent"][:7])),
            "box": [round(y0 / 1920, 3), round(1 - y1 / 1920, 3)],
            "fonts": f,
        }
        if a.skip_images or (only and key not in only):
            continue
        out = REPO / "public/styles" / key
        out.mkdir(parents=True, exist_ok=True)
        ff = st.font_files()
        for tag, (w, h) in SIZES.items():
            for layer, fn in (("bg", st.bg), ("orn", st.deco)):
                im = render(svg_doc(w, h, TEXT.sub("", fn(w, h, "reel")), st.defs(.1)), ff)
                if layer == "bg":
                    im.convert("RGB").save(out / f"bg-{tag}.webp", quality=a.quality, method=6)
                else:
                    im.save(out / f"orn-{tag}.webp", quality=a.quality, method=6)
        print("styles", key, flush=True)

    pal_path.parent.mkdir(parents=True, exist_ok=True)
    pal_path.write_text(json.dumps(dict(sorted(palettes.items())), indent=1, ensure_ascii=False) + "\n")

    # fonts: subset woff2 copies plus a generated next/font/local module
    fdir = REPO / "src/fonts/reel"
    fdir.mkdir(parents=True, exist_ok=True)
    lines = [
        "/* Generated by tools/reel-styles/export.py: the fonts of the Instagram Reel styles (SIL Open Font License).",
        " * Each family is a CSS variable; a browser downloads a file only when a palette uses it. */",
        'import localFont from "next/font/local";', "",
    ]
    names = []
    for fam in sorted(fonts):
        srcs = []
        for w, it in sorted(fonts[fam]):
            try:
                ttf = pathlib.Path(font_file(fam, w, it))
            except FileNotFoundError:
                continue
            real_w = int(ttf.stem.split("-")[-1].rstrip("i"))
            real_it = ttf.stem.endswith("i")
            if (real_w, real_it) != (w, it) and any(s[1:] == (str(real_w), "italic" if real_it else "normal") for s in srcs):
                continue
            dst = fdir / (ttf.stem + ".woff2")
            subset_font(ttf, dst)  # Latin and Indian scripts only, so a slow phone gets the fonts in time
            entry = (f"./fonts/reel/{dst.name}", str(real_w), "italic" if real_it else "normal")
            if entry not in srcs:
                srcs.append(entry)
        ident = "f_" + slug(fam).replace("-", "_")
        names.append(ident)
        src = ", ".join(f'{{ path: "{p}", weight: "{w}", style: "{s}" }}' for p, w, s in srcs)
        lines.append(f'const {ident} = localFont({{ src: [{src}], variable: "--rf-{slug(fam)}", display: "block", preload: false }});')
    lines += ["", f"export const reelFontVars = [{', '.join(n + '.variable' for n in names)}].join(\" \");", ""]
    (REPO / "src/fonts-reel.ts").write_text("\n".join(lines))
    print("palettes", len(palettes), "font families", len(fonts))


if __name__ == "__main__":
    main()
