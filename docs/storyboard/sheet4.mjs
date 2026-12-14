import { createRequire } from "node:module";
import fs from "node:fs";
const { chromium } = createRequire("/data/home/.t3/projects/subq-hackathon/package.json")("playwright-core");
const D="/data/home/.t3/projects/subq-hackathon/docs/storyboard/";
const N = [
 ["01","0:00","Hook. Skim low over the 10-K ground","The real FY2024 sentence struck on the first downbeat; one big word, deleted","Through the stroke's loop"],
 ["02","0:07","Spiral out of the loop; the stroke runs on as a thread","It drops onto the real Note 23 page, p. 114, sentence in amber","The page tips away as the search pill drops in"],
 ["03","0:13","Tilt up, slow push","Search the FY2025 risk factors for Flight 1282: 0 lands on the beat","The 0 sinks into the ground"],
 ["04","0:18","Drift","The stroke draws the mark; Elide types in. 'so we built Elide'","Mark slides left as the chip rolls in"],
 ["05","0:22","Lateral glide","Audit any company: the chip rolls Nvidia, Boeing, Tesla and lands on Boeing","The chip flies into the real input"],
 ["06","0:25","Push into the real site","BA in the real input; the cursor moves to Run the audit","Push into the button"],
 ["07","0:28","Hero press, full frame","Run the audit squashes on the downbeat, ripple","The ripple becomes the thread line"],
 ["08","0:31","Truck right along the thread","It branches to the five real filings with SEC accession numbers","Branches fold into one"],
 ["09","0:37","Follow the merge","Five lines become one call to SubQ Savant; the count ticks up","The merged line becomes the progress bar"],
 ["10","0:43","Settle on the real app","The real progress view, clock running. Labelled 57 s, shown 4x","The view lifts as the result arrives"],
 ["11","0:50","Rise","Real heading: Boeing quietly dropped 3 risk warnings","Push into the first card"],
 ["12","0:55","Slow truck","Real card, cropped big; the stroke strikes the removed quote","Pull back into depth"],
 ["13","1:02","Parallax through depth","The three real cards pass the lens","Card 3 slides into the Moved panel"],
 ["14","1:07","Drift","Real Moved, not deleted panel; a strike draws back","Tilt down to the follow-up"],
 ["15","1:13","Tilt down","The hook's question, typed into the real follow-up box","The answer pushes up"],
 ["16","1:20","Payoff. Creep, 0.5 s of silence","The real answer quotes Note 23 in amber; cobalt floods: 10.3 s from cache","Flood rolls up"],
 ["17","1:27","Tilt down the paper","The real receipt prints: $0.0440, Claude Haiku $1.0993","The proof card lifts off"],
 ["18","1:33","Orbit the object","The real proof card PNG turns in 3D, like a card in a hand","It spins out as the ground goes dark"],
 ["19","1:40","The turn. Dolly through ink","The app's own copy: The audit stopped. Nothing was shown.","Drop and rise to white"],
 ["20","1:48","Glide","Five companies, each 3 deleted; 15/15 confirmed, 0/15 by search, $0.16 for all five","The strikes lift and fly up"],
 ["21","2:08","Long pull back to the site's hero","The mark, Elide, the link; still drifting on the last frame","End"],
];
// camera height per frame: above ground < 70 < below ground
const ys=[52,30,36,34,30,38,46,80,100,110,112,116,124,126,130,134,128,140,150,60,26];
const W=1808, xs=N.map((_,i)=>40+i*(W-80)/(N.length-1));
let d=`M0 ${ys[0]} `; xs.forEach((x,i)=>{ if(i===0){d+=`L${x} ${ys[0]} `;return;} const px=xs[i-1], c=(x-px)/2; d+=`C${px+c} ${ys[i-1]} ${x-c} ${ys[i]} ${x} ${ys[i]} `;}); d+=`L${W} ${ys[N.length-1]}`;
const path = `<svg width="${W}" height="190" viewBox="0 0 ${W} 190">
 <rect x="0" y="70" width="${W}" height="100" fill="#1a2440"/><text x="70" y="64" fill="#8FA3F5" font-family="IBM Plex Mono" font-size="14">sky and 10-K ground</text><text x="8" y="164" fill="#8FA3F5" font-family="IBM Plex Mono" font-size="14">inside the app and the filings</text>
 <path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="0" />
 ${xs.map((x,i)=>`<circle cx="${x}" cy="${ys[i]}" r="7" fill="#1E3CC8" stroke="#fff" stroke-width="2.5"/><text x="${x}" y="${ys[i]<70?Math.max(16,ys[i]-14):ys[i]+26}" fill="#fff" font-family="Mona Sans" font-weight="600" font-size="16" text-anchor="middle">${N[i][0]}</text>`).join("")}
 <text x="${W-8}" y="186" fill="#C9D3F5" font-family="Mona Sans" font-size="15" text-anchor="end">one camera, never still, no cuts: every seam is a move</text></svg>`;
const sheet = `<!DOCTYPE html><html><head><link href="https://fonts.googleapis.com/css2?family=Mona+Sans:wght@400;500;600&family=IBM+Plex+Mono&display=block" rel="stylesheet"><style>
body{margin:0;background:#0A1020;font-family:"Mona Sans";color:#fff;padding:48px 56px;width:1920px;box-sizing:border-box}
h1{font-weight:600;font-size:34px;margin:0 0 6px} .s{color:#C9D3F5;font-size:18px;margin:0 0 22px}
.tl{display:flex;gap:4px;margin:0 0 14px;height:40px} .tl div{background:#1E3CC8;border-radius:8px;display:flex;align-items:center;padding:0 14px;font-size:16px;font-weight:500}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:30px 26px;margin-top:26px} img{width:100%;display:block;border-radius:6px}
.c{font-size:15px;line-height:1.42;color:#C9D3F5;margin-top:10px} .c b{color:#fff;font-weight:600;margin-right:6px} .c i{font-style:normal;color:#8FA3F5}
</style></head><body><h1>Elide launch film · storyboard v5 · one take, about 2:20, 21 beats</h1><p class="s">One world (the 10-K landscape from the site) holding the real app: every product beat is a capture from a live BA run on 14 Dec 2026. The camera never stops; the delete stroke is the thread through every scene. Keyframes are shown mid-move.</p>
<div class="tl"><div style="flex:22">Problem 0:00</div><div style="flex:78">Use case 0:22</div><div style="flex:8;background:#2a3550">Turn</div><div style="flex:20">Benefits 1:48</div><div style="flex:12">Outro 2:08</div></div>
${path}
<div class="g">${N.map((n,i)=>`<div><img src="file://${D}stills/frame-${String(i+1).padStart(2,"0")}.png"><div class="c"><b>${n[0]} · ${n[1]}</b>${n[2]}. ${n[3].replace(/\.$/,"")}.<br><i>Seam out: ${n[4]}.</i></div></div>`).join("")}</div></body></html>`;
fs.writeFileSync("/data/home/.tmp/shots/sheet4.html", sheet);
const b = await chromium.launch({ executablePath: "/usr/bin/chromium" });
const q = await b.newPage({ viewport:{width:1920,height:1200}, deviceScaleFactor:1 });
await q.goto("file:///data/home/.tmp/shots/sheet4.html", { waitUntil:"networkidle" }); await q.evaluate(()=>document.fonts.ready); await q.waitForTimeout(500);
await q.screenshot({ path: D+"storyboard-sheet.png", fullPage:true });
await b.close(); console.log("sheet done");
