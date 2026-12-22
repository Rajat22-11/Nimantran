## MODIFIED Requirements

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
