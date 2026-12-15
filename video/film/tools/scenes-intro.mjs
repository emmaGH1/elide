// r5 intro, 0–22.8 s: concept A, "Ctrl+F" (video/storyboard/r5/STORYBOARD.md §1, approved), then the paper split (§2).
// A screen recording on the real SEC filings: the find bar gets "Flight 1282" 1/3 in the FY2024 10-K and 0/0 in the
// FY2025 10-K on "dropped"; the two filings side by side; the kept airliner as a die-cut sticker; "door plug" lands 9/9
// in Note 23 on "away"; a punch-in on Note 23; then the browser chrome falls away and the bare FY2025 page splits open
// where the paragraph was taken out (the r2 motion, on sky, no cover). On "so" (22.0) the halves leave, cobalt opens
// behind them, and the line is handed to s04 (LINE0) to become the Elide mark.
//   s01 0–11.45   A1–A4 (find 1/3 → 0/0 punch → two windows on cobalt → the sticker)
//   s02 11.4–17.45 A5–A6 (door plug 9/9 → Note 23 punch-in → back to Item 1A)
//   s03 17.4–22.8 A7 + S1–S4 (chrome falls away → reading rule → hairline → split → hand-off)
// Each hand-off is pixel-identical: the next scene starts on the same browser, built by the same functions.
// Truth: every sentence on a page is the filing's own text (excerpts marked with an ellipsis); the URLs, accession
// numbers, filing dates and find counts are the ones checked in STORYBOARD.md (sec.gov, 2026-12-14).
import { C } from "./lib.mjs";
import { readFileSync } from "fs";

const TXT = JSON.parse(readFileSync(new URL("../../../docs/storyboard/text.js", import.meta.url), "utf8").replace(/^window\.TXT=/, "").replace(/;\s*$/, ""));
const RISK = TXT.risk.replace(/[<>&]/g, " ");

// r5 palette (STORYBOARD.md): cobalt field, white and sky grounds, navy text, one accent
const P = { cobalt: "#1E3CC8", white: "#FFFFFF", sky: "#EEF3FF", navy: "#0A1A5C", line: "#C9D5FF", acc: "#FF6B1A", tint: "#FFD8BF" };
// kept for the caption builder (another lane rewrites it): light grounds → "paper", the cobalt two-window shot → "dark"
export const A4 = { paper: P.sky, ink: P.navy, dark: P.cobalt, amber: P.tint, crimson: P.cobalt, pen: P.acc, cobalt: C.cobalt };
export const GROUNDS = [[0, 3.4, "paper"], [3.4, 6.34, "dark"], [6.34, 22.0, "paper"]];

// ---------- the filings' text (verbatim; checked against sec.gov in STORYBOARD.md) ----------
const S24 = "Multiple legal actions were initiated as a result of the January 5, 2024, Alaska Airlines Flight 1282 accident.";
const PRE24 = "Under U.S. government regulations, a company, or one or more of its operating divisions or subdivisions, can also be suspended or debarred from government contracts, have certain of its production certificates suspended or revoked, or lose its export privileges, based on the results of investigations. In light of the Court’s ruling, Boeing and the Department are currently engaged in discussions regarding potential resolution of this matter.";
const POST24 = "We are also subject to multiple governmental and regulatory investigations and inquiries relating to the Alaska Airlines Flight 1282 accident and our commercial airplanes business.";
const IA25 = "On May 29, 2025, Boeing and the Department of Justice (the Department) entered into a non-prosecution agreement (the Agreement) to resolve the Department’s determination that Boeing did not fulfill its obligations under the January 2021 deferred prosecution agreement relating to the October 2018 Lion Air flight 610 accident and the March 2019 Ethiopian Airlines flight 302 accident (the MAX accidents).";
const IB25 = "The Agreement requires, among other things, Boeing to pay… We are subject to the risks of doing business in countries outside the United States, which could impair our ability to sell our products and services and adversely affect our results of operations.";
const N23PRE = "In addition, securities lawsuits are pending, including a motion for class certification on a federal securities class action before the U.S. District Court for the Northern District of Illinois.";
const N23A = "Multiple investigations and legal actions, including securities lawsuits, were also initiated as a result of the January 2024 737-9 ";
const N23B = " accident.";
const N23POST = "Given the status of these legal actions and investigations, we cannot reasonably estimate a range of loss…";
const URLS = {
  24: ["sec.gov/Archives/edgar/data/12927/", "000001292725000015/ba-20241231.htm"],
  25: ["sec.gov/Archives/edgar/data/12927/", "000162828026004357/ba-20251231.htm"],
};
const TAB = { 24: "ba-20241231.htm · FY2024 10-K", 25: "ba-20251231.htm · FY2025 10-K" };

// ---------- geometry (frame px) ----------
const WIN = { x: 60, y: 36, w: 1800, h: 900 };   // r5 review: ends at y 936, above the subtitle line. The big browser window; the viewport starts under a 112 px bar
const BAR = 112;
const COL = 1040;                                 // the filing's text column, centred like an EDGAR page
const DOC_TOP = 114;                              // first line of text, viewport px (clear of the find bar)
const FB = { w: 560, h: 76, fs: 28, r: 12 };      // find bar (big); the side-by-side windows use it at K3
const K3 = 0.75;
const PUNCH = 2.3;                                // A2: punch-zoom on the find bar
const FB_C = [WIN.x + WIN.w - 22 - FB.w / 2, WIN.y + BAR + 10 + FB.h / 2]; // its centre, frame px
const PUNCH_AT = [960, 450];                      // where the find bar's centre lands in the punch
// A3: two windows on cobalt
const W3 = { y: 150, w: 888, h: 790, l: 54, r: 978 };
// s03: the bare page (card) is the browser's own text column at 0.8 (30 px → 24 px), then the camera works on it
const CARD = { w: 1200, pad: 80, top: 50, s: 0.8 };
const LINE0 = { x1: 690, x2: 1230, y: 503.5 };    // s04's line (scenes-a.mjs): the split's line ends exactly here
const CAM_END = { x: -140, s: 1.18 };             // with the card posed 40 px right: the pan runs 40 → −100

