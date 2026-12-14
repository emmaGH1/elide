// Beats 10–21: the real run, the follow-up payoff, cost, fail-closed, benefits, outro.
import { C, CURSOR, MARK_D } from "./lib.mjs";

const r = (n) => Math.round(n * 10) / 10;

// card-2.png (1536 px wide crop of the live result page) shown 1640 px wide in beat 12.
const K12 = 1640 / 1536;
const CARD2_STRIKES = [[460, 138, 1324], [520, 138, 1358], [580, 138, 1300], [644, 138, 272]];
// followup-answer.png (768 px wide element capture) coordinates, measured from the image.
const K15 = 1.25, TOP15 = 240;
const K16 = 1.35, TOP16 = 930;
const ANSWER_HL = {
  note: [[1268, 1314, 250, 690]],
  quote: [[1322, 1369, 52, 588], [1376, 1423, 52, 640], [1430, 1477, 50, 610], [1485, 1531, 52, 674]],
  dollar: [[1809, 1855, 200, 626], [1862, 1901, 52, 154]],
};
const hl = (cls, rects, k, top) => rects.map(([y0, y1, x0, x1]) =>
  `<div class="${cls}" style="left:${r(x0 * k)}px; top:${r((y0 - top) * k)}px; width:${r((x1 - x0) * k)}px; height:${r((y1 - y0) * k)}px;"></div>`).join("\n");

const QUOTES = [
  "Completion of our acquisition of Spirit is subject to a number of conditions set forth in the Merger Agreement.",
  "A significant portion of our customer financing portfolio is concentrated among certain customers and in distinct geographic regions.",
  "The AI Diffusion IFR would divide the world into three tiers, relegating most countries to Tier 2 status.",
  "Since the first quarter of 2020, there has been a worldwide impact from the COVID-19 pandemic.",
  "Our indirect sales channel partners also sell products offered by our competitors and may elect to focus their efforts on these sales.",
  "Our rates of growth may be volatile in the near term as a result of the COVID-19 pandemic, and we expect they will decline over time in the future.",
  "Our indebtedness could adversely affect our financial position and cash flows from operations.",
  "Increased scrutiny and changing expectations from stakeholders with respect to the Company's ESG practices may result in additional costs or risks.",
  "We may not have enough available cash or be able to obtain financing at the time we are required to repurchase the 2029 Convertible Notes",
  "We currently intend to retain any future earnings to finance the operation and expansion of our business and fund our share repurchase program",
];

