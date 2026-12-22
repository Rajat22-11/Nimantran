# invites/vintage-postcard Specification

## Purpose

Sample wedding invite for Kabir & Sara (made-up), Mumbai, in the postcard Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Kabir & Sara" above the K|S seal, then play the names scene first, followed by the blessing and the line "Greetings from us".

#### Scenario: Open
- **WHEN** the guest taps the K|S seal
- **THEN** the doors cut from the postcard artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Kabir", "&", "Sara" and "invite you to their wedding in Mumbai" over the postcard artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2015 "Pen pals" (book): "Letters before texts."; 2020 "Local train" (train): "Same coach, every morning."; 2026 "Yes" (ring): "She said yes in a letter.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Sunday 14 March 2027 with "Three days of celebration, 12 to 14 March" and a countdown to 18:00 IST. Functions SHALL be: Mehendi (Friday, 12 March · 5 PM, Bandra House); Wedding (Sunday, 14 March · 6 PM, Sea View Terrace); After party (Sunday, 14 March · 10 PM, The Old Post Office).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads March 2027, 14, Sunday

### Requirement: Venue and reply
The venue scene SHALL show "Mumbai" with "Bandra House, Sea View Terrace and The Old Post Office. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Kabir and Sara's wedding in Mumbai." for yes or "Namaste! {guest} sends love and blessings to Kabir and Sara." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Kabir and Sara."
