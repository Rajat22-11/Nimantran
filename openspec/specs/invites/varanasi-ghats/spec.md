# invites/varanasi-ghats Specification

## Purpose

Sample wedding invite for Shivam & Radhika (made-up), Varanasi, in the ghats Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Shivam & Radhika" above the S|R seal, then play the names scene first, followed by the blessing, the line "A wedding by the Ganga" and the diyas art.

#### Scenario: Open
- **WHEN** the guest taps the S|R seal
- **THEN** the doors cut from the ghats artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "With the blessings of our families", "Shivam", "&", "Radhika" and "invite you to their wedding on the ghats of Kashi" over the ghats artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2015 "Music class" (music): "Same sitar teacher, different days."; 2020 "Ganga aarti" (flower): "They kept meeting at the aarti."; 2026 "Sunrise boat" (ring): "He asked on the Ganga as the temple bells began.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Monday 15 February 2027 with "Four days of celebration, 13 to 16 February" and a countdown to 19:00 IST. Functions SHALL be: Haldi ("Turmeric by the river", marigold art; Saturday, 13 February · 10 AM, Assi Ghat Haveli); Wedding ("Seven steps together", mandap art; Monday, 15 February · 7 PM, Dashashwamedh Ghat); Reception ("One more toast", chandelier art; Tuesday, 16 February · 8 PM, Nadesar Lawns).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads February 2027, 15, Monday

### Requirement: Venue and reply
The venue scene SHALL show "Varanasi" with "Assi Ghat Haveli, Dashashwamedh Ghat and Nadesar Lawns. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Shivam and Radhika's wedding in Varanasi." for yes or "Namaste! {guest} sends love and blessings to Shivam and Radhika." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Shivam and Radhika."