export const B = [
  // 10 · The real progress view, 62 s live run shown sped up.
  {
    id: "s10",
    css: `
$ #s10-vid { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
$ #s10-tag { right: 120px; top: 830px; font-size: 28px; color: ${C.muted}; display: flex; align-items: center; gap: 12px; background: rgba(236,239,246,.92); padding: 8px 14px; border-radius: 6px; }
$ #s10-tag i { display: block; width: 10px; height: 10px; border-radius: 50%; background: ${C.cobalt}; }
$ #s10-camv { position: absolute; inset: 0; transform-origin: 28% 24%; }`,
    html: `
<div id="s10-camv">
  <video id="s10-vid" class="clip" src="assets/ui/progress-fast.webm" data-start="0" data-duration="6.7" data-track-index="0" muted playsinline></video>
</div>
<p class="abs mono" id="s10-tag"><i></i>62 s live run, sped up</p>`,
    js: `
IN("#s10-mv", { y: 220, opacity: 0, filter: "blur(8px)" });
tl.fromTo("#s10-camv", { scale: 1.24 }, { scale: 1.0, duration: 6.6, ease: "none" }, 0);
POP("#s10-tag", 44.2);
tl.to("#s10-tag", { opacity: 0, duration: 0.3 }, at(49.6));`,
  },

  // 11 · The real result heading, then the five filings side by side.
  {
    id: "s11",
    css: `
$ #s11-z { position: absolute; inset: 0; transform-origin: 50% 30%; }
$ #s11-img { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; }
$ .s11-u { position: absolute; height: 4px; background: ${C.cobalt}; transform-origin: 0 50%; }`,
    html: `
<div id="s11-z">
  <img id="s11-img" src="assets/ui/result-top.png" alt="Elide result: Boeing quietly dropped 3 risk warnings. 1 still sits in the footnotes." />
${[[1138, 1269, 392], [1297, 1428, 392], [1458, 1589, 392], [1618, 1749, 392], [1138, 1269, 460]].map(([x0, x1, y]) => `  <div class="s11-u" style="left:${x0}px; top:${y}px; width:${x1 - x0}px;"></div>`).join("\n")}
</div>`,
    js: `
tl.fromTo("#s11-mv", { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, at(50.02));
tl.fromTo("#s11-z", { scale: 1.0, x: 0, y: 0 }, { keyframes: [
  { scale: 1.27, x: 250, y: 70, duration: 2.0, ease: "power2.inOut" },
  { scale: 1.22, x: -320, y: 40, duration: 2.4, ease: "power2.inOut" },
  { scale: 1.26, x: -360, y: 20, duration: 0.6, ease: "none" } ] }, at(50.0));
tl.fromTo(".s11-u", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out", stagger: 0.22 }, at(51.8));
OUT("#s11-mv", { scale: 1.3, y: -240, opacity: 0, filter: "blur(10px)" }, { e: "power2.in" });`,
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
  <div class="s12-u" id="s12-u1" style="left:${r(84 * K12)}px; top:${r(120 * K12)}px; width:${r(445 * K12)}px;"></div>
  <div class="s12-u" id="s12-u2" style="left:${r(540 * K12)}px; top:${r(120 * K12)}px; width:${r(405 * K12)}px;"></div>
  <svg class="abs" style="left:0; top:0;" width="1640" height="830" viewBox="0 0 1640 830" fill="none">
${CARD2_STRIKES.map(([y, x0, x1]) => `    <path class="s12-st" d="M${r(x0 * K12 - 8)} ${r(y * K12)} H${r(x1 * K12 + 8)}" stroke="${C.cobalt}" stroke-width="6" stroke-linecap="round"/>`).join("\n")}
  </svg>
</div>`,
    js: `
IN("#s12-mv", { scale: .9, y: 140, filter: "blur(8px)" });
tl.fromTo("#s12-mv", { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power1.out" }, 0);
tl.fromTo("#s12-cam", { x: 0, y: 0, scale: 1 }, { x: -46, y: -36, scale: 1.04, duration: D - 0.8, ease: "none" }, 0);
tl.to("#s12-cam", { x: 0, y: 0, scale: 1, duration: 0.8, ease: "power2.inOut" }, D - 0.8);
tl.fromTo("#s12-u1", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power2.out" }, at(55.8));
tl.fromTo("#s12-u2", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power2.out" }, at(57.5));
draw(".s12-st", 58.25, 0.3, "power2.inOut", 0.2);
tl.fromTo("#s12-mv", { scale: 1, x: 0, y: 0 }, { scale: .5, x: 500, y: 100, duration: 0.8, ease: "power2.inOut", immediateRender: false }, at(59.8));
tl.to("#s12-mv", { opacity: 0, duration: 0.2 }, at(60.4));`,
  },

  // 13 · The three real cards pass the lens in depth.
  {
    id: "s13",
    css: `
$ #s13-c1 { left: -300px; top: 120px; width: 1100px; height: 760px; filter: blur(9px); opacity: .8; border-radius: 18px; }
$ #s13-c2 { left: 640px; top: 150px; width: 820px; height: 640px; border-radius: 12px; box-shadow: 0 40px 80px -40px rgba(10,16,32,.4); }
$ #s13-c3 { left: 1500px; top: 280px; width: 560px; height: 430px; filter: blur(3px); opacity: .9; border-radius: 10px; }
$ .s13-tag { font-size: 28px; color: ${C.cobalt}; background: #fff; padding: 8px 14px; border-radius: 6px; box-shadow: 0 8px 20px -12px rgba(10,16,32,.3); }`,
    html: `
<div class="shot" id="s13-c1" data-layout-ignore><img src="assets/ui/card-1.png" style="width:1100px;" alt="Deleted risk: Spirit AeroSystems acquisition" /></div>
<div class="shot" id="s13-c3" data-layout-ignore><img src="assets/ui/card-3.png" style="width:560px;" alt="Deleted risk: COVID-19 pandemic" /></div>
<div class="shot" id="s13-c2"><img src="assets/ui/card-2.png" style="width:820px;" alt="Deleted risk: customer financing concentration" />
  <svg class="abs" style="left:0; top:0;" width="820" height="640" viewBox="0 0 820 640" fill="none">
${CARD2_STRIKES.map(([y, x0, x1]) => `    <path d="M${r(x0 * 820 / 1536 - 4)} ${r(y * 820 / 1536)} H${r(x1 * 820 / 1536 + 4)}" stroke="${C.cobalt}" stroke-width="3.5" stroke-linecap="round"/>`).join("\n")}
  </svg>
</div>
<p class="abs mono s13-tag" style="left:150px; top:66px;">01 · Spirit acquisition</p>
<p class="abs mono s13-tag" style="left:640px; top:92px;">02 · Customer financing</p>
<p class="abs mono s13-tag" style="left:1500px; top:222px;">03 · COVID-19</p>`,
    js: `
tl.fromTo("#s13-c2", { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, at(60.35));
tl.fromTo("#s13-c1", { x: -520, opacity: 0 }, { x: 0, opacity: .8, duration: 0.9, ease: "power3.out" }, 0);
tl.fromTo("#s13-c3", { x: 420, opacity: 0 }, { x: 0, opacity: .9, duration: 0.9, ease: "power3.out" }, 0.1);
tl.fromTo("#s13-cam", { x: 0 }, { x: -40, duration: D, ease: "none" }, 0);
tl.to("#s13-c1", { x: 170, duration: D - 0.9, ease: "none" }, 0.9);
tl.to("#s13-c3", { x: -130, duration: D - 1.0, ease: "none" }, 1.0);
$$(".s13-tag").forEach((el, i) => POP(el, 61.55 + i * 0.2, { y: 16, opacity: 0, filter: "blur(4px)" }, 0.4));
OUT("#s13-mv", { x: -640, opacity: 0, filter: "blur(10px)" });`,
  },

  // 14 · Moved, not deleted: a strike draws on, then draws back.
  {
    id: "s14",
    css: `
$ #s14-bg { left: -520px; top: 200px; width: 900px; height: 700px; opacity: .42; filter: blur(12px); }
$ #s14-win { left: 540px; top: 40px; width: 845px; height: 830px; border-radius: 16px; box-shadow: 0 30px 70px -40px rgba(10,16,32,.35); background: #fff; }
$ #s14-doc { position: absolute; left: 0; top: 0; width: 845px; }
$ #s14-doc img { width: 845px; }
$ .s14-u { position: absolute; height: 4px; background: ${C.cobalt}; transform-origin: 0 50%; opacity: .55; }
$ #s14-note { left: 1430px; top: 300px; font-size: 28px; line-height: 1.45; color: ${C.muted}; width: 420px; }`,
    html: `
<div class="shot" id="s14-bg" data-layout-ignore><img src="assets/ui/card-3.png" style="width:900px;" alt="" /></div>
<div class="shot" id="s14-win"><div id="s14-doc">
  <img src="assets/ui/moved.png" alt="Moved, not deleted panel from the live result" />
  <div class="s14-u" style="left:${r(60 * 1.1)}px; top:${r(161 * 1.1)}px; width:${r(644 * 1.1)}px;"></div>
  <div class="s14-u" style="left:${r(58 * 1.1)}px; top:${r(205 * 1.1)}px; width:${r(252 * 1.1)}px;"></div>
  <svg class="abs" style="left:0; top:0;" width="845" height="400" viewBox="0 0 845 400" fill="none"><path class="s14-st" d="M${r(54 * 1.1)} ${r(271 * 1.1)} H${r(498 * 1.1)}" stroke="${C.cobalt}" stroke-width="5" stroke-linecap="round"/></svg>
</div></div>
<p class="abs mono" id="s14-note">Reworded or relocated: not counted as a deletion.</p>`,
    js: `
IN("#s14-mv", { x: 560, opacity: 0, filter: "blur(10px)" });
DRIFT("#s14-bg", { x: 0 }, { x: 120 });
tl.fromTo("#s14-doc", { y: 0 }, { y: -420, duration: 3.0, ease: "sine.inOut" }, at(67.3));
draw(".s14-st", 64.35, 0.45, "power2.out");
undraw(".s14-st", 65.0, 0.5, "power2.inOut");
tl.fromTo(".s14-u", { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power2.out", stagger: 0.18 }, at(66.4));
POP("#s14-note", 66.7, { x: -16, opacity: 0, filter: "blur(6px)" });
OUT("#s14-mv", { y: -720, opacity: 0, filter: "blur(8px)" });`,
  },

  // 15 · The five filings stay cached; the hook's question is typed into the real follow-up box.
  {
    id: "s15",
    css: `
$ #s15-k { left: 150px; top: 176px; font-size: 28px; color: ${C.muted}; }
$ .s15-f { left: 150px; width: 560px; height: 72px; background: #fff; border-radius: 12px; display: flex; align-items: center; padding: 0 22px; gap: 16px; box-shadow: 0 10px 24px -18px rgba(10,16,32,.35); }
$ .s15-f b { font-weight: 500; font-size: 28px; }
$ .s15-f .a { font-size: 22px; color: ${C.muted}; }
$ .s15-f .c { margin-left: auto; font-size: 28px; color: ${C.cobalt}; }
$ #s15-win { left: 820px; top: 60px; width: 960px; height: 825px; border-radius: 16px; background: #fff; box-shadow: 0 30px 70px -40px rgba(10,16,32,.35); }
$ #s15-img { width: 960px; top: ${-TOP15 * K15}px; }
$ #s15-mask { position: absolute; left: ${r(64 * K15)}px; top: ${r((314 - TOP15) * K15)}px; width: ${r(640 * K15)}px; height: ${r(172 * K15)}px; background: #fff; }
$ #s15-focus { position: absolute; left: ${r(57 * K15)}px; top: ${r((307 - TOP15) * K15)}px; width: ${r(654 * K15)}px; height: ${r(190 * K15)}px; border: 4px solid ${C.cobalt}; border-radius: 12px; }
$ #s15-typed { position: absolute; left: ${r(88 * K15)}px; top: ${r((333 - TOP15) * K15)}px; width: ${r(600 * K15)}px; font-size: ${r(30 * K15)}px; line-height: ${r(46 * K15)}px; color: ${C.ink}; }
$ #s15-caret { display: inline-block; width: 3px; height: ${r(34 * K15)}px; background: ${C.ink}; vertical-align: -6px; margin-left: 2px; }
$ #s15-ripple { left: 1002px; top: 784px; width: 80px; height: 80px; border-radius: 50%; border: 5px solid ${C.cobalt}; }`,
    html: `
<p class="abs mono" id="s15-k">All five filings stay cached</p>
${["FY2025", "FY2024", "FY2023", "FY2022", "FY2021"].map((y, i) => `<div class="abs s15-f" style="top:${236 + i * 88}px;"><b>${y} 10-K</b><span class="mono c">cached</span></div>`).join("\n")}
<div class="shot" id="s15-win">
  <img id="s15-img" src="assets/ui/followup-answer.png" alt="Elide follow-up box" />
  <div id="s15-mask"></div>
  <div id="s15-focus"></div>
  <div id="s15-typed"><span id="s15-t"></span><span id="s15-caret"></span></div>
</div>
<div class="abs" id="s15-ripple"></div>
${CURSOR("s15-cursor", 1500, 720)}`,
    js: `
IN("#s15-mv", { y: 560, opacity: 0, filter: "blur(8px)" });
DRIFT("#s15-cam", { scale: 1, y: 10 }, { scale: 1.05, y: -30 });
POP("#s15-k", 71.5);
$$(".s15-f").forEach((el, i) => POP(el, 71.7 + i * 0.12, { x: -30, opacity: 0, filter: "blur(6px)" }, 0.45));
tl.fromTo(".s15-f .c", { opacity: 0, scale: .8 }, { opacity: 1, scale: 1, duration: 0.3, stagger: 0.1, ease: "back.out(2)" }, at(73.2));
tl.fromTo("#s15-focus", { opacity: 0 }, { opacity: 1, duration: 0.2 }, at(75.6));
typeText(document.getElementById("s15-t"), "Where does the latest 10-K still mention the Flight 1282 lawsuits?", 75.9, 3.6);
tl.set("#s15-caret", { opacity: 0 }, 0);
blink("#s15-caret", 75.6, 80.3, 0.45);
tl.fromTo("#s15-cursor", { x: 0, y: 0, opacity: 0 }, { x: -470, y: 78, opacity: 1, duration: 0.8, ease: "power2.inOut" }, at(79.55));
tl.to("#s15-cursor", { keyframes: [ { scale: .88, duration: 0.08 }, { scale: 1, duration: 0.25 } ] }, at(80.42));
tl.fromTo("#s15-ripple", { scale: 0, opacity: .8 }, { scale: 2.4, opacity: 0, duration: 0.6, ease: "power2.out" }, at(80.5));
OUT("#s15-mv", { y: -900, opacity: 0, filter: "blur(6px)" });`,
  },

  // 16 · PAYOFF: the real answer quotes Note 23; cobalt floods: 10.8 s, from cache.
  {
    id: "s16",
    css: `
$ #s16-win { left: 140px; top: 40px; width: 1100px; height: 830px; background: #fff; border-radius: 16px; box-shadow: 0 30px 70px -40px rgba(10,16,32,.35); }
$ #s16-doc { position: absolute; left: 30px; top: 0; width: ${r(768 * K16)}px; }
$ #s16-img { position: absolute; left: 0; top: ${-TOP16 * K16}px; width: ${r(768 * K16)}px; }
$ .s16-hl { position: absolute; background: ${C.amber}; mix-blend-mode: multiply; transform-origin: 0 50%; border-radius: 3px; }
$ #s16-flood { position: absolute; inset: 0; background: ${C.cobalt}; }
$ #s16-big { left: 1430px; top: 330px; width: 460px; text-align: center; color: #fff; }
$ #s16-big .n { font-size: 130px; font-weight: 600; letter-spacing: -0.03em; line-height: 1; }
$ #s16-big .u { font-size: 36px; font-weight: 500; color: ${C.pale}; margin-top: 10px; }
$ #s16-big .t { font-size: 28px; color: ${C.pale}; margin-top: 18px; }`,
    html: `
<div class="shot" id="s16-win"><div id="s16-doc">
  <img id="s16-img" src="assets/ui/followup-answer.png" alt="Savant's real answer, quoting Note 23" />
${hl("s16-hl s16-note", ANSWER_HL.note, K16, TOP16)}
${hl("s16-hl s16-q", ANSWER_HL.quote, K16, TOP16)}
${hl("s16-hl s16-d", ANSWER_HL.dollar, K16, TOP16)}
</div></div>
<div id="s16-flood"></div>
<div class="abs" id="s16-big"><p class="n" style="margin:0;">10.8 s</p><p class="u" style="margin:0;">from cache</p><p class="mono t" style="margin:0;">423,040 of 423,086 tokens</p></div>`,
    js: `
IN("#s16-mv", { y: 620, opacity: 0, filter: "blur(8px)" });
DRIFT("#s16-cam", { scale: 1, x: 0 }, { scale: 1.035, x: -20 });
tl.set("#s16-flood", { clipPath: "circle(0px at 1660px 470px)" }, 0);
tl.fromTo("#s16-flood", { clipPath: "circle(0px at 1660px 470px)" }, { clipPath: "circle(390px at 1660px 470px)", duration: 0.7, ease: "expo.out" }, at(82.2));
tl.to("#s16-flood", { clipPath: "circle(412px at 1660px 474px)", duration: 9.3, ease: "none" }, at(82.9));
tl.fromTo("#s16-big", { opacity: 0, scale: .9, filter: "blur(8px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.6, ease: "power3.out" }, at(82.35));
tl.fromTo(".s16-note", { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power2.out" }, at(85.45));
tl.fromTo(".s16-q", { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power2.inOut", stagger: 0.22 }, at(86.1));
tl.fromTo("#s16-doc", { y: 0 }, { y: -560, duration: 1.1, ease: "power2.inOut" }, at(88.2));
tl.fromTo(".s16-d", { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out", stagger: 0.3 }, at(89.55));
tl.fromTo("#s16-flood", { clipPath: "circle(412px at 1660px 474px)" }, { clipPath: "circle(1500px at 960px -820px)", duration: 0.8, ease: "power3.in", immediateRender: false }, at(92.2));
tl.to("#s16-big", { y: -400, opacity: 0, duration: 0.6, ease: "power3.in" }, at(92.2));
tl.to("#s16-win", { y: -300, opacity: 0, filter: "blur(8px)", duration: 0.8, ease: "power3.in" }, at(92.2));`,
  },

  // 17 · The real receipt prints: $0.0066 on a cached read, with the cold-read truth beside it.
  {
    id: "s17",
    css: `
$ #s17-band { left: -100px; top: -40px; width: 2120px; height: 660px; background: linear-gradient(${C.cobalt} 62%, rgba(30,60,200,0)); }
$ #s17-slot { left: 1104px; top: -10px; width: 743px; height: 22px; background: ${C.ink}; border-radius: 0 0 12px 12px; }
$ #s17-win { left: 1130px; top: 0; width: 691px; height: 880px; }
$ #s17-paper { position: absolute; left: 0; top: 0; width: 691px; box-shadow: 0 30px 60px -30px rgba(10,16,32,.3); }
$ #s17-paper img { display: block; width: 691px; }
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
<p class="abs" id="s17-haiku">Claude Haiku 5.5, same tokens: <b>$1.1174</b> · 169× more</p>
<div class="abs" id="s17-band"></div>`,
    js: `
tl.fromTo("#s17-band", { y: 0 }, { y: -760, duration: 1.3, ease: "power2.in" }, 0);
DRIFT("#s17-cam", { scale: 1 }, { scale: 1.04 });
tl.fromTo("#s17-paper", { y: -1320 }, { y: 50, duration: 1.8, ease: "power1.out" }, at(92.9));
tl.to("#s17-paper", { y: -340, duration: 7.4, ease: "sine.inOut" }, at(96.4));
tl.to("#s17-paper", { y: -380, duration: 2.6, ease: "none" }, at(103.8));
tl.fromTo("#s17-big", { y: 80, opacity: 0, filter: "blur(14px)" }, { ...Z, duration: 0.7, ease: "power3.out" }, at(94.45));
POP("#s17-sub", 96.1);
POP("#s17-honest", 99.35, { x: -20, opacity: 0, filter: "blur(6px)" }, 0.55);
tl.to("#s17-honest .e1", { color: "${C.ink}", fontWeight: 500, duration: 0.25 }, at(101.4));
tl.to("#s17-honest .e2", { color: "${C.cobalt}", fontWeight: 500, duration: 0.25 }, at(102.5));
POP("#s17-haiku", 103.9);
OUT("#s17-mv", { y: -180, opacity: 0, filter: "blur(8px)" });`,
  },

  // 18 · The real proof card, as an object turning in 3D on ink.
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
tl.fromTo("#s18-card", { y: 760, rotationX: 55, rotationY: -34, rotationZ: -4 }, { y: 0, rotationX: 12, rotationY: -26, rotationZ: -2, duration: 1.0, ease: "power3.out" }, 0);
tl.to("#s18-card", { rotationX: 4, rotationY: -6, rotationZ: 0, x: 40, duration: 3.8, ease: "sine.inOut" }, 1.0);
tl.fromTo("#s18-glint", { x: 0 }, { x: 1900, duration: 1.1, ease: "power2.inOut" }, at(108.2));
POP("#s18-lab", 107.4);
tl.to("#s18-card", { rotationY: 150, x: 980, y: -60, filter: "blur(10px)", opacity: 0, duration: 0.75, ease: "power2.in" }, at(110.75));
tl.to("#s18-lab", { opacity: 0, duration: 0.4 }, at(110.8));`,
  },

  // 19 · The turn: a real failed run. The app's own screen: nothing was shown.
  {
    id: "s19",
    css: `
$ #s19-lab { left: 120px; top: 74px; font-size: 28px; color: ${C.light}; }
$ #s19-win { left: 115px; top: 130px; width: 1690px; height: 560px; border-radius: 18px; box-shadow: 0 60px 120px -50px rgba(0,0,0,.8); }
$ #s19-win img { width: 1690px; }`,
    html: `
<p class="abs mono" id="s19-lab">A real failed run · the app's own screen</p>
<div class="shot" id="s19-win"><img src="assets/ui/run-error.png" alt="The audit stopped. Nothing was shown." /></div>
<svg class="abs" style="left:0; top:0;" width="1920" height="1080" viewBox="0 0 1920 1080" fill="none"><path class="s19-st" d="M140 790 H1780" stroke="${C.light}" stroke-width="8" stroke-linecap="round"/></svg>`,
    js: `
IN("#s19-mv", { scale: 1.16, opacity: 0, filter: "blur(12px)" }, { t: 0.3, d: 0.8 });
DRIFT("#s19-cam", { scale: 1, x: 20, rotation: -0.6 }, { scale: 1.07, x: -30, rotation: 0.3 });
POP("#s19-lab", 111.6);
draw(".s19-st", 112.3, 1.1, "power2.inOut");
undraw(".s19-st", 114.6, 0.9, "power2.inOut");
OUT("#s19-mv", { y: 720, rotation: 2, opacity: 0, filter: "blur(8px)" });`,
  },

  // 20 · Five companies: 15/15 confirmed in earlier SEC filings, 0/15 by search, $0.1609 for all five.
  {
    id: "s20",
    css: `
$ #s20-title { left: 150px; top: 108px; }
$ #s20-chips { position: absolute; left: 150px; top: 196px; display: flex; gap: 16px; }
$ .s20-chip { position: relative !important; height: 80px; padding: 0 24px; gap: 12px; background: ${C.surface}; white-space: nowrap; }
$ .s20-chip .tk { font-size: 22px; color: ${C.cobalt}; }
$ .s20-chip .nm { font-size: 34px; font-weight: 500; }
$ .s20-chip .dl { font-size: 24px; color: ${C.muted}; }
$ .s20-row { position: absolute; left: 0; white-space: nowrap; font-family: "Spectral", serif; font-weight: 300; font-size: 34px; color: rgba(10,16,32,.5); }
$ .s20-row span { margin-right: 80px; text-decoration: line-through; text-decoration-color: ${C.cobalt}; text-decoration-thickness: 3px; }
$ #s20-big { left: 140px; top: 520px; font-size: 210px; }
$ #s20-big i { font-style: normal; color: ${C.line}; }
$ #s20-bigl { left: 150px; top: 730px; font-size: 30px; color: ${C.muted}; width: 820px; line-height: 1.3; }
$ .s20-n { font-size: 96px; }
$ .s20-l { font-size: 28px; color: ${C.muted}; width: 600px; line-height: 1.3; }`,
    html: `
<p class="abs lbl" id="s20-title">Five companies</p>
<div id="s20-chips">${[["BA", "Boeing"], ["NVDA", "Nvidia"], ["TSLA", "Tesla"], ["SMCI", "Supermicro"], ["META", "Meta"]].map(([t, n]) => `<div class="pill s20-chip"><span class="mono tk">${t}</span><span class="nm">${n}</span><span class="mono dl">3 deleted</span></div>`).join("\n")}</div>
<div class="abs" data-layout-ignore id="s20-rows" style="left:0; top:330px; width:1920px; height:130px;">
  <div class="s20-row" id="s20-r1" style="top:0;">${QUOTES.slice(0, 5).map((q) => `<span>${q}</span>`).join("")}</div>
  <div class="s20-row" id="s20-r2" style="top:62px; font-size:28px;">${QUOTES.slice(5).map((q) => `<span>${q}</span>`).join("")}</div>
</div>
<p class="abs h" id="s20-big">15<i>/</i>15</p>
<p class="abs" id="s20-bigl">deleted warnings, each confirmed in an earlier SEC filing</p>
<p class="abs h s20-n" id="s20-zero" style="left:1150px; top:520px;">0/15</p>
<p class="abs s20-l" id="s20-zerol" style="left:1150px; top:622px;">found by searching the latest filings</p>
<p class="abs h s20-n" id="s20-cost" style="left:1150px; top:706px;">$0.1609</p>
<p class="abs s20-l" id="s20-costl" style="left:1150px; top:808px;">for all five audits</p>`,
    js: `
IN("#s20-mv", { y: 640, opacity: 0, filter: "blur(8px)" });
DRIFT("#s20-cam", { x: 20, scale: 1.02 }, { x: -30, scale: 1.0 });
POP("#s20-title", 120.2);
[121.1, 121.8, 122.8, 123.6, 125.2].forEach((t, i) => POP($$(".s20-chip")[i], t - 0.1, { y: 30, opacity: 0, scale: .9, filter: "blur(6px)" }, 0.4, "back.out(1.6)"));
tl.fromTo(".s20-chip .dl", { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.08 }, at(126.3));
tl.fromTo("#s20-rows", { opacity: 0 }, { opacity: 1, duration: 0.6 }, at(126.4));
tl.fromTo("#s20-r1", { x: 0 }, { x: -2600, duration: 13.8, ease: "none" }, at(126.4));
tl.fromTo("#s20-r2", { x: -300 }, { x: -2300, duration: 13.8, ease: "none" }, at(126.4));
tl.fromTo("#s20-big", { y: 70, opacity: 0, filter: "blur(14px)" }, { ...Z, duration: 0.65, ease: "power3.out" }, at(128.8));
POP("#s20-bigl", 130.3);
POP("#s20-zero", 134.55, { y: 40, opacity: 0, filter: "blur(10px)" }, 0.55);
POP("#s20-zerol", 134.9);
POP("#s20-cost", 137.85, { y: 40, opacity: 0, filter: "blur(10px)" }, 0.55);
POP("#s20-costl", 138.2);
tl.to("#s20-rows", { y: -760, duration: 0.8, ease: "power3.in" }, at(139.2));
OUT("#s20-mv", { y: -620, opacity: 0, filter: "blur(10px)" }, { t: at(139.4) });`,
  },

  // 21 · Long pull back to the site's hero: the mark locks, the link, still drifting on the last frame.
  {
    id: "s21",
    css: `
$ #s21-name { left: 900px; top: 380px; font-size: 150px; color: #fff; }
$ #s21-url { left: 906px; top: 566px; font-size: 38px; color: #fff; }
$ #s21-by { left: 906px; top: 626px; font-size: 30px; color: ${C.pale}; }
$ #s21-markg { transform-origin: 700px 470px; }
$ #s21-fig { left: 1290px; top: 738px; }`,
    html: `
<svg class="abs" style="left:0; top:0;" width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
  <g id="s21-markg"><g transform="translate(540 330) scale(11)"><path class="s21-mark" d="${MARK_D}" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g></g>
</svg>
<p class="abs h" id="s21-name">Elide</p>
<p class="abs mono" id="s21-url">elide-sec.vercel.app</p>
<p class="abs" id="s21-by">Built on SubQ Savant</p>
<svg class="abs" id="s21-fig" width="22" height="46" viewBox="0 0 11 23"><circle cx="5.5" cy="3" r="2.6" fill="${C.ink}"/><path d="M2.5 7 H8.5 V16 H7.3 V23 H3.7 V16 H2.5 Z" fill="${C.ink}"/></svg>`,
    js: `
IN("#s21-mv", { y: -260, opacity: 0, filter: "blur(10px)" }, { d: 1.0 });
DRIFT("#s21-cam", { scale: 1.22, transformOrigin: "48% 46%" }, { scale: 1.0 });
draw(".s21-mark", 140.1, 1.05, "power2.inOut");
tl.fromTo("#s21-markg", { scale: 1.07 }, { scale: 1, duration: 0.5, ease: "back.out(3)" }, at(141.2));
POP("#s21-name", 141.2, { x: -24, opacity: 0, filter: "blur(10px)" }, 0.6);
POP("#s21-url", 142.75);
POP("#s21-by", 143.6);
POP("#s21-fig", 141.8, { y: 10, opacity: 0 }, 0.6);`,
  },
];
