# Elide launch film: plan v5, one take, 21 beats (about 2:20)

> Built with `motion-library` (motionlib.lol). Reference B gives the structure (Problem → Use case → Benefits → Outro) and the frameless, one-accent look. Reference A (Based V3) gives the product discipline: real UI as the hero of every feature beat, small type with one big word per section, a brand line that threads through the scenes, a sources moment, a full-frame button press, the product's physical object, and a new idea every 4–7 s. The article's rule comes first: lock the sound, then cut the picture to it. Nothing is rendered until the human approves at `GATE film`.
>
> Board: `docs/storyboard/storyboard-sheet.png` (21 keyframes plus the camera path). Stills: `docs/storyboard/stills/frame-01..21.png`. Source: `docs/storyboard/storyboard.html`. Real UI captures: `docs/storyboard/ui/live/` (live BA run on production, 2026-12-14, run `chatcmpl-mxmwuz41_si3xpt`).

## What changed from v4 (the human said no to v4)

- **Real product in every use-case beat:**
  - the site's input;
  - the progress view;
  - the result heading;
  - the three deleted-risk cards;
  - Moved, not deleted;
  - the follow-up box and its answer;
  - the receipt;
  - the proof card.

  All are captures from one live run. The strata diagram is gone.
- **Two features added:** the cached follow-up question (beats 15–16) and the proof card as a 3D object (18).
- **The delete stroke is the thread.** It strikes the hook, then runs on to Note 23, draws the mark, becomes the branches to the five SEC filings, merges into one call, becomes the progress bar, strikes the card's quote, draws back on "Moved", and ends as the logo.
- **Type is quieter.** One big word per section ("deleted", "0", "Run the audit", "15/15"); everything else is 54 px or smaller.
- **Pace:** 21 beats, about 6–7 s each, instead of 12 at about 12 s.
- **The payoff is now honest to how Savant behaves.** Findings vary between runs: the Dec 13 run listed the Flight 1282 deletion, and the Dec 14 run listed Spirit, customer financing and COVID-19. So the hook is the SEC fact, and the payoff is the real follow-up. We asked that same run where the latest 10-K still mentions the Flight 1282 lawsuits, and it answered from cache in 10.3 s, quoting Note 23.

## The four rules this cut follows

1. **The camera moves from the first frame to the last.** One continuous take: no cuts, no holds. The payoff's "breath" is a slow creep, and the last frame is still drifting.
2. **Keyframes overlap.** Every seam is a move of at least 20 frames where the outgoing and incoming pictures are on screen together. The stills are drawn mid-move.
3. **No paragraphs on screen.** One big word per section, small labels, and real UI. The voice carries the sentences; the subtitles show them.
4. **Premium transitions, made from scene elements:**
   - the stroke and its loop;
   - the 0;
   - the chip into the input;
   - the button's ripple into the thread;
   - the thread into the progress bar;
   - cards in depth;
   - the flood;
   - the receipt;
   - the card spinning out.

   Motion blur and depth of field are on throughout.

## One world

The site's own world, **a cobalt sky over a landscape of 10-K words**, holds the problem and the outro. The real app sits on white and surface-grey for the product, and on ink for the failure case. Grounds change by section (cobalt, white, ink, white, cobalt), and each change is a move.

## The hook (SEC-verified)

- **On screen:** the real Boeing FY2024 risk-factor sentence, *"Multiple legal actions were initiated as a result of the January 5, 2024, Alaska Airlines Flight 1282 accident."*, struck on the first downbeat.
- **In the record:**
  - The sentence is absent from the FY2025 10-K (filed 2026-01-30, `0001628280-26-004357`); `evidence/baseline-verification.json` confirms the exact quote.
  - Note 23, Legal Proceedings, p. 114 still says: *"Multiple investigations and legal actions, including securities lawsuits, were also initiated as a result of the January 2024 737-9 door plug accident. Given the status of these legal actions and investigations, we cannot reasonably estimate a range of loss…"* (read from sec.gov on 2026-12-14).
- **Wording:** the voice says "dropped a warning from the risk factors", because Item 1A still mentions the accident in a production context.
- **Not used:**
  - v3's $15,229M figure;
  - Note 23's $244M fine and $445M fund, which belong to the 2018–19 MAX accidents.

## Beats (time is approximate; the final grid comes from the track)

