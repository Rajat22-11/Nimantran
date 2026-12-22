# invites/madhubani-folk Specification

## Purpose

Sample wedding invite for Aditya & Ira (made-up), Patna, in the madhubani Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Aditya & Ira" above the A|I seal, then play the names scene first, followed by the blessing with "॥ शुभ विवाह ॥", the line "A wedding, painted by hand" and the lotus art.

#### Scenario: Open
- **WHEN** the guest taps the A|I seal
- **THEN** the doors cut from the madhubani artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "With the blessings of our elders", "Aditya", "&", "Ira" and "invite you to the wedding of their children" over the madhubani artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2018 "Art class" (book): "He spilled red paint on her sketchbook. She made a fish of it."; 2021 "Letters" (chat): "Two cities, one long thread of handwritten letters."; 2026 "Home" (home): "The families met over litti chokha and said yes.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Sunday 24 January 2027 with "Three days of celebration, 22 to 24 January" and a countdown to 20:00 IST. Functions SHALL be: Tilak ("Blessings first", thali art; Friday, 22 January · 4 PM, Sinha Niwas, Boring Road); Matkor & Haldi ("Songs, turmeric and laughter", marigold art; Saturday, 23 January · 10 AM, Family courtyard); Vivah ("Seven steps together", mandap art; Sunday, 24 January · 8 PM, Gyan Bhawan, Patna).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads January 2027, 24, Sunday

### Requirement: Venue and reply
The venue scene SHALL show "Patna" with "Sinha Niwas on Boring Road and Gyan Bhawan. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Aditya and Ira's wedding in Patna." for yes or "Namaste! {guest} sends love and blessings to Aditya and Ira." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Aditya and Ira."
