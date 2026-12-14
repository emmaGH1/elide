// Record the film's real-app footage on production: one live BA run, its follow-up, the proof card,
// and (separate context) the fail-closed state with /api/audit blocked, as the J3! check does.
// Usage: INSTABOX_HEADLESS=1 TMPDIR=/data/home/.tmp node video/tools/capture.mjs
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
const require = createRequire("/data/home/.t3/projects/subq-hackathon/package.json");
const { chromium } = require("playwright-core");

const URL = "https://elide-sec.vercel.app";
const O = path.resolve(path.dirname(new globalThis.URL(import.meta.url).pathname), "../assets/ui");
fs.mkdirSync(O, { recursive: true });
const VW = 1280, VH = 720, DSF = 2;
const events = [];
let t0;
const mark = (name, extra = {}) => { const t = (Date.now() - t0) / 1000; events.push({ name, t: +t.toFixed(2), ...extra }); console.log(t.toFixed(1).padStart(6), name); };

const b = await chromium.launch({ executablePath: "/usr/bin/chromium", args: ["--hide-scrollbars"] });

// ---------- 1. the live run, recorded ----------
const ctx = await b.newContext({
  viewport: { width: VW, height: VH }, deviceScaleFactor: DSF, acceptDownloads: true,
  recordVideo: { dir: O, size: { width: VW * DSF, height: VH * DSF } },
});
const p = await ctx.newPage();
t0 = Date.now();
const api = [];
p.on("response", (r) => { if (r.url().includes("/api/")) api.push([r.url(), r.status()]); });
await p.goto(URL, { waitUntil: "networkidle" });
mark("loaded");
await p.waitForTimeout(800);
await p.screenshot({ path: path.join(O, "hero-empty.png") });
await p.fill('[data-elide="ticker-input"]', "");
await p.waitForTimeout(400);
await p.screenshot({ path: path.join(O, "hero-cleared.png") });
await p.click('[data-elide="ticker-input"]');
mark("type-start");
await p.locator('[data-elide="ticker-input"]').pressSequentially("BA", { delay: 260 });
await p.waitForTimeout(600);
await p.screenshot({ path: path.join(O, "hero-ba.png") });
mark("press");
await p.click('[data-elide="run-audit"]');
const shots = [3, 10, 25, 45];
for (const s of shots) {
  await p.waitForTimeout(Math.max(0, s * 1000 - (Date.now() - t0 - events.at(-1).t * 1000)));
  if (await p.$('[data-elide="audit-result"], [data-elide="audit-error"]')) break;
  await p.screenshot({ path: path.join(O, `progress-${s}s.png`) });
}
await p.waitForSelector('[data-elide="audit-result"], [data-elide="audit-error"]', { timeout: 240000 });
mark("result");
if (await p.$('[data-elide="audit-error"]')) {
  await p.screenshot({ path: path.join(O, "run-error.png") });
  console.log("RUN FAILED:", await p.textContent('[data-elide="audit-error"]'));
  await ctx.close(); await b.close(); process.exit(2);
}
await p.waitForTimeout(1500);
await p.screenshot({ path: path.join(O, "result-top.png") });
const head = p.locator(".report-head");
await head.screenshot({ path: path.join(O, "report-head.png") });
const headText = (await head.textContent()).replace(/\s+/g, " ").trim();

