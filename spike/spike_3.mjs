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

async function ghJson(url) {
  const r = await fetch(url, { headers: GH_HEADERS });
  if (!r.ok) throw new Error(`GH ${r.status} for ${url}`);
  return r.json();
}

async function main() {
  const repo = "honojs/hono";
  // Find closed issues mentioning "next release" or "will fix"
  const search = await ghJson(
    `https://api.github.com/search/issues?q=${encodeURIComponent(`repo:${repo} is:issue is:closed "next release"`)}&per_page=15&sort=updated&order=desc`
  );
  const issues = search.items || [];

  const issueBlocks = [];
  for (const iss of issues.slice(0, 12)) {
    const comments = await ghJson(
      `https://api.github.com/repos/${repo}/issues/${iss.number}/comments?per_page=20`
    );
    const events = await ghJson(
      `https://api.github.com/repos/${repo}/issues/${iss.number}/timeline?per_page=30`
    );
    const hasMergedPrRef = events.some(
      (e) =>
        (e.event === "closed" && e.commit_id) ||
        (e.event === "cross-referenced" && e.source?.issue?.pull_request?.merged_at)
    );
    const commentTxt = comments
      .map((c) => `[${c.created_at}] @${c.user?.login} (${c.author_association}): ${c.body}`)
      .join("\n");
    issueBlocks.push(
      `=== ISSUE #${iss.number} (closed ${iss.closed_at}, has_linked_commit_or_merged_pr=${hasMergedPrRef}): ${iss.title} ===\n${(iss.body || "").slice(0, 2000)}\nCOMMENTS:\n${commentTxt.slice(0, 4000)}`
    );
  }

  // Pull recent 25 releases (full release notes)
  const releases = await ghJson(
    `https://api.github.com/repos/${repo}/releases?per_page=25`
  );
  const releaseBlock = releases
    .map((rel) => `=== RELEASE ${rel.tag_name} (${rel.published_at}) ===\n${rel.body || ""}`)
    .join("\n\n");

  // Pull key core files from main branch to verify latest code state
  const tree = await ghJson(
    `https://api.github.com/repos/${repo}/git/trees/main?recursive=1`
  );
  const srcFiles = (tree.tree || [])
    .filter((t) => t.type === "blob" && t.path.startsWith("src/") && t.path.endsWith(".ts") && !t.path.endsWith(".test.ts"))
    .slice(0, 120);

  const codeBlocks = [];
  for (let i = 0; i < srcFiles.length; i += 15) {
    const batch = srcFiles.slice(i, i + 15);
    const fetched = await Promise.all(
      batch.map(async (f) => {
        const rr = await fetch(`https://raw.githubusercontent.com/${repo}/main/${f.path}`);
        if (!rr.ok) return null;
        const txt = await rr.text();
        return `=== FILE ${f.path} ===\n${txt.slice(0, 15000)}`;
      })
    );
    for (const item of fetched) {
      if (item) codeBlocks.push(item);
    }
  }

  const corpus = [
    "### CLOSED ISSUES WITH 'NEXT RELEASE' PROMISE ###",
    issueBlocks.join("\n\n"),
    "### RECENT RELEASES ###",
    releaseBlock,
    "### LATEST MAIN SOURCE FILES ###",
    codeBlocks.join("\n\n"),
  ].join("\n\n");

  const dataBytes = Buffer.byteLength(corpus, "utf8");
  console.log(
    `source_ok=${issues.length >= 3 && releases.length >= 5} issues=${issueBlocks.length} releases=${releases.length} files=${codeBlocks.length} data_bytes=${dataBytes}`
  );
  if (issues.length < 3) process.exit(1);

  const schema = {
    type: "object",
    additionalProperties: false,
    required: ["repo", "audits"],
    properties: {
      repo: { type: "string" },
      audits: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["issue_number", "title", "maintainer_promise", "status", "evidence_across_releases_and_code"],
          properties: {
            issue_number: { type: "integer" },
            title: { type: "string" },
            maintainer_promise: { type: "string" },
            status: { type: "string", enum: ["shipped_in_release", "unshipped_iou", "unverified_outside_sample"] },
            evidence_across_releases_and_code: { type: "string" },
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
        "You are ShippedOrNot. Cross-check closed GitHub issues containing maintainer promises against ALL subsequent release notes and the current source files loaded together. Be strictly honest: mark shipped_in_release if the fix actually appears in releases or code, unshipped_iou ONLY if a concrete maintainer promise has no linked PR and no fix in subsequent releases/files, or unverified_outside_sample if the relevant source file wasn't in the loaded set.",
      input: `${corpus}\n\nTASK: Classify up to 5 of the closed issues above by checking promises against all releases and loaded source files.`,
      text: {
        format: {
          type: "json_schema",
          name: "shipped_or_not",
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
