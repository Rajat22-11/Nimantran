## ADDED Requirements

### Requirement: Story art or icon
A story scene SHALL set either an illustration (`art`) or an icon badge (`icon`, one of the template icon names); one of the two is required. A names scene's backdrop MAY be `none`, which shows no skyline or clouds and leaves the template's artwork as the backdrop.

#### Scenario: Story without art or icon
- **WHEN** a story scene has neither `art` nor `icon`
- **THEN** validation fails with "a story needs art or an icon"
