// r2 opening, beats 01–09 (0–48 s). Beat 10 (the progress view) is in scenes-b.mjs.
// One idea a beat, and every seam is carried by an object: the struck sentence, the page, the gap's line,
// the Elide mark, the button's disc, the stack of 10-Ks, the SubQ Savant disc, the stroke that becomes the progress track.
import { readFileSync } from "fs";
import { C, CURSOR, MARK_D } from "./lib.mjs";

const TXT = JSON.parse(readFileSync(new URL("../../../docs/storyboard/text.js", import.meta.url), "utf8").replace(/^window\.TXT=/, "").replace(/;\s*$/, ""));
const clean = (s) => s.replace(/[<>&]/g, " ");
const RISK = clean(TXT.risk.slice(TXT.risk.indexOf(". ") + 2));
const NOTE = clean(TXT.note);

export const FILINGS = [
  ["FY2025", "0001628280-26-004357"], ["FY2024", "0000012927-25-000015"], ["FY2023", "0000012927-24-000010"],
  ["FY2022", "0000012927-23-000007"], ["FY2021", "0000012927-22-000010"],
];
const CHRONO = [...FILINGS].reverse(); // FY2021 … FY2025, left to right

// The Boeing FY2024 risk-factor sentence (gone from FY2025) and the FY2025 Note 23 text, verbatim.
const SENT = ["Multiple legal actions were initiated", "as a result of the January 5, 2024,", "Alaska Airlines Flight 1282 accident."];
const NOTE_LEAD = "In addition, securities lawsuits are pending, including a motion for class certification on a federal securities class action before the U.S. District Court for the Northern District of Illinois.";
const NOTE_KEY = "Multiple investigations and legal actions, including securities lawsuits, were also initiated as a result of the January 2024 737-9 door plug accident.";
const NOTE_TAIL = "Given the status of these legal actions and investigations, we cannot reasonably estimate a range of loss…";
// strip word → Note 23 key word (the words the two sentences share); the rest fall away
const MAP = { 0: 0, 1: 3, 2: 4, 3: 8, 4: 10, 5: 11, 6: 12, 7: 13, 8: 14, 9: 15, 10: 16, 12: 17, 17: 21 };
const FALL = [11, 13, 14, 15, 16];

// ---------- shared geometry (frame px) ----------
// s01's page in its final pose; the struck sentence is a paragraph inside it. Its text is 21 px (line-height 1.55).
const PG = { x: 680, y: 135, w: 560, h: 720, pad: 70, sentY: 304, fs: 21 };
const K = 3.9;                          // hook magnification: the page fills the frame, the sentence is 82 px
const HOOK = { bx: 250, by: 354, cx: 960, cy: 500 }; // page point (bx, by) sits at frame (cx, cy) in the hook
const PDRIFT = { t0: 4.75, t1: 6.55, dy: -6 };      // the page's slow drift before the lift
const LIFT = 6.2;
// s03's page and the hairline where the paragraph was taken out
const P3 = { x: 660, y: 125, w: 600, h: 740, scar: 380 };
const LINE0 = { x1: P3.x + 30, x2: P3.x + P3.w - 30, y: P3.y + P3.scar - 1.5 };
// the Elide lockup: mark (MARK_D, 27 × 15 units) at scale M, wordmark beside it
const M = 9, MARK_X = 650, MARK_Y = 434;
const STEM = { x1: MARK_X + 2 * M, x2: MARK_X + 12 * M, y: MARK_Y + 14 * M };
const LOOP_C = [MARK_X + 17.5 * M, MARK_Y + 7.5 * M];
const LOCK_END = { scale: 0.36, y: -322 }; // the lockup's pose as the header over the input (origin 960 505)
// s05's real UI fragment: 984 × 412 px cut from the 2× capture, shown 1200 px wide
const FR = { x: 360, y: 300, s: 1200 / 984 };
const fx = (x) => +(FR.x + x * FR.s).toFixed(1), fy = (y) => +(FR.y + y * FR.s).toFixed(1), fs = (v) => +(v * FR.s).toFixed(1);
const BTN = { x: fx(660), y: fy(84), w: fs(296), h: fs(96) };
const BTN_C = [+(BTN.x + BTN.w / 2).toFixed(1), +(BTN.y + BTN.h / 2).toFixed(1)];
// 10-K covers: landing poses (s06), the stack (s06 end → s07 → s08)
const CARD = { w: 270, h: 370 };
const land = (i) => ({ cx: 960 + (i - 2) * 300, cy: 552 + (i - 2) ** 2 * 8, rot: (i - 2) * 2.6 });
const STACK_ROT = [-4, 3, -2, 1.5, 0];
const stackPose = (i) => ({ cx: 960 - (4 - i) * 6, cy: 520 + (4 - i) * 6, rot: STACK_ROT[i] });

const wordsHtml = (line, cls = "") => line.split(" ").map((w) => `<span class="w${cls}"><span class="wi">${w}</span></span>`).join(" ");
const sentHtml = (p) => SENT.map((l, i) => `<div class="ln"><span class="lw">${wordsHtml(l, ` ${p}-sw`)}<i class="st ${p}-st"></i></span></div>`).join("");
// the sentence's type, shared by s01 (21 px) and s02 (34 px) so the two lay out identically
const SENT_CSS = (sel) => `
$ ${sel} { font-family: "Spectral", serif; font-weight: 300; line-height: 1.55; color: ${C.ink}; white-space: nowrap; }
$ ${sel} .ln { position: relative; height: 1.55em; }
$ ${sel} .lw { position: relative; display: inline-block; }
$ ${sel} .w { display: inline-block; vertical-align: top; overflow: hidden; padding-bottom: .12em; margin-bottom: -.12em; }
$ ${sel} .wi { display: inline-block; }
$ ${sel} .st { position: absolute; left: -.1em; right: -.1em; top: .83em; height: .1em; background: ${C.crimson}; transform-origin: 0 50%; border-radius: .05em; }`;

const LOCKUP = (p) => `
<div id="${p}-lock" class="abs" style="left:0; top:0; width:1920px; height:1080px;">
  <svg class="abs" style="left:0; top:0;" width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
    <g transform="translate(${MARK_X} ${MARK_Y}) scale(${M})"><path class="${p}-mark" d="${MARK_D}" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>
  </svg>
  <div class="abs" id="${p}-wmask" style="left:${MARK_X + 27 * M + 30}px; top:${STEM.y - 150}px; width:440px; height:190px; overflow:hidden;">
    <p class="abs h" id="${p}-word" style="left:0; top:14px; font-size:150px; color:#fff; letter-spacing:-0.035em; line-height:1;">Elide</p>
  </div>
</div>`;

