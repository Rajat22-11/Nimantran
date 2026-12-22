# invites/pattachitra-wedding Specification

## Purpose

Sample wedding invite for Soumya & Rituparna (made-up), Puri, in the patta Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Soumya & Rituparna" above the S|R seal, then play the names scene first, followed by the blessing, the line "An Odia wedding" and the lotus art.

#### Scenario: Open
- **WHEN** the guest taps the S|R seal
- **THEN** the doors cut from the patta artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "With the blessings of our families", "Soumya", "&", "Rituparna" and "invite you to their wedding in Puri" over the patta artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2017 "Art fair" (flower): "A painted scroll, two buyers."; 2021 "Beach" (sun): "Sunrise walks on Puri beach."; 2026 "Raghurajpur" (ring): "He asked at the art village.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Monday 1 March 2027 with "Four days of celebration, 27 February to 2 March" and a countdown to 19:00 IST. Functions SHALL be: Haldi ("Turmeric and laughter", marigold art; Saturday, 27 February · 10 AM, Family Home); Wedding ("Hands tied with love", mandap art; Monday, 1 March · 7 PM, Seaside Lawns); Reception ("An evening in your honour", chandelier art; Tuesday, 2 March · 8 PM, The Palm Court).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads March 2027, 1, Monday

### Requirement: Venue and reply
The venue scene SHALL show "Puri" with "Family Home, Seaside Lawns and The Palm Court. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Soumya and Rituparna's wedding in Puri." for yes or "Namaste! {guest} sends love and blessings to Soumya and Rituparna." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Soumya and Rituparna."
