# DESIGN.md: Broadsheet Redline

> Elide should read like the morning paper's financial section caught a company editing its own warnings. One idea: **a crimson pen stroke through a sentence that used to be in the 10-K.**

## tokens

| token | value | use |
|---|---|---|
| `paper` | `#FAF8F4` | page, receipt base (`#FFFDF9` for the receipt slip) |
| `ink` | `#141413` | text, nameplate box, rules between articles, primary button |
| `redline` | `#B91C1C` | strikeout on deleted Item 1A quotes, high-severity badge, nameplate cut line, error rule |
| `amberfoot` | `#B45309` | footnote cross-check box border/kicker, "still in footnotes" badge, ghost count |
| `rule` | `#D6D1C7` | 1px hairline column rules, pill borders, input underline |
| `archival` | `#0F3D8C` | footer field, proof-card foot band, link hover |

Type: `Newsreader` (serif, nameplate/headlines/quotes, `--font-newsreader`), `Inter` (body, `--font-inter`), `IBM Plex Mono` (ribbon, kickers, SEC metadata, receipt, `--font-ibm-plex-mono`). Kicker = Plex Mono 11px, 0.12em tracking, uppercase.

Spacing: 4px base. Article rhythm = 24px (phone) / 32px (desktop) between cards, separated by a full 1px ink rule. No border radius anywhere. No shadows.

## layout

- **Phone (390×844), first screen:** compact boxed nameplate → scrollable ticker ribbon (facts + one-tap tickers) → headline question → bordered form (ticker, focus, `Run Live Audit`). The form fits above the fold; the verified Boeing snapshot starts right below it.
- **Desktop:** `max-w-7xl`, `lg:grid-cols-12`. Lead row: question 7 cols / form 5 cols. Report: deleted-risk articles 8 cols, hairline column rule, aside 4 cols (receipt → moved-not-deleted → cached follow-up).
- Overflow guards: root `overflow-x-hidden`, `html/body overflow-x: clip`, `min-w-0` on every grid/flex child, `break-words` on model text, `break-all`/`truncate` on accession numbers and response ids. Ribbon scrolls inside itself.

## components

`Masthead` · `TickerRibbon` · `ElideApp` (form + SSE + state) · `AuditReport` (one renderer for both `verified-preview` and `audit-result`, switched by `isLiveSnapshot`; only live mode emits the journey `data-elide` hooks and the follow-up form) · `NoRationingReceipt` (perforated slip + PNG button) · `FollowupBox` · `ArchivalFooter` (hatched colonnade/filing-tower horizon SVG) · `proofCardCanvas.ts` (1200×675 card at 2×).

## motion

Only three: 150ms colour transitions on hover; the progress bar width eases over 300ms; a crimson scan sweep (1.6s, in-out cubic) runs on the progress hairline while Savant reads. The sweep is disabled under `prefers-reduced-motion`.

## anti-slop

No gradients used as decoration (the receipt perforation is a radial punch, not a glow), no glass, no blobs, no emoji icons, no sparkles/robots, no rounded SaaS cards, no stock photos. The only illustration is the engraved footer horizon.

## cold test (what a stranger sees in 1 second)

1. **Nameplate struck through in red** → "something was removed." The product name is the idea.
2. **Headline under the form:** "Boeing quietly deleted 3 risk warnings. 2 still live in the footnotes." Real numbers from the verified Dec 13 run, badged `VERIFIED DEC 13 LIVE RUN · BOEING (BA) · 422,877 TOKENS · 0% TRIMMED`, so the value is visible before anyone waits 40 seconds.
3. **Crimson strikethrough on a verbatim 10-K sentence** sitting next to an **amber footnote box** with dollar figures: the cross-source catch is visible as two colours, without reading a word of copy.
4. **The receipt** reads like a till slip: `422,877` tokens, `0% trimmed`, `$0.0433`, then the same tokens priced on dense models. The long-context argument is a receipt rather than a chart.

Fails the test if: the form drops below the fold at 390px, the preview gets mistaken for a live result (hence the inverted ink badge vs. the crimson-outline live badge), or the receipt reads as marketing (it holds only measured numbers).
