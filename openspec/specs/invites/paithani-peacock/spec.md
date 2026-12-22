# invites/paithani-peacock Specification

## Purpose

Sample wedding invite for Siddharth & Gauri (made-up), Pune, in the paithani Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Siddharth & Gauri" above the S|G seal, then play the names scene first, followed by the blessing and the line "A Maharashtrian wedding".

#### Scenario: Open
- **WHEN** the guest taps the S|G seal
- **THEN** the doors cut from the paithani artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Siddharth", "&", "Gauri" and "invite you to their wedding" over the paithani artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2019 "Ganpati pandal" (music): "Same mandal, same aarti."; 2023 "Sinhagad trek" (mountain): "She reached the top first."; 2027 "Yes" (ring): "At the Shaniwar Wada steps.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Sunday 9 January 2028 with "Three days of celebration, 7 to 9 January" and a countdown to 12:30 IST. Functions SHALL be: Sakharpuda (Friday, 7 January · 6 PM, Shubh Mangal Karyalay); Halad (Saturday, 8 January · 10 AM, Family home, Kothrud); Lagna (Sunday, 9 January · 12:30 PM, Shubh Mangal Karyalay, Pune).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads January 2028, 9, Sunday

### Requirement: Venue and reply
The venue scene SHALL show "Pune" with "Shubh Mangal Karyalay, Family home, Kothrud and Shubh Mangal Karyalay, Pune. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Siddharth and Gauri's wedding in Pune." for yes or "Namaste! {guest} sends love and blessings to Siddharth and Gauri." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Siddharth and Gauri."
