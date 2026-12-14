# Elide Demo Film Plan (`docs/FILM.md`)

> Planned with `motionlib.lol` (`motion-library` + `launch-storyboard`), `@kenn_ronin`'s [studio-grade AI motion workflow](https://x.com/kenn_ronin/status/2127462900482691378), the `Based V3` pacing/contrast reference (`ssstwitter.com_1797221469657.mp4`), and `steps/5-demo.md`.  
> **Gate status:** Awaiting human approval of this storyboard (`GATE film`), ElevenLabs v4 API access/voice selection, and music track selection before any audio mix or video render begins.

---

## 1. Production Specifications

| Property | Spec | Why |
|---|---|---|
| **Runtime** | **90 seconds (`01:30`, `2,700` frames)** | Balances sub-2-minute hackathon judge attention (`steps/5-demo.md`) with readable pauses (`>= 0.8s` per text hold, `>= 20` frames per camera push, `motionlib` Rule #4). |
| **Format** | `1920 × 1080`, `30 fps`, 16:9 H.264 MP4 (plus 720p rough-cut phone review first) | Matches live web UI legibility (`>= 26px` UI zoom minimum at 1080p) and streams cleanly on X and YouTube. |
| **Rendering Engine** | **HyperFrames** (`index.html` + `compositions/` GSAP deterministic timelines + real Chromium `1920x1080` live captures) | Frame-accurate timeline sync to ElevenLabs word timestamps; zero invented mockups or browser lag. |
| **Visual Identity** | Pure White `#FFFFFF`, Archival Surface `#F1F3F8`, Deep Ink `#0A1020`, Elide Cobalt `#1E3CC8`, Muted Slate `#4A5468`, Hairline `#DCE1EC`; **`Mona Sans`** (`400/500/600`) for Elide + **`Spectral`** (`300/400`, italic for emphasis) strictly when SEC filings speak | Locked from `src/app/globals.css` and `src/app/layout.tsx`. Zero purple neon gradients, glowing orbs, or fake glass cards. |
| **Voiceover** | **ElevenLabs v4 (`model_id: "eleven_v4"`)** via `POST /v1/text-to-speech/{voice_id}/with-timestamps`, synthesized **one beat at a time** | Direct, calm, editorial analyst delivery (not breathless hype). Inline timing tags/pauses (`[pauses]`, comma breaks) stripped programmatically before word alignment; exact character start/end timestamps drive every subtitle group and cut anchor. |
| **Subtitles** | Dedicated `data-track-kind="captions"` track; `Mona Sans` 600 at `44px`; **3–5 words per group** on one crisp line inside the 80% title-safe box at **`bottom: 86px`**; hard kill at group end | Never uses a full-width black slab. Uses a compact adaptive frosted pill around only the current 3–5-word phrase; **only the currently spoken word shifts into a sharp high-contrast active highlight pill** (Elide Cobalt `#1E3CC8` fill + `#FFFFFF` ink on light/neutral grounds; crisp `#FFFFFF` fill + `#1E3CC8` ink on cobalt/dark grounds so active contrast stays >= 8:1). |
| **Music Bed** | Crisp minimal editorial pulse (`~118–124 BPM`), ducked to ~`-24 dB` under voiceover; one intentional **`0.4s` silence drop** immediately before Beat 05 payoff; mastered to `-15 LUFS` integrated / `<= -1.5 dBTP` | Follows `Based V3`'s crisp pulse + `@kenn_ronin` Step 2 ("Lock the Sound First"). Track chosen by the human by ear before rendering. |
| **Earned SFX** | Real recordings from `/data/home/.agents/skills/media-use/audio/assets/sfx/` (`key-press.mp3`, `click.mp3`, `click-soft.mp3`, `whoosh-short.mp3`, `pop.mp3`, `impact-bass-1.mp3`, `error.mp3`) triggered **1 frame after visible cause** | Zero synthetic beeps or unmotivated whooshes. Deep `impact-bass-1.mp3` reserved exclusively for **3 hero moments** (Beat 04 lock, Beat 05 payoff, Beat 09 end mark). |

---

## 2. Viewer's Question & The Cold Test

Pinned directly from `docs/PLAN.md` and `steps/5-demo.md` §2:

- **The viewer's question:** *"Did Boeing actually fix that risk, or did it just quietly leave Risk Factors while the money stayed in the footnotes?"*
- **Answers they might give:** *"Probably resolved, or moved to another section — and current-year RAG won't find a deleted paragraph."*
- **The decisive shot (Beat 05) — Cold Test (muted, zero captions):** Macro zoom on the real Elide report showing **BOEING (`BA`)**: top — dashed cobalt outline `Removed from Item 1A` with Boeing's verbatim FY2024 customer-financing quote (`Last printed FY2024, 3 Feb 2025 · Gone by FY2025, 30 Jan 2026`); directly below — `Still in the footnotes · Note 11 / Item 7 (and Note 15)` exposing `$15,229M` financing commitments (`$11,904M` sub-investment-grade) and `$241M` leases, next to the **`No-rationing receipt`** reading `423,050 input tokens · 0% trimmed`. Even without a single spoken word or caption, a viewer sees the deleted paragraph and the untouched footnote exposure side by side.

---

## 3. Reference Breakdown (`Based V3`) & MotionLib Remix Operators

We studied our 70-second reference (`ssstwitter.com_1797221469657.mp4`, Based V3) frame by frame without copying a single shot or layout:

| What works in `Based V3` (Principle) | How Elide remixes it (`motionlib.lol` Remix Operators) |
|---|---|
| **Light/Dark World Contrast:** Clean alternation between stark light UI beats and black AI analysis chapters resets attention. | **Color & Era Shift:** Alternating Archival Paper (`#FFFFFF` / `#F1F3F8`), Deep Ink (`#0A1020`), and Elide Cobalt (`#1E3CC8`). SEC filing excerpts render in `Spectral` serif; Elide software speaks in `Mona Sans`. |
| **Zero-Clutter Macro UI Cuts:** Close crops on a single live control (calendar row, one news item, one KPI) instead of shrinking whole dashboards. | **Remove 4s Logo Intro + Crop to One Proof Card:** Cold-open directly on Boeing's FY2024 Item 1A warning (Satisfies `steps/5-demo.md` first-10s rule); later crops isolate one deleted-risk card + one receipt column at 1.6x scale (`>= 28px` body text). |
| **Source Convergence into AI Answer:** Multiple source logos/connectors feed cleanly into `Thinking...` and clickable source citations. | **Scale & Actor Swap:** Instead of crypto price icons converging into chat text, **5 complete untrimmed 10-K filings** (`FY2021–FY2025`, `2.03 MB`, SEC accession numbers) converge along hairline cobalt rules into **one `subq-savant-1.4` call**, locking the counter at `423,050 tokens · 0% trimmed`. |
| **Single Continuity Motif:** Repeating geometric dot-lines connect ideas across cuts (`31/82` films in `motionlib.lol`). | **The Proofreader's Delete Mark & Dashed Box:** Elide's cobalt delete stroke (`dele`) strikes through Boeing's vanished sentence in Beat 01, becomes the dashed `Removed from Item 1A` boundary in Beat 05, and resolves from its SVG stroke geometry into the closing **`Elide`** mark in Beat 09. |
| **Calm Measured Cadence:** No continuous camera wobble or kinetic text confetti; holds let big numbers register. | **Restraint:** `~1.7` scenes per 10s (9 distinct beats across 90s), one idea per shot, subtle ambient cursor/word-field micro-motion on holds (`@kenn_ronin` Step 5). |

---

## 4. Beat-by-Beat Storyboard & `eleven_v4` Narration Script (`90.0s`)

**Total script:** `204` words (~`136 wpm` comfortable analytical cadence with explicit breath pauses). All plates referenced below live in `docs/storyboard/ui-plates/` (documented in `docs/storyboard/UI-SOURCES.md`).

### Act I — The Hook & Problem (`0:00 – 0:18`)

| Beat | Time | Palette / World | Visual Action & Real UI / Camera Move | Narration Line (`eleven_v4`) & Word Highlight Sample | Earned SFX |
|---|---|---|---|---|---|
| **01 · Cold Open: The Silent Deletion** | `0:00 – 0:09` (`9.0s`) | Pure White `#FFFFFF` -> Cobalt `#1E3CC8` strike | **Real SEC text hook (no logo intro):** Close macro crop on Boeing FY2024 Item 1A (`Spectral`, `#0A1020`): *"concentrated... among customers that we believe have less than investment-grade credit."* Date tag flips `FY2024 (Feb 2025)` -> `FY2025 (Jan 2026)`. Elide's cobalt proofreader delete stroke draws smoothly left-to-right across the clause, lifting off clean paper where the sentence vanished. | **"Last year, Boeing quietly deleted this risk warning from its annual report. Did the exposure vanish — or just the sentence?"** *(Active word in Cobalt `#1E3CC8` pill on white frosted strip)* | Soft `whoosh-short.mp3` synced 1 frame after strikeout reaches midpoint. |
| **02 · The Problem: RAG Blindness & The Context Tax** | `0:09 – 0:18` (`9.0s`) | Deep Ink `#0A1020` | **Calm 2-column contrast:** Left panel: `Single-filing RAG` searches FY2025 10-K -> **`0 matches`** (cannot retrieve what isn't in the current filing). Right panel: dense-model token pricing bar climbs past `100K` (`Haiku 5x tax`) and `200K` (`Gemini 2x tax`), forcing teams to trim away Item 7/8 financial footnotes. | **"Single-filing search can't find a warning that isn't there. And dense models charge up to five times more past 100K tokens — forcing teams to trim the footnotes."** *(White `#FFFFFF` active-word pill on Deep Ink)* | Quiet `click-soft.mp3` on `0 matches`; `pop.mp3` on `5× tax` threshold. |

### Act II — Live Product & Sponsor Proof (`0:18 – 1:06`)

| Beat | Time | Palette / World | Visual Action & Real UI / Camera Move | Narration Line (`eleven_v4`) & Word Highlight Sample | Earned SFX |
|---|---|---|---|---|---|
| **03 · Enter Elide: Real Hero Workspace** | `0:18 – 0:28` (`10.0s`) | Elide Cobalt `#1E3CC8` | **Smooth vertical cobalt reveal** into real captured **`hero-desktop.png`** (`https://elide-sec.vercel.app`) with subtle ambient drift across the 10-K word-field horizon. Large sharp cursor glides into ticker field (`BA` typed letter-by-letter), moves directly to **`Run the audit`** button, clicks -> button depresses (`4px` scale + colour shift). | **"So we built Elide. Enter any US ticker — zero trimming, zero chunking, and no sign-in."** *(White `#FFFFFF` active-word pill with Cobalt `#1E3CC8` text on Cobalt hero)* | Real `key-press.mp3` (`B`, `A`), crisp `click.mp3` 1 frame after button press. |
| **04 · Sponsor Engine: 5 Whole 10-Ks, 1 Savant Call** | `0:28 – 0:40` (`12.0s`) | Deep Ink `#0A1020` | **Convergence remix + real live clock (`4× · live run` label):** Five complete SEC EDGAR 10-K manifests (`FY2021` to `FY2025`, `2.03 MB`, actual accession numbers) slide along thin cobalt hairlines into **`subq-savant-1.4`**. Token counter counts cleanly to **`423,050 tokens · 0% trimmed`**, morphing cleanly into Elide's real elapsed timer (`42.8 s · 1 call`). | **"Elide loads five complete SEC 10-K filings — over 423,000 tokens, zero percent trimmed — into one SubQ Savant call."** *(White `#FFFFFF` active-word pill)* | Soft `whoosh-short.mp3` on convergence; **`impact-bass-1.mp3` (Hit #1 of 3)** when `0% trimmed` locks. |
| **05 · The Payoff: Gone in Item 1A, Alive in Footnotes** | `0:40 – 0:56` (`16.0s`) | Archival Surface `#F1F3F8` | **`0.4s` silence pocket (`40.0–40.4s`) right before landing!** Macro crop of real **`report-live.png`**: **`Removed from Item 1A`** dashed cobalt quote (`Customer financing portfolio concentration`, last printed FY2024, gone FY2025) pinned directly above **`Still in the footnotes · Note 11 / Item 7 (and Note 15)`** (`$15,229M` commitments, `$11,904M` sub-investment-grade, `$241M` leases) + **Note 23** (`$244M` fine + `$445M` fund). Smooth scroll settle reveals **`Moved, not deleted`** panel (`737 production rate`), proving relocated text isn't mislabeled deleted. | **"[0.4s pause] Three warnings vanished from Boeing's Risk Factors. Yet Note 15 still holds 15.2 billion in financing commitments — and Note 23 still carries 689 million in 737 MAX charges. Merely relocated clauses stay separated."** *(Cobalt `#1E3CC8` active-word pill)* | **`impact-bass-1.mp3` (Hit #2 of 3)** as `Still in the footnotes` highlights; `click-soft.mp3` on SEC accession link & `Moved, not deleted`. |
| **06 · The No-Rationing Receipt & 99.96% Cached Follow-up** | `0:56 – 1:06` (`10.0s`) | Pure White `#FFFFFF` | Camera glides smoothly right to the real **`No-rationing receipt`** card (`report-live.png`): **`423,050 tokens · 0% trimmed · $0.0062`** cached (`$0.0438` cold) vs **`$1.11 Haiku 5.5`**, **`$1.31 Gemini 3.1`**, **`$0.89 Sonnet 5.5`**. Cut/morph cleanly to **`Ask the same filings again`** follow-up showing **`99.96%`** KV prefix cache reuse (`422,912 / 423,079` tokens). | **"The entire five-year audit cost pennies on Savant — over twenty times cheaper than dense models — and follow-ups reuse 99.96 percent of the cached filings."** *(Cobalt `#1E3CC8` active-word pill)* | `pop.mp3` on `$0.0062` cost lock; `click.mp3` on follow-up send. |

### Act III — Honesty Turn, Baseline & Invitation (`1:06 – 1:30`)

| Beat | Time | Palette / World | Visual Action & Real UI / Camera Move | Narration Line (`eleven_v4`) & Word Highlight Sample | Earned SFX |
|---|---|---|---|---|---|
| **07 · The Turn: Fail Closed & Labelled Backup** | `1:06 – 1:15` (`9.0s`) | Archival `#F1F3F8` | **Split real-state reveal:** Left — real **`fail-closed.png`** on `AAPL` with `/api/audit` blocked: **`"The audit stopped. Nothing was shown."`** (`0` cards). Right — slides cleanly to real **`saved-backup.png`**: when live credits pause, presets clearly banner **`Saved from a live Savant run on 13 December 2026`** with real run ID — never pretending saved output is live. | **"When live access is blocked, Elide fails closed with zero fake cards. And if credits run out, example tickers load clearly labelled saved Savant runs."** *(Cobalt `#1E3CC8` active-word pill)* | Subtle muted `error.mp3` (`-18 dB`) on blocked plate; `click-soft.mp3` on `Saved run` badge. |
| **08 · The Proof: 5 Companies, 25 Whole 10-Ks** | `1:15 – 1:23` (`8.0s`) | Crisp White `#FFFFFF` + Hairlines `#DCE1EC` | Clean horizontal verification grid from `evidence/baseline-verification.json`: `BA`, `NVDA`, `SMCI`, `META`, `TSLA` (`25 whole 10-Ks · 2.31M tokens · $0.16 total`). Headline counters snap cleanly: **`15 / 15` deleted quotes verified in SEC EDGAR** (vs `0 / 15` single-filing RAG) and **`4 / 4` footnote dollars verified** (vs `0 / 4` Item-1A-only diff), spotlighting **NVDA Note 11** (`$8.5B` senior notes + `$25B` commercial paper expansion). | **"Across five companies and twenty-five whole filings, every deleted quote verified in SEC EDGAR — including Nvidia's dropped debt risk beside 8.5 billion in senior notes."** *(Cobalt `#1E3CC8` active-word pill)* | `pop.mp3` on `15 / 15` and `4 / 4` verification ticks. |
| **09 · Closing Mark & Live Invitation** | `1:23 – 1:30` (`7.0s`) | Elide Cobalt `#1E3CC8` + Word-Field Horizon | **Logo built from its SVG path geometry (`@kenn_ronin` rule #6):** Elide's proofreader delete stroke draws smoothly into the centered **`Elide`** wordmark (`18%` frame width) above the quiet cobalt 10-K horizon. Invitation card/pill settles clean below: **`elide-sec.vercel.app`** · *"Enter any US ticker. Zero pages trimmed."* Held steady for the final `2.5s`. | **"Stop rationing context. Audit any US ticker live at elide-sec.vercel.app."** *(White `#FFFFFF` pill with Cobalt `#1E3CC8` text; clears cleanly before 2.5s final hold)* | **`impact-bass-1.mp3` (Hit #3 of 3)** on mark lockup + bar-line music fade out. |

---

## 5. Active-Word Subtitle System Specification

Designed directly from `@kenn_ronin`'s typography clarity rules and `hyperframes/references/captions.md`:

- **Safe Position:** Centered horizontally (`left: 0; right: 0; text-align: center`), positioned **`86px` above the bottom edge** (`1920×1080`) inside the 80% title-safe boundary so lower-third SEC citations, receipt footers, and the word-field horizon remain unobstructed.
- **Line & Chunk Discipline:** `Mona Sans` 600 at `44px`, line-height `1.15`, **3–5 words max per chunk** on one clean horizontal line (broken naturally at punctuation/breath pauses >= `150ms`). Never stacks 2+ lines, never exceeds 1 chunk visible at once, and executes a hard visibility kill (`opacity: 0; visibility: hidden`) at chunk end.
- **Adaptive Container & Active Highlight:**
  - **On Light / Paper scenes (Beats 01, 05, 06, 07, 08):** Compact translucent archival capsule (`background: rgba(255, 255, 255, 0.92); border: 1px solid #DCE1EC; box-shadow: 0 8px 24px -10px rgba(10, 16, 32, 0.14)`). Spoken/upcoming words sit calmly in `#4A5468` (`opacity: 0.72`); **the active word snaps into `#1E3CC8` fill with crisp `#FFFFFF` ink (`padding: 4px 14px; border-radius: 999px`)**.
  - **On Deep Ink / Cobalt scenes (Beats 02, 03, 04, 09):** High-contrast deep capsule (`background: rgba(10, 16, 32, 0.86); border: 1px solid rgba(255, 255, 255, 0.18)`). Calm words sit in `#C9D3F5`; **the active word snaps into pure `#FFFFFF` fill with `#1E3CC8` Cobalt ink** so every syllable stays crisp even over the `#1E3CC8` Cobalt hero and `#0A1020` dark analytical sections.
- **Zero Slop Constraints:** No neon glow, no rainbow gradients, no bouncy word scaling (`scale <= 1.02` subtle settle only), no opacity doubling across parent + child.

---

## 6. MotionLib Preflight Verification (`motion-library/references/preflight-checklist.md`)

| Check | How this storyboard satisfies it |
|---|---|
| **Hook (no logo fade-in)** | Beat 01 opens at `0.0s` on Boeing's actual deleted Item 1A clause and animated cobalt strike-through. |
| **Product drives the UI** | Cursor physically enters, types `BA`, clicks `Run the audit`, and scrolls the real live Next.js app. |
| **No generic progress UI** | Beat 04 turns waiting time into 5 concrete EDGAR filings converging into `423,050 tokens · 0% trimmed` + real elapsed run timer. |
| **Readable pacing** | Median `~1.7` cuts/10s; every headline and number holds `>= 0.8s`; macro UI crops stay `>= 28px` at `1080p`. |
| **Product proof (Cold Test)** | Beat 05 stacks `Removed from Item 1A` directly over `Still in the footnotes` + `No-rationing receipt` for instant visual proof muted. |
| **Safe zones** | Subtitles stay strictly at `bottom: 86px`, while UI cards and focal copy sit above `y = 890px`. |
| **3–5 big sound hits + silence pocket** | Real `.mp3` SFX anchored 1 frame after visible cause; `0.4s` silence drop before Beat 05 payoff; `impact-bass-1` limited to 3 hero hits. |
| **Originality (no reference copy)** | Reference `Based V3` pacing & world alternation remixed via cold-open swap, Cobalt+Paper palette, `Spectral` serif filing voice, and continuous delete-stroke motif. |

---

## 7. Open Approvals Required Before Any Audio/Video Render

1. **`GATE film` & Visual Stills (`docs/storyboard/storyboard-sheet.png`):** Confirm Beat 01–09 framing, copy, and active-word subtitle styling (or name specific stills to revise).
2. **ElevenLabs v4 (`eleven_v4`):** `ELEVENLABS_API_KEY` is not yet configured in this environment. Confirm whether you want to supply an API key via secure secret prompt (`request_secret`) plus your preferred voice ID/style (calm editorial male/female narrator), or prototype first with free local TTS under the `$0` rule.
3. **Music Bed Selection (`~118–124 BPM`):** Provide a preferred track URL/file or ask us to shortlist 2–3 royalty-free minimal pulse candidates for you to audition by ear before locking the beat grid.
