# invites/kerala-kasavu Specification

## Purpose

Sample wedding invite for Arjun & Nila (made-up), Kochi, in the kasavu Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Arjun & Nila" above the A|N seal, then play the names scene first, followed by the blessing with "വിവാഹ ക്ഷണം", the line "A quiet, golden wedding" and the lamp art.

#### Scenario: Open
- **WHEN** the guest taps the A|N seal
- **THEN** the doors cut from the kasavu artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Arjun", "&", "Nila" and "invite you to bless their wedding by the backwaters" over the kasavu artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2017 "Same bench" (book): "Two engineering students, one bench, many shared notes."; 2020 "Monsoon walks" (umbrella): "Every rain meant a walk to the old Fort Kochi cafe."; 2026 "Forever" (ring): "A boat ride, a ring, and a very loud yes.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Thursday 4 February 2027 with "Three days of celebration, 2 to 4 February" and a countdown to 10:30 IST. Functions SHALL be: Mehendi ("Henna and songs", henna art; Tuesday, 2 February · 5 PM, Varkey House, Kakkanad); Muhurtham ("The sacred moment", lamp art; Thursday, 4 February · 10:30 AM, Sree Krishna Temple Hall); Reception ("Dinner by the backwaters", toast art; Thursday, 4 February · 7 PM, Backwater Lawns, Kochi).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads February 2027, 4, Thursday

### Requirement: Venue and reply
The venue scene SHALL show "Kochi" with "Varkey House in Kakkanad, Sree Krishna Temple Hall and Backwater Lawns. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Arjun and Nila's wedding in Kochi." for yes or "Namaste! {guest} sends love and blessings to Arjun and Nila." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Arjun and Nila."
