# invite-player Specification

## Purpose

How an invite plays full screen on a phone or laptop: the opening gate, scene timing, guest controls, music, effects, the guest name from the link and the WhatsApp reply.

## Requirements

### Requirement: Opening gate
The invite SHALL open on a gate scene showing the guest line, the couple's names (or the honouree's name) from the names scene, a seal with the monogram and a prompt to tap, so the first screen is never empty. Nothing else SHALL play until the guest taps the seal or presses Enter or Space.

#### Scenario: Guest opens the invite
- **WHEN** the guest taps the seal
- **THEN** the doors swing open, music starts if the invite has music, the page asks for fullscreen where the browser allows it, and the first timed scene starts within 2 seconds

#### Scenario: Names on the first screen
- **WHEN** `/vihaan-weds-kavya/` is opened and nothing has been tapped yet
- **THEN** the gate shows "Vihaan & Kavya" above the seal, and nothing on the gate overlaps at 320x568, 390x844, 740x340 and 1280x720

### Requirement: Timed scenes with progress
After the gate, each scene SHALL play for its duration (from the invite, or the default for its type) and then move to the next, with one progress bar per scene at the top of the screen. A scene with duration 0 SHALL wait for the guest. Default durations SHALL leave each scene still for at least two seconds after its last entrance animation ends: blessing 9 s, names 11 s, story 9.5 s, date 10 s, event 9 s, venue 9.5 s. Scene changes SHALL cross-fade by default.

#### Scenario: Scenes advance on their own
- **WHEN** a scene with a 9.5 second duration has been on screen for 9.5 seconds
- **THEN** the next scene fades in over the finished one and the progress bar for the finished scene is full

#### Scenario: Last scene waits
- **WHEN** the reply scene is reached
- **THEN** it stays on screen until the guest acts

#### Scenario: Full wedding length
- **WHEN** a wedding with a blessing, names, three story chapters, a date, three to five functions and a venue plays through with default durations
- **THEN** it reaches the reply scene in about 90 to 120 seconds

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
Opening an invite with `?preview=N` SHALL skip the gate and hold scene N (counted in the invite file's scene order) on screen without music, for reviews and share images. The light sweep SHALL not show and the background, ornament and content layers SHALL rest in their settled positions.

#### Scenario: Review a scene
- **WHEN** `/ishaan-weds-tara/?preview=2` is opened
- **THEN** the names scene plays its animation and stays on screen with no light band across it

### Requirement: Screens and motion settings
Every scene SHALL fit without scrolling on portrait phones from 320x568 and on phones held sideways from 740x340, SHALL keep text clear of art on laptop screens, and SHALL shorten animations to near zero when the device asks for reduced motion. With reduced motion the background drift, ornament float, bokeh and light sweep SHALL not move or show.

#### Scenario: Laptop
- **WHEN** an invite is opened at 1280x720
- **THEN** the names stay above the skyline and no text is cut off

#### Scenario: Phone held sideways
- **WHEN** the reply scene is shown at 750x342
- **THEN** the heading and both reply buttons are fully on screen, and after an answer so is the WhatsApp button

#### Scenario: Narrow phone
- **WHEN** the reply scene is shown at 320x568
- **THEN** the reply buttons, "Watch again" and the closing line are fully on screen

#### Scenario: Reduced motion
- **WHEN** the device asks for reduced motion
- **THEN** no bokeh or light sweep shows and backgrounds stay still

### Requirement: Calm, eased motion
Entrance animations of scene text SHALL run about 1.5 times slower than before (1.5 s instead of 1 s, staggered delays 1.5 times longer), and every entrance, drift and transition SHALL ease in and out; no element SHALL move at a constant speed except continuous loops such as a slow spin.

#### Scenario: Names entrance
- **WHEN** the names scene starts
- **THEN** the second name finishes appearing about 6 seconds in and the scene then holds still until it leaves

### Requirement: Cinematic depth and light
Every scene SHALL be drawn in layers that move at different speeds: the background drifts like a slow camera move (scale from 1.09 to 1.0 with a slight vertical drift, eased, over the scene), an ornament layer (when the template has one) floats on its own slower curve, the scene content pushes in by 2% over the scene, and a layer of soft out-of-focus light drifts in front of the scene faster than the rest. One slow warm light band SHALL sweep across each scene once, and a soft vignette SHALL darken the screen edges. These layers SHALL not take taps and SHALL stay smooth on mid-range phones (no per-frame scripting, no blur filters on moving layers).

#### Scenario: A scene plays
- **WHEN** any timed scene is on screen
- **THEN** its background slowly zooms out and drifts, soft round lights drift up in front, and one light band passes across it once

#### Scenario: Taps still work
- **WHEN** the guest taps a button under the light layers
- **THEN** the button's action runs

### Requirement: Names first
An invite with `namesFirst` set SHALL play its names scene straight after the gate, before any blessing, and then the other scenes in file order. Progress bars, going back and "Watch again" SHALL follow this play order.

#### Scenario: Names-first sample
- **WHEN** a guest opens an invite with `"namesFirst": true` whose file lists gate, blessing, names
- **THEN** the names scene plays first after the gate and the blessing second
