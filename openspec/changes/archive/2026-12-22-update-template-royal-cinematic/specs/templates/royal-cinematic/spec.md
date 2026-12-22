## MODIFIED Requirements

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
