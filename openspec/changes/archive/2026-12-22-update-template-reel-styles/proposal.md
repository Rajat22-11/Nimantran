# Proposal

## Why

The automated fit check of the Reel-style samples at 390x844 found long function names in capital-letter fonts running off the screen ("Nichayathartham" in the Kanjeevaram and Tanjore palettes), and the neon palette's script font draws "&" as an unreadable "Et".

## What Changes

- Function names, names and the gate names in reel-styles shrink to fit the screen width when they are long, based on their length and whether the palette sets them in capitals.
- Phones held sideways keep their compact sizes for names and titles in reel-styles (found while applying this change: the reel-styles sizes overrode the small-screen layout at 740x340).
- The "&" between names uses the palette's names font when its script font is a display face without a readable ampersand (Monoton, Limelight).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `templates/reel-styles`: readable-on-every-palette requirement covers long names and the ampersand.

## Impact

src/scenes/Scenes.tsx (name length as a CSS variable), src/templates/reel-styles/theme.css and vars.ts, tools/reel-styles/export.py, src/templates/reel-styles/palettes.json.
