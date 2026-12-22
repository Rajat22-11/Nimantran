# invites/godh-bharai-pastel Specification

## Purpose

Sample godh bharai invite for Priya & Ankit (made-up), Jaipur, in the pastel Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Priya & Ankit" above the P|A seal, then play the names scene first, followed by the blessing with "गोद भराई", the line "Join us to celebrate" and the lotus art.

#### Scenario: Open
- **WHEN** the guest taps the P|A seal
- **THEN** the doors cut from the pastel artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "A little one is on the way", "Priya", "&", "Ankit" and "Bless Priya and the baby at our godh bharai" over the pastel artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2019 "Hello" (chat): "Met at a friend's Diwali party."; 2022 "Married" (ring): "A winter wedding in Jaipur."; 2027 "Baby on board" (baby): "Now waiting for the tiniest guest.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Sunday 14 February 2027 with "One day of celebration, 14 February" and a countdown to 11:00 IST. Functions SHALL be: Godh Bharai ("Blessings for the mother", thali art; Sunday, 14 February · 11 AM, Sharma Residence, Malviya Nagar); Lunch ("A long lunch", toast art; Sunday, 14 February · 1 PM, The garden, Sharma Residence); Games & gifts ("Guess the date, win a prize", rattle art; Sunday, 14 February · 3 PM, The garden, Sharma Residence).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads February 2027, 14, Sunday

### Requirement: Venue and reply
The venue scene SHALL show "Jaipur" with "Sharma Residence, Malviya Nagar: the ceremony in the house, lunch and games in the garden. Directions come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Priya and Ankit's godh bharai in Jaipur." for yes or "Namaste! {guest} sends love and blessings to Priya and Ankit." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Priya and Ankit."
