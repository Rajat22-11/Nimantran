## MODIFIED Requirements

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

### Requirement: Music control
When the invite has music, a mute button SHALL be shown after opening, and music SHALL pause when the tab is hidden and resume when it comes back. Music SHALL loop without a gap or a dip in volume: each track SHALL be a seamless loop with a 2 second overlap tail, which the player cross-fades into the start of the next pass. Tracks SHALL be normalised to about -16 LUFS.

#### Scenario: Mute
- **WHEN** the guest taps the mute button
- **THEN** the music is muted and the button shows that it can be turned back on

#### Scenario: Loop point
- **WHEN** a track reaches the end of its loop while an invite plays
- **THEN** the music carries on at the same volume, with no silence or fade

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

### Requirement: Cinematic depth and light
Every scene SHALL be drawn in layers that move at different speeds: the background drifts like a slow camera move (scale from 1.09 to 1.0 with a slight vertical drift, eased), an ornament layer (when the template has one) floats on its own slower curve, the content pushes in by 2%, and soft out-of-focus light drifts in front faster than the rest. One slow warm light band SHALL sweep across each scene once, and a soft vignette SHALL darken the screen edges.

#### Scenario: A scene plays
- **WHEN** any timed scene is on screen
- **THEN** its background slowly zooms out and drifts, soft round lights drift up in front, and one light band passes across it once

#### Scenario: Taps still work
- **WHEN** the guest taps a button under the light layers
- **THEN** the button's action runs

## ADDED Requirements

### Requirement: Light layers stay smooth
The depth and light layers SHALL not take taps and SHALL stay smooth on mid-range phones: no per-frame scripting and no blur filters on moving layers, and the soft lights SHALL not animate until they are shown.

#### Scenario: Gate before opening
- **WHEN** the gate is on screen and nothing has been tapped
- **THEN** the soft-light layer is hidden and its lights are not animating

### Requirement: Fonts and artwork ready before the gate
The gate SHALL stay hidden behind the invite's background colour until the fonts the invite uses and the gate artwork have loaded, and SHALL then fade in. If the fonts are not loaded within 6 seconds, the invite SHALL use its fallback fonts for the rest of the visit, so no text ever changes font after it appears.

#### Scenario: Slow connection
- **WHEN** `/rajputana-royal/` is opened on a 1.6 Mbps connection with 300 ms latency
- **THEN** the gate names, guest line and artwork appear together, in the palette's fonts, and do not change font afterwards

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