const COVER = (fy, acc, p, i) => `
<div class="cover" id="${p}-c${i}" data-layout-allow-overlap>
  <div class="cv-top mono"><span>FORM 10-K</span><span>SEC EDGAR</span></div>
  <p class="cv-co">The Boeing Company</p>
  <p class="cv-sub serif">Annual report</p>
  <p class="cv-fy">${fy}</p>
  <p class="cv-end mono">Fiscal year ended Dec 31, ${fy.slice(2)}</p>
  <p class="cv-acc mono" id="${p}-a${i}">${acc}</p>
</div>`;
const COVER_CSS = `
$ .cover { position: absolute; left: 0; top: 0; width: ${CARD.w}px; height: ${CARD.h}px; background: #fff; border-radius: 6px; box-shadow: 0 1px 0 rgba(10,16,32,.06), 0 18px 40px -24px rgba(10,16,32,.45); padding: 22px 24px; transform-origin: 50% 50%; }
$ .cv-top { display: flex; justify-content: space-between; font-size: 13px; letter-spacing: .08em; color: ${C.muted}; padding-bottom: 10px; border-bottom: 1px solid ${C.line}; margin: 0; }
$ .cv-co { margin: 22px 0 0; font-weight: 600; font-size: 22px; letter-spacing: -0.02em; color: ${C.ink}; }
$ .cv-sub { margin: 4px 0 0; font-style: italic; font-size: 22px; color: ${C.muted}; }
$ .cv-fy { margin: 50px 0 0; font-weight: 600; font-size: 60px; letter-spacing: -0.04em; line-height: 1; color: ${C.cobalt}; }
$ .cv-end { margin: 12px 0 0; font-size: 13px; color: ${C.muted}; }
$ .cv-acc { position: absolute; left: 24px; bottom: 22px; margin: 0; font-size: 13px; color: ${C.ink}; padding-top: 10px; border-top: 1px solid ${C.line}; width: ${CARD.w - 48}px; min-height: 18px; }`;
const coverSet = (p, i, pose) => `tl.set("#${p}-c${i}", { x: ${pose.cx - CARD.w / 2}, y: ${pose.cy - CARD.h / 2}, rotation: ${pose.rot}, scale: 1 }, 0);`;

// 14 pages fanned behind the stack (s07): the items, then the notes
const FAN = ["Item 1", "Item 1A", "Item 1B", "Item 1C", "Item 2", "Item 3", "Item 7", "Item 8", "Note 2", "Note 5", "Note 11", "Note 15", "Note 18", "Note 23"];
const fanAngle = (k) => (k < 7 ? -66 + k * 9.43 : 9.43 + (k - 7) * 9.43);

