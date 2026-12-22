## MODIFIED Requirements

### Requirement: Sample gallery
The home page SHALL list every sample that is listed, in the invites' `order`, each as a card with its occasion (or its `occasion` label), names, place and dates over a picture of its closed gate with no words (or the palette's colours and monogram). Client invites SHALL NOT appear. Filter chips for each occasion and region that has samples, plus "All", SHALL narrow the list and say how many are shown. Card pictures SHALL load only as they come near the screen.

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

#### Scenario: Names once
- **WHEN** the gallery is shown at 390x844
- **THEN** each card shows the names once, with no text in the picture behind them

## ADDED Requirements

### Requirement: No empty filter choice
A filter chip that would leave no samples with the other row's choice SHALL be greyed out and not selectable, and an empty list SHALL say so and offer to show all samples.

#### Scenario: No empty grid
- **WHEN** a visitor taps "Engagements"
- **THEN** every region chip with no engagement sample is greyed out and cannot be picked
