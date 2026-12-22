# studio-site Specification

## Purpose

The Nimantran Studio home page that introduces the studio and lists the sample invites.

## Requirements

### Requirement: Studio home page
The site root SHALL introduce Nimantran Studio, link to the Instagram account nimantran.studio18, and offer a button to watch the first sample.

#### Scenario: Visitor from Instagram
- **WHEN** someone opens the site root on a phone
- **THEN** they see the studio name, the line "Your wedding invite, but a movie", a "Watch a sample" button and a "DM us on Instagram" button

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

### Requirement: How it works
The home page SHALL explain the three steps: share your story, we make your film, send one link with each guest's name.

#### Scenario: Steps shown
- **WHEN** the home page is opened
- **THEN** the three steps appear under "How it works"

### Requirement: Unknown links
A link to an invite that does not exist SHALL show a page saying the invite could not be found, with a link to the home page.

#### Scenario: Wrong slug
- **WHEN** someone opens `/no-such-couple/`
- **THEN** they see "This invite could not be found"
