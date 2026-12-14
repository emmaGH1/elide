# UI Sources for Elide Storyboard & Film

Every UI screenshot or plate used in `docs/FILM.md` and `docs/storyboard/` is captured directly from the live production app or verified product exports (zero invented UI or generic mockups).

| Plate file | Origin | Capture date | Notes & license |
|---|---|---|---|
| `docs/storyboard/ui-plates/hero-desktop.png` | Live production `https://elide-sec.vercel.app` (`1920x1080` Chromium) | `2026-12-14` | First-party Elide product (MIT). Cobalt hero, 10-K word-field landscape, `BA` input, `Run live audit` button. |
| `docs/storyboard/ui-plates/report-live.png` | Live production `https://elide-sec.vercel.app` (copy of `docs/img/hero-live.png`) | `2026-12-14` | First-party Elide product (MIT). Live SubQ Savant 1.4 audit for Boeing (`BA`, `423,050` tokens, `0% trimmed`, `42.8 s`, `$0.0062` cached), showing Note 11 + Item 7/Note 15 (`$15,229M`) catch and No-rationing receipt. |
| `docs/storyboard/ui-plates/saved-backup.png` | Live production `https://elide-sec.vercel.app` (Playwright HTTP 503 `savant_unavailable` simulation) | `2026-12-14` | First-party Elide product (MIT). Demonstrates honest `"Saved from a live Savant run on 13 December 2026"` backup banner (`chatcmpl-mxmbnzd0_wykliv`) when live Savant credits run out. |
| `docs/storyboard/ui-plates/relocated-followup.png` | Live production `https://elide-sec.vercel.app` (`[data-elide="relocated-section"]`) | `2026-12-14` | First-party Elide product (MIT). Shows the `"Moved, not deleted"` honesty panel separating relocated/reworded language from true silent deletions. |
| `docs/storyboard/ui-plates/fail-closed.png` | Live production `https://elide-sec.vercel.app` (Playwright aborted `/api/audit` on `AAPL`) | `2026-12-14` | First-party Elide product (MIT). Shows fail-closed error state with zero audit result cards when live requests fail/abort. |
| `docs/storyboard/ui-plates/proof-card.png` | Live production `https://elide-sec.vercel.app` proof card export (`docs/img/proof-card.png`, `1200x675`) | `2026-12-14` | First-party Elide product (MIT). Shareable X proof card PNG generated directly by `proofCardCanvas.ts`. |
