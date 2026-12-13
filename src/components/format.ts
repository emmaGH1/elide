import type { AuditPayload, DeletedRisk, FilingMeta } from "@/lib/types";

export const fmtInt = (n: number): string => Math.round(n).toLocaleString("en-US");

export const fmtUsd4 = (n: number): string => `$${n.toFixed(4)}`;

export const fmtSeconds = (ms: number): string => `${(ms / 1000).toFixed(1)} s`;

export const fmtMB = (bytes: number): string => `${(bytes / 1_000_000).toFixed(2)} MB`;

export const FOOTNOTE_STATUS_LABEL: Record<DeletedRisk["footnote_status"], string> = {
  still_in_footnotes: "Still in the footnotes",
  resolved_or_recharacterized: "Resolved or reworded",
  absent_everywhere: "Gone from the filing entirely",
};

/** "Footnote ghosts": deleted from Item 1A, still alive in the financial notes. */
export function countFootnoteGhosts(payload: AuditPayload): number {
  return payload.audit.deleted_risks.filter((r) => r.footnote_status === "still_in_footnotes")
    .length;
}

export function findFiling(filings: FilingMeta[], filingDate: string): FilingMeta | undefined {
  return filings.find((f) => f.filingDate === filingDate);
}

/** "The Boeing Company" -> "Boeing" for headlines. */
export function shortCompany(name: string, ticker: string): string {
  const cleaned = name
    .replace(/^the\s+/i, "")
    .replace(/[,.]?\s+(company|corporation|corp\.?|inc\.?|incorporated|co\.?|ltd\.?|plc|holdings?)$/i, "")
    .trim();
  const out = cleaned || ticker;
  // EDGAR names arrive in capitals ("BOEING CO"); headlines read better in title case.
  return out === out.toUpperCase() && /[A-Z]{3,}/.test(out)
    ? out.toLowerCase().replace(/\b([a-z])/g, (m) => m.toUpperCase())
    : out;
}
