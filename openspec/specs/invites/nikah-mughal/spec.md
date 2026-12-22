# invites/nikah-mughal Specification

## Purpose

Sample nikah invite for Aamir & Sana (made-up), Lucknow, in the nikah Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Aamir & Sana" above the A|S seal, then play the names scene first, followed by the blessing with "بسم اللہ الرحمن الرحیم", the line "You are invited" and the stars art.

#### Scenario: Open
- **WHEN** the guest taps the A|S seal
- **THEN** the doors cut from the nikah artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "With the blessings of Allah", "Aamir", "&", "Sana" and "request the pleasure of your company at their nikah" over the nikah artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2018 "Old city" (chat): "Two cousins' friends, one Chowk kebab stall."; 2022 "Poetry nights" (book): "She read Faiz. He pretended to understand."; 2026 "Qubool" (heart): "The families met over sheer khurma and smiles.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Friday 12 March 2027 with "Four days of celebration, 10 to 13 March" and a countdown to 14:00 IST. Functions SHALL be: Mehndi ("Henna and songs", henna art; Wednesday, 10 March · 6 PM, Rizvi Manzil, Hazratganj); Nikah ("Qubool hai", crescent art; Friday, 12 March · After Jumma, Imambara Lawns, Lucknow); Walima ("The walima feast", lantern art; Saturday, 13 March · 8 PM, Taj Mahal Hotel, Gomti Nagar).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads March 2027, 12, Friday

### Requirement: Venue and reply
The venue scene SHALL show "Lucknow" with "Rizvi Manzil in Hazratganj, Imambara Lawns and the Taj Mahal Hotel, Gomti Nagar. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Assalamu alaikum! {guest} will be at Aamir and Sana's nikah in Lucknow." for yes or "Assalamu alaikum! {guest} sends love and blessings to Aamir and Sana." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Assalamu alaikum! {guest} sends love and blessings to Aamir and Sana."
