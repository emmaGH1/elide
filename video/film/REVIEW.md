# Elide launch film: composition review (2026-12-14, r1 after the human's first review)

r1 is at the bottom: [Human review r1](#human-review-r1-2026-12-14). The sections above it describe the composition as it now stands. `npx hyperframes check` passes (0 errors; the warnings kept on purpose are listed below). The board this follows is `docs/storyboard/` (plan v5, 21 beats), which the human approved at GATE film on 2026-12-14.

## How it is built

- **One beat grid:** `tools/lib.mjs` (`SLOTS`) holds every slot. `tools/build.mjs` writes `index.html`, all of `compositions/*.html` and `cues.json` from that grid, the scene sources (`tools/scenes-a.mjs`, `tools/scenes-b.mjs`) and the voice alignment files.
  - Edit the generated HTML directly in Studio for small changes.
  - Re-run `node tools/build.mjs` only when retiming, because it overwrites the HTML.
- **Layers:**
  - `world`: the ground (cobalt sky and the 10-K landscape, the app surface, ink, white), changing by wipes at the seams.
  - 21 scene sub-compositions (`s01`–`s21`), each overlapping the next by 0.8 s (24 frames). Every seam is a designed move (see r1): a push in lockstep (both scenes travel one frame-length on the same curve, with a directional SVG motion blur peaking at top speed, `pushIn`/`pushOut` in `tools/lib.mjs`), a wipe driven by a scene element, a FLIP, a flip in depth, or a match.
  - `grain`: a static overlay.
  - `captions`: one host, 72 groups, word by word.
  - Audio: one premixed `assets/mix/master.wav` (`<audio id="master">`), made by `python3 video/tools/master.py bed-f 0` from the voice timeline, the bed and `cues.json`. Without that file, build.mjs falls back to the separate voice clips and `<audio id="music">`.
- **Captions:**
  - **Look:** Mona Sans 600 at 41 px, top at y = 935 (baseline about y = 991), inside title-safe. Words not yet said are at 34%, said words are full ink, and the active word is cobalt. On cobalt or ink grounds, the active word is white with a light-cobalt underline (per FILM.md).
  - **Halo:** a soft paper-coloured radial halo sits behind light-ground captions, so they read over real UI. It is not a box.
  - **Grouping:** groups break on the voice's own pauses and never split "Note / 23".
- **Mix:** `master.py` (parent's tool) sets the voice to −16 LUFS with a static gain, ducks bed F under it, holds true silence for 81.62–82.15 s before the flood, places the sound effects on `cues.json`, and masters to −15 LUFS. r1 measured: −15.0 LUFS, −1.7 dBTP; −35.9 dB mean in the silence window. There is no whoosh on the 15 → 16 seam, because that seam is the silence.

## Beat grid (seconds; each key visual lands as the voice says it)

Length is 152 s (r1). The voice timeline is `assets/voice/timeline.json`, a copy of `video/tools/timeline.json`.

| Beat | Slot | Lands on |
|---|---|---|
| 01 hook | 0–11.2 | strike 2.5 ("dropped"); *deleted* 2.6 |
| 02 Note 23 | 10.4–17.6 | amber sweep 14.9; "Still in Note 23." 14.6 |
| 03 search | 16.8–22.6 | **0** lands 19.8 ("never") |
| 04 mark | 21.8–25.6 | mark draws 22.2; "Elide" types 23.1 |
| 05 chip | 24.8–28.2 | reel lands on Boeing at 26.6 ("ticker") |
| 06 real site | 27.4–31.0 | opens out of the Boeing chip; cursor to Run the audit; push in |
| 07 press | 30.2–33.4 | squash and ripple at 30.9 |
| 08 filings | 32.6–36.6 | five real 10-Ks with accession numbers |
| 09 one call | 35.8–44.2 | the count ticks to 423,050 at 43.0 |
| 10 progress | 43.4–50.4 | the real 2× progress still; live counter 0.0 → 61.4 s and bar (43.9–49.35) |
| 11 heading | 49.6–55.0 | the finished bar splits the frame open onto the result (49.6–50.35) |
| 12 card | 54.2–60.6 | arrives on "warning" 55.2; removed quote struck at 58.3 ("disappeared") |
| 13 three cards | 59.8–64.2 | card pulls back into place; tags 01 / 02 / 03 at 61.82 ("three") |
| 14 moved | 63.4–70.6 | strike draws, then draws back at 65.0 ("moved") |
| 15 follow-up | 69.8–82.9 | cached at 73.2; push onto the box; question typed 76.15–79.35; Ask Savant 80.5 |
| 16 payoff | 82.1–93.0 | flood out of Ask Savant 82.2; "10.8 s" 82.35; answer 84.3; Note 23 85.45; quote 86.75–88.0; "no dollar figure" 89.55 |
| 17 receipt | 92.2–107.0 | prints 92.75; $0.0066 at 94.45; cold-read label 99.35; Haiku 103.9 |
| 18 proof card | 106.2–111.6 | rises with the ink; 3D turn; flips edge-on at 110.8–111.2 |
| 19 fail-closed | 110.8–122.4 | back face = `run-error.png`; underline 112.56 ("never"); amber 114.85; "Nothing was shown." 116.7; "Never made up." 118.2; "No guesses." 120.1 ("guess") |
| 20 benefits | 121.6–142.2 | chips as named 123.4–127.5; fold into the mark 128.75; 15 at 128.76; /15 at 131.0; 0/15 at 136.95; $0.1609 at 140.3 |
| 21 outro | 141.4–152.0 | stroke races in 141.95; loop 142.45–143.2; lock + echoes 143.2 ("Elide" 143.0); link types 144.64–147.3; Built on SubQ Savant 147.9; camera still drifting at 152 |

## Creative calls

- **Look:** I matched the approved board (cobalt `#1E3CC8`, Mona Sans, Spectral, IBM Plex Mono), not the older broadsheet palette in AGENTS.md. The board and the live site both use cobalt.
- **Numbers:** every number on screen is this run's own:
  - 423,050 tokens;
  - $0.0066 cached;
  - Haiku $1.1174 (169×);
  - 61.4 s on the receipt;
  - the follow-up answered in 10.8 s, with 423,040 of 423,086 tokens from cache.
- **Honest cost label (beat 17):** "cached read · a cold read cost $0.0440 (25× less than Haiku), run chatcmpl-mxmwuz41_si3xpt". In it, $0.0440 turns ink at 101.4 and 25× turns cobalt at 102.5, as the voice says them.
- **Beat 10 (r1) uses the 2× still, not the video.** `assets/ui/progress.png` is `progress-45s.png` (2560×1440). Over it sit a masked live counter (Mona Sans 500, matched to the app's own counter pixel for pixel at 45.1 s) and a live bar. The bar's fill follows the app's own measured rate: fraction = 0.01815 × seconds − 0.0035, fitted on the 3.1 s, 10.1 s, 25.3 s and 45.1 s stills, capped at 0.985 until the 61.4 s finish. The counter runs 0.0 → 61.4 s, the receipt's own time; the tag still says "62 s live run, sped up". `progress-fast.webm` is no longer used.
- **Clean crops:** the cards, Moved panel and receipt are cropped clean from `fullpage.png`.
  - Card 3 had the sticky header over its top. I rebuilt it from the clean top rows in `fullpage.png` and the rest of `card-3.png`.
  - Beat 15 uses `followup-answer.png`, cropped from "Your question" to below Ask Savant. The question is typed one character at a time over a white mask of the box, wrapped exactly where the capture wraps it ("…still mention / the Flight 1282 lawsuits?").
  - **Beat 16 is re-set as text, verbatim.** The capture is a 768 px phone-width column, and its answer runs 1,350 px tall, so it cannot be framed whole and readable at 1080p (that was the r0 problem). The answer card now sets Savant's answer word for word from the capture: Spectral, the app's bold spans, and the app's own footer line. It is tagged "SubQ Savant · answer · verbatim from the live run". That makes the amber word-synced HTML highlights, not measured rectangles.
- **Beat 19** uses only the genuine failure capture, `ui-real-fail/run-error.png`, full and uncut. The underlines and the amber mark sit on its own sentences (pixel-scanned).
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
- `text_below_floor` on small honest tags: "62 s live run, sped up", "real run · Savant output unreadable · nothing shown", the answer card's source line, the station tickers in beat 20, and the token line in beat 16's side card.
- `line_unread` on Savant's answer paragraph: it is on screen for 8 s, with the voice pointing at its three highlighted parts.
- `panel_out_of_canvas` on the outro SVG: the stroke's lead-in starts off-canvas left on purpose.

## Weakest shots, and what I would change with more time

1. **Beat 16 is re-set, not captured.** The answer is verbatim, but the card is the film's own layout, not a screenshot. A desktop-width capture of the live follow-up would let it be the real UI. That needs a new live run, which I did not do.
2. **The 15 → 16 hold (80.25–82.2).** The camera is on the wide shot, slowly pushing on Ask Savant while the voice is silent. It is meant to breathe, but some will find it long.
3. **The 06 → 07 push into the button (30.2–31.0)** is unchanged from r0. The zoomed site blurs to white while the button matches. It is a match, but the softest seam left.
4. **Seam 10 → 11** splits at the bar. For about 0.15 s the moving top edge cuts through the heading line, with the old heading below the edge and the new one above it.

## Cues for sound

`cues.json` holds every cue in film seconds:

- **Seams:** 20, each with its move.
- **Hero hits:** strike 2.5, zero 19.8, press 30.9, flood 82.2, mark-lock 143.2.
- **Effects:**
  - a whoosh at every seam;
  - keys: 17.55, 23.1, 76.15, 144.64;
  - clicks: 30.9, 80.5;
  - paper;
  - the printer at 92.75;
  - card spins: 106.2, 110.8 (the flip);
  - tick runs and stroke moments.
- **Silence:** 81.62–82.15.

The effects live in `video/assets/sfx/`, and `video/tools/master.py` places them on these cues.

## Human review r1 (2026-12-14)

The notes are from the human's review of the 151 s render (`video/renders/elide-film-review-720.mp4`). Times are in the new 152 s film.

Every fix was verified on frames, as the human asked. I ran `npx hyperframes snapshot --at …` across each seam at 0.1 s steps and around each note, built contact sheets with PIL, and looked at every sheet. I fixed what I saw and snapshotted again. I also ran `snapshot --review` over the whole film. Then I extracted frames from the draft render (below).

1. **Captions lower.** The caption top moved from y = 900 to 935, putting the baseline at about y = 991 at 1080p, still inside title-safe.
   - *Verified:* all 43 review beat frames.
   - *Reframed:* beat 11's push, moved up 100 px, so the Spirit card heading and the FY links clear the caption (52.3 s).
   - *Veiled:* in beat 15, while the camera is pushed onto the question box, the rest of the panel sinks under a paper veil, so the caption sits on clean paper rather than on the suggestion chips (76–79.4 s).
   - *Outro:* captions there are ink on the pale land; r0 had them white on the land.
2. **Every seam is a designed transition.** There is no longer an opacity crossfade of two layouts anywhere.
   - *Pushes in lockstep:* the outgoing and incoming scenes move one frame-length on the same `power3.inOut` curve, with a directional motion blur. They are adjacent, never stacked. These are 01→02, 04→05 and 08→09 (left), 02→03 and 20→21 (down), and 09→10, 11→12, 14→15, 16→17 and 19→20 (up).
   - *Grounds in step:* the ink (106.2), white (121.6) and sky (141.4) grounds move on the same curve and duration as those pushes.
   - *03→04:* the 0 sinks and the search flies up and out in 0.45 s, then the mark draws on a clear frame.
   - *05→06:* the Boeing chip becomes the window the real site opens out of, a rounded-rect iris from the chip's own box.
   - *10→11:* the finished progress bar splits the frame open onto the result.
   - *12→13:* the struck card pulls back into its place among the three. It is a FLIP inside beat 13, so the neighbours slide in behind it.
   - *15→16:* cobalt floods out of the Ask Savant button.
   - *18→19:* the proof card flips edge-on, and its back face is the failed run.
   - *Unchanged:* 06→07 (push into the button) and 07→08 (the button collapses into the thread) were already matches.
   - *Verified:* every seam at 0.1 s steps (sheets: 10.4–11.2, 16.8–17.6, 21.8–22.6, 24.8–25.6, 27.3–28.1, 30.2–31.0, 32.6–33.4, 35.8–36.6, 43.4–44.2, 49.6–50.4, 54.2–55.0, 59.7–60.6, 63.4–64.2, 69.9–70.5, 82.0–82.9, 92.2–93.4, 106.3–107.0, 110.6–111.8, 121.3–122.4 and 141.0–143.5).
3. **The progress beat (43.4–50.4).** The soft, cropped `run.webm` upscale is replaced by the 2× still `progress-45s.png`, shown whole at 1920 × 1080. A live counter and bar sit over it.
   - *Counter:* it matches the app's own glyphs. This was checked by overlaying the counter at 45.1 on the original.
   - *Camera:* it eases from 1.07 to the full frame.
   - *Flashing:* there is no video, so nothing decodes or flashes.
   - *Verified:* frames 43.4–51.0, and the draft render frames listed below.
4. **The 55–62 s cards.**
   - *Beat 12:* the card scrolls up into place by 55.0, before "warning" at 55.2. The beat 11 page leaves in the same move.
   - *Beat 13:* the card pulls back on top while cards 1 and 3 slide in behind it. In r0, card 1 was painted over the shrinking card.
   - *Tags:* 01/02/03 land on "three" (61.82).
   - *Beat 14:* the Moved panel pushes in by 64.2, before "moved" at 64.98.
5. **The "Your question" panel is framed whole.** The crop runs from "Your question" to below Ask Savant (960 × 831 at y = 52–883). The wide shot shows it and the cached list complete.
   - *Verified:* 71.0, 73.6, 80.3 and 82.0.
6. **Typewriter and camera.** The real text, "Where does the latest 10-K still mention the Flight 1282 lawsuits?", types one character at a time from 76.15 to 79.35, with small irregular gaps, a beat at each space and a caret.
   - *Camera:* it pushes onto the box (×1.5), drifts with the line as it types, pulls back to the wide shot for the click at 80.42, then pushes slowly on Ask Savant through the silence.
   - *Verified:* 75.9–80.6.
7. **The payoff is redesigned (82.1–93.0).**
   - *Flood:* after the silence, cobalt floods out of Ask Savant (82.2).
   - *Stat:* "10.8 s / from cache / 423,040 of 423,086 tokens" lands full-frame on "Eleven seconds later".
   - *The fold:* at 84.3 the flood folds into a side card, carrying the stat, and the whole answer is underneath, framed.
   - *Highlights:* "Item 8, Note 23, Legal Proceedings" turns amber at 85.45. The quote turns amber word by word from 86.75 ("quoted it"). "No separate dollar figure is stated…" turns amber at 89.55 ("no dollar figure").
   - *Exit:* a clean push up.
   - *Verified:* 82.0–93.4. See "Weakest shots" 1 for why the answer is set as verbatim text.
8. **Payoff → receipt.** The half-blue band and the stacked frames are gone. Beat 16 pushes up and the receipt scene pushes in on the same curve. The receipt starts printing at 92.75, so the frame is never empty.
   - *Verified:* 92.2–93.4 at 0.2 s steps.
9. **Fail-closed is reframed as a strength (110.8–122.4).**
   - *The flip:* the proof card flips, and its back is the real failed-run screen, `run-error.png`, shown whole in a framed window.
   - *Camera:* it pushes into the error card.
   - *On the screen's own sentences:* a cobalt stroke underlines "Elide never fills a gap with a made-up or partial answer." on "never" (112.56). Amber marks "Savant returned unreadable or non-object audit JSON." on "can't be completed". A stroke underlines "Nothing was shown." on "tells you so".
   - *The words:* the window steps back and "Never made up." (118.2) and "No guesses." (120.1, on "guess") land big on ink.
   - *Tag:* "real run · Savant output unreadable · nothing shown". The old label is gone.
   - *Verified:* 110.6–122.4.
10. **"Five companies".** The chips land as named. "3 deleted" appears on each, then on "fifteen" each chip folds into a station on the Elide mark's stroke, which draws through all five. "15" lands on "fifteen", "/15" on "every one", "0/15" on "none" and "$0.1609" on "sixteen cents".
    - *Verified:* 122.5–141.6. The numbers moved down 80 px after the first pass showed "15" landing on a chip still in place.
    - *Seam fix from the draft render:* the draft showed about a second of empty paper (122.2–123.4) after the push in, with only the title popping at 122.55. Now the title and five dashed hairline slots ride in with the push, each card fills its slot on its name, and the slots fade as the cards fold into the mark (128.75). Snapshotted at 121.8–131.5.
11. **The outro.**
    - *Sky:* it comes down in lockstep with the push.
    - *The stroke:* the hook's strike line races across a 5× close-up, then the camera follows the loop as it draws (×2.3 with a roll), then pulls back until the loop *is* the mark.
    - *Lock:* at 143.2 ("Elide" 143.0) the mark pops and two echoes ring out. "Elide" wipes on.
    - *Link:* the stroke runs on from the mark's tail to underline the link as it types on the voice (144.64–147.3). "Built on SubQ Savant" lands at 147.9.
    - *End:* the camera is still drifting at 152.
    - *Verified:* 142.0–143.5 at 0.1 s steps, then 144–151.95.
12. **Empirical checks.**
    - *check:* `npx hyperframes check --json` is ok, with 0 errors in every section.
    - *Caption sync:* I spot-checked six words against `video/tools/timeline.json` plus the alignment files: dropped 2.50, Elide. 23.10, Eleven 83.07, never 112.56, fifteen 128.76 and Elide 143.00. All six match the caption word times exactly.
    - *Mix:* rebuilt with `master.py bed-f 0` after the retime (152.0 s).
    - *Draft render (`video/renders/draft-r1.mp4`, `-q draft`, 152.000 s, 1080p30):*
      - *Flash scan:* I decoded every one of its 4,560 frames at 160 × 90 grey and scanned for flash-shaped A→B→A changes (a jump over 6 that reverses within one or two frames). There were none anywhere in the film.
      - *Largest frame-to-frame jumps:* 82.27 (the flood out of Ask Savant), 106.6 (the ink wipe into the receipt) and 122.0 (the push into "Five companies"). All three are designed seams.
      - *Progress beat (43.4–50.4):* the largest frame-to-frame jump is 16, at 43.8 during the push in, and the mean is 1.6. The counter runs continuously 1.1 → 61.4 and the bar stays steady.
      - *Contact sheets:* I looked at frames extracted with ffmpeg at 43.4–50.0, 54.5–62.4, 77–93, 110.9–140.8 and 141.6–151.9.
      - *What it found:* the 122 blank, fixed above. Everything else held in motion.
    - *Final review render* (`video/renders/elide-film-review-r1-1080.mp4`, `-q looks`, 152.000 s, 1080p30, h264 + aac, rendered in 9 m 35 s):
      - *Flash scan:* the same scan found no flash events in 4,560 frames.
      - *Flat frames:* one, at 111.2. It is the single edge-on frame (33 ms) of the receipt → error-screen card flip, which is intended.
      - *Spot frames:* 44.5–151.9 checked again, including the fixed 122.2–123.6 seam.
      - *720p copy:* `video/renders/elide-film-review-r1-720.mp4`, 22.9 MB.

## r2: the opening rebuilt (0–50.4 s), beat list written before the build

The human's r2 note: the opening crops, zooms, cuts poorly and reads like paragraphs on a slide. r2 rebuilds s01–s10 in the language of their fintech reference (one idea, centred, clean field; an object or a shape motivates every scene change; colour fields wipe in; type is revealed through masks; constant drift) translated into our palette (cobalt field, white paper, ink, crimson redline, amber highlight). The rules for r2: nothing is cropped by accident, there are no blur punch-ins and no crossfades, and each beat holds one idea.

| Beat | Slot (s) | Voice | What is on screen | Into the next beat |
|---|---|---|---|---|
| s01 hook | 0.0–7.0 | "In January, Boeing dropped a warning … annual report" | A white page fills the frame. The real Flight 1282 risk sentence typesets itself word by word through line masks (0.3–2.2). A crimson redline strikes each of its three lines on "dropped" (2.50). Then the camera pulls back (3.3–5.0): the white field becomes a whole 10-K page on cobalt, and the struck sentence becomes a paragraph in Item 1A. A redline tag reads FY2024 → FY2025. | On "the one about" (6.2), the struck paragraph lifts out of the page. The page closes the gap and sinks away. |
| s02 Note 23 | 6.2–17.6 | "… the lawsuits … Flight 1282 accident. Those lawsuits didn't go away. They're still listed in Note 23 of the same filing." | The cut-out strip floats on cobalt. "legal actions" lights on "lawsuits" (6.82), and "Alaska Airlines Flight 1282" on "Alaska" (8.10). On "Those lawsuits" (11.38), the strike peels off. On "didn't go away" (12.26), the strip drops while the FY2025 Note 23 page rises to meet it. The matching words fly into their own places in the Note 23 sentence (13.0–14.1). The amber highlight finds the same sentence on "Note 23" (14.90). The header "FY2025 10-K" is underlined on "same" (16.10). | On "same filing", the page turns over in 3D. |
| s03 latest | 16.8–22.8 | "If you only read the latest report, you never see what was taken out," | The back of the turned page is the latest Item 1A page, whole. A cobalt reading rule scans it on "only read the latest report", and nothing looks missing. On "never" (19.78), the rule stops at a hairline. On "taken out" (20.82), the page splits open at that hairline into a crimson gap. | The split halves leave the frame (22.0), and the gap's crimson line carries on. |
| s04 Elide | 22.0–25.6 | "so we built Elide." | The crimson line turns white and loops back on itself: it draws the Elide mark (22.0–23.0). The word "Elide" is revealed from behind the mark on "Elide" (23.10), and one white ring echoes out from the loop. | The lockup shrinks up to become the header over the real input (24.8). |
| s05 ticker | 24.8–28.6 | "You type in any US ticker, and Elide pulls …" | A real UI fragment, cut from the 2× capture (the ticker label, input, topic row and "Or try" row), rises in whole on the site's own cobalt. "B", then "A", type in with the real glyphs (25.30, 25.50). A white stroke sweeps under "BA NVDA TSLA SMCI META" on "any US ticker". The cursor presses Run the audit on "Elide" (27.45). | A white disc grows out of the button and becomes the paper ground (27.5–28.4). |
| s06 filings | 27.8–33.9 | "… that company's last five annual reports straight from the SEC," | An SEC EDGAR source node branches five lines, and five real 10-K covers (FY2021 to FY2025) fly down them to land in a row. The last one lands on "five" (29.48 to 29.51). The accession numbers type on "SEC" (31.96). | On "every" (33.1), the row gathers into one stack. |
| s07 fan | 33.1–37.0 | "every page and every footnote," | The stack (an identical copy) fans 14 tabbed pages out on "page" (33.76): Item 1, 1A, 1B, 1C, 2, 3, 7, 8, then Notes 2, 5, 11, 15, 18 and 23. On "footnote" (34.84), the Note tabs turn amber. | On "and hands" (35.85), the fan closes into the stack. |
| s08 one call | 36.2–40.6 | "and hands all of it to SubQ Savant in a single call." | A cobalt disc grows behind the stack, and the five covers shrink into its centre. "SubQ Savant" rises through a mask on "SubQ" (37.08), then "subq-savant-1.4". "1 call" appears on "single" (38.44). | The disc grows past the frame and becomes the cobalt field (39.3–40.15). |
| s09 tokens + nothing | 39.8–48.0 | "For Boeing that's four hundred and twenty-three thousand tokens, with nothing trimmed and nothing chunked." | The label reads "BOEING · FY2021–FY2025 · 5 COMPLETE 10-Ks". An odometer rolls six columns. "4" locks on "four" (41.08), "2" on "twenty-three" (41.96), "3" at 42.36, and ",050" locks on "thousand" (42.84). "tokens" appears at 43.40. The number shrinks to a header (44.2). Then the kinetic type: "trimmed." opens out from inside crop marks on "trimmed" (45.32). "chunked." snaps together from three offset chunks on "chunked" (46.44). A white stroke draws under the line (46.85). | The stroke stretches to full width and becomes the hairline under s10's header (47.2). s10's surface then wipes down over the cobalt (47.2–48.0). |
| s10 progress | 47.2–50.4 | (music) | The real progress view, whole, wiped in from the top (clip-path). Its live counter runs 0.0 → 61.4 s and the bar fills, tagged "62 s live run, sped up". The end state is the same as in r1. | Unchanged: the finished bar splits the frame open onto s11 (49.6–50.4). |

Colour story: white page (0–3) → cobalt (3–24.9) → the site's cobalt #203FCA (24.9–28.35) → app surface (28.35–40.15) → cobalt field (40.15–48.0) → app surface (48.0 on, into s11).

### r2 as built (2026-12-14)

The slot grid changed from the draft table above. s06 is split into filings and fan, and the odometer and kinetic type share s09. s10's end (50.4) and the 0.8 s seam into s11 are unchanged. Timings in the table are as built.

Device per transition (none is a crossfade or a blur punch-in):

| Seam | Device |
|---|---|
| s01 hook → page | Camera pull-back (power3.inOut, 2.98–4.08): the white field the hook is set on is the page itself, seen at 3.9×. Nothing is cropped at the frame edge after 4.1 s. |
| s01 → s02 | Identical-geometry swap: the struck sentence lifts out as a strip, and the page closes and sinks off the bottom. |
| s02 internal | Words fall into the footnote. The strip drops, the Note 23 page rises into it, and the matching words fly to their own places in the Note 23 sentence (stagger 0.05). Words with no match fall away. Amber highlight rectangles sweep each measured line. |
| s02 → s03 | A 3D page turn (rotationY 0→90 / −90→0 at 17.15). |
| s03 → s04 | The page splits at the scar hairline, and its halves exit up and down. The rule carries on as a white line, which becomes the stem of the mark. |
| s04 → s05 | Shared element: the lockup shrinks to a header, and an identical lockup in s05 takes over (25.42). |
| s05 → s06 | Shape growth: a disc grows out of Run the audit and becomes the paper ground. |
| s06 → s07 → s08 | Identical-stack swaps (33.65, 36.3). |
| s08 → s09 | Shape growth: the cobalt disc grows past the frame into the field (power3.in). |
| s09 → s10 | The stroke becomes the s10 hairline, and a clip-path wipe draws the s10 surface down over the cobalt. |

Checks, all measured:

- `npx hyperframes check --json`: ok, 0 errors. Every intentional overlap is marked `data-layout-allow-overlap`: the stacked covers, the fan pages, the odometer strips, the s01 page during the pull-back, and the s03 split page.
- Warnings kept on purpose, for 0–50 s:
  - text_below_floor: the 10-K page texture and the mono tags. The page text is set as texture, not to be read.
  - contrast 2.79:1 at 8.4 s: the struck, dimmed words in the strip, which are meant to recede.
  - Caption words not yet spoken, at 42.2 s.
- Flash scan, on the 0–52 s draft at 30 fps (1560 frames):
  - 0 A→B→A flash events;
  - a maximum of 2 big luminance flips in any 1 s window (the limit is 3);
  - the largest frame-to-frame jumps are all designed seams: 3.5 (pull-back), 12.2 (note rise), 17.1 (turn), 40.07 (disc into field) and 47.6 (wipe).
- Master rebuilt for the new cues with `master.py bed-f 0`: −15.0 LUFS, −1.6 dBTP. The hero cues are strike 2.5, mark-lock 23.1, press 27.42 and zero 42.84.

Renders, from commit c68e0e6:

- `video/renders/elide-film-review-r2-1080.mp4`: 152.0 s, 1920×1080, 107 MB. It took 8m10s with software GL.
- `video/renders/elide-film-review-r2-720.mp4`: 18 MB.
- `video/renders/elide-film-review-r2-sheet-0-52.jpg`: the 0–52 s contact sheet, 1 fps, 8×7.

The flash scan on the final 1080p render found 0 flash events and at most 2 flips per second in 0–52 s and across the whole 152 s.

Not done, or deviating from the brief:

- **The token figure.** The brief says "421,973 → 423K tokens". No source for 421,973 exists in the repo. The live run log and s11+ use 423,050, so the odometer lands 423,050 on "thousand". The voice says "four hundred and twenty-three thousand".
- The captions over the site-cobalt input (25–27) use the dark theme.

## r3: the hook as a design, and the crops fixed (2026-12-14)

The human's r2 notes (via the parent thread), in their priority order: the hook (0–~6 s) must be a designed frame, not a sheet of paper with a sentence typing on it; the words travelling into Note 23 (11.5–14 s) fell out of the card and piled on each other; the token odometer (40–43 s) showed half-clipped garbage. The parent's own review added crops at 50–54, 59–63, 65–68 and 92–107 s, and an empty "Five companies" frame (122–128 s). The global rules held for r3: nothing cropped at the frame edge by accident, no blur punch-ins, no crossfade as the main transition, no flashing.

### The hook: three directions, one built

Stills: `video/renders/r3-hook-directions/` (the draft directions were built as a throwaway HyperFrames project and snapshotted; the chosen one is snapshotted from the film itself).

| Direction | Stills | What it is | Honest critique |
|---|---|---|---|
| A · Two editions on cobalt | `A-two-editions-cobalt.png`, `…-struck.png` | FY2024 and FY2025 Item 1A pages side by side on the cobalt field; huge year numerals tucked behind the page tops; the Flight 1282 sentence highlighted in FY2024, a dashed gap at the same place in FY2025. | The strongest composition: real scale contrast (232 px years vs 15 px mono), layering, a grid. But the sentence was set at 25 px in prose and could not be read, and the eye went to the years instead of the warning. |
| B · Proof sheet | `B-proof-sheet.png`, `…-struck.png` | One FY2024 galley on paper with a 12-column hairline grid, line numbers, the sentence at 84 px, and a proofreader's delete loop in the margin (the Elide mark). | The most readable and the loop is a nice rhyme with the mark. But it is still "a sheet with a sentence on it", the thing the human rejected, and it carries no comparison: the drop is only told, not shown. |
| C · Ledger diff | `C-ledger-diff.png`, `…-closed.png` | Two editions as line-aligned columns on paper with line numbers; the FY2025 rows close up where the sentence was. | The diff reads instantly and the close-up is the clearest proof of "dropped". But it is flat: no scale contrast, no layering, it looks like a diff tool rather than the opening of a film. |

**Built: A's composition with C's line-aligned rows** (`CHOSEN-built-1.9s.png`, `CHOSEN-built-4.6s.png`). Two editions on the cobalt field, 780 × 572 each on a 150 px margin grid with a 60 px gutter. The years are 232 px Mona Sans, white (2024) and pale (2025), rising through masks and tucked 20 px behind the page tops. A mono rule row runs across the top ("THE BOEING COMPANY · FORM 10-K · ITEM 1A" / "THE SAME PAGE, ONE YEAR APART"). Each page has a mono head (FY · ITEM 1A. RISK FACTORS · FILED 3 FEB 2025 / 30 JAN 2026) and eight line-numbered rows at 34 px Spectral, aligned row for row across the two pages. The sentence is set at 34 px (the size s02's strip uses), so the lift into s02 is exact, 1:1.

- 0.0–1.1 s: the rule draws, the years rise, the pages rise, the rows set line by line through masks.
- 1.14 ("January"): amber sweeps the three FY2024 lines.
- 2.50 ("dropped"): the crimson redline strikes the three lines (0.12 s apart), the amber gives way, and at the same rows FY2025's dashed gap collapses while the paragraph below reflows up three lines (2.52–3.15). A crimson join rule and "3 LINES REMOVED" mark the seam (3.0).
- Constant drift: the pages drift 10 px up, the years 10 px down behind them.
- 6.2 (hand-off, unchanged in timing): the struck sentence lifts out of FY2024 as s02's strip (same geometry, scale 1), FY2024 closes up too, then the rule, years and pages leave (6.3–6.95).

Why this one: it shows the claim instead of telling it (same page, one year apart, the warning is there and then it is not), the frame has a real hierarchy (years → sentence → mono metadata), and it keeps the film's palette and type. Note: the grey rows around the sentence are real Boeing Item 1A text used as texture (as in r1/r2), not the sentence's exact neighbours in the filing; only the struck sentence is the verbatim FY2024 risk-factor sentence.

### Each fix, by time

| Time | Was | Now |
|---|---|---|
| 0–6.95 | White page, sentence typing top-left, strike, pull-back | The two-editions hook above. Captions are on the dark theme from 0 s (the ground is cobalt from frame 0). |
| 11.4–14.1 | The strip dropped into Note 23 and its words flew into the page; "Alaska Airlines Flight 1282" fell out of the card, words piled up ("actionsinvestigations") | Nothing travels across text. On "didn't go away" (12.2) the strip docks above the Note 23 page (its text on the page's text column), and the page wipes open in place (clip-path, 12.45–13.2) instead of travelling up through the captions. A mono label docks beside the strip ("FY2024 10-K · ITEM 1A / REMOVED FROM FY2025"). "They're" (13.7): the shared words are underlined in cobalt in the strip; "still" (14.1): the same words are underlined in the Note 23 sentence, including "Alaska Airlines Flight 1282" ↔ "737-9 door plug" (same accident, renamed). "Note 23" (14.9): the amber sweeps the sentence. The strip leaves upward (16.45) before the page turns (16.85). |
| 40.2–43.0 | Six columns rolling continuously with hard 240 px masks: "000,000", "408,8̶18", half glyphs | A ticking odometer. 400 px columns with a feathered mask (transparent at the edges, opaque in the middle 42 %). Every column starts at 0 and steps one digit at a time (0.085 s eased tick), so almost every frame shows whole digits. Last ticks land on the words: 4 on "four" (41.08), 2 on "twenty-three" (41.96), 3 at 42.36, and ",050" on "thousand" (42.84). Nothing moves the mask itself. |
| 50.4–55.0 | A 1.27× pan across the result page cut "etly dropped", "ings. 1" and the receipt at the frame edges | The page eases back from full frame into a framed window (0.9×, rounded corners, shadow) and holds whole; no pan. |
| 59.8–64.2 | Three small cards, blurred neighbours | The struck card pulls back (FLIP + clip) into the middle of a stack of three crisp heading strips (1240 px wide, cropped to each card's dates and title); the other two slide in above and below; 01 / 02 / 03 land on "three" (61.82). No blur. |
| 63.4–70.6 | The Moved panel scrolled up inside its window, cutting "Moved, not deleted" at the top | The panel's first item is shown whole at 1× (768 × 862, from the header to the end of "Fixed-price contract loss risk"); no scroll; a 2 % drift. |
| 92.2–107.0 | The receipt printed down past the frame and scrolled off the top | The receipt prints from the slot and stays whole at 0.58× (445 × 846, top 44 to bottom 900, right edge 1770). |
| 74.9–80.6 | The push into the cached call left the cached-files list cut at the window's left edge | The list fades out as the push begins (75.45) and comes back once the frame settles (80.15), so nothing sits half out of the window. |
| 111.6–121.6 | The pan into the error screen cut the app's nav through "Elide" | The pan goes 68 px further (y −134 at 1.32×, −142 at 1.36×). The nav slides out of the window during the pan and is gone from 116 s; nothing is cut in a held frame. |
| 121.6–131 | Small chips top-left in a big empty frame | A centred row of five 320 × 290 cards on dashed slots, each landing on its spoken name (123.38 … 127.54); each shows a big cobalt "3 / deleted warnings" (127.78). The cards fold right to left into the mark's stations (128.28–129.0) and the title steps up to the top-left, so "15" lands on "fifteen" on a clear frame (128.8). |
| whole film | Blur-in entrances on pops and big numbers | Removed everywhere (pops, $0.0066, "Never made up." / "No guesses.", 0/15, $0.1609, the link line). The only blur left is the directional motion blur on lockstep pushes. |

Figures: every token figure on screen is the run's own: 423,050 (hook odometer, result page, receipt, proof card, all OCR-checked on the captures), 423,040 of 423,086 (follow-up), 61.4 s, $0.0066, $0.0440, 10.8 s, 15/15, 0/15, $0.1609. No 421,973 or other stale figure exists in the film's text or captures.

Sound: the cue times that moved (the fold into the mark 128.95 → 128.6; the dock 12.4 → 12.2; the tick run 40.4) are in `cues.json`, and the master was rebuilt with `master.py bed-f 0`: −15.0 LUFS, −1.6 dBTP, 41 effects placed.

### r3 render and checks

- `npx hyperframes check --json`: ok, 0 errors (warnings as in r2: contrast and line-length notes, plus the odometer strips that run outside their masks by design).
- Renders: `video/renders/elide-film-review-r3-1080.mp4` (1920 × 1080, 30 fps, 152.0 s, 106 MB) and `video/renders/elide-film-review-r3-720.mp4` (19 MB).
- 1 fps contact sheet of the whole film: `video/renders/elide-film-review-r3-sheet-1fps.jpg` (12 × 13). A 2 fps sheet of the draft render was checked frame by frame for crops before the final render.
- Flash scan on the 1080p render (160 × 90 grey, every frame): 0 A→B→A flash events. At most 2 big luminance changes in any 1 s window (limit 3). The largest jumps are the designed seams: 82.27 s (71.3, the cut to the dark proof-card scene), 122.0 s (60.1, dark to white for "Five companies") and 106.63 s (52.4).
- Removed to make room: `elide-film-review-r1-1080.mp4` and the r3 draft render.

## r4: the analog intro and the payoff as motion graphics (2026-12-14)

The human's r3 verdict: the first 17 s were "poor … very much AI slop". They made a 20 s intro themselves to show the bar (`d8c875d9-…-mp4.mp4`, 4:3; contact sheets `/data/home/.tmp/ref2/open.jpg`, `rest.jpg`). They also called the "Eleven seconds later" transition at ~1:22 weak, with an entrance that did not feel like motion graphics. Everything else (voice, timeline, music, caption system and position, other beats) stays as it was.

**Structure.** The problem is analog and messy; the product is clean. From 0 to 22.0 s the film is paper, saturated cards, grain and hand-made marks, cut hard on the bed's beat grid. On "so" (22.0) the hole left by the torn-out paragraph opens into cobalt, and the grain and vignette clear (22.0–22.4). The Elide mark then draws on that clean field exactly as in r3 (s04 unchanged), and the rest of the film keeps its digital look.

### Intro shot list (all cuts are hard cuts; times in film seconds)

Beat grid: bed F has a 16th-note pulse from 0.07 s and its kick enters at 9.683 s; the quarter-note grid is 0.768 + 0.5572·k (8th notes halfway between). Each cut sits on a beat or an 8th.

| # | Time | Ground | Voice | What is on screen | Reference device |
|---|---|---|---|---|---|
| A | 0.00–1.883 | amber card | "In January" | The FILED 30 JAN 2026 / FORM 10-K tags and two dashed perforation lines draw across. A small "In" appears on "In" (0.90). On "January" (1.14) the word slams in at 412 px, full width (scale 1.4 → 1 in 0.13 s, the card shakes). | Giant word on a saturated card with a perforation line ("how" on yellow) |
| B | 1.883–2.997 | paper | "Boeing dropped" | The real FY2024 risk sentence's first words at 236 px, deliberately running off the right edge, drifting left. On "dropped" (2.44) a black redaction bar slams in from the right over "legal actions were initiated" (0.11 s, expo.out, the frame shakes). An ink scribble chases out from under it (2.53), and a crimson tag reads GONE FROM FY2025. | The redaction bar plus the hand-drawn line ("how█████") |
| C | 2.997–6.34 | paper | "a warning from the risk factors in its annual report" | A tiny typed line, "Item 1A. Risk Factors", in a big empty frame, with a blinking bar. Selection brackets snap on "risk" (3.68). A red pen loop circles "Risk Factors" on "factors" (4.0). The filing line types above (4.72), and "annual report" is handwritten in red with an arrow (5.0–5.6). A slow 4.5 % push. | Tiny typed sentence in an empty frame; brackets; red pen; handwriting |
| D | 6.34–10.24 | dark | "the lawsuits that followed the Alaska Airlines Flight 1282 accident" | A generic narrow-body airliner in profile (no livery, no damage, no people), cut out with a paper edge and lit by a warm gradient that rises (6.36). "lawsuits." types on "lawsuits" with a bar. A document, gavel, coin and court stamp pop in and drift at different depths. The flight line types on "Alaska" (8.08). The door-plug position lights on "Flight" (9.06). On the bed's kick (9.60–9.92) a cobalt four-point flare sweeps in from the left edge and washes the frame. | Silhouette cut-out lit warm; illustrated objects with parallax; sharp blue light-flare from the edge |
| E | 10.24–11.378 | crimson card | (breath) | The real FY2024 sentence, typed tiny in white in a big crimson field: "Multiple legal actions were initiated as a result of the January 5, 2024, Alaska Airlines Flight 1282 accident." | Tiny type in a big field, colour card |
| F–I | 11.378 / 11.657 / 12.214 / 12.49–13.63 | dark / crimson / dark / crimson | "Those lawsuits didn't go away." | Staccato single words, each with a blinking bar and its object: "Those." (document), "lawsuits." (gavel), "didn't" (stamp), "go away." (coin). An ink strike runs through "go away." on "away" (12.76). | Staccato words with a cursor bar ("action. \|") |
| J | 13.63–17.6 | paper | "They're still listed in Note 23 of the same filing." | The letters N o t e 2 3, small and rotated, drift across the paper. On "Note" (14.90–15.18) they fly into "Note 23" at 250 px; "23" lands on "23". THE BOEING COMPANY · FY2025 10-K · ITEM 8 types on "listed". The real Note 23 sentence types small underneath (15.3). On "same" (16.08) a red pen loops "Note 23" twice, and "FY2025 10-K" is underlined on "filing" (16.42). At 17.04 a dry-brush ink stroke sweeps across the frame into the cut. | Scattered letters assembling into a word that gets a red scribble; brush stroke |
| K | 17.6–19.876 | paper | "If you only read the latest report," | The latest Item 1A page, whole. Brackets snap round it on "only" (17.84). "latest" is handwritten in red with an arrow (18.5). An amber highlighter band reads down the page (18.56–19.8). | Brackets, handwriting, marker |
| L | 19.876–20.434 | dark | "you never" | "never." with a blinking bar. | Staccato word |
| M | 20.434–22.42 | paper → cobalt | "see what was taken out, so…" | The same page. The paragraph that was taken out is outlined in red dashes. On "taken" (20.8) it is torn out: it lifts, then flies off, and the page shakes. The hole left behind is cobalt. A white line draws across the hole (21.55). On "so" (22.0) the hole opens to the whole frame (clip, 0.42 s), and the grain and vignette clear: the product world. | Before/after split |
| — | 22.0–25.6 | cobalt | "so we built Elide." | Unchanged s04: the line docks as the mark's stem, the mark draws, and "Elide" slides out on "Elide" (23.1). | |

Truth: the struck sentence (B, E) is the verbatim FY2024 Item 1A sentence. The Note 23 sentence (J) is verbatim from the FY2025 10-K, Item 8, Note 23. The filing dates are the filings' own. The page texture in K/M is real Boeing Item 1A text. The airliner is generic, with no airline marks.

**Texture and marks (seek-safe).**
- Paper and cards: a static, seeded `feTurbulence` fibre tile plus large blotches, multiplied over the ground colour.
- Film grain: two seeded noise tiles (light specks in screen mode, dark specks in multiply). The timeline steps them to a hashed offset 15 times a second (`compositions/grain.html`), under a warm multiply vignette. All of it fades out at 22.0–22.4. The older static grain stays for the whole film, as before.
- Gate weave: each intro scene's frame is stepped ±1.3 px by a hash, 15 times a second.
- Pen loops, pen lines and brushes: generated at build time with a seeded PRNG (`tools/analog.mjs`) and roughened by a fixed-seed displacement filter. The dry brush is a tapered body plus 11 bristle streaks, drawn on through a mask.
- There is no `Math.random`, `Date.now` or CSS animation. The registry's `grain-overlay`, `vignette`, `hw-callout-circle` and `marker-highlight` were installed and read. The grain overlay drives its texture with an infinite CSS animation, so its look was rebuilt as timeline-stepped tiles. The pen loop follows hw-callout-circle's boiled-ellipse idea.

**Captions.** The style follows the ground under most of the group. On paper and amber, ink words sit on a paper pill (`p`, active word crimson). On dark and crimson, warm-white words sit on an ink pill (`k`, amber underline). After 22.0 the r3 rules apply. The position is unchanged (top 935, baseline ≈ 991).

**Flash budget.** Light↔dark cuts are rare and spaced: 1.883 (amber→paper, small), 6.34, 13.63, 19.876 and 20.434. The fast staccato alternates dark with crimson, never with white: at most 3 cuts in any 1 s window.

### Payoff (80.4–93.0), rebuilt

| Time | What happens |
|---|---|
| 80.55 | On the press (s15's own click and ripple, unchanged), a small stopwatch and its count ("0.0 s") start beside Ask Savant. They run in real time through the 0.5 s of silence. |
| 82.2 | Cobalt floods out of the button (as before). The watch grows into a 580 px dial (60 ticks, 0–11, a sweep arc, a needle), and the count grows into the 220 px readout beside it. The count fast-forwards 1.7 → 10.8 s, accelerating (power1.in), with a tick run underneath. ANSWER TIME · SPED UP, "answered from cache" and "423,040 of 423,086 tokens from cache" settle in. |
| 84.06 | On "later" the needle locks on 10.8, and the ring pulses once (mark-lock). |
| 84.3 | The flood folds into the right-hand panel, and the dial, the readout and the token line ride into it. |
| 84.86 | On "pointed" an amber line leaves the needle's tip along the needle, arcs over and lands on "Note 23" in the answer (measured from the laid-out text). |
| 85.18 | The answer card unfurls from the pointer's tip (a circle clip centred on Note 23). The pointer then retracts into Note 23 as its amber highlight lands (85.54). |
| 86.78 / 89.58 | The quote, then the dollar sentence, highlight word by word (unchanged). |
| 89.55–90.38 | "no dollar figure": in the panel, DOLLAR FIGURE FOR THE LAWSUITS, a "$", an empty dashed slot and a waiting cursor. On "figure" a crimson NOT STATED tag slams on. This is true to the answer ("No separate dollar figure is stated for those lawsuits in the latest 10-K"). |
| 92.2 | Push up into s17, as before. |

The s16 slot now starts at 80.4, over s15's last 2.5 s, so the watch can start on the press. Nothing else in s15 changed.

### Sound

`cues.json` has a new `fx` list (time, effect, gain), and `video/tools/master.py` places it:
- the impact on "January";
- paper on each cut to paper;
- the strike on the bar (2.42);
- keys on every typed line;
- presses on the brackets and the staccato cuts;
- the whoosh on the flare (9.6) and on the brush (17.04);
- the tear (20.8);
- the card-spin on the letters assembling;
- an impact on "23";
- the payoff: ticks (82.25), mark-lock (84.06), a whoosh on the pointer, paper on the unfurl, a press and a strike on the dollar field.

The old intro paper cues and the two intro seam whooshes were removed. The master was rebuilt with `master.py bed-f 0`.

**The opening frame.** After the first render, frames 0–0.9 s showed an empty amber card. The card now types a tiny line, THE BOEING COMPANY · ANNUAL REPORT ON FORM 10-K, from frame 0 (0.04–0.66 s, keys), and "January" slams over it at 1.14 s.

**Edges.** In the first render, the shakes and the gate weave let a 1–10 px sliver of the cobalt world show at the frame edge. Every analog ground now carries a 60 px box-shadow of its own colour past the frame, and the snapshots at 1.19 s and 2.52 s are clean.

### r4 render and checks

- `npx hyperframes check --json`: ok, 0 errors. The new warnings are intentional:
  - `line_unread` on the 0.27 s staccato words;
  - `text_below_floor` on the mono tags and the dial numerals;
  - the page texture.
- Snapshots looked at, next to the reference contact sheets:
  - intro: 0.3, 0.5, 1.2, 1.3, 1.6, 2.3, 2.52, 2.7, 2.75, 2.9, 3.5, 4.4, 4.6, 5.6, 6.6, 8.5, 9.75, 9.9, 10.0, 10.8, 10.9, 11.5, 11.8, 12.3, 12.6, 13.0, 14.2, 15.4, 16.5, 16.7, 17.25, 17.3, 17.5, 17.7, 18.9, 20.1, 20.6, 21.0, 21.3, 21.8, 22.05, 22.12, 22.15, 22.3, 22.6, 23.3 and 24.0;
  - payoff: 80.7, 81.8, 82.35, 82.7, 83.4, 84.1, 84.6, 85.0, 85.3, 85.7, 87.6, 90.1, 90.7, 92.0, 92.6 and 93.2.
- Renders:
  - `video/renders/elide-film-review-r4-1080.mp4`: 1920 × 1080, 30 fps, 152.0 s, 328 MB. The heavier boiling grain is the reason it is three times the r3 size.
  - `video/renders/elide-film-review-r4-720.mp4`: 30 MB.
- Contact sheets at 4 fps:
  - `video/renders/elide-film-review-r4-sheet-0-25.jpg`;
  - `video/renders/elide-film-review-r4-sheet-80-93.jpg`.
- Loudness (ebur128 on the render): −15.0 LUFS integrated, −1.6 dBFS peak.
- Flash scan: `video/tools/flashscan.py` on the 1080p render, 4,560 frames at 160 × 90 grey.
  - Big luminance flips (a mean-luma jump over 40/255): 7 in the whole film. They are at 6.37, 13.63, 17.60, 19.90, 20.47, 82.23 and 82.27 s. There are at most **2 in any 1 s window** (limit 3).
  - The dark↔crimson staccato cuts stay under the flip threshold.
  - A→B→A events: 1, at 70.0 s. That is the untouched s14 → s15 push (frame change 7.6 that settles back). r3b gives the identical detection at the same frame, so it was already there and is not a light flash.

## r5 (2026-12-14, after the human approved the r5 storyboards: intro A, pronunciation B)

- Voice: one pronunciation of "Elide" (EE-lide) in p1, p2, p6, p8 by swapping only the word (`video/tools/respell.mjs`, `video/tools/splice.py`); every other word keeps its time to 0.0 ms; p8 starts 0.064 s earlier. STT reads "Elide" in all four lines (before: "allied", "In the lead").
- Lane 1 (0–22 s): Ctrl+F intro A1–A7 and the r2 paper split on sky, no cobalt cover. Lane 2 (22 s–end + subtitles): plain lower subtitles hidden in 11 ranges, no stopwatch by Ask Savant, air swell at 81.75 (no flood slam, no 84.06 lock hit), one-accent style pass over 22 inventory rows.
- Parent review of the merged render found 3 framing faults, fixed in d17caa1: page text under the subtitle at 12.4 s; the browser's bottom edge on the subtitle line (0–17.5 s); the cost beat top-heavy (92–106 s).
- Final render `video/renders/elide-film-review-r5-1080.mp4` (+720p): 152.0 s, −15.0 LUFS, −1.7 dBFS peak. Flash scan: big luma flips only at the intended cuts (6.37, 82.23, 82.27; ≤2 per second); one A-B-A event at 12.37 s is the blank gap in the blurred 9/9 scroll (mean luma 240→245/255), not a flash.
- Proof: `video/storyboard/r5/proof/final/` (changed-beats.jpg, contact-1fps.jpg, at-*.jpg from the render, three clips).

## r5b (2026-12-15): voice joins

- Human note: at ~27 s "and Elide" sounded like "Elide". Cause: the r5 splice trusted the alignment file's times (up to 150 ms off) and cut inside "and", leaving ~60 ms of it. Same fault, smaller, in "built Elide" (23 s), "And Elide" (1:52) and "Elide is" (2:23).
- Fix: `splice.py` now swaps whole phrases, only cuts in silence (it stops if a cut is above -55 dBFS), and never stretches. Later words checked by cross-correlation against the approved takes.
- Also: `master.py` read a timeline copy that missed the outro's 64 ms shift; both copies now match.
- Picture stream is byte-identical to r5; -15.0 LUFS, -1.6 dBFS. Speech-to-text hears "and" in r5 too, so it is not evidence here; a human ear is.

## r5c (2026-12-15): full render

- Company names 54 -> 46 px ("Supermicro" touched its card edge); filing text fades in during the 3.4 s pull-back.
- Check: 0 errors. 152.0 s, 4560 frames, -15.0 LUFS, -1.7 dBFS. Audio matches r5b at 5 sampled points (0 ms, corr > 0.999). Flash scan: at most 2 big flips in any second; the 12.367 s event is the blurred scroll.
- Frames: `video/storyboard/r5/proof/final/r5c-beats.jpg`.
