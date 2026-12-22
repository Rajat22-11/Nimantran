# invites/bihu-muga Specification

## Purpose

Sample wedding invite for Pranjal & Ankita (made-up), Guwahati, in the bihu Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Pranjal & Ankita" above the P|A seal, then play the names scene first, followed by the blessing, the line "An Assamese wedding" and the kalash art.

#### Scenario: Open
- **WHEN** the guest taps the P|A seal
- **THEN** the doors cut from the bihu artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "With the blessings of our families", "Pranjal", "&", "Ankita" and "invite you to their wedding in Guwahati" over the bihu artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2016 "Bihu dance" (music): "Same troupe, same songs."; 2020 "Tea garden" (chai): "A drive to Jorhat in the rain."; 2026 "By the Brahmaputra" (ring): "He asked on the riverbank at dusk.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Sunday 21 February 2027 with "Four days of celebration, 19 to 22 February" and a countdown to 18:00 IST. Functions SHALL be: Juroon ("Blessings first", thali art; Friday, 19 February · 11 AM, Family Home); Biya ("Two families, one home", mandap art; Sunday, 21 February · 6 PM, Riverside Pavilion); Reception ("Dinner by the river", chandelier art; Monday, 22 February · 7 PM, Hotel Lawns).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads February 2027, 21, Sunday

### Requirement: Venue and reply
The venue scene SHALL show "Guwahati" with "Family Home, Riverside Pavilion and Hotel Lawns. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Pranjal and Ankita's wedding in Guwahati." for yes or "Namaste! {guest} sends love and blessings to Pranjal and Ankita." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Pranjal and Ankita."
