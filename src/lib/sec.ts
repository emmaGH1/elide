import type { FilingMeta } from "./types";

const SEC_HEADERS = {
  "User-Agent": "ElideSEC/1.0 contact@elide-sec.local",
  Accept: "application/json,text/html",
};

const FAST_CIK_MAP: Record<string, { cik: string; name: string }> = {
  BA: { cik: "0000012927", name: "The Boeing Company" },
  NVDA: { cik: "0001045810", name: "NVIDIA Corporation" },
  TSLA: { cik: "0001318605", name: "Tesla, Inc." },
  SMCI: { cik: "0001375365", name: "Super Micro Computer, Inc." },
  META: { cik: "0001326801", name: "Meta Platforms, Inc." },
  AAPL: { cik: "0000320193", name: "Apple Inc." },
  MSFT: { cik: "0000789019", name: "Microsoft Corporation" },
  AMZN: { cik: "0001018724", name: "Amazon.com, Inc." },
  GOOGL: { cik: "0001652044", name: "Alphabet Inc." },
  INTC: { cik: "0000050863", name: "Intel Corporation" },
  CRWD: { cik: "0001535527", name: "CrowdStrike Holdings, Inc." },
  COIN: { cik: "0001679788", name: "Coinbase Global, Inc." },
  PLTR: { cik: "0001321655", name: "Palantir Technologies Inc." },
  HOOD: { cik: "0001783879", name: "Robinhood Markets, Inc." },
};

let tickerDirectoryCache: Map<string, { cik: string; name: string }> | null = null;

