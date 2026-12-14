// node shoot.mjs [ids...] → ../frames/<id>.png (1280×720) via headless system Chromium
import { chromium } from "/data/home/.t3/projects/subq-hackathon/node_modules/playwright-core/index.mjs";
import path from "node:path"; import fs from "node:fs";
const here = path.dirname(new URL(import.meta.url).pathname);
const out = path.join(here, "../frames"); fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: "/usr/bin/chromium", headless: true, args: ["--allow-file-access-from-files"] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
const url = (id) => "file://" + path.join(here, "frames.html") + "?f=" + id;
await p.goto(url("A1")); await p.evaluate(() => document.fonts.ready);
const ids = process.argv.slice(2).length ? process.argv.slice(2) : await p.evaluate(() => window.FRAMES);
for (const id of ids) { await p.goto(url(id)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(80); await p.screenshot({ path: path.join(out, id + ".png") }); }
await b.close(); console.log("shot", ids.length);
