## MODIFIED Requirements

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

### Requirement: Light layers stay smooth
The depth and light layers SHALL not take taps and SHALL stay smooth on mid-range phones: no per-frame scripting and no blur filters on moving layers, and the soft lights SHALL not animate until they are shown. The waiting gate SHALL animate only on the compositor: the seal's halo pulses with opacity and scale, the gold shine on names rests between passes, and both SHALL stop once the gate has gone.

#### Scenario: Gate before opening
- **WHEN** the gate is on screen and nothing has been tapped
- **THEN** the soft-light layer is hidden and its lights are not animating

#### Scenario: After opening
- **WHEN** the guest has opened the invite and the first scene is playing
- **THEN** the gate's seal halo and name shine are no longer animating

## ADDED Requirements

### Requirement: Lines that wrap well
Text that wraps SHALL break where a reader expects: a time SHALL keep "AM" or "PM" on the same line as its digits, a function's date and time line SHALL break only at its "·" when it does not fit, and the reply heading SHALL not leave a word of up to four letters alone on its last line.

#### Scenario: Function time on a small phone
- **WHEN** the Sangeet scene of `/sangeet-neon/` plays at 320x568
- **THEN** "Saturday, 20 November ·" and "8:30 PM" show on two lines, with "8:30 PM" together

#### Scenario: Reply heading
- **WHEN** the reply scene of `/kanjeevaram-temple/` plays at 390x844 or 1280x720
- **THEN** "Will you join us?" wraps as "Will you" and "join us?", or fits on one line