async function lookupTicker(rawTicker: string): Promise<{ ticker: string; cik: string; name: string }> {
  const ticker = rawTicker.trim().toUpperCase().replace(/[^A-Z0-9.-]/g, "");
  if (!ticker) throw new Error("Enter a valid US stock ticker (e.g. BA, NVDA, TSLA).");
  if (FAST_CIK_MAP[ticker]) {
    return { ticker, ...FAST_CIK_MAP[ticker] };
  }

  if (!tickerDirectoryCache) {
    const res = await fetch("https://www.sec.gov/files/company_tickers.json", {
      headers: SEC_HEADERS,
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) {
      throw new Error(`SEC ticker directory returned HTTP ${res.status}.`);
    }
    const data = (await res.json()) as Record<
      string,
      { cik_str: number; ticker: string; title: string }
    >;
    const map = new Map<string, { cik: string; name: string }>();
    for (const row of Object.values(data)) {
      if (row?.ticker && row?.cik_str != null) {
        map.set(row.ticker.toUpperCase(), {
          cik: String(row.cik_str).padStart(10, "0"),
          name: row.title || row.ticker,
        });
      }
    }
    tickerDirectoryCache = map;
  }

  const hit = tickerDirectoryCache.get(ticker);
  if (!hit) {
    throw new Error(`Ticker "${ticker}" was not found in SEC EDGAR.`);
  }
  return { ticker, ...hit };
}

function stripHtmlUntrimmed(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<ix:header[\s\S]*?<\/ix:header>/gi, " ")
    .replace(/<ix:hidden[\s\S]*?<\/ix:hidden>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#\d+;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

interface RawFilingRef {
  filingDate: string;
  reportDate: string;
  accessionNumber: string;
  primaryDocument: string;
}

function collectTenKs(
  block: {
    form?: string[];
    filingDate?: string[];
    reportDate?: string[];
    accessionNumber?: string[];
    primaryDocument?: string[];
  },
  out: RawFilingRef[],
  seenAccessions: Set<string>
) {
  const forms = block.form || [];
  const filingDates = block.filingDate || [];
  const reportDates = block.reportDate || [];
  const accessions = block.accessionNumber || [];
  const docs = block.primaryDocument || [];
  for (let i = 0; i < forms.length; i++) {
    if (forms[i] !== "10-K") continue;
    const acc = accessions[i];
    const doc = docs[i];
    if (!acc || !doc || seenAccessions.has(acc)) continue;
    seenAccessions.add(acc);
    out.push({
      filingDate: filingDates[i] || "",
      reportDate: reportDates[i] || filingDates[i] || "",
      accessionNumber: acc,
      primaryDocument: doc,
    });
  }
}

async function fetchWithRetry(url: string): Promise<string> {
  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await fetch(url, {
      headers: SEC_HEADERS,
      signal: AbortSignal.timeout(30_000),
    });
    if (res.ok) return res.text();
    if (res.status === 429 && attempt === 0) {
      await new Promise((r) => setTimeout(r, 700));
      continue;
    }
    throw new Error(`SEC filing fetch failed (${res.status}) for ${url}`);
  }
  throw new Error(`SEC filing fetch failed for ${url}`);
}

export async function fetchUntrimmedTenKs(
  rawTicker: string,
  requestedYears = 5
): Promise<{
  ticker: string;
  companyName: string;
  cik: string;
  filings: FilingMeta[];
  corpus: string;
  dataBytes: number;
  trimmedPct: number;
}> {
  const years = Math.max(2, Math.min(7, Math.round(requestedYears || 5)));
  const { ticker, cik, name } = await lookupTicker(rawTicker);

  const subRes = await fetch(`https://data.sec.gov/submissions/CIK${cik}.json`, {
    headers: SEC_HEADERS,
    signal: AbortSignal.timeout(20_000),
  });
  if (!subRes.ok) {
    throw new Error(`SEC submissions lookup failed (${subRes.status}) for ${ticker}.`);
  }
  const sub = (await subRes.json()) as {
    name?: string;
    filings?: {
      recent?: {
        form?: string[];
        filingDate?: string[];
        reportDate?: string[];
        accessionNumber?: string[];
        primaryDocument?: string[];
      };
      files?: Array<{ name?: string }>;
    };
  };

  const companyName = sub.name || name;
  const refs: RawFilingRef[] = [];
  const seen = new Set<string>();
  if (sub.filings?.recent) {
    collectTenKs(sub.filings.recent, refs, seen);
  }

  if (refs.length < years && Array.isArray(sub.filings?.files)) {
    for (const f of sub.filings.files.slice(0, 3)) {
      if (!f?.name || refs.length >= years) break;
      const archRes = await fetch(`https://data.sec.gov/submissions/${f.name}`, {
        headers: SEC_HEADERS,
        signal: AbortSignal.timeout(15_000),
      });
      if (archRes.ok) {
        const arch = await archRes.json();
        collectTenKs(arch, refs, seen);
      }
    }
  }

  refs.sort((a, b) => (a.filingDate < b.filingDate ? 1 : -1));
  const selected = refs.slice(0, years);
  if (selected.length < 2) {
    throw new Error(
      `Only ${selected.length} 10-K filing found for ${ticker} on SEC EDGAR; need at least 2 annual 10-Ks to compare.`
    );
  }

  const cikNum = Number(cik);
  const downloaded: Array<{ meta: FilingMeta; clean: string }> = [];
  for (let i = 0; i < selected.length; i += 2) {
    const batch = selected.slice(i, i + 2);
    const batchResults = await Promise.all(
      batch.map(async (f) => {
        const accNoDash = f.accessionNumber.replace(/-/g, "");
        const secUrl = `https://www.sec.gov/Archives/edgar/data/${cikNum}/${accNoDash}/${f.primaryDocument}`;
        const html = await fetchWithRetry(secUrl);
        const clean = stripHtmlUntrimmed(html);
        const reportYr = f.reportDate.slice(0, 4) || f.filingDate.slice(0, 4);
        const fiscalYear = `FY${reportYr}`;
        return {
          meta: {
            fiscalYear,
            filingDate: f.filingDate,
            reportDate: f.reportDate,
            accessionNumber: f.accessionNumber,
            secUrl,
            cleanChars: clean.length,
            estTokens: Math.round(clean.length / 4),
          } satisfies FilingMeta,
          clean,
        };
      })
    );
    downloaded.push(...batchResults);
  }

  // Guard only against extreme (>3.2M token) mega-bank filings; standard 10-Ks stay 0% trimmed
  const MAX_TOTAL_CHARS = 12_500_000;
  const totalRawChars = downloaded.reduce((sum, d) => sum + d.clean.length, 0);
  let trimmedPct = 0;

  const blocks = downloaded.map((d) => {
    let text = d.clean;
    if (totalRawChars > MAX_TOTAL_CHARS) {
      const ratio = MAX_TOTAL_CHARS / totalRawChars;
      const budget = Math.floor(d.clean.length * ratio);
      text = d.clean.slice(0, budget);
      trimmedPct = Math.max(1, Math.round((1 - ratio) * 100));
    }
    return `=== FULL UNTRIMMED 10-K (${d.meta.fiscalYear}) | FILED ${d.meta.filingDate} | REPORT ${d.meta.reportDate} | ACCESSION ${d.meta.accessionNumber} ===\n${text}`;
  });

  const corpus = blocks.join("\n\n");
  const dataBytes = Buffer.byteLength(corpus, "utf8");

  return {
    ticker,
    companyName,
    cik,
    filings: downloaded.map((d) => d.meta),
    corpus,
    dataBytes,
    trimmedPct,
  };
}
