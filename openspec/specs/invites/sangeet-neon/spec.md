# invites/sangeet-neon Specification

## Purpose

Sample sangeet invite for Dev & Mira (made-up), Mumbai, in the neon Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Dev & Mira" above the D|M seal, then play the names scene first, followed by the blessing, the line "Turn it up" and the stars art.

#### Scenario: Open
- **WHEN** the guest taps the D|M seal
- **THEN** the doors cut from the neon artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "The sangeet of", "Dev", "&", "Mira" and "One night of music, dance and drama before the big day" over the neon artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2019 "Wrong song" (music): "He requested a song at a wedding. She danced to it alone."; 2022 "Duet" (guitar): "Karaoke Fridays became their thing."; 2027 "Encore" (ring): "She proposed on stage. He said yes on the mic.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Saturday 20 November 2027 with "One day of celebration, 20 November" and a countdown to 19:00 IST. Functions SHALL be: Cocktails ("Raise a glass", toast art; Saturday, 20 November · 7 PM, Skyline Deck, Worli); Sangeet ("Dance like family", equalizer art; Saturday, 20 November · 8:30 PM, Grand Ballroom, Worli); After party ("Turn it up", equalizer art; Saturday, 20 November · 11:30 PM, Grand Ballroom, Worli).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads November 2027, 20, Saturday

### Requirement: Venue and reply
The venue scene SHALL show "Mumbai" with "The Skyline Deck, then the Grand Ballroom, Worli, until late. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Dev and Mira's sangeet in Mumbai." for yes or "Namaste! {guest} sends love and blessings to Dev and Mira." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Dev and Mira."
