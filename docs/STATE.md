# state
> 2026-12-14 19:05Z: the human reviewed r4. Process: storyboards first, then their approval, then implementation with rendered proof per change. The storyboards are being made by a child (`video/storyboard/r5/`): 2–3 intro concepts that keep the plane, a blue/white + 1 accent style pass with no grey or subscript text, plain lower subtitles hidden when kinetic text shows the same words, the old paper split at ~0:21, no stopwatch by Ask Savant, and a new sound at ~1:24 (candidates in `video/renders/sfx-1m24/`). Voice: "Elide" is said 2 ways; samples are in `video/renders/` (`elide-pronunciations.wav`, `pron-A-ih-LIDE.mp3`, `pron-B-EE-lide.mp3`), waiting for the human to choose. NO film code changes until they approve. Freeze is 2026-12-15T04:53Z.

> progress is not written here. it's measured: `node scripts/status.mjs` (latest board in `evidence/status/latest.json`).

run: working

## next action

- GATE film approved 2026-12-14 (v5). Review r1 (after the human's 12 notes) rendered: `video/renders/elide-film-review-r1-720.mp4` (152 s, bed F; voice sync verified by transcription within 0.1 s; fixes logged in `video/film/REVIEW.md`). Waiting for the human's notes on r1; fixes only. Rebuild: `node video/film/tools/build.mjs` -> `python3 video/tools/master.py bed-f 0` -> `npx hyperframes render video/film`. After approval: YouTube upload by the human, film link in README, GitHub push / X post / form need `allow:`. Disk /data is ~96% full: delete old renders before new ones. Freeze at 2026-12-15T04:53Z.

## later (parked: moves no journey step yet)

- Remaining for submission: demo film storyboard (`docs/FILM.md` + `GATE film`), disqualifiers check in `docs/BRIEF.md`, `SUBMISSION.md`, public GitHub push, and X launch post (`allow:` gated).

## strategy log

- 2026-12-13 · Redesign (Opus 5.5, Unvibe rules): cobalt hero with 10-K word-field landscape, Mona Sans + Spectral (filing words only), no warm grounds or gradients, ASCII erosion on the cut section, landscape footer; designed phone layout and results screen. Deployed `7bb9e86`, J1-J3! green, live BA run 47.5 s in recording.

- 2026-12-13 · Founder X screenshots: Alex Whedon emphasized "stop rationing tokens / stop attaching only the pages you think matter" and "harnesses need to adapt" -> upgraded Elide from Risk Factors only to 100% untrimmed multi-year 10-Ks + footnote cross-check + cached follow-up Q&A.
- 2026-12-13 · Phase-0 spike: 5 full untrimmed Boeing 10-Ks (2.03 MB / 422,877 tokens) passed in 39.8s once `max_output_tokens` was raised from 6,000 to 16,000.
- 2026-12-13 · Live Vercel deploy (`fec2665` / `c4323e3`) + `node scripts/status.mjs`: **4/4 journey steps green** at `390x844` (`J1` ✓, `J2 [sponsor]` ✓ `423,050` tokens / `0% trimmed` / `52.2s` / `$0.0439`, `J3` ✓, `J3!` ✓). Live `/api/followup` returned HTTP 200 in `15.9s` with `422,912 / 423,079` (`99.96%`) cached tokens.

## handoff

- working on: waiting on human approval of `GATE film`, ElevenLabs v4 voice/key, and music track (`docs/FILM.md` + `docs/storyboard/`) · passing deploy: `a4802d6` (`J1`–`J4` green) · verified live checks: `node scripts/check-live.mjs` (`5/5` pass) · DO NOT invoke `ffmpeg` or render film until human approves `GATE film`.

## friction log

- 2026-12-13 · `subq-savant-1.4` · expected `max_output_tokens: 6000` to fit 4 risks + reasoning · saw `incomplete_details: max_output_tokens` at 3,991 reasoning + ~2,009 text tokens · fix: set `max_output_tokens: 16000` and concise quote guidance.
- 2026-12-13 · `/api/audit` on Vercel (`deploy 10c334a`) · `/v1/responses` with strict `json_schema` generated 4,000–6,000+ reasoning tokens (>110s, failing `J2`) · saw direct streaming probes take only 7–15s prefill at 55–68 tok/s decode · fix: switched `runLiveAudit` to streaming `POST /v1/chat/completions` (`reasoning_effort: "low"`, `max_tokens: 7500`, brief-reasoning prompt + deterministic normalizer, shared `[system, corpus]` cache prefix), cutting live `BA` audit to `52.2s` and giving `99.96%` KV cache hits on `/api/followup`.

## limits and disclosures

- Initial-load `BA` preview card is explicitly labelled as the Dec 13 verified snapshot (`resp_01a26f1c582473fe95bac534ab706002`), while clicking Run Live Audit always hits live SEC EDGAR + live Savant 1.4.
- Shared `/tmp` tmpfs is near 100% on the dev VM; local build/deploy/check commands should use `TMPDIR=/data/home/.tmp`.
