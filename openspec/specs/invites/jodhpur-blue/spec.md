# invites/jodhpur-blue Specification

## Purpose

Sample wedding invite for Arjun & Meher (made-up), Jodhpur, in the bluecity Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Arjun & Meher" above the A|M seal, then play the names scene first, followed by the blessing and the line "A wedding in the blue city".

#### Scenario: Open
- **WHEN** the guest taps the A|M seal
- **THEN** the doors cut from the bluecity artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Arjun", "&", "Meher" and "invite you to their wedding in the blue city" over the bluecity artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2019 "Rooftop chai" (chai): "Sunset over blue rooftops, and a long talk."; 2022 "Same kite" (kite): "Both flying kites from the same terrace."; 2026 "Under the fort" (ring): "A ring and a very nervous yes.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Saturday 4 December 2027 with "Four days of celebration, 2 to 5 December" and a countdown to 19:00 IST. Functions SHALL be: Mehendi (Thursday, 2 December · 5 PM, Raas Haveli, Jodhpur); Wedding (Saturday, 4 December · 7 PM, Mehrangarh Lawns); Reception (Sunday, 5 December · 8 PM, Umaid Gardens).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads December 2027, 4, Saturday

### Requirement: Venue and reply
The venue scene SHALL show "Jodhpur" with "Raas Haveli, Jodhpur, Mehrangarh Lawns and Umaid Gardens. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Arjun and Meher's wedding in Jodhpur." for yes or "Namaste! {guest} sends love and blessings to Arjun and Meher." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Arjun and Meher."
