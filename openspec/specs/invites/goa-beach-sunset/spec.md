# invites/goa-beach-sunset Specification

## Purpose

Sample beach wedding invite for Ryan & Alisha (made-up), South Goa, in the beach Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Ryan & Alisha" above the R|A seal, then play the names scene first, followed by the blessing, the line "Vows at sunset" and the diyas art.

#### Scenario: Open
- **WHEN** the guest taps the R|A seal
- **THEN** the doors cut from the beach artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Barefoot and in love", "Ryan", "&", "Alisha" and "invite you to their wedding on the beach, sand between your toes" over the beach artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2019 "Surf lesson" (beach): "Both fell off the same board, ten times."; 2022 "Road trips" (scooter): "Two scooters, one map, every beach in the state."; 2026 "Sunset yes" (sun): "A ring hidden in a coconut. She said yes.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Saturday 20 March 2027 with "Two days of celebration, 19 to 20 March" and a countdown to 17:30 IST. Functions SHALL be: Welcome drinks ("Welcome, everyone", toast art; Friday, 19 March · 6 PM, Shack 21, Palolem); Vows at sunset ("As the sun goes down", mandap art; Saturday, 20 March · 5:30 PM, Patnem Beach); Dinner under the stars ("Dinner under the palms", toast art; Saturday, 20 March · 8 PM, Coconut Grove, Patnem).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads March 2027, 20, Saturday

### Requirement: Venue and reply
The venue scene SHALL show "South Goa" with "Shack 21 in Palolem, Patnem Beach and Coconut Grove. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Ryan and Alisha's beach wedding in South Goa." for yes or "Namaste! {guest} sends love and blessings to Ryan and Alisha." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Ryan and Alisha."
