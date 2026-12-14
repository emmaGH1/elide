export interface FilingMeta {
  fiscalYear: string;
  filingDate: string;
  reportDate: string;
  accessionNumber: string;
  secUrl: string;
  cleanChars: number;
  estTokens: number;
}

export interface DeletedRisk {
  topic: string;
  last_seen_filing_date: string;
  absent_in_filing_date: string;
  verbatim_quote_before: string;
  footnote_status: "still_in_footnotes" | "resolved_or_recharacterized" | "absent_everywhere";
  footnote_cross_check: string;
  footnote_reference: string;
  severity: "high" | "medium";
  why_it_matters: string;
}

export interface RelocatedClause {
  topic: string;
  previous_location: string;
  current_location: string;
  explanation: string;
}

export interface TaxComparison {
  model: string;
  estimatedCostUsd: number;
  taxNote: string;
  fitsWindow: boolean;
}

export interface NoRationingReceipt {
  inputTokens: number;
  cachedTokens: number;
  outputTokens: number;
  reasoningTokens: number;
  totalTokens: number;
  trimmedPct: number;
  dataBytes: number;
  filingsLoaded: number;
  latencyMs: number;
  savantCostUsd: number;
  comparisons: TaxComparison[];
}

export interface AuditData {
  ticker: string;
  filings_analyzed: Array<{
    fiscal_year: string;
    filing_date: string;
    accession_number: string;
  }>;
  deleted_risks: DeletedRisk[];
  relocated_not_deleted: RelocatedClause[];
  methodology_honesty_note: string;
}

export interface AuditUsage {
  input_tokens: number;
  cached_tokens: number;
  output_tokens: number;
  reasoning_tokens: number;
  total_tokens: number;
}

export interface AuditPayload {
  mode: "live" | "snapshot" | "saved";
  provider: "subq" | "vercel-ai-gateway";
  model: string;
  responseId: string;
  runTag: string;
  ticker: string;
  companyName: string;
  filingsLoaded: number;
  trimmedPct: number;
  dataBytes: number;
  latencyMs: number;
  auditedAt: string;
  usage: AuditUsage;
  receipt: NoRationingReceipt;
  filings: FilingMeta[];
  audit: AuditData;
}

export interface FollowupResponse {
  answer: string;
  responseId: string;
  provider: "subq" | "vercel-ai-gateway";
  usage: AuditUsage;
  latencyMs: number;
}
