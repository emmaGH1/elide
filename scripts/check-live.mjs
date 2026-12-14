// scripts/check-live.mjs: for judges. re-checks every live claim the readme makes.
// node 20+, no install, no account, no money: `node scripts/check-live.mjs`.
// one check per scored claim in JUDGES.md. zero checks is a failure, not a pass.
// (the build's own progress board is scripts/status.mjs; this file is what judges run.)

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const LIVE = (process.env.LIVE_URL ?? "https://elide-sec.vercel.app").replace(/\/$/, "");
const ROOT = process.cwd();

async function getJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw new Error(`${url} returned HTTP ${res.status}`);
  return res.json();
}

const checks = [
  {
    claim: "Live workspace SSR + /llms.txt + /og.png + /version.json serve cleanly",
    run: async (live) => {
      const [home, llms, og, ver] = await Promise.all([
        fetch(live, { signal: AbortSignal.timeout(15_000) }),
        fetch(`${live}/llms.txt`, { signal: AbortSignal.timeout(15_000) }),
        fetch(`${live}/og.png`, { signal: AbortSignal.timeout(15_000) }),
        getJson(`${live}/version.json`),
      ]);
      if (!home.ok) throw new Error(`/ returned HTTP ${home.status}`);
      const html = await home.text();
      if (!html.includes('data-elide="app-ready"') || !/elide/i.test(html)) {
        throw new Error("/ missing SSR app-ready Elide markup");
      }
      if (!llms.ok) throw new Error(`/llms.txt returned HTTP ${llms.status}`);
      if (!og.ok) throw new Error(`/og.png returned HTTP ${og.status}`);
      if (!ver?.commit) throw new Error("/version.json missing commit");
      return `deploy ${ver.commit}`;
    },
  },
  {
    claim: "Committed Savant runs cover BA, NVDA, TSLA, SMCI, META with 0% trimmed whole 10-Ks",
    run: async () => {
      const dir = resolve(ROOT, "evidence/runs");
      if (!existsSync(dir)) throw new Error("missing evidence/runs/");
      const files = readdirSync(dir).filter((f) => f.endsWith(".json")).sort();
      const expected = ["BA", "META", "NVDA", "SMCI", "TSLA"];
      const seen = [];
      let totalTokens = 0;
      for (const f of files) {
        const j = JSON.parse(readFileSync(resolve(dir, f), "utf8"));
        if (j.mode !== "live") throw new Error(`${f}: mode=${j.mode}, expected live`);
        if (!String(j.model || "").includes("subq-savant-1.4")) throw new Error(`${f}: wrong model ${j.model}`);
        if (j.trimmedPct !== 0) throw new Error(`${f}: trimmedPct=${j.trimmedPct}`);
        if ((j.filingsLoaded ?? 0) < 5) throw new Error(`${f}: filingsLoaded=${j.filingsLoaded}`);
        if ((j.usage?.input_tokens ?? 0) < 300_000) throw new Error(`${f}: tokens=${j.usage?.input_tokens}`);
        if (!j.responseId) throw new Error(`${f}: missing responseId`);
        if (!Array.isArray(j.audit?.deleted_risks) || j.audit.deleted_risks.length < 1) {
          throw new Error(`${f}: empty deleted_risks`);
        }
        seen.push(j.ticker);
        totalTokens += j.usage.input_tokens;
      }
      for (const t of expected) {
        if (!seen.includes(t)) throw new Error(`missing committed live run for ${t}`);
      }
      return `${seen.length} companies, ${totalTokens.toLocaleString("en-US")} input tokens`;
    },
  },
  {
    claim: "Live mobile journey board (J1–J4) passed against the deployed production commit",
    run: async (live) => {
      const boardPath = resolve(ROOT, "evidence/status/latest.json");
      if (!existsSync(boardPath)) throw new Error("missing evidence/status/latest.json");
      const board = JSON.parse(readFileSync(boardPath, "utf8"));
      const ver = await getJson(`${live}/version.json`);
      if (!String(board.deploy || "").includes(ver.commit)) {
        throw new Error(`board deploy (${board.deploy}) != live (${ver.commit})`);
      }
      for (const id of ["J1", "J2", "J3", "J3!", "J4"]) {
        const step = board.steps?.find((s) => s.id === id);
        if (!step || step.state !== "pass") throw new Error(`step ${id} state=${step?.state}`);
      }
      return `${board.passed}/${board.total} green on ${ver.commit}`;
    },
  },
  {
    claim: "SEC EDGAR verification confirms 15/15 prior quotes absent from latest filing and 4/4 footnote dollar catches",
    run: async () => {
      const vPath = resolve(ROOT, "evidence/baseline-verification.json");
      if (!existsSync(vPath)) throw new Error("missing evidence/baseline-verification.json");
      const v = JSON.parse(readFileSync(vPath, "utf8"));
      const t = v.totals;
      if (t.companiesAudited !== 5 || t.complete10KsRead !== 25) {
        throw new Error(`unexpected scope: ${t.companiesAudited} companies, ${t.complete10KsRead} filings`);
      }
      if (t.quotesVerifiedAcrossPriorFilings < 15 || t.quotesAbsentFromLatestSecFiling < 15) {
        throw new Error(`quote verification ${t.quotesVerifiedAcrossPriorFilings}/15, absent ${t.quotesAbsentFromLatestSecFiling}/15`);
      }
      if (t.stillInFootnotesVerifiedInLatestSecFiling < 4) {
        throw new Error(`footnote verification ${t.stillInFootnotesVerifiedInLatestSecFiling}/4`);
      }
      return `15/15 quotes verified & absent in latest; 4/4 footnote catches verified`;
    },
  },
  {
    claim: "Live /api/audit fails closed on invalid ticker with 400 JSON error and zero fake output",
    run: async (live) => {
      const res = await fetch(`${live}/api/audit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ticker: "NOT_A_TICKER!!!" }),
        signal: AbortSignal.timeout(15_000),
      });
      if (res.status !== 400) throw new Error(`expected HTTP 400, got ${res.status}`);
      const body = await res.json();
      if (typeof body?.error !== "string" || !body.error.trim()) {
        throw new Error("missing error message on 400 response");
      }
      if ("audit" in body || "payload" in body) {
        throw new Error("400 response leaked audit/payload object");
      }
      return "HTTP 400 fail-closed";
    },
  },
];

if (checks.length === 0) {
  console.log("FAIL  no claims to check yet. add one per scored claim in JUDGES.md.");
  process.exit(1);
}

let passed = 0;
for (const c of checks) {
  try {
    const saw = await c.run(LIVE);
    passed++;
    console.log(`PASS  ${c.claim}${saw ? ` · ${saw}` : ""}`);
  } catch (e) {
    console.log(`FAIL  ${c.claim}: ${e.message}`);
  }
}
console.log(`\n${passed} of ${checks.length} passed.`);
process.exit(passed === checks.length ? 0 : 1);
