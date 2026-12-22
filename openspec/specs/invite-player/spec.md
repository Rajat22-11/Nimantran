# invite-player Specification

## Purpose

How an invite plays full screen on a phone or laptop: the opening gate, scene timing, guest controls, music, effects, the guest name from the link and the WhatsApp reply.

## Requirements

### Requirement: Opening gate
The invite SHALL open on a gate scene showing the guest line, the couple's names (or the honouree's name) from the names scene, a seal with the monogram and a prompt to tap, so the first screen is never empty. Nothing else SHALL play until the guest taps the seal or presses Enter or Space; any other key before opening SHALL do nothing.

#### Scenario: Guest opens the invite
- **WHEN** the guest taps the seal
- **THEN** the doors swing open, music starts if the invite has music, the page asks for fullscreen where the browser allows it, and the first timed scene starts within 2 seconds

#### Scenario: Names on the first screen
- **WHEN** `/vihaan-weds-kavya/` is opened and nothing has been tapped yet
- **THEN** the gate shows "Vihaan & Kavya" above the seal, and nothing on the gate overlaps at 320x568, 390x844, 740x340 and 1280x720

#### Scenario: Arrow key on the gate
- **WHEN** the guest presses ArrowRight before opening the invite
- **THEN** the gate stays on screen, closed, and no music or timer starts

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
When the invite has music, a mute button SHALL be shown after opening, and music SHALL pause when the tab is hidden and resume when it comes back. Music SHALL loop without a gap or a dip in volume: each track SHALL be a seamless loop with a 2 second overlap tail, which the player cross-fades into the start of the next pass. Tracks SHALL be normalised to about -16 LUFS.

#### Scenario: Mute
- **WHEN** the guest taps the mute button
- **THEN** the music is muted and the button shows that it can be turned back on

#### Scenario: Loop point
- **WHEN** a track reaches the end of its loop while an invite plays
- **THEN** the music carries on at the same volume, with no silence or fade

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
Every scene SHALL fit without scrolling on portrait phones from 320x568 and on phones held sideways from 740x340, and SHALL keep text clear of art on laptop screens.

#### Scenario: Laptop
- **WHEN** an invite is opened at 1280x720
- **THEN** the names stay above the skyline, no text is cut off, and the reply scene's text stays inside the artwork's frame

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
Every scene SHALL be drawn in layers that move at different speeds: the background drifts like a slow camera move (scale from 1.09 to 1.0 with a slight vertical drift, eased), an ornament layer (when the template has one) floats on its own slower curve, the content pushes in by 2%, and soft out-of-focus light drifts in front faster than the rest. One slow warm light band SHALL sweep across each scene once, and a soft vignette SHALL darken the screen edges.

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

### Requirement: Fonts and artwork ready before the gate
The gate SHALL stay hidden behind the invite's background colour until the fonts the invite's text uses and the gate artwork have loaded, and SHALL then fade in. Only the real font faces count: the generated "Fallback" faces and system fonts SHALL not be waited for, and a face that fails to load SHALL not count as loaded. If the fonts are not loaded within 6 seconds, the invite SHALL use its fallback fonts for the rest of the visit, so no text ever changes font after it appears.

#### Scenario: Slow connection
- **WHEN** `/rajputana-royal/` is opened on a 1.6 Mbps connection with 300 ms latency
- **THEN** the gate names, guest line and artwork appear together, in the palette's fonts, and do not change font afterwards

#### Scenario: Phone without Arial
- **WHEN** `/mehendi-henna/` is opened at 390x844 on a 500 kbps connection with 400 ms latency in a browser that has no Arial
- **THEN** the gate appears only once its fonts have loaded, and no text changes font after it is visible

#### Scenario: Fonts arrive after 6 seconds
- **WHEN** `/vihaan-weds-kavya/` is opened and every font file is held back for 9 seconds
- **THEN** the gate appears at about 6 seconds in the fallback fonts and its text keeps those fonts after the font files arrive

### Requirement: Scene time is real time
Scene durations SHALL be measured in real elapsed time, so a slow device plays each scene for the same time as a fast one. Only time while the tab is hidden SHALL not count.

#### Scenario: Slow phone
- **WHEN** an invite plays on a phone that draws only 20 frames a second
- **THEN** each scene still lasts its duration, within a second, and a full wedding still reaches the reply in about 90 to 120 seconds

### Requirement: Reply fits after answering
After the guest answers the reply, the thank-you line, the WhatsApp button, "Watch again" and the closing line SHALL be fully on screen at every size from 320x568 portrait and 740x340 sideways up to 1280x720.

#### Scenario: Answer on a small phone
- **WHEN** a guest taps the yes button on `/tanjore-gold/` at 360x640
- **THEN** the thank-you line, "Tell us on WhatsApp", "Watch again" and the sample line are all fully on screen

### Requirement: Reduced motion
When the device asks for reduced motion, animations SHALL shorten to near zero, the background drift, ornament float, bokeh, light sweep and particle effects SHALL not move or show, and text SHALL appear as soon as its scene starts, without its entrance delay.

#### Scenario: Text without delay
- **WHEN** the device asks for reduced motion and a scene starts
- **THEN** no particles show and the scene's text is shown at once

### Requirement: Light layers stay smooth
The depth and light layers SHALL not take taps and SHALL stay smooth on mid-range phones: no per-frame scripting and no blur filters on moving layers, and the soft lights SHALL not animate until they are shown. The waiting gate SHALL animate only on the compositor: the seal's halo pulses with opacity and scale, the gold shine on names rests between passes, and both SHALL stop once the gate has gone.

#### Scenario: Gate before opening
- **WHEN** the gate is on screen and nothing has been tapped
- **THEN** the soft-light layer is hidden and its lights are not animating

#### Scenario: After opening
- **WHEN** the guest has opened the invite and the first scene is playing
- **THEN** the gate's seal halo and name shine are no longer animating

### Requirement: Lines that wrap well
Text that wraps SHALL break where a reader expects: a time SHALL keep "AM" or "PM" on the same line as its digits, a function's date and time line SHALL break only at its "·" when it does not fit, and the reply heading SHALL not leave a word of up to four letters alone on its last line.

#### Scenario: Function time on a small phone
- **WHEN** the Sangeet scene of `/sangeet-neon/` plays at 320x568
- **THEN** "Saturday, 20 November ·" and "8:30 PM" show on two lines, with "8:30 PM" together

#### Scenario: Reply heading
- **WHEN** the reply scene of `/kanjeevaram-temple/` plays at 390x844 or 1280x720
- **THEN** "Will you join us?" wraps as "Will you" and "join us?", or fits on one line
