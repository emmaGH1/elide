#!/usr/bin/env node
import { readFileSync } from "node:fs";

const keyPath = process.argv[2];
const apiKey = (
  keyPath ? readFileSync(keyPath, "utf8") : process.env.SUBQ_API_KEY || ""
).trim();
if (!apiKey) {
  console.error("Missing SubQ API key.");
  process.exit(1);
}

const SEC_HEADERS = {
  "User-Agent": "ContextmaxResearch/1.0 contact@subq-contextmax.local",
  Accept: "application/json,text/html",
};

function stripHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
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

function extractSections(cleanText) {
  // Capture Item 1A (Risk Factors) and Item 3 (Legal Proceedings) when cleanly anchored, else fallback window
  const lower = cleanText.toLowerCase();
  const idx1a = lower.indexOf("item 1a");
  const idx2 = lower.indexOf("item 2.", idx1a > 0 ? idx1a + 200 : 0);
  let slice = "";
  if (idx1a !== -1 && idx2 !== -1 && idx2 - idx1a > 5000) {
    slice = cleanText.slice(idx1a, Math.min(idx2, idx1a + 220000));
  } else {
    slice = cleanText.slice(0, 180000);
  }
  return slice;
}

async function main() {
  const cik = "0000012927"; // Boeing (BA)
  const subRes = await fetch(`https://data.sec.gov/submissions/CIK${cik}.json`, {
    headers: SEC_HEADERS,
  });
  if (!subRes.ok) {
    console.error(`source_ok=false status=${subRes.status}`);
    process.exit(1);
  }
  const sub = await subRes.json();
  const rec = sub.filings.recent;
  const tenKs = [];
  for (let i = 0; i < rec.form.length; i++) {
    if (rec.form[i] === "10-K") {
      tenKs.push({
        filingDate: rec.filingDate[i],
        reportDate: rec.reportDate[i],
        accession: rec.accessionNumber[i],
        doc: rec.primaryDocument[i],
      });
    }
  }
  const selected = tenKs.slice(0, 5); // 5 most recent 10-Ks (2022..2026)

  const blocks = [];
  for (const f of selected) {
    const accNoDash = f.accession.replace(/-/g, "");
    const url = `https://www.sec.gov/Archives/edgar/data/${Number(cik)}/${accNoDash}/${f.doc}`;
    const r = await fetch(url, { headers: SEC_HEADERS });
    if (!r.ok) continue;
    const html = await r.text();
    const clean = stripHtml(html);
    const sec = extractSections(clean);
    blocks.push(
      `=== 10-K FILED ${f.filingDate} (REPORT ${f.reportDate}) ACCESSION ${f.accession} ===\n${sec}`
    );
  }

  const corpus = blocks.join("\n\n");
  const dataBytes = Buffer.byteLength(corpus, "utf8");
  console.log(`source_ok=${blocks.length >= 3} filings_loaded=${blocks.length} data_bytes=${dataBytes}`);
  if (blocks.length < 3) process.exit(1);

  const schema = {
    type: "object",
    additionalProperties: false,
    required: ["ticker", "years_covered", "silent_deletions", "relocated_not_deleted"],
    properties: {
      ticker: { type: "string" },
      years_covered: { type: "array", items: { type: "string" } },
      silent_deletions: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["topic", "last_seen_filing_date", "absent_in_filing_date", "verbatim_quote_before", "why_it_matters"],
          properties: {
            topic: { type: "string" },
            last_seen_filing_date: { type: "string" },
            absent_in_filing_date: { type: "string" },
            verbatim_quote_before: { type: "string" },
            why_it_matters: { type: "string" },
          },
        },
      },
      relocated_not_deleted: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["topic", "note"],
          properties: {
            topic: { type: "string" },
            note: { type: "string" },
          },
        },
      },
    },
  };

  const t0 = Date.now();
  const res = await fetch("https://api.subq.ai/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "subq-savant-1.4",
      reasoning: { effort: "low" },
      instructions:
        "You are RiskObituary. Compare all years of SEC 10-K Risk Factors loaded together. Only report clauses that truly disappeared or materially weakened by the latest filing, separating truly deleted risks from merely relocated/rephrased ones. Quote strictly verbatim from the provided text.",
      input: `${corpus}\n\nTASK: Compare all ${blocks.length} Boeing (BA) 10-K filings above side-by-side. Identify up to 4 silent deletions or materially dropped risk warnings and up to 2 relocated/merged items.`,
      text: {
        format: {
          type: "json_schema",
          name: "risk_obituary",
          strict: true,
          schema,
        },
      },
    }),
  });
  const latencyMs = Date.now() - t0;
  const raw = await res.text();
  let parsedRes = null;
  let outputJson = null;
  let validJson = false;
  try {
    parsedRes = JSON.parse(raw);
    const outText =
      parsedRes.output_text ||
      (parsedRes.output || [])
        .flatMap((o) => (Array.isArray(o.content) ? o.content : []))
        .map((c) => c.text || "")
        .join("");
    outputJson = JSON.parse(outText);
    validJson = true;
  } catch {
    validJson = false;
  }

  console.log(`response_status=${res.status} latency_ms=${latencyMs} valid_json=${validJson}`);
  console.log(`usage=${JSON.stringify(parsedRes?.usage || null)}`);
  if (res.ok && validJson) {
    console.log(`sample_findings=${JSON.stringify(outputJson).slice(0, 1200)}`);
    process.exit(0);
  } else {
    console.log(`error=${raw.slice(0, 500)}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(`fatal=${err?.message || String(err)}`);
  process.exit(1);
});
