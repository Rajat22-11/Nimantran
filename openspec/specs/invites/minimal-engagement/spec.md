# invites/minimal-engagement Specification

## Purpose

Sample engagement invite for Nikhil & Prarthana (made-up), Bengaluru, in the minimal Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Nikhil & Prarthana" above the N|P seal, then play the names scene first, followed by the blessing with "ನಿಶ್ಚಿತಾರ್ಥ", the line "Two rings, one promise" and the diyas art.

#### Scenario: Open
- **WHEN** the guest taps the N|P seal
- **THEN** the doors cut from the minimal artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "We are getting engaged", "Nikhil", "&", "Prarthana" and "invite you to their engagement, a small and happy afternoon" over the minimal artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2020 "Same office" (laptop): "Desk 14 and desk 15, two years of shared lunches."; 2023 "Weekend treks" (mountain): "Every long weekend, a new hill near the city."; 2026 "Hilltop" (ring): "On top of the hill, with filter coffee in a flask.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Sunday 10 January 2027 with "One day of celebration, 10 January" and a countdown to 11:00 IST. Functions SHALL be: Ring ceremony ("Two rings, one promise", rings art; Sunday, 10 January · 11 AM, The Courtyard, Jayanagar); Lunch ("A long lunch", thali art; Sunday, 10 January · 1 PM, The Courtyard, Jayanagar).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads January 2027, 10, Sunday

### Requirement: Venue and reply
The venue scene SHALL show "Bengaluru" with "The Courtyard, Jayanagar: the ring ceremony, then lunch in the garden. Directions come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Nikhil and Prarthana's engagement in Bengaluru." for yes or "Namaste! {guest} sends love and blessings to Nikhil and Prarthana." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Nikhil and Prarthana."
