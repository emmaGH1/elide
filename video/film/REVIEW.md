# Elide launch film: composition review (2026-12-14)

Composition only. Nothing has been rendered. `npx hyperframes check` passes (0 errors; 7 warnings kept on purpose, listed below). The board this follows is `docs/storyboard/` (plan v5, 21 beats), which the human approved at GATE film on 2026-12-14.

## How it is built

- **One beat grid:** `tools/lib.mjs` (`SLOTS`) holds every slot. `tools/build.mjs` writes `index.html`, all of `compositions/*.html` and `cues.json` from that grid, the scene sources (`tools/scenes-a.mjs`, `tools/scenes-b.mjs`) and the voice alignment files.
  - Edit the generated HTML directly in Studio for small changes.
  - Re-run `node tools/build.mjs` only when retiming, because it overwrites the HTML.
- **Layers:**
  - `world`: the ground (cobalt sky and the 10-K landscape, the app surface, ink, white), changing by wipes at the seams.
  - 21 scene sub-compositions (`s01`–`s21`), each overlapping the next by 0.8 s (24 frames).
  - `grain`: a static overlay.
  - `captions`: one host, 72 groups, word by word.
  - The voice: 9 clips. p4 is split at 9.5 s for the payoff breath.
  - The music: one `<audio id="music">`.
- **Captions:**
  - **Look:** Mona Sans 600 at 41 px, top at y = 900, inside title-safe. Words not yet said are at 34%, said words are full ink, and the active word is cobalt. On cobalt or ink grounds, the active word is white with a light-cobalt underline (per FILM.md).
  - **Halo:** a soft paper-coloured radial halo sits behind light-ground captions, so they read over real UI. It is not a box.
  - **Grouping:** groups break on the voice's own pauses and never split "Note / 23".
- **Music:**
  - **Placeholder:** `assets/music/bed-a.mp3`, with a 2.3 s media offset. To change the bed, swap the `src` and `data-duration` on `<audio id="music">`, or change the file and offset in `tools/build.mjs`.
  - **Ducking:** a volume automation drawn from the voice clip spans: 0.19 open and 0.045 under the voice, 0 for 81.62–82.15 s (the true silence before the flood), and a fade at the end.
  - **Length:** bed-a ends at 142.7 s of film time. The new bed should run 151 s.
- **Voice gain:** each voice clip is at `data-volume="3.5"` (+10.9 dB). The takes measure about −34 LUFS against about −11 LUFS for the bed. **These levels were measured, not heard.**

## Beat grid (seconds; each key visual lands as the voice says it)

| Beat | Slot | Lands on |
|---|---|---|
| 01 hook | 0–11.2 | strike 2.5 ("dropped"); *deleted* 2.6 |
| 02 Note 23 | 10.4–17.6 | amber sweep 14.9; "Still in Note 23." 14.6 |
| 03 search | 16.8–22.6 | **0** lands 19.8 ("never") |
| 04 mark | 21.8–25.6 | mark draws 22.0; "Elide" types 23.1 |
| 05 chip | 24.8–28.2 | reel lands on Boeing at 26.6 ("ticker") |
| 06 real site | 27.4–31.0 | cursor to Run the audit; push in |
| 07 press | 30.2–33.4 | squash and ripple at 30.9 |
| 08 filings | 32.6–36.6 | five real 10-Ks with accession numbers |
| 09 one call | 35.8–44.2 | the count ticks to 423,050 at 43.0 |
| 10 progress | 43.4–50.4 | the real run recording; "62 s live run, sped up" |
| 11 heading | 49.6–55.0 | match cut on the recording's last frame |
| 12 card | 54.2–60.6 | removed quote struck at 58.25 ("disappeared") |
| 13 three cards | 59.8–64.2 | tags 01 / 02 / 03 at 61.55 ("three") |
| 14 moved | 63.4–70.6 | strike draws, then draws back at 65.0 ("moved") |
| 15 follow-up | 69.8–81.2 | cached at 73.2; question typed 75.9–79.5; Ask Savant 80.5 |
| 16 payoff | 80.4–93.0 | flood 82.2; Note 23 at 85.45; "no dollar figure" at 89.55 |
| 17 receipt | 92.2–107.0 | $0.0066 at 94.45; cold-read label 99.35; Haiku 103.9 |
| 18 proof card | 106.2–111.6 | 3D turn; spins out at 110.75 |
| 19 fail-closed | 110.8–120.0 | the real failed run (`run-error.png`) |
| 20 benefits | 119.2–140.2 | chips as named; 15/15 at 128.8; 0/15 at 134.55; $0.1609 at 137.85 |
| 21 outro | 139.4–151.0 | the mark locks at 141.2; still drifting on the last frame |

## Creative calls

