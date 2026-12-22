# invites/kashmir-chinar Specification

## Purpose

Sample winter wedding invite for Omar & Zoya (made-up), Srinagar, in the chinar Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Omar & Zoya" above the O|Z seal, then play the names scene first, followed by the blessing, the line "A winter wedding by the lake" and the crescent art.

#### Scenario: Open
- **WHEN** the guest taps the O|Z seal
- **THEN** the doors cut from the chinar artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "Together with their families", "Omar", "&", "Zoya" and "invite you to their wedding among the chinars" over the chinar artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2018 "Snowed in" (plane): "Stuck at the same airport for a whole day."; 2021 "Kahwa evenings" (chai): "Saffron tea and long talks by the window."; 2026 "On the lake" (ring): "A shikara ride and a very quiet question.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Sunday 14 November 2027 with "Three days of celebration, 12 to 14 November" and a countdown to 11:00 IST. Functions SHALL be: Mehendi night ("Wanwun songs and henna", henna art; Friday, 12 November · 7 PM, Lakeside House, Nishat); Nikah ("Under the chinar arch", arch art; Sunday, 14 November · 11 AM, Chinar Bagh, Srinagar); Walima ("A wazwan by the lake", lantern art; Sunday, 14 November · 7 PM, The Boulevard Hall, Dal Lake).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads November 2027, 14, Sunday

### Requirement: Venue and reply
The venue scene SHALL show "Srinagar" with "Lakeside House in Nishat, Chinar Bagh and The Boulevard Hall by Dal Lake. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Assalamu alaikum! {guest} will be at Omar and Zoya's winter wedding in Srinagar." for yes or "Assalamu alaikum! {guest} sends love and blessings to Omar and Zoya." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Assalamu alaikum! {guest} sends love and blessings to Omar and Zoya."
