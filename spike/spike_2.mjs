#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";

const keyPath = process.argv[2];
const apiKey = (
  keyPath ? readFileSync(keyPath, "utf8") : process.env.SUBQ_API_KEY || ""
).trim();
if (!apiKey) {
  console.error("Missing SubQ API key.");
  process.exit(1);
}

let ghToken = "";
try {
  ghToken = execSync("gh auth token", { encoding: "utf8" }).trim();
} catch {
  ghToken = "";
}

const GH_HEADERS = {
  "User-Agent": "SubqContextmax/1.0",
  Accept: "application/vnd.github+json",
  ...(ghToken ? { Authorization: `Bearer ${ghToken}` } : {}),
};

async function main() {
  const repo = "OpenTermsArchive/contrib-versions";
  const service = "Discord";
  const commitsRes = await fetch(
    `https://api.github.com/repos/${repo}/commits?path=${encodeURIComponent(service + "/Terms of Service.md")}&per_page=30`,
    { headers: GH_HEADERS }
  );
  if (!commitsRes.ok) {
    console.error(`source_ok=false commits_status=${commitsRes.status}`);
    process.exit(1);
  }
  const commits = await commitsRes.json();

  const targetFiles = ["Terms of Service.md", "Privacy Policy.md"];

  // Sample 6 evenly spaced historical commits spanning 2023 -> 2026
  const indices = [0, 5, 11, 17, 23, commits.length - 1].filter(
    (idx, pos, arr) => idx >= 0 && idx < commits.length && arr.indexOf(idx) === pos
  );
  const picked = indices.map((idx) => commits[idx]);

  const blocks = [];
  for (const c of picked) {
    const sha = c.sha;
    const date = c.commit?.author?.date || "";
    const msg = (c.commit?.message || "").split("\n")[0];
    const docParts = [];
    for (const fname of targetFiles) {
      const rawUrl = `https://raw.githubusercontent.com/${repo}/${sha}/${service}/${encodeURIComponent(fname)}`;
      const rr = await fetch(rawUrl);
      if (rr.ok) {
        const txt = await rr.text();
        docParts.push(`--- ${fname} ---\n${txt.slice(0, 40000)}`);
      }
    }
    if (docParts.length) {
      blocks.push(
        `=== SNAPSHOT ${date} SHA ${sha.slice(0, 8)} (${msg}) ===\n${docParts.join("\n\n")}`
      );
    }
  }

  // Chronological order (oldest -> newest)
  blocks.reverse();
  const corpus = blocks.join("\n\n");
  const dataBytes = Buffer.byteLength(corpus, "utf8");
  console.log(
    `source_ok=${blocks.length >= 4} snapshots_loaded=${blocks.length} files=${targetFiles.join(",")} data_bytes=${dataBytes}`
  );
  if (blocks.length < 4) process.exit(1);

  const schema = {
    type: "object",
    additionalProperties: false,
    required: ["service", "snapshots_count", "deleted_or_flipped_rights", "relocated_not_deleted"],
    properties: {
      service: { type: "string" },
      snapshots_count: { type: "integer" },
      deleted_or_flipped_rights: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["clause_topic", "status", "changed_at_date", "before_quote", "after_quote_or_absence"],
          properties: {
            clause_topic: { type: "string" },
            status: { type: "string", enum: ["deleted", "flipped"] },
            changed_at_date: { type: "string" },
            before_quote: { type: "string" },
            after_quote_or_absence: { type: "string" },
          },
        },
      },
      relocated_not_deleted: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["clause_topic", "explanation"],
          properties: {
            clause_topic: { type: "string" },
            explanation: { type: "string" },
          },
        },
      },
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
      max_output_tokens: 6000,
      instructions:
        "You are FinePrintDead. Read every historical Terms of Service & Privacy Policy snapshot in chronological order together. Identify user rights/protections that truly vanished across the entire document set or silently flipped (e.g. AI training, arbitration, jurisdiction, data sharing), and explicitly separate clauses that merely moved sections without losing protection.",
      input: `${corpus}\n\nTASK: Audit all ${blocks.length} historical snapshots of Discord's legal terms above (2023-2026). Return up to 4 truly deleted or flipped user rights and up to 2 merely relocated clauses with exact commit dates and verbatim quotes.`,
      text: {
        format: {
          type: "json_schema",
          name: "fineprint_dead",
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
    console.log(`sample_findings=${JSON.stringify(outputJson).slice(0, 2500)}`);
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
