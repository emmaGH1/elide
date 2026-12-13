// scripts/preflight.mjs: the submission gate. a rule that isn't checked doesn't hold.
// node 22+, no dependencies. copy to <repo>/scripts/preflight.mjs.
// run it at freeze (75%) and again right before submitting.
//
//   node scripts/preflight.mjs                 the phone list (exit 1 when anything blocks)
//   node scripts/preflight.mjs --repo <path>   check another checkout
//   node scripts/preflight.mjs --json          the same, as json
//   node scripts/preflight.mjs --offline       skip the link and visibility checks (they warn instead)
//
//   ✓ pass · ✗ blocks the submission · ! fix if there's time · – skipped on purpose
//
// it never spends money, never posts, never needs a secret. network calls time out after 5 s and
// degrade to a warning when you're offline. every check names the playbook rule it enforces.
//
// skipping a check on purpose (shown on every run, never silent): put a comment in README.md or
// docs/BRIEF.md, e.g.  <!-- preflight: skip video (the rules ask for no film) -->
// check names: readme video try baseline plain-words honesty verify claims evidence judges window
//              links public disqualifiers criteria submission mainnet judge-setup secrets

import { existsSync, readFileSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, resolve } from "node:path";

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};
const ROOT = resolve(opt("--repo") ?? process.env.PREFLIGHT_ROOT ?? process.cwd());
const asJson = flag("--json");
const offline = flag("--offline") || process.env.PREFLIGHT_OFFLINE === "1";
const NET_TIMEOUT_MS = 5_000;
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

// ---------- small helpers ----------

const read = (rel) => {
  const p = join(ROOT, rel);
  return existsSync(p) && statSync(p).isFile() ? readFileSync(p, "utf8") : null;
};
const firstFile = (...rels) => rels.find((r) => read(r) !== null) ?? null;

function sh(cmd, a, timeout = 10_000) {
  try {
    return { ok: true, out: execFileSync(cmd, a, { cwd: ROOT, timeout, stdio: ["ignore", "pipe", "pipe"] }).toString().trim() };
  } catch (e) {
    return { ok: false, out: String(e.stdout ?? "").trim(), err: String(e.stderr ?? e.message ?? "").trim(), missing: e.code === "ENOENT" };
  }
}
const git = (...a) => sh("git", a);
const isGit = git("rev-parse", "--is-inside-work-tree").out === "true";

const n = (k, word) => `${k} ${word}${k === 1 ? "" : "s"}`;
const wat = (d) =>
  d.toLocaleString("en-GB", { timeZone: "Africa/Lagos", dateStyle: "medium", timeStyle: "short" }) + " WAT";

