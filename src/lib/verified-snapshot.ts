import { buildNoRationingReceipt } from "./savant";
import type { AuditPayload } from "./types";

const usage = {
  input_tokens: 422877,
  cached_tokens: 0,
  output_tokens: 1932,
  reasoning_tokens: 591,
  total_tokens: 424809,
};

export const VERIFIED_BOEING_SNAPSHOT: AuditPayload = {
  mode: "snapshot",
  provider: "subq",
  model: "subq-savant-1.4",
  responseId: "resp_01a26f1c582473fe95bac534ab706002",
  runTag: "verified-dec13-boeing-spike",
  ticker: "BA",
  companyName: "The Boeing Company",
  filingsLoaded: 5,
  trimmedPct: 0,
  dataBytes: 2032696,
  latencyMs: 39758,
  auditedAt: "2026-12-13T11:14:57.769Z",
  usage,
  receipt: buildNoRationingReceipt({
    usage,
    trimmedPct: 0,
    dataBytes: 2032696,
    filingsLoaded: 5,
    latencyMs: 39758,
  }),
  filings: [
    {
      fiscalYear: "FY2025",
      filingDate: "2026-01-30",
      reportDate: "2025-12-31",
      accessionNumber: "0001628280-26-004357",
      secUrl:
        "https://www.sec.gov/Archives/edgar/data/12927/000162828026004357/ba-20251231.htm",
      cleanChars: 484750,
      estTokens: 121187,
    },
    {
      fiscalYear: "FY2024",
      filingDate: "2025-02-03",
      reportDate: "2024-12-31",
      accessionNumber: "0000012927-25-000015",
      secUrl:
        "https://www.sec.gov/Archives/edgar/data/12927/000001292725000015/ba-20241231.htm",
      cleanChars: 476890,
      estTokens: 119222,
    },
    {
      fiscalYear: "FY2023",
      filingDate: "2024-01-31",
      reportDate: "2023-12-31",
      accessionNumber: "0000012927-24-000010",
      secUrl:
        "https://www.sec.gov/Archives/edgar/data/12927/000001292724000010/ba-20231231.htm",
      cleanChars: 438443,
      estTokens: 109610,
    },
    {
      fiscalYear: "FY2022",
      filingDate: "2023-01-27",
      reportDate: "2022-12-31",
      accessionNumber: "0000012927-23-000007",
      secUrl:
        "https://www.sec.gov/Archives/edgar/data/12927/000001292723000007/ba-20221231.htm",
      cleanChars: 449586,
      estTokens: 112396,
    },
    {
      fiscalYear: "FY2021",
      filingDate: "2022-01-31",
      reportDate: "2021-12-31",
      accessionNumber: "0000012927-22-000010",
      secUrl:
        "https://www.sec.gov/Archives/edgar/data/12927/000001292722000010/ba-20211231.htm",
      cleanChars: 493664,
      estTokens: 123416,
    },
  ],
  audit: {
    ticker: "BA",
    filings_analyzed: [
      { fiscal_year: "FY2025", filing_date: "2026-01-30", accession_number: "0001628280-26-004357" },
      { fiscal_year: "FY2024", filing_date: "2025-02-03", accession_number: "0000012927-25-000015" },
      { fiscal_year: "FY2023", filing_date: "2024-01-31", accession_number: "0000012927-24-000010" },
      { fiscal_year: "FY2022", filing_date: "2023-01-27", accession_number: "0000012927-23-000007" },
      { fiscal_year: "FY2021", filing_date: "2022-01-31", accession_number: "0000012927-22-000010" },
    ],
    deleted_risks: [
      {
        topic: "Union work stoppages disrupting production",
        last_seen_filing_date: "2025-02-03",
        absent_in_filing_date: "2026-01-30",
        verbatim_quote_before:
          "On September 12, 2024, our contract with IAM 751, which represents over 30,000 Boeing manufacturing employees primarily located in Washington state, expired and 96% of IAM 751 members voted to initiate a strike.",
        footnote_status: "still_in_footnotes",
        footnote_reference: "Item 1 · Note 18 Postretirement Plans",
        footnote_cross_check:
          "Present — exposure still material. Item 1 documents the 53-day IAM 751 strike (2024) and 101-day IAM 837 strike (2025); Note 18 records $51,425M PBO ($4,278M underfunded) while SPEEA contracts expire in 2026.",
        severity: "high",
        why_it_matters:
          "The union strike risk was removed as a standalone Item 1A risk while strikes remain an active, recurring production threat documented elsewhere in the filing.",
      },
      {
        topic: "737 MAX regulatory approvals, concessions and program accounting risks",
        last_seen_filing_date: "2022-01-31",
        absent_in_filing_date: "2026-01-30",
        verbatim_quote_before:
          "We remain subject to a number of risks and uncertainties related to the 737 MAX. These risks include uncertainties regarding the timing and conditions of remaining 737 MAX regulatory approvals, lower than planned production rates and/or delivery rates.",
        footnote_status: "still_in_footnotes",
        footnote_reference: "Note 9 · Note 15",
        footnote_cross_check:
          "Present — exposure still material. Note 15 shows remaining customer concessions liability of $383M ($89M under negotiation) plus $1,696M other customer concessions. Note 9 records 737 deferred production costs of $11,777M.",
        severity: "high",
        why_it_matters:
          "The explicit 737 MAX risk block disappeared from Item 1A even though concession liabilities and deferred production costs remain on the balance sheet.",
      },
      {
        topic: "Pending Spirit acquisition — completion uncertainty and integration risk",
        last_seen_filing_date: "2025-02-03",
        absent_in_filing_date: "2026-01-30",
        verbatim_quote_before:
          "Completion of our acquisition of Spirit is subject to a number of conditions set forth in the Merger Agreement. On January 31, 2025, Spirit's stockholders approved the Merger Agreement and the related transactions.",
        footnote_status: "resolved_or_recharacterized",
        footnote_reference: "Note 2",
        footnote_cross_check:
          "Acquisition closed December 8, 2025 (Note 2). Residual balance-sheet exposure persists: provisional goodwill of $9,997M assigned to BCA, $3,279M assumed debt, and $1,065M off-market contract liabilities.",
        severity: "medium",
        why_it_matters:
          "Deal-completion risks dropped after closing, while integration, goodwill, and assumed-debt exposures remain in the financial footnotes.",
      },
    ],
    relocated_not_deleted: [
      {
        topic: "Fixed-price contract cost overrun risk",
        previous_location:
          "Item 1A — 'We enter into fixed-price contracts which could subject us to losses if we have cost overruns.'",
        current_location:
          "Still in Item 1A under 'Risks Related to Our Contracts' — 'Our fixed-price contracts subject us to losses when we have cost overruns.'",
        explanation:
          "Re-worded and retained from FY2021 to FY2025; reach-forward losses on five fixed-price programs (KC-46A, T-7A, Commercial Crew, VC-25B, MQ-25) are still disclosed in Note 15.",
      },
      {
        topic: "In-orbit incentive payment risk",
        previous_location:
          "Item 1A — 'We enter into contracts that include in-orbit incentive payments that subject us to risks.'",
        current_location:
          "Item 1A — 'We enter into contracts that include in-orbit incentive payments that subject us to risks.'",
        explanation: "Carried forward in substantially the same wording across all five filings.",
      },
    ],
    methodology_honesty_note:
      "Verified live Dec 13 via SubQ Savant 1.4 over 5 complete untrimmed Boeing 10-Ks (2,032,696 bytes, 0% trimmed).",
  },
};
