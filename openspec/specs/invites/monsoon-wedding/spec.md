# invites/monsoon-wedding Specification

## Purpose

Sample wedding invite for Aman & Riya (made-up), Lonavala, in the monsoon Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Aman & Riya" above the A|R seal, then play the names scene first, followed by the blessing, the line "A monsoon wedding" and the stars art.

#### Scenario: Open
- **WHEN** the guest taps the A|R seal
- **THEN** the doors cut from the monsoon artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Aman", "&", "Riya" and "invite you to their monsoon wedding" over the monsoon artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2018 "Bus stop" (umbrella): "Stuck in the rain, one umbrella."; 2022 "Chai and pakode" (chai): "Every rainy day since."; 2027 "First rain" (ring): "On a misty hilltop.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Sunday 16 July 2028 with "Two days of celebration, 15 to 16 July" and a countdown to 17:00 IST. Functions SHALL be: Haldi ("Turmeric in the rain", marigold art; Saturday, 15 July · 11 AM, Hillside Villa, Lonavala); Wedding ("Vows in the rain", mandap art; Sunday, 16 July · 5 PM, The Green Valley Resort).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads July 2028, 16, Sunday

### Requirement: Venue and reply
The venue scene SHALL show "Lonavala" with "Hillside Villa, Lonavala and The Green Valley Resort. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Aman and Riya's wedding in Lonavala." for yes or "Namaste! {guest} sends love and blessings to Aman and Riya." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Aman and Riya."
