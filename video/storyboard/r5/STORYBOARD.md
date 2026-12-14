# Elide film · r5 storyboard (for the human's approval; nothing is built yet)

r5 answers the human's review of r4 (`video/renders/elide-film-review-r4-720.mp4`). These are storyboards only. No film source changed. Every frame is 1280×720, built in `src/frames.html` and captured with headless Chromium (`src/shoot.mjs`). "Before" frames are grabbed from the r4 and r2 720p renders with ffmpeg (`before/`).

**Overview sheets**
- [sheet-A-ctrlf.jpg](sheet-A-ctrlf.jpg): intro concept A, "Ctrl+F" (**recommended**)
- [sheet-B-contrail.jpg](sheet-B-contrail.jpg): intro concept B, "Contrail"
- [sheet-C-desk.jpg](sheet-C-desk.jpg): intro concept C, "The desk"
- [sheet-changes.jpg](sheet-changes.jpg): every changed scene (paper split, Ask Savant, ~1:24, subtitles, and the style pass before/after)

**Recommendation: concept A, "Ctrl+F".**
- It is the most native and human of the three: it looks like a creator's screen recording, the format the human pointed to.
- Its hook is a fact the viewer can check themselves. Search the FY2024 10-K for "Flight 1282" and you get 1/3. Search the FY2025 10-K and you get **0/0**, at 2.5 s on "dropped".
- It tells the original four-step story without new words. Its search for "door plug" landing **9/9** inside Note 23 is the film's whole thesis, shown with a browser.
- It costs no new voice line.

## The r5 palette (applies to the whole film)

| Role | Value | Replaces |
|---|---|---|
| Blue (the field, the brand) | cobalt `#1E3CC8` | cobalt (kept) |
| White grounds | white `#FFFFFF` and sky `#EEF3FF` (a 6 % tint of the blue) | paper, surface, ground |
| Text | navy `#0A1A5C` (a dark shade of the blue, not black) | ink `#0A1020`, muted `#4A5468`, every grey |
| **The one accent** | flare orange `#FF6B1A`, with the highlight tint `#FFD8BF` | amber, crimson and the intro's yellow, red and black cards |

**Why this orange.** It is the plane's own light: the kept airliner's gradient runs `#D9541A` → `#FF9A3A`, so the one asset the human liked sits inside the palette with no recolouring. The accent always means "look here": strikes on what was removed, highlights on what is still there, the 0/0, NOT STATED and 0/15. It is never used for small text.

**Rules for the style pass:**
- No grey text anywhere. Text is full navy on light grounds and full white on cobalt.
- No subscript-style labels. The minimum type size is 20 px at 1080p for anything meant to be read. Anything smaller is cut, not dimmed.
- The ink-black ground (106–122 s) becomes cobalt.

---

## 1 · Intro concepts

All three keep the voice exactly as it is (p1 at 0.9 s), so no later timestamp moves. All three keep the original story order: Boeing dropped a warning → the lawsuits are still in Note 23 → if you only read the latest report you never see what was taken out → so we built Elide. All three end in the same shared paper split (§2) and then the unchanged Elide mark (s04, 22.0 s).

Word times (from `p1.alignment.json` + `at` 0.9): In 0.90 · January 1.14 · Boeing 2.18 · **dropped 2.50** · warning 2.98 · risk 3.70 · factors 4.02 · annual 4.74 · report 5.14 · lawsuits 6.82 · Alaska 8.10 · Flight 9.06 · 1282 9.38 · accident 9.86 · Those 11.38 · didn't 12.26 · away 12.74 · still 14.10 · **Note 14.90** · 23 15.14 · same 16.10 · filing 16.42 · If 17.54 · latest 18.50 · **never 19.78** · **taken 20.82** · out 21.06 · so 22.02 · Elide 23.10.

