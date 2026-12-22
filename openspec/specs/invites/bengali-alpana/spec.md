# invites/bengali-alpana Specification

## Purpose

Sample wedding invite for Arnab & Ishita (made-up), Kolkata, in the alpana Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Arnab & Ishita" above the A|I seal, then play the names scene first, followed by the blessing with "শুভ বিবাহ", the line "A red and white wedding" and the lotus art.

#### Scenario: Open
- **WHEN** the guest taps the A|I seal
- **THEN** the doors cut from the alpana artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "With the blessings of our families", "Arnab", "&", "Ishita" and "invite you to their wedding by the Hooghly" over the alpana artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2016 "College Street" (book): "Both reached for the last copy of the same old book."; 2019 "Puja nights" (star): "Four nights of pandal hopping, one long walk home."; 2026 "The Hooghly" (ring): "A boat on the river, a question, a happy yes.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Sunday 7 February 2027 with "Three days of celebration, 5 to 7 February" and a countdown to 20:00 IST. Functions SHALL be: Aiburobhaat ("A last lunch at home", thali art; Friday, 5 February · 1 PM, Bose Bari, Ballygunge); Gaye Holud ("Turmeric and laughter", marigold art; Sunday, 7 February · 9 AM, Bose Bari, Ballygunge); Biye ("Seven steps together", mandap art; Sunday, 7 February · 8 PM, Riverside Hall, Kolkata).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads February 2027, 7, Sunday

### Requirement: Venue and reply
The venue scene SHALL show "Kolkata" with "Bose Bari, Ballygunge and Riverside Hall. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Arnab and Ishita's wedding in Kolkata." for yes or "Namaste! {guest} sends love and blessings to Arnab and Ishita." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Arnab and Ishita."
