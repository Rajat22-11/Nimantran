# invites/coorg-hills Specification

## Purpose

Sample wedding invite for Kushal & Tanvi (made-up), Coorg, in the coorg Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Kushal & Tanvi" above the K|T seal, then play the names scene first, followed by the blessing, the line "A wedding in the hills" and the lotus art.

#### Scenario: Open
- **WHEN** the guest taps the K|T seal
- **THEN** the doors cut from the coorg artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Kushal", "&", "Tanvi" and "invite you to their wedding in Coorg" over the coorg artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2019 "Trek" (mountain): "Lost on the same trail."; 2022 "Coffee" (coffee): "Their first estate tour."; 2026 "Coffee estate" (ring): "He asked in the mist.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Saturday 23 January 2027 with "Two days of celebration, 22 to 23 January" and a countdown to 11:00 IST. Functions SHALL be: Sangeet ("Dance like family", equalizer art; Friday, 22 January · 7 PM, Estate Bungalow); Wedding ("Vows on the hilltop", mandap art; Saturday, 23 January · 11 AM, Hilltop Lawn); Bonfire ("Around the fire", bonfire art; Saturday, 23 January · 8 PM, The Coffee Barn).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads January 2027, 23, Saturday

### Requirement: Venue and reply
The venue scene SHALL show "Coorg" with "Estate Bungalow, Hilltop Lawn and The Coffee Barn. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Kushal and Tanvi's wedding in Coorg." for yes or "Namaste! {guest} sends love and blessings to Kushal and Tanvi." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Kushal and Tanvi."