// ---------- pieces ----------
const ICON = {
  back: "M15 5l-7 7 7 7", fwd: "M9 5l7 7-7 7", reload: "M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4.5v4h-4",
  up: "M6 15l6-6 6 6", down: "M6 9l6 6 6-6", x: "M6.5 6.5l11 11M17.5 6.5l-11 11",
};
const icon = (d, s, sw = 2.2) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${P.navy}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const lock = (s) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${P.navy}" stroke-width="2.2" stroke-linecap="round"><rect x="5.5" y="10.5" width="13" height="9.5" rx="2" fill="${P.navy}" stroke="none"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>`;

const BROWSER_CSS = `
$ .win { position: absolute; background: #fff; border-radius: 14px; overflow: hidden; box-shadow: 0 34px 70px -26px rgba(10,26,92,.42), 0 0 0 1px ${P.line}; }
$ .win .strip { position: absolute; left: 0; right: 0; top: 0; height: 58px; background: ${P.sky}; }
$ .win .dots { position: absolute; left: 24px; top: 22px; display: flex; gap: 10px; }
$ .win .dots i { width: 14px; height: 14px; border-radius: 50%; background: ${P.line}; }
$ .win .tab { position: absolute; top: 10px; height: 48px; border-radius: 12px 12px 0 0; display: flex; align-items: center; gap: 12px; padding: 0 22px; font: 600 21px "Mona Sans", sans-serif; color: ${P.navy}; white-space: nowrap; }
$ .win .tab b { width: 15px; height: 15px; border-radius: 4px; background: ${P.cobalt}; flex: none; }
$ .win .tab.on { background: #fff; }
$ .win .tool { position: absolute; left: 0; right: 0; top: 58px; height: 54px; background: #fff; border-bottom: 1px solid ${P.line}; }
$ .win .nav { position: absolute; left: 22px; top: 13px; display: flex; gap: 18px; }
$ .win .url { position: absolute; top: 7px; height: 40px; right: 22px; border-radius: 20px; background: ${P.sky}; display: flex; align-items: center; gap: 10px; padding: 0 18px; font: 500 21px "Mona Sans", sans-serif; color: ${P.navy}; white-space: nowrap; overflow: hidden; }
$ .win .url .u { position: relative; }
$ .win .url .ul { position: absolute; left: 0; right: 0; bottom: -5px; height: 4px; border-radius: 2px; background: ${P.acc}; transform-origin: 0 50%; }
$ .win .vp { position: absolute; left: 0; right: 0; top: ${BAR}px; bottom: 0; overflow: hidden; background: #fff; }
$ .win .vp.vpf { -webkit-mask-image: linear-gradient(to bottom, #000 0, #000 calc(100% - 110px), transparent calc(100% - 24px)); mask-image: linear-gradient(to bottom, #000 0, #000 calc(100% - 110px), transparent calc(100% - 24px)); }
$ .ic { display: block; flex: none; }
$ .doc { position: absolute; left: 50%; top: ${DOC_TOP}px; width: ${COL}px; margin-left: -${COL / 2}px; font-family: "Spectral", serif; font-weight: 400; font-size: 30px; line-height: 1.55; color: ${P.navy}; }
$ .doc h3 { margin: 0 0 16px; font: 700 34px/1.2 "Mona Sans", sans-serif; letter-spacing: -0.01em; color: ${P.navy}; }
$ .doc p { margin: 0 0 22px; }
$ .doc.sm { top: 92px; width: 800px; margin-left: -400px; font-size: 23px; }
$ .doc.sm h3 { font-size: 26px; margin-bottom: 12px; }
$ .doc.sm p { margin-bottom: 16px; }
$ .hit { border-radius: 3px; padding: 0 3px; margin: 0 -3px; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
$ .fb { position: absolute; background: #fff; display: flex; align-items: center; font-family: "Mona Sans", sans-serif; font-weight: 600; color: ${P.navy}; box-shadow: 0 14px 34px -10px rgba(10,26,92,.42), 0 0 0 1px ${P.line}; }
$ .fb .q { flex: 1; display: flex; align-items: center; white-space: nowrap; }
$ .fb .car { display: inline-block; width: 2px; height: 1.05em; background: ${P.navy}; margin-left: 2px; }
$ .fb .ns { position: relative; height: 1.2em; width: 3em; }
$ .fb .n { position: absolute; right: 0; top: 0; line-height: 1.2em; font-weight: 700; white-space: nowrap; }
$ .fb .n.z { color: ${P.acc}; }
$ .fb .sep { width: 1px; align-self: stretch; background: ${P.line}; }
$ .fb .ring { position: absolute; border-style: solid; border-color: ${P.acc}; pointer-events: none; }`;

