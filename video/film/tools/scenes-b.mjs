// Beats 10–21: the real run, the follow-up payoff, cost, fail-closed, benefits, outro.
import { C, CURSOR, MARK_D } from "./lib.mjs";

const r = (n) => Math.round(n * 10) / 10;

// card-2.png (1536 px wide crop of the live result page) shown 1640 px wide in beat 12, 820 px wide in beat 13.
const K12 = 1640 / 1536;
const CARD2_STRIKES = [[460, 138, 1324], [520, 138, 1358], [580, 138, 1300], [644, 138, 272]];
const CARD2_UNDER = [[84, 120, 445], [540, 120, 405]];
// beat 13 (r3): three heading strips, the cards cropped to image y 0–300 and shown 1240 px wide
const ST13 = { x: 340, w: 1240, h: Math.round(300 * 1240 / 1536), y: [118, 384, 650] };
// followup-answer.png (768 px wide element capture) shown at 1.25× in beat 15, cropped from y = 250 ("Your question").
const K15 = 1.25, TOP15 = 250;
const p15 = (x, y) => [r(x * K15), r((y - TOP15) * K15)];
const PANEL15 = { x: 840, y: 52 };
const BTN15 = p15(178, 852).map((v, i) => r(v + (i ? PANEL15.y : PANEL15.x))); // Ask Savant's centre in frame px
// beat 17 (r3): the receipt, whole, at 0.58x (768 x 1458 capture)
const RC = { x: 1310, y: 50, w: Math.round(768 * 0.58), h: Math.round(1458 * 0.58) };
// beat 16 (r4): the stopwatch's full pose and the count beside it
const DIAL = { cx: 680, cy: 470, r: 290 }, NEEDLE = 238;
const RD = { x: 1070, y: 300 };
const QUESTION = ["Where does the latest 10-K still mention", "the Flight 1282 lawsuits?"];

// Savant's real follow-up answer, verbatim from followup-answer.png; *…* are the spans the app sets in bold.
const ANSWER_P1 = "The latest 10-K, filed *2026-01-30*, does *not* use the name “Flight 1282.” It instead refers to the *January 2024 737-9 door plug accident*.";
const ANSWER_P2a = "The still-persisting legal-action language is in ";
const ANSWER_NOTE = "Item 8, Note 23, Legal Proceedings";
const ANSWER_QUOTE = "“Multiple investigations and legal actions, including securities lawsuits, were also initiated as a result of the January 2024 737-9 door plug accident.”";
const ANSWER_P2b = " The same accident is also referenced in *Item 1, Business — Regulatory Matters (Commercial Aircraft*) and in the *Item 7 Overview*, but those passages do not specifically describe the Flight 1282 lawsuits. ";
const ANSWER_DOLLAR = "No separate dollar figure is stated for those lawsuits in the latest 10-K;";
const ANSWER_P2c = " Note 23 says the Company cannot reasonably estimate a range of loss not covered by insurance and in excess of accrued amounts.";
const ANSWER_FOOT = "423,040 of 423,086 input tokens served from cache (100%), answered in 10.8 s.";
const bold = (s) => s.replace(/\*([^*]+)\*/g, "<b>$1</b>");
const words = (s, cls) => { const w = s.split(" "); return w.map((x, i) => `<span class="${cls}">${x}${i < w.length - 1 ? " " : ""}</span>`).join(""); };

// beat 20 (r3): five cards in one centred row
const G20 = { x0: 112, step: 344, w: 320, h: 290, y: 380 };
// run-error.png text lines in 1920-wide frame px (pixel scan of the capture).
const ERR = { head: [133, 1130, 276, 328], nothing: [623, 1130], l1: [133, 814, 361, 385], l2: [134, 814, 426, 449], card: [112, 1391, 204, 624] };

