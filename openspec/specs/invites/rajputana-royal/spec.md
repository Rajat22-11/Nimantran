# invites/rajputana-royal Specification

## Purpose

Sample wedding invite for Vikram & Anaya (made-up), Udaipur, in the royal Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Vikram & Anaya" above the V|A seal, then play the names scene first, followed by the blessing with "॥ श्री गणेशाय नमः ॥", the line "You are invited" and the kalash art.

#### Scenario: Open
- **WHEN** the guest taps the V|A seal
- **THEN** the doors cut from the royal artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Vikram", "&", "Anaya" and "request the honour of your presence as they begin their forever" over the royal artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2019 "A wrong train" (train): "Both missed the Jaipur stop and shared the long ride back."; 2022 "Chai at dawn" (chai): "Weekend treks always ended at the same tea stall."; 2026 "The yes" (ring): "He asked by the lake. She said yes before he finished.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Saturday 13 February 2027 with "Three days of celebration, 11 to 13 February" and a countdown to 18:00 IST. Functions SHALL be: Haldi ("The first colour", marigold art; Thursday, 11 February · 11 AM, Courtyard, Jagmandir Haveli); Sangeet ("Dance like family", equalizer art; Friday, 12 February · 7 PM, Lakeside Lawns); Wedding ("Seven rounds of the fire", mandap art; Saturday, 13 February · 6 PM, Darbar Hall, Udaipur).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads February 2027, 13, Saturday

### Requirement: Venue and reply
The venue scene SHALL show "Udaipur" with "The courtyard of Jagmandir Haveli, the lakeside lawns and Darbar Hall. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Vikram and Anaya's wedding in Udaipur." for yes or "Namaste! {guest} sends love and blessings to Vikram and Anaya." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Vikram and Anaya."
