# invites/vihaan-weds-kavya Specification

## Purpose

Sample wedding invite for Vihaan & Kavya (made-up), Jaipur, 11 to 14 February 2027.

## Requirements

### Requirement: Opening and blessing
The invite SHALL open on the V|K seal with "An invitation for" and the guest name (default "our dearest family and friends"), then show "॥ श्री गणेशाय नमः ॥" with "With the blessings of our elders and the love of both families" and five diyas.

#### Scenario: Open
- **WHEN** the guest taps the V|K seal
- **THEN** the blessing scene with diyas plays

### Requirement: Names
The names scene SHALL read "Together with their families", "Vihaan", "&", "Kavya", "are getting married in the Pink City" over the palace with fireworks.

#### Scenario: Names
- **WHEN** the names scene plays
- **THEN** both names appear in gold script over the palace

### Requirement: Story
Three chapters SHALL follow: 2019 chai ("The last two cups of cutting chai..."), 2022 mountains ("A road trip to the hills..."), 2026 ring ("On a rooftop in Jaipur...").

#### Scenario: Chapters in order
- **WHEN** the story plays
- **THEN** the years 2019, 2022 and 2026 appear in that order

### Requirement: Date and functions
The date scene SHALL show Sunday 14 February 2027 with a countdown to 7 PM IST and "Four days of celebration, 11 to 14 February". Functions SHALL be: Haldi (Thu 11 Feb, 10 AM, Courtyard, Haveli Sukh Niwas), Mehendi (Thu 11 Feb, 5 PM, Garden Lawns, Haveli Sukh Niwas), Sangeet (Fri 12 Feb, 8 PM, Sheesh Mahal Ballroom), The Pheras (Sun 14 Feb, 7 PM, Mandap, Rambagh Gardens), Reception (Sun 14 Feb, 9:30 PM, Durbar Hall, Rambagh Gardens).

#### Scenario: Calendar
- **WHEN** the date scene plays
- **THEN** the calendar reads February 2027, 14, Sunday

### Requirement: Venue and reply
The venue scene SHALL show Jaipur with a map link. The reply SHALL ask "Will you be there?" and send "Namaste! {guest} will be at Vihaan and Kavya's wedding in Jaipur." or "Namaste! {guest} sends blessings to Vihaan and Kavya." on WhatsApp.

#### Scenario: Yes on WhatsApp
- **WHEN** the Sharma family taps "Yes, with joy" and then "Tell us on WhatsApp"
- **THEN** WhatsApp opens with "Namaste! Sharma family will be at Vihaan and Kavya's wedding in Jaipur."
