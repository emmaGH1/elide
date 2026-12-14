// checks/journey.mjs: phone-width live journey checks for Elide.
// Written in PLAN phase before app code exists; locked on plan approval.

export const url = process.env.LIVE_URL ?? "https://elide-sec.vercel.app";

const DEFAULT_FILINGS = 5;
const MIN_INPUT_TOKENS = 200_000;

export async function deployId() {
  const r = await fetch(`${url}/version.json`).catch(() => null);
  return r?.ok ? `deploy ${(await r.json()).commit}` : "";
}

const PHONE = {
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
};

const UNAVAILABLE_SSE =
  'data: {"type":"error","code":"savant_unavailable","message":"Live Savant runs are paused: the API key is out of credit."}\n\n';

async function phone(fn, { blockSponsor = false, sponsorUnavailable = false } = {}) {
  const { chromium } = await import("playwright-core");
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  try {
    const context = await browser.newContext(PHONE);
    const page = await context.newPage();
    if (blockSponsor) {
      await page.route("**/api/audit**", (r) => r.abort());
    }
    if (sponsorUnavailable) {
      await page.route("**/api/audit**", (r) =>
        r.fulfill({ status: 200, headers: { "content-type": "text/event-stream" }, body: UNAVAILABLE_SSE })
      );
    }
    return await fn(page);
  } finally {
    await browser.close();
  }
}

async function parseAuditResponse(res) {
  const ct = (res.headers()["content-type"] || "").toLowerCase();
  const raw = await res.text();
  if (ct.includes("text/event-stream")) {
    let lastPayload = null;
    for (const line of raw.split("\n")) {
      if (!line.startsWith("data:")) continue;
      const chunk = line.slice(5).trim();
      if (!chunk || chunk === "[DONE]") continue;
      try {
        const obj = JSON.parse(chunk);
        if (obj?.type === "result" && obj.payload) lastPayload = obj.payload;
        else if (obj?.responseId || obj?.audit) lastPayload = obj;
      } catch {
        // ignore heartbeat/non-json SSE comments
      }
    }
    if (!lastPayload) throw new Error("SSE stream had no final JSON payload");
    return lastPayload;
  }
  return JSON.parse(raw);
}

