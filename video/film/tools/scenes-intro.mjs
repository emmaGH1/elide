// r4 intro, 0–22.8 s: the problem is analog. Paper with grain, a saturated card, hard cuts on the bed's beat grid,
// a redaction bar, pen loops, brush strokes, cut-out objects, staccato words with a cursor. At "so we built Elide"
// (22.0) the torn-out paragraph's hole opens into the clean cobalt of the product world, and s04 takes the line.
// Truth: the FY2024 risk sentence and the FY2025 Note 23 sentence are verbatim; filing dates are the filings' own.
import { C } from "./lib.mjs";
import { penLoop, penLine, brush, dryBrush, PAPER_FIBRE, PAPER_BLOTCH, HASH_JS } from "./analog.mjs";
import { readFileSync } from "fs";

const TXT = JSON.parse(readFileSync(new URL("../../../docs/storyboard/text.js", import.meta.url), "utf8").replace(/^window\.TXT=/, "").replace(/;\s*$/, ""));
const RISK = TXT.risk.replace(/[<>&]/g, " ");

// the analog palette
export const A4 = { paper: "#E7E3DA", ink: "#16130F", dark: "#13110F", amber: "#EFB443", crimson: "#B91C1C", pen: "#C2261F", cobalt: C.cobalt };
// grounds by time (for caption styles and the flash budget). Cuts sit on the bed's 8th-note grid (106–108 BPM, beat 0.557 s).
export const GROUNDS = [
  [0, 1.883, "amber"], [1.883, 6.34, "paper"], [6.34, 10.24, "dark"], [10.24, 11.378, "crimson"],
  [11.378, 11.657, "dark"], [11.657, 12.214, "crimson"], [12.214, 12.49, "dark"], [12.49, 13.63, "crimson"],
  [13.63, 19.876, "paper"], [19.876, 20.434, "dark"], [20.434, 22.1, "paper"],
];

const SENT24 = "Multiple legal actions were initiated as a result of the January 5, 2024, Alaska Airlines Flight 1282 accident.";
const NOTE23 = "“Multiple investigations and legal actions, including securities lawsuits, were also initiated as a result of the January 2024 737-9 door plug accident.”";

// the latest report's page (s03) and the hairline where the paragraph is torn out: same geometry as r3, so s04's
// line (LINE0) starts exactly where this one ends
const P3 = { x: 660, y: 125, w: 600, h: 740, scar: 380 };
const HOLE = { l: P3.x + 30, r: P3.x + P3.w - 30, t: P3.y + P3.scar - 34, b: P3.y + P3.scar + 34 };
const LINE0 = { x1: P3.x + 30, x2: P3.x + P3.w - 30, y: P3.y + P3.scar - 1.5 };

const GROUND_CSS = `
$ .sh { position: absolute; inset: 0; overflow: hidden; }
$ .full { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
$ .paper { box-shadow: 0 0 0 60px ${A4.paper}; background-color: ${A4.paper}; background-image: url("${PAPER_FIBRE}"), url("${PAPER_BLOTCH}"); background-size: 480px 480px, 1920px 1080px; }
$ .amber { box-shadow: 0 0 0 60px ${A4.amber}; background-color: ${A4.amber}; background-image: url("${PAPER_FIBRE}"), url("${PAPER_BLOTCH}"); background-size: 480px 480px, 1920px 1080px; }
$ .crimson { box-shadow: 0 0 0 60px ${A4.crimson}; background-color: ${A4.crimson}; background-image: url("${PAPER_FIBRE}"), radial-gradient(ellipse 1300px 800px at 50% 45%, rgba(255,90,60,.18), rgba(0,0,0,0) 70%); background-size: 480px 480px, 100% 100%; }
$ .dark { box-shadow: 0 0 0 60px ${A4.dark}; background-color: ${A4.dark}; background-image: radial-gradient(ellipse 1400px 900px at 50% 50%, #1D1A17, ${A4.dark} 70%); }
$ .tag { font-family: "IBM Plex Mono", monospace; font-size: 20px; letter-spacing: .14em; color: rgba(22,19,15,.62); white-space: nowrap; }
$ .tag.w { color: rgba(255,248,236,.86); }
$ .cur { display: inline-block; width: .085em; height: .78em; margin-left: .12em; background: currentColor; vertical-align: -0.04em; }
$ .hand { font-family: "Caveat", cursive; font-weight: 700; color: ${A4.pen}; white-space: nowrap; }
$ .pen { fill: none; stroke: ${A4.pen}; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
$ .ink { fill: none; stroke: ${A4.ink}; stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
$ .brk { position: absolute; width: 34px; height: 34px; border-color: ${A4.ink}; border-style: solid; border-width: 0; }
$ .obj { position: absolute; }
$ .obj svg { width: 100%; height: 100%; display: block; }`;

// a rough filter for pen and ink (static turbulence, fixed seed)
const ROUGH = (id) => `<filter id="${id}" x="-5%" y="-20%" width="110%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter>`;