**Facts checked against the filings (downloaded from sec.gov on 2026-12-14):**
- The FY2024 10-K (`0000012927-25-000015`, filed 3 Feb 2025) contains "Flight 1282" **3** times. One is the sentence "Multiple legal actions were initiated as a result of the January 5, 2024, Alaska Airlines Flight 1282 accident."
- The FY2025 10-K (`0001628280-26-004357`, filed 30 Jan 2026) contains "Flight 1282" **0** times and "Alaska Airlines" 0 times. It contains "door plug" **9** times, and the **9th** is in "Note 23 – Legal Proceedings": "Multiple investigations and legal actions, including securities lawsuits, were also initiated as a result of the January 2024 737-9 door plug accident."
- The counts are on the filing's text. Chrome's find bar on the live page may count hidden inline-XBRL text differently, so re-check this in the browser before recording.
- Every other sentence on a page is the filing's real text around these sentences.

### Concept A · "Ctrl+F" (recommended): [sheet-A-ctrlf.jpg](sheet-A-ctrlf.jpg)

- **Pitch:** a creator's screen recording on the real SEC filings: the warning has 3 hits last year, 0 this year, and the lawsuits turn up 9/9 in Note 23.
- **Hook (0–2.5 s):** the find bar is already typing "Flight 1282" from frame 0 and gets 1/3. On "dropped" the tab switches to FY2025 and the same search gets **0/0**, with a punch-zoom.
- **Hand-off into the original story:** the voice is unchanged, and each spoken step has its own browser move: dropped = 0/0, still in Note 23 = 9/9, only the latest = the page left alone. A7 drops the browser chrome, and the bare page goes into the shared split.
- **The plane:** A4, 6.2–11.3 s ("the lawsuits that followed the Alaska Airlines Flight 1282 accident"). The kept warm-lit airliner is a die-cut sticker over the recording.
- **New voice line:** none, so +0.0 s. The keys play in the existing 0.9 s before the voice.

| Frame | Time | Picture | Motion · camera · audio |
|---|---|---|---|
| ![](frames/A1.png) A1 | 0.0–1.1 | FY2024 10-K at its real sec.gov URL. The find bar shows "Flight 1282" with **1/3**: the current hit is filled with the accent, the others are tinted. | The find bar types from frame 0 at about 14 chars/s, and the page jumps to hit 1 at 0.8 s. The camera is a handheld-feeling 1.5 % drift, the kind of slow zoom a screen recorder makes. Audio: real keyboard keys, no music hit yet. |
| ![](frames/A2.png) A2 | 2.18–3.3 | The FY2025 tab, the same query, **0/0**, and the find bar ringed in the accent. | On "Boeing" (2.18) the tab is clicked. On "dropped" (2.50) the find re-runs and a **punch-zoom ×2.3 lands in 4 frames** (expo.out) on the find bar, with a 6 px settle. Audio: one dry key "enter", then the bed's first downbeat. No whoosh. |
| ![](frames/A3.png) A3 | 3.4–6.2 | Pull back to two windows side by side on cobalt, labelled FY2024 · filed 3 Feb 2025 and FY2025 · filed 30 Jan 2026. The sentence is highlighted on the left; an accent tick marks the seam on the right. | Pull back 0.5 s (power3.inOut). The windows ride in on a 2 % parallax. "Risk factors" (3.70): the Item 1A headings tick in. Audio: a soft click on each window. |
| ![](frames/A4.png) A4 | 6.2–11.3 | **The plane.** The warm-lit airliner as a die-cut sticker (white edge, real shadow) over the FY2024 page, and a cobalt tag: Alaska Airlines Flight 1282 · January 5, 2024. | The sticker slaps on at "lawsuits" (6.82): scale 1.08 → 1 with a −4° rotate, then a slow 40 px drift right. The door-plug panel glows on "Flight" (9.06). The tag pops on "Alaska" (8.10). Audio: a paper slap and the bed. |
| ![](frames/A5.png) A5 | 11.4–13.6 | Back in the FY2025 tab, find "door plug": the hits step 1/9 … **9/9**, and the page scrolls to Note 23 – Legal Proceedings. | On "Those lawsuits" the query types. From "didn't" (12.26) the hits step quickly with the scroll, 8 steps in 0.5 s, and land 9/9 on "away" (12.74). Audio: a key tick per step, quiet. |
| ![](frames/A6.png) A6 | 14.9–16.4 | Punch-in on **Note 23** – Legal Proceedings. The sentence fills accent; "Note 23" gets a tint underline. | Punch-in ×1.7 on "Note" (14.90), then a slow 30 px pan along the sentence. "same filing": the URL bar flashes its FY2025 path (16.1, a 0.2 s underline). Audio: a soft marker squeak on the fill. |
| ![](frames/A7.png) A7 | 17.5–18.2 | The browser chrome falls away, leaving the bare FY2025 Item 1A page on sky. | The window frame scales up and fades out in 0.35 s, and the page stays. Hands straight to the shared split, S1. |
| S1–S4 | 17.5–22.0 | The shared paper split (§2). | |
| s04 | 22.0– | The Elide mark draws on cobalt (unchanged). | |

