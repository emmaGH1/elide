import { createRequire } from "node:module";
const { chromium } = createRequire("/data/home/.t3/projects/subq-hackathon/package.json")("playwright-core");
const D="/data/home/.t3/projects/subq-hackathon/docs/storyboard/";
const only = process.argv[2] ? process.argv[2].split(",").map(Number) : null;
const b = await chromium.launch({ executablePath: "/usr/bin/chromium" });
const p = await b.newPage({ viewport:{width:1920,height:1080}, deviceScaleFactor:1 });
await p.goto("file://"+D+"storyboard.html", { waitUntil:"networkidle" });
await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);
console.log("fonts", await p.evaluate(() => [document.fonts.check('600 40px "Mona Sans"'), document.fonts.check('300 40px Spectral'), document.fonts.check('400 20px "IBM Plex Mono"')]));
const n = await p.$$eval("section.f", s=>s.length);
for (let i=1;i<=n;i++) { if (only && !only.includes(i)) continue;
  await (await p.$("#f"+i)).screenshot({ path: `${D}stills/frame-${String(i).padStart(2,"0")}.png` }); }
await b.close(); console.log("done");
