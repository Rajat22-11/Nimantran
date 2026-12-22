## MODIFIED Requirements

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

## ADDED Requirements

### Requirement: Kanjeevaram reads apart from temple bells
The `kanjeevaram` palette SHALL draw its seal, solid buttons, calendar head and map pin in magenta silk (#d81b60 with white text, ringed in gold), so it reads apart from the green-and-gold `bells` palette; its zari border keeps its gold.

#### Scenario: Two South Indian samples
- **WHEN** the gates of `/kanjeevaram-temple/` and `/temple-bells/` are shown side by side
- **THEN** the kanjeevaram seal is magenta ringed in gold and the temple-bells seal is gold