export default {
  J1: () =>
    phone(async (page) => {
      const res = await page.goto(url, { waitUntil: "networkidle", timeout: 25_000 });
      if (!res || res.status() >= 400) {
        throw new Error(`HTTP ${res ? res.status() : "none"} at ${url}`);
      }
      await page.locator('[data-elide="app-ready"]').waitFor({ timeout: 15_000 });
      const tickerVisible = await page.locator('[data-elide="ticker-input"]').isVisible();
      const runVisible = await page.locator('[data-elide="run-audit"]').isVisible();
      if (!tickerVisible || !runVisible) {
        throw new Error("ticker input or run button not visible at 390x844");
      }
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 2
      );
      if (overflow) throw new Error("horizontal overflow on J1 at 390x844");
      return "live Elide workspace opened cleanly at 390x844";
    }),

  J2: (ctx) =>
    phone(async (page) => {
      const runTag = `check-${Date.now()}`;
      await page.goto(url, { waitUntil: "networkidle", timeout: 25_000 });
      await page.locator('[data-elide="app-ready"]').waitFor({ timeout: 15_000 });
      await page.locator('[data-elide="ticker-input"]').fill("BA");
      await page.locator('[data-elide="focus-input"]').fill(runTag);

      const responsePromise = page.waitForResponse(
        (r) => r.url().includes("/api/audit") && r.request().method() === "POST",
        { timeout: 105_000 }
      );
      await page.locator('[data-elide="run-audit"]').click();
      const res = await responsePromise;
      if (res.status() !== 200) {
        throw new Error(`/api/audit returned HTTP ${res.status()}`);
      }
      const payload = await parseAuditResponse(res);

      if (payload.mode !== "live") throw new Error(`mode=${payload.mode}, expected live`);
      if (!String(payload.model || "").includes("subq-savant-1.4")) {
        throw new Error(`model=${payload.model}, expected subq-savant-1.4`);
      }
      if (!payload.responseId) throw new Error("missing Savant responseId");
      if (payload.runTag !== runTag) {
        throw new Error(`runTag mismatch: got ${payload.runTag}, expected ${runTag}`);
      }
      if (payload.trimmedPct !== 0) {
        throw new Error(`trimmedPct=${payload.trimmedPct}, expected 0`);
      }
      if ((payload.filingsLoaded ?? 0) < DEFAULT_FILINGS) {
        throw new Error(`filingsLoaded=${payload.filingsLoaded}, expected >= ${DEFAULT_FILINGS}`);
      }
      const inTokens = payload.usage?.input_tokens ?? 0;
      if (inTokens < MIN_INPUT_TOKENS) {
        throw new Error(`input_tokens=${inTokens}, expected >= ${MIN_INPUT_TOKENS}`);
      }
      if (!Array.isArray(payload.audit?.deleted_risks) || payload.audit.deleted_risks.length < 1) {
        throw new Error("audit.deleted_risks is empty");
      }

      ctx.save("J2-savant-live", payload);
      return `live Savant audit returned ${inTokens} tokens (0% trimmed), ${payload.audit.deleted_risks.length} deleted risks, responseId ${payload.responseId}`;
    }),

  J3: () =>
    phone(async (page) => {
      await page.goto(url, { waitUntil: "networkidle", timeout: 25_000 });
      await page.locator('[data-elide="app-ready"]').waitFor({ timeout: 15_000 });
      await page.locator('[data-elide="ticker-input"]').fill("BA");
      await page.locator('[data-elide="run-audit"]').click();

      await page.locator('[data-elide="audit-result"]').waitFor({ timeout: 105_000 });
      const cardCount = await page.locator('[data-elide="deleted-risk-card"]').count();
      if (cardCount < 1) throw new Error("no deleted-risk-card rendered");

      const receipt = page.locator('[data-elide="no-rationing-receipt"]');
      if (!(await receipt.isVisible())) throw new Error("no-rationing-receipt not visible");
      const receiptText = (await receipt.innerText()) || "";
      if (!/0%\s*trimmed/i.test(receiptText)) {
        throw new Error("no-rationing-receipt missing 0% trimmed proof");
      }

      const relocatedVisible = await page.locator('[data-elide="relocated-section"]').isVisible();
      if (!relocatedVisible) throw new Error("relocated-section not visible");

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 2
      );
      if (overflow) throw new Error("horizontal overflow on J3 at 390x844");
      return `rendered ${cardCount} deleted risk card(s), relocated section, and No-Rationing Receipt at 390x844`;
    }),

  "J3!": () =>
    phone(
      async (page) => {
        await page.goto(url, { waitUntil: "networkidle", timeout: 25_000 });
        await page.locator('[data-elide="app-ready"]').waitFor({ timeout: 15_000 });
        await page.locator('[data-elide="ticker-input"]').fill("BA");
        await page.locator('[data-elide="run-audit"]').click();

        await page.locator('[data-elide="audit-error"]').waitFor({ timeout: 15_000 });
        const resultCount = await page.locator('[data-elide="audit-result"]').count();
        if (resultCount > 0 && (await page.locator('[data-elide="audit-result"]').first().isVisible())) {
          throw new Error("audit-result rendered despite blocked /api/audit");
        }
        return "fail-closed error shown and zero result cards rendered when sponsor blocked";
      },
      { blockSponsor: true }
    ),

  J4: () =>
    phone(
      async (page) => {
        await page.goto(url, { waitUntil: "networkidle", timeout: 25_000 });
        await page.locator('[data-elide="app-ready"]').waitFor({ timeout: 15_000 });

        // preset ticker: the saved live run is shown, clearly labelled, never as live
        await page.locator('[data-elide="ticker-input"]').fill("BA");
        await page.locator('[data-elide="run-audit"]').click();
        const banner = page.locator('[data-elide="saved-run-banner"]');
        await banner.waitFor({ timeout: 20_000 });
        const bannerText = (await banner.innerText()) || "";
        if (!/saved from a live savant run/i.test(bannerText)) {
          throw new Error("saved-run banner does not say it is a saved live Savant run");
        }
        const runId = (bannerText.match(/chatcmpl-[\w-]+|resp_[\w-]+/) || [])[0];
        if (!runId) throw new Error("saved-run banner shows no Savant run ID");
        if (!/2026/.test(bannerText)) throw new Error("saved-run banner shows no run date");
        const cards = await page.locator('[data-elide="deleted-risk-card"]').count();
        if (cards < 1) throw new Error("saved run rendered no deleted-risk-card");
        const receiptText = (await page.locator('[data-elide="no-rationing-receipt"]').innerText()) || "";
        if (!/0%\s*trimmed/i.test(receiptText)) throw new Error("saved run receipt missing 0% trimmed");
        const reportHead = (await page.locator('[data-elide="audit-result"]').innerText()) || "";
        if (/^\s*live run\b/im.test(reportHead)) throw new Error("saved run is labelled as a live run");
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth + 2
        );
        if (overflow) throw new Error("horizontal overflow on J4 at 390x844");

        // non-preset ticker: honest error, no result
        await page.goto(url, { waitUntil: "networkidle", timeout: 25_000 });
        await page.locator('[data-elide="app-ready"]').waitFor({ timeout: 15_000 });
        await page.locator('[data-elide="ticker-input"]').fill("AAPL");
        await page.locator('[data-elide="run-audit"]').click();
        await page.locator('[data-elide="audit-error"]').waitFor({ timeout: 15_000 });
        const shown = await page.locator('[data-elide="audit-result"]').count();
        if (shown > 0 && (await page.locator('[data-elide="audit-result"]').first().isVisible())) {
          throw new Error("AAPL rendered a result while Savant was unavailable");
        }
        return `saved BA run ${runId} shown with label and ${cards} card(s); AAPL failed closed`;
      },
      { sponsorUnavailable: true }
    ),
};