// cut-out objects with ink outlines (drawn for this film)
const O = 'stroke="#16130F" stroke-width="5" stroke-linejoin="round"';
const OBJ = {
  gavel: `<svg viewBox="0 0 160 160"><g transform="rotate(-38 80 80)"><rect x="66" y="78" width="16" height="76" rx="7" fill="#C98A47" ${O}/><rect x="20" y="40" width="108" height="46" rx="11" fill="#8A4B22" ${O}/><rect x="34" y="40" width="12" height="46" fill="#E3A64E" ${O}/><rect x="102" y="40" width="12" height="46" fill="#E3A64E" ${O}/></g></svg>`,
  doc: `<svg viewBox="0 0 160 160"><path d="M38 14 H100 L128 42 V146 H38 Z" fill="#F8F4EA" ${O}/><path d="M100 14 V42 H128" fill="#DCD3C0" ${O}/><path d="M54 66 H112 M54 84 H112 M54 102 H112 M54 120 H90" stroke="#16130F" stroke-width="5" stroke-linecap="round" opacity=".45"/><circle cx="108" cy="122" r="13" fill="#B91C1C" ${O}/></svg>`,
  coin: `<svg viewBox="0 0 160 160"><circle cx="80" cy="84" r="58" fill="#A86E14" ${O}/><circle cx="80" cy="76" r="58" fill="#F2B84B" ${O}/><circle cx="80" cy="76" r="42" fill="none" stroke="#B8801E" stroke-width="5"/><text x="80" y="99" text-anchor="middle" font-family="Mona Sans" font-weight="800" font-size="64" fill="#8A5A12">$</text></svg>`,
  stamp: `<svg viewBox="0 0 160 160"><circle cx="80" cy="30" r="20" fill="#B91C1C" ${O}/><rect x="69" y="46" width="22" height="40" fill="#8E1515" ${O}/><rect x="30" y="84" width="100" height="30" rx="7" fill="#B91C1C" ${O}/><rect x="26" y="114" width="108" height="14" rx="3" fill="#16130F"/></svg>`,
};

// a generic narrow-body airliner in profile (no livery, no damage); the door-plug position is the lit panel aft of the wing
const PLANE = `<svg viewBox="0 0 1000 260" width="1150" height="299">
  <defs>
    <linearGradient id="s02-lit" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="#3A1A0C"/><stop offset=".42" stop-color="#D9541A"/><stop offset=".75" stop-color="#FF9A3A"/><stop offset="1" stop-color="#FFD58A"/></linearGradient>
    <linearGradient id="s02-lit2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A2410"/><stop offset="1" stop-color="#E8722A"/></linearGradient>
    <filter id="s02-glowf" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="14"/></filter>
  </defs>
  <g id="s02-body">
    <path d="M850 140 L952 132 L968 146 L868 151 Z" fill="url(#s02-lit2)" stroke="#F1E6D4" stroke-width="3"/>
    <path d="M40 168 C40 146 78 128 140 124 L790 118 L880 30 L930 26 L950 120 C970 126 982 136 984 146 L966 160 C900 172 820 182 760 186 L150 192 C88 192 40 186 40 168 Z" fill="url(#s02-lit)" stroke="#F1E6D4" stroke-width="3"/>
    <path d="M360 176 L560 172 L650 214 L612 219 L420 190 Z" fill="url(#s02-lit2)" stroke="#F1E6D4" stroke-width="3"/>
    <rect x="378" y="188" width="128" height="42" rx="20" fill="url(#s02-lit2)" stroke="#F1E6D4" stroke-width="3"/>
    <path d="M68 147 L98 138 L108 146 L76 153 Z" fill="#1A0E08"/>
    ${Array.from({ length: 27 }, (_, i) => 168 + i * 22).filter((x) => x < 590 || x > 640).map((x) => `<rect x="${x}" y="137" width="9" height="13" rx="4" fill="#2A1208" opacity=".55"/>`).join("")}
  </g>
  <rect id="s02-plugglow" x="586" y="116" width="46" height="64" rx="14" fill="#FFE7A0" filter="url(#s02-glowf)"/>
  <rect id="s02-plug" x="601" y="130" width="17" height="34" rx="5" fill="#FFF4CF" stroke="#16130F" stroke-width="2"/>
</svg>`;

// the cobalt light flare: a four-point star with concave sides, sweeping in from the left edge
const FLARE = `<svg viewBox="0 0 1000 1000" width="1500" height="1500">
  <defs>
    <radialGradient id="s02-fg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#E6F0FF"/><stop offset=".18" stop-color="#6FA0FF"/><stop offset=".5" stop-color="#2D5BF0"/><stop offset="1" stop-color="${C.cobalt}"/></radialGradient>
    <filter id="s02-fb" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter>
  </defs>
  <path d="M500 40 Q500 500 1000 500 Q500 500 500 960 Q500 500 0 500 Q500 500 500 40 Z" fill="#3FC6FF" opacity=".75" filter="url(#s02-fb)" transform="translate(500 500) scale(1.04) translate(-500 -500)"/>
  <path d="M500 40 Q500 500 1000 500 Q500 500 500 960 Q500 500 0 500 Q500 500 500 40 Z" fill="url(#s02-fg)"/>
</svg>`;

