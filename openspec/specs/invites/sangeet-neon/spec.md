# invites/sangeet-neon Specification

## Purpose

Sample sangeet invite for Dev & Tara (made-up), Mumbai, in the neon Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Dev & Tara" above the D|T seal, then play the names scene first, followed by the blessing and the line "Turn it up".

#### Scenario: Open
- **WHEN** the guest taps the D|T seal
- **THEN** the doors cut from the neon artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "The sangeet of", "Dev", "&", "Tara" and "One night of music, dance and drama before the big day" over the neon artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2019 "Wrong song" (music): "He requested a song at a wedding. She danced to it alone."; 2022 "Duet" (guitar): "Karaoke Fridays became their thing."; 2027 "Encore" (ring): "She proposed on stage. He said yes on the mic.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Saturday 20 November 2027 with "One day of celebration, 20 November" and a countdown to 19:00 IST. Functions SHALL be: Cocktails (Saturday, 20 November · 7 PM, Skyline Deck, Worli); Sangeet (Saturday, 20 November · 8:30 PM, Grand Ballroom, Worli); After party (Saturday, 20 November · 11:30 PM, Till the DJ stops).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads November 2027, 20, Saturday

### Requirement: Venue and reply
The venue scene SHALL show "Mumbai" with "Skyline Deck, Worli, Grand Ballroom, Worli and Till the DJ stops. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Dev and Tara's sangeet in Mumbai." for yes or "Namaste! {guest} sends love and blessings to Dev and Tara." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Dev and Tara."
