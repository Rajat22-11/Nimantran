# invites/kanjeevaram-temple Specification

## Purpose

Sample wedding invite for Karthik & Meenakshi (made-up), Madurai, in the kanjeevaram Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Karthik & Meenakshi" above the K|M seal, then play the names scene first, followed by the blessing with "திருமண அழைப்பிதழ்", the line "A temple town wedding" and the lotus art.

#### Scenario: Open
- **WHEN** the guest taps the K|M seal
- **THEN** the doors cut from the kanjeevaram artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "With the blessings of our elders", "Karthik", "&", "Meenakshi" and "invite you to their wedding in the temple city" over the kanjeevaram artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2014 "Music class" (music): "Same Carnatic teacher, opposite sides of the room."; 2019 "Silk market" (flower): "She chose the saree. He carried the bags."; 2026 "Nichayathartham" (home): "The families met, and the date was fixed.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Wednesday 24 February 2027 with "Two days of celebration, 23 to 24 February" and a countdown to 07:30 IST. Functions SHALL be: Nichayathartham ("The families meet", thali art; Tuesday, 23 February · 6 PM, Sundaram Mahal, Anna Nagar); Muhurtham ("Garlands at the auspicious hour", garland art; Wednesday, 24 February · 7:30 AM, Sri Meenakshi Kalyana Mandapam); Reception ("An evening in your honour", chandelier art; Wednesday, 24 February · 7 PM, Lakeview Hall, Madurai).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads February 2027, 24, Wednesday

### Requirement: Venue and reply
The venue scene SHALL show "Madurai" with "Sundaram Mahal in Anna Nagar, Sri Meenakshi Kalyana Mandapam and Lakeview Hall. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Karthik and Meenakshi's wedding in Madurai." for yes or "Namaste! {guest} sends love and blessings to Karthik and Meenakshi." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Karthik and Meenakshi."
