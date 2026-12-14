# plan: Elide

> the human's. the agent drafts it in the plan phase; after the human passes the plan gate the rails lock it. changes need the human's `replan <why>`.

## north star

- **singularity:** when an investor or analyst enters any US public stock ticker, they get a cited multi-year audit of silently deleted SEC 10-K risks cross-checked against every financial footnote, and Subquadratic gets a live, unrationed 350K–600K+ token single-call proof that beats RAG and dense-model long-context taxes.
- **the sponsor's job:** `subq-savant-1.4` (`POST https://api.subq.ai/v1/responses`, SubQ's free window ended Dec 13; Vercel AI Gateway's free tier refuses Savant (HTTP 403, checked 2026-12-13), so the $0 backup is a clearly labelled saved live run for the five example tickers, see J4) reads the **entire untrimmed multi-year 10-K corpus (0% trimmed, 0% RAG)** in one request with strict JSON schema, separating true deletions + footnote ghosts from merely relocated clauses; optional zero-compaction follow-up Q&A reuses the same cached session (`previous_response_id` / `prompt_cache_key`).
- **main prize:** Best Document Intelligence ($2,500 cash + $2,500 credits) + Grand Prize shot ($10,000 cash + $10,000 credits) · **extras:** Most Viral ($2,500 cash + $2,500 credits) via the one-click shareable No-Rationing Receipt + Risk Diff Card.
- **hosting, accounts & budget:** Hosted on Vercel (`https://elide-sec.vercel.app`, Hobby $0 tier under logged-in account `emmagh1`, streaming / Fluid Compute). Accounts used: SubQ API (`SUBQ_API_KEY`, free Dec 13) ($0 budget; no paid backup) + public GitHub repo (`emmaGH1/elide`) + X Premium account. Production live APIs (SEC EDGAR + SubQ Savant 1.4; not an on-chain app).
- **film plan:** 60–90s voiced/captioned demo film (storyboard in `docs/FILM.md` approved by human before rendering, plus `media/one-take.mp4` safety take) showing live Boeing (`BA`) untrimmed 10-Ks → deleted risk + footnote cross-check → No-Rationing Receipt card → fail-closed/relocated honesty check.
- **not building:** no auth/login/database, no 10-Q/8-K/earnings-call scraping, no PDF OCR, no marketing landing page beyond a compact header, no multi-agent orchestration framework.

## the journey

each row has a check in `checks/journey.mjs`. `scripts/status.mjs` reads this table; keep the columns.

| id | step | done means (what a judge sees, on a phone, logged out) | sponsor |
|---|---|---|---|
| J1 | Open Elide on a phone | The live ticker audit workspace opens at https://elide-sec.vercel.app (no login, no marketing wall) with ticker input, presets (BA, NVDA, TSLA), and Run Live Audit button visible at 390x844 | |
| J2 | Run live untrimmed 10-K audit via Savant | Submitting ticker BA with a fresh run nonce fetches full untrimmed SEC EDGAR 10-K filings (0% trimmed), runs one live subq-savant-1.4 call via /api/audit, and returns a real Savant responseId, verified input_tokens above threshold, and matching run nonce | sponsor |
| J3 | View deleted risks, footnote checks and No-Rationing Receipt | At 390x844 phone width, Elide displays verbatim deleted risks with SEC filing dates, relocated-not-deleted separation, footnote cross-checks, and the No-Rationing Receipt card (tokens read, 0% trimmed, Savant cost vs dense-model tax) with no horizontal overflow | |
| J3! | Fail closed when Savant is blocked | With /api/audit aborted, Elide renders an honest error banner and displays zero audit result cards | |
| J4 | Saved-run backup when live Savant is out of credit | When /api/audit reports the sponsor is unavailable (out of credit or refused), a preset ticker (BA) shows the full report from its saved live Savant run (13 Dec 2026), marked "Saved from a live Savant run" with the real run ID and date and never labelled live; a non-preset ticker (AAPL) shows the honest error and zero result cards | sponsor |

## winners-post lines

