# invites/kalamkari-tree Specification

## Purpose

Sample wedding invite for Sai & Harini (made-up), Hyderabad, in the kalamkari Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Sai & Harini" above the S|H seal, then play the names scene first, followed by the blessing, the line "A Telugu wedding" and the lotus art.

#### Scenario: Open
- **WHEN** the guest taps the S|H seal
- **THEN** the doors cut from the kalamkari artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "With the blessings of our families", "Sai", "&", "Harini" and "invite you to their wedding in Hyderabad" over the kalamkari artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2018 "Library" (book): "Same shelf, same book."; 2022 "Biryani" (heart): "A long debate, a longer lunch."; 2026 "The old banyan" (ring): "He asked in its shade, with the family hiding nearby.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Thursday 18 February 2027 with "Four days of celebration, 16 to 19 February" and a countdown to 20:00 IST. Functions SHALL be: Pellikuthuru ("Turmeric for the bride", marigold art; Tuesday, 16 February · 10 AM, Family Home); Muhurtham ("The muhurtham", mandap art; Thursday, 18 February · 8 PM, Palace Grounds); Reception ("One more toast", chandelier art; Friday, 19 February · 7 PM, Lake View Lawns).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads February 2027, 18, Thursday

### Requirement: Venue and reply
The venue scene SHALL show "Hyderabad" with "Family Home, Palace Grounds and Lake View Lawns. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Sai and Harini's wedding in Hyderabad." for yes or "Namaste! {guest} sends love and blessings to Sai and Harini." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Sai and Harini."
