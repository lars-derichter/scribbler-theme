"""Writes media/icon.svg: Special Elite's A and a as outlines in Scribbler's
icon frame. Needs fontTools and brotli (to read woff2), run through uv so
nothing is installed:

    uv run --with fonttools --with brotli python -I scripts/icon_svg.py

Then `npm run icon` renders media/icon.png from the SVG.
"""

from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
FONT = ROOT / "preview" / "fonts" / "special-elite-latin-400-normal.woff2"
OUT = ROOT / "media" / "icon.svg"

PAPER, RULE, INK, RIBBON = "#fbfaf6", "#9a968c", "#1c1b19", "#b3261e"
SCALE = 0.08  # font units to icon pixels; Special Elite has 2048 per em


def glyph(font, char):
    glyphs = font.getGlyphSet()
    name = font.getBestCmap()[ord(char)]
    path, bounds = SVGPathPen(glyphs), BoundsPen(glyphs)
    glyphs[name].draw(path)
    glyphs[name].draw(bounds)
    return path.getCommands(), bounds.bounds, font["hmtx"][name][0]


def fmt(n):
    """Numbers as JavaScript prints them, so the output stays stable."""
    return str(int(n)) if float(n).is_integer() else repr(n)


def main():
    font = TTFont(FONT)
    big_d, big_b, big_adv = glyph(font, "A")
    small_d, small_b, _ = glyph(font, "a")

    # The a starts at the A's advance: the typewriter's spacing. The pair is
    # centred on its bounding box.
    xmin, xmax = big_b[0], big_adv + small_b[2]
    ymin, ymax = min(big_b[1], small_b[1]), max(big_b[3], small_b[3])
    cx, cy = (xmin + xmax) / 2, (ymin + ymax) / 2

    def transform(x):
        return (
            f"translate(128 128) scale({fmt(SCALE)} -{fmt(SCALE)}) "
            f"translate({fmt(-cx + x)} {fmt(-cy)})"
        )

    OUT.write_text(
        f"""<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">
  <!-- Extension icon. Source of media/icon.png: npm run icon. The frame is
       Scribbler's icon: the site's paper colour with its rule grey as the
       border. The letters are the A and a of Special Elite (Apache 2.0, licence
       in preview/fonts/LICENSE-special-elite.txt) as outlines, set at the
       typewriter's spacing: A in ink, a in the ribbon's red. -->
  <rect x="10" y="10" width="236" height="236" rx="50" fill="{PAPER}" stroke="{RULE}" stroke-width="4"/>
  <path transform="{transform(0)}" fill="{INK}" d="{big_d}"/>
  <path transform="{transform(big_adv)}" fill="{RIBBON}" d="{small_d}"/>
</svg>
""",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