Elide feeds **5 complete, untrimmed SEC 10-K filings (422K+ tokens, 0% trimmed, 0% RAG)** into one SubQ Savant request to expose risk warnings companies quietly stopped reporting while the underlying exposure still sits in the footnotes. On live Boeing filings, Savant caught dropped 737 MAX and union-strike warnings while linking Note 9 ($11,777M deferred production), Note 15 ($1,696M customer concessions), and Note 18 ($4,278M underfunded pension) in 39.8 seconds—proving what happens when you stop rationing context.

## proof frame

A clean split card on mobile/desktop showing Boeing (`BA`): at top, the **No-Rationing Receipt** (`5 full untrimmed 10-Ks · ~450K+ tokens · 0% trimmed · ~$0.05 on Savant vs 2x-5x dense tax`), and below it, a red **Deleted from Risk Factors** quote (`FAA manufacturing noncompliance / Customer financing concentration`) pinned beside the **Still in Financial Footnotes / Balance Sheet** cross-check and clickable SEC EDGAR filing link.

- the viewer's question: "Did Boeing actually fix that risk, or did it just quietly leave Risk Factors while the numbers stayed in the footnotes?"
- answers they might give: "Probably moved to another section, or RAG would miss it since the paragraph isn't in 2026."
- the shot that settles it, with no voice or captions: The side-by-side card showing the exact 2025 verbatim Risk Factor quote absent in Jan 2026, next to the untouched 2026 financial footnote and the `0% trimmed` token receipt.

## clock

`status` reads `opens`, `start` and `deadline` (ISO with offset, e.g. 2026-11-17T09:00+01:00). the clock runs from `opens`, the event's own start (law 6); `start` is when you began building.

| mark | date and time | must be true |
|---|---|---|
| opens | 2026-12-09T16:00:00Z | the event's own start; the clock runs from here |
| start | 2026-12-13T11:10:00Z | hardest gate and riskiest sponsor call tried |
| deadline | 2026-12-16T07:59:00Z | Tue Dec 15 11:59 p.m. PT = Wed Dec 16 8:59 a.m. WAT |
| 10% | already passed (57% late start) | idea picked, journey + checks approved |
| 25% | hour 2 of build | live untrimmed 10-K Savant audit runs from user input on deployed Vercel URL |
| 50% | hour 6 of build | whole journey J1–J3! passes at 390x844 signed out; 3 real X/community reactions |
| 75% | Tue Dec 15 ~18:00 WAT (or 60% of remaining time) | freeze: README, film, JUDGES.md, evidence/, CLAIMS.md; preflight has 0 blocking lines |
| 90% | before Wed Dec 16 07:30 WAT | public X post + entry form submitted cleanly |

## riskiest assumption

Loading **5 complete 100% untrimmed SEC 10-K filings** (~2.03 MB / 422K+ tokens, 0% trimmed) into one `subq-savant-1.4` call completes fast enough for a live web request and produces footnote-verified deleted risks without truncating JSON or hallucinating. · hour-1 test: `spike/spike_full_10k.mjs` on Boeing (`BA`) 5 full untrimmed 10-Ks (`max_output_tokens: 16000`). · result: **PASSED** (`2,032,696` bytes, `0% trimmed`, `422,877` input / `1,932` output [`591` reasoning] tokens, `39,758 ms`, HTTP `200`, `resp_01a26f1c582473fe95bac534ab706002`) — caught dropped Item 1A 737 MAX, union strike, and Spirit acquisition risks cross-checked directly to live Note 9 ($11,777M), Note 15 ($383M + $1,696M), Note 18 ($51,425M PBO), and Note 2 ($9,997M goodwill). Saved in `evidence/phase0-full-10k-spike.json`. (First test with `max_output_tokens: 6000` truncated at 6K output tokens, proving why `max_output_tokens >= 16000` is required.)

## ideas dropped (and why)

- **FinePrintDead** (Terms & Privacy silent deletions via OpenTermsArchive): strong viral appeal, slightly weaker anti-diff defense than full-10-K footnote cross-checking.
- **ShippedOrNot** (GitHub closed issue IOUs vs releases & source code): crowded Coding track, though live spike on `honojs/hono` proved strong honesty.
- **ObjectionDocket / CitationCourt / BlackBoxRewind / VoteVsCode**: lost pairwise judge tournament on reach, RAG defensibility, or 12h solo build scope.
