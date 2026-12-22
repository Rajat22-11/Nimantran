# invites/gujarati-bandhani Specification

## Purpose

Sample wedding invite for Parth & Krupa (made-up), Vadodara, in the bandhani Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Parth & Krupa" above the P|K seal, then play the names scene first, followed by the blessing with "શુભ લગ્ન", the line "A garba and bandhani wedding" and the kalash art.

#### Scenario: Open
- **WHEN** the guest taps the P|K seal
- **THEN** the doors cut from the bandhani artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Parth", "&", "Krupa" and "invite you to dance, eat and bless them at their wedding" over the bandhani artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2017 "Garba night" (dance): "Same circle, wrong steps, both laughing."; 2021 "Chai at nine" (chai): "A tea stall near the old palace became their spot."; 2026 "Gol Dhana" (ring): "Sweet coriander and a ring. It was official.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Friday 19 February 2027 with "Three days of celebration, 17 to 19 February" and a countdown to 19:00 IST. Functions SHALL be: Mandvo ("The families meet", thali art; Wednesday, 17 February · 10 AM, Shah Niwas, Alkapuri); Garba Raas ("Dandiya in hand", dandiya art; Thursday, 18 February · 8 PM, Navlakhi Grounds Lawn); Hast Melap ("Vows on the hilltop", mandap art; Friday, 19 February · 7 PM, Laxmi Gardens, Vadodara).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads February 2027, 19, Friday

### Requirement: Venue and reply
The venue scene SHALL show "Vadodara" with "Shah Niwas in Alkapuri, Navlakhi Grounds and Laxmi Gardens. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Parth and Krupa's wedding in Vadodara." for yes or "Namaste! {guest} sends love and blessings to Parth and Krupa." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Parth and Krupa."
