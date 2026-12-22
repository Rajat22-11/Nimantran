## MODIFIED Requirements

### Requirement: Sample gallery
The home page SHALL list every invite that is a sample and listed, in the invites' `order`, each as a card with its occasion, names, place and dates and a picture of its names scene when one has been captured (otherwise the palette's colours and the monogram). Client invites SHALL NOT appear. Above the cards the page SHALL offer filter chips for each occasion and each region that has samples, plus "All"; choosing chips SHALL show only the matching samples and say how many are shown. Card pictures SHALL load only as they come near the screen.

#### Scenario: Hidden client invite
- **WHEN** a client invite with `"sample": false` is built
- **THEN** it is reachable by its link but not shown on the home page

#### Scenario: Filter by occasion
- **WHEN** a visitor taps the "Baby showers" chip
- **THEN** only baby-shower samples are listed and the count reads, for example, "2 samples"

#### Scenario: Filter by region
- **WHEN** a visitor taps "South" and then "Weddings"
- **THEN** only weddings from the South are listed, and tapping "All" in both rows shows every sample again

#### Scenario: First sample button
- **WHEN** a visitor taps "Watch a sample"
- **THEN** the sample with the lowest order opens