Subtitles hide during A4's tag (8.0–10.2), because the tag shows the same words as "the Alaska Airlines Flight 1282 accident".

### Concept B · "Contrail": [sheet-B-contrail.jpg](sheet-B-contrail.jpg)

- **Pitch:** the warm-lit plane crosses a white sky and its contrail writes Boeing's warning. On "dropped" the wind takes the sentence, and the words turn up again in Note 23.
- **Hook (0–2.5 s):** a cold open on the plane alone, with the sky being written on. The trail is blown away on "dropped".
- **Hand-off into the original story:** B4 pulls back to show the sky was the page, with an empty slot where the sentence was. B5 is the plane and the lawsuits; B6 is Note 23; then the shared split.
- **The plane:** it is the hook itself (B1–B3), and it returns full-frame on cobalt in B5 (6.2–10.2 s). It is mirrored so it flies left to right and the trail reads in order.
- **New voice line:** none, so +0.0 s.

| Frame | Time | Picture | Motion · camera · audio |
|---|---|---|---|
| ![](frames/B1.png) B1 | 0.0–0.9 | The plane on a white-to-sky gradient. The contrail is the FY2024 sentence in Spectral italic cobalt, written from the tail. | The camera tracks the plane, which flies right at a constant speed. The trail writes about 45 chars/s and feathers out at the left edge. Audio: a distant jet, filtered, under the bed. |
| ![](frames/B2.png) B2 | 1.14 | "January 5, 2024" is written in the accent as the voice says "January". | Continuous track, no cut. Audio: none added. |
| ![](frames/B3.png) B3 | 2.50 | Pull back: the whole sentence fits one line, and a gust takes it from the left as particles. The plane exits right. | Pull back 0.6 s. The particle wipe runs left to right over 0.7 s on "dropped". Audio: an air gust (the `2-air-swell` family). |
| ![](frames/B4.png) B4 | 3.4–6.2 | The sky was the page: FY2025 Item 1A, a dashed accent slot where the sentence used to be, the plane small top right. | The camera tilts down 0.5 s as the page edge enters from the top. The slot draws on "risk factors". |
| ![](frames/B5.png) B5 | 6.2–10.2 | Hard cut to cobalt: the plane full-frame with its warm glow, "the lawsuits" in white, and the flight tag. | Hard cut on 6.34 (the bed's beat). The plane drifts 80 px; the door plug glows on "Flight". Audio: low swell. |
| ![](frames/B6.png) B6 | 13.7–16.4 | FY2025 Note 23 – Legal Proceedings. The vapour settles into the sentence, which fills accent on "Note 23". | Vapour particles fall in from the top and land as the highlight (14.9). |
| S1–S4 | 17.5–22.0 | The shared split. | |

Risk: the contrail text is beautiful but hard to read at speed. The sentence is only fully legible in B3. That makes this the most cinematic option and the least "native" one.

### Concept C · "The desk": [sheet-C-desk.jpg](sheet-C-desk.jpg)

- **Pitch:** a top-down explainer on a cobalt cutting mat: printed 10-K pages, a blue marker and accent sticky notes, like someone working it out at their desk.
- **Hook (0–2.5 s):** the marker is already looping the FY2024 sentence at frame 0. On "dropped" the FY2025 page slides over it and a sticky slaps on: "Flight 1282" 0 results.
- **Hand-off into the original story:** the pages are the story. The plane print is clipped on in C3, Note 23 is highlighted in C4, one latest page is left in C5, then the shared split.
- **The plane:** C3, 6.2–11.3 s, as a warm-lit print paper-clipped to the page, with the handwritten caption "Alaska Airlines Flight 1282 · January 5, 2024".
- **New voice line:** none, so +0.0 s.

| Frame | Time | Picture | Motion · camera · audio |
|---|---|---|---|
| ![](frames/C1.png) C1 | 0.0–1.9 | Mat grid, the FY2024 page, the marker mid-loop, a sticky reading "Jan 5, 2024 · Flight 1282". | The loop draws from frame 0 (0.6 s). The sticky slaps on "January". The camera is locked overhead with a 1 % breathe. Audio: marker squeak, sticky slap. |
| ![](frames/C2.png) C2 | 2.50 | The FY2025 page slid over it; an accent tick at the seam; the sticky reads "Flight 1282" 0 results. | The page slides in 0.25 s (power3.out) on "dropped". Audio: paper slide and slap. |
| ![](frames/C3.png) C3 | 6.2–11.3 | **The plane** as a print, paper-clipped to the page. | The print drops in with a shadow land on "lawsuits". Audio: paper and clip. |
| ![](frames/C4.png) C4 | 14.9 | FY2025 page 114, Note 23 – Legal Proceedings, the accent highlighter over the sentence, and the sticky "still here. same filing." | The highlighter stroke runs 0.5 s on "Note 23". Audio: highlighter. |
| ![](frames/C5.png) C5 | 17.5 | The other pages slide off; the latest Item 1A page is left. | Into S1. |

Risk: it needs the most hand-made props: pages, marker, stickies and shadows. Stickies are our own annotations; their facts must stay true, so the 0 results comes from the count above.

---

## 2 · The paper split (review 5a): the r2 motion, no blue cover

Before: in r4 at 20.8–21.4 a cobalt bar covers the torn paragraph ([pairs/split.png](pairs/split.png)). The reference is r2 at 19.8–21.5 ([before/r2-split-19.8.png](before/r2-split-19.8.png) … [before/r2-split-21.3.png](before/r2-split-21.3.png)): a reading rule stops at a hairline, and the page splits open there.

| Frame | Time | Picture | Motion · camera · audio |
|---|---|---|---|
| ![](frames/S1.png) S1 | 17.5–19.7 | The latest page (FY2025 Item 1A), whole, on sky. A cobalt reading rule scans down. | The rule runs power1.inOut, top to the paragraph break. **The camera pans 40 px right to left and zooms 1.00 → 1.08 over the beat**, which is more pan than r2. Audio: a soft paper bed. |
| ![](frames/S2.png) S2 | 19.78 "never" | The rule stops on the paragraph break and turns accent. | It stops dead with a 2-frame overshoot. Audio: a small tick, the old "zero" cue. |
| ![](frames/S3.png) S3 | 20.82 "taken out" | **The page splits at the break.** The halves part 40 px each with a ±1° tilt, and the accent line runs the full frame width through the gap. | Split in 0.35 s (expo.out). The pan continues (−50 px) and the zoom reaches 1.12, onto the text. Audio: a paper tear, quieter than r4's. |
| ![](frames/S4.png) S4 | 21.1–21.9 | The halves drift wide (90 px, ±2°). Zoom 1.18 on the text. **No blue anywhere.** | Drift, then on "so" (22.0) the halves leave the frame up and down, the accent line turns white, and the ground behind is cobalt. This is the r2 hand-off: the line becomes the mark's stem in s04. |

---

## 3 · Ask Savant (review 5b) and ~1:24 (review 5c)

| Frame | Time | Picture | Notes |
|---|---|---|---|
| ![](before/r4-style-80.9.png) before | 80.9 | r4: a small stopwatch and "0.3 s" beside Ask Savant. | |
| ![](frames/X_question.png) after | 80.5–82.2 | The button only. The question panel also gets the style pass: full-navy chips, "✓ cached" in cobalt, no mono grey. | The press, squash and ripple are unchanged. The count starts in the flood instead (P2), so nothing is shown twice. |
| ![](frames/P1.png) P1 | 82.2 | Cobalt floods out of the button after the 0.5 s silence. | Circle clip from the button, 0.45 s (power3.in). **Sound: see below.** |
| ![](frames/P2.png) P2 | 82.3–84.06 | The dial grows in the flood and counts 0 → 10.8 s. The sweep arc is accent; ticks and numerals are white. The label "ANSWER TIME · SPED UP" and the grey token line are removed. "answered from cache" is 30 px. | The needle locks on 10.8 on "later" (84.06) with one ring pulse. **No mark-lock hit** (see below). |
| ![](frames/P3.png) P3 | 84.3–92 | The answer card (style pass) with the cobalt side panel. | Unchanged motion: the pointer to Note 23, word-by-word highlights, NOT STATED. |

**The 1:24 sound.** In r4, three effects stack in 82.2–84.1: the flood hit at 82.2, the tick run at 82.25 and the mark-lock at 84.06 ("later"). I measured the four options (`video/renders/sfx-1m24/`, RMS envelope in 50 ms steps):

| Option | What it is (measured) | Verdict |
|---|---|---|
| `0-current-flood.mp3` | A −7 dBFS transient at 0.00 s with a 2.2 s tail. It is a slam, and the slam is what feels forced. | no |
| `1-soft-click.mp3` | 0.63 s, about −56 dBFS: barely audible after the button's own click at 80.5. | too weak; it repeats the press |
| **`2-air-swell.mp3`** | Rises from silence, peaks at 0.45 s (about −34 dBFS RMS) and is gone by about 1.0 s. No transient. | **recommended** |
| `3-tape-tick.mp3` | 1.8 s of ticks every ~0.25 s. | doubles the dial's existing tick run |
| no effect | Silence into the flood. | second choice |

**Recommendation: `2-air-swell`, placed at 81.75 s so its 0.45 s peak lands on the flood at 82.2.**
- **Why it fits:** a colour flood is a movement of air, not an impact, so a swell is motivated by the picture. It has no attack, so it cannot sound "forced".
- **Why the timing works:** it has decayed by about 82.9, before "Eleven" at 83.07, so it never sits on the voice.
- **The other two cues:**
  - Drop the mark-lock at 84.06 as well. The needle locking is a picture event and doesn't need a hit.
  - Keep the dial's quiet tick run (82.25) at its current −14 dB.
- **Fallback:** if the swell still feels like a "sound effect", use no effect. The 0.5 s of silence plus the flood carries on its own.

---

## 4 · The global style pass (review 2)

Before and after, one pair per scene family: [results](pairs/results.png) · [risk card](pairs/card.png) · [Moved, not deleted](pairs/moved.png) · [question panel](pairs/question.png) · [payoff answer](pairs/answer.png) · [receipt](pairs/receipt.png) · [fail-closed](pairs/failclosed.png) · [five companies](pairs/five.png) · [outro](pairs/outro.png).

![](pairs/results.png)
![](pairs/card.png)
![](pairs/moved.png)
![](pairs/question.png)
![](pairs/answer.png)
![](pairs/receipt.png)
![](pairs/failclosed.png)
![](pairs/five.png)
![](pairs/outro.png)

**How the after frames get there.** The r4 cards, Moved panel, receipt and error screen are crops of the live site's screenshots. Their grey text is baked into the pixels, so the after frames **re-set those pieces as HTML with the verbatim strings**, the way beat 16's answer already is. The tags on them become chips at 20 px or more.

### Inventory: every grey, muted or subscript text in r4, and what happens to it

| # | r4 time | Element | Now | r5 |
|---|---|---|---|---|
| 1 | 0–152 | Caption words not yet spoken (34 % ink) | grey | **removed**: only spoken words are shown |
| 2 | 0–152 | Caption halo or pill (paper or ink) | halo | **removed** (§5) |
| 3 | 0.0–17.6 | Intro mono tags: THE BOEING COMPANY · ANNUAL REPORT ON FORM 10-K; FY2025 · FILED 30 JAN 2026; GONE FROM FY2025; ALASKA AIRLINES FLIGHT 1282 · JAN 5, 2024; THE BOEING COMPANY · FY2025 10-K · ITEM 8 | mono, small, muted | **removed** with the r4 intro. The new intros carry this as the URL and tab or as tags of 20 px or more. |
| 4 | 17.6–21.5 | "THE LATEST REPORT · FY2025 10-K · FILED 30 JAN 2026" header and page texture | mono grey | header **removed**; the page text becomes full navy, as the readable subject of the zoom |
| 5 | 24.0 | Small "US stock ticker" ghost beside the mark | muted | **removed** |
| 6 | 25–27.5 | Real UI: "US stock ticker" label, "Topic: Optional, e.g. FAA, debt, litigation" placeholder, "Or try" | grey UI | crop tighter to input + chips; **placeholder and "Topic" row removed**; label made full white |
| 7 | 28–33 | "SEC EDGAR · THE BOEING CO. · CIK 12927", the covers' small "The Boeing Company / Annual report", the accession numbers | mono, small | source line **made larger** (24 px white chip); cover subtext **removed**; accession numbers **made larger** on the landed row only |
| 8 | 33–36 | Fan tab labels (Item 1 … Note 23) | tiny | **made larger** (Note tabs only, 20 px), the rest **removed** |
| 9 | 37–40 | "subq-savant-1.4" under SubQ Savant | small, light | **made larger** (24 px white) |
| 10 | 40–48 | "BOEING · FY2021–FY2025 · 5 COMPLETE 10-Ks"; "tokens" under 423,050 | mono small | **made larger**: label 26 px white, "tokens" 40 px |
| 11 | 48–50.4 | Progress: grey status lines; "62 s live run, sped up" tag | grey UI, tiny tag | status lines **removed** (masked); tag **made larger** (22 px chip) |
| 12 | 50.4–55 | Results page: "Live run, 14 December 2026…" grey paragraph, FY links, card meta rows, receipt rows | grey, small | re-set: headline + one 20 px navy line + FY chips + 4-row receipt (frame X_results) |
| 13 | 54–60 | Card meta "Last printed FY2024, 3 Feb 2025 · Gone by FY2025 · High severity"; "Removed from Item 1A" | small grey | **made larger**: two chips; quote at 22 px with an accent strike |
| 14 | 60–64 | Three strips' meta rows | small grey | **removed**; tags 01/02/03 stay |
| 15 | 64–70 | "Reworded or relocated, so Elide does not count these as deletions"; long body text; side note "Reworded or relocated: not counted as a deletion." | grey, small, mono | subhead **made full cobalt**; body cut to the two verbatim wordings; side note **removed**; replaced by "Moved ≠ deleted." in white |
| 16 | 70–80 | "All five filings stay cached" mono; "cached" tags; suggestion chips; placeholder | mono grey | **made full ink**: "All five filings cached" 19 px bold, "✓ cached" cobalt, chips navy |
| 17 | 80.5–82.2 | Stopwatch + "0.3 s" beside Ask Savant | small | **removed** (5b) |
| 18 | 82.2–84.3 | "ANSWER TIME · SPED UP", "423,040 of 423,086 tokens from cache" mono line, dial numerals | tiny mono | label and numerals **removed**; token line moves to the receipt; "answered from cache" **made larger** (30 px) |
| 19 | 84.3–92 | "SubQ Savant · answer · verbatim from the live run" source line; footer "423,040 of 423,086 input tokens served from cache…"; side panel token line; "DOLLAR FIGURE FOR THE LAWSUITS" | tiny, grey | source line **made larger** (18 → 22 px cobalt bold); footer **removed**; panel label **made larger** ("Dollar figure", 26 px) |
| 20 | 92–106 | Receipt rows (14 rows, ~11 px); "Cost on Savant · the filings were already in cache"; "cached read · a cold read cost $0.0440 (25× less than Haiku), run chatcmpl-…"; "Claude Haiku 3.5, same tokens: $1.1174 · 169× more" | grey, mono, tiny | receipt re-set to 6 rows at 18 px; the cost line **made full navy** (26 px); the cold-read line **made larger** (30 px) with 25× as the accent; run ID **removed** from the picture (stays in the README) |
| 21 | 106–111 | "Download proof card · 1200 × 675 PNG"; the proof card's own small text | tiny mono on ink | **removed**; the card shows at 1.0× |
| 22 | 111–122 | Error screen grey lines ("Savant returned unreadable or non-object audit JSON."), "Try again", nav; tag "real run · Savant output unreadable · nothing shown"; the **ink ground** | grey UI, tiny tag, black | re-set verbatim as a white card on **cobalt**; lines **made full navy** and cobalt; tag **made larger** (20 px chip) |
| 23 | 122–141 | Ticker labels over the company names; "deleted warnings, each confirmed in an earlier SEC filing"; "found by searching the latest filings"; "for all five audits"; station tickers; "/15" in light cobalt; "0/15" starting grey | small, light, grey | tickers **made larger** (16 px chips); the three lines **made full navy** at 22–26 px; /15 full navy; 0/15 in the accent from its first frame |
| 24 | 141–152 | The 10-K landscape (grey text texture); "elide" under Elide; "Built on SubQ Savant" light | grey texture, small, light | landscape **removed** (flat cobalt); "elide" **removed**; "Built on SubQ Savant" **made full white** (26 px) |

---

## 5 · Subtitles (review 3)

![](frames/X_subs.png)

**Spec:**
- **Type:** Mona Sans 600 at **40 px** (1080p). Baseline **y = 1026** at 1080p, which is title-safe. That is 35 px lower than r4's ≈ 991, and about 25 px lower on screen counting descenders.
- **Background:** none. No pill, no gradient, no halo.
- **Colour:** navy `#0A1A5C` on light grounds and white on cobalt.
- **Readability:** a 2 px soft shadow only (white on light grounds, navy at 55 % on cobalt).
- **Word timing:** words appear only as they are spoken; nothing is dimmed. The active word is cobalt on light grounds, or white with a 3 px accent underline on cobalt.
- **Framing:** scenes keep their content above y ≈ 960 (1080p) where a caption is visible. Most r4 scenes already do; the intro and fail-closed frames above were laid out to this.

**Ranges where subtitles hide**, because kinetic text on screen already says the same words (film seconds at r4/r5 timing; no timing moves):

| Hide | Voice | Already on screen |
|---|---|---|
| 8.0–10.2 (concept A) | "the Alaska Airlines Flight 1282 accident" | A4's tag "Alaska Airlines Flight 1282 · January 5, 2024" |
| 22.0–24.8 | "so we built Elide." | The Elide mark and wordmark (lands 23.10) |
| 36.9–39.8 | "to SubQ Savant in a single call." | "SubQ Savant" + "1 call" |
| 39.9–44.4 | "For Boeing that's four hundred and twenty-three thousand tokens," | BOEING label, the 423,050 odometer, "tokens" |
| 44.5–47.4 | "with nothing trimmed and nothing chunked." | "Nothing trimmed. Nothing chunked." |
| 89.5–91.6 | "discloses no dollar figure for them." | "Dollar figure · $ · Not stated" |
| 102.5–106.0 | "twenty-five times less than the same tokens on Claude Haiku," | "25× less than Claude Haiku" |
| 120.0–121.6 | "or a guess." | "No guesses." |
| 123.2–128.1 | "Boeing, Nvidia, Tesla, Supermicro and Meta." | The five company cards landing as named |
| 128.2–141.4 | "It found fifteen deleted warnings … cost sixteen cents." | 15/15 · confirmed in an earlier SEC filing · 0/15 found by searching the latest filings · $0.1609 for all five audits |
| 143.0–147.6 | "Elide is live now at elide-sec dot vercel dot app." | Wordmark + the link typing |

The caption returns for "Try it on a company you own." (148.0–149.6). Everywhere else, captions stay on.

---

## 6 · Plan

| Review item | Exact change | Files it touches | Time |
|---|---|---|---|
| **1 · Intro** | Replace shots A–M of the r4 analog intro (0–22.0 s) with concept A: browser, find bar, tabs; the plane reused as a die-cut sticker; Note 23 punch-in. Remove the intro's grain, weave and vignette; keep its seeded-hash helpers. Intro fx: keys, enter, paper slap, marker. The voice and the slots after 22.0 don't move. | `video/film/tools/scenes-intro.mjs` (rewrite; PLANE kept), `tools/lib.mjs` (SLOTS s01–s03), `tools/build.mjs` (intro `fx` cues), `compositions/grain.html` (drop the intro grain), `cues.json` (regenerated), `assets/mix/master.wav` (rebuilt with `master.py bed-f 0`) | 3.0 h build + 0.5 h snapshots |
| **2 · Global style** | New palette in `C` (navy text, sky ground, one accent `#FF6B1A`; amber and crimson mapped to the accent; muted → navy). Re-set the screenshot pieces (results, card, Moved, question, receipt, error) as HTML with the verbatim strings. Ink ground → cobalt (106–122 s). Remove the 24 inventory items above. Remove the outro land. | `tools/lib.mjs` (`C`), `tools/scenes-a.mjs`, `tools/scenes-b.mjs`, `tools/build.mjs` (world grounds), `compositions/world.html` (regenerated) | 3.0 h |
| **3 · Subtitles** | Drop the halo and pill; plain text with a 2 px shadow; 40 px; baseline 1026; spoken words only (no 34 % pending words); hide groups in the 11 ranges above. | `tools/build.mjs` (caption builder and CSS), `compositions/captions.html` (regenerated) | 0.75 h |
| **5a · Paper split** | Restore r2's s03 split (rule → hairline → split) on sky with no cobalt cover; more pan (40 → −100 px) and zoom 1.00 → 1.18; the accent line; cobalt only on "so" (22.0) as the halves exit. | `tools/scenes-intro.mjs` (shot K/M → the split; r2's version is in git at `c68e0e6`), `cues.json` (tick 19.78, tear 20.82) | 0.75 h |
| **5b · Ask Savant** | Delete the small watch and "0.x s" beside the button (80.55–82.2); the dial is born in the flood as now. | `tools/scenes-b.mjs` (s16 watch start) | 0.25 h |
| **5c · ~1:24 sound** | Replace the flood hit with `2-air-swell.mp3` at 81.75 s (peak on 82.2); delete the mark-lock at 84.06; keep the tick run. | `tools/build.mjs` (`fx` list) → `cues.json`; copy the swell into `video/assets/sfx/`; `master.py bed-f 0` | 0.25 h |
| Render and check | `check`, snapshots at every changed beat, draft render, flash scan, loudness, 720p review copy | `video/renders/` | 1.0 h (render ≈ 10 min) |
| **Total** | | | **≈ 9.5 h** |

Item 4 (the "Elide" pronunciation) is handled by the parent and is not in this plan. If the voice is regenerated, p1 and p8 word times move. The intro beats above are keyed to words, so they follow the new alignment.
