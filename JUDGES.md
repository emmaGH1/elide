# For judges and automated reviewers

Every scored claim Elide makes, where it lives in the code, the check that tests it, and the command that proves it. Commands run from a fresh checkout with no login, no install, and no API key.

**What Subquadratic supplied:**
- `subq-savant-1.4` 4M-context model, streaming Chat Completions (`POST https://api.subq.ai/v1/chat/completions`), automatic KV prefix caching, and Responses API continuation (`POST https://api.subq.ai/v1/responses` with `previous_response_id`) at flat token pricing (`$0.10/M` uncached input, `$0.01/M` cached input, `$0.50/M` output).

**What we added on top:**
- Untrimmed 5-year SEC EDGAR Form 10-K retriever (`src/lib/sec.ts`), Item 1A deletion-vs-relocation taxonomy paired with Item 7/8 financial footnote cross-checks (`src/lib/savant.ts`), SSE progress relay with fail-closed validation (`src/app/api/audit/route.ts`), deterministic No-Rationing Receipt + PNG proof card (`src/components/NoRationingReceipt.tsx`, `src/components/proofCardCanvas.ts`), labelled saved-run credit backup (`src/components/ElideApp.tsx`), and live SEC baseline verification (`evidence/baseline-verification.json`).

## One command for the live claims

```bash
node scripts/check-live.mjs
```

Node 20+, zero `npm install`, no login, and no API key. Checks live production SSR & routes on `https://elide-sec.vercel.app`, all 5 committed untrimmed Savant runs, the phone journey board (`J1`–`J4`), SEC EDGAR cross-verification (`15/15` quotes and `4/4` footnote dollar catches), and live fail-closed `400` validation. Expected last line: `5 of 5 passed.`

## Judging criteria map

