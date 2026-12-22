# invites/jaisalmer-dunes Specification

## Purpose

Sample wedding invite for Aditya & Meher (made-up), Jaisalmer, in the dunes Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Aditya & Meher" above the A|M seal, then play the names scene first, followed by the blessing and the line "A wedding in the desert".

#### Scenario: Open
- **WHEN** the guest taps the A|M seal
- **THEN** the doors cut from the dunes artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Aditya", "&", "Meher" and "invite you to their wedding in Jaisalmer" over the dunes artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2016 "College trip" (camera): "A camel ride neither wanted."; 2021 "Stargazing" (star): "A night in the dunes."; 2026 "Yes" (ring): "He asked at sunset on the dunes.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Saturday 6 February 2027 with "Three days of celebration, 4 to 6 February" and a countdown to 18:00 IST. Functions SHALL be: Mehendi (Thursday, 4 February · 4 PM, Desert Camp); Wedding (Saturday, 6 February · 6 PM, Fort View Lawns); Folk night (Saturday, 6 February · 9 PM, The Dunes).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads February 2027, 6, Saturday

### Requirement: Venue and reply
The venue scene SHALL show "Jaisalmer" with "Desert Camp, Fort View Lawns and The Dunes. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Aditya and Meher's wedding in Jaisalmer." for yes or "Namaste! {guest} sends love and blessings to Aditya and Meher." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Aditya and Meher."
