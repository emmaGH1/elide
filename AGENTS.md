# AGENTS.md: Elide

> the event spec. every agent session reads this first. keep it true; date every verified fact.

- **event:** The Contextmaxxing Competition (`https://subq.ai/contextmax`), Document Intelligence + Most Viral + Grand Prize · **deadline:** `2026-12-16T07:59:00Z` = Wed Dec 16, 2026 8:59 a.m. WAT
- **singularity:** when an investor or analyst enters any US public stock ticker, they get a cited multi-year audit of silently deleted SEC 10-K risks cross-checked against every financial footnote, and Subquadratic gets a live, unrationed 350K–600K+ token single-call proof that beats RAG and dense-model long-context taxes.
- **sponsor wants:** real, public X demos proving that putting massive, unchunked context directly into Savant in one request — without rationing or trimming pages — catches cross-source truths that RAG/short-context models miss, at a fraction of dense-model long-context pricing.

## north star and journey

live in `docs/PLAN.md` (locked). progress is measured only by `node scripts/status.mjs` against `https://elide-sec.vercel.app`.

## the rubric, mapped to what proves it

| criterion | weight | what we build or show for it |
|---|---:|---|
| Use of long context | Holistic (tie-breaker #1) | Load 5 complete untrimmed SEC 10-K filings (0% trimmed, 0% RAG, ~422K+ tokens) in one `subq-savant-1.4` call, cross-checking deleted Item 1A warnings against latest financial footnotes |
| Technical execution | Holistic | Live Next.js 15 app on Vercel (`https://elide-sec.vercel.app`) with SSE progress streaming, strict JSON schema, fail-closed handling, and cached follow-up Q&A (`previous_response_id`) |
| Usefulness | Holistic | Instant audit for any US ticker (`BA`, `NVDA`, `TSLA`, `SMCI`, `META`, or any ticker in SEC EDGAR) with clickable SEC filing accession links |
| Originality | Holistic | Financial broadsheet presentation separating true deleted risks + footnote ghosts from merely relocated clauses + No-Rationing Receipt PNG export |
| Most Viral | Holistic (X reach checked Dec 18 PT) | Broadsheet aesthetic, concrete Boeing FAA/737 MAX/strike footnote catch, 1-click PNG receipt card |

## don't clone

- Official contest page example (`repo-xray` auth-path mapper): do not build a repo auth-path graph.
- Our wedge: Full multi-year SEC 10-K cross-checks (`0% trimmed`) proving whether a deleted front-page warning still lives inside the back financial footnotes.

## verified constants (do not guess)

checked live on 2026-12-13. if one fails, stop and re-verify; never invent a replacement.

| thing | value | how verified |
|---|---|---|
| SubQ API Responses endpoint | `https://api.subq.ai/v1/responses` | Live spike (`spike/spike_full_10k.mjs`, HTTP 200) |
| SubQ API Chat Completions (live primary) | `https://api.subq.ai/v1/chat/completions` (`stream: true`, `reasoning_effort: "low"`, `max_tokens: 7500`) | Live 5-10K benchmark (`44.5s` cold, `99.97%` automatic KV prefix cache hit) |
| SubQ Savant model ID | `subq-savant-1.4` (alias `subq-savant-latest`) | `GET /v1/models` + `docs.subq.ai/using-the-api/models/` |
| Vercel AI Gateway fallback | `https://ai-gateway.vercel.sh/v1/chat/completions` (`subquadratic/subq-savant-1.4`) | `docs.subq.ai/cookbook/integrations/vercel-ai-gateway/` |
| SEC EDGAR submissions API | `https://data.sec.gov/submissions/CIK{cik10}.json` + `https://www.sec.gov/files/company_tickers.json` | Live Boeing spike (`2,032,696` bytes across 5 untrimmed 10-Ks) |
| Deployed target URL | `https://elide-sec.vercel.app` | Checked 404 unclaimed; Vercel CLI `emmagh1` active |

## gotchas found so far

- `subq-savant-1.4` returns HTTP `400` if `temperature` != `1` or if `reasoning.effort` is `none`. Omit `temperature` and use `"low"` / `"high"` / `"max"`.
- `subq-savant-1.4` shares `max_output_tokens` between reasoning and visible output: `6000` truncated our 5-filing Boeing JSON (`incomplete_details: max_output_tokens`), whereas `16000` succeeded in `39,758 ms` (`422,877` input / `1,932` output tokens).
- `POST https://api.subq.ai/v1/chat/completions` (`stream: true`, `reasoning_effort: "low"`, `max_tokens: 7500`, shared `[system, corpus]` prefix) is the live primary path for `/api/audit` (~40–50s cold, `99.97%` automatic KV prefix cache hit on repeat/follow-up calls), avoiding `/v1/responses` strict-schema reasoning tails (~110–140s), while `/v1/responses` stays supported for `resp_`-prefixed follow-ups.
- SEC EDGAR requires a descriptive `User-Agent` header (`ElideSEC/1.0 contact@elide-sec.local`) or returns HTTP 403.
- `checks/journey.mjs` requires exact `data-elide` attributes: `app-ready`, `ticker-input`, `focus-input`, `run-audit`, `audit-result`, `deleted-risk-card`, `no-rationing-receipt`, `relocated-section`, `audit-error`.

## invariants

- NEVER edit `docs/PLAN.md`, `checks/journey.mjs`, `scripts/status.mjs`, or `scripts/preflight.mjs` without `replan <why>`.
- No mock/fake data in `/api/audit`; `/api/audit` must return real `subq-savant-1.4` output with `runTag` echoed cleanly, and fail closed on block/error.
- Never commit `.env` or print `SUBQ_API_KEY`.
- Progress is `node scripts/status.mjs`.

## visual direction (locked for Opus 5.5 frontend)

- Financial broadsheet (`#FAF8F4` warm paper, `#141413` ink, `#B91C1C` crimson redline strikeout, `#B45309` amber footnote highlight, `#D6D1C7` 1px hairline rules, `#0F3D8C` deep archival blue footer).
- Typography: `Newsreader` (serif masthead & headlines), `Inter` (clean body), `IBM Plex Mono` (ticker ribbon, SEC metadata, perforated No-Rationing Receipt).
- Layout motifs from user references: boxed newspaper masthead + horizontal top ticker ribbon (`Hollywood Factory`), 1px hairline column grid (`NYT Opinion`), deep Prussian-blue editorial footer with SVG horizon engraving (`sequel`), zero fake SaaS gradients/glows/blobs.