| # | Time | Camera | What you see (real = captured from the live app) | Seam out |
|---|---|---|---|---|
| 01 | 0:00 | **Hook.** Skim low over the 10-K ground | The FY2024 sentence struck on the first downbeat. One big word: *deleted* | Through the stroke's loop |
| 02 | 0:07 | Spiral out; the stroke runs on as a thread | It drops onto the real Note 23 page, sentence in amber. *Still in Note 23* | The page tips away as the search pill drops in |
| 03 | 0:13 | Tilt up, slow push | Search the FY2025 risk factors for Flight 1282: **0** lands on the beat | The 0 sinks into the ground |
| 04 | 0:18 | Drift | The stroke draws the mark; *Elide* types in | Mark slides left as the chip rolls in |
| 05 | 0:22 | Lateral glide | *Audit any company*: the chip rolls through Nvidia, Boeing and Tesla, and lands on Boeing | The chip flies into the real input |
| 06 | 0:25 | Push into the real site | Real: BA in the input; the cursor goes to Run the audit | Push into the button |
| 07 | 0:28 | Hero press, full frame | **Run the audit** squashes on the downbeat, with a ripple | The ripple becomes the thread |
| 08 | 0:31 | Truck along the thread | It branches to the five real filings with their SEC accession numbers | Branches fold into one |
| 09 | 0:37 | Follow the merge | Five lines, one call to SubQ Savant; the count ticks to **423,050** | The line becomes the progress bar |
| 10 | 0:43 | Settle | Real progress view, clock running. Labelled "57 s run, shown 4×" | The view lifts as the result arrives |
| 11 | 0:50 | Rise | Real heading: *Boeing quietly dropped 3 risk warnings.* | Push into the first card |
| 12 | 0:55 | Slow truck | Real card (customer financing), cropped big; the stroke strikes the removed quote | Pull back into depth |
| 13 | 1:02 | Parallax | The three real cards pass the lens | Card 3 slides into Moved |
| 14 | 1:07 | Drift | Real *Moved, not deleted* panel; a strike draws back | Tilt down |
| 15 | 1:13 | Tilt down | Real follow-up box: the hook's question, typed | The answer pushes up |
| 16 | 1:20 | **Payoff.** Creep, 0.5 s of silence | The real answer quotes Note 23 (amber); cobalt floods: *10.3 s, from cache* (422,912 of 423,093 tokens) | Flood rolls up |
| 17 | 1:27 | Tilt down the paper | Real receipt prints: **$0.0440**; Claude Haiku 5.5 $1.0993, 25× more | The proof card lifts off |
| 18 | 1:33 | Orbit the object | The real proof card PNG turns in 3D | It spins out as the ground goes dark |
| 19 | 1:40 | **The turn.** Dolly through ink | The app's own copy: *The audit stopped. Nothing was shown.* The stroke draws back | Drop and rise to white |
| 20 | 1:48 | Glide | Five companies, 3 deleted each; **15/15** confirmed in earlier SEC filings, 0/15 by search, $0.16 for all five | The strikes lift and fly up |
| 21 | 2:08 | Long pull back to the site's hero | The mark, Elide, **elide-sec.vercel.app**, "Built on SubQ Savant". Still drifting on the last frame | End |

## Voice script (founder read, about 310 words, about 2:00 of speech in 2:20)

Full sentences in one steady tone, the way a founder explains their own project in a demo. Nothing clipped.

> **01–04:** In January, Boeing dropped a warning from the risk factors in its annual report, the one about the lawsuits that followed the Alaska Airlines Flight 1282 accident. Those lawsuits didn't go away. They're still listed in Note 23 of the same filing. If you only read the latest report, you never see what was taken out, so we built Elide.
>
> **05–11:** You type in any US ticker, and Elide pulls that company's last five annual reports straight from the SEC, every page and every footnote, and hands all of it to SubQ Savant in a single call. For Boeing that's four hundred and twenty-three thousand tokens, with nothing trimmed and nothing chunked.
>
> **12–14:** Because Savant reads every year side by side, it can tell when a warning was printed year after year and then quietly disappeared. In this run it found three for Boeing, and when a warning was only moved or reworded, it says so, so you're not chasing false alarms.
>
> **15–16:** All five filings stay cached, so you can keep asking. We asked where the latest report still mentions the Flight 1282 lawsuits. Ten seconds later, Savant pointed to Note 23 and quoted it, and noted that Boeing discloses no dollar figure for them.
>
> **17–18:** The whole read cost about four cents, twenty-five times less than the same tokens on Claude Haiku, and every run gives you a proof card you can share.
>
> **19:** And if Savant can't finish a read, Elide shows you nothing, rather than a partial answer or a guess.
>
> **20:** We ran it on Boeing, Nvidia, Tesla, Supermicro and Meta. It found fifteen deleted warnings, and every one checks out against the earlier SEC filings. Searching the latest filings finds none of them. All five audits together cost sixteen cents.
>
> **21:** Elide is live now at elide-sec dot vercel dot app. Try it on a company you own.

