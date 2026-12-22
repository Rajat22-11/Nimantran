# invites/jhoola-garden Specification

## Purpose

Sample wedding invite for Dev & Anika (made-up), Bengaluru, in the jhoola Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Dev & Anika" above the D|A seal, then play the names scene first, followed by the blessing and the line "A garden engagement".

#### Scenario: Open
- **WHEN** the guest taps the D|A seal
- **THEN** the doors cut from the jhoola artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Dev", "&", "Anika" and "invite you to celebrate their engagement in the garden" over the jhoola artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2019 "Book club" (book): "They argued about the same novel."; 2023 "Gardening" (flower): "Two pots on a balcony became twenty."; 2026 "Yes" (ring): "She asked on the garden swing.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Sunday 7 March 2027 with "Two days of celebration, 6 to 7 March" and a countdown to 17:00 IST. Functions SHALL be: Mehendi (Saturday, 6 March · 4 PM, The Garden Room); Engagement (Sunday, 7 March · 5 PM, Rose Lawn); Dinner (Sunday, 7 March · 8 PM, Glasshouse).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads March 2027, 7, Sunday

### Requirement: Venue and reply
The venue scene SHALL show "Bengaluru" with "The Garden Room, Rose Lawn and Glasshouse. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Dev and Anika's wedding in Bengaluru." for yes or "Namaste! {guest} sends love and blessings to Dev and Anika." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Dev and Anika."
