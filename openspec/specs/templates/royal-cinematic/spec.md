# templates/royal-cinematic Specification

## Purpose

The royal wedding design (carved doors, palace skyline, gold script) and its rajputana and lake palettes.

## Requirements

### Requirement: Royal look
The royal-cinematic template SHALL show the gate as two carved doors with a pulsing wax seal, the blessing with five diyas lighting one by one, the names in shining gold script over a skyline with a moon, and story years as outlined gold numerals.

#### Scenario: Names scene
- **WHEN** the names scene of a royal-cinematic invite plays
- **THEN** the skyline rises from the bottom, the names blur in one after the other and fireworks burst above

### Requirement: Palettes
The template SHALL offer the palettes `rajputana` (maroon gate, night-blue sky, gold text) and `lake` (emerald gate, teal sky, a lake palace with its reflection and moving waves). An invite SHALL pick one.

#### Scenario: Lake palette
- **WHEN** an invite uses palette `lake` and backdrop `lake-palace`
- **THEN** the gate, seal, calendar, mandap, venue and reply scenes use the emerald colours

### Requirement: Function scenes
The template SHALL style these event arts with their own backgrounds and effects: marigold (Haldi, falling marigold petals), henna (Mehendi, a mandala drawn stroke by stroke), equalizer (Sangeet, stage lights and confetti), mandap (wedding, fire and orbiting rings, rose petals), chandelier (reception, swaying crystals).

#### Scenario: Haldi
- **WHEN** an event scene uses art `marigold`
- **THEN** it shows a blooming, slowly spinning marigold on a yellow background with orange petals falling

### Requirement: Story art
The template SHALL offer story art chai (two cups sliding together), mountains (a sunrise over a drawn ridge), ring (a ring box opening), boat (a boat on a lake at sunset) and plane (a paper plane flying a dotted route). On the light sunset skies of boat and mountains, the year, title and line SHALL be set in deep maroon so they read at 3:1 (year and title) and 4.5:1 (line) or more.

#### Scenario: Boat chapter
- **WHEN** a story scene uses art `boat`
- **THEN** the boat glides in and bobs on moving waves

#### Scenario: Sunset text
- **WHEN** the "The boat ride" chapter of `/ishaan-weds-tara/` is shown at 390x844
- **THEN** its year, title and line are maroon on the warm sky and pass the contrast check

### Requirement: Fonts never change after showing
All template fonts SHALL ship with the site as files subset to Latin and Devanagari, and SHALL be shown only once loaded, so text never changes style after it appears.

#### Scenario: Slow network
- **WHEN** the fonts take a second to load
- **THEN** text appears once, in its final font
