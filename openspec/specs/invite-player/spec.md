# invite-player Specification

## Purpose

How an invite plays full screen on a phone or laptop: the opening gate, scene timing, guest controls, music, effects, the guest name from the link and the WhatsApp reply.

## Requirements

### Requirement: Opening gate
The invite SHALL open on a gate scene showing the guest line, a seal with the monogram and a prompt to tap. Nothing else SHALL play until the guest taps the seal or presses Enter or Space.

#### Scenario: Guest opens the invite
- **WHEN** the guest taps the seal
- **THEN** the doors swing open, music starts if the invite has music, the page asks for fullscreen where the browser allows it, and the first timed scene starts within 2 seconds

### Requirement: Timed scenes with progress
After the gate, each scene SHALL play for its duration (from the invite, or the default for its type) and then move to the next, with one progress bar per scene at the top of the screen. A scene with duration 0 SHALL wait for the guest.

#### Scenario: Scenes advance on their own
- **WHEN** a scene with a 6.5 second duration has been on screen for 6.5 seconds
- **THEN** the next scene plays with its transition and the progress bar for the finished scene is full

#### Scenario: Last scene waits
- **WHEN** the reply scene is reached
- **THEN** it stays on screen until the guest acts

### Requirement: Guest controls
The guest SHALL be able to tap the right part of the screen or swipe left to go ahead, tap the left 30% or swipe right to go back, hold anywhere to pause, and use the arrow keys on a computer. Taps on buttons and links SHALL keep their own action.

#### Scenario: Hold to pause
- **WHEN** the guest presses and holds on a scene
- **THEN** the scene timer stops until they let go, and a hold longer than 350 ms does not change the scene

### Requirement: Music control
When the invite has music, a mute button SHALL be shown after opening, and music SHALL loop, pause when the tab is hidden and resume when it comes back.

#### Scenario: Mute
- **WHEN** the guest taps the mute button
- **THEN** the music is muted and the button shows that it can be turned back on

### Requirement: Guest name from the link
The invite SHALL greet the guest by the name in the link's `g` parameter (or the part after `#`, with hyphens as spaces) on the gate and the reply scene, and SHALL fall back to the invite's default wording when no name is given. Angle brackets SHALL be removed and the name cut to 60 characters.

#### Scenario: Personal link
- **WHEN** a guest opens `/vihaan-weds-kavya/?g=Sharma+family`
- **THEN** the gate reads "Sharma family" and the reply scene reads "Dear Sharma family"

### Requirement: Reply on WhatsApp
The reply scene SHALL offer a yes and a no button; after either, it SHALL thank the guest and offer a WhatsApp link whose message is the invite's yes or no message with the guest name filled in, addressed to the invite's WhatsApp number when one is set.

#### Scenario: Guest says yes
- **WHEN** the guest taps the yes button
- **THEN** a thank-you line and a "Tell us on WhatsApp" button appear, and confetti plays

### Requirement: Preview of one scene
Opening an invite with `?preview=N` SHALL skip the gate and hold scene N on screen without music, for reviews and share images.

#### Scenario: Review a scene
- **WHEN** `/ishaan-weds-tara/?preview=2` is opened
- **THEN** the names scene plays its animation and stays on screen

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
