## ADDED Requirements

### Requirement: Event and blessing art
An event scene SHALL name one function art: marigold, henna, equalizer, mandap, chandelier, bangles, thali, rattle, toast, bonfire, phulkari, lamp, dandiya or rings. A blessing scene MAY name one blessing art: diyas (the default), stars, kalash, lotus, toran, bells or lamp. Each art SHALL draw in the template's colours and animate gently when its scene starts.

#### Scenario: Bonfire
- **WHEN** an event sets `"art": "bonfire"`
- **THEN** crossed logs, flickering flames and rising sparks show above the function name

#### Scenario: Unknown art
- **WHEN** an event sets `"art": "cake"`
- **THEN** validation fails and names the arts that exist

### Requirement: Occasion label
An invite MAY set `occasion` (at most 24 characters), the single function it is for; the gallery card SHALL show it in place of the occasion kind, while filters keep using `kind`.

#### Scenario: Haldi invite
- **WHEN** a wedding invite sets `"occasion": "Haldi"`
- **THEN** its gallery card reads "Haldi" and it is listed under Weddings

### Requirement: Reel design import
`npm run import:reel` SHALL pick each function's art and eyebrow from its name (varying the eyebrow between designs), SHALL make a design whose functions are only a roka, an engagement and meals an engagement, and SHALL list each real place once in the venue line, leaving out notes such as "same venue", "wear white" or "till the DJ stops".

#### Scenario: Notes are not places
- **WHEN** a design's functions are at "Sharma Residence", "Garden, same venue" and "Bring your best guesses"
- **THEN** the venue line names only Sharma Residence
