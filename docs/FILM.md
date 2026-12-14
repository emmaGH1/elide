# Elide launch film: plan v3 (about 2:25)

> Built with `motion-library` (motionlib.lol) from two breakdowns. Reference B is the main inspiration and gives the look and the structure; reference A gives the pacing of one line per beat. This is the length the judges need: the contest rules set no limit, and our demo playbook aims for 90–180 s because judges decide in the first two minutes. Nothing is rendered until the human approves this plan at `GATE film`.

## Why 2:25 and not 45 s

Ref B is a 36 s ad for a product people already know. Our film has to do three jobs:

1. Make someone want it. This is the Most Viral post.
2. Prove it works live. This is the Grand Prize and Document Intelligence judging.
3. Show it against a baseline.

The first 20 s still work as a hook on their own for anyone who scrolls away. The rest is the proof the judges score.

## What the references taught us (measured)

| | Ref B (main) | Ref A |
|---|---|---|
| Length | 36 s film | 70.6 s |
| Structure | Problem 7 s → Use case 20 s → Benefits 4 s → Outro 5 s | Intro → features one by one → card → logo |
| Grounds | Soft gradient with a faint dot grid, then a dark dotted ground for the product | White, black and orange, alternating |
| UI | Pieces float on the ground with no frame, window chrome or border, cropped big | Cards and chips float on the ground |
| Type | A huge blurred word opens it; one short sentence with an inline icon; the logo types itself in | One short line per beat, inline chips |
| Cuts and sound | 6 of 7 cuts land on an audio hit (86% vs 34% chance): **cut to the music** | 108 BPM bed |
| Accent | One colour (lime) | One colour (orange) |

**Rules we take from this:**
- No frames, borders or capsules around anything.
- One accent colour: Elide cobalt.
- One idea per beat.
- Sound is chosen first, and every cut and hero action lands on the beat grid.
- Real app footage, cropped tight to the piece that matters, floating on the ground.

## Order of work (sound first)

1. **Music first.** Pick the track, measure its tempo with `beat_grid.py`, and author every scene in whole bars.
2. **Voice.** ElevenLabs `eleven_v4`, generated one line at a time so each line starts on a downbeat.
3. **Subtitles from ElevenLabs.** Word timing comes from ElevenLabs' timestamps.
4. **Picture.**
   - The real app at `elide-sec.vercel.app` is recorded with Playwright at 4K: a real BA run and the real fail-closed state.
   - The pieces are cropped from that recording; motion graphics are built in HTML with the app's fonts.
   - It is all assembled in HyperFrames.
   - Any speed-up is labelled on screen, for example "40 s run, shown 4x".

## Structure (about 2:25, at about 105 BPM; the final grid comes from the chosen track)

| Part | Time | Job | Ground |
|---|---|---|---|
| Problem | 0:00–0:20 | The hook, plus why search tools miss deletions | White, faint grain |
| Use case | 0:20–1:35 | The live Boeing run, start to payoff | Ink with a dot grid; floods to cobalt at the payoff |
| The turn | 1:35–1:50 | What happens when Savant can't finish | Ink |
| Benefits | 1:50–2:12 | The baseline across five companies | White |
| Outro | 2:12–2:25 | The link to try | White, logo |

## Beats

