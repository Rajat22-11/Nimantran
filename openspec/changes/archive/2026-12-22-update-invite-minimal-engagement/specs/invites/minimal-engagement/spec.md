## MODIFIED Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Nikhil & Prarthana" above the N|P seal, then play the names scene first, followed by the blessing with "ನಿಶ್ಚಿತಾರ್ಥ", the line "Two rings, one promise" and the diyas art.

#### Scenario: Open
- **WHEN** the guest taps the N|P seal
- **THEN** the doors cut from the minimal artwork open and the names scene plays before the blessing

### Requirement: Date and functions
The date scene SHALL show Sunday 10 January 2027 with "One day of celebration, 10 January" and a countdown to 11:00 IST. Functions SHALL be: Ring ceremony ("Two rings, one promise", rings art; Sunday, 10 January · 11 AM, The Courtyard, Jayanagar); Lunch ("A long lunch", thali art; Sunday, 10 January · 1 PM, The Courtyard, Jayanagar).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads January 2027, 10, Sunday

### Requirement: Venue and reply
The venue scene SHALL show "Bengaluru" with "The Courtyard, Jayanagar: the ring ceremony, then lunch in the garden. Directions come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Nikhil and Prarthana's engagement in Bengaluru." for yes or "Namaste! {guest} sends love and blessings to Nikhil and Prarthana." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Nikhil and Prarthana."
