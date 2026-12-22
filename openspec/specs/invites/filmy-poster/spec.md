# invites/filmy-poster Specification

## Purpose

Sample wedding invite for Rahul & Anjali (made-up), Mumbai, in the poster Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Rahul & Anjali" above the R|A seal, then play the names scene first, followed by the blessing, the line "A filmy wedding" and the diyas art.

#### Scenario: Open
- **WHEN** the guest taps the R|A seal
- **THEN** the doors cut from the poster artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Rahul", "&", "Anjali" and "invite you to the premiere of their wedding" over the poster artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2015 "First scene" (train): "Bumped into each other at a train station."; 2020 "Interval" (chat): "Long distance, many calls."; 2027 "Climax" (ring): "Asked in front of the whole family.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Friday 14 January 2028 with "Three days of celebration, 12 to 14 January" and a countdown to 19:00 IST. Functions SHALL be: Sangeet ("Lights, music, dhol", equalizer art; Wednesday, 12 January · 8 PM, Starlight Studio, Andheri); Wedding ("The big day", mandap art; Friday, 14 January · 7 PM, Grand Palace Hall, Juhu).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads January 2028, 14, Friday

### Requirement: Venue and reply
The venue scene SHALL show "Mumbai" with "Starlight Studio, Andheri and Grand Palace Hall, Juhu. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Rahul and Anjali's wedding in Mumbai." for yes or "Namaste! {guest} sends love and blessings to Rahul and Anjali." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Rahul and Anjali."
