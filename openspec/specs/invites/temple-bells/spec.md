# invites/temple-bells Specification

## Purpose

Sample wedding invite for Karthik & Ananya (made-up), Mysuru, in the bells Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Karthik & Ananya" above the K|A seal, then play the names scene first, followed by the blessing and the line "A temple wedding".

#### Scenario: Open
- **WHEN** the guest taps the K|A seal
- **THEN** the doors cut from the bells artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Karthik", "&", "Ananya" and "invite you to their wedding at the temple" over the bells artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2017 "College fest" (dance): "Same dance team, wrong steps."; 2021 "Filter coffee" (coffee): "Every Sunday, same café."; 2027 "The yes" (ring): "Under the banyan tree.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Thursday 3 February 2028 with "Three days of celebration, 1 to 3 February" and a countdown to 09:00 IST. Functions SHALL be: Nischayathartham (Tuesday, 1 February · 6 PM, Family home, Mysuru); Muhurtham (Thursday, 3 February · 9 AM, Sri Chamundi Kalyana Mantapa); Reception (Thursday, 3 February · 7 PM, Lalitha Gardens).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads February 2028, 3, Thursday

### Requirement: Venue and reply
The venue scene SHALL show "Mysuru" with "Family home, Mysuru, Sri Chamundi Kalyana Mantapa and Lalitha Gardens. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Karthik and Ananya's wedding in Mysuru." for yes or "Namaste! {guest} sends love and blessings to Karthik and Ananya." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Karthik and Ananya."
