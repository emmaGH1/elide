// Beats 01–09: problem and the start of the use case (cobalt sky → white paper).
import { C, CURSOR, MARK_D } from "./lib.mjs";

const NOTE_LEAD = "In addition, securities lawsuits are pending, including a motion for class certification on a federal securities class action before the U.S. District Court for the Northern District of Illinois. ";
const NOTE_KEY = "Multiple investigations and legal actions, including securities lawsuits, were also initiated as a result of the January 2024 737-9 door plug accident.";
const NOTE_TAIL = " Given the status of these legal actions and investigations, we cannot reasonably estimate a range of loss…";

export const FILINGS = [
  ["FY2025", "0001628280-26-004357"], ["FY2024", "0000012927-25-000015"], ["FY2023", "0000012927-24-000010"],
  ["FY2022", "0000012927-23-000007"], ["FY2021", "0000012927-22-000010"],
];

export const A = [
  // 01 · HOOK: the real FY2024 risk-factor sentence, struck on "dropped".
  {
    id: "s01",
    css: `
$ #s01-boeing { left: -120px; top: 6px; font-size: 250px; color: #fff; filter: blur(16px); opacity: .4; }
$ #s01-deleted { left: 640px; top: 160px; font-size: 150px; color: #fff; }
$ #s01-src { left: 150px; top: 96px; font-size: 28px; color: ${C.pale}; }
$ #s01-gone { left: 150px; top: 140px; font-size: 28px; color: #fff; }
$ #s01-plate { position: absolute; left: 110px; top: 548px; width: 1800px; height: 220px; transform: perspective(1400px) rotateX(24deg) rotateZ(-1.5deg); transform-origin: 50% 100%; }
$ #s01-sent { position: absolute; left: 0; top: 0; width: 1800px; }
$ #s01-sent .ln { font-family: "Spectral", serif; font-weight: 300; font-size: 74px; line-height: 1.18; color: ${C.ink}; white-space: nowrap; }`,
    html: `
<p class="abs h" id="s01-boeing" data-layout-ignore>Boeing</p>
<p class="abs mono" id="s01-src">Boeing FY2024 10-K · Item 1A · Risk factors</p>
<p class="abs mono" id="s01-gone">FY2025 10-K · this sentence is gone</p>
<p class="abs h" id="s01-deleted">deleted</p>
<div id="s01-plate"><div id="s01-sent">
  <div class="ln">Multiple legal actions were initiated as a result of the</div>
  <div class="ln">January 5, 2024, Alaska Airlines Flight 1282 accident.</div>
  <svg class="abs" style="left:-20px; top:0;" width="1840" height="200" viewBox="0 0 1840 200" fill="none">
    <path class="s01-strike" d="M0 50 H1760" stroke="${C.cobalt}" stroke-width="10" stroke-linecap="round"/>
    <path class="s01-strike2" d="M0 137 H1700" stroke="${C.cobalt}" stroke-width="10" stroke-linecap="round"/>
    <path class="s01-loop" d="M1700 137 C1790 137 1850 96 1830 52 C1810 10 1742 22 1748 74 C1754 124 1840 150 1990 118" stroke="${C.cobalt}" stroke-width="10" stroke-linecap="round"/>
  </svg>
</div></div>`,
    js: `
DRIFT("#s01-cam", { scale: 1, x: 40, y: 0 }, { scale: 1.07, x: -150, y: -24 });
DRIFT("#s01-boeing", { x: 0 }, { x: -240 });
tl.fromTo("#s01-sent", { y: 170, scale: 1.12, filter: "blur(6px)", opacity: .6 }, { y: 0, scale: 1, filter: "blur(0px)", opacity: 1, duration: 2.3, ease: "power2.out" }, 0);
POP("#s01-src", 0.5);
draw(".s01-strike", 2.5, 0.42, "power3.inOut");
draw(".s01-strike2", 2.92, 0.46, "power3.out");
tl.fromTo("#s01-deleted", { y: 70, opacity: 0, filter: "blur(12px)", scale: 1.04 }, { ...Z, duration: 0.6, ease: "power3.out" }, at(2.62));
POP("#s01-gone", 3.5);
draw(".s01-loop", 9.7, 0.8, "power2.in");
OUT("#s01-mv", { rotation: -9, scale: 1.3, x: -220, y: -40, opacity: 0, filter: "blur(14px)" });`,
  },

  // 02 · The stroke runs on as a thread to the real Note 23 page.
  {
    id: "s02",
    css: `
$ #s02-arc { left: -380px; top: -300px; filter: blur(22px); }
$ #s02-title { left: 150px; top: 250px; color: #fff; }
$ #s02-meta { left: 152px; top: 330px; font-size: 28px; color: ${C.pale}; }
$ #s02-pagewrap { position: absolute; left: 640px; top: 420px; width: 1500px; height: 430px; transform: perspective(1600px) rotateX(18deg) rotateY(-14deg); transform-origin: 0 0; }
$ #s02-page { position: absolute; inset: 0; background: #fff; padding: 52px 70px; box-shadow: 0 40px 80px -30px rgba(0,0,0,.45); }
$ #s02-page .k { font-size: 20px; color: ${C.muted}; margin-bottom: 18px; }
$ #s02-page .t { font-size: 34px; line-height: 1.6; color: rgba(10,16,32,.5); width: 1300px; }
$ #s02-hl { color: ${C.ink}; font-weight: 400; background-image: linear-gradient(${C.amber}, ${C.amber}); background-repeat: no-repeat; background-size: 0% 100%; -webkit-box-decoration-break: clone; box-decoration-break: clone; padding: 0 4px; }`,
    html: `
<svg class="abs" id="s02-arc" width="1100" height="1300" viewBox="0 0 1100 1300" fill="none"><path d="M1000 1300 C1100 800 860 380 560 380 C290 380 150 640 290 860" stroke="#172FA3" stroke-width="160" stroke-linecap="round"/></svg>
<svg class="abs" style="left:0; top:0;" width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
  <path class="s02-thread" d="M-60 120 C120 140 300 300 520 300 H900 C1010 300 1060 340 1060 412" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
</svg>
<p class="abs lbl" id="s02-title">Still in Note 23.</p>
<p class="abs mono" id="s02-meta">Boeing FY2025 10-K · filed 2026-01-30 · p. 114</p>
<div id="s02-pagewrap" data-layout-ignore><div id="s02-page">
  <p class="mono k">NOTE 23 · LEGAL PROCEEDINGS</p>
  <p class="serif t">${NOTE_LEAD}<span id="s02-hl">${NOTE_KEY}</span>${NOTE_TAIL}</p>
</div></div>`,
    js: `
IN("#s02-mv", { rotation: 7, scale: 1.18, opacity: 0, filter: "blur(10px)" });
DRIFT("#s02-cam", { scale: 1.05, rotation: -1.2, x: 30 }, { scale: 1, rotation: 0, x: -30 });
tl.fromTo("#s02-arc", { opacity: 0 }, { opacity: 1, duration: 1.2, ease: "power1.inOut" }, at(11.6));
draw(".s02-thread", 10.6, 1.5, "power2.inOut");
tl.fromTo("#s02-page", { y: 520, rotation: 5, opacity: 0, filter: "blur(8px)" }, { ...Z, duration: 1.2, ease: "power3.out" }, at(11.3));
POP("#s02-title", 14.6, { y: 30, opacity: 0, filter: "blur(8px)" }, 0.6);
POP("#s02-meta", 14.7);
tl.fromTo("#s02-hl", { backgroundSize: "0% 100%" }, { backgroundSize: "100% 100%", duration: 0.9, ease: "power2.inOut" }, at(14.9));
OUT("#s02-mv", { y: 260, scale: .94, opacity: 0, filter: "blur(10px)" });`,
  },

  // 03 · Search the latest filing for Flight 1282: 0.
  {
    id: "s03",
    css: `
$ #s03-pill { left: 420px; top: 170px; width: 1080px; height: 100px; padding: 0 34px 0 36px; gap: 22px; }
$ #s03-q { font-size: 38px; font-weight: 500; }
$ #s03-scope { margin-left: auto; font-size: 28px; color: ${C.muted}; }
$ #s03-zero { left: 760px; top: 318px; font-size: 340px; line-height: .8; color: #fff; transform-origin: 50% 100%; }
$ #s03-res { left: 1010px; top: 470px; color: #fff; }
$ #s03-sub { left: 1012px; top: 546px; font-size: 28px; color: ${C.pale}; }`,
    html: `
<div class="pill" id="s03-pill">
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="${C.muted}" stroke-width="2.2"><circle cx="10.5" cy="10.5" r="7"/><path d="M16 16 L22 22" stroke-linecap="round"/></svg>
  <span id="s03-q"></span>
  <span class="mono" id="s03-scope">FY2025 10-K · Item 1A</span>
</div>
<p class="abs h" id="s03-zero">0</p>
<p class="abs lbl" id="s03-res">results</p>
<p class="abs mono" id="s03-sub">in the latest risk factors</p>`,
    js: `
DRIFT("#s03-cam", { scale: 1, y: 30 }, { scale: 1.06, y: -12 });
tl.fromTo("#s03-pill", { y: -280, opacity: 0, filter: "blur(8px)" }, { ...Z, duration: 0.8, ease: "power3.out" }, 0);
typeText(document.getElementById("s03-q"), "Alaska Airlines Flight 1282", 17.55, 0.95);
tl.fromTo("#s03-zero", { y: -460, scaleY: 1.3, scaleX: .9, opacity: 0, filter: "blur(10px)" }, { y: 0, scaleY: 1, scaleX: 1, opacity: 1, filter: "blur(0px)", duration: 0.42, ease: "power4.in" }, at(19.38));
tl.to("#s03-zero", { keyframes: [ { scaleY: .86, scaleX: 1.08, duration: 0.08, ease: "power2.out" }, { scaleY: 1, scaleX: 1, duration: 0.45, ease: "elastic.out(1,0.45)" } ] }, at(19.8));
POP("#s03-res", 19.95, { x: -20, opacity: 0, filter: "blur(6px)" });
POP("#s03-sub", 20.3);
tl.fromTo("#s03-zero", { y: 0, opacity: 1, filter: "blur(0px)" }, { y: 560, opacity: 0, filter: "blur(14px)", duration: 0.8, ease: "power3.in", immediateRender: false }, at(21.8));
OUT(["#s03-pill", "#s03-res", "#s03-sub"], { y: -160, opacity: 0, filter: "blur(8px)" });`,
  },

  // 04 · "so we built Elide": the stroke draws the mark, the name types in.
  {
    id: "s04",
    css: `
$ #s04-name { left: 930px; top: 400px; font-size: 120px; color: #fff; display: flex; align-items: center; }
$ #s04-caret { display: inline-block; width: 6px; height: 96px; background: #fff; margin-left: 10px; }`,
    html: `
<svg class="abs" style="left:0; top:0;" width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
  <g transform="translate(600 360) scale(10)"><path class="s04-mark" d="${MARK_D}" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>
<p class="abs h" id="s04-name"><span id="s04-txt"></span><span id="s04-caret"></span></p>`,
    js: `
DRIFT("#s04-cam", { scale: 1, x: 20 }, { scale: 1.05, x: -20 });
draw(".s04-mark", 22.0, 1.05, "power2.inOut");
typeText(document.getElementById("s04-txt"), "Elide", 23.1, 0.45);
tl.set("#s04-caret", { opacity: 0 }, 0);
blink("#s04-caret", 22.9, 25.0, 0.42);
OUT("#s04-mv", { x: -900, opacity: 0, filter: "blur(16px)" }, { d: 0.7, e: "power2.in", t: at(24.8) });`,
  },

  // 05 · Audit any company: the chip rolls and lands on Boeing.
  {
    id: "s05",
    css: `
$ #s05-label { left: 360px; top: 500px; color: #fff; }
$ #s05-win { position: absolute; left: 950px; top: 330px; width: 640px; height: 420px; overflow: hidden; -webkit-mask-image: linear-gradient(transparent, #000 30%, #000 70%, transparent); mask-image: linear-gradient(transparent, #000 30%, #000 70%, transparent); }
$ #s05-reel { position: absolute; left: 0; top: 0; width: 640px; }
$ #s05-reel .pill { left: 0; height: 96px; padding: 0 34px; gap: 18px; white-space: nowrap; }
$ #s05-reel .tk { font-size: 28px; color: ${C.cobalt}; }
$ #s05-reel .nm { font-size: 46px; font-weight: 500; }`,
    html: `
<p class="abs lbl" id="s05-label">Audit any company</p>
<div id="s05-win" data-layout-ignore><div id="s05-reel">
${[["NVDA", "Nvidia"], ["TSLA", "Tesla"], ["META", "Meta"], ["SMCI", "Supermicro"], ["NVDA", "Nvidia"], ["BA", "Boeing"], ["TSLA", "Tesla"]]
  .map(([t, n], i) => `  <div class="pill" style="top:${162 + i * 130}px;"><span class="mono tk">${t}</span><span class="nm">${n}</span></div>`).join("\n")}
</div></div>`,
    js: `
IN("#s05-mv", { x: 520, opacity: 0, filter: "blur(10px)" }, { t: 0.25, d: 0.75 });
DRIFT("#s05-cam", { x: 30 }, { x: -50 });
tl.fromTo("#s05-reel", { y: 0 }, { y: -650, duration: 1.5, ease: "power3.inOut" }, at(25.15));
tl.fromTo("#s05-reel", { filter: "blur(0px)" }, { keyframes: [ { filter: "blur(9px)", duration: 0.7, ease: "power2.in" }, { filter: "blur(0px)", duration: 0.8, ease: "power2.out" } ] }, at(25.15));
OUT("#s05-label", { x: -300, opacity: 0, filter: "blur(10px)" });
OUT("#s05-win", { x: 460, y: -20, scale: 1.5, opacity: 0, filter: "blur(10px)" });`,
  },

  // 06 · The real site: BA in the input, the cursor finds Run the audit, push in.
  {
    id: "s06",
    css: `
$ #s06-z { position: absolute; inset: 0; transform-origin: 1729px 504px; }
$ #s06-img { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }`,
    html: `
<div id="s06-z">
  <img id="s06-img" src="assets/ui/hero-ba.png" alt="Elide home page with BA typed in the ticker input" />
  ${CURSOR("s06-cursor", 1250, 760)}
</div>`,
    js: `
IN("#s06-mv", { scale: 1.14, opacity: 0, filter: "blur(10px)" });
DRIFT("#s06-cam", { scale: 1.0 }, { scale: 1.03 });
tl.fromTo("#s06-cursor", { x: 0, y: 0 }, { x: 488, y: -246, duration: 1.15, ease: "power2.inOut" }, at(28.3));
tl.to("#s06-cursor", { opacity: 0, duration: 0.2 }, at(29.9));
tl.fromTo("#s06-z", { scale: 1, x: 0, y: 0 }, { scale: 6.4, x: -769, y: -4, duration: 1.12, ease: "power3.in" }, at(29.48));
tl.fromTo("#s06-z", { filter: "blur(0px)" }, { filter: "blur(5px)", duration: 0.4, ease: "power2.in" }, at(30.25));
OUT("#s06-mv", { opacity: 0 }, { t: at(30.64), d: 0.3, e: "power1.in" });`,
  },

  // 07 · Hero press: Run the audit fills the frame and squashes on the hit.
  {
    id: "s07",
    css: `
$ #s07-btnwrap { position: absolute; left: 250px; top: 300px; width: 1420px; height: 400px; }
$ #s07-btn { position: absolute; inset: 0; border-radius: 999px; background: ${C.deep}; display: flex; align-items: center; justify-content: center; }
$ #s07-btn span { font-size: 150px; font-weight: 500; color: #fff; letter-spacing: -0.02em; }
$ #s07-ring { left: 225px; top: 275px; width: 1470px; height: 450px; border-radius: 999px; border: 3px solid rgba(30,60,200,.25); }
$ #s07-ripple { left: 1100px; top: 430px; width: 300px; height: 300px; border-radius: 50%; border: 8px solid ${C.cobalt}; }
$ #s07-tk { left: 150px; top: 110px; font-size: 44px; letter-spacing: .06em; opacity: .45; }`,
    html: `
<p class="abs mono" id="s07-tk">BA</p>
<div class="abs" id="s07-ring"></div>
<div id="s07-btnwrap"><div id="s07-btn"><span>Run the audit</span></div></div>
<div class="abs" id="s07-ripple"></div>
${CURSOR("s07-cursor", 1230, 560, 96)}`,
    js: `
DRIFT("#s07-cam", { scale: 1 }, { scale: 1.035 });
tl.fromTo("#s07-btnwrap", { opacity: 0, scale: 1.0 }, { opacity: 1, scale: 1, duration: 0.12, ease: "power1.out" }, at(30.6));
tl.fromTo(["#s07-ring", "#s07-tk", "#s07-cursor"], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" }, at(30.6));
tl.to("#s07-btn", { keyframes: [ { scaleX: .97, scaleY: .9, duration: 0.09, ease: "power2.in" }, { scaleX: 1, scaleY: 1, duration: 0.55, ease: "elastic.out(1,0.5)" } ] }, at(30.81));
tl.to("#s07-cursor", { keyframes: [ { scale: .88, duration: 0.09 }, { scale: 1, duration: 0.3, ease: "power2.out" } ] }, at(30.81));
tl.fromTo("#s07-ripple", { scale: 0, opacity: .7 }, { scale: 7, opacity: 0, duration: 1.0, ease: "power2.out" }, at(30.9));
tl.to("#s07-btn span", { opacity: 0, duration: 0.3, ease: "power2.in" }, at(32.55));
tl.to(["#s07-ring", "#s07-tk", "#s07-cursor"], { opacity: 0, duration: 0.3 }, at(32.5));
tl.fromTo("#s07-btnwrap", { scaleX: 1, scaleY: 1, y: 0 }, { scaleX: 1.36, scaleY: .0125, y: 60, duration: 0.6, ease: "power3.in", immediateRender: false }, at(32.6));
tl.to("#s07-btnwrap", { opacity: 0, duration: 0.2 }, at(33.2));`,
  },

  // 08 · Truck along the thread: it branches to the five real filings.
  {
    id: "s08",
    css: `
$ #s08-src { left: 150px; top: 144px; font-size: 28px; color: ${C.muted}; }
$ #s08-title { left: 150px; top: 188px; }
$ .s08-y { font-size: 34px; font-weight: 500; }
$ .s08-a { font-size: 24px; color: ${C.muted}; }`,
    html: `
<p class="abs mono" id="s08-src">SEC EDGAR · Boeing Co · CIK 12927</p>
<p class="abs lbl" id="s08-title">Every page, every footnote.</p>
<svg class="abs" style="left:0; top:0;" width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
  <path class="s08-trunk" d="M-20 560 H420" stroke="${C.cobalt}" stroke-width="5" stroke-linecap="round"/>
${FILINGS.map((_, i) => { const ny = 340 + i * 110; return `  <path class="s08-br" d="M420 560 C560 560 560 ${ny} 720 ${ny} H1060" stroke="${C.cobalt}" stroke-width="3" stroke-linecap="round"/>`; }).join("\n")}
</svg>
${FILINGS.map(([y, a], i) => { const ny = 340 + i * 110; return `<div data-layout-ignore class="abs s08-lab" style="left:1054px; top:${ny - 26}px; display:flex; gap:22px; align-items:flex-start;"><span style="display:block; width:22px; height:22px; margin-top:15px; border-radius:50%; background:${C.cobalt};"></span><div><p class="s08-y" style="margin:0; line-height:1.1;">${y} 10-K</p><p class="mono s08-a" style="margin:4px 0 0;">${a}</p></div></div>`; }).join("\n")}`,
    js: `
DRIFT("#s08-cam", { x: 70 }, { x: -90 });
draw(".s08-trunk", 32.6, 0.6, "power2.out");
draw(".s08-br", 33.1, 0.9, "power2.inOut", 0.12);
$$(".s08-lab").forEach((el, i) => POP(el, 33.85 + i * 0.16, { x: -18, opacity: 0, filter: "blur(6px)" }, 0.45));
POP("#s08-src", 33.3);
POP("#s08-title", 33.7, { y: 26, opacity: 0, filter: "blur(8px)" }, 0.6);
OUT("#s08-mv", { x: -260, opacity: 0, filter: "blur(8px)" });`,
  },

  // 09 · Follow the merge: five lines, one call to SubQ Savant; the count ticks to 423,050.
  {
    id: "s09",
    css: `
$ #s09-call { left: 1270px; top: 412px; font-size: 28px; color: ${C.muted}; }
$ #s09-n { left: 1266px; top: 458px; font-size: 120px; font-variant-numeric: tabular-nums; transform-origin: 0% 50%; }
$ #s09-unit { left: 1270px; top: 592px; font-size: 28px; color: ${C.cobalt}; }
$ .s09-fy { font-size: 28px; color: ${C.muted}; }`,
    html: `
<svg class="abs" style="left:0; top:0;" width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
${FILINGS.map(([y], i) => { const ny = 300 + i * 120; return `  <text class="s09-fy" x="150" y="${ny + 8}" font-family="IBM Plex Mono" font-size="28" fill="${C.muted}">${y}</text>
  <path class="s09-ln" d="M280 ${ny} H520 C780 ${ny} 860 540 1140 540" stroke="${C.cobalt}" stroke-width="3" opacity="${(0.4 + i * 0.12).toFixed(2)}"/>`; }).join("\n")}
  <path class="s09-one" d="M1140 540 H1236" stroke="${C.cobalt}" stroke-width="9" stroke-linecap="round"/>
  <circle id="s09-dot" cx="1240" cy="540" r="14" fill="${C.cobalt}"/>
</svg>
<p class="abs mono" id="s09-call">SubQ Savant · one call</p>
<p class="abs h" id="s09-n">0</p>
<p class="abs mono" id="s09-unit">tokens · 0% trimmed</p>`,
    js: `
IN("#s09-mv", { x: 260, opacity: 0, filter: "blur(8px)" });
DRIFT("#s09-cam", { scale: 1, x: 40 }, { scale: 1.05, x: -90 });
tl.fromTo(".s09-fy", { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.06 }, at(35.9));
draw(".s09-ln", 35.95, 1.1, "power2.inOut", 0.07);
draw(".s09-one", 37.0, 0.35, "power2.out");
tl.fromTo("#s09-dot", { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.4, ease: "back.out(2)" }, at(37.25));
POP("#s09-call", 37.1);
const n = document.getElementById("s09-n"), o = { v: 0 };
tl.fromTo("#s09-n", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 }, at(39.7));
tl.fromTo(o, { v: 0 }, { v: 423050, duration: 3.1, ease: "power2.inOut", onUpdate: () => { n.textContent = fmtInt(o.v); } }, at(39.9));
tl.to("#s09-n", { keyframes: [ { scale: 1.05, duration: 0.12, ease: "power2.out" }, { scale: 1, duration: 0.4, ease: "power2.out" } ] }, at(43.0));
POP("#s09-unit", 40.6);
OUT("#s09-mv", { y: -200, opacity: 0, filter: "blur(8px)" });`,
  },
];
