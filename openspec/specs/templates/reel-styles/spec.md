# templates/reel-styles Specification

## Purpose

The reel-styles design: every Instagram Reel style (artwork, colours, gold and fonts) as a website palette, so an invite looks like the Reel it was shared from.

## Requirements

### Requirement: One palette per Reel style
The reel-styles template SHALL offer one palette for every design style of the Instagram Reels, named by the style key (for example `royal`, `madhubani`, `kolam`, `ghats`, `papercut`), and an invite SHALL pick one. Each palette SHALL carry the style's background colour, text colour, accent, line colour, gold gradient or solid colour for the names, and fonts.

#### Scenario: Kolam palette
- **WHEN** an invite uses template `reel-styles` and palette `kolam`
- **THEN** every scene shows the red-oxide background with the mango-leaf thoran and kolam ornament, and the names in cream

### Requirement: Style artwork as drifting layers
Each palette SHALL use the style's own background artwork behind every scene and its ornament artwork as the floating ornament layer, from images made by the export tool: a portrait version on portrait screens and a landscape version on screens wider than tall. The background SHALL drift and the ornament SHALL float as the player's depth layers. The gate doors SHALL be cut from the same background, with the ornament over them until the guest opens the invite.

#### Scenario: Laptop
- **WHEN** a reel-styles invite is opened at 1280x720
- **THEN** the landscape artwork fills the screen, with the ornament frame around the text and nothing stretched

#### Scenario: Gate
- **WHEN** the gate of a reel-styles invite is shown
- **THEN** the two doors together show the style background and swing open from the middle when the seal is tapped

### Requirement: Readable on every palette
Body text SHALL have a contrast ratio of at least 4.5:1 and captions, headings and names at least 3:1 against the palette's background colour; the export tool SHALL pick from the style's own colours and fall back to near-black or white when none passes. Buttons SHALL keep readable text on their fill. Light palettes SHALL use a lighter vignette and dark ink. Names and function names SHALL shrink to fit the screen width, and the "&" between names SHALL be drawn in a font that shows it as an ampersand.

#### Scenario: Light palette
- **WHEN** an invite uses the light `minimal` palette
- **THEN** text is dark on the cream background and the reply buttons are readable

#### Scenario: Long function name
- **WHEN** a function called "Nichayathartham" is shown in the `tanjore` palette at 390x844
- **THEN** the whole word is on screen on one line

#### Scenario: Neon ampersand
- **WHEN** the names of a `neon` invite are shown
- **THEN** the joiner reads "&"

### Requirement: Fonts per palette
Each palette's fonts SHALL ship with the site as woff2 files and SHALL be shown only once loaded. A guest's browser SHALL download only the font files the invite's palette uses.

#### Scenario: One palette's fonts
- **WHEN** a `kolam` invite is opened
- **THEN** only Marcellus, Pinyon Script, Cormorant Garamond, Josefin Sans and Noto Serif Tamil files are downloaded

### Requirement: Story icon badges
Story scenes SHALL be able to show a round badge with a line icon in the palette's colours instead of an illustration. The icons SHALL be the Reels' set: chai, coffee, ring, plane, mountain, book, music, camera, heart, home, chat, umbrella, moon, paw, cake, train, scooter, laptop, guitar, star, dance, baby, key, flower, sun, beach and kite. The icon SHALL draw itself stroke by stroke when the chapter starts.

#### Scenario: Ring chapter
- **WHEN** a story scene sets `"icon": "ring"`
- **THEN** a badge with a ring drawn in the palette's accent appears above the chapter title

### Requirement: Export tool
`tools/reel-styles/export.py --engine <Reel engine folder>` SHALL re-create the artwork images, font files, font declarations and palettes file from the Reel engine for every style used by its designs (or the styles named with `--only`), so a new or changed Reel style reaches the site without hand edits.

#### Scenario: New Reel style
- **WHEN** a new style is added to the Reel engine with a design that uses it, and the tool is run
- **THEN** `public/styles/<key>/` holds its four images and palettes.json has its palette
