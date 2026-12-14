# Elide launch film: plan v4, one take (about 2:20)

> Built with `motion-library` (motionlib.lol). Reference B gives the structure (Problem → Use case → Benefits → Outro) and the frameless, one-accent look. The article's rule comes first: lock the sound, then cut the picture to it. v4 answers the review of v3: the hook was weak, the camera stopped, keyframes didn't overlap, and text arrived as paragraphs. Nothing is rendered until the human approves at `GATE film`.
>
> Board: `docs/storyboard/storyboard-sheet.png` (12 keyframes plus the camera path). Stills: `docs/storyboard/stills/frame-01..12.png`. Source: `docs/storyboard/storyboard.html`.

## The four rules this cut follows

1. **The camera moves from the first frame to the last.** One continuous take: no cuts, no holds. Even the payoff's "breath" is a slow creep, and the last frame is still drifting.
2. **Keyframes overlap.** Every seam is a move of at least 20 frames where the outgoing and incoming pictures are on screen together, for example:
   - through the stroke's loop;
   - the 0 sinking into the ground while BA types;
   - the pill whipping over the lens;
   - a whip along a layer;
   - a flood from a line of text;
   - drop and rise.

   The stills are drawn mid-move on purpose.
3. **No paragraphs.** On screen: 1–4 words at a time, one word or phrase per beat, arriving at different depths and passing the lens. Real filing text is only ever the ground or texture, except the two sentences the story is about.
4. **Premium transitions.** Each transition is made from something already in the scene: the stroke, the 0, the pill, the strata, the flood, the receipt's torn edge. Motion blur and depth of field are on throughout. There are no wipes, fades or slides.

## One world

Everything happens in the world from the site's hero: **a cobalt sky over a landscape made of 10-K words**.
- **Above the ground** is the surface of the filing, what a reader sees.
- **Below the ground** are the five annual reports, stacked like strata: newest (FY2025) on top, FY2021 at the bottom.
- **A deleted warning** is a line that runs through the old layers and stops before the top one.
- **The footnotes** are at the far end of the top layer.

The camera skims the surface, dives through the struck line into the strata, travels along them to Note 23, comes back up, and pulls out to the site's own hero shot. The camera path is drawn on the sheet.

## The hook (new, and SEC-verified)

**What's on screen**
- The real Boeing FY2024 risk-factor sentence: *"Multiple legal actions were initiated as a result of the January 5, 2024, Alaska Airlines Flight 1282 accident."*
- It is struck on the first downbeat, with "Boeing / deleted / this." flying past the lens one word per beat.

**Voiceover:** "In January, Boeing deleted this warning. The lawsuits behind it are still pending."

**Why this is true**
- The sentence is in the FY2024 10-K and absent from the FY2025 10-K (filed 2026-01-30, accession `0001628280-26-004357`). `evidence/baseline-verification.json` confirms it as an exact quote, absent from the latest filing.
- The FY2025 10-K, **Note 23, Legal Proceedings, p. 114**, still says: *"Multiple investigations and legal actions, including securities lawsuits, were also initiated as a result of the January 2024 737-9 door plug accident. Given the status of these legal actions and investigations, we cannot reasonably estimate a range of loss…"* (read from sec.gov on 2026-12-14).
- The Item 1A section still mentions the door plug accident in a production context. What was deleted is the specific legal-actions warning. The film says "this warning" and shows that exact sentence.

**Changed from v3**
- v3's "$15,229M in footnotes" came from one run and is not in the saved BA run or the SEC check. It is dropped.
- Note 23's $244M fine and $445M fund belong to the 2018–19 MAX accidents, not to Flight 1282. The film does not tie them to the door plug, even though one Savant run's summary did.

## Beats (time is approximate; the final grid comes from the track)