// shared script pieces: hard cuts and a stepped gate weave (±1.3 px, 15 steps a second)
const CUTS_JS = `
${HASH_JS}
const cut = (sel, t0, t1) => { tl.set(sel, { opacity: 0 }, 0); tl.set(sel, { opacity: 1 }, at(t0)); if (t1 != null) tl.set(sel, { opacity: 0 }, at(t1)); };
const weave = (sel, t0, t1, seed) => { let k = 0; for (let t = t0; t < t1 - 1e-6; t += 2 / 30, k++) tl.set(sel, { x: +(hh(k, seed) * 1.3).toFixed(2), y: +(hh(k, seed + 5) * 1.0).toFixed(2) }, at(t)); tl.set(sel, { x: 0, y: 0 }, at(t1)); };
const slam = (sel, t, from = 1.32) => { tl.fromTo(sel, { scale: from, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.13, ease: "power4.out" }, at(t)); };
const shake = (sel, t, amp = 9) => { tl.fromTo(sel, { x: 0 }, { keyframes: [ { x: amp, duration: 0.03 }, { x: -amp * 0.6, duration: 0.04 }, { x: amp * 0.3, duration: 0.04 }, { x: 0, duration: 0.05 } ] }, at(t)); };
const bob = (sel, t0, t1, dx, dy, rot) => tl.fromTo(sel, { x: 0, y: 0, rotation: 0 }, { x: dx, y: dy, rotation: rot, duration: +(t1 - t0).toFixed(3), ease: "sine.inOut" }, at(t0));
const popIn = (sel, t, rot = 0) => tl.fromTo(sel, { scale: 0.2, opacity: 0, rotation: rot - 14 }, { scale: 1, opacity: 1, rotation: rot, duration: 0.42, ease: "back.out(2.2)" }, at(t));
const blinkCur = (sel, t0, t1) => { for (let t = t0, on = true; t < t1 - 1e-6; t += 0.28, on = !on) tl.set(sel, { opacity: on ? 1 : 0 }, at(t)); };`;

