# invites/sky-lanterns Specification

## Purpose

Sample wedding invite for Siddhant & Naina (made-up), Lonavala, in the lanterns Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Siddhant & Naina" above the S|N seal, then play the names scene first, followed by the blessing, the line "An evening of lanterns" and the stars art.

#### Scenario: Open
- **WHEN** the guest taps the S|N seal
- **THEN** the doors cut from the lanterns artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Siddhant", "&", "Naina" and "invite you to their sangeet and wedding under the lanterns" over the lanterns artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2016 "College fest" (music): "Two volunteers, one broken mic."; 2021 "Road trip" (heart): "A monsoon drive to the hills."; 2026 "Forever" (ring): "He asked under a sky full of lanterns.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Saturday 20 March 2027 with "Two days of celebration, 19 to 20 March" and a countdown to 18:00 IST. Functions SHALL be: Sangeet ("Dance like family", equalizer art; Friday, 19 March · 7 PM, Hilltop Lawns); Wedding ("Vows by the lake", mandap art; Saturday, 20 March · 6 PM, Lake Pavilion); After party ("Lanterns and late songs", equalizer art; Saturday, 20 March · 10 PM, The Courtyard).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads March 2027, 20, Saturday

### Requirement: Venue and reply
The venue scene SHALL show "Lonavala" with "Hilltop Lawns, Lake Pavilion and The Courtyard. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Siddhant and Naina's wedding in Lonavala." for yes or "Namaste! {guest} sends love and blessings to Siddhant and Naina." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Siddhant and Naina."
