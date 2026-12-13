# claims

<!-- written and committed BEFORE the run that tests them. never edit a claim; add a dated status line under it. law 7. -->

registered: 2026-12-13T11:15:00Z, before live comparison baseline runs sent their first request.

## c1. Loading complete untrimmed multi-year SEC 10-K filings (0% trimmed) in one SubQ Savant 1.4 call surfaces silent risk deletions and cross-checks latest financial footnotes where single-filing RAG misses absent paragraphs
- baseline: Single-filing current-year RAG lookup and Risk-Factors-only trimmed input
- measure: Verified deleted Item 1A risks with verbatim prior quotes + latest-filing footnote cross-checks, plus zero-false-alarm relocation separation
- falsifier: Savant misses a verified human-diffed Item 1A deletion, invents a quote not present in the SEC filing, or flags a merely relocated clause as deleted
- status: open (2026-12-13, baseline benchmark to run during build after app deploy)
