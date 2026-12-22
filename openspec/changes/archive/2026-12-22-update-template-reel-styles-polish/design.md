# Design

- Derived colours live in theme.css as `color-mix()` of the palette variables (soft, card, accent, fill, gold), so no palette file changes are needed and new palettes get them for free.
- Art clashes are fixed per palette in theme.css with the smallest move that keeps the artwork: an individual `translate` on the beach ornament (it composes with the ornament's float animation), soft cards behind `.inner` for neon and short-screen bells, and the poster's own card style (cream, 3 px ink border, 8 px hard shadow) taken from the Reel engine's `Poster.card()`.
- The export tool removes `<text>` elements from the SVG of both layers before rendering. Only `poster` draws words in its artwork today (checked by rendering every style's layers and searching for `<text>`).
- Letter width: the average advance of a sample of names and function names in the names font (upper-cased for capital-letter palettes), plus 10%, in em. The fit rules divide `min(86vw, 540px)` by `--len × --cw`.
- Button contrast: if the best text colour reads below 4.6:1 on the accent fill, the fill is mixed toward white (dark text) or black (light text) in 5% steps until it does.
- Font subsetting goes through `tools/fonts/subset.py` (fontTools, all layout features kept so Indian scripts still shape).
