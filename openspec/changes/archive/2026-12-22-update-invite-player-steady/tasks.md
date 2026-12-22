# Tasks

## 1. Opening

- [x] 1.1 Keys before opening: only Enter and Space open; other keys do nothing (src/engine/Player.tsx)
- [x] 1.2 Wait for the invite's fonts and the gate images before showing the stage, with a delayed loader and a 6 s fallback-font switch; preload the reel-styles gate images; verify on a 1.6 Mbps / 300 ms link that rajputana-royal's gate shows its fonts and art together and never changes font

## 2. Timing and motion

- [x] 2.1 Count real elapsed time in the scene timer, leaving out only hidden-tab time; verify scene durations at 4x CPU throttle are within a second of the file's durations
- [x] 2.2 Reduced motion: no particles, no entrance delays; canvas skips clearing when empty, renders at most 1.5x DPR and draws without per-particle save/restore
- [x] 2.3 Pause bokeh animations until shown; measure start-up long frames at 4x throttle and record the cause of any that remain

## 3. Reply scene

- [x] 3.1 After an answer, collapse the question line and fit thank-you, WhatsApp, "Watch again" and the sample line on 320x568, 360x640, 390x844, 740x340, 844x390 and 1280x720 (fit script, every invite, yes state)

## 4. Music

- [x] 4.1 Add tools/music/loop.py (seamless loop body, 2 s tail, -16 LUFS) and use it in tools/reel-styles/music.py; re-make every track in public/music
- [x] 4.2 Cross-fade two audio elements at the loop point in the player; mute, tab hiding and "Watch again" act on both; verify loudness and the loop point with ffmpeg and a play-through

## 5. Checks

- [x] 5.1 npm run lint, npm run build, play script on three invites (controls, order, timing), docs updated
