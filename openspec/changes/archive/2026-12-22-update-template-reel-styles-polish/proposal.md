# Proposal

## Why

The round 1 test of the 41 Reel-style samples found art and text clashing (palm fronds through the Goa names, text on the neon sun, the poster's baked-in "THE FAMILIES PRESENT" and "NOW SHOWING · ONE DAY ONLY" under the progress bars, which also contradicts a three-day wedding, temple-bell leaves over the names on small phones), invisible baby art and bangles because colours the shared art uses were never defined for this template, function names that still wrap ("Mehendi night", "Dinner and dancing") because the fit used a fixed letter width and the screen width rather than the content column, buttons whose text reads at about 4.2:1, Indian-script lines below 4.5:1, a black halo behind the Pattachitra function art, and fonts large enough to make a slow phone wait. The change name carries a suffix because `update-template-reel-styles` was already archived today.

## What Changes

- Colours the shared art asks for (`--soft1`, `--soft2`, `--cloud1`, `--cloud2`, `--skyline`, `--windows`, `--water`, `--moon-solid`) are derived from every palette, so the rattle, cradle, booties and all five bangles show.
- Artwork kept clear of text: the beach palms stand lower on portrait screens; neon text sits on a soft night card; poster text sits on the poster's own cream card with its hard black shadow (and the gate lines too); bells text gets a soft card on short phones; function art sits on a plate mixed from the palette's card and background colour (no black halo).
- The export tool leaves words baked into a Reel style's artwork out of the website layers (the poster's two lines), measures each palette's real average letter width from its names font, and shades a button fill until its text reads at 4.5:1.
- Names, function names and the gate names fit against the content column (`min(86vw, 540px)`), not the whole screen, so they stay on one line on laptops and sideways phones.
- Indian-script lines are set at 24 px or more, so they count as large text (3:1).
- Reel fonts are subset to Latin and the Indian scripts (about half the bytes for Latin faces).
- The reply heading uses a size that fits two lines inside the artwork's frame for wide capital fonts, and the reply's text box may reach into the artwork's margins (tested with the player's reply-fit change).
- Housekeeping: the tracked `__pycache__` file is removed and `__pycache__/` and `*.pyc` are ignored; the long "Readable on every palette" requirement is split.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `templates/reel-styles`: Readable on every palette (split into contrast, fit and artwork requirements), Fonts per palette (subset files), Export tool (no baked words, measured letter width, button contrast).

## Impact

src/templates/reel-styles/theme.css, src/templates/reel-styles/palettes.json, public/styles/poster/orn-*.webp, src/fonts/reel/*.woff2, tools/reel-styles/export.py, tools/fonts/subset.py (new), .gitignore, tools/reel-styles/__pycache__ (removed).
