#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const keyPath = process.argv[2];
const numFilings = Number(process.argv[3] || 5);
const apiKey = (
  keyPath ? readFileSync(keyPath, "utf8") : process.env.SUBQ_API_KEY || ""
).trim();

if (!apiKey) {
  console.error("Missing SubQ API key.");
  process.exit(1);
}

const SEC_HEADERS = {
  "User-Agent": "ElideSEC/1.0 contact@elide-sec.local",
  Accept: "application/json,text/html",
};

function stripHtmlUntrimmed(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<ix:header[\s\S]*?<\/ix:header>/gi, " ")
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

async function main() {
  const cik = "0000012927"; // Boeing (BA)
  const subRes = await fetch(`https://data.sec.gov/submissions/CIK${cik}.json`, {
    headers: SEC_HEADERS,
    signal: AbortSignal.timeout(25000),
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

  const selected = tenKs.slice(0, numFilings);
  const blocks = [];
  for (const f of selected) {
    const accNoDash = f.accession.replace(/-/g, "");
    const url = `https://www.sec.gov/Archives/edgar/data/${Number(cik)}/${accNoDash}/${f.doc}`;
    const r = await fetch(url, {
      headers: SEC_HEADERS,
      signal: AbortSignal.timeout(30000),
    });
    if (!r.ok) continue;
    const html = await r.text();
    const clean = stripHtmlUntrimmed(html);
    blocks.push(
      `=== FULL UNTRIMMED 10-K | FILED ${f.filingDate} | REPORT ${f.reportDate} | ACCESSION ${f.accession} ===\n${clean}`
    );
  }

  const corpus = blocks.join("\n\n");
  const dataBytes = Buffer.byteLength(corpus, "utf8");
  console.log(
    `filings_loaded=${blocks.length} trimmed_pct=0 data_bytes=${dataBytes}`
  );
  if (blocks.length < numFilings) {
    console.error(`Expected ${numFilings} filings, loaded ${blocks.length}`);
    process.exit(1);
  }

  const schema = {
    type: "object",
    additionalProperties: false,
    required: [
      "ticker",
      "filings_analyzed",
      "deleted_risks",
      "relocated_not_deleted",
      "methodology_honesty_note",
    ],
    properties: {
      ticker: { type: "string" },
      filings_analyzed: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["fiscal_year", "filing_date", "accession_number"],
          properties: {
            fiscal_year: { type: "string" },
            filing_date: { type: "string" },
            accession_number: { type: "string" },
          },
        },
      },
      deleted_risks: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: [
            "topic",
            "last_seen_filing_date",
            "absent_in_filing_date",
            "verbatim_quote_before",
            "footnote_cross_check",
            "severity",
            "why_it_matters",
          ],
          properties: {
            topic: { type: "string" },
            last_seen_filing_date: { type: "string" },
            absent_in_filing_date: { type: "string" },
            verbatim_quote_before: { type: "string" },
            footnote_cross_check: { type: "string" },
            severity: { type: "string", enum: ["high", "medium"] },
            why_it_matters: { type: "string" },
          },
        },
      },
      relocated_not_deleted: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: [
            "topic",
            "previous_location",
            "current_location",
            "explanation",
          ],
          properties: {
            topic: { type: "string" },
            previous_location: { type: "string" },
            current_location: { type: "string" },
            explanation: { type: "string" },
          },
        },
      },
      methodology_honesty_note: { type: "string" },
    },
  };

  const t0 = Date.now();
  const res = await fetch("https://api.subq.ai/v1/responses", {
    method: "POST",
    signal: AbortSignal.timeout(120000),
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "subq-savant-1.4",
      reasoning: { effort: "low" },
      max_output_tokens: 16000,
      instructions:
        "You are Elide, an SEC filing auditor. Every loaded 10-K below is 100% untrimmed (Business, Risk Factors, Legal, MD&A, and all Financial Footnotes). Identify up to 3 material risk disclosures present in earlier filings that vanished from Item 1A Risk Factors by the latest filing. Keep each verbatim quote concise (20-45 words, exact substring). For EACH deleted risk, cross-check the latest filing's Item 7/Item 8 financial footnotes in the same corpus to verify whether the underlying exposure or liability still sits in the footnotes (with a short exact quote if present). Separately list up to 2 clauses that were merely relocated without losing substance. Never invent quotes.",
      input: `${corpus}\n\nTASK: Audit all ${blocks.length} complete untrimmed Boeing (BA) 10-K filings above and return strict JSON.`,
      text: {
        format: {
          type: "json_schema",
          name: "elide_full_10k",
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

  const responseId = parsedRes?.id || null;
  console.log(
    `response_status=${res.status} response_id=${responseId} latency_ms=${latencyMs} valid_json=${validJson}`
  );
  console.log(`usage=${JSON.stringify(parsedRes?.usage || null)}`);

  if (res.ok && validJson) {
    mkdirSync(join(process.cwd(), "evidence"), { recursive: true });
    writeFileSync(
      join(process.cwd(), "evidence/phase0-full-10k-spike.json"),
      JSON.stringify(
        {
          at: new Date().toISOString(),
          ticker: "BA",
          filings_loaded: blocks.length,
          trimmed_pct: 0,
          data_bytes: dataBytes,
          response_id: responseId,
          model: parsedRes?.model || "subq-savant-1.4",
          latency_ms: latencyMs,
          usage: parsedRes?.usage || null,
          audit: outputJson,
        },
        null,
        2
      ) + "\n"
    );
    console.log(
      `sample_findings=${JSON.stringify(outputJson).slice(0, 2200)}`
    );
    process.exit(0);
  } else {
    console.log(`error=${raw.slice(0, 600)}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(`fatal=${err?.message || String(err)}`);
  process.exit(1);
});
