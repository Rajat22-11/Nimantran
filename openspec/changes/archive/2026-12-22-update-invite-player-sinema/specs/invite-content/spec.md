## MODIFIED Requirements

### Requirement: Scene list
An invite SHALL list its scenes in file order, using only the types gate, blessing, names, story, date, event, venue and rsvp. The first scene SHALL be the only gate and the last SHALL be an rsvp. Each scene MAY override its duration, transition (zoom, iris, rise, wipe, diamond or fade), particle effect, background and ink. An invite MAY set `namesFirst` to play its names scene straight after the gate; without it scenes play in file order.

#### Scenario: Missing reply
- **WHEN** an invite's last scene is a venue
- **THEN** validation fails with "the last scene must be an rsvp"

#### Scenario: Names first flag
- **WHEN** an invite sets `"namesFirst": "yes"`
- **THEN** validation fails because the flag must be true or false
