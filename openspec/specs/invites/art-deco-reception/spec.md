# invites/art-deco-reception Specification

## Purpose

Sample reception invite for Kabir and Rhea (made-up), Mumbai, in the deco Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Kabir and Rhea" above the K|R seal, then play the names scene first, followed by the blessing, the line "Black tie, gold light" and the stars art.

#### Scenario: Open
- **WHEN** the guest taps the K|R seal
- **THEN** the doors cut from the deco artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "An evening in honour of", "Kabir", "and", "Rhea" and "request the pleasure of your company at their wedding reception" over the deco artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2018 "Jazz night" (music): "A crowded club in Colaba and one free seat."; 2022 "Sea face" (moon): "Late walks on Marine Drive after long workdays."; 2026 "The question" (ring): "A rooftop, the city lights and a ring.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Saturday 6 March 2027 with "One day of celebration, 6 March" and a countdown to 19:00 IST. Functions SHALL be: Cocktails ("Raise a glass", toast art; Saturday, 6 March · 7 PM, The Grand Terrace, Nariman Point); Dinner and dancing ("Dinner and dancing", equalizer art; Saturday, 6 March · 9 PM, The Ballroom, Nariman Point).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads March 2027, 6, Saturday

### Requirement: Venue and reply
The venue scene SHALL show "Mumbai" with "The Grand Terrace and The Ballroom, Nariman Point. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Kabir and Rhea's reception in Mumbai." for yes or "Namaste! {guest} sends love and blessings to Kabir and Rhea." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Kabir and Rhea."
