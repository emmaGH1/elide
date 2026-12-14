# claims

<!-- written and committed BEFORE the run that tests them. never edit a claim; add a dated status line under it. law 7. -->

registered: 2026-12-13T11:15:00Z, before live comparison baseline runs sent their first request.

## c1. Loading complete untrimmed multi-year SEC 10-K filings (0% trimmed) in one SubQ Savant 1.4 call surfaces silent risk deletions and cross-checks latest financial footnotes where single-filing RAG misses absent paragraphs
- baseline: Single-filing current-year RAG lookup and Risk-Factors-only trimmed input
- measure: Verified deleted Item 1A risks with verbatim prior quotes + latest-filing footnote cross-checks, plus zero-false-alarm relocation separation
- falsifier: Savant misses a verified human-diffed Item 1A deletion, invents a quote not present in the SEC filing, or flags a merely relocated clause as deleted
- status: held (2026-12-14 · across 5 live untrimmed audits in evidence/runs/*.json covering 25 SEC 10-K filings / 2,314,011 tokens / 0% trimmed at $0.1609 total vs $4.82-$7.16 dense models: 15 of 15 deleted quotes verified verbatim in prior SEC filings [13 on exact cited filing date, 2 in 1-year-earlier loaded filing] and 15 of 15 absent from the latest filing [single-filing RAG baseline = 0 of 15]; 4 of 4 still_in_footnotes catches verified with exact Note and dollar exposure in latest Item 7/8 [Item-1A-only trimmed baseline = 0 of 4]; see evidence/baseline-verification.json)
