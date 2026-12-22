# invites/mehendi-henna Specification

## Purpose

Sample mehendi invite for Kunal & Saanvi (made-up), New Delhi, in the mehendi Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Kunal & Saanvi" above the K|S seal, then play the names scene first, followed by the blessing, the line "A mehendi evening" and the toran art.

#### Scenario: Open
- **WHEN** the guest taps the K|S seal
- **THEN** the doors cut from the mehendi artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Kunal", "&", "Saanvi" and "invite you to their mehendi evening" over the mehendi artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2020 "Library seats" (book): "Same corner table, every Saturday."; 2023 "First trip" (mountain): "Got lost in Shimla, on purpose."; 2027 "The question" (ring): "Asked over her favourite chai.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Friday 19 November 2027 with "Three days of celebration, 19 to 21 November" and a countdown to 16:00 IST. Functions SHALL be: Mehendi ("An evening of mehendi", henna art; Friday, 19 November · 4 PM, Sundar Bagh, Chhatarpur); Haldi ("Turmeric and laughter", marigold art; Saturday, 20 November · 10 AM, Family home, Vasant Kunj); Wedding ("Seven steps together", mandap art; Sunday, 21 November · 7 PM, The Grand Lawns, Delhi).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads November 2027, 19, Friday

### Requirement: Venue and reply
The venue scene SHALL show "New Delhi" with "Sundar Bagh in Chhatarpur, the family home in Vasant Kunj and The Grand Lawns. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Kunal and Saanvi's mehendi in New Delhi." for yes or "Namaste! {guest} sends love and blessings to Kunal and Saanvi." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Kunal and Saanvi."