export const A = [
  // 01 · HOOK. A white page fills the frame; the real sentence typesets itself, the redline strikes it on
  // "dropped", and the camera pulls back until the white field is one 10-K page on cobalt.
  {
    id: "s01",
    css: `
$ #s01-pw { position: absolute; inset: 0; }
$ #s01-page { position: absolute; left: ${PG.x}px; top: ${PG.y}px; width: ${PG.w}px; height: ${PG.h}px; background: #fff; overflow: hidden; transform-origin: 0 0; box-shadow: 0 50px 90px -50px rgba(4,10,48,.7); }
$ .pg-head { position: absolute; left: ${PG.pad}px; right: ${PG.pad}px; top: 40px; display: flex; justify-content: space-between; font-family: "IBM Plex Mono", monospace; font-size: 10px; letter-spacing: .08em; color: ${C.muted}; padding-bottom: 8px; border-bottom: 1px solid ${C.line}; }
$ .pg-h { position: absolute; left: ${PG.pad}px; top: 82px; margin: 0; font-family: "Spectral", serif; font-weight: 400; font-size: 21px; color: ${C.ink}; }
$ .pg-t { position: absolute; left: ${PG.pad}px; width: ${PG.w - 2 * PG.pad}px; margin: 0; overflow: hidden; font-family: "Spectral", serif; font-weight: 300; font-size: ${PG.fs}px; line-height: 1.55; color: rgba(10,16,32,.36); text-align: justify; hyphens: auto; }
$ #s01-p1 { top: 136px; height: 163px; }
$ #s01-p3 { top: 418px; height: 228px; }
$ #s01-sent { position: absolute; left: ${PG.pad}px; top: ${PG.sentY}px; font-size: ${PG.fs}px; }
$ .pg-foot { position: absolute; left: ${PG.pad}px; right: ${PG.pad}px; bottom: 30px; display: flex; justify-content: space-between; font-family: "IBM Plex Mono", monospace; font-size: 10px; letter-spacing: .06em; color: ${C.muted}; padding-top: 8px; border-top: 1px solid ${C.line}; }
$ .pg-foot b { font-weight: 400; color: ${C.crimson}; }
$ #s01-kick { left: 258px; top: 252px; font-size: 24px; letter-spacing: .06em; color: ${C.muted}; }
$ #s01-tag { left: 258px; top: 720px; font-size: 24px; letter-spacing: .06em; color: ${C.crimson}; }
${SENT_CSS("#s01-sent")}`,
    html: `
<div id="s01-pw" data-layout-allow-overlap><div id="s01-page" data-layout-allow-overlap>
  <div class="pg-head" id="s01-head"><span>THE BOEING COMPANY</span><span>FORM 10-K</span></div>
  <p class="pg-h" id="s01-h">Item 1A. Risk Factors</p>
  <p class="pg-t" id="s01-p1">${RISK.slice(0, 420)}</p>
  <div id="s01-sent">${sentHtml("s01")}</div>
  <p class="pg-t" id="s01-p3">${RISK.slice(420, 1300)}</p>
  <div class="pg-foot" id="s01-foot"><span>Item 1A · redline</span><span>FY2024 → <b>FY2025</b></span></div>
</div></div>
<p class="abs mono" id="s01-kick">BOEING · ANNUAL REPORT · ITEM 1A RISK FACTORS</p>
<p class="abs mono" id="s01-tag">GONE FROM THE FY2025 10-K</p>`,
    js: `
const HK = { x: ${HOOK.cx - HOOK.bx * K - PG.x}, y: ${HOOK.cy - HOOK.by * K - PG.y}, scale: ${K} };
tl.set("#s01-page", { transformOrigin: "0 0" }, 0);
tl.fromTo("#s01-page", HK, { x: 0, y: 0, scale: 1, duration: 1.1, ease: "power3.inOut" }, 2.98);
// a breath of drift in the hook, then the page settles and floats up a few px before the lift
tl.fromTo("#s01-cam", { scale: 1, transformOrigin: "960px 500px" }, { scale: 1.022, duration: 2.98, ease: "sine.inOut" }, 0);
tl.to("#s01-cam", { scale: 1, duration: 1.1, ease: "power3.inOut" }, 2.98);
tl.fromTo("#s01-pw", { y: 0 }, { y: ${PDRIFT.dy}, duration: ${PDRIFT.t1 - PDRIFT.t0}, ease: "none" }, ${PDRIFT.t0});
// typesetting: each word rises through its own line mask
tl.set("#s01-kick", { opacity: 1 }, 0);
$$("#s01-sent .wi").forEach((w, i) => tl.fromTo(w, { yPercent: 112 }, { yPercent: 0, duration: 0.55, ease: "power3.out" }, 0.3 + i * 0.095));
// the redline, on "dropped" (2.50): one stroke a line, the words greying as it passes
$$(".s01-st").forEach((st, i) => {
  tl.fromTo(st, { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power2.inOut" }, at(2.5) + i * 0.12);
  tl.to(st.parentNode.querySelectorAll(".wi"), { color: "rgba(10,16,32,.42)", duration: 0.25, ease: "none" }, at(2.56) + i * 0.12);
});
tl.fromTo("#s01-tag", { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.3, ease: "power3.out" }, at(2.6));
tl.to(["#s01-kick", "#s01-tag"], { opacity: 0, y: 30, duration: 0.25, ease: "power1.in" }, 3.0);
// the rest of the page arrives once it fits the frame
tl.fromTo(["#s01-head", "#s01-h"], { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power1.out" }, 3.72);
tl.fromTo(["#s01-p1", "#s01-p3"], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.08 }, 3.78);
tl.fromTo("#s01-foot", { opacity: 0 }, { opacity: 1, duration: 0.4 }, at(4.74));
// the lift (s02 takes the sentence at ${LIFT}): the paragraph below closes the gap, then the page sinks away
tl.set("#s01-sent", { opacity: 0 }, at(${LIFT}));
tl.to("#s01-p3", { y: -114, duration: 0.45, ease: "power3.inOut" }, at(6.3));
tl.to("#s01-pw", { y: 1150, duration: 0.45, ease: "power3.in" }, at(6.55));`,
  },

  // 02 · The struck paragraph lifts out of the page and floats; on "didn't go away" it drops into the
  // FY2025 Note 23 page, and the words the two sentences share fly into their own places there.
  {
    id: "s02",
    async: true,
    css: `
$ #s02-strip { position: absolute; left: 0; top: 0; background: #fff; padding: 22px; transform-origin: 0 0; border-radius: 3px; }
$ #s02-sx { position: relative; font-size: 34px; }
${SENT_CSS("#s02-sx")}
$ #s02-tagf { left: 0; right: 0; top: 128px; text-align: center; font-size: 22px; letter-spacing: .08em; color: ${C.pale}; }
$ #s02-note { position: absolute; left: 210px; top: 225px; width: 1500px; height: 440px; background: #fff; box-shadow: 0 50px 90px -50px rgba(4,10,48,.7); transform-origin: 50% 50%; }
$ #s02-nh { position: absolute; left: 70px; right: 70px; top: 38px; display: flex; justify-content: space-between; font-family: "IBM Plex Mono", monospace; font-size: 19px; letter-spacing: .06em; color: ${C.muted}; padding-bottom: 14px; border-bottom: 1px solid ${C.line}; }
$ #s02-same { position: relative; }
$ #s02-sameu { position: absolute; left: 0; right: 0; bottom: -6px; height: 3px; background: ${C.cobalt}; transform-origin: 0 50%; }
$ #s02-np { position: absolute; left: 70px; top: 112px; width: 1360px; margin: 0; font-family: "Spectral", serif; font-weight: 300; font-size: 34px; line-height: 1.55; color: ${C.ink}; }
$ #s02-np .w { display: inline-block; vertical-align: top; padding-bottom: .12em; margin-bottom: -.12em; }
$ #s02-np .g { color: rgba(10,16,32,.4); }
$ .s02-hl { position: absolute; height: 46px; background: ${C.amber}; transform-origin: 0 50%; border-radius: 2px; }
$ #s02-hls { position: absolute; left: 70px; top: 112px; width: 1360px; height: 400px; }
$ .fly { position: absolute; left: 0; top: 0; font-family: "Spectral", serif; font-weight: 300; font-size: 34px; line-height: 1.55; color: ${C.ink}; white-space: nowrap; }
$ .fly .w { display: inline-block; vertical-align: top; padding-bottom: .12em; margin-bottom: -.12em; }`,
    html: `
<p class="abs mono" id="s02-tagf">ITEM 1A · PRINTED IN THE FY2024 10-K · GONE FROM FY2025</p>
<div id="s02-note">
  <div id="s02-nh"><span>NOTE 23 · LEGAL PROCEEDINGS</span><span id="s02-same">THE BOEING COMPANY · FY2025 10-K<i id="s02-sameu" class="abs"></i></span></div>
  <div id="s02-hls"></div>
  <p id="s02-np">${NOTE_LEAD.split(" ").map((w) => `<span class="w g s02-gw">${w}</span>`).join(" ")} ${NOTE_KEY.split(" ").map((w, j) => `<span class="w" id="s02-k${j}">${w}</span>`).join(" ")} ${NOTE_TAIL.split(" ").map((w) => `<span class="w g s02-gw">${w}</span>`).join(" ")}</p>
</div>
<div id="s02-strip"><div id="s02-sr"><div id="s02-sx">${sentHtml("s02")}</div></div></div>
${SENT.join(" ").split(" ").map((w, i) => `<span class="fly" id="s02-f${i}"><span class="w"><span class="wi">${w}</span></span></span>`).join("\n")}`,
    js: `
const P = 22, s0 = ${PG.fs} / 34, sF = 2.2;
const strip = $("#s02-strip"), note = $("#s02-note");
const sw = $$(".s02-sw");
// layout offsets (transform-free) of every word, relative to the cam, measured on the probe clone
const PR = probe(), Q = (q) => PR.querySelector(q);
const sx = Q("#s02-sx"), cam = Q("#s02-cam"), psw = Array.from(PR.querySelectorAll(".s02-sw"));
const off = (el, stop) => { let x = 0, y = 0; while (el && el !== stop) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; } return [x, y]; };
const W = sx.offsetWidth, H = sx.offsetHeight;
const drift = ${PDRIFT.dy} * (${LIFT} - ${PDRIFT.t0}) / (${PDRIFT.t1} - ${PDRIFT.t0});
const POSE0 = { x: ${PG.x + PG.pad} - P * s0, y: ${PG.y + PG.sentY} + drift - P * s0, scale: s0 };
const POSEF = { x: 960 - (W / 2 + P) * sF, y: 420 - (H / 2 + P) * sF, scale: sF };
// landing: the strip's first line sits on the Note 23 line that holds the start of the key sentence
const [npx, npy] = off(Q("#s02-np"), cam);
const [k0x, k0y] = off(Q("#s02-k0"), cam);
const POSEL = { x: npx - P, y: k0y - P, scale: 1 };
tl.set(strip, { ...POSE0, opacity: 1 }, 0);
tl.set("#s02-cam", { transformOrigin: "960px 470px" }, 0);
// the lift
tl.fromTo(strip, { boxShadow: "0 0px 0px -20px rgba(4,10,48,0)" }, { boxShadow: "0 40px 70px -34px rgba(4,10,48,.75)", duration: 0.4, ease: "power2.out" }, 0);
tl.to(strip, { ...POSEF, duration: 1.15, ease: "power3.inOut" }, 0);
tl.fromTo("#s02-tagf", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, at(7.0));
tl.fromTo("#s02-sr", { rotation: 0, y: 0 }, { rotation: 0.5, y: -10, duration: at(12.2) - 1.15, ease: "sine.inOut" }, 1.15);
tl.to("#s02-sr", { rotation: 0, y: 0, duration: 0.5, ease: "power2.inOut" }, at(12.2));
// the words the voice names come up to full ink, still struck
const lit = (ids, t) => tl.to(ids.map((i) => sw[i].querySelector(".wi")), { color: "${C.ink}", duration: 0.3, ease: "power1.out", stagger: 0.1 }, at(t));
tl.set(sw.map((w) => w.querySelector(".wi")), { color: "rgba(10,16,32,.42)" }, 0);
lit([1, 2], 6.82); lit([13, 14], 8.1); lit([15, 16], 9.06); lit([17], 9.86);
// "Those lawsuits didn't go away": the strike peels off, every word back to full ink
tl.fromTo(".s02-st", { scaleX: 1, transformOrigin: "100% 50%" }, { scaleX: 0, duration: 0.35, ease: "power2.inOut", stagger: 0.08 }, at(11.38));
tl.to(sw.map((w) => w.querySelector(".wi")), { color: "${C.ink}", duration: 0.3 }, at(11.5));
tl.to("#s02-tagf", { opacity: 0, duration: 0.3 }, at(11.4));
// the drop: a small lift, then it falls into the Note 23 page rising to meet it
tl.to(strip, { y: POSEF.y - 26, duration: 0.2, ease: "power2.out" }, at(12.2));
tl.to(strip, { ...POSEL, duration: 0.6, ease: "power2.in" }, at(12.4));
tl.to(strip, { boxShadow: "0 0px 0px -20px rgba(4,10,48,0)", duration: 0.3 }, at(12.7));
tl.fromTo(note, { y: 980 }, { y: 0, duration: 0.85, ease: "power3.out" }, at(12.12));
// on the page: the key sentence's own words show, the shared ones are gaps, the rest waits
const MAP = ${JSON.stringify(MAP)}, FALL = ${JSON.stringify(FALL)};
Object.values(MAP).forEach((j) => tl.set("#s02-k" + j, { opacity: 0 }, 0));
tl.set(".s02-gw", { opacity: 0 }, 0);
// at landing the strip hands its words to the flyers (identical positions), and they travel
$$(".fly").forEach((f) => tl.set(f, { opacity: 0 }, 0));
const T0 = at(13.0);
sw.forEach((w, i) => {
  const [wx, wy] = off(psw[i], sx);
  const f = $("#s02-f" + i);
  const sx0 = POSEL.x + P + wx, sy0 = POSEL.y + P + wy;
  tl.set(f, { x: sx0, y: sy0, opacity: 1 }, T0);
  if (i in MAP) {
    const k = $("#s02-k" + MAP[i]);
    const [tx, ty] = off(Q("#s02-k" + MAP[i]), cam);
    const order = Object.keys(MAP).indexOf(String(i));
    const t = T0 + 0.05 + order * 0.05;
    tl.to(f, { x: tx, duration: 0.7, ease: "power3.inOut" }, t);
    tl.to(f, { y: ty, duration: 0.7, ease: "power2.inOut" }, t);
    tl.set(f, { opacity: 0 }, t + 0.7);
    tl.set(k, { opacity: 1 }, t + 0.7);
  } else {
    const n = FALL.indexOf(i);
    tl.to(f, { y: sy0 + 620, rotation: [-14, 9, -6, 12, -9][n], duration: 0.85, ease: "power2.in" }, T0 + 0.08 + n * 0.04);
    tl.to(f, { opacity: 0, duration: 0.3, ease: "power1.in" }, T0 + 0.6 + n * 0.04);
  }
});
tl.set(strip, { opacity: 0 }, T0);
tl.to(".s02-gw", { opacity: 1, duration: 0.6, ease: "power1.out" }, at(13.95));
// the amber highlight finds the same sentence, a line at a time, on "Note 23"
const lines = [];
for (let j = 0; j < ${NOTE_KEY.split(" ").length}; j++) {
  const k = Q("#s02-k" + j);
  const L = lines.find((l) => Math.abs(l.y - k.offsetTop) < 4);
  if (L) L.r = k.offsetLeft + k.offsetWidth; else lines.push({ y: k.offsetTop, l: k.offsetLeft, r: k.offsetLeft + k.offsetWidth });
}
const hls = $("#s02-hls");
lines.forEach((L, i) => {
  const d = document.createElement("i");
  d.className = "s02-hl";
  d.style.left = (L.l - 6) + "px"; d.style.top = (L.y + 4) + "px"; d.style.width = (L.r - L.l + 12) + "px";
  hls.appendChild(d);
  tl.fromTo(d, { scaleX: 0 }, { scaleX: 1, duration: 0.34, ease: "power2.inOut" }, at(14.9) + i * 0.3);
});
// "of the same filing": the header's filing name is underlined, then the page turns over
PR.remove();
tl.fromTo("#s02-sameu", { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power2.out" }, at(16.1));
tl.fromTo("#s02-cam", { scale: 1 }, { scale: 1.025, duration: at(16.85) - at(13.0), ease: "sine.inOut" }, at(13.0));
tl.fromTo(note, { rotationY: 0, transformPerspective: 1800 }, { rotationY: 90, duration: 0.3, ease: "power2.in", immediateRender: false }, at(16.85));
tl.set(note, { opacity: 0 }, at(17.16));`,
  },

  // 03 · The back of the turned page: the latest Item 1A, whole. A reading rule scans it and finds nothing
  // missing; on "never" it stops at a hairline, on "taken out" the page splits open there.
  {
    id: "s03",
    css: `
$ #s03-pg { position: absolute; left: ${P3.x}px; top: ${P3.y}px; width: ${P3.w}px; height: ${P3.h}px; transform-origin: 50% 50%; }
$ #s03-shadow { position: absolute; inset: 0; box-shadow: 0 50px 90px -50px rgba(4,10,48,.7); background: #fff; }
$ .half { position: absolute; inset: 0; background: #fff; }
$ #s03-top { clip-path: inset(0px 0px ${P3.h - P3.scar}px 0px); }
$ #s03-bot { clip-path: inset(${P3.scar}px 0px 0px 0px); }
$ .p3-head { position: absolute; left: 44px; right: 44px; top: 34px; display: flex; justify-content: space-between; font-family: "IBM Plex Mono", monospace; font-size: 12px; letter-spacing: .07em; color: ${C.muted}; padding-bottom: 9px; border-bottom: 1px solid ${C.line}; }
$ .p3-h { position: absolute; left: 44px; top: 74px; margin: 0; font-family: "Spectral", serif; font-weight: 400; font-size: 24px; color: ${C.ink}; }
$ .p3-t { position: absolute; left: 44px; width: ${P3.w - 88}px; margin: 0; overflow: hidden; font-family: "Spectral", serif; font-weight: 300; font-size: 15.5px; line-height: 23px; color: rgba(10,16,32,.5); text-align: justify; hyphens: auto; }
$ .p3-a { top: 124px; height: 230px; }
$ .p3-b { top: ${P3.scar + 18}px; height: ${P3.h - P3.scar - 70}px; }
$ .p3-foot { position: absolute; left: 44px; right: 44px; bottom: 26px; font-family: "IBM Plex Mono", monospace; font-size: 11px; letter-spacing: .06em; color: ${C.muted}; padding-top: 8px; border-top: 1px solid ${C.line}; }
$ #s03-read { position: absolute; left: 0; top: 104px; width: ${P3.w}px; height: ${P3.scar - 104}px; background: rgba(30,60,200,.07); transform-origin: 50% 0; }
$ #s03-rtag { left: ${P3.x + P3.w + 26}px; top: 0; font-size: 20px; letter-spacing: .06em; color: #fff; white-space: nowrap; }`,
    html: `
<div id="s03-pg" data-layout-allow-overlap>
  <div id="s03-shadow"></div>
${["top", "bot"].map((h) => `  <div class="half" id="s03-${h}">
    <div class="p3-head"><span>THE BOEING COMPANY · FY2025 10-K</span><span>FILED JAN 30, 2026</span></div>
    <p class="p3-h">Item 1A. Risk Factors</p>
    <p class="p3-t p3-a">${RISK.slice(1300, 2300)}</p>
    <p class="p3-t p3-b">${RISK.slice(2300, 3600)}</p>
    <div class="p3-foot">Item 1A · the latest report</div>
${h === "top" ? `    <div id="s03-read"></div>` : ""}
  </div>`).join("\n")}
</div>
<svg class="abs" style="left:0; top:0;" width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
  <line id="s03-rule" x1="${LINE0.x1}" x2="${LINE0.x2}" y1="${P3.y + 104}" y2="${P3.y + 104}" stroke="${C.cobalt}" stroke-width="3" stroke-linecap="round"/>
</svg>
<p class="abs mono" id="s03-rtag">READING · FY2025 ONLY</p>`,
    js: `
// the flip's second half: this page swings in from edge-on
tl.set("#s03-pg", { opacity: 0 }, 0);
tl.set("#s03-pg", { opacity: 1 }, at(17.15));
tl.fromTo("#s03-pg", { rotationY: -90, transformPerspective: 1800 }, { rotationY: 0, duration: 0.38, ease: "power2.out" }, at(17.15));
tl.fromTo("#s03-cam", { scale: 1.02, transformOrigin: "960px 500px" }, { scale: 1, duration: at(20.8), ease: "sine.out" }, 0);
// the reading rule scans the latest report: it all reads as complete
tl.set(["#s03-rule", "#s03-rtag", "#s03-read"], { opacity: 0 }, 0);
tl.to(["#s03-rule", "#s03-rtag"], { opacity: 1, duration: 0.2 }, at(17.78));
tl.set("#s03-read", { opacity: 1 }, at(17.86));
const Y0 = ${P3.y + 104}, Y1 = ${LINE0.y};
tl.fromTo("#s03-rule", { attr: { y1: Y0, y2: Y0 } }, { attr: { y1: Y1, y2: Y1 }, duration: at(19.78) - at(17.86), ease: "power1.inOut" }, at(17.86));
tl.fromTo("#s03-rtag", { y: Y0 - 12 }, { y: Y1 - 12, duration: at(19.78) - at(17.86), ease: "power1.inOut" }, at(17.86));
tl.fromTo("#s03-read", { scaleY: 0 }, { scaleY: 1, duration: at(19.78) - at(17.86), ease: "power1.inOut" }, at(17.86));
// "never": it stops on a hairline; the line turns crimson
tl.fromTo("#s03-rule", { stroke: "${C.cobalt}" }, { stroke: "${C.crimson}", duration: 0.3, ease: "none" }, at(20.15));
tl.to("#s03-rtag", { opacity: 0, duration: 0.25 }, at(20.3));
// "taken out": the page splits open at that line
tl.to("#s03-shadow", { opacity: 0, duration: 0.15 }, at(20.74));
tl.to("#s03-rule", { stroke: "#ffffff", duration: 0.45, ease: "power1.inOut" }, at(20.8));
tl.to("#s03-top", { y: -74, duration: 0.45, ease: "power3.out" }, at(20.78));
tl.to("#s03-bot", { y: 74, duration: 0.45, ease: "power3.out" }, at(20.78));
// the halves leave the frame; the line stays (s04 takes it at 22.0)
tl.to("#s03-top", { y: -1100, duration: 0.5, ease: "power3.in" }, at(21.85));
tl.to("#s03-bot", { y: 1100, duration: 0.5, ease: "power3.in" }, at(21.85));
tl.set("#s03-rule", { opacity: 0 }, at(22.03));`,
  },

  // 04 · "so we built Elide": the gap's line turns white and loops back on itself into the mark; the name
  // slides out from behind it and one ring echoes off the loop.
  {
    id: "s04",
    css: `
$ #s04-ring { left: ${LOOP_C[0] - 60}px; top: ${LOOP_C[1] - 60}px; width: 120px; height: 120px; border-radius: 50%; border: 2px solid rgba(255,255,255,.7); }`,
    html: `
<div id="s04-g" class="abs" style="left:0; top:0; width:1920px; height:1080px;">
<div class="abs" id="s04-ring"></div>
${LOCKUP("s04")}
<svg class="abs" style="left:0; top:0;" width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
  <line id="s04-line" x1="${LINE0.x1}" x2="${LINE0.x2}" y1="${LINE0.y}" y2="${LINE0.y}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
</svg>
</div>`,
    js: `
tl.set("#s04-g", { transformOrigin: "960px 505px" }, 0);
// the line docks as the mark's stem: shorter, thicker, white
tl.to("#s04-line", { attr: { x1: ${STEM.x1}, x2: ${STEM.x2}, y1: ${STEM.y}, y2: ${STEM.y}, "stroke-width": ${2.2 * M} }, duration: 0.6, ease: "power3.inOut" }, 0.05);
draw(".s04-mark", 22.5, 0.6, "power2.inOut");
tl.set("#s04-line", { opacity: 0 }, at(23.12));
// the name slides out from behind the mark on "Elide"
tl.fromTo("#s04-word", { x: -430 }, { x: 0, duration: 0.6, ease: "power4.out" }, at(23.08));
tl.fromTo("#s04-ring", { scale: 0.6, opacity: 0 }, { keyframes: [ { scale: 1.4, opacity: 0.8, duration: 0.12, ease: "power1.out" }, { scale: 9, opacity: 0, duration: 1.1, ease: "power2.out" } ] }, at(23.1));
// hold with a slow drift, then up and small: the header over the input
tl.fromTo("#s04-g", { scale: 1 }, { scale: 1.03, duration: at(24.8) - at(23.2), ease: "sine.inOut" }, at(23.2));
tl.to("#s04-g", { scale: ${LOCK_END.scale}, y: ${LOCK_END.y}, duration: 0.6, ease: "power3.inOut" }, at(24.8));
tl.set("#s04-g", { opacity: 0 }, at(25.42));`,
  },

  // 05 · The real ticker input, cut whole from the 2× capture. "BA" types in with the capture's own glyphs,
  // a white stroke sweeps the suggested tickers, the cursor presses Run the audit, and a disc grows from it.
  {
    id: "s05",
    css: `
$ #s05-frag { position: absolute; left: ${FR.x}px; top: ${FR.y}px; width: ${fs(984)}px; height: ${fs(412)}px; }
$ #s05-frag img, $ .s05-cut img { position: absolute; left: 0; top: 0; width: ${fs(984)}px; display: block; }
$ .s05-cut { position: absolute; overflow: hidden; }
$ #s05-white { left: ${fx(58)}px; top: ${fy(108)}px; width: ${fs(140)}px; height: ${fs(46)}px; background: #fff; }
$ #s05-caret { left: 0; top: ${fy(113)}px; width: 3px; height: ${fs(38)}px; background: ${C.ink}; }
$ #s05-bwhite { left: ${BTN.x}px; top: ${BTN.y}px; width: ${BTN.w}px; height: ${BTN.h}px; border-radius: ${BTN.h / 2}px; background: #fff; }
$ #s05-btn { left: ${BTN.x}px; top: ${BTN.y}px; width: ${BTN.w}px; height: ${BTN.h}px; border-radius: ${BTN.h / 2}px; transform-origin: 50% 50%; }
$ #s05-disc { left: ${BTN_C[0] - 1500}px; top: ${BTN_C[1] - 1500}px; width: 3000px; height: 3000px; border-radius: 50%; background: ${C.surface}; }`,
    html: `
${LOCKUP("s05")}
<div id="s05-frag"><img src="assets/ui/frag-empty.png" alt="Elide's ticker input, focused, with the placeholder NVDA" /></div>
<div class="abs" id="s05-white"></div>
<div class="s05-cut" id="s05-b" style="left:${fx(60)}px; top:${fy(110)}px; width:${fs(30)}px; height:${fs(44)}px;"><img src="assets/ui/frag-ba.png" style="left:${-fs(60)}px; top:${-fs(110)}px;" alt="" /></div>
<div class="s05-cut" id="s05-a" style="left:${fx(90)}px; top:${fy(110)}px; width:${fs(32)}px; height:${fs(44)}px;"><img src="assets/ui/frag-ba.png" style="left:${-fs(90)}px; top:${-fs(110)}px;" alt="" /></div>
<div class="s05-cut" id="s05-u" style="left:${fx(100)}px; top:${fy(380)}px; width:${fs(56)}px; height:${fs(16)}px;"><img src="assets/ui/frag-ba.png" style="left:${-fs(100)}px; top:${-fs(380)}px;" alt="" /></div>
<div class="abs" id="s05-caret"></div>
<div class="abs" id="s05-bwhite"></div>
<div class="s05-cut" id="s05-btn"><img src="assets/ui/frag-empty.png" style="left:${-fs(660)}px; top:${-fs(84)}px;" alt="" /></div>
<svg class="abs" style="left:0; top:0;" width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
  <path id="s05-sweep" d="M${fx(104)} ${fy(401)} H${fx(552)}" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
</svg>
${CURSOR("s05-cursor", BTN_C[0], BTN_C[1], 46)}
<div class="abs" id="s05-disc"></div>`,
    js: `
// the lockup arrives from beat 04 in its header pose
tl.set("#s05-lock", { transformOrigin: "960px 505px", scale: ${LOCK_END.scale}, y: ${LOCK_END.y}, opacity: 0 }, 0);
tl.set("#s05-lock", { opacity: 1 }, at(25.42));
// the fragment rises in whole, revealed from its top edge
tl.fromTo("#s05-frag", { y: 70, clipPath: "inset(0px 0px 100% 0px)" }, { y: 0, clipPath: "inset(0px 0px 0% 0px)", duration: 0.65, ease: "power3.out" }, at(24.95));
tl.fromTo("#s05-cam", { scale: 1.0, transformOrigin: "960px 540px" }, { scale: 1.025, duration: at(27.4) - at(25.45), ease: "sine.inOut" }, at(25.45));
// typing: B on "type", A after it, in the capture's own glyphs; the caret leads
const caretX = [${fx(64)}, ${fx(89)}, ${fx(121)}];
tl.set(["#s05-white", "#s05-b", "#s05-a", "#s05-u", "#s05-btn"], { opacity: 0 }, 0);
tl.set("#s05-btn", { opacity: 1 }, at(27.3));
tl.set("#s05-caret", { x: caretX[0], opacity: 0 }, 0);
tl.set("#s05-caret", { opacity: 1 }, at(25.35));
tl.set(["#s05-white", "#s05-b"], { opacity: 1 }, at(25.3));
tl.set("#s05-caret", { x: caretX[1] }, at(25.3));
tl.set(["#s05-a", "#s05-u"], { opacity: 1 }, at(25.5));
tl.set("#s05-caret", { x: caretX[2] }, at(25.5));
blink("#s05-caret", 25.9, 27.4, 0.45);
// "any US ticker": a white stroke runs under the suggested tickers and on out
const sw = $("#s05-sweep"); prep(sw);
tl.set(sw, { opacity: 0 }, 0);
tl.set(sw, { opacity: 1 }, at(26.15));
tl.fromTo(sw, { strokeDashoffset: 1.001 }, { strokeDashoffset: 0, duration: 0.5, ease: "power2.inOut" }, at(26.15));
tl.to(sw, { strokeDashoffset: -1.001, duration: 0.4, ease: "power2.in" }, at(26.75));
// the cursor finds Run the audit and presses it on "Elide"
tl.fromTo("#s05-cursor", { x: 260, y: 330, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.85, ease: "power2.out" }, at(26.45));
tl.to("#s05-cursor", { keyframes: [ { scale: 0.86, duration: 0.08, ease: "power2.in" }, { scale: 1, duration: 0.3, ease: "power2.out" } ], transformOrigin: "0 0" }, at(27.38));
tl.set("#s05-bwhite", { opacity: 0 }, 0);
tl.set("#s05-bwhite", { opacity: 1 }, at(27.38));
tl.to("#s05-btn", { keyframes: [ { scaleX: 0.95, scaleY: 0.88, duration: 0.08, ease: "power2.in" }, { scaleX: 1, scaleY: 1, duration: 0.5, ease: "elastic.out(1,0.5)" } ] }, at(27.38));
// a disc of the paper ground grows out of the button and becomes the next scene's floor
tl.fromTo("#s05-disc", { scale: 0.012 }, { scale: 1, duration: 0.8, ease: "power2.in" }, at(27.48));
tl.set("#s05-disc", { opacity: 0 }, 0);
tl.set("#s05-disc", { opacity: 1 }, at(27.48));`,
  },

  // 06 · The SEC source branches out to five real 10-K covers; they land as a fanned hand, their accession
  // numbers stamp on "SEC", then on "every" they gather into one stack.
  {
    id: "s06",
    css: `
${COVER_CSS}
$ #s06-src { left: 0; right: 0; top: 132px; text-align: center; font-size: 22px; letter-spacing: .08em; color: ${C.muted}; }
$ #s06-node { left: 950px; top: 195px; width: 20px; height: 20px; border-radius: 50%; background: ${C.cobalt}; }`,
    html: `
<p class="abs mono" id="s06-src">SEC EDGAR · THE BOEING CO. · CIK 12927</p>
<svg class="abs" style="left:0; top:0;" width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
${CHRONO.map((_, i) => { const p = land(i); return `  <path class="s06-br" d="M960 205 C960 290 ${p.cx} 250 ${p.cx} ${p.cy - CARD.h / 2 + 8}" stroke="${C.cobalt}" stroke-opacity=".35" stroke-width="2"/>`; }).join("\n")}
</svg>
<div class="abs" id="s06-node"></div>
${CHRONO.map(([fy, acc], i) => COVER(fy, acc, "s06", i)).join("")}`,
    js: `
POP("#s06-src", 28.2, { y: -12, opacity: 0 }, 0.45);
tl.fromTo("#s06-node", { scale: 0 }, { scale: 1, duration: 0.35, ease: "back.out(2)" }, at(28.12));
draw(".s06-br", 28.2, 0.55, "power2.out", 0.19);
// five flights from the node; the fifth lands on "five"
${CHRONO.map((_, i) => { const p = land(i); const end = 28.75 + i * 0.19; return `tl.set("#s06-c${i}", { x: ${960 - CARD.w / 2}, y: ${205 - CARD.h / 2}, scale: 0.06, rotation: 0, opacity: 0 }, 0);
tl.to("#s06-c${i}", { x: ${p.cx - CARD.w / 2}, scale: 1, rotation: ${p.rot}, duration: 0.6, ease: "power3.out" }, at(${(end - 0.6).toFixed(2)}));
tl.to("#s06-c${i}", { opacity: 1, duration: 0.12, ease: "none" }, at(${(end - 0.6).toFixed(2)}));
tl.to("#s06-c${i}", { y: ${p.cy - CARD.h / 2}, duration: 0.6, ease: "power2.inOut" }, at(${(end - 0.6).toFixed(2)}));`; }).join("\n")}
tl.fromTo("#s06-cam", { scale: 1, transformOrigin: "960px 540px" }, { scale: 1.025, duration: at(33.1) - at(28.0), ease: "sine.inOut" }, at(28.0));
// "straight from the SEC": the accession numbers stamp in
${CHRONO.map(([, acc], i) => `typeText($("#s06-a${i}"), "${acc}", ${(31.96 + i * 0.07).toFixed(2)}, 0.45);`).join("\n")}
tl.to("#s06-src", { color: "${C.ink}", duration: 0.3 }, at(31.96));
tl.to("#s06-node", { keyframes: [ { scale: 1.7, duration: 0.12, ease: "power2.out" }, { scale: 1, duration: 0.4, ease: "power2.out" } ] }, at(31.96));
// "every": into one stack
tl.to(["#s06-src", "#s06-node", ".s06-br"], { opacity: 0, duration: 0.3, ease: "power1.in" }, at(33.1));
tl.to("#s06-cam", { scale: 1, duration: 0.5, ease: "power3.inOut" }, at(33.1));
${CHRONO.map((_, i) => { const p = stackPose(i); return `tl.to("#s06-c${i}", { x: ${p.cx - CARD.w / 2}, y: ${p.cy - CARD.h / 2}, rotation: ${p.rot}, duration: 0.5, ease: "power3.inOut" }, at(${(33.1 + (4 - i) * 0.02).toFixed(2)}));`; }).join("\n")}
tl.set(".cover", { opacity: 0 }, at(33.65));`,
  },

  // 07 · Every page and every footnote: the pages fan out from behind the stack, tabbed; the notes turn amber.
  {
    id: "s07",
    css: `
${COVER_CSS}
$ .fp { position: absolute; left: ${960 - CARD.w / 2}px; top: ${520 - CARD.h / 2}px; width: ${CARD.w}px; height: ${CARD.h}px; background: #fff; border-radius: 6px; box-shadow: 0 1px 0 rgba(10,16,32,.06), 0 14px 30px -22px rgba(10,16,32,.5); transform-origin: 50% 100%; padding: 18px 22px; overflow: hidden; }
$ .fp-tab { position: absolute; left: 10px; top: 14px; margin: 0; writing-mode: vertical-rl; transform: rotate(180deg); font-family: "IBM Plex Mono", monospace; font-size: 18px; letter-spacing: .04em; color: ${C.ink}; padding: 7px 3px; background-image: linear-gradient(${C.amber}, ${C.amber}); background-repeat: no-repeat; background-position: 50% 100%; background-size: 100% 0%; white-space: nowrap; }
$ .fp-t { margin: 0 0 0 30px; font-family: "Spectral", serif; font-weight: 300; font-size: 8.5px; line-height: 12px; color: rgba(10,16,32,.42); text-align: justify; }`,
    html: `
${FAN.map((lab, k) => `<div class="fp" id="s07-p${k}" data-layout-allow-overlap><p class="fp-tab${k > 7 ? " s07-note" : ""}">${lab}</p><p class="fp-t">${(k > 7 ? NOTE : RISK).slice(k * 160, k * 160 + 1100)}</p></div>`).join("\n")}
${CHRONO.map(([fy, acc], i) => COVER(fy, acc, "s07", i)).join("")}`,
    js: `
${CHRONO.map((_, i) => coverSet("s07", i, stackPose(i))).join("\n")}
tl.set(".cover, .fp", { opacity: 0 }, 0);
tl.set(".cover, .fp", { opacity: 1 }, at(33.65));
tl.set(".fp", { rotation: 0 }, 0);
// "page": the fan opens, nearest pages first
${FAN.map((_, k) => `tl.to("#s07-p${k}", { rotation: ${fanAngle(k).toFixed(2)}, duration: 0.6, ease: "power3.out" }, at(${(33.76 + (k < 7 ? 6 - k : k - 7) * 0.025).toFixed(3)}));`).join("\n")}
tl.fromTo("#s07-cam", { scale: 1, transformOrigin: "960px 600px" }, { scale: 1.03, duration: at(35.85) - at(33.76), ease: "sine.inOut" }, at(33.76));
// "footnote": the notes' tabs turn amber
tl.to(".s07-note", { backgroundSize: "100% 100%", duration: 0.3, ease: "power2.out", stagger: 0.06 }, at(34.84));
tl.to(".s07-note", { color: "${C.ink}", duration: 0.2 }, at(34.84));
// "and hands": it closes
${FAN.map((_, k) => `tl.to("#s07-p${k}", { rotation: 0, duration: 0.42, ease: "power3.inOut" }, at(${(35.85 + (k < 7 ? k : 13 - k) * 0.012).toFixed(3)}));`).join("\n")}
tl.to("#s07-cam", { scale: 1, duration: 0.42, ease: "power3.inOut" }, at(35.85));
tl.set(".cover, .fp", { opacity: 0 }, at(36.3));`,
  },

  // 08 · "hands all of it to SubQ Savant in a single call": the stack goes into a cobalt disc;
  // the disc grows to become the next field.
  {
    id: "s08",
    css: `
${COVER_CSS}
$ #s08-disc { left: 720px; top: 240px; width: 480px; height: 480px; border-radius: 50%; background: ${C.cobalt}; }
$ #s08-in { position: absolute; left: 720px; top: 240px; width: 480px; height: 480px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; }
$ #s08-nm { margin: 0; font-weight: 600; font-size: 60px; letter-spacing: -0.03em; color: #fff; overflow: hidden; }
$ #s08-nm span, $ #s08-call span { display: inline-block; }
$ #s08-model { margin: 0; font-size: 22px; letter-spacing: .04em; color: ${C.pale}; }
$ #s08-call { left: 0; right: 0; top: 752px; text-align: center; font-weight: 600; font-size: 76px; letter-spacing: -0.03em; color: ${C.ink}; overflow: hidden; line-height: 1.1; }`,
    html: `
<p class="abs h" id="s08-call"><span>1 call</span></p>
<div class="abs" id="s08-disc"></div>
<div id="s08-in"><p id="s08-nm"><span>SubQ Savant</span></p><p class="mono" id="s08-model">subq-savant-1.4</p></div>
${CHRONO.map(([fy, acc], i) => COVER(fy, acc, "s08", i)).join("")}`,
    js: `
${CHRONO.map((_, i) => coverSet("s08", i, stackPose(i))).join("\n")}
tl.set(".cover", { opacity: 0 }, 0);
tl.set(".cover", { opacity: 1 }, at(36.3));
tl.fromTo("#s08-disc", { scale: 0 }, { scale: 1, duration: 0.55, ease: "back.out(1.3)" }, at(36.3));
// the stack is handed in, top cover first
${CHRONO.map((_, i) => { const p = stackPose(i); return `tl.to("#s08-c${i}", { x: ${960 - CARD.w / 2}, y: ${480 - CARD.h / 2}, scale: 0.08, rotation: ${p.rot + (i % 2 ? 14 : -14)}, duration: 0.5, ease: "power3.in" }, at(${(36.55 + (4 - i) * 0.08).toFixed(2)}));
tl.set("#s08-c${i}", { opacity: 0 }, at(${(37.05 + (4 - i) * 0.08).toFixed(2)}));`; }).join("\n")}
tl.fromTo("#s08-nm span", { yPercent: 110 }, { yPercent: 0, duration: 0.5, ease: "power3.out" }, at(37.08));
tl.fromTo("#s08-model", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, at(37.4));
tl.fromTo("#s08-call span", { yPercent: 110 }, { yPercent: 0, duration: 0.5, ease: "power3.out" }, at(38.4));
tl.fromTo("#s08-cam", { scale: 1, transformOrigin: "960px 480px" }, { scale: 1.03, duration: at(39.25) - at(36.3), ease: "sine.inOut" }, at(36.3));
// the disc becomes the field
tl.to("#s08-in", { opacity: 0, scale: 0.94, duration: 0.2, ease: "power1.in" }, at(39.15));
tl.to("#s08-disc", { scale: 5.2, duration: 0.85, ease: "power3.in" }, at(39.3));`,
  },

  // 09 · The count, then the kinetic line. Odometer columns lock left to right as the voice says them;
  // "trimmed" opens from a sliver, "chunked" snaps together, and a white stroke runs under it.
  {
    id: "s09",
    async: true,
    css: `
$ #s09-lab { left: 0; right: 0; top: 318px; text-align: center; font-size: 24px; letter-spacing: .08em; color: ${C.pale}; }
$ #s09-tok { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
$ #s09-num { position: absolute; top: 400px; height: 240px; font-weight: 600; font-size: 240px; line-height: 240px; letter-spacing: 0; color: #fff; font-variant-numeric: tabular-nums; }
$ .col { position: absolute; top: 0; height: 240px; overflow: hidden; }
$ .strip { position: absolute; left: 0; top: 0; }
$ .strip span { display: block; height: 240px; }
$ #s09-comma { position: absolute; top: 0; }
$ #s09-meas { position: absolute; left: 0; top: -400px; font-weight: 600; font-size: 240px; font-variant-numeric: tabular-nums; white-space: nowrap; }
$ #s09-unit { left: 0; right: 0; top: 664px; text-align: center; font-weight: 500; font-size: 58px; letter-spacing: -0.02em; color: #fff; overflow: hidden; line-height: 1.15; }
$ #s09-unit span, $ .kw span { display: inline-block; }
$ .kl { position: absolute; left: 0; right: 0; display: flex; justify-content: center; gap: 34px; font-weight: 600; font-size: 128px; letter-spacing: -0.035em; line-height: 1.1; color: #fff; white-space: nowrap; }
$ #s09-l1 { top: 420px; }
$ #s09-l2 { top: 586px; }
$ .kw { position: relative; overflow: hidden; padding-bottom: .08em; }
$ #s09-trim, $ #s09-chunk, $ #s09-chunk span { display: inline-block; }
$ .cm { left: 0; }
$ .cm { position: absolute; top: 8px; width: 2px; height: 140px; background: rgba(255,255,255,.85); }`,
    html: `
<p class="abs mono" id="s09-lab">BOEING · FY2021–FY2025 · 5 COMPLETE 10-Ks</p>
<div id="s09-tok" data-layout-allow-overlap>
  <div id="s09-num" data-layout-allow-overlap>
${[0, 1, 2, 3, 4, 5].map((c) => `    <div class="col" id="s09-c${c}"><div class="strip">${Array.from({ length: 30 }, (_, n) => `<span>${n % 10}</span>`).join("")}</div></div>`).join("\n")}
    <span id="s09-comma">,</span>
  </div>
  <p class="abs" id="s09-unit"><span>tokens</span></p>
</div>
<span id="s09-meas"><span id="s09-m0">0000000000</span><span id="s09-mc">,</span></span>
<div class="kl" id="s09-l1"><span class="kw"><span id="s09-n1">Nothing</span></span><span class="kw" style="overflow:visible;"><span id="s09-trim">trimmed.</span><i class="cm" id="s09-cmL"></i><i class="cm" id="s09-cmR"></i></span></div>
<div class="kl" id="s09-l2"><span class="kw"><span id="s09-n2">Nothing</span></span><span class="kw" style="overflow:visible;"><span id="s09-chunk"><span id="s09-k0">chu</span><span id="s09-k1">nk</span><span id="s09-k2">ed.</span></span></span></div>
<svg class="abs" style="left:0; top:0;" width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
  <line id="s09-stroke" x1="0" x2="0" y1="0" y2="0" stroke="#fff" stroke-width="6" stroke-linecap="butt"/>
</svg>`,
    js: `
// odometer geometry from the real glyph advance
const PR = probe(), Q = (q) => PR.querySelector(q);
const cw = Q("#s09-m0").offsetWidth / 10, cmw = Q("#s09-mc").offsetWidth;
const total = 6 * cw + cmw, left = 960 - total / 2;
$("#s09-num").style.left = left + "px"; $("#s09-num").style.width = total + "px";
[0, 1, 2, 3, 4, 5].forEach((c) => { const el = $("#s09-c" + c); el.style.left = (c * cw + (c > 2 ? cmw : 0)) + "px"; el.style.width = cw + "px"; });
$("#s09-comma").style.left = 3 * cw + "px";
$("#s09-meas").style.display = "none";
// the field is cobalt from the disc; the number rises in, spins, and locks on the words
tl.set(["#s09-tok", "#s09-lab"], { opacity: 0 }, 0);
tl.set("#s09-tok", { opacity: 1 }, at(40.15));
tl.fromTo("#s09-lab", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" }, at(40.04));
tl.fromTo("#s09-num", { clipPath: "inset(100% 0px 0px 0px)", y: 40 }, { clipPath: "inset(0% 0px 0px 0px)", y: 0, duration: 0.5, ease: "power3.out" }, at(40.2));
const LOCK = [[4, 41.08, 0], [2, 41.96, 10], [3, 42.36, 10], [0, 42.84, 20], [5, 42.84, 20], [0, 42.84, 20]];
LOCK.forEach(([d, t, extra], c) => {
  const st = $("#s09-c" + c + " .strip");
  tl.fromTo(st, { y: 0 }, { y: -(d + extra) * 240, duration: at(t) - at(40.3), ease: "power1.inOut" }, at(40.3));
  tl.to("#s09-c" + c, { keyframes: [ { y: -10, duration: 0.08, ease: "power2.out" }, { y: 0, duration: 0.3, ease: "back.out(3)" } ] }, at(t));
});
tl.fromTo("#s09-unit span", { yPercent: 110 }, { yPercent: 0, duration: 0.45, ease: "power3.out" }, at(43.4));
tl.fromTo("#s09-cam", { scale: 1, transformOrigin: "960px 520px" }, { scale: 1.035, duration: at(44.3) - at(40.2), ease: "sine.inOut" }, at(40.2));
// the count steps up and back to make room
tl.to("#s09-lab", { opacity: 0, duration: 0.3 }, at(44.2));
tl.to("#s09-cam", { scale: 1, duration: 0.5, ease: "power3.inOut" }, at(44.2));
tl.to("#s09-tok", { scale: 0.36, y: -300, transformOrigin: "960px 560px", duration: 0.55, ease: "power3.inOut" }, at(44.2));
// "Nothing trimmed."
tl.fromTo("#s09-n1", { yPercent: 110 }, { yPercent: 0, duration: 0.45, ease: "power3.out" }, at(44.62));
const tw = Q("#s09-trim").offsetWidth;
tl.set("#s09-trim", { opacity: 0 }, 0);
tl.set("#s09-trim", { opacity: 1 }, at(45.15));
tl.fromTo("#s09-trim", { clipPath: "inset(0% 44% 0% 44%)" }, { clipPath: "inset(0% -2% 0% -2%)", duration: 0.45, ease: "power3.inOut" }, at(45.22));
tl.fromTo("#s09-cmL", { x: tw * 0.44 - 1 }, { x: -18, duration: 0.45, ease: "power3.inOut" }, at(45.22));
tl.fromTo("#s09-cmR", { x: tw * 0.56 - 1 }, { x: tw + 16, duration: 0.45, ease: "power3.inOut" }, at(45.22));
tl.set(".cm", { opacity: 0 }, 0);
tl.set(".cm", { opacity: 1 }, at(45.22));
tl.to(".cm", { opacity: 0, duration: 0.3 }, at(45.75));
// "Nothing chunked."
tl.fromTo("#s09-n2", { yPercent: 110 }, { yPercent: 0, duration: 0.45, ease: "power3.out" }, at(46.02));
tl.set("#s09-chunk", { opacity: 0 }, 0);
tl.set("#s09-chunk", { opacity: 1 }, at(46.2));
[[-46, -30, -6], [0, 36, 5], [52, -20, -4]].forEach(([x, y, r], i) => {
  tl.fromTo("#s09-k" + i, { x, y, rotation: r }, { x: 0, y: 0, rotation: 0, duration: 0.42, ease: "back.out(2.2)" }, at(46.42) + i * 0.02);
});
// the white stroke under the line, then it stretches out to become the progress track
const l2 = Q("#s09-l2"), kws = l2.querySelectorAll(".kw");
const x0 = kws[0].offsetLeft - 6, x1 = kws[1].offsetLeft + kws[1].offsetWidth + 6, yS = l2.offsetTop + l2.offsetHeight + 10;
PR.remove();
tl.set("#s09-stroke", { attr: { x1: x0, x2: x0, y1: yS, y2: yS }, opacity: 1 }, 0);
tl.to("#s09-stroke", { attr: { x2: x1 }, duration: 0.32, ease: "power2.inOut" }, at(46.85));
tl.to("#s09-stroke", { attr: { x1: 72, x2: 1848, y1: 443.5, y2: 443.5, "stroke-width": 7 }, duration: 0.5, ease: "power3.inOut" }, at(47.2));
tl.fromTo("#s09-stroke", { stroke: "#ffffff" }, { stroke: "#DCE1EC", duration: 0.3, ease: "none", immediateRender: false }, at(47.3));`,
  },
];

