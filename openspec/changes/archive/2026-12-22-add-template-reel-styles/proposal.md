# Proposal

## Why

Nimantran Studio's Instagram Reels now come in 41 design styles (Rajputana, Madhubani, Kasavu, Kolam, Varanasi ghats, Paper cut and more), but the website only has two templates. People who tap through from a Reel should land on an invite that looks like the Reel they just saw.

## What Changes

- New template `reel-styles` with one palette per Reel design style (41 palettes): `royal`, `madhubani`, `kasavu`, `haldi`, `neon`, `nikah`, `warli`, `pastel`, `alpana`, `phulkari`, `bandhani`, `kanjeevaram`, `deco`, `beach`, `minimal`, `chinar`, `bluecity`, `mehendi`, `pichwai`, `bells`, `peony`, `starry`, `paithani`, `poster`, `monsoon`, `chikan`, `kolam`, `lanterns`, `ghats`, `jhoola`, `kutch`, `ajrakh`, `bihu`, `hampi`, `tanjore`, `coorg`, `patta`, `dunes`, `postcard`, `kalamkari`, `papercut`.
- Each palette uses that style's own background and ornament artwork, exported from the Reel engine as images (portrait for phones, landscape for laptops and phones held sideways), its colours, its gold gradient or solid colour for the names, and its fonts.
- The background drifts and the ornament floats as the player's depth layers; the gate doors are cut from the style's background.
- New story art: an icon badge (ring, chai, book, train and 24 more line icons, the same set as the Reels) drawn in the palette's colours, chosen with a story scene's `icon`.
- Names scenes may use backdrop `none`, letting the style artwork be the backdrop.
- New tool `tools/reel-styles/export.py` that re-exports the artwork, fonts and palettes from the Reel engine whenever a style is added or changed.
- Designed by Claude from the owner's approved Reel styles; no client content.

## Capabilities

### New Capabilities

- `templates/reel-styles`: the Reel-styles template, its palettes, artwork, fonts, readability rules and the export tool.

### Modified Capabilities

- `invite-content`: story scenes take an art or an icon; names backdrop may be `none`.

## Impact

tools/reel-styles/export.py (new), public/styles/<key>/ (about 4 MB of webp), src/fonts/reel/ and src/fonts-reel.ts (generated), src/templates/reel-styles/ (theme.css, palettes.json, vars.ts), src/templates/index.ts, src/fonts.ts, src/app/[slug]/page.tsx, src/art/Art.tsx, src/scenes/Scenes.tsx, src/scenes/scenes.css, src/lib/schema.ts, content/invite.schema.json, README.md, CLAUDE.md, .claude/skills/new-invite/SKILL.md.
