# templates/pastel-lullaby Specification

## Purpose

The pastel baby-shower design (clouds, moon, cradle, soft effects) and its blush and mint palettes.

## Requirements

### Requirement: Soft look
The pastel-lullaby template SHALL use light backgrounds with dark text, uppercase spaced captions, a script for names and an italic serif for story titles. Body text and button text SHALL read at 4.5:1 or more, and names, captions, headings and the seal monogram at 3:1 or more.

#### Scenario: Reply buttons
- **WHEN** the reply scene shows
- **THEN** the solid button has white text on a deep pink (blush) or teal (mint) fill and the other button has dark text on white

#### Scenario: Blush gate
- **WHEN** the gate of `/ananya-godh-bharai/` is shown at 390x844
- **THEN** the names above the seal and the seal's monogram pass the contrast check

### Requirement: Palettes
The template SHALL offer `blush` and `mint` palettes. An invite SHALL pick one.

#### Scenario: Mint palette
- **WHEN** an invite uses palette `mint`
- **THEN** the gate, seal, calendar, venue and reply use mint and sky colours

### Requirement: Night sky with clouds
The names backdrop `clouds` SHALL show a glowing crescent moon and two rows of drifting clouds, with twinkling stars.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the clouds rise and drift and stars twinkle

### Requirement: Baby art
The template SHALL offer story art heartbeat (a line drawn into a heart), booties (two booties sliding together under a heart) and cradle (a rocking cradle), and event art bangles (Godh Bharai), thali (lunch) and rattle.

#### Scenario: Cradle chapter
- **WHEN** a story scene uses art `cradle`
- **THEN** the cradle rocks gently with sparkles

### Requirement: Gentle effects
Default effects SHALL be stars on the blessing and names, bubbles on story and reply, and pastel petals on the date.

#### Scenario: Reply
- **WHEN** the reply scene shows
- **THEN** bubbles float up slowly
