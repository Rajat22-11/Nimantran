# invite-content Specification

## Purpose

The data model for invites (one JSON file per invite), its validation rules and the link format.

## Requirements

### Requirement: One file per invite
Each invite SHALL be one JSON file at `content/invites/<slug>.json` whose `slug` matches the file name, and SHALL be published at `/<slug>/`.

#### Scenario: New file becomes a page
- **WHEN** `content/invites/ishaan-weds-tara.json` is added and the site is built
- **THEN** `/ishaan-weds-tara/` exists in the build output

### Requirement: Slug rules
A slug SHALL be lowercase letters and digits in words joined by single hyphens, at most 60 characters, unique, and not one of the reserved site words (such as `api`, `samples`, `studio`, `about`, `pricing`, `contact`, `admin`, `music`, `og`, `fonts`).

#### Scenario: Reserved slug
- **WHEN** an invite uses the slug `pricing`
- **THEN** validation fails with "slug is reserved for a site page"

### Requirement: Scene list
An invite SHALL list its scenes in file order, using only the types gate, blessing, names, story, date, event, venue and rsvp. The first scene SHALL be the only gate and the last SHALL be an rsvp. Each scene MAY override its duration, transition (zoom, iris, rise, wipe, diamond or fade), particle effect, background and ink. An invite MAY set `namesFirst` to play its names scene straight after the gate; without it scenes play in file order.

#### Scenario: Missing reply
- **WHEN** an invite's last scene is a venue
- **THEN** validation fails with "the last scene must be an rsvp"

#### Scenario: Names first flag
- **WHEN** an invite sets `"namesFirst": "yes"`
- **THEN** validation fails because the flag must be true or false

### Requirement: Template and palette must exist
An invite SHALL name a registered template and one of that template's palettes, and any music file it names SHALL exist under `public/music/`.

#### Scenario: Unknown palette
- **WHEN** an invite asks for template royal-cinematic with palette "neon"
- **THEN** validation fails and names the palettes that exist

### Requirement: Validation before every build
`npm run validate` SHALL check every invite and SHALL run before every build; an invalid invite SHALL stop the build with the file name and the problem.

#### Scenario: Typo in a date
- **WHEN** a date scene has `"at": "14-02-2027"`
- **THEN** the build stops and names the file and the field

### Requirement: Samples and client invites
Every invite SHALL say whether it is a sample. Sample invites SHALL use made-up people and SHALL show "Sample invite with made-up names" on the reply scene. Client invites SHALL NOT be indexed by search engines.

#### Scenario: Client invite
- **WHEN** an invite has `"sample": false`
- **THEN** its page carries a noindex robots tag and no sample line

### Requirement: Story art or icon
A story scene SHALL set either an illustration (`art`) or an icon badge (`icon`, one of the template icon names); one of the two is required. A names scene's backdrop MAY be `none`, which shows no skyline or clouds and leaves the template's artwork as the backdrop.

#### Scenario: Story without art or icon
- **WHEN** a story scene has neither `art` nor `icon`
- **THEN** validation fails with "a story needs art or an icon"

### Requirement: Region for the gallery
An invite MAY set `region` to one of North, West, South or East, and the home page gallery SHALL filter samples by it. Invites without a region SHALL be listed under "All" only.

#### Scenario: Unknown region
- **WHEN** an invite sets `"region": "Central"`
- **THEN** validation fails and lists the allowed regions

### Requirement: Event and blessing art
An event scene SHALL name one function art: marigold, henna, equalizer, mandap, chandelier, bangles, thali, rattle, toast, bonfire, phulkari, lamp, dandiya, rings, lantern, crescent, arch or garland. A blessing scene MAY name one blessing art: diyas (the default), stars, kalash, lotus, toran, bells, lamp or crescent. Each art SHALL draw in the template's colours and animate gently when its scene starts.

#### Scenario: Bonfire
- **WHEN** an event sets `"art": "bonfire"`
- **THEN** crossed logs, flickering flames and rising sparks show above the function name

#### Scenario: Walima lantern
- **WHEN** an event sets `"art": "lantern"`
- **THEN** a hanging lantern with a warm flickering light sways gently above the function name

#### Scenario: Unknown art
- **WHEN** an event sets `"art": "cake"`
- **THEN** validation fails and names the arts that exist

### Requirement: Occasion label
An invite MAY set `occasion` (at most 24 characters), the single function it is for; the gallery card SHALL show it in place of the occasion kind, while filters keep using `kind`.

#### Scenario: Haldi invite
- **WHEN** a wedding invite sets `"occasion": "Haldi"`
- **THEN** its gallery card reads "Haldi" and it is listed under Weddings

### Requirement: Reel design import
`npm run import:reel` SHALL pick each function's art and eyebrow from its name (varying the eyebrow between designs), giving a nikah the flower arch and a walima the lantern, never the fire mandap or toast glasses, SHALL make a design whose functions are only a roka, an engagement and meals an engagement, and SHALL list each real place once in the venue line, leaving out notes such as "same venue", "wear white" or "till the DJ stops".

#### Scenario: Notes are not places
- **WHEN** a design's functions are at "Sharma Residence", "Garden, same venue" and "Bring your best guesses"
- **THEN** the venue line names only Sharma Residence

#### Scenario: Walima
- **WHEN** a design has a function called "Walima"
- **THEN** the imported event uses the lantern art and an eyebrow such as "The walima feast"
