# invites/phulkari-anand-karaj Specification

## Purpose

Sample wedding invite for Harman & Simran (made-up), Amritsar, in the phulkari Reel style.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the gate with "Harman & Simran" above the H|S seal, then play the names scene first, followed by the blessing with "ਅਨੰਦ ਕਾਰਜ", the line "A phulkari wedding" and the toran art.

#### Scenario: Open
- **WHEN** the guest taps the H|S seal
- **THEN** the doors cut from the phulkari artwork open and the names scene plays before the blessing

### Requirement: Names
The names scene SHALL read "With the blessings of Waheguru", "Harman", "&", "Simran" and "invite you to their Anand Karaj and the celebrations after" over the phulkari artwork.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** the names appear one after the other in the palette's names colour

### Requirement: Story
3 chapters SHALL follow in this order: 2015 "Lohri bonfire" (sun): "Two neighbours, one bonfire, too much gajak."; 2020 "Long drives" (scooter): "Every Sunday a drive to the same dhaba on the highway."; 2026 "Roka" (heart): "Both families, one table, and a lot of laddoos.".

#### Scenario: Chapters
- **WHEN** the story plays
- **THEN** each chapter shows its icon badge above its title

### Requirement: Date and functions
The date scene SHALL show Saturday 13 February 2027 with "Three days of celebration, 11 to 13 February" and a countdown to 10:00 IST. Functions SHALL be: Jaago ("Lamps held high", lamp art; Thursday, 11 February · 8 PM, Gill Haveli, Ranjit Avenue); Anand Karaj ("Four laavan, one blessing", phulkari art; Saturday, 13 February · 10 AM, Gurdwara Sahib, Model Town); Reception ("An evening in your honour", chandelier art; Saturday, 13 February · 7 PM, Golden Fields, GT Road).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads February 2027, 13, Saturday

### Requirement: Venue and reply
The venue scene SHALL show "Amritsar" with "Gill Haveli on Ranjit Avenue, the gurdwara in Model Town and Golden Fields on GT Road. Directions and stay details come with your personal invite." and a map link. The reply SHALL ask "Will you join us?" and send on WhatsApp "Namaste! {guest} will be at Harman and Simran's wedding in Amritsar." for yes or "Namaste! {guest} sends love and blessings to Harman and Simran." for no.

#### Scenario: Reply
- **WHEN** a guest taps "Sending blessings"
- **THEN** the WhatsApp message reads "Namaste! {guest} sends love and blessings to Harman and Simran."
