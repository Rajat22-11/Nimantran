# invites/ajrakh-kutch Specification

## Purpose

Sample wedding invite for Sahil & Inaya (made-up), Ahmedabad, in the ajrakh Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Sahil & Inaya" above the S|I seal, then play the names scene first, followed by the blessing, the line "An Ajrakh wedding" and the toran art.

#### Scenario: Open
- **WHEN** the guest taps the S|I seal
- **THEN** the doors cut from the ajrakh artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Sahil", "&", "Inaya" and "invite you to their wedding in Ahmedabad" over the ajrakh artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2017 "Textile class" (book): "Both failed block printing, together."; 2021 "Old city walks" (chai): "Pols, chai and long evenings."; 2026 "Stepwell promise" (ring): "He asked at the stepwell.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Saturday 13 February 2027 with "Four days of celebration, 11 to 14 February" and a countdown to 19:00 IST. Functions SHALL be: Mehendi ("Henna and songs", henna art; Thursday, 11 February · 4 PM, The Pol House); Wedding ("Seven steps together", mandap art; Saturday, 13 February · 7 PM, Riverfront Lawns); Reception ("An evening in your honour", chandelier art; Sunday, 14 February · 8 PM, The Courtyard).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads February 2027, 13, Saturday

### Requirement: Venue and reply
The venue scene SHALL show "Ahmedabad" with "The Pol House, Riverfront Lawns and The Courtyard. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Sahil and Inaya's wedding in Ahmedabad." for yes or "Namaste! {guest} sends love and blessings to Sahil and Inaya." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Sahil and Inaya."