| Criterion | How Elide proves it | Proof |
|---|---|---|
| **Use of long context** *(tie-breaker #1)* | Sends 5 complete untrimmed SEC 10-Ks (`328K–677K` tokens, `0% trimmed`, zero RAG) in one `subq-savant-1.4` request to verify `15/15` absent prior quotes (`0/15` in single-filing RAG) and `4/4` `still_in_footnotes` dollar balances (`0/4` in trimmed Item 1A) | [`src/lib/sec.ts:136`](src/lib/sec.ts#L136), [`src/lib/savant.ts:264`](src/lib/savant.ts#L264), [`evidence/baseline-verification.json`](evidence/baseline-verification.json) |
| **Technical execution** | Live Next.js 15 app with SSE streaming, 4s keep-alives, automatic prefix caching (`99.96%` follow-up cache hit), strict normalizer, fail-closed error states, and `5/5` green automated phone checks on deploy `a7bb173` | [`src/app/api/audit/route.ts:8`](src/app/api/audit/route.ts#L8), [`src/app/api/followup/route.ts:7`](src/app/api/followup/route.ts#L7), [`evidence/status/latest.json`](evidence/status/latest.json) |
| **Usefulness** | Instant audit for any US ticker in SEC EDGAR (no login), exact SEC accession links on every card, separation of deleted vs moved clauses, plus follow-up Q&A over all 5 cached reports | [`https://elide-sec.vercel.app`](https://elide-sec.vercel.app), [`evidence/runs/`](evidence/runs/) |
| **Originality** | Cross-examines dropped front-page Item 1A warnings directly against Item 7/8 balance-sheet footnotes and ships a 1-click X Proof Card comparing Savant vs dense long-context surcharges | [`src/components/NoRationingReceipt.tsx:8`](src/components/NoRationingReceipt.tsx#L8), [`src/components/proofCardCanvas.ts:64`](src/components/proofCardCanvas.ts#L64) |
| **Most Viral** | Cut-mark narrative scroll opener, high-contrast cobalt/paper broadsheet editorial layout, verified Boeing/Nvidia/SMCI catches, `/og.png` social preview, and 1-click `1200×675` PNG export | [`docs/img/proof-card.png`](docs/img/proof-card.png), [`public/og.png`](public/og.png) |

## Claims, code, tests

| Claim | Code | Test | Show it |
|---|---|---|---|
| Fetches and assembles 5 complete US 10-K filings per ticker with `0% trimmed` HTML/XBRL tag cleanup only | [`src/lib/sec.ts:136`](src/lib/sec.ts#L136) (`fetchUntrimmedTenKs`) | `J2` (`trimmedPct === 0`, `filingsLoaded >= 5`) in [`checks/journey.mjs:90`](checks/journey.mjs#L90) | [`evidence/status/J2-savant-live.json`](evidence/status/J2-savant-live.json) or `node scripts/check-live.mjs` |
| Runs one streamed `subq-savant-1.4` Chat Completions audit over SSE and fails closed with zero fake results on invalid input or API error | [`src/lib/savant.ts:264`](src/lib/savant.ts#L264) (`runLiveAudit`), [`src/app/api/audit/route.ts:8`](src/app/api/audit/route.ts#L8) | `J2`, `J3!` in [`checks/journey.mjs:163`](checks/journey.mjs#L163) & live invalid-ticker check in [`scripts/check-live.mjs`](scripts/check-live.mjs) | `node scripts/check-live.mjs` (or `curl -s -X POST https://elide-sec.vercel.app/api/audit -H "content-type: application/json" -d '{"ticker":"BAD!!!"}'`) |
| Pre-registered baseline claim `c1` held: `15/15` deleted quotes verified in prior SEC EDGAR filings (`13/15` exact cited year, `2` one year earlier) and `0/15` present in latest filing; `4/4` footnote dollar catches verified (`0/4` if footnotes trimmed) | [`src/lib/savant.ts:13`](src/lib/savant.ts#L13) (`buildAuditSystemPrompt`) | Pre-run claim in [`CLAIMS.md`](CLAIMS.md) checked against live SEC EDGAR HTML in [`evidence/baseline-verification.json`](evidence/baseline-verification.json) | `node -e 'const b=require("./evidence/baseline-verification.json"); console.log(b.totals.quotesVerifiedAcrossPriorFilings+"/15 prior", b.totals.quotesAbsentFromLatestSecFiling+"/15 absent", b.totals.stillInFootnotesVerifiedInLatestSecFiling+"/4 footnotes", "$"+b.totals.savantTotalCostUsd)'` |
| Shared `[system, corpus]` prompt layout yields automatic KV prefix cache hits on repeat audits and follow-up Q&A | [`src/lib/savant.ts:288,469`](src/lib/savant.ts#L469) (`runCachedFollowup`), [`src/app/api/followup/route.ts:7`](src/app/api/followup/route.ts#L7) | Cached Boeing audit (`423,040 / 423,050` cached tokens in `13.0s`) and live `/api/followup` (`422,912 / 423,079` cached in `15.9s`) | [`evidence/runs/BA-2026-12-13.json`](evidence/runs/BA-2026-12-13.json) & [`docs/STATE.md`](docs/STATE.md) |
| Computes No-Rationing Receipt (`0% trimmed`, tokens, latency, Savant vs Haiku/Gemini/Sonnet cost) and renders `1200×675` X Proof Card PNG | [`src/lib/savant.ts:28`](src/lib/savant.ts#L28) (`buildNoRationingReceipt`), [`src/components/NoRationingReceipt.tsx:8`](src/components/NoRationingReceipt.tsx#L8), [`src/components/proofCardCanvas.ts:64`](src/components/proofCardCanvas.ts#L64) | `J3` in [`checks/journey.mjs:135`](checks/journey.mjs#L135) & [`scripts/check-live.mjs`](scripts/check-live.mjs) | [`https://elide-sec.vercel.app`](https://elide-sec.vercel.app) → click **Download proof card** |
| When live Savant credits run out, replays labelled saved runs for `BA`/`NVDA`/`TSLA`/`SMCI`/`META` (`"Saved from a live Savant run"`) and fails closed for all other tickers | [`src/app/api/audit/route.ts:31,96`](src/app/api/audit/route.ts#L31), [`src/components/ElideApp.tsx:94,139,204`](src/components/ElideApp.tsx#L94) | `J4` in [`checks/journey.mjs:181`](checks/journey.mjs#L181) | [`public/saved-runs/`](public/saved-runs/) & `J4` row in [`evidence/status/latest.json`](evidence/status/latest.json) |
| Phone-width `390×844` responsiveness (`0` horizontal overflow), SSR landing, `/llms.txt`, and social OG metadata | [`src/app/layout.tsx:25,53`](src/app/layout.tsx#L25), [`public/llms.txt`](public/llms.txt), [`public/og.png`](public/og.png) | `J1`, `J3`, `J4` in [`checks/journey.mjs:71`](checks/journey.mjs#L71) & `node scripts/check-live.mjs` | [`node scripts/check-live.mjs`](scripts/check-live.mjs) |

## What's live and where

| Surface | Status | Link / Notes |
|---|---|---|
| Production web app | **Live** (`deploy a7bb173`) | [`https://elide-sec.vercel.app`](https://elide-sec.vercel.app) (`J1`–`J4` green at `390×844`, verified [`evidence/status/latest.json`](evidence/status/latest.json)) |
| Build & health routes | **Live** | [`/version.json`](https://elide-sec.vercel.app/version.json), [`/llms.txt`](https://elide-sec.vercel.app/llms.txt), [`/og.png`](https://elide-sec.vercel.app/og.png) |
| Live audit & follow-up APIs | **Live** (uses production `SUBQ_API_KEY`) | `POST /api/audit` (SSE, `13s–117s` depending on company & cache state; cold first-time tickers like `AAPL`/`SMCI` can run `60–120s`) and `POST /api/followup` |
| Labelled saved-run backup | **Live on outage (`J4`)** | [`public/saved-runs/{BA,NVDA,TSLA,SMCI,META}.json`](public/saved-runs/BA.json) — shown only when live Savant returns `savant_unavailable` (`401`/`402`/`403`/`429` or missing key); never labelled live |
| Vercel AI Gateway fallback | **Coded, inactive** | Free Vercel tier blocked `subquadratic/subq-savant-1.4` during testing, so no `AI_GATEWAY_API_KEY` is configured on Vercel; activates automatically only if a paid gateway key is set |
| Known data discrepancy (disclosed) | **Documented** | In SEC EDGAR verification of all 15 deleted warnings, 15/15 match verbatim in loaded prior filings, while 2/15 (`META` pandemic growth volatility, `TSLA` COVID-19 macro impact) emitted a `last_seen_filing_date` 1 year newer than the prior filing containing that exact sentence |
| Which commit is live | **Match** | The app reports `a7bb173`, its ID in the private working repo. Private planning notes were removed from the history before publishing, which changed the IDs, so here it is commit [`4599679`](https://github.com/emmaGH1/elide/commit/4599679). The app code has not changed since. |
| Film (2:32) | **Live** | [https://youtu.be/00vRZUNL-I4](https://youtu.be/00vRZUNL-I4), made from real Boeing runs |