| # | Time | What you see (no frames; pieces float on the ground) | Voice |
|---|---|---|---|
| P1 | 0:00–0:04 | **Hook.** A Boeing risk-factor sentence fills the frame in Spectral. The delete mark (the Elide logo stroke) winds back, then strikes through it in one move. Pen swish into a low thump. | (music and the strike only) |
| P2 | 0:04–0:10 | The struck sentence shrinks into a line of type as an inline glyph. | "Companies rarely lie in their annual reports. They just stop saying things." |
| P3 | 0:10–0:15 | The struck sentence sinks down the page into a footnote table, where a dollar figure stays lit. This sets up the payoff. | "A warning vanishes from page one. The money behind it often doesn't." |
| P4 | 0:15–0:20 | A search box over the latest 10-K, searching the deleted sentence: **0 results**. The delete stroke then writes **Elide**. | "Search the latest filing and you'll never find what was removed." |
| U1 | 0:20–0:27 | Real app: the ticker pill alone, big. "BA" types in with real keys, and the cursor clicks **Run the audit** on the downbeat. | "So Elide reads all of them. Type any US ticker." |
| U2 | 0:27–0:40 | Five real filings (FY2021–FY2025, SEC EDGAR) pour into one point. The count runs to **423,050 tokens**, then **0% trimmed** lands. | "Elide pulls the last five annual reports from the SEC, every page and every footnote, and gives them all to SubQ Savant in one call. Four hundred thousand tokens. Nothing trimmed. Nothing chunked." |
| U3 | 0:40–0:48 | The real progress lines from the run drift up, with the real timer. Labelled "48 s run, shown faster". | "Savant reads it all at once, every year's risks against every footnote." |
| U4 | 0:48–1:00 | Real result headline: "Boeing quietly dropped 3 risk warnings." Then the customer-financing card, cropped big: the quote in Spectral, struck through. "Last printed FY2024. Gone in FY2025." | "Boeing dropped three warnings. This one was printed every year through 2024, then gone in January." |
| U5 | 1:00–1:14 | **Payoff.** 0.4 s of silence. The ground floods cobalt and the footnote rises from where P3 left it: Note 15, **$15,229M** in financing commitments, then **$11,904M** of it to customers below investment grade. | "But the exposure is still there, in the footnotes. Fifteen billion dollars in financing commitments, twelve billion of it to customers below investment grade." |
| U6 | 1:14–1:24 | A warning that only moved gets the real **"Moved, not deleted"** label and slides aside. | "And when a warning only moved, Elide says so instead of crying wolf." |
| U7 | 1:24–1:35 | The real receipt, two numbers: **$0.04** on Savant against **$1.10** on Claude Haiku 5.5 for the same tokens. Then a follow-up question answered from the same read. | "The whole read cost four cents. Follow-up questions reuse it, for almost nothing." |
| T1 | 1:35–1:50 | **The turn.** The real fail-closed state: Savant blocked, "The audit stopped. Nothing was shown." Zero result cards. | "And if Savant can't finish, Elide shows you nothing rather than a guess." |
| B1 | 1:50–2:02 | White. A loose wall of real results from BA, NVDA, TSLA, SMCI and META: headlines and struck quotes floating. The counts land: **15 of 15** deleted quotes found in earlier SEC filings; **0 of 15** findable in the latest filing alone. | "Across five companies: fifteen deleted warnings, every one confirmed in the SEC record. A search of the latest filing finds none of them." |
| B2 | 2:02–2:12 | Two numbers: **25 filings, 2.3 million tokens, $0.16** on Savant, against **$4.82–$7.16** on dense models. | "All five audits together cost sixteen cents." |
| O1 | 2:12–2:25 | The delete stroke draws the Elide mark, then the wordmark, then **elide-sec.vercel.app** and "Built on SubQ Savant". Held. | "Elide. Read everything. Try any ticker at elide-sec dot vercel dot app." |

Every number is from a real live run (`evidence/runs/*.json`) or the SEC check (`evidence/baseline-verification.json`).

## Script (about 230 words, about 1:40 of speech in 2:25, with room for music and silence)

> Companies rarely lie in their annual reports. They just stop saying things.
> A warning vanishes from page one. The money behind it often doesn't.
> Search the latest filing and you'll never find what was removed.
> So Elide reads all of them. Type any US ticker.
> Elide pulls the last five annual reports from the SEC, every page and every footnote, and gives them all to SubQ Savant in one call. Four hundred thousand tokens. Nothing trimmed. Nothing chunked.
> Savant reads it all at once, every year's risks against every footnote.
> Boeing dropped three warnings. This one was printed every year through 2024, then gone in January.
> But the exposure is still there, in the footnotes. Fifteen billion dollars in financing commitments, twelve billion of it to customers below investment grade.
> And when a warning only moved, Elide says so instead of crying wolf.
> The whole read cost four cents. Follow-up questions reuse it, for almost nothing.
> And if Savant can't finish, Elide shows you nothing rather than a guess.
> Across five companies: fifteen deleted warnings, every one confirmed in the SEC record. A search of the latest filing finds none of them.
> All five audits together cost sixteen cents.
> Elide. Read everything. Try any ticker at elide-sec dot vercel dot app.

## Subtitles

- **Timing:** from ElevenLabs' word timestamps. The SRT is also uploaded to X as the caption track.
- **Look: no box, pill or capsule.** Mona Sans 600, 44 px at 1080p, centred at 84% of frame height, 3–5 words per line, one line at a time.
- **Active word:**
  - On white: words not yet said are ink at 35%, said words are full ink, and the word being said turns cobalt.
  - On ink or cobalt: the same in white, with the active word fully white plus a 2 px light-cobalt underline.
- Lines change on phrase breaks and never overlap a moving element.

## Sound

- **Music:** chosen first. About −15 LUFS, peak −1.5 dBTP, ducked about 45% under typing and the voice.
- **Effects:** a real recording for each visible cause: key presses (varied takes), a click, the pen strike. Low thumps on three hero hits only (P1 strike, U5 payoff, O1 lock), with one real silence before U5.

## X post

The full 2:25 goes in the post; X Premium allows it. The first 20 s stand alone as the hook. The cold test (a fresh viewer, muted) runs on U4–U5 before the human sees the cut.

## Decisions needed from the human

1. **Approve this structure and script** (gate below).
2. **Music:**
   - (a) Generate a 2:30 track with ElevenLabs Music on your Creator plan (credits, not money).
   - (b) Send a track you like.
   - (c) I shortlist two or three royalty-free tracks for you to hear.
3. **Voice:** your cloned voice, or a stock ElevenLabs narrator (I'll send 2–3 short samples).
