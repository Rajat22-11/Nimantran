# invites/kutch-mirror Specification

## Purpose

Sample wedding invite for Hardik & Bhakti (made-up), Bhuj, Kutch, in the kutch Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Hardik & Bhakti" above the H|B seal, then play the names scene first, followed by the blessing, the line "A Kutchi wedding" and the toran art.

#### Scenario: Open
- **WHEN** the guest taps the H|B seal
- **THEN** the doors cut from the kutch artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "With the blessings of our families", "Hardik", "&", "Bhakti" and "invite you to their wedding in Bhuj" over the kutch artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2018 "Garba night" (music): "He missed every step, she kept count."; 2022 "White Rann" (star): "A full moon over the salt desert."; 2026 "White Rann" (ring): "He asked on the salt desert under a full moon.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Friday 26 February 2027 with "Four days of celebration, 24 to 27 February" and a countdown to 18:00 IST. Functions SHALL be: Garba ("Round and round", dandiya art; Wednesday, 24 February · 8 PM, Prag Mahal Grounds); Wedding ("Seven steps together", mandap art; Friday, 26 February · 6 PM, Aina Mahal Courtyard); Reception ("A night under the stars", chandelier art; Saturday, 27 February · 8 PM, Rann Resort).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads February 2027, 26, Friday

### Requirement: Venue and reply
The venue scene SHALL show "Bhuj, Kutch" with "Prag Mahal Grounds, Aina Mahal Courtyard and Rann Resort. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Hardik and Bhakti's wedding in Bhuj, Kutch." for yes or "Namaste! {guest} sends love and blessings to Hardik and Bhakti." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Hardik and Bhakti."
