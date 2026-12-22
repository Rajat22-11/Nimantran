# invites/warli-village Specification

## Purpose

Sample wedding invite for Siddharth & Gauri (made-up), Nashik, in the warli Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Siddharth & Gauri" above the S|G seal, then play the names scene first, followed by the blessing with "सिद्धार्थ आणि गौरी", the line "Come dance with us" and the toran art.

#### Scenario: Open
- **WHEN** the guest taps the S|G seal
- **THEN** the doors cut from the warli artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Our families invite you", "Siddharth", "&", "Gauri" and "to the wedding of Siddharth and Gauri" over the warli artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2016 "Vineyard" (umbrella): "A college trip to a Nashik vineyard. One shared umbrella."; 2021 "The climb" (mountain): "Every monsoon they climb Harihar fort together."; 2026 "The summit" (ring): "At the top, with a tiffin of puran poli.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Sunday 9 May 2027 with "Two days of celebration, 8 to 9 May" and a countdown to 12:35 IST. Functions SHALL be: Halad ("Turmeric and laughter", marigold art; Saturday, 8 May · 11 AM, Joshi Wada, Gangapur Road); Lagna ("As the antarpat falls", mandap art; Sunday, 9 May · 12:35 PM, Shubham Lawns, Nashik); Reception ("Dinner with the families", toast art; Sunday, 9 May · 7:30 PM, Shubham Lawns, Nashik).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads May 2027, 9, Sunday

### Requirement: Venue and reply
The venue scene SHALL show "Nashik" with "Joshi Wada on Gangapur Road and Shubham Lawns. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Siddharth and Gauri's wedding in Nashik." for yes or "Namaste! {guest} sends love and blessings to Siddharth and Gauri." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Siddharth and Gauri."