export const B = [
  // 10 · The real progress view (the 2× still), a live counter and bar over it; the camera eases back to the full frame.
  {
    id: "s10",
    css: `
$ #s10-camv { position: absolute; inset: 0; transform-origin: 50% 30%; }
$ #s10-img { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
$ #s10-mask { left: 1540px; top: 262px; width: 310px; height: 118px; background: #ECEFF6; }
$ #s10-cnt { right: 103px; top: 256px; display: flex; align-items: baseline; gap: 6px; font-weight: 500; color: ${C.ink}; }
$ #s10-n { font-size: 119px; letter-spacing: -0.035em; line-height: 1; font-variant-numeric: tabular-nums; }
$ #s10-u { font-size: 30px; color: ${C.muted}; font-weight: 400; }
$ #s10-track { left: 72px; top: 440px; width: 1776px; height: 7px; background: #DCE1EC; }
$ #s10-bar { position: absolute; left: 0; top: 0; width: 1776px; height: 7px; background: ${C.cobalt}; transform-origin: 0 50%; }
$ #s10-tag { right: 120px; top: 800px; font-size: 26px; color: ${C.muted}; display: flex; align-items: center; gap: 12px; background: rgba(236,239,246,.94); padding: 8px 14px; border-radius: 6px; }
$ #s10-tag i { display: block; width: 10px; height: 10px; border-radius: 50%; background: ${C.cobalt}; }`,
    html: `
<div id="s10-camv">
  <img id="s10-img" src="assets/ui/progress.png" alt="Elide progress view: reading every page of BA's last five annual reports" />
  <div class="abs" id="s10-mask"></div>
  <p class="abs" id="s10-cnt"><span id="s10-n">0.0</span><span id="s10-u">s</span></p>
  <div class="abs" id="s10-track"><div id="s10-bar"></div></div>
</div>
<p class="abs mono" id="s10-tag"><i></i>62 s live run, sped up</p>`,
    js: `
// r2: the progress view wipes down over the cobalt field from the top edge, while beat 09's white stroke
// stretches out into this view's own track (y 440–447); its end state at 49.6 is unchanged for s11.
tl.fromTo("#s10-mv", { clipPath: "inset(0px 0px 100% 0px)" }, { clipPath: "inset(0px 0px 0% 0px)", duration: 0.8, ease: "power3.inOut" }, 0);
tl.fromTo("#s10-camv", { scale: 1.015 }, { scale: 1.0, duration: at(49.4), ease: "sine.out" }, 0);
const n10 = document.getElementById("s10-n"), bar10 = document.getElementById("s10-bar"), o10 = { v: 0 };
const paint10 = () => { n10.textContent = o10.v.toFixed(1); bar10.style.transform = "scaleX(" + (o10.v >= 61.4 ? 1 : Math.max(0.004, Math.min(0.985, 0.01815 * o10.v - 0.0035))) + ")"; };
paint10();
tl.fromTo(o10, { v: 0 }, { v: 61.4, duration: at(49.35) - at(47.7), ease: "none", onUpdate: paint10 }, at(47.7));
tl.fromTo("#s10-cnt", { scale: 1 }, { keyframes: [ { scale: 1.06, duration: 0.1, ease: "power2.out" }, { scale: 1, duration: 0.35, ease: "power2.out" } ], transformOrigin: "100% 80%" }, at(49.35));
POP("#s10-tag", 47.9);`,
  },

  // 11 · The finished bar splits the frame open onto the real result; then the five filings side by side.
  {
    id: "s11",
    css: `
$ #s11-z { position: absolute; inset: 0; transform-origin: 50% 44%; overflow: hidden; background: #fff; }
$ #s11-img { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
$ .s11-u { position: absolute; height: 4px; background: ${C.cobalt}; transform-origin: 0 50%; }
$ .s11-e { position: absolute; left: 0; top: 0; width: 1920px; height: 7px; background: ${C.cobalt}; }`,
    html: `
<div id="s11-z">
  <img id="s11-img" src="assets/ui/result-top.png" alt="Elide result: Boeing quietly dropped 3 risk warnings. 1 still sits in the footnotes." />
${[[1138, 1269, 392], [1297, 1428, 392], [1458, 1589, 392], [1618, 1749, 392], [1138, 1269, 460]].map(([x0, x1, y]) => `  <div class="s11-u" style="left:${x0}px; top:${y}px; width:${x1 - x0}px;"></div>`).join("\n")}
</div>
<div class="s11-e" id="s11-e1"></div>
<div class="s11-e" id="s11-e2"></div>`,
    js: `
tl.fromTo("#s11-z", { clipPath: "inset(440px 0px 633px 0px)" }, { clipPath: "inset(144px 0px 0px 0px)", duration: 0.75, ease: "power3.inOut" }, 0);
tl.set("#s11-z", { clipPath: "inset(0px 0px 0px 0px)" }, 0.76);
tl.fromTo("#s11-e1", { y: 440 }, { y: 141, duration: 0.75, ease: "power3.inOut" }, 0);
tl.fromTo("#s11-e2", { y: 440 }, { y: 1082, duration: 0.75, ease: "power3.inOut" }, 0);
tl.to("#s11-e1", { opacity: 0, duration: 0.18 }, 0.62);
// r3: no pan and no crop: the page eases back into a framed window, whole, and holds
tl.fromTo("#s11-z", { scale: 1, borderRadius: 0, boxShadow: "0 0px 0px 0px rgba(10,16,32,0)" }, { scale: 0.9, borderRadius: 16, boxShadow: "0 40px 80px -40px rgba(10,16,32,.35)", duration: 1.6, ease: "power3.inOut" }, 0.85);
tl.to("#s11-z", { scale: 0.915, duration: D - 2.45 - 0.8, ease: "none" }, 2.45);
tl.fromTo(".s11-u", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out", stagger: 0.22 }, at(51.8));
pushOut("#s11-mv", "up");`,
  },

  // 12 · The real customer-financing card, big; the stroke strikes the removed quote.
  {
    id: "s12",
    css: `
$ #s12-mv { transform-origin: 140px 50px; }
$ #s12-win { left: 140px; top: 50px; width: 1640px; height: 830px; border-radius: 18px; box-shadow: 0 30px 70px -40px rgba(10,16,32,.35); }
$ #s12-img { width: 1640px; }
$ .s12-u { position: absolute; height: 5px; background: ${C.cobalt}; transform-origin: 0 50%; }`,
    html: `
<div class="shot" id="s12-win">
  <img id="s12-img" src="assets/ui/card-2.png" alt="Deleted risk card: concentration of the customer financing portfolio" />
${CARD2_UNDER.map(([x, y, w], i) => `  <div class="s12-u" id="s12-u${i + 1}" style="left:${r(x * K12)}px; top:${r(y * K12)}px; width:${r(w * K12)}px;"></div>`).join("\n")}
  <svg class="abs" style="left:0; top:0;" width="1640" height="830" viewBox="0 0 1640 830" fill="none">
${CARD2_STRIKES.map(([y, x0, x1]) => `    <path class="s12-st" d="M${r(x0 * K12 - 8)} ${r(y * K12)} H${r(x1 * K12 + 8)}" stroke="${C.cobalt}" stroke-width="6" stroke-linecap="round"/>`).join("\n")}
  </svg>
</div>`,
    js: `
pushIn("#s12-mv", "up");
tl.fromTo("#s12-cam", { x: 0, y: 0, scale: 1 }, { x: -46, y: -36, scale: 1.04, duration: D - 2.4, ease: "sine.inOut" }, 0.8);
tl.to("#s12-cam", { x: 0, y: 0, scale: 1, duration: 0.8, ease: "power2.inOut" }, D - 1.6);
tl.fromTo("#s12-u1", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power2.out" }, at(55.8));
tl.fromTo("#s12-u2", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power2.out" }, at(57.5));
draw(".s12-st", 58.3, 0.3, "power2.inOut", 0.2);
// at 59.8 beat 13 takes over with an identical copy of this card on top and pulls it back (FLIP)
tl.set("#s12-mv", { opacity: 0 }, at(59.9));`,
  },

  // 13 · The three real cards (r3): the struck card pulls back into the middle of a stack of three crisp heading strips;
  // its neighbours slide in above and below it; 01 / 02 / 03 land on "three". No blur anywhere.
  {
    id: "s13",
    css: `
$ .s13-s { position: absolute; left: ${ST13.x}px; width: ${ST13.w}px; height: ${ST13.h}px; border-radius: 14px; overflow: hidden; background: #fff; box-shadow: 0 24px 50px -34px rgba(10,16,32,.4); }
$ .s13-s img { position: absolute; left: 0; top: 0; width: ${ST13.w}px; }
$ #s13-c2 { left: 140px; top: 50px; width: 1640px; height: 830px; border-radius: 18px; box-shadow: 0 30px 70px -40px rgba(10,16,32,.35); transform-origin: 0 0; background: #fff; }
$ .s13-u { position: absolute; height: 5px; background: ${C.cobalt}; }
$ .s13-tag { left: ${ST13.x - 128}px; width: 96px; text-align: right; font-weight: 600; font-size: 56px; letter-spacing: -0.03em; color: ${C.cobalt}; line-height: 1; }`,
    html: `
<div class="s13-s" id="s13-c1" style="top:${ST13.y[0]}px;"><img src="assets/ui/card-1.png" alt="Deleted risk: Spirit AeroSystems acquisition" /></div>
<div class="s13-s" id="s13-c3" style="top:${ST13.y[2]}px;"><img src="assets/ui/card-3.png" alt="Deleted risk: COVID-19 pandemic" /></div>
<div class="shot" id="s13-c2"><img src="assets/ui/card-2.png" style="width:1640px;" alt="Deleted risk: customer financing concentration" />
${CARD2_UNDER.map(([x, y, w]) => `  <div class="s13-u" style="left:${r(x * K12)}px; top:${r(y * K12)}px; width:${r(w * K12)}px;"></div>`).join("\n")}
  <svg class="abs" style="left:0; top:0;" width="1640" height="830" viewBox="0 0 1640 830" fill="none">
${CARD2_STRIKES.map(([y, x0, x1]) => `    <path d="M${r(x0 * K12 - 8)} ${r(y * K12)} H${r(x1 * K12 + 8)}" stroke="${C.cobalt}" stroke-width="6" stroke-linecap="round"/>`).join("\n")}
  </svg>
</div>
${[0, 1, 2].map((i) => `<p class="abs s13-tag" id="s13-t${i}" style="top:${ST13.y[i] + 34}px;">0${i + 1}</p>`).join("\n")}`,
    js: `
// the FLIP: the struck card (identical to beat 12's) shrinks into the middle strip, cropping to its heading
const k = ${ST13.w} / 1640;
tl.fromTo("#s13-c2", { scale: 1, x: 0, y: 0, clipPath: "inset(0px 0px 0px 0px round 18px)" }, { scale: k, x: ${ST13.x} - 140, y: ${ST13.y[1]} - 50, clipPath: "inset(0px 0px " + (830 - ${ST13.h} / k) + "px 0px round " + (14 / k) + "px)", duration: 0.85, ease: "power3.inOut" }, 0);
tl.fromTo("#s13-c1", { y: -480 }, { y: 0, duration: 0.85, ease: "power3.out" }, 0.1);
tl.fromTo("#s13-c3", { y: 520 }, { y: 0, duration: 0.85, ease: "power3.out" }, 0.16);
tl.fromTo("#s13-cam", { x: 0, y: 0 }, { x: -10, y: -6, duration: D - 0.8, ease: "none" }, 0);
$$(".s13-tag").forEach((el, i) => tl.fromTo(el, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.4, ease: "power3.out" }, at(61.82) + i * 0.14));
pushOut("#s13-mv", "left");`,
  },

  // 14 · Moved, not deleted: a strike draws on, then draws back.
  {
    id: "s14",
    css: `
$ #s14-win { left: 520px; top: 40px; width: 768px; height: 862px; border-radius: 16px; box-shadow: 0 30px 70px -40px rgba(10,16,32,.35); background: #fff; }
$ #s14-doc { position: absolute; left: 0; top: 0; width: 768px; }
$ #s14-doc img { width: 768px; }
$ .s14-u { position: absolute; height: 4px; background: ${C.cobalt}; transform-origin: 0 50%; opacity: .55; }
$ #s14-note { left: 1350px; top: 300px; font-size: 28px; line-height: 1.45; color: ${C.muted}; width: 420px; }`,
    html: `
<div class="shot" id="s14-win"><div id="s14-doc">
  <img src="assets/ui/moved.png" alt="Moved, not deleted panel from the live result" />
  <div class="s14-u" style="left:60px; top:161px; width:644px;"></div>
  <div class="s14-u" style="left:58px; top:205px; width:252px;"></div>
  <svg class="abs" style="left:0; top:0;" width="768" height="400" viewBox="0 0 768 400" fill="none"><path class="s14-st" d="M54 271 H498" stroke="${C.cobalt}" stroke-width="5" stroke-linecap="round"/></svg>
</div></div>
<p class="abs mono" id="s14-note">Reworded or relocated: not counted as a deletion.</p>`,
    js: `
pushIn("#s14-mv", "left");
tl.fromTo("#s14-cam", { scale: 1 }, { scale: 1.02, transformOrigin: "904px 470px", duration: D - 1.6, ease: "none" }, 0.8);
draw(".s14-st", 64.35, 0.45, "power2.out");
undraw(".s14-st", 65.0, 0.5, "power2.inOut");
tl.fromTo(".s14-u", { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power2.out", stagger: 0.18 }, at(66.4));
POP("#s14-note", 66.7, { x: -16, opacity: 0 });
pushOut("#s14-mv", "up");`,
  },

  // 15 · The filings stay cached; the question is typed, letter by letter, into the real follow-up box; Ask Savant.
  {
    id: "s15",
    css: `
$ #s15-cam { transform-origin: 0 0; }
$ #s15-k { left: 150px; top: 176px; font-size: 28px; color: ${C.muted}; }
$ .s15-f { left: 150px; width: 560px; height: 72px; background: #fff; border-radius: 12px; display: flex; align-items: center; padding: 0 22px; gap: 16px; box-shadow: 0 10px 24px -18px rgba(10,16,32,.35); }
$ .s15-f b { font-weight: 500; font-size: 28px; }
$ .s15-f .c { margin-left: auto; font-size: 28px; color: ${C.cobalt}; }
$ #s15-win { left: ${PANEL15.x}px; top: ${PANEL15.y}px; width: 960px; height: ${r((915 - TOP15) * K15)}px; border-radius: 16px; background: #fff; box-shadow: 0 30px 70px -40px rgba(10,16,32,.35); }
$ #s15-img { width: 960px; top: ${-TOP15 * K15}px; }
$ #s15-mask { position: absolute; left: ${p15(62, 0)[0]}px; top: ${p15(0, 312)[1]}px; width: ${r(626 * K15)}px; height: ${r(166 * K15)}px; background: #fff; }
$ #s15-focus { position: absolute; left: ${p15(56, 0)[0]}px; top: ${p15(0, 306)[1]}px; width: ${r(656 * K15)}px; height: ${r(192 * K15)}px; border: 4px solid ${C.cobalt}; border-radius: 12px; }
$ #s15-veil { position: absolute; left: ${p15(56, 0)[0]}px; top: ${p15(0, 306)[1]}px; width: ${r(656 * K15)}px; height: ${r(192 * K15)}px; border-radius: 12px; box-shadow: 0 0 0 1600px rgba(255,255,255,.86); }
$ #s15-typed { position: absolute; left: ${p15(87, 0)[0]}px; top: ${p15(0, 329)[1]}px; font-size: 33px; line-height: ${r(46 * K15)}px; color: ${C.ink}; white-space: pre; }
$ #s15-typed .ch { opacity: 0; }
$ #s15-ripple { left: ${BTN15[0] - PANEL15.x - 40 + PANEL15.x}px; top: ${BTN15[1] - 40}px; width: 80px; height: 80px; border-radius: 50%; border: 5px solid ${C.cobalt}; }`,
    html: `
<p class="abs mono" id="s15-k">All five filings stay cached</p>
${["FY2025", "FY2024", "FY2023", "FY2022", "FY2021"].map((y, i) => `<div class="abs s15-f" style="top:${236 + i * 88}px;"><b>${y} 10-K</b><span class="mono c">cached</span></div>`).join("\n")}
<div class="shot" id="s15-win">
  <img id="s15-img" src="assets/ui/followup-answer.png" alt="Elide follow-up box: Your question, suggestions, Ask Savant" />
  <div id="s15-mask"></div>
  <div id="s15-veil"></div>
  <div id="s15-focus"></div>
  <div id="s15-typed">${QUESTION.map((ln) => `<div>${[...ln].map((c) => `<span class="ch">${c === " " ? " " : c}</span>`).join("")}</div>`).join("")}</div>
</div>
<div class="abs" id="s15-ripple"></div>
${CURSOR("s15-cursor", 1500, 720)}`,
    js: `
pushIn("#s15-mv", "up");
POP("#s15-k", 71.5);
$$(".s15-f").forEach((el, i) => POP(el, 71.7 + i * 0.12, { x: -30, opacity: 0 }, 0.45));
tl.fromTo(".s15-f .c", { opacity: 0, scale: .8 }, { opacity: 1, scale: 1, duration: 0.3, stagger: 0.1, ease: "back.out(2)" }, at(73.2));
// camera: wide (both columns whole) → push onto the question box while it types → back to the wide shot, then a slow push on Ask Savant
const BX = ${PANEL15.x} + ${p15(384, 0)[0]}, BY = ${PANEL15.y} + ${p15(0, 402)[1]}, BTN = [${BTN15[0]}, ${BTN15[1]}];
const camAt = (s, px, py, fx, fy) => ({ scale: s, x: +(fx - px * s).toFixed(1), y: +(fy - py * s).toFixed(1) });
tl.fromTo("#s15-cam", { scale: 1, x: 0, y: 0 }, { keyframes: [
  { scale: 1.025, x: -14, y: -8, duration: at(75.5) - 0.8, ease: "sine.inOut" },
  { ...camAt(1.5, BX, BY, 960, 470), duration: 0.9, ease: "power3.inOut" },
  { ...camAt(1.58, BX + 40, BY, 960, 470), duration: 3.0, ease: "sine.inOut" },
  { scale: 1, x: 0, y: 0, duration: 0.8, ease: "power3.inOut" },
  { ...camAt(1.04, BTN[0], BTN[1], BTN[0], BTN[1]), duration: at(82.9) - at(80.25), ease: "sine.inOut" } ] }, 0.8);
tl.fromTo("#s15-focus", { opacity: 0 }, { opacity: 1, duration: 0.2 }, at(75.7));
// focus: while the camera is on the box, the rest of the panel sinks under a paper veil (the caption reads on clean paper)
tl.fromTo("#s15-veil", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, at(75.5));
tl.to("#s15-veil", { opacity: 0, duration: 0.6, ease: "power2.inOut" }, at(79.45));
// r3: the cached list steps out while the camera is pushed in, so the frame edge never cuts through it
tl.to(["#s15-k", ".s15-f"], { opacity: 0, duration: 0.3, ease: "power1.in" }, at(75.45));
tl.fromTo(["#s15-k", ".s15-f"], { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.out", immediateRender: false }, at(80.15));
// typewriter: one span per character, a steady hand with small irregular gaps and a beat at each space
const chars = $$("#s15-typed .ch");
const gaps = chars.map((c, i) => 0.045 + 0.018 * Math.abs(Math.sin(i * 12.9898) % 1) + (c.textContent === " " ? 0.035 : 0));
const T0 = 76.15, T1 = 79.35, sum = gaps.reduce((a, b) => a + b, 0);
let t = T0;
const CARET = "3px 0 0 0 ${C.ink}";
tl.set(chars, { boxShadow: "0px 0 0 0 rgba(0,0,0,0)" }, 0);
chars.forEach((c, i) => {
  tl.set(c, { opacity: 1, boxShadow: CARET }, at(t));
  if (i > 0) tl.set(chars[i - 1], { boxShadow: "0px 0 0 0 rgba(0,0,0,0)" }, at(t));
  t += gaps[i] * (T1 - T0) / sum;
});
for (let k = 0, tt = T1 + 0.4; tt < 80.5; tt += 0.4, k++) tl.set(chars[chars.length - 1], { boxShadow: k % 2 ? CARET : "0px 0 0 0 rgba(0,0,0,0)" }, at(tt));
tl.set(chars[chars.length - 1], { boxShadow: "0px 0 0 0 rgba(0,0,0,0)" }, at(80.5));
tl.fromTo("#s15-cursor", { x: 0, y: 0, opacity: 0 }, { x: BTN[0] - 1501, y: BTN[1] - 721, opacity: 1, duration: 0.75, ease: "power2.inOut" }, at(79.6));
tl.to("#s15-cursor", { keyframes: [ { scale: .88, duration: 0.08 }, { scale: 1, duration: 0.25 } ] }, at(80.42));
tl.fromTo("#s15-ripple", { scale: 0, opacity: .8 }, { scale: 2.4, opacity: 0, duration: 0.6, ease: "power2.out" }, at(80.5));
tl.to("#s15-cursor", { opacity: 0, duration: 0.3 }, at(81.2));`,
  },

  // 16 · PAYOFF (r4): elapsed time is the graphic. On the press (80.5) a small stopwatch starts beside Ask Savant and
  // runs in real time through the silence; at 82.2 cobalt floods out of the button and the watch becomes the big dial,
  // fast-forwarding to 10.8 s, which locks on "later" (84.06). The dial folds into a side panel; on "pointed" (84.86)
  // its needle's line draws on as an amber pointer to Note 23, and the real answer unfurls from the pointer's tip.
  // On "no dollar figure" an empty dollar field waits with a cursor and is tagged NOT STATED.
  {
    id: "s16",
    css: `
$ #s16-flood { position: absolute; inset: 0; background: ${C.cobalt}; }
$ #s16-dialw { position: absolute; left: ${DIAL.cx - DIAL.r - 40}px; top: ${DIAL.cy - DIAL.r - 40}px; width: ${2 * DIAL.r + 80}px; height: ${2 * DIAL.r + 80}px; color: ${C.cobalt}; transform-origin: 50% 50%; }
$ #s16-dialw svg { width: 100%; height: 100%; overflow: visible; }
$ #s16-num { position: absolute; left: ${RD.x}px; top: ${RD.y}px; margin: 0; font-weight: 600; font-size: 220px; line-height: 1; letter-spacing: -0.04em; color: ${C.cobalt}; white-space: nowrap; transform-origin: 0 0; font-variant-numeric: tabular-nums; }
$ #s16-from { position: absolute; left: ${RD.x + 6}px; top: ${RD.y + 236}px; margin: 0; font-weight: 500; font-size: 46px; color: ${C.pale}; white-space: nowrap; transform-origin: 0 0; }
$ #s16-tok { position: absolute; left: ${RD.x + 8}px; top: ${RD.y + 318}px; margin: 0; font-size: 27px; color: #fff; white-space: nowrap; transform-origin: 0 0; }
$ #s16-sped { position: absolute; left: ${DIAL.cx - 300}px; width: 600px; top: ${DIAL.cy - DIAL.r - 92}px; text-align: center; font-size: 20px; letter-spacing: .14em; color: ${C.pale}; }
$ #s16-card { left: 100px; top: 60px; width: 1170px; height: 800px; background: #fff; border-radius: 18px; box-shadow: 0 30px 70px -40px rgba(10,16,32,.35); padding: 46px 60px 0; }
$ #s16-card .k { font-size: 22px; color: ${C.muted}; margin: 0 0 22px; }
$ #s16-card .a { font-family: "Spectral", serif; font-weight: 300; font-size: 33.5px; line-height: 1.45; color: ${C.ink}; margin: 0 0 20px; }
$ #s16-card .a b { font-weight: 400; }
$ #s16-card .f { font-size: 22px; color: ${C.muted}; margin: 8px 0 0; }
$ .s16-hl { background-image: linear-gradient(${C.amber}, ${C.amber}); background-repeat: no-repeat; background-size: 0% 100%; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
$ #s16-ptr { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
$ #s16-usd { position: absolute; left: 1340px; top: 640px; width: 470px; height: 190px; }
$ #s16-usd .l { position: absolute; left: 0; top: 0; margin: 0; font-size: 17px; letter-spacing: .12em; color: ${C.pale}; white-space: nowrap; }
$ #s16-usd .d { position: absolute; left: 0; top: 34px; margin: 0; font-weight: 600; font-size: 100px; line-height: 1; color: #fff; }
$ #s16-usd .slot { position: absolute; left: 76px; top: 112px; width: 300px; height: 0; border-top: 5px dashed rgba(255,255,255,.55); }
$ #s16-usd .cur { position: absolute; left: 84px; top: 46px; width: 6px; height: 64px; background: #fff; }
$ #s16-usd .tag { position: absolute; left: 196px; top: 54px; margin: 0; padding: 8px 18px; border-radius: 8px; background: ${C.crimson}; color: #fff; font-size: 24px; letter-spacing: .1em; transform-origin: 50% 50%; white-space: nowrap; }`,
    html: `
<div class="abs" id="s16-card">
  <p class="mono k">SubQ Savant · answer · verbatim from the live run</p>
  <p class="a">${bold(ANSWER_P1)}</p>
  <p class="a">${ANSWER_P2a}<b><span class="s16-hl" id="s16-note">${ANSWER_NOTE}</span></b>: ${words(ANSWER_QUOTE, "s16-hl s16-q")}${bold(ANSWER_P2b)}${words(ANSWER_DOLLAR, "s16-hl s16-d")}${ANSWER_P2c}</p>
  <p class="f">${ANSWER_FOOT}</p>
</div>
<div id="s16-flood"></div>
<p class="abs mono" id="s16-sped">ANSWER TIME · SPED UP</p>
<div id="s16-dialw"><svg viewBox="${-DIAL.r - 40} ${-DIAL.r - 40} ${2 * DIAL.r + 80} ${2 * DIAL.r + 80}">
  <circle id="s16-sweep" r="${DIAL.r - 58}" fill="none" stroke="currentColor" stroke-opacity=".2" stroke-width="64" transform="rotate(-90)" pathLength="1" stroke-dasharray="0 1"/>
  <circle r="${DIAL.r}" fill="none" stroke="currentColor" stroke-width="6" vector-effect="non-scaling-stroke"/>
  ${Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2, M = i % 5 === 0, r0 = DIAL.r - (M ? 34 : 18), r1 = DIAL.r - 6; return `<line class="s16-tk" x1="${r(Math.sin(a) * r0)}" y1="${r(-Math.cos(a) * r0)}" x2="${r(Math.sin(a) * r1)}" y2="${r(-Math.cos(a) * r1)}" stroke="currentColor" stroke-width="${M ? 5 : 2.5}" stroke-linecap="round"/>`; }).join("")}
  ${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2, rr = DIAL.r - 66; return `<text class="s16-tn" x="${r(Math.sin(a) * rr)}" y="${r(-Math.cos(a) * rr + 8)}" text-anchor="middle" font-family="IBM Plex Mono" font-size="24" fill="currentColor" fill-opacity=".75">${i}</text>`; }).join("")}
  <g id="s16-needle"><line x1="0" y1="34" x2="0" y2="${-NEEDLE}" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><circle r="14" fill="currentColor"/></g>
  <circle id="s16-pulse" r="${DIAL.r}" fill="none" stroke="currentColor" stroke-width="4"/>
</svg></div>
<p id="s16-num">0.0 s</p>
<p id="s16-from">answered from cache</p>
<p class="mono" id="s16-tok">423,040 of 423,086 tokens from cache</p>
<svg id="s16-ptr" viewBox="0 0 1920 1080" fill="none"><path id="s16-pline" d="M0 0" stroke="#F0A81E" stroke-width="6" stroke-linecap="round"/><circle id="s16-pdot" r="11" fill="#F0A81E"/></svg>
<div id="s16-usd">
  <p class="mono l">DOLLAR FIGURE FOR THE LAWSUITS</p>
  <p class="d">$</p><i class="slot"></i><i class="cur" id="s16-ucur"></i>
  <p class="mono tag" id="s16-utag">NOT STATED</p>
</div>`,
    js: `
const BX = ${BTN15[0]}, BY = ${BTN15[1]};
const DC = [${DIAL.cx}, ${DIAL.cy}], DR = ${DIAL.r};
// poses: the chip beside Ask Savant (80.55), the full dial (82.2–84.3), the side panel (84.3 on)
const CHIP = { cx: BX + 168, cy: BY, s: 36 / DR };
const PAN = { cx: 1575, cy: 222, s: 118 / DR };
const dialPose = (p) => ({ x: p.cx - DC[0], y: p.cy - DC[1], scale: p.s });
tl.set(["#s16-flood", "#s16-card", "#s16-sped", "#s16-from", "#s16-tok", "#s16-ptr", "#s16-usd", "#s16-pulse"], { opacity: 0 }, 0);
tl.set(["#s16-dialw", "#s16-num"], { opacity: 0 }, 0);
// the chip: a small watch and its count, starting on the press and running in real time through the silence
tl.set("#s16-dialw", { ...dialPose(CHIP) }, 0);
tl.set("#s16-num", { x: CHIP.cx + 50 - ${RD.x}, y: CHIP.cy - 20 - ${RD.y}, scale: 40 / 220 }, 0);
tl.set(["#s16-dialw", "#s16-num"], { opacity: 1 }, at(80.55));
const v = { t: 0 };
const num = $("#s16-num"), needle = $("#s16-needle"), sweep = $("#s16-sweep");
const show = () => { const t = Math.min(10.8, v.t); num.textContent = t.toFixed(1) + " s"; needle.setAttribute("transform", "rotate(" + (t / 12 * 360).toFixed(2) + ")"); sweep.setAttribute("stroke-dasharray", (t / 12).toFixed(4) + " 1"); };
tl.fromTo(v, { t: 0 }, { t: 1.65, duration: at(82.2) - at(80.55), ease: "none", onUpdate: show }, at(80.55));
// the flood out of Ask Savant; the watch grows into the dial and fast-forwards to 10.8 s, locked on "later"
tl.set("#s16-flood", { opacity: 1, clipPath: "circle(0px at " + BX + "px " + BY + "px)" }, at(82.2));
tl.to("#s16-flood", { clipPath: "circle(2300px at " + BX + "px " + BY + "px)", duration: 0.7, ease: "expo.out" }, at(82.2));
tl.set("#s16-flood", { clipPath: "inset(0px 0px 0px 0px round 0px)" }, at(82.92));
tl.to("#s16-dialw", { x: 0, y: 0, scale: 1, color: "#ffffff", duration: 0.62, ease: "expo.out" }, at(82.22));
tl.to("#s16-num", { x: 0, y: 0, scale: 1, color: "#ffffff", duration: 0.62, ease: "expo.out" }, at(82.22));
tl.fromTo(v, { t: 1.65 }, { t: 10.8, duration: at(84.06) - at(82.24), ease: "power1.in", onUpdate: show, immediateRender: false }, at(82.24));
tl.fromTo("#s16-sped", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, at(82.5));
tl.fromTo("#s16-from", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, at(82.62));
tl.fromTo("#s16-tok", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, at(82.74));
// lock: the needle stops on 10.8, the ring pulses once
tl.fromTo("#s16-pulse", { opacity: 0.9, scale: 1 }, { opacity: 0, scale: 1.18, duration: 0.5, ease: "power2.out", svgOrigin: "0 0" }, at(84.06));
tl.fromTo("#s16-num", { scale: 1 }, { keyframes: [ { scale: 1.05, duration: 0.07, ease: "power2.out" }, { scale: 1, duration: 0.2, ease: "power2.inOut" } ], immediateRender: false }, at(84.06));
// the fold: the flood becomes the side panel and the watch, the count and the token line ride into it
tl.to("#s16-flood", { clipPath: "inset(60px 70px 220px 1300px round 18px)", duration: 0.75, ease: "power3.inOut" }, at(84.3));
tl.to("#s16-dialw", { ...dialPose(PAN), duration: 0.75, ease: "power3.inOut" }, at(84.3));
tl.to("#s16-num", { x: 1418 - ${RD.x}, y: 372 - ${RD.y}, scale: 0.5, duration: 0.75, ease: "power3.inOut" }, at(84.3));
tl.to("#s16-from", { x: 1421 - ${RD.x + 6}, y: 372 + 118 - ${RD.y + 236}, scale: 0.52, duration: 0.75, ease: "power3.inOut" }, at(84.3));
tl.to("#s16-tok", { x: 1340 - ${RD.x + 8}, y: 548 - ${RD.y + 318}, scale: 0.66, duration: 0.75, ease: "power3.inOut" }, at(84.3));
tl.to("#s16-sped", { opacity: 0, duration: 0.25 }, at(84.3));
// "pointed": an amber line leaves the needle's tip along the needle and lands on Note 23; the card unfurls from it
const PR = probe();
const pn = PR.querySelector("#s16-note"), pc = PR.querySelector("#s16-card");
let ox = 0, oy = 0, el = pn; while (el && el !== pc) { ox += el.offsetLeft; oy += el.offsetTop; el = el.offsetParent; }
PR.remove();
const TX = 100 + ox + 150, TY = 60 + oy + 6;
const A = 324 * Math.PI / 180, NL = ${NEEDLE} * PAN.s;
const T0 = [PAN.cx + Math.sin(A) * NL, PAN.cy - Math.cos(A) * NL];
const CP = [T0[0] + Math.sin(A) * 240, T0[1] - Math.cos(A) * 240];
const PD = "M" + T0[0].toFixed(1) + " " + T0[1].toFixed(1) + " Q" + CP[0].toFixed(1) + " " + CP[1].toFixed(1) + " " + TX.toFixed(1) + " " + TY.toFixed(1);
const pl = $("#s16-pline"); pl.setAttribute("d", PD); pl.setAttribute("pathLength", "1"); pl.style.strokeDasharray = "1 2";
tl.set("#s16-ptr", { opacity: 1 }, at(84.86));
tl.fromTo(pl, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.4, ease: "power2.inOut" }, at(84.86));
const dot = { k: 0 };
const qp = (k) => { const a = (1 - k) * (1 - k), b = 2 * k * (1 - k), c = k * k; return [a * T0[0] + b * CP[0] + c * TX, a * T0[1] + b * CP[1] + c * TY]; };
const pd = $("#s16-pdot");
const mv = () => { const [x, y] = qp(dot.k); pd.setAttribute("cx", x.toFixed(1)); pd.setAttribute("cy", y.toFixed(1)); };
tl.fromTo(dot, { k: 0 }, { k: 1, duration: 0.4, ease: "power2.inOut", onUpdate: mv }, at(84.86));
tl.set("#s16-card", { opacity: 1, clipPath: "circle(0px at " + (TX - 100) + "px " + (TY - 60) + "px)" }, at(85.18));
tl.to("#s16-card", { clipPath: "circle(1500px at " + (TX - 100) + "px " + (TY - 60) + "px)", duration: 0.62, ease: "power2.in" }, at(85.18));
tl.set("#s16-card", { clipPath: "none" }, at(85.82));
// the pointer retracts into Note 23 as its highlight lands
tl.to(pl, { strokeDashoffset: -1, duration: 0.35, ease: "power2.in" }, at(85.6));
tl.to("#s16-pdot", { opacity: 0, duration: 0.2 }, at(85.85));
tl.fromTo("#s16-cam", { scale: 1, x: 0, y: 0 }, { scale: 1.03, x: -16, y: -6, duration: at(92.2) - at(85.9), ease: "sine.inOut" }, at(85.9));
tl.to("#s16-note", { backgroundSize: "100% 100%", duration: 0.45, ease: "power2.out" }, at(85.54));
tl.to(".s16-q", { backgroundSize: "100% 100%", duration: 0.12, ease: "none", stagger: 1.25 / 22 }, at(86.78));
tl.to(".s16-d", { backgroundSize: "100% 100%", duration: 0.1, ease: "none", stagger: 0.07 }, at(89.58));
// "no dollar figure": the empty field, its cursor waiting; NOT STATED on "figure"
tl.set("#s16-usd", { opacity: 1 }, at(89.55));
tl.fromTo("#s16-usd .l", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }, at(89.55));
tl.fromTo("#s16-usd .d", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, at(89.6));
tl.fromTo("#s16-usd .slot", { scaleX: 0, transformOrigin: "0 50%" }, { scaleX: 1, duration: 0.35, ease: "power2.out" }, at(89.9));
tl.set("#s16-ucur", { opacity: 0 }, 0);
for (let t = 90.0, on = true; t < 92.3; t += 0.3, on = !on) tl.set("#s16-ucur", { opacity: on ? 1 : 0 }, at(t));
tl.set("#s16-utag", { opacity: 0 }, 0);
tl.fromTo("#s16-utag", { opacity: 0, scale: 1.6, rotation: -8 }, { opacity: 1, scale: 1, rotation: -4, duration: 0.16, ease: "power4.out", immediateRender: false }, at(90.38));
pushOut("#s16-mv", "up");`,
  },

  // 17 · The real receipt prints: $0.0066 on a cached read, with the cold-read truth beside it.
  {
    id: "s17",
    css: `
$ #s17-slot { left: ${RC.x - 18}px; top: ${RC.y - 14}px; width: ${RC.w + 36}px; height: 16px; background: ${C.ink}; border-radius: 8px; }
$ #s17-win { left: ${RC.x - 30}px; top: ${RC.y - 6}px; width: ${RC.w + 60}px; height: ${RC.h + 60}px; }
$ #s17-paper { position: absolute; left: 30px; top: 6px; width: ${RC.w}px; height: ${RC.h}px; box-shadow: 0 30px 60px -30px rgba(10,16,32,.3); border-radius: 0 0 12px 12px; overflow: hidden; }
$ #s17-paper img { display: block; width: ${RC.w}px; }
$ #s17-big { left: 140px; top: 230px; font-size: 190px; }
$ #s17-sub { left: 152px; top: 440px; font-size: 28px; color: ${C.muted}; }
$ #s17-honest { left: 152px; top: 516px; width: 960px; font-size: 28px; line-height: 1.55; color: ${C.muted}; border-left: 4px solid ${C.line}; padding-left: 22px; }
$ #s17-haiku { left: 152px; top: 712px; font-size: 32px; color: ${C.ink}; }
$ #s17-haiku b { font-weight: 600; }`,
    html: `
<div class="shot" id="s17-win"><div id="s17-paper"><img src="assets/ui/receipt.png" alt="Elide's real no-rationing receipt" /></div></div>
<div class="abs" id="s17-slot"></div>
<p class="abs h" id="s17-big">$0.0066</p>
<p class="abs mono" id="s17-sub">Cost on Savant · the filings were already in cache</p>
<div class="abs mono" id="s17-honest">
  <p style="margin:0;">cached read · a cold read cost <span class="e1">$0.0440</span></p>
  <p style="margin:0;">(<span class="e2">25×</span> less than Haiku), run chatcmpl-mxmwuz41_si3xpt</p>
</div>
<p class="abs" id="s17-haiku">Claude Haiku 5.5, same tokens: <b>$1.1174</b> · 169× more</p>`,
    js: `
pushIn("#s17-mv", "up");
tl.fromTo("#s17-cam", { scale: 1 }, { scale: 1.02, transformOrigin: "960px 470px", duration: D - 1.6, ease: "none" }, 0.8);
tl.fromTo("#s17-paper", { y: -${RC.h + 20} }, { y: 0, duration: 1.95, ease: "power1.out" }, at(92.75));
tl.fromTo("#s17-big", { y: 80, opacity: 0 }, { ...Z, duration: 0.7, ease: "power3.out" }, at(94.45));
POP("#s17-sub", 96.1);
POP("#s17-honest", 99.35, { x: -20, opacity: 0 }, 0.55);
tl.to("#s17-honest .e1", { color: "${C.ink}", fontWeight: 500, duration: 0.25 }, at(101.4));
tl.to("#s17-honest .e2", { color: "${C.cobalt}", fontWeight: 500, duration: 0.25 }, at(102.5));
POP("#s17-haiku", 103.9);
pushOut("#s17-mv", "up");`,
  },

  // 18 · The real proof card rises with the ink and turns in 3D; it flips edge-on into beat 19.
  {
    id: "s18",
    css: `
$ #s18-stage { position: absolute; inset: 0; perspective: 1800px; }
$ #s18-card { position: absolute; left: 410px; top: 160px; width: 1100px; height: 619px; border-radius: 14px; overflow: hidden; box-shadow: 0 60px 120px -40px rgba(0,0,0,.75); }
$ #s18-card img { display: block; width: 1100px; height: 619px; }
$ #s18-glint { position: absolute; left: -600px; top: -100px; width: 300px; height: 900px; background: linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.22), rgba(255,255,255,0)); transform: rotate(18deg); }
$ #s18-lab { left: 150px; top: 830px; font-size: 28px; color: ${C.light}; }`,
    html: `
<div id="s18-stage"><div id="s18-card"><img src="assets/ui/proof-card.png" alt="Elide proof card PNG from the live run" /><div id="s18-glint"></div></div></div>
<p class="abs mono" id="s18-lab">Download proof card · 1200 × 675 PNG</p>`,
    js: `
tl.fromTo("#s18-card", { y: 1080 }, { y: 0, duration: 0.8, ease: "power3.inOut" }, 0);
tl.fromTo("#s18-card", { rotationX: 40, rotationY: -30, rotationZ: -4 }, { rotationX: 12, rotationY: -26, rotationZ: -2, duration: 1.2, ease: "power3.out" }, 0);
tl.to("#s18-card", { rotationX: 4, rotationY: -8, rotationZ: 0, x: 40, duration: 2.6, ease: "sine.inOut" }, 1.2);
tl.to("#s18-card", { rotationX: 0, rotationY: 0, rotationZ: 0, x: 0, duration: 0.75, ease: "power2.inOut" }, at(109.95));
tl.fromTo("#s18-glint", { x: 0 }, { x: 1900, duration: 1.1, ease: "power2.inOut" }, at(108.2));
POP("#s18-lab", 107.4);
tl.to("#s18-lab", { opacity: 0, duration: 0.3 }, at(110.5));
// flip: edge-on at 111.2, where beat 19's screen picks up the turn
tl.to("#s18-card", { rotationY: 90, duration: 0.4, ease: "power2.in" }, at(110.8));
tl.set("#s18-card", { opacity: 0 }, at(111.2));`,
  },

  // 19 · Elide never makes anything up: the other side of the card is a real failed run, the app's own screen.
  {
    id: "s19",
    css: `
$ #s19-stage { position: absolute; inset: 0; perspective: 1800px; }
$ #s19-scr { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; border-radius: 16px; overflow: hidden; transform-origin: 960px 540px; box-shadow: 0 60px 120px -50px rgba(0,0,0,.8); }
$ #s19-pan { position: absolute; inset: 0; transform-origin: 0 0; }
$ #s19-pan img { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
$ .s19-hl { position: absolute; background: ${C.amber}; mix-blend-mode: multiply; transform-origin: 0 50%; border-radius: 3px; }
$ #s19-tag { left: 210px; top: 888px; font-size: 24px; color: ${C.light}; display: flex; align-items: center; gap: 12px; }
$ #s19-tag i { display: block; width: 10px; height: 10px; border-radius: 50%; background: ${C.light}; }
$ .s19-w { left: 1340px; width: 560px; font-size: 104px; line-height: .98; color: #fff; }
$ #s19-w2 { color: ${C.light}; }`,
    html: `
<div id="s19-stage"><div id="s19-scr"><div id="s19-pan">
  <img src="assets/ui/run-error.png" alt="A real failed run: The audit stopped. Nothing was shown." />
  <div class="s19-hl" id="s19-hl1" style="left:${ERR.l1[0] - 6}px; top:${ERR.l1[2] - 5}px; width:${ERR.l1[1] - ERR.l1[0] + 12}px; height:${ERR.l1[3] - ERR.l1[2] + 10}px;"></div>
  <svg class="abs" style="left:0; top:0;" width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
    <path class="s19-st1" d="M${ERR.l2[0] - 4} ${ERR.l2[3] + 9} H${ERR.l2[1] + 6}" stroke="${C.cobalt}" stroke-width="5" stroke-linecap="round"/>
    <path class="s19-st2" d="M${ERR.nothing[0]} ${ERR.head[3] + 12} H${ERR.nothing[1] + 4}" stroke="${C.cobalt}" stroke-width="6" stroke-linecap="round"/>
  </svg>
</div></div></div>
<p class="abs mono" id="s19-tag"><i></i>real run · Savant output unreadable · nothing shown</p>
<p class="abs h s19-w" id="s19-w1" style="top:250px;">Never made up.</p>
<p class="abs h s19-w" id="s19-w2" style="top:500px;">No guesses.</p>`,
    js: `
// the back face of the proof card: same box, turning from edge-on
tl.set("#s19-scr", { opacity: 0 }, 0);
tl.set("#s19-scr", { opacity: 1 }, at(111.2));
tl.fromTo("#s19-scr", { scale: 1100 / 1920, x: 0, y: -70.5, rotationY: -90 }, { rotationY: 0, duration: 0.4, ease: "power2.out", immediateRender: false }, at(111.2));
// it grows into a big framed window, the camera pushes into the error card, then the window steps back for the words
tl.to("#s19-scr", { scale: 1500 / 1920, y: -88, duration: 0.8, ease: "power3.inOut" }, at(111.6));
tl.fromTo("#s19-pan", { scale: 1, x: 0, y: 0 }, { scale: 1.32, x: -31, y: -134, duration: at(117.7) - at(112.2), ease: "sine.inOut" }, at(112.2));
tl.to("#s19-scr", { scale: .62, x: -270, y: -60, duration: 0.9, ease: "power3.inOut" }, at(117.7));
tl.to("#s19-pan", { scale: 1.36, x: -40, y: -142, duration: at(121.6) - at(117.7), ease: "none" }, at(117.7));
POP("#s19-tag", 112.0, { y: 10, opacity: 0 }, 0.5);
tl.to("#s19-tag", { x: -115, y: -48, duration: 0.9, ease: "power3.inOut" }, at(117.7));
draw(".s19-st1", 112.56, 0.75, "power2.inOut");
tl.fromTo("#s19-hl1", { scaleX: 0 }, { scaleX: 1, duration: 0.55, ease: "power2.inOut" }, at(114.85));
draw(".s19-st2", 116.7, 0.5, "power2.out");
tl.fromTo("#s19-w1", { y: 60, opacity: 0 }, { ...Z, duration: 0.6, ease: "power3.out" }, at(118.2));
tl.fromTo("#s19-w2", { y: 60, opacity: 0 }, { ...Z, duration: 0.6, ease: "power3.out" }, at(120.1));
tl.to("#s19-w2", { keyframes: [ { scale: 1.05, duration: 0.1, ease: "power2.out" }, { scale: 1, duration: 0.4, ease: "power2.out" } ], transformOrigin: "0% 50%" }, at(120.75));
pushOut("#s19-mv", "up");`,
  },

  // 20 · Five companies: the chips fold into the stroke of the mark; 15/15, 0/15 and $0.1609 land as they are said.
  {
    id: "s20",
    css: `
$ #s20-title { left: ${G20.x0}px; top: ${G20.y - 118}px; font-size: 64px; }
$ .s20-card { position: absolute; top: ${G20.y}px; width: ${G20.w}px; height: ${G20.h}px; border-radius: 20px; background: ${C.surface}; transform-origin: 50% 50%; }
$ .s20-card .in { position: absolute; left: 30px; top: 28px; right: 24px; bottom: 26px; }
$ .s20-card .tk { font-size: 26px; letter-spacing: .04em; color: ${C.cobalt}; margin: 0; }
$ .s20-card .nm { font-size: 54px; font-weight: 500; letter-spacing: -0.025em; margin: 8px 0 0; line-height: 1.05; }
$ .s20-card .dl { position: absolute; left: 0; bottom: 0; margin: 0; padding-top: 16px; border-top: 1px solid ${C.line}; width: 100%; display: flex; align-items: baseline; gap: 14px; }
$ .s20-card .dl b { font-weight: 600; font-size: 84px; line-height: .8; letter-spacing: -0.04em; color: ${C.cobalt}; }
$ .s20-card .dl span { font-size: 22px; line-height: 1.25; color: ${C.muted}; }
$ .s20-slot { position: absolute; top: ${G20.y}px; width: ${G20.w}px; height: ${G20.h}px; border-radius: 20px; border: 2px dashed ${C.line}; box-sizing: border-box; }
$ .s20-dot { position: absolute; width: 34px; height: 34px; margin: -17px 0 0 -17px; border-radius: 50%; background: #fff; border: 7px solid ${C.cobalt}; }
$ .s20-dl { position: absolute; font-size: 22px; color: ${C.cobalt}; white-space: nowrap; }
$ #s20-big { left: 820px; top: 380px; font-size: 210px; }
$ #s20-big i { font-style: normal; color: ${C.line}; }
$ #s20-bigl { left: 830px; top: 600px; font-size: 30px; color: ${C.muted}; width: 900px; line-height: 1.3; }
$ .s20-n { font-size: 112px; }
$ .s20-l { font-size: 28px; color: ${C.muted}; width: 480px; line-height: 1.3; }`,
    html: `
<p class="abs lbl" id="s20-title">Five companies</p>
<svg class="abs" style="left:0; top:0;" width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
  <g transform="translate(120 380) scale(20)"><path id="s20-mp" class="s20-mark" d="${MARK_D}" stroke="${C.cobalt}" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>
${[0, 1, 2, 3, 4].map((i) => `<div class="s20-slot" style="left:${G20.x0 + i * G20.step}px;"></div>`).join("")}
${[["BA", "Boeing"], ["NVDA", "Nvidia"], ["TSLA", "Tesla"], ["SMCI", "Supermicro"], ["META", "Meta"]].map(([t, n], i) => `<div class="s20-card" style="left:${G20.x0 + i * G20.step}px;"><div class="in"><p class="mono tk">${t}</p><p class="nm">${n}</p><p class="dl"><b>3</b><span class="mono">deleted<br />warnings</span></p></div></div>
<div class="s20-dot" id="s20-dot${i}"></div><p class="mono s20-dl" id="s20-dl${i}">${t}</p>`).join("\n")}
<p class="abs h" id="s20-big"><span id="s20-15">15</span><span id="s20-of"><i>/</i>15</span></p>
<p class="abs" id="s20-bigl">deleted warnings, each confirmed in an earlier SEC filing</p>
<p class="abs h s20-n" id="s20-zero" style="left:830px; top:690px;">0/15</p>
<p class="abs s20-l" id="s20-zerol" style="left:832px; top:818px;">found by searching the latest filings</p>
<p class="abs h s20-n" id="s20-cost" style="left:1340px; top:690px;">$0.1609</p>
<p class="abs s20-l" id="s20-costl" style="left:1342px; top:818px;">for all five audits</p>`,
    js: `
pushIn("#s20-mv", "up");
tl.fromTo("#s20-cam", { x: 16, scale: 1.015 }, { x: -16, scale: 1.0, duration: D - 1.6, ease: "none" }, 0.8);
// title and empty slots ride in with the push, so the frame is composed from its first frame; each card fills its slot on its name
tl.to(".s20-slot", { opacity: 0, duration: 0.3, ease: "power1.out" }, at(128.3));
// r3: the title steps up to the top-left as the cards fold, making room for the count
tl.to("#s20-title", { y: ${96 - (G20.y - 118)}, scale: 54 / 64, transformOrigin: "0% 0%", duration: 0.75, ease: "power3.inOut" }, at(128.3));
// stations on the mark's line, measured once at setup
const mp = document.getElementById("s20-mp"), ML = mp.getTotalLength();
const PTS = [0.04, 0.36, 0.56, 0.76, 0.985].map((f) => { const p = mp.getPointAtLength(f * ML); return [120 + p.x * 20, 380 + p.y * 20]; });
const LOFF = [[-6, 30], [28, -40], [-92, -12], [-40, 30], [26, -8]];
PTS.forEach(([x, y], i) => {
  const d = document.getElementById("s20-dot" + i); d.style.left = x + "px"; d.style.top = y + "px";
  const l = document.getElementById("s20-dl" + i); l.style.left = (x + LOFF[i][0]) + "px"; l.style.top = (y + LOFF[i][1] - 14) + "px";
});
const cards = $$(".s20-card");
[123.38, 124.14, 125.06, 125.94, 127.54].forEach((t, i) => tl.fromTo(cards[i], { y: 40, opacity: 0, scale: .94 }, { y: 0, opacity: 1, scale: 1, duration: 0.42, ease: "back.out(1.6)" }, at(t)));
tl.fromTo(".s20-card .dl", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.22, stagger: 0.04, ease: "power2.out" }, at(127.78));
// fifteen: each card folds into a station on the stroke, and the stroke draws through them
cards.forEach((c, i) => {
  const cx = ${G20.x0} + i * ${G20.step} + ${G20.w / 2}, cy = ${G20.y + G20.h / 2}, t0 = at(128.28) + (4 - i) * 0.04;
  tl.to(c.querySelector(".in"), { opacity: 0, duration: 0.18, ease: "power1.in" }, t0);
  tl.to(c, { x: PTS[i][0] - cx, y: PTS[i][1] - cy, scaleX: 34 / ${G20.w}, scaleY: 34 / ${G20.h}, borderRadius: 160, backgroundColor: "${C.cobalt}", duration: 0.55, ease: "power3.inOut" }, t0);
  tl.set(c, { opacity: 0 }, t0 + 0.55);
  tl.fromTo("#s20-dot" + i, { opacity: 0 }, { opacity: 1, duration: 0.01 }, t0 + 0.54);
});
draw(".s20-mark", 128.6, 1.0, "power2.inOut");
tl.fromTo(".s20-dl", { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.06 }, at(129.9));
tl.fromTo("#s20-15", { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, at(128.8));
tl.fromTo("#s20-of", { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }, at(131.0));
POP("#s20-bigl", 131.8);
POP("#s20-zero", 136.95, { y: 40, opacity: 0 }, 0.55);
POP("#s20-zerol", 137.3);
POP("#s20-cost", 140.3, { y: 40, opacity: 0 }, 0.55);
POP("#s20-costl", 140.4);
pushOut("#s20-mv", "down");`,
  },

  // 21 · Outro: the hook's stroke races through the frame, loops, and the camera pulls back until it is the mark;
  // it runs on to underline the link as it types. Still drifting on the last frame.
  {
    id: "s21",
    css: `
$ #s21-cam { transform-origin: 0 0; }
$ #s21-name { left: 900px; top: 380px; font-size: 150px; color: #fff; }
$ #s21-url { left: 906px; top: 566px; font-size: 38px; color: #fff; white-space: pre; }
$ #s21-url span { opacity: 0; }
$ #s21-by { left: 906px; top: 646px; font-size: 30px; color: ${C.pale}; }
$ #s21-markg, .s21-echo { transform-box: fill-box; }
$ #s21-fig { left: 1290px; top: 738px; }`,
    html: `
<svg class="abs" style="left:0; top:0;" width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
  <g id="s21-markg"><g transform="translate(540 330) scale(11)">
    <path class="s21-echo" id="s21-e1" d="${MARK_D}" stroke="${C.light}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="s21-echo" id="s21-e2" d="${MARK_D}" stroke="${C.light}" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
    <path id="s21-lead" d="M-60 14 H2" stroke="none"/>
    <path id="s21-stroke" d="${MARK_D.replace(/^M2 14/, "M-60 14 H2")}" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  </g></g>
  <path class="s21-ul" d="M831.5 473 C878 473 872 618 920 618 H1362" stroke="${C.light}" stroke-width="4" stroke-linecap="round"/>
</svg>
<p class="abs h" id="s21-name">Elide</p>
<p class="abs mono" id="s21-url">${[..."elide-sec.vercel.app"].map((c) => `<span>${c}</span>`).join("")}</p>
<p class="abs" id="s21-by">Built on SubQ Savant</p>
<svg class="abs" id="s21-fig" width="22" height="46" viewBox="0 0 11 23"><circle cx="5.5" cy="3" r="2.6" fill="${C.ink}"/><path d="M2.5 7 H8.5 V16 H7.3 V23 H3.7 V16 H2.5 Z" fill="${C.ink}"/></svg>`,
    js: `
// one path: a long lead-in (the hook's strike line) and the mark. A visible window [tail, head] runs along it.
const st = document.getElementById("s21-stroke"), lead = document.getElementById("s21-lead");
const F0 = lead.getTotalLength() / st.getTotalLength();
st.setAttribute("pathLength", "1");
const o = { h: 0, t: 0 };
const paint = () => { st.style.strokeDasharray = Math.max(0.0001, o.h - o.t).toFixed(5) + " 3"; st.style.strokeDashoffset = (-o.t).toFixed(5); };
paint();
tl.set(st, { opacity: 0 }, 0);
tl.set(st, { opacity: 1 }, at(141.95));
tl.fromTo(o, { h: 0.3 * F0 }, { h: F0, duration: 0.5, ease: "power1.in", onUpdate: paint }, at(141.95));
tl.fromTo(o, { h: F0 }, { h: 1, duration: 0.75, ease: "power2.out", onUpdate: paint, immediateRender: false }, at(142.45));
tl.fromTo(o, { t: 0 }, { t: F0, duration: 0.7, ease: "power2.inOut", onUpdate: paint }, at(142.4));
// camera: 5× on the strike line, whip-tracking the head, then a long pull back with a roll until the loop is the mark
const cz = (s, wx, wy, fx, fy) => ({ scale: s, x: +(fx - wx * s).toFixed(1), y: +(fy - wy * s).toFixed(1) });
tl.fromTo("#s21-cam", { ...cz(5, 330, 484, 960, 600), rotation: -7 }, { keyframes: [
  { ...cz(5, 440, 484, 960, 600), rotation: -7, duration: at(142.45) - 0.8, ease: "none" },
  { ...cz(2.3, 720, 430, 960, 520), rotation: -3, duration: 0.42, ease: "power2.inOut" },
  { scale: 1, x: 0, y: 0, rotation: 0, duration: 0.48, ease: "power3.out" },
  { ...cz(1.07, 960, 520, 960, 540), rotation: 0, duration: +(D - at(142.45) - 0.9).toFixed(3), ease: "sine.inOut" } ] }, 0.8);
pushIn("#s21-mv", "down");
// lock: a pop and two echoes of the mark ringing out
tl.fromTo("#s21-markg", { scale: 1.1, transformOrigin: "50% 50%" }, { scale: 1, transformOrigin: "50% 50%", duration: 0.55, ease: "back.out(3)", immediateRender: false }, at(143.2));
tl.fromTo(".s21-echo", { opacity: 0, scale: 1, transformOrigin: "50% 50%" }, { keyframes: [ { opacity: .75, duration: 0.02 }, { opacity: 0, scale: 1.7, duration: 1.1, ease: "power2.out" } ], transformOrigin: "50% 50%", stagger: 0.16 }, at(143.2));
tl.fromTo("#s21-name", { clipPath: "inset(0% 100% 0% 0%)", x: -30 }, { clipPath: "inset(0% 0% 0% 0%)", x: 0, duration: 0.6, ease: "power3.out" }, at(143.05));
// the link types as it is said; the stroke runs on from the mark's tail to underline it
const ch = $$("#s21-url span");
const T = [144.64, 144.72, 144.8, 144.88, 144.96, 145.2, 145.3, 145.4, 145.5, 146.04, 146.28, 146.36, 146.44, 146.52, 146.6, 146.68, 146.84, 147.16, 147.24, 147.32];
ch.forEach((c, i) => tl.set(c, { opacity: 1 }, at(T[i])));
draw(".s21-ul", 144.55, 2.85, "power1.inOut");
POP("#s21-by", 147.9, { y: 14, opacity: 0 }, 0.6);
POP("#s21-fig", 143.6, { y: 10, opacity: 0 }, 0.6);`,
  },
];