| # | Time | Camera move | What you see | Seam out (overlap) |
|---|---|---|---|---|
| F1 | 0:00 | **Hook.** Skims forward low over the 10-K ground, already moving on frame 1, slight roll | The FY2024 sentence lifts off the ground; the stroke strikes it on the first downbeat (wind-up, strike, overshoot, settle). *Boeing / deleted / this.* | The stroke's loop swings at the lens; the camera goes through it (24f) |
| F2 | 0:06 | Cranes up and spirals out through the loop | The gap the sentence left in the ground. *Still pending.* | The loop wipes off top left as the search pill drops in (20f) |
| F3 | 0:12 | Tilts up, slow push | A search of the FY2025 10-K for "Alaska Airlines Flight 1282": the **0** lands on the beat and squashes. *0 results* | The 0 sinks into the ground; the query clears and BA types into the same pill |
| F4 | 0:20 | Orbits 15° round the pill | The real app input: BA, then **Run the audit** clicks on the downbeat. *Any US ticker.* | The pill whips over the lens as the camera dives |
| F5 | 0:27 | **Dive:** the struck line opens into a slit and the camera falls through | Five real filings below as strata, newest on top. The token count starts and stays pinned to the camera | Layers pass the lens |
| F6 | 0:36 | Descends through the strata | **423,050** lands with overshoot. *0% trimmed · 1 call to SubQ Savant* | Settles level with FY2024; the count slides off as the headline arrives |
| F7 | 0:46 | Slow truck right along the layers | The sentence printed in FY2024 and gone from FY2025, where it is struck. *Boeing quietly dropped / 3 risk warnings.* | Whips along FY2025 to the back of the filing |
| F8 | 0:58 | **Payoff.** The whip slows to a creep; 0.5 s of real silence | The twin sentence in **Note 23, p. 114** lights amber. Cobalt floods out from it on the biggest hit. *Still in Note 23.* | Tilts down out of the flood |
| F9 | 1:12 | Tilts down, following the paper | A moved warning slides aside, labelled *Moved, not deleted*. The real receipt prints: **$0.045** against **$1.12** (estimated) on Claude Haiku 5.5. *4.5 cents.* | Past the receipt's torn edge into the dark (20f) |
| F10 | 1:24 | **The turn.** Dollies through ink | The real fail-closed state: Savant blocked, nothing shown, and the stroke draws back. *Nothing shown. / Not a guess.* | Drop and rise: the ink falls away as the camera climbs to the sky |
| F11 | 1:38 | Rises to a high top-down crane | The 15 real struck lines from BA, NVDA, TSLA, SMCI and META on the ground. *15/15* found in earlier SEC filings, then *0/15* by searching the latest filing, then *$0.16* for all five against *$4.82–$7.16* on dense models | The strikes lift off the ground and fly up |
| F12 | 2:06 | Long pull back to the site's own hero shot | The strikes become the dele mark; **Elide** types; **elide-sec.vercel.app** and "Built on SubQ Savant" hold for two bars. Still drifting on the last frame | End |

## Voice script (founder read, about 300 words, about 1:55 of speech in 2:20)

The voice reads it the way a founder would explain their own project in a demo: full sentences, one steady tone, no conversational swings and no clipped two- or three-word lines. The short words belong on screen as kinetic type, not in the voice.

> **F1–F3:** In January, Boeing dropped a warning from the risk factors in its annual report, the one about the lawsuits that followed the Alaska Airlines Flight 1282 accident. Those lawsuits didn't go away. They're still listed in Note 23 of the same filing. If you only read the latest report, you never see what was taken out, so we built Elide.
>
> **F4–F6:** You type in any US ticker, and Elide pulls that company's last five annual reports straight from the SEC, every page and every footnote, and hands all of it to SubQ Savant in a single call. For Boeing that's four hundred and twenty-three thousand tokens, with nothing trimmed and nothing chunked.
>
> **F7:** Because Savant reads every year side by side, it can tell when a warning was printed year after year and then quietly disappeared. Boeing dropped three this year, and this one was last printed in its 2024 report.
>
> **F8:** Then it checks the back of the filing. Note 23 still describes the investigations and securities lawsuits from the door plug accident, and in Boeing's own words, it cannot reasonably estimate a range of loss.
>
> **F9:** When a warning was only moved or reworded, Elide tells you that too, so you're not chasing false alarms. The whole read cost about four and a half cents.
>
> **F10:** And if Savant can't finish a read, Elide shows you nothing, rather than a partial answer or a guess.
>
> **F11:** We ran it on Boeing, Nvidia, Tesla, Supermicro and Meta. It found fifteen deleted warnings, and every one checks out against the earlier SEC filings. Searching the latest filings finds none of them. All five audits together cost sixteen cents.
>
> **F12:** Elide is live now at elide-sec dot vercel dot app. Try it on a company you own.

