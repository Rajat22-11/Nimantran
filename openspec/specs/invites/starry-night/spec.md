# invites/starry-night Specification

## Purpose

Sample reception invite for Neil & Aisha (made-up), Bengaluru, in the starry Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Neil & Aisha" above the N|A seal, then play the names scene first, followed by the blessing, the line "An evening under the stars" and the stars art.

#### Scenario: Open
- **WHEN** the guest taps the N|A seal
- **THEN** the doors cut from the starry artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Neil", "&", "Aisha" and "invite you to their reception under the stars" over the starry artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2016 "Stargazing" (moon): "A school trip and one telescope."; 2022 "Road trip" (star): "Coorg, with the sunroof open."; 2027 "Promise" (ring): "Asked under a meteor shower.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Saturday 22 January 2028 with "One day of celebration, 22 January" and a countdown to 19:00 IST. Functions SHALL be: Cocktails ("Raise a glass", toast art; Saturday, 22 January · 7 PM, Sky Deck, Indiranagar); Reception ("An evening in your honour", chandelier art; Saturday, 22 January · 8:30 PM, Starlight Lawns, Whitefield).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads January 2028, 22, Saturday

### Requirement: Venue and reply
The venue scene SHALL show "Bengaluru" with "The Sky Deck in Indiranagar, then Starlight Lawns in Whitefield. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Neil and Aisha's reception in Bengaluru." for yes or "Namaste! {guest} sends love and blessings to Neil and Aisha." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Neil and Aisha."
