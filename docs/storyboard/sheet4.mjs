import { createRequire } from "node:module";
import fs from "node:fs";
const { chromium } = createRequire("/data/home/.t3/projects/subq-hackathon/package.json")("playwright-core");
const D="/data/home/.t3/projects/subq-hackathon/docs/storyboard/";
const N = [
 ["F1","0:00","Hook. Skim forward over the 10-K ground, already moving on frame 1","The real FY2024 sentence lifts off the ground and the stroke strikes it on the first downbeat. Boeing / deleted / this. one word per beat, passing the lens","Through the stroke's loop as it swings at the lens, 24f"],
 ["F2","0:06","Crane up and spiral out through the loop","The gap the sentence left in the ground. Still pending.","The loop wipes off top left while the search pill drops in, 20f"],
 ["F3","0:12","Tilt up, slow push","Search the FY2025 10-K for Alaska Airlines Flight 1282: the 0 lands on the beat and squashes","The 0 sinks into the ground; the query clears and BA types into the same pill"],
 ["F4","0:20","Orbit 15° round the pill","BA, then Run the audit clicks on the downbeat","The pill whips over the lens as the camera dives"],
 ["F5","0:27","Dive: the struck line opens into a slit and the camera falls through","Five real filings below as strata, newest on top. The token count starts and rides along","Layers pass the lens; the count stays pinned"],
 ["F6","0:36","Descent through the strata","423,050 lands with overshoot. 0% trimmed, 1 call to SubQ Savant","Settle level with FY2024; the count slides off as the headline comes in"],
 ["F7","0:46","Slow truck right along the layers","Printed in FY2024, gone from FY2025, struck. Headline three words a beat","Whip along FY2025 to the back of the filing"],
 ["F8","0:58","Payoff. The whip slows to a creep, 0.5 s of silence","The twin sentence in Note 23, p. 114, lights amber. Cobalt floods out from it on the biggest hit","Tilt down out of the flood"],
 ["F9","1:12","Tilt down, following the paper","A moved warning slides aside, labelled. The receipt prints: $0.045 against an estimated $1.12 on Claude Haiku 5.5","Past the receipt's torn edge into the dark, 20f"],
 ["F10","1:24","The turn. Dolly through ink","Savant blocked: nothing shown, the stroke draws back. Not a guess","Drop and rise: the ink falls away as the camera climbs to the sky"],
 ["F11","1:38","Rise to a high top-down crane","15 struck lines from 5 companies on the ground: 15/15 found, 0/15 by search, $0.16 for all five","The strikes lift off the ground and fly up"],
 ["F12","2:06","Long pull back to the site's own hero shot","The strikes become the mark; Elide types; the link holds two bars. Still drifting on the last frame","End"],
];
// camera height per frame: above ground < 70 < below ground
const ys=[52,26,34,40,96,128,134,134,116,150,14,6];
const W=1808, xs=N.map((_,i)=>40+i*(W-80)/11);
let d=`M0 ${ys[0]} `; xs.forEach((x,i)=>{ if(i===0){d+=`L${x} ${ys[0]} `;return;} const px=xs[i-1], c=(x-px)/2; d+=`C${px+c} ${ys[i-1]} ${x-c} ${ys[i]} ${x} ${ys[i]} `;}); d+=`L${W} ${ys[11]}`;
const path = `<svg width="${W}" height="190" viewBox="0 0 ${W} 190">
 <rect x="0" y="70" width="${W}" height="100" fill="#1a2440"/><text x="70" y="64" fill="#8FA3F5" font-family="IBM Plex Mono" font-size="14">10-K ground</text><text x="8" y="164" fill="#8FA3F5" font-family="IBM Plex Mono" font-size="14">inside the filings</text>
 <path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="0" />
 ${xs.map((x,i)=>`<circle cx="${x}" cy="${ys[i]}" r="7" fill="#1E3CC8" stroke="#fff" stroke-width="2.5"/><text x="${x}" y="${ys[i]<70?ys[i]-14:ys[i]+26}" fill="#fff" font-family="Mona Sans" font-weight="600" font-size="16" text-anchor="middle">${N[i][0]}</text>`).join("")}
 <text x="${W-8}" y="186" fill="#C9D3F5" font-family="Mona Sans" font-size="15" text-anchor="end">one camera, never still, no cuts: every seam is a move</text></svg>`;
const sheet = `<!DOCTYPE html><html><head><link href="https://fonts.googleapis.com/css2?family=Mona+Sans:wght@400;500;600&family=IBM+Plex+Mono&display=block" rel="stylesheet"><style>
body{margin:0;background:#0A1020;font-family:"Mona Sans";color:#fff;padding:48px 56px;width:1920px;box-sizing:border-box}
h1{font-weight:600;font-size:34px;margin:0 0 6px} .s{color:#C9D3F5;font-size:18px;margin:0 0 22px}
.tl{display:flex;gap:4px;margin:0 0 14px;height:40px} .tl div{background:#1E3CC8;border-radius:8px;display:flex;align-items:center;padding:0 14px;font-size:16px;font-weight:500}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:30px 26px;margin-top:26px} img{width:100%;display:block;border-radius:6px}
.c{font-size:15px;line-height:1.42;color:#C9D3F5;margin-top:10px} .c b{color:#fff;font-weight:600;margin-right:6px} .c i{font-style:normal;color:#8FA3F5}
</style></head><body><h1>Elide launch film · storyboard v4 · one take, about 2:20</h1><p class="s">One world: the 10-K landscape from the site. The camera never stops and never cuts. Real filings, real app, real runs. Keyframes are shown mid-move, where the outgoing and incoming shots overlap.</p>
<div class="tl"><div style="flex:20">Problem 0:00</div><div style="flex:64">Use case 0:20</div><div style="flex:14;background:#2a3550">Turn 1:24</div><div style="flex:28">Benefits 1:38</div><div style="flex:14">Outro 2:06</div></div>
${path}
<div class="g">${N.map((n,i)=>`<div><img src="file://${D}stills/frame-${String(i+1).padStart(2,"0")}.png"><div class="c"><b>${n[0]} ${n[1]}</b>${n[2]}. ${n[3].replace(/\.$/,"")}.<br><i>Seam out: ${n[4]}.</i></div></div>`).join("")}</div></body></html>`;
fs.writeFileSync("/data/home/.tmp/shots/sheet4.html", sheet);
const b = await chromium.launch({ executablePath: "/usr/bin/chromium" });
const q = await b.newPage({ viewport:{width:1920,height:1200}, deviceScaleFactor:1 });
await q.goto("file:///data/home/.tmp/shots/sheet4.html", { waitUntil:"networkidle" }); await q.evaluate(()=>document.fonts.ready); await q.waitForTimeout(500);
await q.screenshot({ path: D+"storyboard-sheet.png", fullPage:true });
await b.close(); console.log("sheet done");