// a browser window: tabs (24 and 25, either on), toolbar, URL; the viewport (vp) gets the page
function win(id, { x, y, w, h }, on, vp, { small = false } = {}) {
  const tabW = small ? 380 : 420, tab0 = small ? 96 : 112;
  const tabs = [24, 25].map((n, i) => `<div class="tab${n === on ? " on" : ""}" id="${id}-t${n}" style="left:${tab0 + i * (tabW + 6)}px; width:${tabW}px;${small ? " font-size:20px; gap:10px; padding:0 18px;" : ""}"><b></b>${TAB[n]}</div>`).join("");
  const urlLeft = small ? 22 : 160;
  const url = [24, 25].map((n) => `<span class="u" id="${id}-u${n}"${n === on ? "" : ' style="display:none"'}>${URLS[n][0]}<span class="up" id="${id}-up${n}" style="position:relative">${URLS[n][1]}<i class="ul" id="${id}-ul${n}" style="transform:scaleX(0)"></i></span></span>`).join("");
  return `<div class="win" id="${id}" style="left:${x}px; top:${y}px; width:${w}px; height:${h}px;">
  <div class="strip"><div class="dots"><i></i><i></i><i></i></div>${tabs}</div>
  <div class="tool">${small ? "" : `<div class="nav">${icon(ICON.back, 28)}${icon(ICON.fwd, 28)}${icon(ICON.reload, 28)}</div>`}
    <div class="url" style="left:${urlLeft}px;${small ? " font-size:20px; gap:8px; padding:0 14px;" : ""}">${lock(small ? 18 : 20)}${url}</div></div>
  <div class="vp${small ? "" : " vpf"}" id="${id}-vp">${vp}</div>
</div>`;
}

// the find bar; k scales every dimension (the A3 bar is the big one at K3, so the A2 → A3 match cut lines up)
function findBar(id, q, counts, { k = 1, right, top }) {
  const s = (v) => +(v * k).toFixed(2);
  return `<div class="fb" id="${id}" style="right:${right}px; top:${top}px; width:${s(FB.w)}px; height:${s(FB.h)}px; border-radius:${s(FB.r)}px; padding:0 ${s(14)}px 0 ${s(22)}px; gap:${s(14)}px; font-size:${s(FB.fs)}px;">
  <span class="q"><span id="${id}-q">${q}</span><i class="car" id="${id}-c"></i></span>
  <span class="ns">${counts.map(([cid, txt, z]) => `<span class="n${z ? " z" : ""}" id="${id}-${cid}">${txt}</span>`).join("")}</span>
  <span class="sep"></span>${icon(ICON.up, s(30))}${icon(ICON.down, s(30))}${icon(ICON.x, s(30))}
  <i class="ring" id="${id}-ring" style="left:${s(-4)}px; top:${s(-4)}px; right:${s(-4)}px; bottom:${s(-4)}px; border-width:${s(4)}px; border-radius:${s(FB.r + 4)}px; opacity:0;"></i>
</div>`;
}
const FB_RIGHT = 22, FB_TOP = BAR + 10;

// FY2024 Item 1A (A1, A4): the Flight 1282 sentence and its two hits on the page
const ITEM1A_24 = (p) => `<h3>Item 1A. Risk Factors</h3>
<p id="${p}-pre">…${PRE24}</p>
<p id="${p}-para">${S24.replace("Flight 1282", `<span class="hit" id="${p}-h1">Flight 1282</span>`)} ${POST24.replace("Flight 1282", `<span class="hit" id="${p}-h2">Flight 1282</span>`)}</p>`;
// FY2025 Item 1A: the same place in the latest filing (A2, A5, A7 and the split's page)
const ITEM1A_25 = (p, extra = "") => `<h3>Item 1A. Risk Factors${extra}</h3>
<p id="${p}-pa">…${IA25}</p>
<p id="${p}-pb">${IB25}</p>`;
const NOTE23 = (p) => `<h3 id="${p}-nh"><span id="${p}-n23">Note 23</span> – Legal Proceedings</h3>
<p>…${N23PRE}</p>
<p><span class="hl" id="${p}-key">${N23A}<span class="hit" id="${p}-dp">door plug</span>${N23B}</span> ${N23POST}</p>`;

// the warm-lit airliner kept from r4 (generic, no livery, no damage); the lit panel is the door-plug position.
// As a sticker: a white die-cut edge (the same shapes stroked white underneath) and a real shadow.
const PLANE_SHAPES = (fill1, fill2, stroke, sw) => `
    <path d="M850 140 L952 132 L968 146 L868 151 Z" fill="${fill2}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
    <path d="M40 168 C40 146 78 128 140 124 L790 118 L880 30 L930 26 L950 120 C970 126 982 136 984 146 L966 160 C900 172 820 182 760 186 L150 192 C88 192 40 186 40 168 Z" fill="${fill1}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
    <path d="M360 176 L560 172 L650 214 L612 219 L420 190 Z" fill="${fill2}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
    <rect x="378" y="188" width="128" height="42" rx="20" fill="${fill2}" stroke="${stroke}" stroke-width="${sw}"/>`;
