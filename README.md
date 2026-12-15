<p align="center"><img src="docs/img/banner.png" alt="Elide: Find the risks a company's 10-K stopped mentioning." width="100%"></p>

<h3 align="center">Enter any US ticker. Catch the risk warnings silently dropped across five whole 10-K annual reports — and check if the exposure still sits in the financial footnotes.</h3>

<p align="center">
  <a href="https://elide-sec.vercel.app"><b>▶ Try Boeing (BA) live</b></a> ·
  <a href="https://youtu.be/00vRZUNL-I4"><b>▶ Watch the film (2:32)</b></a> ·
  <a href="#judges-start-here">Judges start here</a>
</p>

<p align="center">
  <a href="https://youtu.be/00vRZUNL-I4"><img src="docs/img/film.jpg" alt="Play the Elide film: searching Boeing's latest annual report for Flight 1282 in the risk factors finds 0 of 0" width="820"></a>
  <br><em>Real Boeing runs on film: the warning that went missing, and the footnote that still lists the lawsuits.</em>
</p>

<p align="center">
  <img src="docs/img/hero-live.png" alt="Elide live Boeing audit showing deleted Item 1A warnings alongside the No-rationing receipt" width="820">
  <br><em>Open the live app and press "Run the audit" on Boeing (BA) or Nvidia (NVDA) to see deleted warnings matched against Item 7 and Item 8 financial footnotes in one call.</em>
</p>

Across five public companies (25 complete annual 10-K filings, 2.31 million input tokens, 0% trimmed), Elide with SubQ Savant verified **15 of 15** dropped warnings in prior filings and traced **4 of 4** still-active exposures back to the latest financial notes, whereas searching only the latest year's filing finds **0 of 15** absent sentences and reading the Risk Factors sections alone finds **0 of 4** of those footnotes ([full comparison below](#against-the-baseline)).

When an investor or analyst submits a ticker, Elide fetches five complete SEC EDGAR annual filings without chunking, retrieval, or page selection and passes the full corpus to SubQ Savant 1.4 (`subq-savant-1.4`) in one streamed call. No sentence was hand-selected or truncated: Boeing's five 10-Ks (`2.03 MB`, `423,050` tokens) were read end-to-end for **$0.0438** cold (and **$0.0047** when cached), compared to **$0.86–$1.30** on dense models charging long-context premiums.

Live runs execute directly against SEC EDGAR and Savant when requested; if the competition key's free credit runs out, the five example companies (`BA`, `NVDA`, `TSLA`, `SMCI`, `META`) stay inspectable from labelled saved runs recorded on December 13, while any other ticker reports the outage instead of guessing. Every audited report also checks merely moved or reworded clauses separately, supports cached follow-up questions over the same filings, and exports a 1-click X proof card image.

<p align="center">
  <img src="docs/img/proof-card.png" alt="Elide downloadable X proof card summarizing the Boeing audit and No-rationing receipt" width="680">
  <br><em>One click exports a shareable proof card pairing the caught deletion with the un-trimmed token receipt.</em>
</p>

## Judges start here

About 90 seconds, no login required, works cleanly on phone or desktop:

