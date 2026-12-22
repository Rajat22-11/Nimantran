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

### Requirement: Fonts per palette
Each palette's fonts SHALL ship with the site as woff2 files subset to Latin and the Indian scripts, and SHALL be shown only once loaded. A guest's browser SHALL download only the font files the invite's palette uses.

#### Scenario: One palette's fonts
- **WHEN** a `kolam` invite is opened
- **THEN** only Marcellus, Pinyon Script, Cormorant Garamond, Josefin Sans and Noto Serif Tamil files are downloaded

### Requirement: Story icon badges
Story scenes SHALL be able to show a round badge with a line icon in the palette's colours instead of an illustration. The icons SHALL be the Reels' set: chai, coffee, ring, plane, mountain, book, music, camera, heart, home, chat, umbrella, moon, paw, cake, train, scooter, laptop, guitar, star, dance, baby, key, flower, sun, beach and kite. The icon SHALL draw itself stroke by stroke when the chapter starts.

#### Scenario: Ring chapter
- **WHEN** a story scene sets `"icon": "ring"`
- **THEN** a badge with a ring drawn in the palette's accent appears above the chapter title

### Requirement: Export tool
`tools/reel-styles/export.py --engine <Reel engine folder>` SHALL re-create the artwork images, font files, font declarations and palettes file from the Reel engine for every style used by its designs (or the styles named with `--only`), so a new or changed Reel style reaches the site without hand edits. Words drawn into a style's artwork SHALL be left out of the website layers, and each palette SHALL record the measured average letter width of its names font.

#### Scenario: New Reel style
- **WHEN** a new style is added to the Reel engine with a design that uses it, and the tool is run
- **THEN** `public/styles/<key>/` holds its four images and palettes.json has its palette

#### Scenario: Poster artwork
- **WHEN** the `poster` style is exported
- **THEN** its ornament images show the film strips but no "THE FAMILIES PRESENT" or "NOW SHOWING" lines

### Requirement: Contrast on every palette
Body text and button text SHALL have a contrast ratio of at least 4.5:1, and captions, headings, names and Indian-script lines (set at 24 px or more) at least 3:1, against what is behind them. The export tool SHALL pick text colours from the style's own colours, falling back to near-black or white, and SHALL shade a button fill until its text reaches 4.5:1. Light palettes SHALL use a lighter vignette and dark ink.

#### Scenario: Light palette
- **WHEN** an invite uses the light `minimal` palette
- **THEN** text is dark on the cream background and the reply buttons are readable

#### Scenario: Solid button
- **WHEN** the reply scene of a `peony` invite is shown
- **THEN** the text of the solid yes button reads at 4.5:1 or more on its fill

### Requirement: Names and functions on one line
Names, function names and the gate names SHALL shrink to fit one line of the content column (the screen width, at most 540 px), using the palette's measured letter width, and the "&" between names SHALL be drawn in a font that shows it as an ampersand.

#### Scenario: Long function name
- **WHEN** a function called "Nichayathartham" is shown in the `tanjore` palette at 390x844
- **THEN** the whole word is on screen on one line

#### Scenario: Laptop
- **WHEN** "Dinner and dancing" is shown in the `deco` palette at 1280x720 and 844x390
- **THEN** it is on one line

#### Scenario: Neon ampersand
- **WHEN** the names of a `neon` invite are shown
- **THEN** the joiner reads "&"

#### Scenario: Kalamkari ampersand
- **WHEN** the gate of a `kalamkari` invite is shown
- **THEN** the "&" between the names is drawn in the names font, Laila, and reads as an ampersand

### Requirement: Artwork clear of the text
Where a style's artwork sits where the text goes, the text SHALL stay readable and uncovered: the artwork moves aside or the text sits on a soft card in the style's colours. Colours that the shared art uses SHALL be defined for every palette.

#### Scenario: Beach names
- **WHEN** the names scene of a `beach` invite is shown at 390x844
- **THEN** no palm frond crosses the names or the line under them

#### Scenario: Poster
- **WHEN** any scene of a `poster` invite is shown
- **THEN** its text sits on a cream card with a black offset shadow and nothing is printed under the progress bars

#### Scenario: Baby art
- **WHEN** a `pastel` invite shows the rattle or a `minimal` invite shows the bangles
- **THEN** the rattle is drawn in the palette's soft colours and all five bangles are visible

#### Scenario: Temple bells story
- **WHEN** a story or venue scene of a `bells` invite is shown on a phone held upright, at 390x844 or 360x640
- **THEN** its text sits on a soft green card and no banana-leaf vein runs through it

#### Scenario: Neon headings
- **WHEN** the "After party" or "Sangeet" scene of a `neon` invite is shown at 844x390, 740x340 or 1280x720
- **THEN** the heading's descenders stay clear of the date and time line below it

### Requirement: Kanjeevaram reads apart from temple bells
The `kanjeevaram` palette SHALL draw its seal, solid buttons, calendar head and map pin in magenta silk (#d81b60 with white text, ringed in gold), so it reads apart from the green-and-gold `bells` palette; its zari border keeps its gold.

#### Scenario: Two South Indian samples
- **WHEN** the gates of `/kanjeevaram-temple/` and `/temple-bells/` are shown side by side
- **THEN** the kanjeevaram seal is magenta ringed in gold and the temple-bells seal is gold
