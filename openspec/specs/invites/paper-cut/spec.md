# invites/paper-cut Specification

## Purpose

Sample engagement invite for Aarav & Nisha (made-up), Pune, in the papercut Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Aarav & Nisha" above the A|N seal, then play the names scene first, followed by the blessing, the line "Layers of love" and the lotus art.

#### Scenario: Open
- **WHEN** the guest taps the A|N seal
- **THEN** the doors cut from the papercut artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Aarav", "&", "Nisha" and "invite you to celebrate their engagement" over the papercut artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2019 "Office" (laptop): "Desks two rows apart."; 2023 "Weekends" (heart): "Paper crafts and pizza."; 2026 "Folded with love" (ring): "He asked with a paper ring.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Saturday 27 February 2027 with "Two days of celebration, 26 to 27 February" and a countdown to 18:00 IST. Functions SHALL be: Roka ("The families say yes", rings art; Friday, 26 February · 5 PM, Family Home); Engagement ("Two rings, one promise", rings art; Saturday, 27 February · 6 PM, The Garden Hall); Dinner ("Dinner and stories", toast art; Saturday, 27 February · 9 PM, Rooftop).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads February 2027, 27, Saturday

### Requirement: Venue and reply
The venue scene SHALL show "Pune" with "Family Home, The Garden Hall and Rooftop. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Aarav and Nisha's engagement in Pune." for yes or "Namaste! {guest} sends love and blessings to Aarav and Nisha." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Aarav and Nisha."
