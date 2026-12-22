# invites/pichwai-lotus Specification

## Purpose

Sample wedding invite for Vivaan & Tanya (made-up), Udaipur, in the pichwai Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Vivaan & Tanya" above the V|T seal, then play the names scene first, followed by the blessing, the line "A wedding by the lake" and the lotus art.

#### Scenario: Open
- **WHEN** the guest taps the V|T seal
- **THEN** the doors cut from the pichwai artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Vivaan", "&", "Tanya" and "invite you to their wedding by the lake" over the pichwai artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2018 "Art class" (flower): "Painting lotuses, badly, side by side."; 2021 "Boat ride" (heart): "Lake Pichola at sunset."; 2026 "Forever" (ring): "She said yes on the ghat.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Sunday 12 December 2027 with "Three days of celebration, 11 to 13 December" and a countdown to 18:00 IST. Functions SHALL be: Haldi ("Turmeric and laughter", marigold art; Saturday, 11 December · 10 AM, Lakeside Haveli); Wedding ("On the island", mandap art; Sunday, 12 December · 6 PM, Jagmandir Island); Reception ("A palace evening", chandelier art; Monday, 13 December · 8 PM, City Palace Lawns).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads December 2027, 12, Sunday

### Requirement: Venue and reply
The venue scene SHALL show "Udaipur" with "Lakeside Haveli, Jagmandir Island and City Palace Lawns. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Vivaan and Tanya's wedding in Udaipur." for yes or "Namaste! {guest} sends love and blessings to Vivaan and Tanya." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Vivaan and Tanya."