export const INTRO = [
  // 01 · amber card ("In January") → paper, the redaction bar ("Boeing dropped") → paper, a tiny typed line ringed in red pen
  {
    id: "s01",
    async: true,
    css: `${GROUND_CSS}
$ .perf { position: absolute; left: -20px; right: -20px; height: 0; border-top: 4px dashed rgba(22,19,15,.6); }
$ #s01-in { left: 172px; top: 300px; font-weight: 600; font-size: 46px; color: ${A4.ink}; }
$ #s01-jan { left: 0; right: 0; top: 352px; text-align: center; font-weight: 800; font-size: 412px; line-height: 1; letter-spacing: -0.06em; color: ${A4.ink}; white-space: nowrap; transform-origin: 50% 55%; }
$ #s01-big { left: 118px; top: 372px; font-weight: 800; font-size: 236px; line-height: 1; letter-spacing: -0.05em; color: ${A4.ink}; white-space: nowrap; }
$ #s01-red { position: relative; display: inline-block; }
$ #s01-bar { position: absolute; left: -22px; top: 22px; width: 2400px; height: 238px; background: #110F0D; }
$ #s01-rtag { left: -16px; top: -54px; font-size: 19px; letter-spacing: .14em; color: ${A4.pen}; }
$ #s01-item { left: 758px; top: 500px; font-weight: 600; font-size: 40px; color: ${A4.ink}; white-space: nowrap; }
$ #s01-co { left: 0; right: 0; top: 418px; text-align: center; font-size: 16px; }`,
    html: `
<div class="sh amber" id="s01-a">
  <i class="perf" style="top:150px;"></i><i class="perf" style="top:872px;"></i>
  <p class="abs tag" style="right:150px; top:94px;">FY2025 · FILED 30 JAN 2026</p>
  <p class="abs tag" id="s01-pre" style="left:592px; top:528px; font-size:22px; color:rgba(22,19,15,.8);"><span id="s01-pret"></span><i class="cur" id="s01-precur"></i></p>
  <p class="abs" id="s01-in">In</p>
  <p class="abs" id="s01-jan">January</p>
</div>
<div class="sh paper" id="s01-b">
  <p class="abs tag" style="left:150px; top:94px;">FY2024 10-K · ITEM 1A · RISK FACTORS</p>
  <div class="abs" id="s01-big"><span>Multiple </span><span id="s01-red">legal actions were initiated<i id="s01-bar"></i>
    <span class="abs tag" id="s01-rtag">GONE FROM FY2025</span>
    <svg class="abs" style="left:0; top:0; overflow:visible;" width="10" height="10"><defs>${ROUGH("s01-r1")}</defs>
      <path class="ink s01-sc" filter="url(#s01-r1)" style="stroke-width:4.5" d="${penLine([[-4, 250], [-52, 268], [-48, 306], [40, 326], [330, 306], [640, 296], [930, 304]], 3, 6)}"/>
      <path class="ink s01-sc" filter="url(#s01-r1)" style="stroke-width:3" d="${penLine([[700, 340], [880, 328], [1060, 334]], 9, 5)}"/>
    </svg></span></div>
</div>
<div class="sh paper" id="s01-c"><div class="full" id="s01-cc">
  <p class="abs tag" id="s01-co"><span id="s01-cot"></span></p>
  <p class="abs" id="s01-item"><span id="s01-it"></span><i class="cur" id="s01-cur"></i></p>
  <div class="full" id="s01-brk">
    <i class="brk" style="left:722px; top:476px; border-top-width:4px; border-left-width:4px;"></i>
    <i class="brk" style="left:1164px; top:476px; border-top-width:4px; border-right-width:4px;"></i>
    <i class="brk" style="left:722px; top:572px; border-bottom-width:4px; border-left-width:4px;"></i>
    <i class="brk" style="left:1164px; top:572px; border-bottom-width:4px; border-right-width:4px;"></i>
  </div>
  <svg class="full" viewBox="0 0 1920 1080"><defs>${ROUGH("s01-r2")}</defs>
    <path class="pen" id="s01-loop" filter="url(#s01-r2)" d="${penLoop({ cx: 1052, cy: 526, rx: 142, ry: 54, turns: 1.32, seed: 21, start: -2.2 })}"/>
    <path class="pen" id="s01-arrow" filter="url(#s01-r2)" style="stroke-width:4" d="${penLine([[1290, 688], [1226, 660], [1160, 606]], 5, 3)} M1160 606 L1182 610 M1160 606 L1164 628"/>
  </svg>
  <div class="abs" id="s01-hw" style="left:1300px; top:660px; width:330px; height:90px; overflow:hidden;"><p class="abs hand" style="left:4px; top:0; font-size:60px; transform:rotate(-4deg);">annual report</p></div>
</div></div>`,
    js: `${CUTS_JS}
// shot A · amber card (0 – 1.883): "In" types small, "January" slams in full width
cut("#s01-a", 0, 1.883);
tl.fromTo(".perf", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.7, ease: "power2.out", stagger: 0.12 }, 0.05);
// frame 0: a tiny typed line in the middle of the card (the scale "January" then slams over)
typeText($("#s01-pret"), "THE BOEING COMPANY · ANNUAL REPORT ON FORM 10-K", 0.04, 0.62);
blinkCur("#s01-precur", 0.7, 1.14);
tl.set("#s01-pre", { opacity: 0 }, at(1.14));
tl.set("#s01-in", { opacity: 0 }, 0); tl.set("#s01-in", { opacity: 1 }, at(0.9));
slam("#s01-jan", 1.14, 1.4);
shake("#s01-a", 1.16, 10);
tl.fromTo("#s01-jan", { x: 0 }, { x: -18, duration: 0.6, ease: "none", immediateRender: false }, at(1.28));
// shot B · paper (1.883 – 2.997): the risk sentence's first words, huge; the redaction bar slams in on "dropped"
cut("#s01-b", 1.883, 2.997);
tl.fromTo("#s01-big", { x: 0 }, { x: -46, duration: 1.12, ease: "none" }, at(1.883));
tl.fromTo("#s01-bar", { x: 2300 }, { x: 0, duration: 0.11, ease: "expo.out" }, at(2.44));
tl.set("#s01-bar", { x: 2300 }, 0);
shake("#s01-b", 2.5, 7);
draw(".s01-sc", 2.53, 0.38, "power2.out", 0.16);
tl.fromTo("#s01-rtag", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.18, ease: "power2.out" }, at(2.7));
// shot C · paper (2.997 – 6.34): a tiny typed line in a big empty frame; brackets on "risk", a red pen loop on "factors"
cut("#s01-c", 2.997, 6.34);
tl.fromTo("#s01-cc", { scale: 1 }, { scale: 1.045, transformOrigin: "960px 540px", duration: at(6.34) - at(2.997), ease: "sine.inOut" }, at(2.997));
typeText($("#s01-it"), "Item 1A. Risk Factors", 3.02, 0.48);
blinkCur("#s01-cur", 3.55, 6.34);
tl.fromTo("#s01-brk .brk", { scale: 1.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.16, ease: "power3.out", stagger: 0.025 }, at(3.68));
draw("#s01-loop", 4.0, 0.42, "power1.inOut");
typeText($("#s01-cot"), "THE BOEING COMPANY · ANNUAL REPORT ON FORM 10-K · FY2024", 4.72, 0.5);
draw("#s01-arrow", 5.0, 0.25, "power2.out");
tl.fromTo("#s01-hw", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.5, ease: "power1.inOut" }, at(5.12));
weave("#s01-mv", 0, 6.34, 3);`,
  },

  // 02 · dark: the airliner cut-out lit warm, objects drifting, the cobalt flare on the bed's drop (9.68) → crimson card:
  // the sentence typed tiny → staccato words, dark/crimson on the 8th-note grid
  {
    id: "s02",
    async: true,
    css: `${GROUND_CSS}
$ #s02-glow { background: radial-gradient(ellipse 1000px 560px at 1230px 520px, rgba(255,120,40,.55), rgba(255,86,20,.16) 48%, rgba(0,0,0,0) 72%); }
$ #s02-plane { left: 650px; top: 330px; width: 1150px; height: 299px; }
$ #s02-w1 { left: 150px; top: 296px; font-weight: 700; font-size: 74px; letter-spacing: -0.02em; color: #FFF8EC; white-space: nowrap; }
$ #s02-lbl { left: 960px; top: 676px; font-size: 22px; }
$ #s02-flare { left: -810px; top: -210px; width: 1500px; height: 1500px; }
$ #s02-wash { background: radial-gradient(ellipse 900px 700px at 0px 540px, rgba(60,120,255,.28), rgba(0,0,0,0) 70%); }
$ #s02-sent { left: 470px; top: 482px; width: 980px; font-weight: 500; font-size: 34px; line-height: 1.42; color: #FFF8EC; }
$ .stw { left: 760px; top: 432px; font-weight: 800; font-size: 136px; line-height: 1; letter-spacing: -0.045em; color: #FFF8EC; white-space: nowrap; }
$ .sto { left: 470px; top: 410px; width: 210px; height: 210px; }`,
    html: `
<div class="sh dark" id="s02-a"><div class="full" id="s02-ac">
  <div class="full" id="s02-glow"></div>
  <div class="abs" id="s02-plane">${PLANE}</div>
  <div class="obj" id="s02-o1" style="left:470px; top:150px; width:150px; height:150px;">${OBJ.doc}</div>
  <div class="obj" id="s02-o2" style="left:1560px; top:120px; width:180px; height:180px;">${OBJ.gavel}</div>
  <div class="obj" id="s02-o3" style="left:1470px; top:700px; width:120px; height:120px;">${OBJ.coin}</div>
  <div class="obj" id="s02-o4" style="left:300px; top:640px; width:140px; height:140px;">${OBJ.stamp}</div>
  <p class="abs" id="s02-w1"><span id="s02-w1t"></span><i class="cur" id="s02-c1"></i></p>
  <p class="abs tag w" id="s02-lbl"><span id="s02-lblt"></span></p>
  <div class="full" id="s02-wash"></div>
  <div class="abs" id="s02-flare">${FLARE}</div>
</div></div>
<div class="sh crimson" id="s02-b">
  <p class="abs tag w" style="left:470px; top:430px;">FY2024 10-K · ITEM 1A · RISK FACTORS</p>
  <p class="abs" id="s02-sent"><span id="s02-st"></span><i class="cur" id="s02-c2"></i></p>
</div>
<div class="sh dark" id="s02-k1"><div class="obj sto" id="s02-k1o">${OBJ.doc}</div><p class="abs stw">Those.<i class="cur s02-kc"></i></p></div>
<div class="sh crimson" id="s02-k2"><div class="obj sto" id="s02-k2o">${OBJ.gavel}</div><p class="abs stw">lawsuits.<i class="cur s02-kc"></i></p></div>
<div class="sh dark" id="s02-k3"><div class="obj sto" id="s02-k3o">${OBJ.stamp}</div><p class="abs stw">didn’t<i class="cur s02-kc"></i></p></div>
<div class="sh crimson" id="s02-k4"><div class="obj sto" id="s02-k4o">${OBJ.coin}</div><p class="abs stw">go away.<i class="cur s02-kc" id="s02-k4c"></i></p>
  <svg class="full" viewBox="0 0 1920 1080"><defs>${ROUGH("s02-r1")}</defs><path class="ink" id="s02-strike" filter="url(#s02-r1)" style="stroke-width:12; stroke:#110F0D" d="${penLine([[736, 520], [960, 506], [1200, 514], [1390, 498]], 12, 8)}"/></svg>
</div>`,
    js: `${CUTS_JS}
// shot D · dark (6.34 – 10.24)
cut("#s02-a", 6.34, 10.24);
tl.fromTo("#s02-glow", { opacity: 0.15 }, { opacity: 1, duration: 0.9, ease: "power2.out" }, at(6.36));
tl.fromTo("#s02-plane", { x: 60, y: 6 }, { x: -40, y: -6, duration: at(10.24) - at(6.34), ease: "none" }, at(6.34));
tl.fromTo("#s02-body", { opacity: 0.25 }, { opacity: 1, duration: 0.9, ease: "power2.out" }, at(6.36));
tl.set(["#s02-plug", "#s02-plugglow"], { opacity: 0 }, 0);
tl.set("#s02-plug", { opacity: 1 }, at(9.06));
tl.fromTo("#s02-plugglow", { opacity: 0 }, { keyframes: [ { opacity: 1, duration: 0.12 }, { opacity: 0.55, duration: 0.5 }, { opacity: 0.95, duration: 0.5 }, { opacity: 0.6, duration: 0.5 } ] }, at(9.06));
typeText($("#s02-w1t"), "lawsuits.", 6.8, 0.22);
blinkCur("#s02-c1", 7.05, 10.24);
typeText($("#s02-lblt"), "ALASKA AIRLINES FLIGHT 1282 · JAN 5, 2024", 8.08, 0.6);
// objects drift at different depths (parallax: near ones travel further)
[["#s02-o1", 6.95, -6, 40, -26, -12], ["#s02-o2", 7.6, 12, -50, 18, 10], ["#s02-o3", 8.55, 0, -60, -14, 16], ["#s02-o4", 7.25, -10, 70, 20, -8]].forEach(([s, t, r0, dx, dy, rr]) => { popIn(s, t, r0); tl.fromTo(s + " svg", { x: 0, y: 0, rotation: 0 }, { x: dx, y: dy, rotation: rr, duration: at(10.24) - at(t), ease: "none" }, at(t)); });
// the bed drops at 9.683: the cobalt flare sweeps in from the left edge
tl.set(["#s02-flare", "#s02-wash"], { opacity: 0 }, 0);
tl.set("#s02-flare", { opacity: 1 }, at(9.6));
tl.fromTo("#s02-flare", { x: -700, scaleX: 0.5, scaleY: 0.8 }, { x: 0, scaleX: 1, scaleY: 1, duration: 0.32, ease: "expo.out" }, at(9.6));
tl.to("#s02-flare", { x: 40, rotation: 4, duration: 0.3, ease: "none" }, at(9.92));
tl.fromTo("#s02-wash", { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "power2.out" }, at(9.62));
tl.fromTo("#s02-ac", { scale: 1 }, { scale: 1.03, transformOrigin: "1100px 500px", duration: at(10.24) - at(6.34), ease: "none" }, at(6.34));
// shot E · crimson (10.24 – 11.378): the real FY2024 sentence, typed tiny in a big field
cut("#s02-b", 10.24, 11.378);
typeText($("#s02-st"), ${JSON.stringify(SENT24)}, 10.26, 0.72);
blinkCur("#s02-c2", 11.0, 11.378);
// shots F–I · staccato: one word a cut, each with its object and a blinking bar
const K = [["#s02-k1", 11.378, 11.657], ["#s02-k2", 11.657, 12.214], ["#s02-k3", 12.214, 12.49], ["#s02-k4", 12.49, 13.63]];
K.forEach(([s, t0, t1], i) => { cut(s, t0, t1); tl.fromTo(s + " .stw", { x: -14 }, { x: 8, duration: t1 - t0, ease: "none" }, at(t0)); tl.fromTo(s + "o", { rotation: -8 + i * 5, y: 10 }, { rotation: 4 - i * 3, y: -12, duration: t1 - t0, ease: "none" }, at(t0)); });
blinkCur("#s02-k4c", 12.9, 13.63);
draw("#s02-strike", 12.76, 0.2, "power2.out");
weave("#s02-mv", 6.34, 13.63, 11);`,
  },

  // 03 · paper: N O T E 2 3 drift and assemble on "Note"; a red loop on "same"; a brush stroke carries the cut →
  // the latest report, bracketed and read → "never." → the paragraph is torn out; its hole opens into cobalt (22.0)
  {
    id: "s03",
    async: true,
    css: `${GROUND_CSS}
$ #s03-note { left: 0; right: 0; top: 372px; text-align: center; font-weight: 800; font-size: 250px; line-height: 1; letter-spacing: -0.05em; color: ${A4.ink}; white-space: nowrap; }
$ #s03-note .lt { display: inline-block; }
$ #s03-lab { left: 0; right: 0; top: 284px; text-align: center; }
$ #s03-q { left: 470px; top: 690px; width: 980px; font-weight: 500; font-size: 26px; line-height: 1.45; color: rgba(22,19,15,.86); text-align: center; }
$ #s03-pg { position: absolute; left: ${P3.x}px; top: ${P3.y}px; width: ${P3.w}px; height: ${P3.h}px; background: #FBF9F3; box-shadow: 0 2px 0 rgba(22,19,15,.08), 0 40px 70px -46px rgba(22,19,15,.6); }
$ .p3-head { position: absolute; left: 44px; right: 44px; top: 34px; display: flex; justify-content: space-between; font-family: "IBM Plex Mono", monospace; font-size: 12px; letter-spacing: .07em; color: #6A6358; padding-bottom: 9px; border-bottom: 1px solid #DDD7CB; }
$ .p3-h { position: absolute; left: 44px; top: 74px; margin: 0; font-family: "Spectral", serif; font-weight: 400; font-size: 24px; color: ${A4.ink}; }
$ .p3-t { position: absolute; left: 44px; width: ${P3.w - 88}px; margin: 0; overflow: hidden; font-family: "Spectral", serif; font-weight: 300; font-size: 15.5px; line-height: 23px; color: rgba(22,19,15,.55); text-align: justify; hyphens: auto; }
$ #s03-strip { position: absolute; left: 30px; top: ${P3.scar - 34}px; width: ${P3.w - 60}px; height: 68px; background: #FBF9F3; overflow: hidden; transform-origin: 30% 50%; }
$ #s03-strip .p3-t { left: 14px; top: 10px; width: ${P3.w - 88}px; height: 46px; }
$ #s03-dash { position: absolute; left: 30px; top: ${P3.scar - 34}px; width: ${P3.w - 60}px; height: 68px; border: 3px dashed ${A4.pen}; box-sizing: border-box; }
$ #s03-scan { position: absolute; left: 34px; top: 0; width: ${P3.w - 68}px; height: 30px; background: rgba(239,180,67,.5); mix-blend-mode: multiply; }
$ #s03-clear { background: ${C.cobalt}; }
$ #s03-never { left: 0; right: 0; top: 440px; text-align: center; font-weight: 800; font-size: 150px; line-height: 1; letter-spacing: -0.045em; color: #FFF8EC; }`,
    html: `
<div class="sh paper" id="s03-a"><div class="full" id="s03-ac">
  <p class="abs tag" id="s03-lab"><span id="s03-labt"></span></p>
  <p class="abs" id="s03-note">${["N", "o", "t", "e", " ", "2", "3"].map((c, i) => c === " " ? `<span class="lt" style="width:.26em;"></span>` : `<span class="lt" id="s03-l${i}">${c}</span>`).join("")}</p>
  <p class="abs" id="s03-q"><span id="s03-qt"></span></p>
  <svg class="full" viewBox="0 0 1920 1080"><defs>${ROUGH("s03-r1")}</defs>
    <path class="pen" id="s03-loop" filter="url(#s03-r1)" d="${penLoop({ cx: 962, cy: 490, rx: 560, ry: 140, turns: 2.15, seed: 8, start: -2.9, wob: 0.08, grow: 0.08, n: 22 })}"/>
    <path class="pen" id="s03-ul" filter="url(#s03-r1)" style="stroke-width:4" d="${penLine([[962, 314], [1040, 311], [1120, 315]], 4, 3)}"/>
  </svg>
  <svg class="full" viewBox="0 0 1920 1080"><defs><mask id="s03-bm" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080"><path id="s03-bmp" d="${penLine([[-160, 620], [500, 560], [1200, 590], [2100, 520]], 2, 0)}" fill="none" stroke="#fff" stroke-width="460" stroke-linecap="round"/></mask></defs>
    <g id="s03-brush" mask="url(#s03-bm)" fill="#110F0D">${dryBrush([[-160, 620], [500, 566], [1200, 590], [2060, 524]], 330, 6, 11).map((d) => `<path d="${d}"/>`).join("")}</g>
  </svg>
</div></div>
<div class="sh paper" id="s03-b">
  <p class="abs tag" style="left:0; right:0; top:84px; text-align:center;">THE LATEST REPORT · FY2025 10-K · FILED 30 JAN 2026</p>
  <div id="s03-pg" data-layout-allow-overlap>
    <div class="p3-head"><span>THE BOEING COMPANY · FY2025 10-K</span><span>ITEM 1A</span></div>
    <p class="p3-h">Item 1A. Risk Factors</p>
    <p class="p3-t" style="top:124px; height:${P3.scar - 34 - 124}px;">${RISK.slice(1300, 2120)}</p>
    <p class="p3-t" style="top:${P3.scar + 44}px; height:${P3.h - P3.scar - 100}px;">${RISK.slice(2300, 3600)}</p>
    <div class="p3-foot" style="position:absolute; left:44px; right:44px; bottom:26px; font-family:'IBM Plex Mono',monospace; font-size:11px; letter-spacing:.06em; color:#6A6358; padding-top:8px; border-top:1px solid #DDD7CB;">Item 1A · the latest report</div>
    <div id="s03-scan"></div>
    <div id="s03-hole" style="position:absolute; left:30px; top:${P3.scar - 34}px; width:${P3.w - 60}px; height:68px; background:${C.cobalt};"></div>
    <div id="s03-strip"><p class="p3-t">${RISK.slice(2120, 2300)}</p></div>
    <div id="s03-dash"></div>
  </div>
  <div class="full" id="s03-brk">
    <i class="brk" style="left:${P3.x - 26}px; top:${P3.y - 26}px; border-top-width:5px; border-left-width:5px;"></i>
    <i class="brk" style="left:${P3.x + P3.w - 8}px; top:${P3.y - 26}px; border-top-width:5px; border-right-width:5px;"></i>
    <i class="brk" style="left:${P3.x - 26}px; top:${P3.y + P3.h - 8}px; border-bottom-width:5px; border-left-width:5px;"></i>
    <i class="brk" style="left:${P3.x + P3.w - 8}px; top:${P3.y + P3.h - 8}px; border-bottom-width:5px; border-right-width:5px;"></i>
  </div>
  <svg class="full" viewBox="0 0 1920 1080"><defs>${ROUGH("s03-r2")}</defs>
    <path class="pen" id="s03-arr" filter="url(#s03-r2)" style="stroke-width:4" d="${penLine([[1420, 300], [1350, 236], [1282, 214]], 7, 3)} M1282 214 L1302 206 M1282 214 L1296 230"/>
  </svg>
  <div class="abs" id="s03-hw" style="left:1400px; top:282px; width:240px; height:96px; overflow:hidden;"><p class="abs hand" style="left:6px; top:0; font-size:70px; transform:rotate(-6deg);">latest</p></div>
  <div id="s03-clear" class="full"></div>
  <svg class="full" viewBox="0 0 1920 1080"><line id="s03-line" x1="${LINE0.x1}" x2="${LINE0.x2}" y1="${LINE0.y}" y2="${LINE0.y}" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>
</div>
<div class="sh dark" id="s03-c"><p class="abs" id="s03-never">never.<i class="cur" id="s03-nc"></i></p></div>`,
    js: `${CUTS_JS}
// shot J · paper (13.63 – 17.6): scattered letters drift, then assemble into "Note 23"
cut("#s03-a", 13.63, 17.6);
tl.fromTo("#s03-ac", { scale: 1.02 }, { scale: 1, transformOrigin: "960px 500px", duration: at(17.6) - at(13.63), ease: "sine.out" }, at(13.63));
const SC = { 0: [-340, -250, -24], 1: [740, 200, 30], 2: [-180, 290, -40], 3: [610, -240, 18], 5: [-290, -300, 50], 6: [-80, 330, -28] };
const ASM = { 0: 14.9, 1: 14.96, 2: 15.0, 3: 15.04, 5: 15.12, 6: 15.18 };
Object.entries(SC).forEach(([i, [dx, dy, r]]) => {
  const el = "#s03-l" + i;
  tl.fromTo(el, { x: dx, y: dy, rotation: r, scale: 0.26 }, { x: dx * 0.86 + (i % 2 ? 30 : -30), y: dy * 0.86 + 24, rotation: r * 1.5, scale: 0.26, duration: at(ASM[i]) - at(13.63), ease: "none" }, at(13.63));
  tl.to(el, { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.3, ease: "power4.out" }, at(ASM[i]));
});
typeText($("#s03-labt"), "THE BOEING COMPANY · FY2025 10-K · ITEM 8", 14.3, 0.45);
typeText($("#s03-qt"), ${JSON.stringify(NOTE23)}, 15.3, 0.75);
draw("#s03-loop", 16.08, 0.55, "power1.inOut");
draw("#s03-ul", 16.42, 0.2, "power2.out");
draw("#s03-bmp", 17.04, 0.42, "power2.in");
tl.set("#s03-brush", { opacity: 0 }, 0); tl.set("#s03-brush", { opacity: 1 }, at(17.04));
// shot K · paper (17.6 – 19.876): the latest report, whole; brackets on "only", "latest" handwritten, a highlighter reads it
cut("#s03-b", 17.6, 19.876);
tl.set("#s03-b", { opacity: 1 }, at(20.434));
tl.set(["#s03-hole", "#s03-dash", "#s03-clear", "#s03-line"], { opacity: 0 }, 0);
tl.fromTo("#s03-brk .brk", { scale: 2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.18, ease: "power3.out", stagger: 0.03 }, at(17.84));
tl.to("#s03-brk", { opacity: 0, duration: 0.01 }, at(19.876));
draw("#s03-arr", 18.46, 0.22, "power2.out");
tl.fromTo("#s03-hw", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.42, ease: "power1.inOut" }, at(18.5));
tl.to(["#s03-hw", "#s03-arr"], { opacity: 0, duration: 0.01 }, at(19.876));
tl.set("#s03-scan", { opacity: 0 }, 0);
tl.set("#s03-scan", { opacity: 1 }, at(18.56));
tl.fromTo("#s03-scan", { y: 118 }, { y: ${P3.h - 100}, duration: at(19.8) - at(18.56), ease: "power1.inOut" }, at(18.56));
tl.set("#s03-scan", { opacity: 0 }, at(19.876));
// shot L · dark (19.876 – 20.434): "never."
cut("#s03-c", 19.876, 20.434);
blinkCur("#s03-nc", 19.9, 20.434);
// shot M · paper (20.434 – 22.4): the paragraph is outlined, torn out on "taken"; its hole is cobalt; on "so" it opens
tl.set("#s03-dash", { opacity: 1 }, at(20.434));
tl.fromTo("#s03-dash", { scale: 1.08 }, { scale: 1, duration: 0.15, ease: "power3.out" }, at(20.434));
tl.set("#s03-hole", { opacity: 1 }, at(20.8));
tl.fromTo("#s03-strip", { boxShadow: "0 0 0 rgba(0,0,0,0)" }, { boxShadow: "0 30px 40px -20px rgba(22,19,15,.6)", duration: 0.1 }, at(20.8));
tl.to("#s03-strip", { keyframes: [ { y: -26, rotation: -3, scale: 1.04, duration: 0.12, ease: "power2.out" }, { x: 560, y: -700, rotation: -26, duration: 0.42, ease: "power2.in" } ] }, at(20.8));
tl.to("#s03-dash", { opacity: 0, duration: 0.01 }, at(20.8));
shake("#s03-pg", 20.84, 5);
tl.set("#s03-line", { opacity: 1 }, at(21.55));
tl.fromTo("#s03-line", { attr: { x2: ${LINE0.x1} } }, { attr: { x2: ${LINE0.x2} }, duration: 0.35, ease: "power2.inOut" }, at(21.55));
// the clear: the hole opens to the whole frame (the clean product world), the line stays (s04 takes it at 22.0)
// (explicit from/to strings with four distinct values: a computed inset() with equal sides serialises shorter)
tl.set("#s03-clear", { opacity: 1, clipPath: "inset(${HOLE.t}px ${1920 - HOLE.r + 0.5}px ${1080 - HOLE.b + 0.25}px ${HOLE.l}px)" }, at(21.98));
tl.fromTo("#s03-clear", { clipPath: "inset(${HOLE.t}px ${1920 - HOLE.r + 0.5}px ${1080 - HOLE.b + 0.25}px ${HOLE.l}px)" }, { clipPath: "inset(0px 0.5px 0.25px 0px)", duration: 0.42, ease: "power3.inOut", immediateRender: false }, at(22.0));
tl.set("#s03-pg", { opacity: 0 }, at(22.42));
weave("#s03-mv", 13.63, 22.0, 17);`,
  },
];
