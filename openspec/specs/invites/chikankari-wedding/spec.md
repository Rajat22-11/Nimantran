# invites/chikankari-wedding Specification

## Purpose

Sample wedding invite for Ayaan & Noor (made-up), Lucknow, in the chikan Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Ayaan & Noor" above the A|N seal, then play the names scene first, followed by the blessing, the line "A Lucknow wedding" and the stars art.

#### Scenario: Open
- **WHEN** the guest taps the A|N seal
- **THEN** the doors cut from the chikan artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Ayaan", "&", "Noor" and "invite you to their wedding" over the chikan artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2019 "Old city walk" (heart): "Kebabs, chikan stalls and a lot of laughing."; 2023 "Poetry nights" (book): "Same mehfil, same shayari."; 2027 "Imambara gardens" (ring): "A walk at dusk and one quiet question.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Saturday 18 December 2027 with "Four days of celebration, 16 to 19 December" and a countdown to 19:00 IST. Functions SHALL be: Mehendi ("An evening of mehendi", henna art; Thursday, 16 December · 6 PM, Family home, Hazratganj); Wedding ("Vows under the arch", arch art; Saturday, 18 December · 7 PM, Awadh Lawns, Gomti Nagar); Walima ("Dinner with the families", lantern art; Sunday, 19 December · 8 PM, Awadh Lawns).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads December 2027, 18, Saturday

### Requirement: Venue and reply
The venue scene SHALL show "Lucknow" with "The family home in Hazratganj and Awadh Lawns, Gomti Nagar. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Assalamu alaikum! {guest} will be at Ayaan and Noor's wedding in Lucknow." for yes or "Assalamu alaikum! {guest} sends love and blessings to Ayaan and Noor." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Assalamu alaikum! {guest} sends love and blessings to Ayaan and Noor."
