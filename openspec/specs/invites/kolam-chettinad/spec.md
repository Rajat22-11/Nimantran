# invites/kolam-chettinad Specification

## Purpose

Sample wedding invite for Kavin & Meenal (made-up), Karaikudi, in the kolam Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Kavin & Meenal" above the K|M seal, then play the names scene first, followed by the blessing, the line "A Chettinad wedding" and the kalash art.

#### Scenario: Open
- **WHEN** the guest taps the K|M seal
- **THEN** the doors cut from the kolam artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Kavin", "&", "Meenal" and "invite you to their wedding in Karaikudi" over the kolam artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2017 "Same street" (home): "Neighbours who drew kolams at dawn."; 2022 "Coffee" (coffee): "Filter coffee turned into long talks."; 2026 "Temple tank" (ring): "He asked by the tank, under a hundred lamps.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Thursday 4 February 2027 with "Three days of celebration, 2 to 4 February" and a countdown to 07:00 IST. Functions SHALL be: Nichayathartham ("Blessings first", thali art; Tuesday, 2 February · 11 AM, Athangudi House); Muhurtham ("Seven steps together", lamp art; Thursday, 4 February · 7 AM, Chettinad Mansion); Reception ("One more toast", chandelier art; Thursday, 4 February · 7 PM, Visalam Lawns).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads February 2027, 4, Thursday

### Requirement: Venue and reply
The venue scene SHALL show "Karaikudi" with "Athangudi House, Chettinad Mansion and Visalam Lawns. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Kavin and Meenal's wedding in Karaikudi." for yes or "Namaste! {guest} sends love and blessings to Kavin and Meenal." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Kavin and Meenal."
