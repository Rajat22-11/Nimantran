# invites/blush-peony Specification

## Purpose

Sample roka invite for Reyansh & Tara (made-up), Mumbai, in the peony Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Reyansh & Tara" above the R|T seal, then play the names scene first, followed by the blessing and the line "A roka celebration".

#### Scenario: Open
- **WHEN** the guest taps the R|T seal
- **THEN** the doors cut from the peony artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Reyansh", "&", "Tara" and "invite you to celebrate their roka" over the peony artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2021 "Work friends" (laptop): "Desks next to each other."; 2024 "Marine Drive" (heart): "Long walks after work."; 2027 "Roka" (home): "Both families, one table.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Saturday 6 November 2027 with "One day of celebration, 6 November" and a countdown to 19:00 IST. Functions SHALL be: Roka (Saturday, 6 November · 7 PM, The Bay Lounge, Bandra); Dinner (Saturday, 6 November · 9 PM, Rooftop, Bandra).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads November 2027, 6, Saturday

### Requirement: Venue and reply
The venue scene SHALL show "Mumbai" with "The Bay Lounge, Bandra and Rooftop, Bandra. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Reyansh and Tara's roka in Mumbai." for yes or "Namaste! {guest} sends love and blessings to Reyansh and Tara." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Reyansh and Tara."
