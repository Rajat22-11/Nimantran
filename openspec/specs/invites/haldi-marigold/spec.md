# invites/haldi-marigold Specification

## Purpose

Sample haldi invite for Yash & Shruti (made-up), Indore, in the haldi Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Yash & Shruti" above the Y|S seal, then play the names scene first, followed by the blessing, the line "It's haldi time!" and the diyas art.

#### Scenario: Open
- **WHEN** the guest taps the Y|S seal
- **THEN** the doors cut from the haldi artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Get ready to turn yellow", "Yash", "&", "Shruti" and "Join us for haldi, music and a lot of mess" over the haldi artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2020 "Poha first" (chai): "They met in the queue at Sarafa and fought over the last poha."; 2023 "Road trips" (scooter): "Mandu, Omkareshwar, Maheshwar. Always on a scooter."; 2026 "The big yes" (ring): "He hid the ring in a jalebi box.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Friday 5 March 2027 with "One day of celebration, 5 March" and a countdown to 10:00 IST. Functions SHALL be: Haldi ("Get ready to turn yellow", marigold art; Friday, 5 March · 10 AM, Agrawal Bagh, Vijay Nagar); Holi-style lunch ("Colours and a long lunch", thali art; Friday, 5 March · 1 PM, Agrawal Bagh, Vijay Nagar); Dhol night ("Dance like family", equalizer art; Friday, 5 March · 8 PM, Rooftop, Hotel Sayaji).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads March 2027, 5, Friday

### Requirement: Venue and reply
The venue scene SHALL show "Indore" with "Agrawal Bagh in Vijay Nagar, then the rooftop of Hotel Sayaji. Please wear white to the haldi. Directions come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Yash and Shruti's haldi in Indore." for yes or "Namaste! {guest} sends love and blessings to Yash and Shruti." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Yash and Shruti."