- **Look:** I matched the approved board (cobalt `#1E3CC8`, Mona Sans, Spectral, IBM Plex Mono), not the older broadsheet palette in AGENTS.md. The board and the live site both use cobalt.
- **Numbers:** every number on screen is this run's own:
  - 423,050 tokens;
  - $0.0066 cached;
  - Haiku $1.1174 (169×);
  - 61.4 s on the receipt;
  - the follow-up answered in 10.8 s, with 423,040 of 423,086 tokens from cache.
- **Honest cost label (beat 17):** "cached read · a cold read cost $0.0440 (25× less than Haiku), run chatcmpl-mxmwuz41_si3xpt". In it, $0.0440 turns ink at 101.4 and 25× turns cobalt at 102.5, as the voice says them.
- **Beat 10 uses the real recording.** `run.webm` holds the 1280×720 page in the top-left quarter of a 2560×1440 canvas, with grey padding. I cropped that region, sped 63.4 s up 9.46×, and upscaled it to 1080p as `assets/ui/progress-fast.webm` (1.3 MB). The picture is softer than the PNGs, because the source is 720p. Its last frame matches `result-top.png`, so 10 → 11 is a match cut at 50.02 s.
- **Clean crops:** the cards, Moved panel and receipt are cropped clean from `fullpage.png`.
  - Card 3 had the sticky header over its top. I rebuilt it from the clean top rows in `fullpage.png` and the rest of `card-3.png`.
  - The follow-up beats use `followup-answer.png`. The typed question sits over a white mask of the box, at the capture's own size and position. The amber highlights are measured from that image.
- **Beat 19** uses only the genuine failure capture, `ui-real-fail/run-error.png`.
- **Not built:** Three.js for the ground. The 10-K landscape is the board's own CSS perspective plane, filled with real Boeing 10-K text from `docs/storyboard/text.js`. Depth of field and motion blur are done with blur on moving layers.

## What was measured, what was only looked at

- **Measured:**
  - `check`: lint, runtime, layout, contrast and craft.
  - Voice and bed loudness: ebur128.
  - Text positions inside the captures: pixel scans.
  - The video's content area.
- **Looked at:**
  - `snapshot --review` (beats, 40 seam strips, phone sheets);
  - targeted snapshots of every seam I changed: 17.1, 22.1, 25.1, 30.4–30.7, 50.0/50.08, 54.5, 60.1–60.45, 70.1, 80.8, 93.2, 106.6, 111.2, 119.6 and 139.9.
- **Not checked:** the sound, which was not heard. The render itself is also unchecked: snapshot uses the screenshot path with system Chromium.

## Fixed during review

- Beat 10's video showed in the corner on grey, from the source padding (P0). It now fills the frame.
- The 06 → 07 button match ghosted two buttons (P1). s07 now shows only once the real button reaches its size.
- The card appeared twice at 12 → 13 (P1). The camera drift now returns to rest before the hand-off.
- The 10 → 11 crossfade ghosted the progress view (P1). It is now a match cut on the identical frame.
- A round-cap dot was visible before each stroke drew (P2). Strokes are now hidden until they start.
- The 04 → 05 seam collided in the middle of the frame (P2). The mark now leaves first and the reel enters 0.25 s later.
- A beat-02 caption was white over the returning land (P1). The land now returns at 17.3 s.
- One-word caption groups ("of", "cents.") (P1). Grouping now uses pauses and function words.
- The cost label wrapped mid-phrase (P1). It is now two lines.
- The company chips in beat 20 overlapped (P1). They are now in a flex row.

## Warnings kept on purpose

- `container_overflow` on `#w-ink`, `#w-white` and `#w-sky`: the world's wipe panels wait off-canvas (`yPercent`) until their seam.
- `contrast_aa_failure` on caption words not yet said: FILM.md specifies 34% ink for those, and said words are full ink.
- `text_below_floor` on the tickers in the beat 20 chips (22–24 px): each sits beside the company name at 34 px.

## Weakest shots, and what I would change with more time

1. **Beats 13–15 seams.** Two real panels pass through each other for 0.8 s (13 → 14, 14 → 15, 15 → 16). They read as one tilt, but the overlap is busy.
   - **With more time:** a masked wipe along the move direction instead of an opacity crossfade.
2. **Beat 11 at 52–54 s.** The pan to the five FY links puts real UI under the caption. The halo carries it, but it is the least clean caption frame.
3. **Beat 10 softness.** The source is 720p. A 2× re-record of the progress view would fix it.
4. **Beat 20 is long (21 s).** It holds on new elements every 3–5 s, but it is the slowest section.
   - **With more time:** a second camera move after $0.1609.

## Cues for sound

`cues.json` holds every cue in film seconds:

- **Seams:** 20, each with its move.
- **Hero hits:** strike 2.5, zero 19.8, press 30.9, flood 82.2, mark-lock 141.2.
- **Effects:**
  - a whoosh at every seam;
  - keys: 17.55, 23.1, 75.9;
  - clicks: 30.9, 80.5;
  - paper;
  - the printer at 92.9;
  - card spins: 106.2, 110.75;
  - tick runs and stroke moments.
- **Silence:** 81.62–82.15.

No sound effects were generated.