### Voice settings (locked, so the tone never drifts)

- **Voice and model:** Anne (`nGEQDWp629ZOfm5BWYUs`), `eleven_v4`, through the ElevenLabs API `text-to-speech/{voice}/with-timestamps`.
- **Settings:** stability 0.85, style 0, similarity 0.8, speaker boost on, speed 1.06 (about 158 words a minute), and a fixed seed.
- **No audio tags.** Punctuation sets the pauses.
- **Takes:** one take per paragraph, with `previous_text` and `next_text` passed each time, so the takes join into one continuous read.
- **Approved sample:** paragraph 01–04, `docs/storyboard/audio/voice-sample-20s.mp3` (22.8 s), with timings in `voice-sample-20s.alignment.json`.

## Where every number comes from

**Live run, 2026-12-14, recorded for the board** (`docs/storyboard/ui/live/`, `capture-log.json`)
- `chatcmpl-mxmwuz41_si3xpt`: 423,050 tokens, 0% trimmed, 5 complete 10-Ks, 2.03 MB.
- 57.5 s wall clock, 55.2 s on the receipt.
- $0.0440 on Savant, against Claude Haiku 5.5 at $1.0993 (25× more).
- 3 deleted risks: Spirit, customer financing, COVID-19.

**Follow-up on that run**
- 10.3 s, 422,912 of 423,093 tokens from cache.
- It quotes Note 23 and says no dollar figure is disclosed for those lawsuits.

**From the evidence files**
- **15/15, 0/15, $0.1609, $4.82–$7.16:** `evidence/baseline-verification.json`.
- **Accession numbers:** `public/saved-runs/BA.json`.

**For the final film**
- The film's own run is recorded fresh, and every number on screen is that run's own.
- If its cards differ, the voice line "In this run it found three" stays true; only the card crops change.

## App issue to fix before recording

**The follow-up answer shows raw markdown.** In `FollowupBox.tsx`, the answer prints `**Note 23, Legal Proceedings**` with the asterisks visible.
- **Fix:** done 2026-12-14 (commit `a7bb173`, deployed): bold renders as bold, other markers are stripped. Re-captured in `docs/storyboard/ui/live2/` (follow-up 9.7 s, 423,040 of 423,093 tokens cached).
- **Cost:** a two-line change, a redeploy (needs `allow:`), then the J1–J4 checks again.
- **Board:** beat 16 shows the answer typeset without the asterisks, which assumes the fix.

## Subtitles

- **Timing:** ElevenLabs timestamps, with bracketed tags dropped. The same SRT is uploaded to X.
- **Look:** no box. Mona Sans 600, 40–42 px, centred at 90% of frame height.
- **Colours:**
  - On a light ground: words not yet said are ink at 34%, said words are ink, and the active word is cobalt.
  - On cobalt or ink: the same in white, and the active word gets a light-cobalt underline.

## Sound (ElevenLabs, locked before any picture)

- **Music:** ElevenLabs Music through the MCP, generated first to the beat map for 2:20. Every seam lands on a downbeat.
- **Mix:** about −15 LUFS, −1.5 dBTP, ducked under the voice.
- **Hero hits (5):**
  - 01 strike;
  - 03 the 0 landing;
  - 07 the button press;
  - 16 flood, after 0.5 s of true silence;
  - 21 the mark locking.
- **Effects:** ElevenLabs Sound Effects, one take per cue:
  - a whoosh on each camera move (every two beats through 08–14, as in reference A);
  - keys and the click;
  - paper;
  - the receipt printer;
  - the card spin.

## Build (after approval)

1. Music, then the beat grid.
2. Voice, one paragraph per take, then timestamps and subtitles.
3. Effects.
4. ~~Fix the follow-up markdown and redeploy.~~ Done, `a7bb173` live.
5. Record the real app with Playwright at 4K: a live BA run, the follow-up, the proof card, and the fail-closed state.
6. Build in HyperFrames:
   - Three.js for the 10-K ground;
   - GSAP for one camera timeline;
   - the real captures composited in.
7. A cold test with someone who hasn't seen it, on mute, over beats 01–16.

## Decided by the human (2026-12-14)

- **Voice:** "Anne - Youthful & Warm" (`nGEQDWp629ZOfm5BWYUs`), `eleven_v4`, a steady founder read, not conversational and not clipped.
- **Music and effects:** ElevenLabs, through the MCP, on Creator plan credits.
- **Board:** v4 rejected; v5 is this plan.
