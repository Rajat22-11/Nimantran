"""Subset font files to the characters an invite can show, so fonts download fast on slow phones.

    python -I tools/fonts/subset.py <font.woff2|.ttf> [...]      rewrite each file in place as a subset woff2

Keeps Latin (with accents and Vietnamese), general punctuation, the rupee and euro signs, every Indian script block
(Devanagari to Malayalam, Vedic extensions), the dotted circle and every OpenType layout feature, so names in
English and Indian scripts shape as before. Also used by tools/reel-styles/export.py. Needs fonttools and brotli.
"""
import io
import pathlib
import sys

from fontTools import subset
from fontTools.ttLib import TTFont

UNICODES = (
    "U+0000-024F,U+0259,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0300-036F,U+1E00-1EFF,U+2000-206F,U+20B9,U+20AC,"
    "U+2122,U+2190-2193,U+2212,U+2215,U+2665,U+25CC,U+FEFF,U+FFFD,U+0900-0DFF,U+1CD0-1CFF,U+A830-A83F,U+A8E0-A8FF"
)


def subset_font(src, dst):
    """Write a woff2 subset of src (ttf/otf/woff2) to dst; returns the new size in bytes."""
    font = TTFont(str(src))
    opts = subset.Options()
    opts.layout_features = ["*"]
    opts.name_IDs = ["*"]
    opts.notdef_outline = True
    opts.flavor = "woff2"
    sub = subset.Subsetter(opts)
    sub.populate(unicodes=subset.parse_unicodes(UNICODES))
    sub.subset(font)
    buf = io.BytesIO()
    font.flavor = "woff2"
    font.save(buf)
    pathlib.Path(dst).write_bytes(buf.getvalue())
    return len(buf.getvalue())


if __name__ == "__main__":
    for p in sys.argv[1:]:
        before = pathlib.Path(p).stat().st_size
        after = subset_font(p, p)
        print(f"{p}: {before // 1024} KB -> {after // 1024} KB")