### Voice settings (locked, so the tone never drifts)

- **Voice and model:** Anne (`nGEQDWp629ZOfm5BWYUs`), `eleven_v4`, through the ElevenLabs API `text-to-speech/{voice}/with-timestamps`, so every character comes back with its timing.
- **Settings:**
  - stability 0.85, so the delivery stays even and doesn't swing like a conversation;
  - style 0;
  - similarity 0.8;
  - speaker boost on;
  - speed 1.06, about 158 words a minute;
  - a fixed seed.
- **No audio tags.** No `[pause]` or emotion tags; punctuation sets the pauses.
- **Takes:** one take per paragraph above. `previous_text` and `next_text` are passed each time so the takes join in one continuous read, and the same settings are used every time.
- **Approved sample:** the F1–F3 paragraph, `docs/storyboard/audio/voice-sample-20s.mp3` (22.8 s), with its timings in `voice-sample-20s.alignment.json`.

## Where every number comes from

- **423,050 tokens, 0% trimmed, 1 call; $0.045 cold against a $1.12 Haiku estimate:** the live J2 run in `evidence/status/J2-savant-live.json`. The film's run is recorded fresh, and the receipt shown is that run's own.
- **3 deleted warnings, including Flight 1282:** the saved live run `chatcmpl-mxmbnzd0_wykliv` from Dec 13 (`public/saved-runs/BA.json`, `evidence/runs/BA-2026-12-13.json`). Findings vary between runs, so the film labels whichever run it shows, with its date and run ID.
- **15/15, 0/15, $0.1609, $4.82–$7.16:** `evidence/baseline-verification.json`.
- **Any speed-up** is labelled on screen, for example "61 s run, shown 6×".

## Subtitles

- **Timing:** ElevenLabs word timestamps. The same SRT is uploaded to X.
- **Look:** no box. Mona Sans 600, 42 px, centred at 90% of frame height, 3–6 words per line.
- **Colours:**
  - On a light ground: words not yet said are ink at 34%, said words are ink, and the active word is cobalt.
  - On cobalt or ink: the same in white, and the active word gets a light-cobalt underline.
- **Kinetic words** are the 1–4 key words of the line, placed in the scene. They never repeat the whole subtitle.

## Sound (locked before any picture)

- **Music** is picked first. Its tempo grid sets every move: each seam lands on a downbeat.
- **Mix:** about −15 LUFS, −1.5 dBTP, ducked under the voice.
- **Hero hits on real sound (4):**
  - F1 strike: pen swish into a low thump;
  - F3, the 0 landing;
  - F8 flood, after 0.5 s of true silence;
  - F12 mark lock.
- **Foley** for each visible cause: keys for BA, the click, paper for the strata, the receipt printer.

## Build (after approval)

1. Music, then the beat grid.
2. Voice line by line, then the timestamps and subtitles.
3. Record the real app with Playwright at 4K: a live BA run and the fail-closed state.
4. Build the world in HyperFrames:
   - Three.js for the ground and the strata, with real 10-K text as textures;
   - GSAP for the camera on one timeline;
   - real app pieces composited into the sky.
5. A cold test with someone who hasn't seen it, on mute, over F1–F8.

## Decided by the human (2026-12-14)

- **Voice:** "Anne - Youthful & Warm", from the ElevenLabs library (`nGEQDWp629ZOfm5BWYUs`; young American, upbeat, narration). Added to the account as "Anne (Elide film)", model `eleven_v4`.
  - First sample (`voice-sample-hook.mp3`, 6.5 s): rejected. Too conversational, with clipped lines. The founder-read sample `voice-sample-20s.mp3` replaces it.
  - It came back with word timestamps. The subtitle builder must drop bracketed direction tags such as `[short pause]`, which come back as "words".
- **Music and sound effects:** ElevenLabs (Music and Sound Effects) through the ElevenLabs MCP, on Creator plan credits, not money.
  - Music is generated first, to the final beat map, and every cut is placed on its grid.
  - Effects are one take per cue: pen strike, the 0 landing, keys, click, paper layers, receipt printer, whooshes on camera moves, and the flood hit.

## Still open

1. **Approve the board** (`GATE film`): v4 as is, or `no` for v5. v5 means more real UI, the stroke as the thread through every scene, the follow-up question and the proof card added, and about 20 beats.
