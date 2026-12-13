# state

> progress is not written here. it's measured: `node scripts/status.mjs` (latest board in `evidence/status/latest.json`).

run: working

## next action

- Build backend (`src/lib/`, `src/app/api/`) + Broadsheet UI via Opus 5.5, deploy to `https://elide-sec.vercel.app`, and pass `J1`, `J2`, `J3`, `J3!` via `node scripts/status.mjs`.

## later (parked: moves no journey step yet)

- Multi-ticker baseline comparison runs (2–3 additional tickers for `CLAIMS.md` / `JUDGES.md`), PNG/OG social polish, README product page, and demo film storyboard (`docs/FILM.md`).

## strategy log

- 2026-12-13 · Founder X screenshots: Alex Whedon emphasized "stop rationing tokens / stop attaching only the pages you think matter" and "harnesses need to adapt" -> upgraded Elide from Risk Factors only to 100% untrimmed multi-year 10-Ks + footnote cross-check + cached follow-up Q&A.
- 2026-12-13 · Phase-0 spike: 5 full untrimmed Boeing 10-Ks (2.03 MB / 422,877 tokens) passed in 39.8s once `max_output_tokens` was raised from 6,000 to 16,000.

## handoff

- working on: Step 2-5 BUILD (Next.js scaffold + API + Opus 5.5 UI + Vercel deploy) · last commit: 2a0fb4a · half-done: none · don't redo: Phase-0 spike (`evidence/phase0-full-10k-spike.json`).

## friction log

- 2026-12-13 · `subq-savant-1.4` · expected `max_output_tokens: 6000` to fit 4 risks + reasoning · saw `incomplete_details: max_output_tokens` at 3,991 reasoning + ~2,009 text tokens · fix: set `max_output_tokens: 16000` and concise quote guidance.

## limits and disclosures

- Initial-load `BA` preview card is explicitly labelled as the Dec 13 verified snapshot (`resp_01a26f1c582473fe95bac534ab706002`), while clicking Run Live Audit always hits live SEC EDGAR + live Savant 1.4.