const noComments = (md) => md.replace(/<!--[\s\S]*?-->/g, "");
const noFences = (md) => md.replace(/^\s*(```|~~~)[\s\S]*?^\s*\1[^\n]*$/gm, "");
const prose = (md) => noFences(noComments(md)).replace(/`[^`\n]*`/g, " "); // what a reader sees as text, no code

// the README's "first screen": rendered lines before the second `##` heading, at most ~40 of them.
function firstScreen(md) {
  const out = [];
  let h2 = 0;
  let fence = false;
  for (const line of noComments(md).split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    if (!fence && (/^##\s/.test(line) || /^\s*<h2[\s>]/i.test(line)) && ++h2 === 2) break;
    if (line.trim()) out.push(line);
    if (out.length >= 40) break;
  }
  return out.join("\n");
}

// everything above the "judges start here" heading (or above the first `##` if there is none)
function aboveJudges(md) {
  const lines = noComments(md).split("\n");
  let i = lines.findIndex((l) => /^#{1,6}\s.*judges start here/i.test(l) || /<h\d[^>]*>.*judges start here/i.test(l));
  if (i < 0) i = lines.findIndex((l) => /^##\s/.test(l));
  return lines.slice(0, i < 0 ? 40 : i).join("\n");
}

// links a reader can click: markdown, html and bare urls, never inside code
function links(md) {
  const text = prose(md);
  const found = [];
  const seen = new Set();
  const add = (url, label = "") => {
    url = url.trim().replace(/^<|>$/g, "");
    if (!url) return;
    const key = `${url}\u0000${label}`;
    if (seen.has(key)) return;
    seen.add(key);
    found.push({ url, label: label.replace(/<[^>]+>/g, "").replace(/[*_]/g, "").trim() });
  };
  for (const m of text.matchAll(/!?\[((?:[^\[\]]|\[[^\]]*\])*)\]\(\s*(<[^>]+>|[^)\s]+)(?:\s+"[^"]*")?\s*\)/g)) add(m[2], m[1]);
  for (const m of text.matchAll(/<a\s[^>]*href\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) add(m[1], m[2]);
  for (const m of text.matchAll(/<(?:img|source|video)\s[^>]*(?:src|srcset)\s*=\s*["']([^"'\s]+)[^"']*["'][^>]*?(?:alt\s*=\s*["']([^"']*)["'])?/gi)) add(m[1], m[2] ?? "");
  for (const m of text.matchAll(/^\s*\[[^\]]+\]:\s*(\S+)/gm)) add(m[1]);
  const already = new Set(found.map((l) => l.url));
  for (const m of text.matchAll(/(?<![("'=<])\bhttps?:\/\/[^\s<>)\]"'`]+/g)) {
    const u = m[0].replace(/[.,;:!?*_]+$/, "");
    if (!already.has(u)) add(u);
  }
  return found;
}

const isAbs = (u) => /^https?:\/\//i.test(u);
const host = (u) => {
  try {
    return new URL(u).hostname.toLowerCase();
  } catch {
    return "";
  }
};
const VIDEO_HOST = /(^|\.)(youtube\.com|youtu\.be|vimeo\.com|loom\.com)$/;
const isVideo = (u) => VIDEO_HOST.test(host(u));
const isMp4 = (u) => /\.(mp4|mov|webm|mkv)(\?|#|$)/i.test(u) || /\/releases\/download\//i.test(u) && /\.(mp4|mov|webm)/i.test(u);
const isPrivateHost = (h) =>
  /^(localhost|.*\.localhost|0\.0\.0\.0|\[?::1\]?|.*\.local|.*\.internal)$/.test(h) ||
  /^127\./.test(h) || /^10\./.test(h) || /^192\.168\./.test(h) || /^169\.254\./.test(h) ||
  /^172\.(1[6-9]|2\d|3[01])\./.test(h);
const TRY_WORDS = /\b(try|play|live|open|launch|demo|app|start|use it|get started|issue|run it online|see it)\b/i;
const NOT_PRODUCT = /(^|\.)(github\.com|githubusercontent\.com|youtube\.com|youtu\.be|vimeo\.com|loom\.com|x\.com|twitter\.com|t\.me|discord\.(gg|com)|linkedin\.com|shields\.io|npmjs\.com)$/;
const isTryLink = (l) => isAbs(l.url) && !isMp4(l.url) && !NOT_PRODUCT.test(host(l.url)) && (TRY_WORDS.test(l.label) || /(vercel\.app|netlify\.app|fly\.dev|pages\.dev|onrender\.com|railway\.app|herokuapp\.com|github\.io|streamlit\.app|hf\.space|huggingface\.co\/spaces|replit\.app|deno\.dev|workers\.dev)/i.test(l.url));

// ---------- results ----------

const results = [];
const skips = new Map();
for (const f of ["README.md", "readme.md", "docs/BRIEF.md", "BRIEF.md"]) {
  for (const m of (read(f) ?? "").matchAll(/<!--\s*preflight:\s*skip\s+([\w-]+)\s*(?:\(([^)]*)\))?\s*-->/gi)) skips.set(m[1].toLowerCase(), m[2] ?? "no reason given");
}
function report(id, state, rule, reason, fix = "", details = []) {
  if (skips.has(id) && state !== "pass") {
    results.push({ id, state: "skip", rule, reason: `skipped on purpose: ${skips.get(id)}`, fix: "", details: [] });
    return;
  }
  results.push({ id, state, rule, reason, fix, details });
}
const pass = (id, rule, reason) => report(id, "pass", rule, reason);
const block = (id, rule, reason, fix, details) => report(id, "block", rule, reason, fix, details);
const warn = (id, rule, reason, fix, details) => report(id, "warn", rule, reason, fix, details);

// ---------- 1. the readme is the product page, not a template ----------

const README_FILE = firstFile("README.md", "readme.md", "Readme.md", "README");
const README = README_FILE ? read(README_FILE) : null;
const R_LAW = "law 5 · research rule 8";

if (!README) {
  block("readme", R_LAW, "there is no README.md: judges land on an empty repo page", "write it from templates/README.md");
} else {
  const visible = prose(README);
  const TEMPLATE = [
    [/created in \[?t3 code/i, '"Created in T3 Code"'],
    [/\bt3\.codes\b/i, "a t3.codes link"],
    [/create[- ]t3[- ]app/i, "create-t3-app boilerplate"],
    [/bootstrapped with \[?`?create-next-app/i, "create-next-app boilerplate"],
    [/this template provides a minimal setup to get react working in vite/i, "the Vite starter text"],
    [/^#\s*react \+ (typescript \+ )?vite/im, "the Vite starter heading"],
    [/lorem ipsum/i, "lorem ipsum"],
    [/\b(TODO|TBD|FIXME)\b/, "a TODO/TBD placeholder"],
    [/<(the |one |what |link |youtube url|sponsor|name>|event>|plain sentence)[^<>\n]*>/i, "an unfilled <placeholder> from the playbook template"],
  ];
  const hits = TEMPLATE.filter(([re]) => re.test(visible)).map(([, what]) => what);
  // prose = lines a reader reads as sentences: not headings, tables, images, html or code
  const proseLines = visible
    .split("\n")
    .map((l) => l.replace(/<[^>]+>/g, "").replace(/!\[[^\]]*\]\([^)]*\)/g, "").trim())
    .filter((l) => l && !/^#/.test(l) && !/^\|/.test(l) && l.split(/\s+/).length >= 5);
  const words = proseLines.join(" ").split(/\s+/).length;
  if (hits.length) block("readme", R_LAW, `README is still a template: ${hits.join(", ")}`, "rewrite it as the product page from templates/README.md");
  else if (proseLines.length < 15 || words < 250) block("readme", R_LAW, `README is too thin to judge (${proseLines.length} lines, ${words} words of prose)`, "write the product page: promise, result, try link, judges start here");
  else pass("readme", R_LAW, `README is a real product page (${words} words of prose)`);
}

// ---------- 2. the first screen ----------

const readmeLinks = README ? links(README) : [];
const screen = README ? firstScreen(README) : "";
const screenLinks = README ? links(screen) : [];

if (README) {
  const videos = readmeLinks.filter((l) => isAbs(l.url) && isVideo(l.url));
  const downloads = readmeLinks.filter((l) => isAbs(l.url) && isMp4(l.url));
  const screenVideo = screenLinks.some((l) => isAbs(l.url) && isVideo(l.url));
  const R = "step 6: the film links to youtube/vimeo, not a download";
  if (screenVideo) pass("video", R, "the film is linked on the first screen (youtube/vimeo/loom)");
  else if (videos.length) warn("video", R, "the film is linked, but below the first screen", "move the film thumbnail into the first screen's three links");
  else if (downloads.length) block("video", R, "the only film is a file download (a release .mp4): judges won't download it", "upload to youtube or vimeo (unlisted is fine) and link that", downloads.map((l) => l.url));
  else {
    // no film at all: block when the brief asks for one (or there's no brief to say otherwise); research sprints often don't
    const bf = firstFile("docs/BRIEF.md", "BRIEF.md");
    const briefAsksFilm = !bf || /\b(video|film|demo recording|youtube|loom)\b/i.test(noComments(read(bf)));
    const fix = "add ▶ the film (youtube/vimeo thumbnail) to the first screen; if the rules ask for no film, add <!-- preflight: skip video (why) -->";
    if (briefAsksFilm) block("video", R, bf ? `no film link in the README, and ${bf} mentions a video` : "no film link in the README", fix);
    else warn("video", R, `no film link in the README (${bf} doesn't mention a video)`, fix);
  }

  const tries = screenLinks.filter(isTryLink);
  const RT = "law 1 · step 6: try exactly what they saw";
  if (tries.length) pass("try", RT, `a try link is on the first screen (${host(tries[0].url)})`);
  else block("try", RT, "no live link to try on the first screen", "add ▶ Try <the example> pointing at the deployed app, a specific repeatable example");

  // a baseline line: a number vs a number in one paragraph
  const paras = prose(screen).split(/\n\s*\n/).map((p) => p.replace(/<[^>]+>/g, " ").replace(/\s+/g, " "));
  const nums = (p) => (p.match(/\d[\d,.]*\s*%?/g) ?? []).length;
  const hasBaseline = paras.some(
    (p) =>
      (p.match(/\b\d[\d,.]*\s+(of|out of)\s+\d[\d,.]*/gi) ?? []).length >= 2 ||
      (/\bwith\b/i.test(p) && /\bwithout\b/i.test(p) && nums(p) >= 2) ||
      (/\b(vs\.?|versus|compared (with|to)|baseline|alone|before|than)\b/i.test(p) && nums(p) >= 2 && /\b(vs\.?|versus|baseline|alone|than|compared)\b/i.test(p)),
  );
  const RB = "law 7: beat a baseline in public";
  if (hasBaseline) pass("baseline", RB, "the first screen has a number against a baseline");
  else warn("baseline", RB, "no measured result against a baseline on the first screen", 'add one line: "with <sponsor>, 12 of 12; the model alone, 2 of 12"');

  // plain words above "judges start here"
  const top = aboveJudges(README)
    .replace(/^\s*(```|~~~)[\s\S]*?^\s*\1[^\n]*$/gm, " ")
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/(href|src|srcset)\s*=\s*["'][^"']*["']/gi, "")
    .replace(/https?:\/\/\S+/g, "");
  const jargon = [];
  const path = top.match(/(?<![\w/.-])(?:[\w.-]+\/)+[\w.-]+\.(?:m?js|cjs|ts|tsx|jsx|py|rs|sol|go|sh|json|jsonl|ya?ml|toml|csv|md)\b/);
  if (path) jargon.push(`file path "${path[0]}"`);
  const cmd = top.match(/`(?:node|npm|npx|pnpm|yarn|python3?|cargo|bun|deno|pip|make)\s[^`]*`/);
  if (cmd) jargon.push(`command ${cmd[0]}`);
  const tid = top.match(/(?<![\w-])(?:J\d{1,2}!?|T-\d{2,})(?![\w-])|\btask\s+#?`?\d{3,}/i);
  if (tid) jargon.push(`task id "${tid[0]}"`);
  const tests = top.match(/\b\d[\d,]*\s+(?:unit |e2e |hardhat |playwright )?(?:tests?|specs?)\b(?:\s+(?:pass|passing|passed|green))?/i);
  if (tests) jargon.push(`test count "${tests[0]}"`);
  const RP = "step 6 writing rules: plain words above judges start here";
  if (jargon.length) warn("plain-words", RP, `code talk above "judges start here": ${jargon.join(", ")}`, "say it in plain words; move commands and paths below judges start here");
  else pass("plain-words", RP, 'no file paths, commands, task ids or test counts above "judges start here"');

  // 3. honesty table and verify-it-yourself
  const RH = "step 6: what's real and what's simulated";
  const honest = noFences(noComments(README))
    .split("\n")
    .some((l) => (/^#{1,6}\s/.test(l) || /^\s*\|/.test(l) || /<h\d|<th/i.test(l)) && /\breal\b/i.test(l) && /\b(simulated|mocked?|staged|faked?|precomputed|pre-generated)\b/i.test(l));
  if (honest) pass("honesty", RH, "a real-vs-simulated table is there");
  else warn("honesty", RH, "no \"what's real and what's simulated\" section", "add the short table: part · real, simulated or mocked · why");

  const RV = "step 6: verify it yourself in 30 seconds";
  const md = noComments(README);
  const verifyHead = md.search(/^#{1,6}\s.*\b(verify|check (it|this|the claims?) yourself|reproduce|re-?check)\b/im);
  const near = verifyHead >= 0 ? md.slice(verifyHead, verifyHead + 1500) : "";
  const fenceWithExpect = [...md.matchAll(/^\s*(```|~~~)[^\n]*\n([\s\S]*?)^\s*\1/gm)].some((m) => /(#|\/\/)\s*(→|->|=>|expect|prints|output)/i.test(m[2]));
  const nearExpect = /(```|~~~)[\s\S]*?(→|->|=>|expected|prints|output)/i.test(near);
  if ((verifyHead >= 0 && nearExpect) || fenceWithExpect) pass("verify", RV, "a verify-it-yourself command with its expected output");
  else if (verifyHead >= 0 || /`node scripts\/check-live\.mjs`/.test(md)) warn("verify", RV, "a verify command, but no expected output next to it", "show what it prints: a `# → 12 of 12 passed.` line under the command");
  else warn("verify", RV, "no verify-it-yourself block", "add one command or click and its expected output");
}

// ---------- 4. claims before data ----------

const RC = "law 7 · research rule 5: claims before data";
const CLAIMS_FILE = firstFile("CLAIMS.md", "docs/CLAIMS.md");
const DATA_SPEC = ["--", "evidence", "results", ":(exclude)evidence/status", ":(exclude,glob)**/.gitkeep", ":(exclude,glob)**/README.md"];
if (CLAIMS_FILE) {
  const c = noComments(read(CLAIMS_FILE));
  const claims = [...c.matchAll(/^##\s+(.+)$/gm)].map((m, i, all) => {
    const start = m.index;
    const end = i + 1 < all.length ? all[i + 1].index : c.length;
    const body = c.slice(start, end);
    const st = body.match(/^\s*[-*]?\s*status:\s*(.*)$/im);
    return { title: m[1].trim(), status: st ? st[1].trim() : null };
  });
  const missing = claims.filter((x) => !x.status || /^<|open · held · failed/i.test(x.status));
  const open = claims.filter((x) => x.status && /^open\b/i.test(x.status));
  if (!claims.length) block("claims", RC, `${CLAIMS_FILE} has no claims (## c1. …)`, "write each expected result as a ## claim with a status line");
  else if (missing.length) block("claims", RC, `${missing.length} of ${claims.length} claims have no status`, "add `status: held` or `status: failed` with the number and the evidence link; never edit the claim itself", missing.map((x) => x.title));
  else if (open.length) warn("claims", RC, `${open.length} of ${claims.length} claims are still open`, "run them, then mark held or failed (report the failed ones)", open.map((x) => x.title));
  else pass("claims", RC, `${n(claims.length, "claim")}, each held or failed`);

  if (isGit) {
    const claimsAdd = git("log", "--diff-filter=A", "--format=%H %aI", "--", "CLAIMS.md", "docs/CLAIMS.md").out.split("\n").filter(Boolean).pop();
    const dataFirst = git("log", "--reverse", "--format=%H %aI", ...DATA_SPEC).out.split("\n").filter(Boolean)[0];
    if (!claimsAdd) warn("claims", RC, `${CLAIMS_FILE} isn't committed yet`, "commit it before the first run");
    else if (dataFirst) {
      const [ch, cd] = claimsAdd.split(" ");
      const [dh, dd] = dataFirst.split(" ");
      const before = ch !== dh && git("merge-base", "--is-ancestor", ch, dh).ok;
      if (before) pass("claims", RC, `claims committed ${wat(new Date(cd))}, before the first data (${wat(new Date(dd))})`);
      else block("claims", RC, `claims came after the data: first evidence ${dh.slice(0, 7)} (${wat(new Date(dd))}), CLAIMS.md added ${ch.slice(0, 7)} (${wat(new Date(cd))})`, "say so plainly in the readme (\"claims written after the run\"); next time commit CLAIMS.md before the first request");
    }
  }
} else if (README && /^#{1,6}\s.*\b(baseline|results?|findings?)\b/im.test(noComments(README)) && /^\s*\|/m.test(README)) {
  warn("claims", RC, "the README has a results table but there is no CLAIMS.md", "copy templates/CLAIMS.md; if the claims weren't written before the run, say so");
} else {
  pass("claims", RC, "no results table and no CLAIMS.md (nothing to check)");
}

// ---------- 5. proof for judges ----------

const RE = "75% freeze: evidence/, JUDGES.md";
const tracked = isGit ? git("ls-files", "-z").out.split("\0").filter(Boolean) : [];
const evidenceFiles = isGit
  ? tracked.filter((f) => f.startsWith("evidence/") && !f.endsWith(".gitkeep") && !f.startsWith("evidence/status/"))
  : [];
if (evidenceFiles.length) pass("evidence", RE, `evidence/ has ${n(evidenceFiles.length, "committed file")}`);
else if (isGit && tracked.some((f) => f.startsWith("evidence/"))) warn("evidence", RE, "evidence/ holds only status boards, no raw runs", "save the raw sponsor outputs and run logs there and commit them");
else warn("evidence", RE, "no committed evidence/ folder", "commit the raw runs, outputs and screenshots the claims rest on");

if (read("JUDGES.md")) pass("judges", RE, "JUDGES.md is there");
else warn("judges", RE, "no JUDGES.md", "copy templates/JUDGES.md: every scored claim with code, test and command");

// ---------- 6. the event window ----------

const RW = "step 6.1 disqualifier check · after submitting: don't push";
const PLAN_FILE = firstFile("docs/PLAN.md", "PLAN.md");
function clock(md) {
  const when = (label) => {
    const m = md.match(new RegExp(`^\\|\\s*\\**${label}\\**\\s*\\|\\s*([^|]+?)\\s*\\|`, "im"));
    if (!m) return null;
    const d = new Date(m[1]);
    return Number.isNaN(d.getTime()) ? null : d;
  };
  return { opens: when("opens"), start: when("start"), deadline: when("deadline") };
}
if (!isGit) warn("window", RW, "not a git repo, commit dates unchecked", "run it inside the project checkout");
else if (!PLAN_FILE) warn("window", RW, "no docs/PLAN.md, so no event window to check against", "fill the clock table (opens, start, deadline) in docs/PLAN.md");
else {
  const { opens, deadline } = clock(read(PLAN_FILE));
  const log = git("log", "--format=%h\t%aI\t%cI\t%s").out.split("\n").filter(Boolean).map((l) => {
    const [h, a, c, ...s] = l.split("\t");
    return { h, a: new Date(a), c: new Date(c), s: s.join("\t") };
  });
  const problems = [];
  if (!log.length) warn("window", RW, "no commits yet", "commit your work");
  else {
    if (!opens) problems.push(["warn", `no \`opens\` row in ${PLAN_FILE}, so "built inside the window" is unchecked`, "add | opens | <ISO date with offset> | to the clock table"]);
    else {
      const early = log.filter((x) => x.a < opens);
      if (early.length)
        problems.push(["block", `${early.length} commit(s) dated before the event opened (${wat(opens)})`, "work must be built inside the window: start a fresh repo or disclose reused code as prior work in the readme and brief", early.slice(-3).map((x) => `${x.h} ${wat(x.a)} ${x.s.slice(0, 50)}`)]);
    }
    if (deadline) {
      const late = log.filter((x) => x.c > deadline);
      if (late.length) problems.push(["warn", `${late.length} commit(s) after the deadline (${wat(deadline)})`, "don't push to the submitted repo until results are out; keep new work on a branch", late.slice(0, 3).map((x) => `${x.h} ${wat(x.c)} ${x.s.slice(0, 50)}`)]);
    } else problems.push(["warn", `no \`deadline\` row in ${PLAN_FILE}`, "add | deadline | <ISO date with offset> | to the clock table"]);
    const worst = problems.find((p) => p[0] === "block") ?? problems[0];
    if (!worst) pass("window", RW, `all ${log.length} commits inside the window (${wat(opens)} → ${wat(deadline)})`);
    else {
      const extra = problems.filter((p) => p !== worst).map((p) => `also: ${p[1]}`);
      (worst[0] === "block" ? block : warn)("window", RW, worst[1], worst[2], [...(worst[3] ?? []), ...extra]);
    }
  }
}

// ---------- 9. disqualifiers ticked ----------

const RD = "step 6.1: tick every disqualifier with evidence";
const BRIEF_FILE = firstFile("docs/BRIEF.md", "BRIEF.md");
if (!BRIEF_FILE) warn("disqualifiers", RD, "no docs/BRIEF.md, so no disqualifier list to check", "copy templates/BRIEF.md and list the event's disqualifiers");
else {
  const lines = noComments(read(BRIEF_FILE)).split("\n");
  let level = 0;
  let found = false;
  const open = [];
  for (const l of lines) {
    const h = l.match(/^(#{1,6})\s+(.*)$/);
    if (h) {
      if (/disqualif/i.test(h[2])) {
        level = h[1].length;
        found = true;
      } else if (level && h[1].length <= level) level = 0;
      continue;
    }
    if (level && /^\s*[-*]\s+\[\s\]/.test(l)) open.push(l.replace(/^\s*[-*]\s+\[\s\]\s*/, "").replace(/\s*·\s*evidence:\s*$/i, "").slice(0, 90));
  }
  if (!found) warn("disqualifiers", RD, `${BRIEF_FILE} has no disqualifier section`, "add `## disqualifiers` with one `- [ ]` line per rule");
  else if (open.length) block("disqualifiers", RD, `${open.length} disqualifier(s) not ticked`, "check each one for real, then tick it with its evidence link", open);
  else pass("disqualifiers", RD, "every disqualifier is ticked");
}

// ---------- 10. the form ----------

const SUB_FILE = firstFile("SUBMISSION.md", "docs/SUBMISSION.md");
const SUB = SUB_FILE ? read(SUB_FILE) : null;
const subLinks = SUB ? links(SUB) : [];
if (SUB) {
  const RS = "step 6.4: the form is its own text";
  const rel = subLinks.filter((l) => !isAbs(l.url) && !/^mailto:/i.test(l.url));
  if (rel.length) block("submission", RS, `${rel.length} relative link(s) or image(s) in ${SUB_FILE}: they break when pasted into a form`, "use absolute public links (https://github.com/<you>/<repo>/blob/main/…)", rel.slice(0, 6).map((l) => l.url));
  else pass("submission", RS, `every link in ${SUB_FILE} is absolute`);

  const RM = "step 6.4: the criteria map";
  const evidenceLine = (l) => /https?:\/\/|\]\(|\b\d{1,2}:\d{2}\b/.test(l);
  const subLines = noComments(SUB).split("\n");
  const brief = BRIEF_FILE ? noComments(read(BRIEF_FILE)) : "";
  const judging = brief.match(/^#{1,6}\s.*judging[^\n]*\n([\s\S]*?)(?=^#{1,6}\s|$(?![\s\S]))/im);
  const criteria = judging
    ? judging[1]
        .split("\n")
        .filter((l) => /^\s*\|/.test(l) && !/^\s*\|[\s:|-]+\|\s*$/.test(l))
        .slice(1)
        .map((l) => l.split("|")[1]?.trim())
        .filter((c) => c && !/^<|^criterion$/i.test(c))
    : [];
  if (criteria.length) {
    const key = (c) => c.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter((w) => w.length > 3)[0] ?? c.toLowerCase();
    const miss = criteria.filter((c) => !subLines.some((l) => l.toLowerCase().includes(key(c)) && evidenceLine(l)));
    if (miss.length) warn("criteria", RM, `${miss.length} of ${criteria.length} judging criteria have no line with a link or timestamp in ${SUB_FILE}`, "one sentence per criterion pointing at its proof: \"tool use 30%: … see the film at 0:42\"", miss);
    else pass("criteria", RM, `all ${criteria.length} judging criteria map to proof`);
  } else {
    const head = subLines.findIndex((l) => /^#{1,6}\s.*\b(criteri|judging)/i.test(l));
    const mapped = (head >= 0 ? subLines.slice(head + 1, head + 20) : subLines).filter((l) => (head >= 0 || /\d+\s*%|criteri/i.test(l)) && /^\s*([-*|]|\d+\.)/.test(l) && evidenceLine(l));
    if (mapped.length >= 2) pass("criteria", RM, `criteria map with ${mapped.length} lines`);
    else warn("criteria", RM, `no criteria map in ${SUB_FILE}`, "add one line per judging criterion with a link or film timestamp");
  }
}

// ---------- 10b. mainnet, and no setup for judges ----------

{
  // law 3: on mainnet when the sponsor's chain is live there (city-money lost on testnet to kanmani on mainnet)
  const RN = "law 3: mainnet when the chain is live";
  const text = noComments((README ?? "") + "\n" + (SUB ?? ""));
  const brief = BRIEF_FILE ? noComments(read(BRIEF_FILE)) : "";
  const testnetHits = [...new Set((text.match(/\b(testnet|devnet|sepolia|holesky|amoy|fuji|goerli)\b|https?:\/\/(?:testnet|sepolia|devnet|explorer\.testnet|[\w.-]*testnet[\w.-]*)\.[^\s)"'>]+/gi) ?? []).map((x) => x.toLowerCase().replace(/^https?:\/\/([^/]+).*$/, "$1")))];
  const mainnetHits = /\bmainnet\b/i.test(text);
  const testnetAllowed = /\b(testnet|devnet)\b[^\n]{0,80}\b(allowed|accepted|ok|fine|required|only)\b|\b(allowed|accepted|required|only)\b[^\n]{0,40}\b(testnet|devnet)\b|mainnet[^\n]{0,30}\bnot (live|available|launched)\b/i.test(brief);
  const onchain = testnetHits.length || mainnetHits || /\b(on-?chain|smart contract|wallet|tx hash|explorer)\b/i.test(text);
  if (!onchain) {
    // not an on-chain entry: nothing to say
  } else if (testnetHits.length && !mainnetHits && !testnetAllowed) {
    warn("mainnet", RN, `the proof is on ${testnetHits.slice(0, 3).join(", ")}, with no mainnet run`, "if the chain is live on mainnet, move the journey there (testnet to build, mainnet to submit); if the rules say testnet, write that in docs/BRIEF.md (e.g. \"testnet allowed\")");
  } else if (testnetHits.length && !mainnetHits && testnetAllowed) {
    pass("mainnet", RN, "testnet proof, and the brief says testnet is allowed or mainnet isn't live");
  } else if (mainnetHits) {
    pass("mainnet", RN, "the readme or form shows a mainnet run");
  }

  // step 6: a judge never signs up, connects an account or brings an api key to see the judged feature (strip)
  const RJ = "step 6: try it in 30 seconds, signed out";
  const screenText = README ? noComments(firstScreen(README)) : "";
  const setup = screenText.match(/\b(sign ?up|create an account|log ?in with|your own (?:api )?key|bring your own|add (?:a|your) (?:provider )?key|connect your (?:own )?(?:account|wallet))\b/gi);
  if (setup) warn("judge-setup", RJ, `the first screen asks the judge to: ${[...new Set(setup.map((x) => x.toLowerCase()))].join(", ")}`, "give judges a no-login demo path with your own capped key (strip's judges had to sign up and bring their own ai)");
  else if (README) pass("judge-setup", RJ, "the first screen asks for no sign-up, account or key");
}

// ---------- 11. secrets ----------

const RK = "AGENTS.md: never commit a key";
if (!isGit) warn("secrets", RK, "not a git repo, tracked files unchecked", "run it inside the project checkout");
else {
  const PATTERNS = [
    ["api key (sk-…)", /(?<![A-Za-z0-9_-])sk-(?:ant-|proj-|live-|test-)?[A-Za-z0-9_-]{20,}/],
    ["github token", /\b(?:ghp|gho|ghs|ghu|ghr)_[A-Za-z0-9]{30,}|\bgithub_pat_[A-Za-z0-9_]{40,}/],
    ["aws key", /\bAKIA[0-9A-Z]{16}\b/],
    ["private key block", /-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP |ENCRYPTED )?PRIVATE KEY( BLOCK)?-----/],
    ["slack token", /\bxox[bpars]-[A-Za-z0-9-]{10,}/],
    ["telegram bot token", /\b\d{8,10}:AA[A-Za-z0-9_-]{33}\b/],
  ];
  const placeholder = /(x{6,}|\.{3}|your[_-]?|example|placeholder|dummy|redacted|<|\*{4,})/i;
  const hits = [];
  for (const f of tracked) {
    if (/(^|\/)\.env(\.[\w-]+)?$/.test(f) && !/\.(example|sample|template|dist)$/.test(f)) hits.push(`${f} (a tracked .env file)`);
    const p = join(ROOT, f);
    let buf;
    try {
      if (!statSync(p).isFile() || statSync(p).size > 2_000_000) continue;
      buf = readFileSync(p);
    } catch {
      continue;
    }
    if (buf.includes(0)) continue;
    const lines = buf.toString("utf8").split("\n");
    lines.forEach((line, i) => {
      for (const [what, re] of PATTERNS) {
        const m = line.match(re);
        if (m && !placeholder.test(m[0]) && !/(.)\1{11,}/.test(m[0])) hits.push(`${f}:${i + 1} (${what})`);
      }
    });
  }
  if (hits.length) block("secrets", RK, `${hits.length} possible secret(s) in tracked files (values not shown)`, "rotate the key now, remove it, and purge it from history; a deleted line stays in git log", hits.slice(0, 10));
  else pass("secrets", RK, `no keys found in ${n(tracked.length, "tracked file")}`);
}

// ---------- 8. repo is public / 7. links (network) ----------

const RPUB = "step 6.1: the repo is public";
const RL = "step 6 readme check: every link works signed out";

async function probe(url) {
  // youtube/vimeo answer 200 for a removed video, so ask their oembed endpoint instead
  let target = url;
  const h = host(url);
  if (/(^|\.)(youtube\.com|youtu\.be)$/.test(h) && /watch|youtu\.be\/|shorts|embed/.test(url)) target = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}`;
  else if (/(^|\.)vimeo\.com$/.test(h) && /vimeo\.com\/\d+/.test(url)) target = `https://vimeo.com/api/oembed.json?url=${encodeURIComponent(url)}`;
  try {
    const res = await fetch(target, {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(NET_TIMEOUT_MS),
      headers: { "user-agent": UA, accept: "text/html,application/json;q=0.9,*/*;q=0.8", "accept-language": "en" },
    });
    res.body?.cancel().catch(() => {});
    return { status: res.status, oembed: target !== url };
  } catch (e) {
    const code = e?.cause?.code ?? e?.name ?? "error";
    return { status: 0, code };
  }
}

async function network() {
  if (offline) {
    warn("public", RPUB, "skipped (--offline)", "run without --offline before submitting");
    warn("links", RL, "skipped (--offline)", "run without --offline before submitting");
  } else if (!isGit) {
    warn("public", RPUB, "not a git repo, visibility unchecked", "run it inside the project checkout");
  } else {
    const r = sh("gh", ["repo", "view", "--json", "visibility,nameWithOwner,url"], 10_000);
    if (r.missing) warn("public", RPUB, "couldn't check: the gh cli isn't installed", "open the repo url in a private window");
    else if (!r.ok) warn("public", RPUB, `couldn't check: ${(r.err || "gh failed").split("\n")[0].slice(0, 90)}`, "push to github, or open the repo url in a private window");
    else {
      const v = JSON.parse(r.out);
      if (v.visibility === "PUBLIC") pass("public", RPUB, `${v.nameWithOwner} is public`);
      else block("public", RPUB, `${v.nameWithOwner} is ${v.visibility.toLowerCase()}: judges get a 404`, `gh repo edit ${v.nameWithOwner} --visibility public --accept-visibility-change-consequences (the human's call)`);
    }
  }

  // collect links from the README and SUBMISSION.md; video and try links are critical
  const all = new Map();
  const critical = (l, src) =>
    isVideo(l.url) || isMp4(l.url) || (src === "README" && screenLinks.some((s) => s.url === l.url) && isTryLink(l)) ||
    (src !== "README" && /\b(try|live|video|film|demo|repo|play)\b/i.test(l.label));
  for (const [src, list] of [["README", readmeLinks], [SUB_FILE ?? "SUBMISSION.md", subLinks]]) {
    for (const l of list) {
      if (!isAbs(l.url)) continue;
      const cur = all.get(l.url) ?? { url: l.url, critical: false, where: new Set() };
      cur.critical ||= critical(l, src);
      cur.where.add(src);
      all.set(l.url, cur);
    }
  }
  const items = [...all.values()];
  const local = items.filter((x) => isPrivateHost(host(x.url)));
  if (local.length) block("links", RL, `${local.length} link(s) point at localhost or a private address: judges can't open them`, "link the deployed url instead", local.map((x) => x.url));
  if (offline) return;
  const remote = items.filter((x) => !isPrivateHost(host(x.url)));
  if (!remote.length) {
    if (!local.length) pass("links", RL, "no absolute links to check");
    return;
  }
  // one host at a time each (explorers rate-limit), up to 8 hosts at once
  const byHost = Object.values(Object.groupBy(remote, (x) => host(x.url)));
  const out = [];
  let i = 0;
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      while (i < byHost.length) {
        for (const x of byHost[i++]) out.push({ ...x, ...(await probe(x.url)) });
      }
    }),
  );
  const answered = out.filter((x) => x.status > 0);
  if (!answered.length) {
    warn("links", RL, `couldn't reach any of ${out.length} links (offline?)`, "rerun with a connection before submitting");
    return;
  }
  const dead = (x) => x.status === 404 || x.status === 410 || x.status >= 500 || (x.oembed && x.status === 400) || x.code === "ENOTFOUND";
  // 429 means the site is up and rate-limiting us: counted as working
  const unsure = (x) => !dead(x) && x.status !== 429 && (x.status === 0 || x.status >= 400);
  const line = (x) => `${x.status || x.code} ${x.url}${x.oembed && x.status === 401 ? " (private or not embeddable)" : ""}`;
  const deadCrit = out.filter((x) => x.critical && dead(x));
  const deadOther = out.filter((x) => !x.critical && dead(x));
  const shaky = out.filter(unsure);
  if (deadCrit.length) block("links", RL, `${deadCrit.length} film/try link(s) are broken signed out`, "fix or replace them, then open each in a private window", deadCrit.map(line));
  if (deadOther.length) warn("links", RL, `${deadOther.length} other link(s) are broken signed out`, "fix or remove them", deadOther.map(line));
  if (shaky.length) warn("links", RL, `${shaky.length} link(s) couldn't be confirmed (blocked bots, timeout or private)`, "open each in a private window", shaky.map(line));
  if (!deadCrit.length && !deadOther.length && !shaky.length && !local.length) pass("links", RL, `all ${n(out.length, "link")} open signed out`);
}

// ---------- output ----------

const ORDER = ["readme", "video", "try", "judge-setup", "baseline", "plain-words", "honesty", "verify", "claims", "evidence", "judges", "window", "links", "public", "disqualifiers", "submission", "criteria", "mainnet", "secrets"];

network()
  .catch((e) => warn("links", RL, `link check crashed: ${String(e?.message ?? e).slice(0, 80)}`, "rerun"))
  .finally(() => {
    results.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
    const blocking = results.filter((r) => r.state === "block").length;
    const warnings = results.filter((r) => r.state === "warn").length;
    if (asJson) {
      console.log(JSON.stringify({ repo: ROOT, at: new Date().toISOString(), blocking, warnings, results }, null, 2));
    } else {
      const icon = { pass: "✓", block: "✗", warn: "!", skip: "–" };
      const lines = [`preflight · ${ROOT.split("/").pop()} · ${wat(new Date())}`];
      for (const r of results) {
        lines.push(`${icon[r.state]} ${r.id}: ${r.reason}${r.fix ? ` · fix: ${r.fix}` : ""} [${r.rule}]`);
        for (const d of r.details.slice(0, 8)) lines.push(`    · ${d}`);
        if (r.details.length > 8) lines.push(`    · …and ${r.details.length - 8} more`);
      }
      lines.push(`preflight: ${blocking} blocking · ${warnings} warnings`);
      console.log(lines.join("\n"));
    }
    process.exit(blocking ? 1 : 0);
  });
