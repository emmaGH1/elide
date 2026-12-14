# Elide launch film: plan v2

> Replaces the scrapped 90 s, nine-beat board. Built with `motion-library` (motionlib.lol) from two breakdowns. Reference B is the main inspiration and gives the structure; reference A gives the pacing of one line per beat. Nothing is rendered until the human approves this plan at `GATE film`.

## What the references taught us (measured)

| | Ref B (main) | Ref A |
|---|---|---|
| Length | 36 s film (30 s breakdown clip) | 70.6 s |
| Structure | Problem 7 s → Use case 20 s → Benefits 4 s → Outro 5 s | Intro → features one by one → card → logo |
| Grounds | Soft lime gradient with a faint dot grid, then a dark dotted ground for the product | White, black and orange, alternating |
| UI | Pieces float on the ground with no frame, window chrome or border, cropped big (an input pill, an Approve chip, a result page) | Cards and chips float on the ground |
| Type | One huge blurred word opens it; then one short sentence with an inline icon; the logo types itself in | One short line per beat, inline chips |
| Cuts and sound | 6 of 7 cuts land on an audio hit (86% vs 34% chance): **cut to the music** | 108 BPM bed, 4 of 8 cuts on hits |
| Accent | Lime only | Orange only |

**Rules we take from this:** no frames, borders or capsules around anything; one accent (Elide cobalt); one idea per beat; the sound is chosen first and every cut and hero action lands on the beat grid.

## Order of work (sound first)

1. **Music first.** Pick the track, measure the tempo with `beat_grid.py`, and author every scene in whole bars.
2. **Voice second.** ElevenLabs `eleven_v4` reads the script below. Line breaks sit on bar lines, so each sentence starts on a downbeat.
3. **Subtitles from ElevenLabs.** Word timing comes from ElevenLabs' own timestamps, never from our guesses.
4. **Picture last,** built to that grid. UI is rebuilt in HTML from the live app's own components and fonts (Mona Sans and Spectral), rendered with HyperFrames.

## Structure (about 43 s, 19 bars at about 105 BPM, final grid set by the chosen track)

| Part | Bars | Time | Ground |
|---|---|---|---|
| Problem | 1–4 | 0:00–0:09 | White, faint grain and dot grid |
| Use case | 5–14 | 0:09–0:32 | Ink `#0A1020` with a dot grid; floods to cobalt at the payoff |
| Benefits | 15–16 | 0:32–0:37 | White |
| Outro | 17–19 | 0:37–0:43 | White, logo |

## Beats

| # | Bars | What you see (no frames, pieces float on the ground) | Voice | Sound on the hit |
|---|---|---|---|---|
| P1 | 1 | Hook: a Boeing risk-factor sentence fills the frame in Spectral. Elide's delete mark (the logo stroke) winds back, then strikes through it in one move, overshoots and settles. | (none: music and the strike) | Pen swish into a low thump on beat 1 of bar 2 |
| P2 | 2 | The struck sentence shrinks into a line of type as an inline glyph: "Companies don't lie. They just **[mark]** stop saying it." | "Companies rarely lie in their annual reports. They just stop saying things." | Soft tick as the glyph docks |
| P3 | 3–4 | "What if one AI read **every page** they filed?" Five real 10-K cover pages (FY2021–FY2025, from SEC EDGAR) orbit the sentence, then the delete stroke draws itself into the **Elide** wordmark. | "What if one AI read every page they ever filed?" | Swish per page, pop as the wordmark locks |
| U1 | 5–6 | Cut to ink on the downbeat. The real ticker pill alone, big: "BA" types in, the cursor clicks the cobalt **Run the audit** button. | "Type a ticker." | Real key press per letter (music dips), click on the downbeat |
| U2 | 7–8 | Five filing stacks (2.03 MB) pour into one point. The token count runs to **423,050**, then a **0% trimmed** chip lands beside it. | "Elide sends five complete 10-Ks to SubQ Savant. Four hundred thousand tokens. Nothing trimmed." | Whoosh in, thunk and pop as the count lands |
| U3 | 9–10 | The real deleted-risk card, cropped big, no border: Boeing's customer-financing warning in Spectral, struck through. "Last printed FY2024. Gone in FY2025." | "Boeing dropped this warning in January." | Pen strike |
| U4 | 11–12 | **Payoff.** 0.4 s of silence, then the ground floods cobalt and the footnote rises: "Still in the footnotes. Note 15: **$15,229M**." The number counts up. | "But the money is still in the footnotes. Fifteen billion dollars of it." | Silence, then a low hit (the biggest of the film) |
| U5 | 13–14 | Two numbers side by side on cobalt: **$0.04** on Savant against **$1.10** on a dense model for the same tokens. A small "moved, not deleted" chip drifts past, to show Elide separates the two. | "The whole read cost four cents." | Tick on each number |
| B1 | 15–16 | White. A loose wall of real results from five companies (BA, NVDA, TSLA, SMCI, META): headlines and struck quotes floating, no cards. Line: "15 of 15 deleted quotes verified against SEC filings." | "Fifteen of fifteen deleted warnings, checked against the SEC." | Soft pops staggered on the beat |
| O1 | 17–19 | The delete stroke draws the Elide mark, then the wordmark, then **elide-sec.vercel.app** and "Built on SubQ Savant". Held for 2 bars. | "Elide. Read everything." | Swell on the stroke, thunk on the lock, music resolves |

Every number above is from a real live run (`evidence/runs/BA-2026-12-13.json`) or the SEC baseline check (`evidence/baseline-verification.json`).

## Script (77 words, about 30 s of speech inside 43 s)

> Companies rarely lie in their annual reports. They just stop saying things.
> What if one AI read every page they ever filed?
> Type a ticker.
> Elide sends five complete 10-Ks to SubQ Savant. Four hundred thousand tokens. Nothing trimmed.
> Boeing dropped this warning in January.
> But the money is still in the footnotes. Fifteen billion dollars of it.
> The whole read cost four cents.
> Fifteen of fifteen deleted warnings, checked against the SEC.
> Elide. Read everything.

## Subtitles

- **Timing:** from ElevenLabs. The voice is generated with `/with-timestamps`, or the final mix is run through ElevenLabs speech-to-text for word times and an SRT. That SRT is also uploaded to X as the caption track.
- **Look: no box, pill or capsule.** Mona Sans 600, 44 px at 1080p, centred at 84% of frame height, 3–5 words per line, one line at a time.
- **Active word:**
  - On white: words not yet spoken are ink at 35%, spoken words are full ink, and the word being said turns cobalt.
  - On ink or cobalt: the same, in white, with the active word fully white plus a 2 px cobalt-light underline.
- Lines change on phrase breaks, never mid-phrase, and never overlap a moving element (safe zone checked per scene).

## Sound

- **Music:** chosen first (see the decision below). Mixed to about −15 LUFS, peak −1.5 dBTP. Ducked about 45% under typing and under the voice.
- **Effects:** a real recording for each visible cause. Key presses (varied takes), a mouse click, a pen strike, low thumps on three hero hits only (P1 strike, U4 payoff, O1 lock), and one real silence before U4.

## Decisions needed from the human

1. **Approve this structure and script** (gate below).
2. **Music:**
   - (a) Generate a 45 s track with ElevenLabs Music on your Creator plan: about 105 BPM, minimal, warm, light percussion, with a drop at bar 11. This uses plan credits, not money.
   - (b) Send a track you like.
   - (c) I shortlist two or three royalty-free tracks for you to hear.
3. **Voice:** your cloned voice ("My voice"), or a stock ElevenLabs narrator (I'll send 2–3 short samples).