// slow scroll through the cards for the camera
const cards = p.locator('[data-elide="deleted-risk-card"]');
const n = await cards.count();
const topics = [];
for (let i = 0; i < n; i++) {
  const c = cards.nth(i);
  await c.evaluate((el) => el.scrollIntoView({ behavior: "smooth", block: "center" }));
  await p.waitForTimeout(1600);
  mark(`card-${i + 1}`);
  await c.screenshot({ path: path.join(O, `card-${i + 1}.png`) });
  topics.push((await c.locator("h3").first().textContent())?.trim());
}
const cardText = await cards.evaluateAll((els) => els.map((e) => e.innerText));
for (const [sel, name] of [['[data-elide="relocated-section"]', "moved"], ['[data-elide="no-rationing-receipt"]', "receipt"]]) {
  const el = p.locator(sel).first();
  if (await el.count()) {
    await el.evaluate((e) => e.scrollIntoView({ behavior: "smooth", block: "center" }));
    await p.waitForTimeout(1600);
    mark(name);
    await el.screenshot({ path: path.join(O, `${name}.png`) });
  }
}
const receiptText = (await p.locator('[data-elide="no-rationing-receipt"]').textContent())?.replace(/\s+/g, " ").trim();
const dlBtn = p.getByRole("button", { name: "Download proof card" });
if (await dlBtn.count()) {
  await dlBtn.evaluate((e) => e.scrollIntoView({ behavior: "smooth", block: "center" }));
  await p.waitForTimeout(1000);
  mark("proof-card");
  const [dl] = await Promise.all([p.waitForEvent("download", { timeout: 30000 }), dlBtn.click()]);
  await dl.saveAs(path.join(O, "proof-card.png"));
}
// follow-up, typed for the camera
const ask = p.locator(".panel.ask");
let followup = null;
if (await ask.count()) {
  await ask.evaluate((e) => e.scrollIntoView({ behavior: "smooth", block: "start" }));
  await p.waitForTimeout(1200);
  await p.click("#followup-q");
  mark("followup-type");
  await p.locator("#followup-q").pressSequentially("Where does the latest 10-K still mention the Flight 1282 lawsuits?", { delay: 45 });
  await p.waitForTimeout(500);
  await ask.screenshot({ path: path.join(O, "followup-asked.png") });
  mark("followup-send");
  const t1 = Date.now();
  await p.click('.panel.ask button[type="submit"]');
  await p.waitForSelector(".panel.ask .answer, .panel.ask .err", { timeout: 150000 });
  mark("followup-answer");
  await p.waitForTimeout(800);
  await ask.evaluate((e) => e.scrollIntoView({ behavior: "smooth", block: "start" }));
  await p.waitForTimeout(1800);
  await ask.screenshot({ path: path.join(O, "followup-answer.png") });
  followup = {
    seconds: +((Date.now() - t1) / 1000).toFixed(1),
    answer: await p.textContent(".panel.ask .answer").catch(() => null),
    meta: await p.textContent(".panel.ask .answer-meta").catch(() => null),
  };
}
await p.screenshot({ path: path.join(O, "fullpage.png"), fullPage: true });
mark("end");
const vid = await p.video().path();
await ctx.close();
fs.renameSync(vid, path.join(O, "run.webm"));

// ---------- 2. fail-closed: /api/audit blocked, exactly as check J3! does ----------
const ctx2 = await b.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: DSF, recordVideo: { dir: O, size: { width: VW * DSF, height: VH * DSF } } });
const q = await ctx2.newPage();
await q.route("**/api/audit**", (r) => r.abort());
await q.goto(URL, { waitUntil: "networkidle" });
await q.fill('[data-elide="ticker-input"]', "");
await q.locator('[data-elide="ticker-input"]').pressSequentially("BA", { delay: 200 });
await q.click('[data-elide="run-audit"]');
await q.waitForSelector('[data-elide="audit-error"]', { timeout: 30000 });
await q.waitForTimeout(1500);
await q.screenshot({ path: path.join(O, "fail-closed.png") });
await q.locator('[data-elide="audit-error"]').screenshot({ path: path.join(O, "fail-closed-panel.png") });
const errText = (await q.textContent('[data-elide="audit-error"]'))?.replace(/\s+/g, " ").trim();
const resultShown = await q.locator('[data-elide="audit-result"]').count();
const vid2 = await q.video().path();
await ctx2.close();
fs.renameSync(vid2, path.join(O, "fail-closed.webm"));
await b.close();

fs.writeFileSync(path.join(O, "capture-log.json"), JSON.stringify({
  at: new Date().toISOString(), url: URL, viewport: [VW, VH, DSF], events, api, headText, topics, cardText, receiptText, followup,
  failClosed: { method: "page.route('**/api/audit**') aborted, as in checks/journey.mjs J3!", errText, resultShown },
}, null, 1));
console.log("head:", headText.slice(0, 200));
console.log("topics:", topics);
console.log("receipt:", receiptText?.slice(0, 300));
console.log("followup:", followup?.seconds, followup?.meta);
console.log("fail-closed:", errText?.slice(0, 160), "result shown:", resultShown);
