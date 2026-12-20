# Spec Delta

## MODIFIED Requirements

### Requirement: Screens and motion settings
Every scene SHALL fit without scrolling on portrait phones from 320x568 and on phones held sideways from 740x340, SHALL keep text clear of art on laptop screens, and SHALL shorten animations to near zero when the device asks for reduced motion.

#### Scenario: Laptop
- **WHEN** an invite is opened at 1280x720
- **THEN** the names stay above the skyline and no text is cut off

#### Scenario: Phone held sideways
- **WHEN** the reply scene is shown at 750x342
- **THEN** the heading and both reply buttons are fully on screen, and after an answer so is the WhatsApp button

#### Scenario: Narrow phone
- **WHEN** the reply scene is shown at 320x568
- **THEN** the reply buttons, "Watch again" and the closing line are fully on screen