const PLANE = (id, w) => `<svg viewBox="0 0 1000 260" width="${w}" height="${Math.round(w * 0.26)}" style="overflow:visible">
  <defs>
    <linearGradient id="${id}-lit" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="#3A1A0C"/><stop offset=".42" stop-color="#D9541A"/><stop offset=".75" stop-color="#FF9A3A"/><stop offset="1" stop-color="#FFD58A"/></linearGradient>
    <linearGradient id="${id}-lit2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A2410"/><stop offset="1" stop-color="#E8722A"/></linearGradient>
    <filter id="${id}-glowf" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="14"/></filter>
  </defs>
  <g>${PLANE_SHAPES("#fff", "#fff", "#fff", 22)}</g>
  <g>${PLANE_SHAPES(`url(#${id}-lit)`, `url(#${id}-lit2)`, "#FFFFFF", 2)}
    <path d="M68 147 L98 138 L108 146 L76 153 Z" fill="#1A0E08"/>
    ${Array.from({ length: 27 }, (_, i) => 168 + i * 22).filter((x) => x < 590 || x > 640).map((x) => `<rect x="${x}" y="137" width="9" height="13" rx="4" fill="#2A1208" opacity=".55"/>`).join("")}
  </g>
  <rect id="${id}-plugglow" x="586" y="116" width="46" height="64" rx="14" fill="#FFE7A0" filter="url(#${id}-glowf)" opacity="0"/>
  <rect x="601" y="130" width="17" height="34" rx="5" fill="#FFF4CF" stroke="${P.navy}" stroke-width="2"/>
</svg>`;

// shared script helpers (scene time via at(); seek-safe sets only)
const JS_HELPERS = `
// show each element only inside its window [t0, t1)
function only(list) { list.forEach(([sel, t0, t1]) => { tl.set(sel, { autoAlpha: 0 }, 0); tl.set(sel, { autoAlpha: 1 }, at(t0)); if (t1 != null) tl.set(sel, { autoAlpha: 0 }, at(t1)); }); }
function hitOn(sel, t, cur) { tl.set(sel, { backgroundColor: "rgba(0,0,0,0)", color: "${P.navy}" }, 0); tl.set(sel, { backgroundColor: cur ? "${P.acc}" : "${P.tint}", color: "${P.navy}" }, at(t)); }
function caret(sel, t0, t1) { tl.set(sel, { opacity: 0 }, 0); for (let t = t0, on = true; t < t1 - 0.01; t += 0.5, on = !on) tl.set(sel, { opacity: on ? 1 : 0 }, at(t)); tl.set(sel, { opacity: 0 }, at(t1)); }
// layout is measured on probe()'s off-screen clone (the scene is display:none while it builds), in frame px
const PR = probe(), PR0 = PR.getBoundingClientRect();
function rect(sel) { const r = PR.querySelector(sel).getBoundingClientRect(); return { x: r.left - PR0.left, y: r.top - PR0.top, w: r.width, h: r.height }; }`;

export const INTRO = [
  // A1–A4 · 0–11.45
  {
    id: "s01",
    async: true,
    css: `${BROWSER_CSS}
$ #s01-ground { position: absolute; inset: -40px; background: ${P.sky}; }
$ #s01-a3 { position: absolute; inset: 0; }
$ #s01-a3g { position: absolute; inset: -40px; background: ${P.cobalt}; }
$ .lab { position: absolute; top: 76px; font: 700 30px "Mona Sans", sans-serif; letter-spacing: .04em; color: #fff; white-space: nowrap; }
$ #s01-tick { display: inline-block; width: 5px; height: 1.1em; border-radius: 2px; background: ${P.acc}; vertical-align: -0.2em; margin: 0 8px 0 4px; }
$ #s01-stk { position: absolute; left: 330px; top: 486px; transform-origin: 50% 50%; filter: drop-shadow(0 22px 22px rgba(10,26,92,.38)); }
$ #s01-tag { position: absolute; left: 980px; top: 812px; padding: 12px 24px 14px; border-radius: 10px; background: ${P.cobalt}; color: #fff; font: 700 34px "Mona Sans", sans-serif; letter-spacing: -0.005em; white-space: nowrap; box-shadow: 0 14px 26px -12px rgba(10,26,92,.6); transform-origin: 0 50%; }`,
    html: `
<div id="s01-ground"></div>
<div id="s01-pz" style="position:absolute; inset:0; transform-origin:0 0;">
${win("s01-b", WIN, 24, `<div class="doc" id="s01-d24">${ITEM1A_24("s01")}</div><div class="doc" id="s01-d25" style="top:${DOC_TOP + 300}px;"><h3>Item 1A. Risk Factors</h3><p>…On May 29, 2025, Boeing and the Department of Justice (the Department) entered into a non-prosecution agreement…</p></div>`)}
  <div class="abs" style="left:${WIN.x}px; top:${WIN.y}px; width:${WIN.w}px; height:${WIN.h}px;">
${findBar("s01-fb", "", [["n13", "1/3"], ["n00", "0/0", true]], { right: FB_RIGHT, top: FB_TOP })}
  </div>
</div>
<div id="s01-stk">${PLANE("s01p", 1200)}</div>
<div id="s01-tag">Alaska Airlines Flight 1282 · January 5, 2024</div>
<div id="s01-a3">
  <div id="s01-a3g"></div>
  <div id="s01-a3c" style="position:absolute; inset:0; transform-origin:0 0;">
    <div id="s01-wl" style="position:absolute; inset:0;">
      <p class="lab" style="left:${W3.l + 4}px;">FY2024 · FILED 3 FEB 2025</p>
${win("s01-L", { x: W3.l, y: W3.y, w: W3.w, h: W3.h }, 24, `<div class="doc sm"><h3 id="s01-Lh">Item 1A. Risk Factors</h3><p>…In light of the Court’s ruling, Boeing and the Department are currently engaged in discussions regarding potential resolution of this matter.</p><p><span class="hit" style="background:${P.tint}">${S24}</span> ${POST24}</p></div>`, { small: true })}
      <div class="abs" style="left:${W3.l}px; top:${W3.y}px; width:${W3.w}px; height:${W3.h}px;">${findBar("s01-Lfb", "Flight 1282", [["n", "1/3"]], { k: K3, right: 16, top: BAR + 8 }).replace('<i class="car"', '<i class="car" style="display:none"')}</div>
    </div>
    <div id="s01-wr" style="position:absolute; inset:0;">
      <p class="lab" style="left:${W3.r + 4}px;">FY2025 · FILED 30 JAN 2026</p>
${win("s01-R", { x: W3.r, y: W3.y, w: W3.w, h: W3.h }, 25, `<div class="doc sm"><h3 id="s01-Rh">Item 1A. Risk Factors</h3><p>…based on the results of investigations.<i id="s01-tick"></i>On May 29, 2025, Boeing and the Department of Justice (the Department) entered into a non-prosecution agreement…</p></div>`, { small: true })}
      <div class="abs" style="left:${W3.r}px; top:${W3.y}px; width:${W3.w}px; height:${W3.h}px;">${findBar("s01-Rfb", "Flight 1282", [["n", "0/0", true]], { k: K3, right: 16, top: BAR + 8 }).replace('<i class="car"', '<i class="car" style="display:none"').replace("opacity:0;", "opacity:1;")}</div>
    </div>
  </div>
</div>`,
    js: `${JS_HELPERS}
// ---- A1 · 0–2.18: FY2024, the find bar types "Flight 1282" from frame 0; 1/3 at 0.83
typeText($("#s01-fb-q"), "Flight 1282", 0.04, 0.78);
caret("#s01-fb-c", 0, 2.5);
only([["#s01-fb-n13", 0.83, 2.18], ["#s01-fb-n00", 2.5, 6.34]]);
tl.set("#s01-fb-n13", { autoAlpha: 1 }, at(6.34));
// the big browser sleeps under the two-window shot
tl.set("#s01-pz", { autoAlpha: 1 }, 0); tl.set("#s01-pz", { autoAlpha: 0 }, at(3.4)); tl.set("#s01-pz", { autoAlpha: 1 }, at(6.34));
hitOn("#s01-h1", 0.83, true); hitOn("#s01-h2", 0.83, false);
// a screen recorder's slow drift
tl.fromTo("#s01-cam", { scale: 1, transformOrigin: "960px 540px" }, { scale: 1.015, duration: at(2.5), ease: "sine.inOut" }, 0);
tl.set("#s01-cam", { scale: 1 }, at(2.5));
// ---- A2 · 2.18 "Boeing": Ctrl+Tab to the FY2025 filing; 2.50 "dropped": the find re-runs, 0/0, punch-zoom
only([["#s01-d24", 0, 2.18], ["#s01-d25", 2.18, 6.34]]);
tl.set("#s01-d24", { autoAlpha: 1 }, at(6.34));
tl.set("#s01-b-t24", { backgroundColor: "#fff" }, 0); tl.set("#s01-b-t25", { backgroundColor: "rgba(255,255,255,0)" }, 0);
tl.set("#s01-b-t24", { backgroundColor: "rgba(255,255,255,0)" }, at(2.18)); tl.set("#s01-b-t25", { backgroundColor: "#fff" }, at(2.18));
tl.set("#s01-b-t24", { backgroundColor: "#fff" }, at(6.34)); tl.set("#s01-b-t25", { backgroundColor: "rgba(255,255,255,0)" }, at(6.34));
tl.set("#s01-b-u24", { display: "inline" }, 0); tl.set("#s01-b-u25", { display: "none" }, 0);
tl.set("#s01-b-u24", { display: "none" }, at(2.18)); tl.set("#s01-b-u25", { display: "inline" }, at(2.18));
tl.set("#s01-b-u24", { display: "inline" }, at(6.34)); tl.set("#s01-b-u25", { display: "none" }, at(6.34));
tl.set("#s01-fb-ring", { opacity: 0 }, 0); tl.set("#s01-fb-ring", { opacity: 1 }, at(2.5)); tl.set("#s01-fb-ring", { opacity: 0 }, at(6.34));
const PZ = ${PUNCH}, FX = ${FB_C[0]}, FY = ${FB_C[1]}, TX = ${PUNCH_AT[0]} - FX * PZ, TY = ${PUNCH_AT[1]} - FY * PZ;
tl.fromTo("#s01-pz", { x: 0, y: 0, scale: 1 }, { x: TX, y: TY + 6, scale: PZ, duration: 0.133, ease: "expo.out" }, at(2.5));
tl.to("#s01-pz", { y: TY, duration: 0.2, ease: "power2.out" }, at(2.633));
tl.set("#s01-pz", { x: 0, y: 0, scale: 1 }, at(3.4));
// ---- A3 · 3.4–6.34: match cut on the find bar (the A3 bar is the same bar at ${K3}), pull back to both filings on cobalt
only([["#s01-a3", 3.4, 6.34]]);
const r = ${JSON.stringify({ x: W3.r, y: W3.y, w: W3.w })}, k = ${K3}, fbw = ${FB.w} * k, fbh = ${FB.h} * k;
const cx = r.x + r.w - 16 - fbw / 2, cy = r.y + ${BAR + 8} + fbh / 2, Z3 = PZ / k;
tl.fromTo("#s01-a3c", { x: ${PUNCH_AT[0]} - cx * Z3, y: ${PUNCH_AT[1]} - cy * Z3, scale: Z3 }, { x: 0, y: 0, scale: 1, duration: 0.5, ease: "power3.inOut" }, at(3.4));
tl.fromTo("#s01-wl", { x: -70 }, { x: 0, duration: 0.62, ease: "power3.out" }, at(3.42));
// the punch holds on the bar alone, so the page, tab and URL text arrive during the pull-back, not all at once on the cut
tl.fromTo(["#s01-R .doc p", "#s01-R .tab:not(.on)", "#s01-R .url > *"], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power1.out" }, at(3.6));
// "risk factors" (3.70): the Item 1A headings tick in
tl.fromTo(["#s01-Lh", "#s01-Rh"], { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power3.out", stagger: 0.08 }, at(3.7));
tl.fromTo("#s01-tick", { scaleY: 0 }, { scaleY: 1, duration: 0.25, ease: "power3.out" }, at(4.02));
// the recorder keeps breathing through the hold
tl.fromTo("#s01-a3", { scale: 1, transformOrigin: "960px 520px" }, { scale: 1.018, duration: at(6.34) - at(3.9), ease: "sine.inOut" }, at(3.9));
// ---- A4 · 6.34–11.45: hard cut on the bed's beat back to the FY2024 page; the sticker slaps on "lawsuits" (6.82)
const para = rect("#s01-para");
tl.set("#s01-d24", { y: 0 }, 0);
tl.set("#s01-d24", { y: -(para.y - ${WIN.y + BAR + DOC_TOP}) }, at(6.34));
// the lines scrolled above the hit paragraph would sit under the find bar: the page shows only the paragraph
tl.set(["#s01-pre", "#s01-d24 h3"], { autoAlpha: 1 }, 0); tl.set(["#s01-pre", "#s01-d24 h3"], { autoAlpha: 0 }, at(6.34));
tl.fromTo("#s01-cam", { scale: 1.03 }, { scale: 1, duration: 0.6, ease: "power2.out", immediateRender: false }, at(6.34));
tl.to("#s01-cam", { keyframes: [{ scale: 1.008, duration: 2.2, ease: "sine.inOut" }, { scale: 1, duration: 2.2, ease: "sine.inOut" }] }, at(7.0));
only([["#s01-stk", 6.82, 11.3], ["#s01-tag", 8.1, 11.3]]);
tl.fromTo("#s01-stk", { scale: 1.08, rotation: 0, x: 0 }, { scale: 1, rotation: -4, x: 0, duration: 0.16, ease: "power3.out" }, at(6.82));
tl.to("#s01-stk", { x: 40, duration: at(11.0) - at(6.98), ease: "none" }, at(6.98));
tl.fromTo("#s01-tag", { scale: 0.7, rotation: 0, y: 10 }, { scale: 1, rotation: 2, y: 0, duration: 0.32, ease: "back.out(2)" }, at(8.1));
tl.to("#s01-tag", { x: 24, duration: at(11.0) - at(8.42), ease: "none" }, at(8.42));
// "Flight" (9.06): the door-plug position glows
tl.fromTo("#s01p-plugglow", { opacity: 0 }, { keyframes: [{ opacity: 1, duration: 0.25, ease: "power2.out" }, { opacity: 0.75, duration: 1.4, ease: "sine.inOut" }] }, at(9.06));
// peeled off before the tab switch (11.38)
tl.to("#s01-stk", { y: -40, scale: 1.04, opacity: 0, duration: 0.24, ease: "power2.in" }, at(11.02));
tl.to("#s01-tag", { y: -30, opacity: 0, duration: 0.2, ease: "power2.in" }, at(11.02));
PR.remove();`,
  },

  // A5–A6 · 11.4–17.45: "door plug" 1/9 … 9/9 into Note 23 on "away"; the punch-in on Note 23; back to Item 1A
  {
    id: "s02",
    async: true,
    css: `${BROWSER_CSS}
$ #s02-ground { position: absolute; inset: -40px; background: ${P.sky}; }
$ #s02-roll { position: absolute; left: 0; top: 0; width: 100%; }
$ #s02-roll .doc { position: relative; left: 50%; top: 0; }
$ .fill { font-family: "Spectral", serif; }
$ #s02-key { background-image: linear-gradient(${P.acc}, ${P.acc}); background-repeat: no-repeat; background-size: 0% 100%; -webkit-box-decoration-break: clone; box-decoration-break: clone; padding: 0 4px; margin: 0 -4px; border-radius: 3px; }
$ #s02-n23 { background-image: linear-gradient(${P.tint}, ${P.tint}); background-repeat: no-repeat; background-position: 0 92%; background-size: 0% 30%; }`,
    html: `
<div id="s02-ground"></div>
<div id="s02-pz" style="position:absolute; inset:0; transform-origin:0 0;">
${win("s02-b", WIN, 25, `<div id="s02-roll" style="top:${DOC_TOP}px;">
  <div class="doc" id="s02-top">${ITEM1A_25("s02")}</div>
  <div class="doc fill" style="margin-top:420px;">${[0, 1, 2, 3].map((i) => `<p>${RISK.slice(200 + i * 900, 200 + i * 900 + 820)}…</p>`).join("")}</div>
  <div class="doc" id="s02-note" style="margin-top:520px; padding-top:100px;">${NOTE23("s02")}</div>
  <div style="height:900px"></div>
</div>`)}
  <div class="abs" style="left:${WIN.x}px; top:${WIN.y}px; width:${WIN.w}px; height:${WIN.h}px;">
${findBar("s02-fb", "", [1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => ["n" + i, i + "/9"]), { right: FB_RIGHT, top: FB_TOP })}
  </div>
</div>`,
    js: `${JS_HELPERS}
// ---- A5 · "Those lawsuits" (11.38): the FY2025 tab, find "door plug"
typeText($("#s02-fb-q"), "door plug", 11.5, 0.64);
caret("#s02-fb-c", 11.4, 12.2);
const N = 9, T0 = 12.26, T9 = 12.74, step = (T9 - T0) / 8;
only([["#s02-fb-n1", 12.15, T0], ...Array.from({ length: 8 }, (_, i) => ["#s02-fb-n" + (i + 2), +(T0 + i * step).toFixed(3), i < 7 ? +(T0 + (i + 1) * step).toFixed(3) : 14.76])]);
hitOn("#s02-dp", T9, true);
// "didn't" (12.26) → "away" (12.74): the hits step with the scroll and land in Note 23
const top0 = rect("#s02-roll").y, noteY = rect("#s02-note").y;
const SCR = -(noteY - top0);
tl.fromTo("#s02-roll", { y: 0 }, { y: SCR, duration: T9 - T0, ease: "power2.inOut" }, at(T0));
MB("#s02-roll", "up", at(T0), T9 - T0);
// the find bar closes (Esc) and the page goes back up to Item 1A, the place the latest report leaves alone
tl.to("#s02-fb", { y: -14, opacity: 0, duration: 0.14, ease: "power2.in" }, at(14.62));
tl.to("#s02-roll", { y: 0, duration: 0.42, ease: "power3.inOut" }, at(16.86));
MB("#s02-roll", "down", at(16.86), 0.42);
// the recorder's drift, back to rest before the hand-off to s03
tl.fromTo("#s02-cam", { scale: 1, transformOrigin: "960px 540px" }, { scale: 1.012, duration: at(14.85), ease: "sine.inOut" }, 0);
tl.to("#s02-cam", { scale: 1, duration: 0.3, ease: "power3.inOut" }, at(15.95));
// ---- A6 · "Note" (14.90): punch-in ×1.7 on Note 23; the sentence fills accent; "23": the heading's tint underline
const key = rect("#s02-key"), nh = rect("#s02-nh");
const ZP = 1.7, nhY = nh.y + SCR;                           // the heading's top after the scroll
const PX = 960 - 960 * ZP, PY = 150 - nhY * ZP;             // heading at y 150; the find bar and chrome above the frame
tl.fromTo("#s02-pz", { x: 0, y: 0, scale: 1 }, { x: PX + 15, y: PY, scale: ZP, duration: 0.3, ease: "expo.out" }, at(14.9));
tl.to("#s02-pz", { x: PX - 15, duration: at(15.95) - at(15.2), ease: "sine.inOut" }, at(15.2));
tl.to("#s02-pz", { x: 0, y: 0, scale: 1, duration: 0.3, ease: "power3.inOut" }, at(15.95));
tl.set("#s02-key", { backgroundImage: "none" }, 0); tl.set("#s02-key", { backgroundImage: "linear-gradient(${P.acc}, ${P.acc})" }, at(14.92));
tl.fromTo("#s02-key", { backgroundSize: "0% 100%" }, { backgroundSize: "100% 100%", duration: 0.45, ease: "power2.inOut" }, at(14.92));
tl.set("#s02-n23", { backgroundImage: "none" }, 0); tl.set("#s02-n23", { backgroundImage: "linear-gradient(${P.tint}, ${P.tint})" }, at(15.14));
tl.fromTo("#s02-n23", { backgroundSize: "0% 30%" }, { backgroundSize: "100% 30%", duration: 0.3, ease: "power2.out" }, at(15.14));
// "same filing" (16.10): the URL's FY2025 path underlines
tl.fromTo("#s02-b-ul25", { scaleX: 0 }, { scaleX: 1, duration: 0.25, ease: "power2.out" }, at(16.12));
tl.fromTo("#s02-b-up25", { backgroundColor: "rgba(255,216,191,0)" }, { backgroundColor: "rgba(255,216,191,1)", duration: 0.2, ease: "power2.out" }, at(16.12));
tl.to("#s02-b-up25", { backgroundColor: "rgba(255,216,191,0)", duration: 0.25, ease: "power2.in" }, at(16.62));
tl.to("#s02-b-ul25", { scaleX: 0, transformOrigin: "100% 50%", duration: 0.2, ease: "power2.in" }, at(16.62));
PR.remove();`,
  },

  // A7 · 17.4–17.85: the chrome falls away, the page stays; S1–S4 · the reading rule, the hairline, the split; 22.0 hand-off
  {
    id: "s03",
    async: true,
    css: `${BROWSER_CSS}
$ .sky { position: absolute; left: -40px; right: -40px; background: ${P.sky}; }
$ #s03-k { position: absolute; inset: 0; transform-origin: 960px 540px; }
$ #s03-card { position: absolute; left: 0; top: 0; width: ${CARD.w}px; transform-origin: 0 0; }
$ .half { position: absolute; left: 0; width: ${CARD.w}px; overflow: hidden; background: #fff; }
$ .half .doc { position: absolute; left: ${CARD.pad}px; top: 0; margin-left: 0; }
$ #s03-read { position: absolute; left: 0; width: ${CARD.w}px; top: 0; height: 100px; background: rgba(30,60,200,.07); transform-origin: 0 0; }
$ #s03-rule { position: absolute; left: 0; top: 0; width: 100px; height: 10px; background: ${P.cobalt}; transform-origin: 0 0; }
$ #s03-fy { opacity: 0; }`,
    html: `
<div class="sky" id="s03-skyT" style="top:-40px; height:${LINE0.y + 41}px;"></div>
<div class="sky" id="s03-skyB" style="top:${LINE0.y - 1}px; height:${1080 - LINE0.y + 41}px;"></div>
${win("s03-b", WIN, 25, "")}
<div id="s03-k">
  <div id="s03-card">
    <div class="half" id="s03-top"><div id="s03-read"></div><div class="doc" id="s03-dt">${ITEM1A_25("s03t", `<span id="s03-fy"> · FY2025 10-K</span>`)}</div></div>
    <div class="half" id="s03-bot"><div class="doc" id="s03-db">${ITEM1A_25("s03b", `<span style="opacity:0"> · FY2025 10-K</span>`)}</div></div>
    <div id="s03-rule"></div>
  </div>
</div>`,
    js: `${JS_HELPERS}
// ---- layout, measured: the paragraph break is the seam
const pa = rect("#s03t-pa"), pb = rect("#s03t-pb"), dt = rect("#s03-dt");
const TOPP = ${CARD.top};                                    // card padding above the heading
const seamD = (pa.y + pa.h + pb.y) / 2 - dt.y;               // seam, doc px from the heading's top
const endD = pb.y + pb.h - dt.y;
const SEAM = TOPP + seamD, H = TOPP + endD + 60;             // card px
const docTop = (sel) => tl.set(sel, { top: TOPP }, 0);
// the halves: two copies of the card, cut at the seam
tl.set("#s03-top", { top: 0, height: SEAM }, 0); tl.set("#s03-bot", { top: SEAM, height: H - SEAM }, 0);
docTop("#s03-dt"); tl.set("#s03-db", { top: TOPP - SEAM }, 0);
// the browser pose: the card's text column sits exactly on the browser's (s02 at 17.4)
const COLX = ${WIN.x} + (${WIN.w} - ${COL}) / 2, COLY = ${WIN.y + BAR + DOC_TOP};
const B0 = { x: COLX - ${CARD.pad}, y: COLY - TOPP };
// the card pose: 0.8, 40 px right of centre; its seam lands on s04's line at the end of the camera move
const CS = ${CARD.s}, KS = ${CAM_END.s};
const seamPage = 540 + (${LINE0.y} - 540) / KS;              // with the camera's y at 0
const C1 = { x: 960 + 40 - (${CARD.w} * CS) / 2, y: seamPage - SEAM * CS };
tl.set("#s03-card", { x: B0.x, y: B0.y, scale: 1 }, 0);
tl.set(["#s03-top", "#s03-bot"], { boxShadow: "0 0 0 0 rgba(10,26,92,0)" }, 0);
// ---- A7 · 17.5: the window frame scales up and fades, the page stays and becomes a sheet
tl.fromTo("#s03-b", { scale: 1, opacity: 1, transformOrigin: "960px 540px" }, { scale: 1.06, opacity: 0, duration: 0.35, ease: "power2.in" }, at(17.5));
tl.to("#s03-card", { x: C1.x, y: C1.y, scale: CS, duration: 0.62, ease: "power3.inOut" }, at(17.52));
tl.to(["#s03-top", "#s03-bot"], { boxShadow: "0 30px 60px -30px rgba(10,26,92,.42)", duration: 0.5, ease: "power2.out" }, at(17.6));
tl.to("#s03-fy", { opacity: 1, duration: 0.3, ease: "power2.out" }, at(17.95));
// ---- S1–S4 · the camera: pan 40 → −100, zoom 1.00 → 1.18 (one move, 17.5 → 21.9)
tl.fromTo("#s03-k", { x: 0, scale: 1 }, { x: ${CAM_END.x}, scale: KS, duration: at(21.9) - at(17.5), ease: "sine.inOut" }, at(17.5));
// the reading rule scans down the latest report (it all reads complete) and stops dead on the paragraph break, "never"
const RX = 40, RW = ${CARD.w} - 80, RY0 = TOPP - 14;
// the rule is a 100 × 10 box moved and sized by transforms only: x, y, scaleX (width / 100), scaleY (height / 10)
const R = (x, y, w, h) => ({ x, y, scaleX: w / 100, scaleY: h / 10 });
tl.set("#s03-rule", { ...R(RX, RY0, RW, 3.6), opacity: 0 }, 0);
tl.set("#s03-read", { y: RY0, scaleY: 0 }, 0);
tl.to("#s03-rule", { opacity: 1, duration: 0.2 }, at(17.95));
tl.to("#s03-rule", { y: SEAM + 6, duration: at(19.78) - at(18.05), ease: "power1.inOut" }, at(18.05));
tl.to("#s03-read", { scaleY: (SEAM - RY0) / 100, duration: at(19.78) - at(18.05), ease: "power1.inOut" }, at(18.05));
tl.to("#s03-rule", { y: SEAM - 1.8, duration: 0.067, ease: "power2.out" }, at(19.78));
tl.to("#s03-rule", { backgroundColor: "${P.acc}", duration: 0.1, ease: "none" }, at(19.78));
tl.to("#s03-read", { opacity: 0, duration: 0.4, ease: "power1.out" }, at(20.3));
// "taken out" (20.82): the page splits at the break; the accent line runs the full frame through the gap
tl.to("#s03-top", { y: -50, rotation: -1, transformOrigin: "50% 100%", duration: 0.35, ease: "expo.out" }, at(20.82));
tl.to("#s03-bot", { y: 50, rotation: 1, transformOrigin: "50% 0%", duration: 0.35, ease: "expo.out" }, at(20.82));
tl.to("#s03-rule", { ...R(-2400, SEAM - 2.1, ${CARD.w} + 4800, 4.2), duration: 0.35, ease: "expo.out" }, at(20.82));
// the halves drift wide
tl.to("#s03-top", { y: -90, rotation: -2, duration: at(21.88) - at(21.17), ease: "sine.inOut" }, at(21.17));
tl.to("#s03-bot", { y: 90, rotation: 2, duration: at(21.88) - at(21.17), ease: "sine.inOut" }, at(21.17));
// "so" (22.0): the line retracts to s04's line, the halves and the sky leave up and down, cobalt opens from the line
const toCard = (sx, sy) => { const px = (sx - 960 - ${CAM_END.x}) / KS + 960, py = (sy - 540) / KS + 540; return [(px - C1.x) / CS, (py - C1.y) / CS]; };
const [lx1, ly] = toCard(${LINE0.x1}, ${LINE0.y}), [lx2] = toCard(${LINE0.x2}, ${LINE0.y});
const th = 3 / (CS * KS);
tl.to("#s03-rule", { ...R(lx1, ly - th / 2, lx2 - lx1, th), duration: 0.36, ease: "power3.inOut" }, at(21.62));
tl.to("#s03-rule", { backgroundColor: "#ffffff", duration: 0.1, ease: "none" }, at(21.92));
tl.to("#s03-top", { y: -1400, duration: 0.42, ease: "power2.in" }, at(21.86));
tl.to("#s03-bot", { y: 1400, duration: 0.42, ease: "power2.in" }, at(21.86));
tl.to("#s03-skyT", { y: -${LINE0.y + 60}, duration: 0.42, ease: "power2.in" }, at(21.86));
tl.to("#s03-skyB", { y: ${1080 - LINE0.y + 60}, duration: 0.42, ease: "power2.in" }, at(21.86));
tl.set("#s03-rule", { opacity: 0 }, at(22.05));
PR.remove();`,
  },
];