1. Open **[elide-sec.vercel.app](https://elide-sec.vercel.app)** → the verified Boeing walkthrough is on screen and `BA` is pre-filled in the ticker box.
2. Start with **`BA`** (about `13–52s`) or **`NVDA`** (`~27s`), and press **Run the audit** → Elide streams progress as SEC EDGAR downloads all 5 complete 10-K filings (`0% trimmed`) and SubQ Savant 1.4 (`subq-savant-1.4`) cross-checks dropped Item 1A risks against Item 7 and Item 8 footnotes. *(Note on latency: uncached multi-filing filings like `SMCI` [`3.22 MB`, `676,909` tokens] or first-time cold tickers such as `AAPL` take roughly `60–120s` while Savant reasons over every page end-to-end.)*
3. Check two places on the result → **Still in footnotes** (showing exact dollar figures and Note numbers from the latest filing alongside clickable SEC accession links) and the **No-rationing receipt** (`0% trimmed`, input tokens, latency, and Savant cost vs dense models), then try **Ask Savant** below it for a prefix-cached follow-up question (`~99.96%` cached input tokens).

Every claim with code, data, and runnable check: [JUDGES.md](JUDGES.md), [CLAIMS.md](CLAIMS.md), and [scripts/check-live.mjs](scripts/check-live.mjs).

## Verify it yourself in 30 seconds

```bash
node scripts/check-live.mjs
# → 5 of 5 passed.
```

Requires Node 20+, no `npm install`, and no API key. It checks live production SSR and routes (`/`, `/llms.txt`, `/og.png`, `/version.json`), all 5 committed live Savant outputs in `evidence/runs/`, the mobile end-to-end journey board (`J1`–`J4`), SEC EDGAR verification of all 15 deleted quotes and 4 footnote catches, and live `POST /api/audit` fail-closed `400` validation.

## How it works

1. **Resolve company & pull complete filings (`src/lib/sec.ts`):** Looks up the ticker in SEC EDGAR submissions JSON, downloads the last five `10-K` primary documents, removes HTML markup, scripts, inline XBRL hidden headers, and whitespace only, and leaves **100% of filing text intact (`0% trimmed`)**.
2. **Stream one un-chunked audit (`src/lib/savant.ts`, `src/app/api/audit/route.ts`):** Sends the stable `[systemPrompt, corpus]` prefix to SubQ Savant 1.4 (`POST https://api.subq.ai/v1/chat/completions`, `stream: true`, `reasoning_effort: "low"`, `max_tokens: 7500`) over SSE with 4-second keep-alive pings so long runs stay connected without timing out.
3. **Separate deletions from relocations:** Prompts Savant to return strictly cited JSON separating genuine Item 1A removals (`deleted_risks`), footnote exposure verification (`still_in_footnotes` vs `resolved_or_recharacterized` vs `absent_everywhere`), and clauses that were only relocated (`relocated_not_deleted`).
4. **Compute the No-Rationing Receipt:** Records actual `input_tokens`, `cached_tokens`, `output_tokens`, `reasoning_tokens`, bytes read, latency, and Savant cost (`$0.10/M` uncached in, `$0.01/M` cached in, `$0.50/M` out) beside dense-model pricing with long-context surcharges.
5. **Continue in-context follow-ups (`src/app/api/followup/route.ts`):** Reuses the exact `[systemPrompt, corpus]` prefix (or `previous_response_id` on `resp_` IDs) so follow-up questions re-read all 5 filings at `~99.96%` prefix cache hit rate (`15.9s` live verified).

## Built on SubQ Savant

| Subquadratic feature | What it does in Elide | Where in code |
|---|---|---|
| `subq-savant-1.4` 4M-context model | Reads five whole 10-Ks (`328K–677K` tokens) in one pass with zero chunking or RAG | [`src/lib/savant.ts`](src/lib/savant.ts) |
| Streaming Chat Completions + SSE relay | Streams live progress & output tokens within serverless limits without strict-schema timeouts | [`src/app/api/audit/route.ts`](src/app/api/audit/route.ts) |
| Automatic KV prefix caching | Keeps `[system, corpus]` byte-identical so follow-ups & repeat runs hit `~99.96%` cache | [`src/lib/savant.ts`](src/lib/savant.ts) |
| Responses API (`previous_response_id`) | Supported automatically whenever a response ID carries a `resp_` prefix | [`src/lib/savant.ts`](src/lib/savant.ts) |
| Vercel AI Gateway (`subquadratic/subq-savant-1.4`) | Coded fallback trigger on payment/auth refusal when a Gateway key with credit is attached | [`src/lib/savant.ts`](src/lib/savant.ts) |

**What we added on top:** Untrimmed SEC EDGAR filing resolution across 5 fiscal years, Item 1A deletion-vs-relocation taxonomy tied to Item 7/8 financial footnote cross-checks, fail-closed error handling, deterministic No-Rationing Receipt comparison, and canvas PNG card export.

## Against the baseline

All baseline claims were locked before running comparison verification ([CLAIMS.md](CLAIMS.md)); raw Savant outputs sit in [`evidence/runs/`](evidence/runs/) and automated SEC EDGAR cross-verification in [`evidence/baseline-verification.json`](evidence/baseline-verification.json).

| Setup | Deleted warnings recovered verbatim | Active footnote exposure caught (`still_in_footnotes`) | Total cost (5 firms) |
|---|---|---|---|
| **Elide + SubQ Savant 1.4 (`0% trimmed`, 5 full 10-Ks)** | **15 of 15** verified in loaded SEC filings (`13 of 15` on exact cited year) | **4 of 4** verified in the cited Note of the latest filing | **$0.1609** |
| **Baseline A: Single-filing current-year RAG** | **0 of 15** (deleted text does not exist in latest filing) | Cannot flag a contradiction with a prior deletion | — |
| **Baseline B: Trimmed Item-1A-only multi-year diff** | Can detect Item 1A differences when sections fit | **0 of 4** (Item 7 & Item 8 financial notes are trimmed out) | — |

| Ticker | Filings | Input tokens (`0% trimmed`) | Latency | Savant cost | Haiku 5.5 (5× tax) / Gemini 3.1 (2× tax) / Sonnet | Highlight caught in footnotes |
|---|---|---:|---:|---:|---|---|
| **BA** | 5 (`2.03 MB`) | 423,050 | 13.0s *(cached)* | $0.0047 *($0.0438 cold)* | $1.07 / $1.28 / $0.86 | Customer financing (`Note 11` `$241M`, `$170M` 777s) & Alaska Flight 1282 lawsuits (`Note 23`: still pending, no loss estimate given) |
| **NVDA** | 5 (`1.65 MB`) | 328,277 | 27.2s | $0.0336 | $0.84 / $1.00 / $0.67 | Commercial paper risk cut while `Note 11` expands facility `$575M → $25.0B` (`$8,468M` notes) |
| **SMCI** | 5 (`3.22 MB`) | 676,909 | 117.2s | $0.0711 | $1.78 / $2.11 / $1.42 | Convertible repurchase risk cut while `Note 9` carries `$4,725.0M` principal within `~$8.7B` debt |
| **META** | 5 (`2.39 MB`) | 465,062 | 58.3s | $0.0076 *(cached)* | $1.24 / $1.48 / $0.99 | Pandemic growth/no-dividend warnings removed; `Note 12` records `$5.32B` dividends |
| **TSLA** | 5 (`2.05 MB`) | 420,713 | 56.7s | $0.0439 | $1.09 / $1.29 / $0.88 | SUNY Gigafactory NY obligation (`$41M`) & ESG scrutiny dropped from Item 1A |

## Proof

| Claim | Evidence |
|---|---|
| `423,050` tokens (`0% trimmed`), `3` deleted risks, `41.7s` cold run on production `deploy a7bb173` (15 Dec) | Live phone journey `J2` ([`evidence/status/J2-savant-live.json`](evidence/status/J2-savant-live.json), `chatcmpl-mxo5rfac_9c6bay`) |
| Prefix caching cuts follow-up latency & cost (`99.96%` cached input tokens) | Live `/api/followup` check (`422,912 / 423,079` cached tokens, `15.9s`) recorded in [`docs/STATE.md`](docs/STATE.md) |
| All 15 deleted risk quotes across 5 firms come verbatim from SEC EDGAR and 4/4 active footnote exposures match Item 7/8 notes | [`evidence/baseline-verification.json`](evidence/baseline-verification.json) & [`evidence/runs/`](evidence/runs/) |
| App fails closed on Savant errors and serves labelled saved runs on outage (`J3!`, `J4`) | [`evidence/status/latest.json`](evidence/status/latest.json) (`5/5` green on `a7bb173`) & [`node scripts/check-live.mjs`](scripts/check-live.mjs) |

<details>
<summary><b>Run it yourself</b></summary>

```bash
git clone https://github.com/emmaGH1/elide.git
cd elide
npm install
export SUBQ_API_KEY="your-subq-api-key"
npm run dev
```

Repo map:

| Path | What |
|---|---|
| `src/lib/sec.ts` | SEC EDGAR CIK lookup, HTML cleanup, 5-year complete 10-K assembly (`0% trimmed`) |
| `src/lib/savant.ts` | Streaming `subq-savant-1.4` client, normalizer, No-Rationing Receipt builder, cached follow-up |
| `src/app/api/audit/route.ts` | SSE live audit endpoint with 4s keep-alive pings and fail-closed HTTP `400`/`503`/stream handling |
| `src/app/api/followup/route.ts` | Cached follow-up Q&A endpoint |
| `src/components/` | Interactive audit workspace (`ElideApp.tsx`), cut animation, report, receipt, PNG proof card |
| `evidence/runs/` | 5 committed real `subq-savant-1.4` runs (`BA`, `NVDA`, `TSLA`, `SMCI`, `META`) |
| `scripts/check-live.mjs` | Zero-install judge verification script |

</details>

## What's real and what's simulated

| Part | Real, simulated or precomputed | Why |
|---|---|---|
| Live audit & follow-up Q&A (`POST /api/audit`, `POST /api/followup`) | **Real** | Hits live `data.sec.gov` / `sec.gov` and live `api.subq.ai` (`subq-savant-1.4`) every time you run a ticker or ask a question. Never returns invented output on failure. |
| Initial page walkthrough (`Verified live run`) | **Real run, precomputed on load** | Displays the verified Dec 13 live Boeing (`BA`) Savant run (`resp_01a26f1c582473fe95bac534ab706002`) so judges see a concrete report before running a 45-second query. |
| Out-of-credit backup (`BA`, `NVDA`, `TSLA`, `SMCI`, `META`) | **Real saved runs from 13 Dec (`J4`)** | Because SubQ's free window closed Dec 13 and minimum account top-up is `$10`, preset examples replay their genuine Dec 13 runs (explicitly labelled `"Saved from a live Savant run"` with run ID) if live credits run dry; all other tickers fail closed. |
| Dense-model cost rows on receipt | **Calculated comparison** | Computed directly from the run's real `input_tokens` and `output_tokens` at published long-context pricing (`5× >100K`, `2× >200K`) rather than paying dense APIs on every user request. |

## Scope

- **Latency & timeout envelope:** Reading 5 complete filings (`1.6M–3.2M` chars) takes `13s–58s` on most runs and up to `~117s` (`SMCI`, `676K` tokens) when cold; Vercel serverless `maxDuration` is `300s` and SubQ calls timeout cleanly at `180s`.
- **Two 1-year date shifts caught in verification:** All 15 Savant-quoted warnings match verbatim in SEC EDGAR, and all 15 are absent in the latest 10-K; 2 of the 15 (`META` pandemic growth volatility and `TSLA` COVID-19 macro impact) emitted a `last_seen_filing_date` one fiscal year newer than the prior filing containing the exact sentence.
- **A dollar figure to read carefully:** In the saved Boeing run, Savant mentions Note 23's `$244M` fine and `$445M` family fund beside the Flight 1282 lawsuits. Those amounts come from the Justice Department agreement over the 2018 and 2019 737 MAX accidents. For Flight 1282, Boeing says it cannot reasonably estimate a loss.
- **The film:** It shows real Boeing runs from 14 December: the main one (`chatcmpl-mxmxs17x_pk2fmd`) took `61.4s` and cost `$0.0066` from cache, and the cold cost, `$0.0440`, comes from an earlier run that day (`chatcmpl-mxmwuz41_si3xpt`). Savant's picks can vary between runs, so the three warnings it names can differ from the saved run; the Flight 1282 finding that opens the film is in the saved 13 December run. The narration is an AI voice, the music and sound effects are generated, and the filing pages are redrawn from the SEC text.
- **Coverage & disclaimer:** Works on US public companies filing Form `10-K` on SEC EDGAR (`20-F`/`40-F` foreign filers not indexed). Research audit tool only — not investment advice.

## Credits

- **App:** [Next.js](https://nextjs.org), [React](https://react.dev) and [Tailwind CSS](https://tailwindcss.com) (MIT), [Playwright](https://playwright.dev) for the checks (Apache 2.0), and the Mona Sans and Spectral typefaces (SIL Open Font License).
- **Film:** made with HyperFrames and [GSAP](https://gsap.com); voice, music and sound effects generated with [ElevenLabs](https://elevenlabs.io).
- **Data:** annual reports from [SEC EDGAR](https://www.sec.gov/edgar). Company names are used only to identify the filings. Elide is not affiliated with or endorsed by any of these companies or the SEC.

Built for **The Contextmaxxing Competition** (Subquadratic / SubQ Savant) · Best Document Intelligence · Most Viral · Grand Prize · AI coding assistants used: Claude Code (`Claude Opus 5.5`) and Antigravity (`Gemini Pro`) · [MIT License](LICENSE)
