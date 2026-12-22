## ADDED Requirements

### Requirement: Region for the gallery
An invite MAY set `region` to one of North, West, South or East, and the home page gallery SHALL filter samples by it. Invites without a region SHALL be listed under "All" only.

#### Scenario: Unknown region
- **WHEN** an invite sets `"region": "Central"`
- **THEN** validation fails and lists the allowed regions
