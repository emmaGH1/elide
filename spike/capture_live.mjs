#!/usr/bin/env node
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright-core";

const targetUrl = process.argv[2] || "https://elide-sec.vercel.app";
const outDir = join(process.cwd(), "evidence");
mkdirSync(outDir, { recursive: true });

async function capture() {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    // 1. Mobile 390x844
    const phoneCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    });
    const phonePage = await phoneCtx.newPage();
    await phonePage.goto(targetUrl, { waitUntil: "networkidle", timeout: 30_000 });
    await phonePage.locator('[data-elide="app-ready"]').waitFor({ timeout: 15_000 });
    await phonePage.waitForTimeout(600);
    await phonePage.screenshot({
      path: join(outDir, "live-phone.png"),
      fullPage: true,
    });
    const phoneOverflow = await phonePage.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    await phoneCtx.close();

    // 2. Desktop 1280x800
    const deskCtx = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      deviceScaleFactor: 2,
    });
    const deskPage = await deskCtx.newPage();
    await deskPage.goto(targetUrl, { waitUntil: "networkidle", timeout: 30_000 });
    await deskPage.locator('[data-elide="app-ready"]').waitFor({ timeout: 15_000 });
    await deskPage.waitForTimeout(600);
    await deskPage.screenshot({
      path: join(outDir, "live-desktop.png"),
      fullPage: true,
    });
    const deskOverflow = await deskPage.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 2
    );
    await deskCtx.close();

    console.log(
      JSON.stringify({
        ok: true,
        url: targetUrl,
        phoneOverflow,
        deskOverflow,
        files: ["evidence/live-phone.png", "evidence/live-desktop.png"],
      })
    );
  } finally {
    await browser.close();
  }
}

capture().catch((err) => {
  console.error(err);
  process.exit(1);
});
