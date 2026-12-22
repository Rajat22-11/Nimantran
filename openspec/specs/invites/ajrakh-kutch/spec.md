# invites/ajrakh-kutch Specification

## Purpose

Sample wedding invite for Arjun & Zoya (made-up), Ahmedabad, in the ajrakh Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Arjun & Zoya" above the A|Z seal, then play the names scene first, followed by the blessing and the line "An Ajrakh wedding".

#### Scenario: Open
- **WHEN** the guest taps the A|Z seal
- **THEN** the doors cut from the ajrakh artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Arjun", "&", "Zoya" and "invite you to their wedding in Ahmedabad" over the ajrakh artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2017 "Textile class" (book): "Both failed block printing, together."; 2021 "Old city walks" (chai): "Pols, chai and long evenings."; 2026 "Yes" (ring): "He asked at the stepwell.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Saturday 13 February 2027 with "Four days of celebration, 11 to 14 February" and a countdown to 19:00 IST. Functions SHALL be: Mehendi (Thursday, 11 February · 4 PM, The Pol House); Wedding (Saturday, 13 February · 7 PM, Riverfront Lawns); Reception (Sunday, 14 February · 8 PM, The Courtyard).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads February 2027, 13, Saturday

### Requirement: Venue and reply
The venue scene SHALL show "Ahmedabad" with "The Pol House, Riverfront Lawns and The Courtyard. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Arjun and Zoya's wedding in Ahmedabad." for yes or "Namaste! {guest} sends love and blessings to Arjun and Zoya." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Arjun and Zoya."
