# invites/tanjore-gold Specification

## Purpose

Sample wedding invite for Arvind & Lakshmi (made-up), Thanjavur, in the tanjore Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Arvind & Lakshmi" above the A|L seal, then play the names scene first, followed by the blessing, the line "A Thanjavur wedding" and the bells art.

#### Scenario: Open
- **WHEN** the guest taps the A|L seal
- **THEN** the doors cut from the tanjore artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "With the blessings of our families", "Arvind", "&", "Lakshmi" and "invite you to their wedding in Thanjavur" over the tanjore artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2015 "Music sabha" (music): "Front row, every December."; 2020 "Temple town" (home): "A walk around the Big Temple."; 2026 "Music season" (ring): "He asked at the sabha.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Wednesday 10 February 2027 with "Three days of celebration, 8 to 10 February" and a countdown to 07:00 IST. Functions SHALL be: Nichayathartham ("The families meet", thali art; Monday, 8 February · 10 AM, Family Hall); Muhurtham ("Nadaswaram at first light", lamp art; Wednesday, 10 February · 7 AM, Palace Mandapam); Reception ("One more toast", chandelier art; Wednesday, 10 February · 7 PM, Heritage Lawns).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads February 2027, 10, Wednesday

### Requirement: Venue and reply
The venue scene SHALL show "Thanjavur" with "Family Hall, Palace Mandapam and Heritage Lawns. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Arvind and Lakshmi's wedding in Thanjavur." for yes or "Namaste! {guest} sends love and blessings to Arvind and Lakshmi." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Arvind and Lakshmi."
