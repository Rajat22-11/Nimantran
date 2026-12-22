# invites/pichwai-lotus Specification

## Purpose

Sample wedding invite for Vivaan & Ira (made-up), Udaipur, in the pichwai Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Vivaan & Ira" above the V|I seal, then play the names scene first, followed by the blessing and the line "A wedding by the lake".

#### Scenario: Open
- **WHEN** the guest taps the V|I seal
- **THEN** the doors cut from the pichwai artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Vivaan", "&", "Ira" and "invite you to their wedding by the lake" over the pichwai artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2018 "Art class" (flower): "Painting lotuses, badly, side by side."; 2021 "Boat ride" (heart): "Lake Pichola at sunset."; 2026 "Forever" (ring): "She said yes on the ghat.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Sunday 12 December 2027 with "Three days of celebration, 11 to 13 December" and a countdown to 18:00 IST. Functions SHALL be: Haldi (Saturday, 11 December · 10 AM, Lakeside Haveli); Wedding (Sunday, 12 December · 6 PM, Jagmandir Island); Reception (Monday, 13 December · 8 PM, City Palace Lawns).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads December 2027, 12, Sunday

### Requirement: Venue and reply
The venue scene SHALL show "Udaipur" with "Lakeside Haveli, Jagmandir Island and City Palace Lawns. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Vivaan and Ira's wedding in Udaipur." for yes or "Namaste! {guest} sends love and blessings to Vivaan and Ira." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Vivaan and Ira."
