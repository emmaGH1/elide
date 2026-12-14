# r5 lane 1 · proof (film 0–24 s)

The Ctrl+F intro (concept A, A1–A7) and the paper split (S1–S4), as built in `video/film/tools/scenes-intro.mjs`.

- **Proof clip:** `video/renders/r5-lane1-0-24.mp4` (draft quality, 1080p) and `video/renders/r5-lane1-0-24-720.mp4`. Both are gitignored.
- **Contact sheet:** [contact-0-24-2fps.jpg](contact-0-24-2fps.jpg), 2 fps, 48 frames.
- **Beat frames:** `beat-SS.ss.jpg`, full 1920×1080, taken from the render at each beat and transition.

## Scenes

| Slot | Beats | Hand-off |
|---|---|---|
| s01 0–11.45 | A1–A4: find "Flight 1282" 1/3 → Ctrl+Tab (2.18) → 0/0 + ×2.3 punch in 4 frames (2.50) → match cut on the find bar into both filings on cobalt (3.40) → hard cut on the beat back to FY2024 (6.34) → sticker (6.82), tag (8.10), door-plug glow (9.06), peel (11.02) | s02 at 11.4 on "Those": the Ctrl+Tab cut to FY2025 |
| s02 11.4–17.45 | A5–A6: "door plug" types, 1/9 (12.15), steps to 9/9 with the scroll and lands on "away" (12.74); Esc (14.62); ×1.7 punch-in on Note 23 (14.90), the fill (14.92–15.37), "23" tint (15.14), a 30 px pan, pull back (15.95), the URL's FY2025 path marked (16.12–16.85), back up to Item 1A (16.86–17.28) | s03 at 17.4: an identical frame (diffed: only the caption area differs) |
| s03 17.4–22.8 | A7 + S1–S4: chrome falls away (17.5), the page becomes a sheet at 0.8; one camera move: pan 40 → −100, zoom 1.00 → 1.18 (17.5–21.9); the reading rule stops on the break at 19.78 and turns accent; split at 20.82 (±50 card px, ±1°), drift wide (±90, ±2°); the line retracts to s04's line (21.62–21.98), the halves and the sky leave (21.86), cobalt opens from the line | s04 at 22.0 takes the line (LINE0) unchanged |

## Cues (`cues.json` → `fx`)

| Time | Cue | Gain (dB) |
|---|---|---|
| 0.00 | key-run: "Flight 1282" types | −12 |
| 2.16 | key-enter: Ctrl+Tab | −20 |
| 2.48 | key-enter: the dry enter on "dropped" | −8 |
| 3.42, 3.62 | press: the two windows | −24, −26 |
| 6.80 | paper-slap: the sticker | −9 |
| 11.36, 11.46 | key-enter (Ctrl+Tab), key-run: "door plug" | −20, −13 |
| 12.26–12.74 | tick × 9: find next, the last on "away" | −26, last −16 |
| 14.60 | key-enter: Esc | −22 |
| 14.90 | marker: the fill | −13 |
| 19.76 | tick: the rule stops | −15 |
| 20.80 | tear: the split | −14 |

`key-run`, `key-enter`, `paper-slap`, `marker`, `tick` and `tear` are new ElevenLabs takes (`video/tools/sfx.mjs`). `key-enter` was trimmed to its first keystroke, and `tick` to one click. The 2.47 hero strike and the s03 → s04 whoosh are gone, so the intro has no whooshes and no slams.
