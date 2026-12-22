# Design

## Context

The Reel engine (Python, outside this repo) draws each style's static background (`bg`) and ornament (`deco`) as SVG and renders them with resvg. The website templates are CSS variables per palette in a theme.css. With 41 styles, hand-written CSS per palette would drift from the Reels.

## Decisions

- **Export, don't port.** The tool runs the engine's own `bg()` and `deco()` and saves webp images (quality 78; about 100 KB per image), so the site matches the Reels pixel for pixel. Porting 41 styles' SVG code to React was rejected: thousands of lines and a second copy to maintain.
- **Palettes as data.** palettes.json holds colours, the names gradient, contrast-checked text and button colours, and fonts. The invite page turns the chosen palette into CSS variables on the invite's root element (src/templates/reel-styles/vars.ts); theme.css maps them onto the player's variables. Images are set as variables too, so only the portrait or the landscape image downloads.
- **Fonts.** Each family is a `next/font/local` declaration in a generated module, exposed as a CSS variable. Browsers fetch a font file only when text uses it, so all families can be declared on every reel-styles page while each guest downloads only their palette's fonts.
- **Doors from the background.** Each door shows its half of the background by sizing the image to the viewport (`max(100vw, 56.25vh)` portrait, `max(100vw, 177.78vh)` landscape) and offsetting it.
- **Icon badges are SVG in React**, using the same path data as the Reel engine's icons.py, coloured with palette variables and drawn with the existing `.draw` stroke animation.
- **Event art stays shared**; on reel-styles it sits on a soft round plate in the palette's card colour so it reads on light and dark artwork.

## Risks / Trade-offs

- [Engine changes not exported] → the tool is idempotent; rerun after every Reel style change.
- [Repo size] → images about 4 MB, fonts about 3 MB; acceptable for a static site, cached for a year on Render.
