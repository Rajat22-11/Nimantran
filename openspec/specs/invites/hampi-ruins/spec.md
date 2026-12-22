# invites/hampi-ruins Specification

## Purpose

Sample wedding invite for Rohan & Ishita (made-up), Hampi, in the hampi Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Rohan & Ishita" above the R|I seal, then play the names scene first, followed by the blessing and the line "A wedding among the ruins".

#### Scenario: Open
- **WHEN** the guest taps the R|I seal
- **THEN** the doors cut from the hampi artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Rohan", "&", "Ishita" and "invite you to their wedding in Hampi" over the hampi artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2018 "Backpacking" (camera): "They met on a coracle ride."; 2022 "Sunsets" (sun): "Matanga Hill, every evening."; 2026 "Yes" (ring): "She asked among the boulders.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Friday 5 March 2027 with "Two days of celebration, 4 to 5 March" and a countdown to 17:00 IST. Functions SHALL be: Haldi (Thursday, 4 March · 10 AM, Riverside Camp); Wedding (Friday, 5 March · 5 PM, Stone Pavilion); Dinner (Friday, 5 March · 8 PM, The Boulder Lawn).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads March 2027, 5, Friday

### Requirement: Venue and reply
The venue scene SHALL show "Hampi" with "Riverside Camp, Stone Pavilion and The Boulder Lawn. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Rohan and Ishita's wedding in Hampi." for yes or "Namaste! {guest} sends love and blessings to Rohan and Ishita." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Rohan and Ishita."
