# state

> progress is not written here. it's measured: `node scripts/status.mjs` (latest board in `evidence/status/latest.json`).

run: working

## next action

- GATE film approved 2026-12-14 (v5). Film build lives in `video/`. Done: voice (8 takes, p4 now 'Eleven seconds later'; timeline `video/tools/timeline.json`, 2:31); HyperFrames composition `video/film/` (21 beats, captions, cues.json; `node video/film/tools/build.mjs` regenerates it); 12 ElevenLabs SFX (`video/assets/sfx/`); master mix `python3 video/tools/master.py <bed> [offset]` -> `video/film/assets/mix/master.wav` (-15 LUFS), which the composition uses as its only audio; render path tested. Human rejected beds a-c as documentary; product-demo beds d/e/f are waiting for their pick (`video/assets/mix/rough-bed-{d,e,f}.mp3`). Next: on pick, run master.py with that bed, render ONE 720p review copy (`npx hyperframes render video/film`), share it with the human, then fixes only. Freeze at 2026-12-15T04:53Z.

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
