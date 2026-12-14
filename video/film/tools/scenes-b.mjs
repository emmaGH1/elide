// Beats 10–21: the real run, the follow-up payoff, cost, fail-closed, benefits, outro.
import { C, CURSOR, MARK_D } from "./lib.mjs";

const r = (n) => Math.round(n * 10) / 10;

// beat 13 (r5): three heading strips. Each strip is the risk card (the same HTML as beat 12's) cut to its heading,
// 1410 px wide at k = 1240 / 1410; the struck card FLIPs into the middle one.
const RK = { x: 255, y: 160, w: 1410, h: 500, sh: 275 };
const ST13 = { x: 340, w: 1240, k: 1240 / 1410, y: [118, 384, 650] };
// beat 15 (r5): the question panel, re-set as HTML at the approved layout (X_question × 1.5); Ask Savant's centre in frame px
const PANEL15 = { x: 660, y: 105, w: 1170, h: 594 };
const BTN15 = [PANEL15.x + 45 + 118, PANEL15.y + 485 + 35];
const BOX15 = { x: 45, y: 99, w: 1080, h: 165 };
// beat 17 (r5): the receipt card, re-set as HTML (6 rows)
const RC = { x: 1350, y: 170, w: 480, h: 572 }; // r5 review: lowered 110 px so the beat sits in the frame, not in its top half
// beat 16 (r4): the stopwatch's full pose and the count beside it
const DIAL = { cx: 680, cy: 470, r: 290 }, NEEDLE = 238;
const RD = { x: 1070, y: 300 };
const QUESTION = ["Where does the latest 10-K still mention the Flight 1282", "lawsuits?"];

// the risk card (beats 12–13): chips for the meta row, the heading, the removed quote (struck in the accent)
const RK_TITLE = ["Pending Spirit AeroSystems acquisition risks (completion, integration, assumed net debt)", "Concentration of the customer financing portfolio among certain customers and aircraft types", "COVID-19 pandemic risks to operations, liquidity and customer demand"];
const RK_QUOTE = "“A significant portion of our customer financing portfolio, which is comprised of financing receivables and operating lease equipment, is concentrated among certain customers and in distinct geographic regions.”";
const RK_CSS = `
$ .rk { position: absolute; left: 0; top: 0; width: ${RK.w}px; height: ${RK.h}px; background: #fff; border-radius: 24px; padding: 51px 60px 0; overflow: hidden; transform-origin: 0 0; box-shadow: 0 0 0 1.5px ${C.rule}, 0 40px 70px -40px rgba(10,26,92,.35); }
$ .rk-ch { display: flex; gap: 15px; height: 46px; margin-bottom: 30px; overflow: hidden; }
$ .chip { display: inline-flex; align-items: center; height: 46px; padding: 0 20px; border-radius: 999px; background: ${C.cobalt}; color: #fff; font-weight: 700; font-size: 23px; white-space: nowrap; transform-origin: 50% 50%; }
$ .chip.acc { background: ${C.accent}; }
$ .rk-t { margin: 0; font-weight: 700; font-size: 48px; line-height: 1.2; letter-spacing: -0.012em; color: ${C.navy}; }
$ .rk-q { margin: 33px 0 0; border-left: 7px solid ${C.accent}; padding: 4px 0 4px 33px; font-family: "Spectral", serif; font-weight: 400; font-size: 33px; line-height: 1.5; color: ${C.navy}; }
$ .strk { background-image: linear-gradient(${C.accent}, ${C.accent}); background-repeat: no-repeat; background-position: 0 60%; background-size: 0% 4px; -webkit-box-decoration-break: clone; box-decoration-break: clone; }`;
const RK_CARD = (id, struck = false) => `<div class="rk" id="${id}"><div class="rk-ch" id="${id}-ch"><span class="chip" id="${id}-c1">Last printed FY2024</span><span class="chip acc" id="${id}-c2">Gone by FY2025</span></div><p class="rk-t">${RK_TITLE[1]}</p><p class="rk-q" id="${id}-q"><span class="strk"${struck ? ` style="background-size:100% 4px"` : ""}>${RK_QUOTE}</span></p></div>`;
const RK_STRIP = (id, i) => `<div class="rk" id="${id}" style="left:${ST13.x}px; top:${ST13.y[i]}px; height:${RK.sh}px;"><div class="rk-ch" style="height:0; margin-bottom:29px;"></div><p class="rk-t">${RK_TITLE[i]}</p></div>`;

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
$ #s10-mask2 { left: 60px; top: 668px; width: 1280px; height: 130px; background: #EDEFF6; }
$ #s10-mask3 { left: 0; top: 956px; width: 1920px; height: 124px; background: #F9FAFC; }
$ #s10-tag { right: 120px; top: 800px; height: 50px; font-weight: 600; font-size: 24px; color: #fff; display: flex; align-items: center; gap: 12px; background: ${C.cobalt}; padding: 0 22px; border-radius: 25px; }
$ #s10-tag i { display: block; width: 10px; height: 10px; border-radius: 50%; background: #fff; }`,
    html: `
<div id="s10-camv">
  <img id="s10-img" src="assets/ui/progress.png" alt="Elide progress view: reading every page of BA's last five annual reports" />
  <div class="abs" id="s10-mask"></div>
  <div class="abs" id="s10-mask2"></div>
  <div class="abs" id="s10-mask3"></div>
  <p class="abs" id="s10-cnt"><span id="s10-n">0.0</span><span id="s10-u">s</span></p>
  <div class="abs" id="s10-track"><div id="s10-bar"></div></div>
</div>
<p class="abs" id="s10-tag"><i></i>62 s live run, sped up</p>`,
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

  // 11 · The finished bar splits the frame open onto the result (r5: re-set as HTML at the approved layout, verbatim
  // strings from the live result page); the FY chips fill on "every year".
  {
    id: "s11",
    css: `${RK_CSS}
$ #s11-z { position: absolute; inset: 0; transform-origin: 50% 44%; overflow: hidden; background: ${C.sky}; }
$ #s11-nav { position: absolute; left: 0; top: 0; width: 1920px; height: 81px; background: #fff; border-bottom: 1.5px solid ${C.rule}; display: flex; align-items: center; gap: 42px; padding: 0 60px; font-weight: 600; font-size: 23px; color: ${C.navy}; }
$ #s11-nav .lg { display: flex; align-items: center; gap: 12px; font-weight: 800; font-size: 28px; margin-right: auto; }
$ #s11-nav .chip { height: 48px; }
$ #s11-l { position: absolute; left: 90px; top: 165px; width: 1000px; }
$ #s11-h { margin: 0; font-family: "Spectral", serif; font-weight: 300; font-size: 81px; line-height: 1.05; color: ${C.navy}; }
$ #s11-i { margin: 9px 0 0; font-family: "Spectral", serif; font-style: italic; font-weight: 300; font-size: 60px; line-height: 1.1; color: ${C.cobalt}; }
$ #s11-m { margin: 39px 0 0; font-weight: 600; font-size: 30px; color: ${C.navy}; }
$ #s11-fy { display: flex; gap: 12px; margin-top: 24px; }
$ #s11-fy .chip { background: #fff; color: ${C.cobalt}; box-shadow: inset 0 0 0 3px ${C.cobalt}; }
$ #s11-rc { position: absolute; left: 1155px; top: 165px; width: 675px; background: #fff; border-radius: 21px; padding: 39px 42px 24px; box-shadow: 0 0 0 1.5px ${C.rule}; }
$ #s11-rc h3 { margin: 0 0 6px; font-weight: 800; font-size: 36px; color: ${C.navy}; }
$ .s11-r { display: flex; justify-content: space-between; padding: 18px 0; border-bottom: 1.5px solid ${C.rule}; font-weight: 600; font-size: 30px; color: ${C.navy}; }
$ .s11-r:last-child { border-bottom: 0; }
$ .s11-r b { font-weight: 700; }
$ .s11-e { position: absolute; left: 0; top: 0; width: 1920px; height: 7px; background: ${C.cobalt}; }`,
    html: `
<div id="s11-z">
  <div id="s11-nav"><span class="lg"><svg width="50" height="29" viewBox="0 0 28 16" fill="none"><path d="${MARK_D}" stroke="${C.cobalt}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Elide</span><span>What gets cut</span><span>What stays</span><span class="chip">Audit a company</span></div>
  <div id="s11-l">
    <p id="s11-h">Boeing quietly dropped<br />3 risk warnings.</p>
    <p id="s11-i">1 still sits in the footnotes.</p>
    <p id="s11-m">423,050 tokens · 5 complete 10-Ks · 1 Savant call</p>
    <div id="s11-fy">${["FY2021", "FY2022", "FY2023", "FY2024", "FY2025"].map((y) => `<span class="chip s11-c">${y}</span>`).join("")}</div>
  </div>
  <div id="s11-rc"><h3>No-rationing receipt</h3>${[["Input tokens", "423,050"], ["Trimmed", "0% trimmed"], ["Complete 10-K filings", "5"], ["Retrieval or chunking", "None"]].map(([a, b]) => `<div class="s11-r"><span>${a}</span><b>${b}</b></div>`).join("")}</div>
</div>
<div class="s11-e" id="s11-e1"></div>
<div class="s11-e" id="s11-e2"></div>`,
    js: `
// the bar splits the frame open: its two edges run to the top and the bottom and the result is between them
tl.fromTo("#s11-z", { clipPath: "inset(440px 0px 633px 0px)" }, { clipPath: "inset(0px 0px 0px 0px)", duration: 0.75, ease: "power3.inOut" }, 0);
tl.fromTo("#s11-e1", { y: 440 }, { y: -8, duration: 0.75, ease: "power3.inOut" }, 0);
tl.fromTo("#s11-e2", { y: 440 }, { y: 1082, duration: 0.75, ease: "power3.inOut" }, 0);
tl.to("#s11-e1", { opacity: 0, duration: 0.18 }, 0.6);
tl.fromTo("#s11-z", { scale: 1 }, { scale: 1.02, duration: D - 1.6, ease: "sine.inOut" }, 0.8);
// "every year": the five filings fill, left to right
tl.to(".s11-c", { backgroundColor: "${C.cobalt}", color: "#ffffff", duration: 0.3, ease: "power2.out", stagger: 0.22 }, at(51.8));
pushOut("#s11-mv", "up");`,
  },

  // 12 · The customer-financing card, big (r5: re-set as HTML, verbatim); the accent strikes the removed quote.
  {
    id: "s12",
    css: `${RK_CSS}
$ #s12-mv { transform-origin: ${RK.x}px ${RK.y}px; }
$ #s12-k { left: ${RK.x}px; top: ${RK.y}px; }`,
    html: `
${RK_CARD("s12-k")}`,
    js: `
pushIn("#s12-mv", "up");
tl.fromTo("#s12-cam", { x: 0, y: 0, scale: 1 }, { x: -46, y: -36, scale: 1.04, duration: D - 2.4, ease: "sine.inOut" }, 0.8);
tl.to("#s12-cam", { x: 0, y: 0, scale: 1, duration: 0.8, ease: "power2.inOut" }, D - 1.6);
// "printed year after year": FY2024 pulses; "disappeared": gone by FY2025, and the quote is struck
tl.to("#s12-k-c1", { keyframes: [ { scale: 1.1, duration: 0.12, ease: "power2.out" }, { scale: 1, duration: 0.35, ease: "power2.inOut" } ] }, at(55.8));
tl.to("#s12-k-c2", { keyframes: [ { scale: 1.1, duration: 0.12, ease: "power2.out" }, { scale: 1, duration: 0.35, ease: "power2.inOut" } ] }, at(57.5));
tl.to("#s12-k-q .strk", { backgroundSize: "100% 4px", duration: 0.9, ease: "power2.inOut" }, at(58.3));
// at 59.8 beat 13 takes over with an identical copy of this card on top and pulls it back (FLIP)
tl.set("#s12-mv", { opacity: 0 }, at(59.9));`,
  },

  // 13 · The three cards: the struck card pulls back into the middle of three heading strips (its chips fold away and
  // its quote is cut off); its neighbours slide in above and below it; 01 / 02 / 03 land on "three".
  {
    id: "s13",
    css: `${RK_CSS}
$ #s13-c2 { left: ${RK.x}px; top: ${RK.y}px; }
$ .s13-tag { left: ${ST13.x - 128}px; width: 96px; text-align: right; font-weight: 600; font-size: 56px; letter-spacing: -0.03em; color: ${C.cobalt}; line-height: 1; }`,
    html: `
${RK_STRIP("s13-c1", 0)}
${RK_STRIP("s13-c3", 2)}
${RK_CARD("s13-c2", true)}
${[0, 1, 2].map((i) => `<p class="abs s13-tag" id="s13-t${i}" style="top:${Math.round(ST13.y[i] + (RK.sh * ST13.k) / 2 - 28)}px;">0${i + 1}</p>`).join("\n")}`,
    js: `
const k = ${ST13.k};
tl.set(["#s13-c1", "#s13-c3"], { scale: k }, 0);
// the FLIP: the struck card (identical to beat 12's) shrinks into the middle strip, its chips and quote folding away
tl.fromTo("#s13-c2", { x: 0, y: 0, scale: 1, height: ${RK.h} }, { x: ${ST13.x - RK.x}, y: ${ST13.y[1] - RK.y}, scale: k, height: ${RK.sh}, duration: 0.85, ease: "power3.inOut" }, 0);
tl.to("#s13-c2-ch", { opacity: 0, duration: 0.35, ease: "power1.in" }, 0);
tl.to("#s13-c2 .rk-t", { y: -47, duration: 0.85, ease: "power3.inOut" }, 0);
tl.to("#s13-c2-q", { opacity: 0, duration: 0.3, ease: "power1.in" }, 0);
tl.fromTo("#s13-c1", { y: -480 }, { y: 0, duration: 0.85, ease: "power3.out" }, 0.1);
tl.fromTo("#s13-c3", { y: 520 }, { y: 0, duration: 0.85, ease: "power3.out" }, 0.16);
tl.fromTo("#s13-cam", { x: 0, y: 0 }, { x: -10, y: -6, duration: D - 0.8, ease: "none" }, 0);
$$(".s13-tag").forEach((el, i) => tl.fromTo(el, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.4, ease: "power3.out" }, at(61.82) + i * 0.14));
pushOut("#s13-mv", "left");`,
  },

  // 14 · Moved, not deleted (r5: on cobalt, re-set as HTML with the two verbatim wordings): the old wording is struck,
  // the strike draws back on "moved", the new wording lands, and "Moved ≠ deleted." on "it says so".
  {
    id: "s14",
    css: `${RK_CSS}
$ #s14-bg { position: absolute; left: -60px; top: -60px; width: 2040px; height: 1200px; background: ${C.cobalt}; }
$ #s14-pan { left: 225px; top: 120px; width: 930px; background: #fff; border-radius: 24px; padding: 51px 57px 54px; box-shadow: 0 40px 80px -40px rgba(4,10,48,.6); }
$ .m-h { margin: 0; font-weight: 800; font-size: 51px; line-height: 1.1; letter-spacing: -0.02em; color: ${C.navy}; }
$ .m-s { margin: 12px 0 33px; font-weight: 600; font-size: 30px; line-height: 1.35; color: ${C.cobalt}; }
$ #s14-sub { background-image: linear-gradient(${C.tint}, ${C.tint}); background-repeat: no-repeat; background-size: 0% 100%; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
$ .m-r { margin: 0 0 15px; font-weight: 700; font-size: 36px; color: ${C.navy}; }
$ .m-q { margin: 0; font-family: "Spectral", serif; font-weight: 400; font-size: 30px; line-height: 1.45; color: ${C.navy}; border-left: 7px solid ${C.rule}; padding-left: 24px; }
$ .m-q2 { border-left-color: ${C.cobalt}; }
$ .m-a { margin: 12px 0 12px 31px; font-weight: 800; font-size: 33px; color: ${C.cobalt}; }
$ #s14-w { left: 1245px; top: 300px; margin: 0; font-weight: 800; font-size: 69px; line-height: 1.05; letter-spacing: -0.02em; color: #fff; }`,
    html: `
<div id="s14-bg"></div>
<div class="abs" id="s14-pan">
  <p class="m-h">Moved, not deleted</p>
  <p class="m-s"><span id="s14-sub">Reworded or relocated, so Elide does not count these as deletions.</span></p>
  <p class="m-r">Fixed-price contract loss risk</p>
  <p class="m-q" id="s14-q1"><span class="strk">‘We enter into fixed-price contracts, which could subject us to losses if we have cost overruns’</span></p>
  <p class="m-a" id="s14-a">↓ reworded, still in Item 1A</p>
  <p class="m-q m-q2" id="s14-q2">‘Our fixed-price contracts subject us to losses when we have cost overruns’</p>
</div>
<p class="abs" id="s14-w">Moved<br />≠ deleted.</p>`,
    js: `
pushIn("#s14-mv", "left");
tl.fromTo("#s14-cam", { scale: 1 }, { scale: 1.02, transformOrigin: "690px 470px", duration: D - 1.6, ease: "none" }, 0.8);
// "only moved": the old wording is struck, then the strike draws back
tl.fromTo("#s14-q1 .strk", { backgroundSize: "0% 4px" }, { backgroundSize: "100% 4px", duration: 0.45, ease: "power2.out" }, at(64.35));
tl.to("#s14-q1 .strk", { backgroundSize: "0% 4px", duration: 0.5, ease: "power2.inOut" }, at(65.0));
// "or reworded": the new wording, still in Item 1A
POP("#s14-a", 65.3, { y: -10, opacity: 0 }, 0.4);
POP("#s14-q2", 65.45, { y: 16, opacity: 0 }, 0.5);
// "it says so"
tl.to("#s14-sub", { backgroundSize: "100% 100%", duration: 0.5, ease: "power2.out" }, at(66.4));
POP("#s14-w", 66.7, { x: -20, opacity: 0 }, 0.55);
pushOut("#s14-mv", "up");`,
  },

  // 15 · The filings stay cached; the question is typed, letter by letter, into the follow-up box (r5: the panel re-set
  // as HTML at the approved layout, crisp under the push); Ask Savant.
  {
    id: "s15",
    css: `
$ #s15-cam { transform-origin: 0 0; }
$ #s15-list { left: 90px; top: 165px; width: 495px; background: #fff; border-radius: 21px; padding: 30px 33px 15px; box-shadow: 0 0 0 1.5px ${C.rule}; }
$ #s15-k { margin: 0 0 9px; font-weight: 700; font-size: 29px; color: ${C.navy}; }
$ .s15-f { display: flex; justify-content: space-between; align-items: baseline; padding: 13px 0; border-bottom: 1.5px solid ${C.rule}; font-weight: 600; font-size: 27px; color: ${C.navy}; }
$ .s15-f:last-child { border-bottom: 0; }
$ .s15-f .c { color: ${C.cobalt}; display: inline-block; transform-origin: 100% 50%; }
$ #s15-win { left: ${PANEL15.x}px; top: ${PANEL15.y}px; width: ${PANEL15.w}px; height: ${PANEL15.h}px; border-radius: 24px; background: #fff; box-shadow: 0 0 0 1.5px ${C.rule}, 0 40px 70px -40px rgba(10,26,92,.35); }
$ #s15-q { left: 45px; top: 36px; font-weight: 700; font-size: 33px; color: ${C.navy}; }
$ #s15-box, $ #s15-focus, $ #s15-veil { position: absolute; left: ${BOX15.x}px; top: ${BOX15.y}px; width: ${BOX15.w}px; height: ${BOX15.h}px; border-radius: 15px; }
$ #s15-box { border: 3px solid ${C.rule}; }
$ #s15-focus { border: 3px solid ${C.cobalt}; }
$ #s15-veil { box-shadow: 0 0 0 1600px #fff; }
$ .s15-sg { position: absolute; left: 45px; width: 1080px; margin: 0; background: ${C.sky}; border-radius: 15px; padding: 20px 27px; font-weight: 500; font-size: 28px; line-height: 1.3; color: ${C.navy}; }
$ #s15-btn { left: 45px; top: 485px; width: 236px; height: 70px; border-radius: 35px; background: ${C.cobalt}; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 28px; transform-origin: 50% 50%; }
$ #s15-typed { position: absolute; left: ${BOX15.x + 27}px; top: ${BOX15.y + 24}px; font-weight: 500; font-size: 35px; line-height: 48px; color: ${C.navy}; white-space: pre; }
$ #s15-typed .ch { opacity: 0; }
$ #s15-ripple { left: ${BTN15[0] - 40}px; top: ${BTN15[1] - 40}px; width: 80px; height: 80px; border-radius: 50%; border: 5px solid ${C.cobalt}; }`,
    html: `
<div class="abs" id="s15-list"><p id="s15-k">All five filings cached</p>
${["FY2025", "FY2024", "FY2023", "FY2022", "FY2021"].map((y) => `<div class="s15-f"><span>${y} 10-K</span><span class="c">✓ cached</span></div>`).join("\n")}</div>
<div class="shot" id="s15-win">
  <p class="abs" id="s15-q">Your question</p>
  <div id="s15-box"></div>
  <p class="s15-sg" style="top:282px;">Which deleted risk still carries the largest dollar exposure in the footnotes?</p>
  <p class="s15-sg" style="top:379px;">Quote the footnote that contradicts the removal of the first deleted risk.</p>
  <div class="abs" id="s15-btn">Ask Savant</div>
  <div id="s15-veil"></div>
  <div id="s15-focus"></div>
  <div id="s15-typed">${QUESTION.map((ln) => `<div>${[...ln].map((c) => `<span class="ch">${c}</span>`).join("")}</div>`).join("")}</div>
</div>
<div class="abs" id="s15-ripple"></div>
${CURSOR("s15-cursor", 1500, 720)}`,
    js: `
pushIn("#s15-mv", "up");
POP("#s15-list", 71.5);
$$(".s15-f").forEach((el, i) => POP(el, 71.7 + i * 0.12, { x: -24, opacity: 0 }, 0.45));
tl.fromTo(".s15-f .c", { opacity: 0, scale: .8 }, { opacity: 1, scale: 1, duration: 0.3, stagger: 0.1, ease: "back.out(2)" }, at(73.2));
// camera: wide (both columns whole) → push onto the question box while it types → back to the wide shot, then a slow push on Ask Savant
const BX = ${PANEL15.x + BOX15.x + BOX15.w / 2}, BY = ${PANEL15.y + BOX15.y + BOX15.h / 2}, BTN = [${BTN15[0]}, ${BTN15[1]}];
const camAt = (s, px, py, fx, fy) => ({ scale: s, x: +(fx - px * s).toFixed(1), y: +(fy - py * s).toFixed(1) });
tl.fromTo("#s15-cam", { scale: 1, x: 0, y: 0 }, { keyframes: [
  { scale: 1.025, x: -14, y: -8, duration: at(75.5) - 0.8, ease: "sine.inOut" },
  { ...camAt(1.5, BX, BY, 960, 470), duration: 0.9, ease: "power3.inOut" },
  { ...camAt(1.58, BX + 40, BY, 960, 470), duration: 3.0, ease: "sine.inOut" },
  { scale: 1, x: 0, y: 0, duration: 0.8, ease: "power3.inOut" },
  { ...camAt(1.04, BTN[0], BTN[1], BTN[0], BTN[1]), duration: at(82.9) - at(80.25), ease: "sine.inOut" } ] }, 0.8);
tl.fromTo("#s15-focus", { opacity: 0 }, { opacity: 1, duration: 0.2 }, at(75.7));
// focus: while the camera is on the box, the rest of the panel goes under white (cut, not dimmed); the caption reads on clean white
tl.fromTo("#s15-veil", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" }, at(75.5));
tl.to("#s15-veil", { opacity: 0, duration: 0.6, ease: "power2.inOut" }, at(79.45));
// the cached list steps out while the camera is pushed in, so the frame edge never cuts through it
tl.to("#s15-list", { opacity: 0, duration: 0.3, ease: "power1.in" }, at(75.45));
tl.fromTo("#s15-list", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.out", immediateRender: false }, at(80.15));
// typewriter: one span per character, a steady hand with small irregular gaps and a beat at each space
const chars = $$("#s15-typed .ch");
const gaps = chars.map((c, i) => 0.045 + 0.018 * Math.abs(Math.sin(i * 12.9898) % 1) + (c.textContent === " " ? 0.035 : 0));
const T0 = 76.15, T1 = 79.35, sum = gaps.reduce((a, b) => a + b, 0);
let t = T0;
const CARET = "3px 0 0 0 ${C.navy}";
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
tl.to("#s15-btn", { keyframes: [ { scaleX: 0.95, scaleY: 0.9, duration: 0.08, ease: "power2.in" }, { scaleX: 1, scaleY: 1, duration: 0.45, ease: "elastic.out(1,0.5)" } ] }, at(80.46));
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
$ #s16-from { position: absolute; left: ${RD.x + 6}px; top: ${RD.y + 236}px; margin: 0; font-weight: 600; font-size: 45px; color: #fff; white-space: nowrap; transform-origin: 0 0; }
$ #s16-card { left: 100px; top: 60px; width: 1170px; height: 800px; background: #fff; border-radius: 18px; box-shadow: 0 30px 70px -40px rgba(10,16,32,.35); padding: 46px 60px 0; }
$ #s16-card .k { font-weight: 700; font-size: 27px; color: ${C.cobalt}; margin: 0 0 18px; }
$ #s16-card .a { font-family: "Spectral", serif; font-weight: 300; font-size: 33.5px; line-height: 1.45; color: ${C.ink}; margin: 0 0 20px; }
$ #s16-card .a b { font-weight: 400; }
$ #s16-note { background-image: linear-gradient(${C.accent}, ${C.accent}); }
$ .s16-hl { background-image: linear-gradient(${C.amber}, ${C.amber}); background-repeat: no-repeat; background-size: 0% 100%; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
$ #s16-ptr { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
$ #s16-usd { position: absolute; left: 1350px; top: 610px; width: 450px; height: 200px; }
$ #s16-usd .l { position: absolute; left: 0; top: 0; margin: 0; font-weight: 800; font-size: 39px; letter-spacing: -0.01em; color: #fff; white-space: nowrap; }
$ #s16-usd .d { position: absolute; left: 0; top: 60px; margin: 0; font-weight: 700; font-size: 100px; line-height: 1; color: #fff; }
$ #s16-usd .slot { position: absolute; left: 76px; top: 140px; width: 300px; height: 0; border-top: 5px dashed #fff; }
$ #s16-usd .cur { position: absolute; left: 84px; top: 72px; width: 6px; height: 64px; background: #fff; }
$ #s16-usd .tag { position: absolute; left: 150px; top: 78px; margin: 0; height: 54px; display: flex; align-items: center; padding: 0 22px; border-radius: 27px; background: ${C.accent}; color: #fff; font-weight: 700; font-size: 30px; transform-origin: 50% 50%; white-space: nowrap; }`,
    html: `
<div class="abs" id="s16-card">
  <p class="k">SubQ Savant’s answer, verbatim</p>
  <p class="a">${bold(ANSWER_P1)}</p>
  <p class="a">${ANSWER_P2a}<b><span class="s16-hl" id="s16-note">${ANSWER_NOTE}</span></b>: ${words(ANSWER_QUOTE, "s16-hl s16-q")}${bold(ANSWER_P2b)}${words(ANSWER_DOLLAR, "s16-hl s16-d")}${ANSWER_P2c}</p>
</div>
<div id="s16-flood"></div>
<div id="s16-dialw"><svg viewBox="${-DIAL.r - 40} ${-DIAL.r - 40} ${2 * DIAL.r + 80} ${2 * DIAL.r + 80}">
  <circle id="s16-sweep" r="${DIAL.r - 52}" fill="none" stroke="${C.accent}" stroke-width="16" transform="rotate(-90)" pathLength="1" stroke-dasharray="0 1"/>
  <circle r="${DIAL.r}" fill="none" stroke="currentColor" stroke-width="6" vector-effect="non-scaling-stroke"/>
  ${Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2, M = i % 5 === 0, r0 = DIAL.r - (M ? 34 : 18), r1 = DIAL.r - 6; return `<line class="s16-tk" x1="${r(Math.sin(a) * r0)}" y1="${r(-Math.cos(a) * r0)}" x2="${r(Math.sin(a) * r1)}" y2="${r(-Math.cos(a) * r1)}" stroke="currentColor" stroke-width="${M ? 5 : 2.5}" stroke-linecap="round"/>`; }).join("")}
  <g id="s16-needle"><line x1="0" y1="34" x2="0" y2="${-NEEDLE}" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><circle r="14" fill="currentColor"/></g>
  <circle id="s16-pulse" r="${DIAL.r}" fill="none" stroke="currentColor" stroke-width="4"/>
</svg></div>
<p id="s16-num">0.0 s</p>
<p id="s16-from">answered from cache</p>
<svg id="s16-ptr" viewBox="0 0 1920 1080" fill="none"><path id="s16-pline" d="M0 0" stroke="${C.accent}" stroke-width="6" stroke-linecap="round"/><circle id="s16-pdot" r="11" fill="${C.accent}"/></svg>
<div id="s16-usd">
  <p class="l">Dollar figure</p>
  <p class="d">$</p><i class="cur" id="s16-ucur"></i>
  <p class="tag" id="s16-utag">Not stated</p>
</div>`,
    js: `
const BX = ${BTN15[0]}, BY = ${BTN15[1]};
const DC = [${DIAL.cx}, ${DIAL.cy}], DR = ${DIAL.r};
// poses: born at Ask Savant inside the flood (82.24), the full dial (82.2–84.3), the side panel (84.3 on).
// r5 (5b): no small watch or count beside the button before the flood; nothing is shown twice.
const CHIP = { cx: BX, cy: BY, s: 36 / DR };
const PAN = { cx: 1468, cy: 222, s: 118 / DR };
const dialPose = (p) => ({ x: p.cx - DC[0], y: p.cy - DC[1], scale: p.s });
tl.set(["#s16-flood", "#s16-card", "#s16-from", "#s16-ptr", "#s16-usd", "#s16-pulse"], { opacity: 0 }, 0);
tl.set(["#s16-dialw", "#s16-num"], { opacity: 0 }, 0);
tl.set("#s16-dialw", { ...dialPose(CHIP), color: "#ffffff" }, 0);
tl.set("#s16-num", { x: CHIP.cx - ${RD.x}, y: CHIP.cy - 20 - ${RD.y}, scale: 40 / 220, color: "#ffffff" }, 0);
const v = { t: 0 };
const num = $("#s16-num"), needle = $("#s16-needle"), sweep = $("#s16-sweep");
const show = () => { const t = Math.min(10.8, v.t); num.textContent = t.toFixed(1) + " s"; needle.setAttribute("transform", "rotate(" + (t / 12 * 360).toFixed(2) + ")"); sweep.setAttribute("stroke-dasharray", (t / 12).toFixed(4) + " 1"); };
show();
// the flood out of Ask Savant; the watch is born in it, grows into the dial and counts 0 → 10.8 s, locked on "later"
tl.set("#s16-flood", { opacity: 1, clipPath: "circle(0px at " + BX + "px " + BY + "px)" }, at(82.2));
tl.to("#s16-flood", { clipPath: "circle(2300px at " + BX + "px " + BY + "px)", duration: 0.7, ease: "expo.out" }, at(82.2));
tl.set("#s16-flood", { clipPath: "inset(0px 0px 0px 0px round 0px)" }, at(82.92));
tl.to(["#s16-dialw", "#s16-num"], { opacity: 1, duration: 0.12, ease: "none" }, at(82.24));
tl.to("#s16-dialw", { x: 0, y: 0, scale: 1, duration: 0.62, ease: "expo.out" }, at(82.24));
tl.to("#s16-num", { x: 0, y: 0, scale: 1, duration: 0.62, ease: "expo.out" }, at(82.24));
tl.fromTo(v, { t: 0 }, { t: 10.8, duration: at(84.06) - at(82.24), ease: "power1.in", onUpdate: show }, at(82.24));
tl.fromTo("#s16-from", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }, at(82.62));
// lock: the needle stops on 10.8, the ring pulses once
tl.fromTo("#s16-pulse", { opacity: 0.9, scale: 1 }, { opacity: 0, scale: 1.18, duration: 0.5, ease: "power2.out", svgOrigin: "0 0" }, at(84.06));
tl.fromTo("#s16-num", { scale: 1 }, { keyframes: [ { scale: 1.05, duration: 0.07, ease: "power2.out" }, { scale: 1, duration: 0.2, ease: "power2.inOut" } ], immediateRender: false }, at(84.06));
// the fold: the flood becomes the side panel and the watch, the count and the token line ride into it
tl.to("#s16-flood", { clipPath: "inset(60px 70px 220px 1300px round 18px)", duration: 0.75, ease: "power3.inOut" }, at(84.3));
tl.to("#s16-dialw", { ...dialPose(PAN), duration: 0.75, ease: "power3.inOut" }, at(84.3));
tl.to("#s16-num", { x: 1350 - ${RD.x}, y: 380 - ${RD.y}, scale: 0.55, duration: 0.75, ease: "power3.inOut" }, at(84.3));
tl.to("#s16-from", { x: 1353 - ${RD.x + 6}, y: 512 - ${RD.y + 236}, scale: 33 / 45, duration: 0.75, ease: "power3.inOut" }, at(84.3));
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
tl.to("#s16-note", { backgroundSize: "100% 100%", color: "#ffffff", duration: 0.45, ease: "power2.out" }, at(85.54));
tl.to(".s16-q", { backgroundSize: "100% 100%", duration: 0.12, ease: "none", stagger: 1.25 / 22 }, at(86.78));
tl.to(".s16-d", { backgroundSize: "100% 100%", duration: 0.1, ease: "none", stagger: 0.07 }, at(89.58));
// "no dollar figure": the empty field, its cursor waiting; NOT STATED on "figure"
tl.set("#s16-usd", { opacity: 1 }, at(89.55));
tl.fromTo("#s16-usd .l", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }, at(89.55));
tl.fromTo("#s16-usd .d", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, at(89.6));
tl.set("#s16-ucur", { opacity: 0 }, 0);
for (let t = 90.0, on = true; t < 92.3; t += 0.3, on = !on) tl.set("#s16-ucur", { opacity: on ? 1 : 0 }, at(t));
tl.set("#s16-utag", { opacity: 0 }, 0);
tl.fromTo("#s16-utag", { opacity: 0, scale: 1.6, rotation: -8 }, { opacity: 1, scale: 1, rotation: -4, duration: 0.16, ease: "power4.out", immediateRender: false }, at(90.38));
pushOut("#s16-mv", "up");`,
  },

  // 17 · The receipt prints (r5: re-set as HTML, six rows): $0.0066 on a cached read, with the cold-read truth beside it.
  {
    id: "s17",
    css: `
$ #s17-bg { position: absolute; left: -60px; top: -60px; width: 2040px; height: 1200px; background: #fff; }
$ #s17-slot { left: ${RC.x - 18}px; top: ${RC.y - 14}px; width: ${RC.w + 36}px; height: 16px; background: ${C.navy}; border-radius: 8px; }
$ #s17-win { left: ${RC.x - 30}px; top: ${RC.y - 6}px; width: ${RC.w + 60}px; height: ${RC.h + 60}px; }
$ #s17-paper { position: absolute; left: 30px; top: 6px; width: ${RC.w}px; height: ${RC.h}px; background: ${C.sky}; border-radius: 0 0 18px 18px; padding: 33px 33px 0; box-shadow: inset 0 0 0 1.5px ${C.rule}, 0 30px 60px -30px rgba(10,26,92,.3); }
$ .rc-h { margin: 0 0 9px; font-weight: 800; font-size: 33px; color: ${C.navy}; }
$ .rc-r { display: flex; justify-content: space-between; padding: 13px 0; border-bottom: 1.5px solid ${C.rule}; font-weight: 600; font-size: 27px; color: ${C.navy}; }
$ .rc-r b { font-weight: 700; }
$ #s17-hk { background-image: linear-gradient(${C.tint}, ${C.tint}); background-repeat: no-repeat; background-size: 0% 100%; margin: 0 -12px; padding: 13px 12px; }
$ .rc-b { margin-top: 24px; height: 66px; border-radius: 33px; background: ${C.cobalt}; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 27px; }
$ #s17-big { left: 116px; top: 306px; font-weight: 800; font-size: 225px; letter-spacing: -0.045em; line-height: 1; color: ${C.navy}; }
$ #s17-sub { left: 124px; top: 562px; font-weight: 600; font-size: 39px; color: ${C.navy}; }
$ #s17-cold { left: 124px; top: 658px; font-weight: 700; font-size: 45px; color: ${C.navy}; white-space: nowrap; }
$ #s17-cold .e2 { display: inline-block; padding: 0 12px; margin: 0 -3px; border-radius: 10px; }`,
    html: `
<div id="s17-bg"></div>
<div class="shot" id="s17-win"><div id="s17-paper">
  <p class="rc-h">No-rationing receipt</p>
${[["Input tokens", "423,050"], ["Trimmed", "0% trimmed"], ["Complete 10-K filings", "5"], ["Time", "61.4 s"], ["Cost on Savant", "$0.0066"]].map(([a, b]) => `  <div class="rc-r"><span>${a}</span><b>${b}</b></div>`).join("\n")}
  <div class="rc-r" id="s17-hk"><span>Claude Haiku 5.5</span><b>$1.1174</b></div>
  <div class="rc-b">Download proof card</div>
</div></div>
<div class="abs" id="s17-slot"></div>
<p class="abs" id="s17-big">$0.0066</p>
<p class="abs" id="s17-sub">Cost on Savant. The filings were already cached.</p>
<p class="abs" id="s17-cold">Cold read: <span class="e1">$0.0440</span> · <span class="e2">25× less</span> than Claude Haiku</p>`,
    js: `
pushIn("#s17-mv", "up");
tl.fromTo("#s17-cam", { scale: 1 }, { scale: 1.02, transformOrigin: "960px 580px", duration: D - 1.6, ease: "none" }, 0.8);
tl.fromTo("#s17-paper", { y: -${RC.h + 20} }, { y: 0, duration: 1.95, ease: "power1.out" }, at(92.75));
tl.fromTo("#s17-big", { y: 80, opacity: 0 }, { ...Z, duration: 0.7, ease: "power3.out" }, at(94.45));
POP("#s17-sub", 96.1);
POP("#s17-cold", 99.35, { x: -20, opacity: 0 }, 0.55);
tl.to("#s17-cold .e1", { color: "${C.cobalt}", duration: 0.25 }, at(101.4));
tl.to("#s17-cold .e2", { backgroundColor: "${C.accent}", color: "#ffffff", duration: 0.25 }, at(102.5));
// "tokens on Claude Haiku": its row on the receipt lights up
tl.to("#s17-hk", { backgroundSize: "100% 100%", duration: 0.4, ease: "power2.out" }, at(105.0));
pushOut("#s17-mv", "up");`,
  },

  // 18 · The real proof card rises with the ink and turns in 3D; it flips edge-on into beat 19.
  {
    id: "s18",
    css: `
$ #s18-stage { position: absolute; inset: 0; perspective: 1800px; }
$ #s18-card { position: absolute; left: 360px; top: 150px; width: 1200px; height: 675px; border-radius: 14px; overflow: hidden; box-shadow: 0 60px 120px -40px rgba(4,10,48,.75); }
$ #s18-card img { display: block; width: 1200px; height: 675px; }
$ #s18-glint { position: absolute; left: -600px; top: -100px; width: 300px; height: 900px; background: linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,.22), rgba(255,255,255,0)); transform: rotate(18deg); }
`,
    html: `
<div id="s18-stage"><div id="s18-card"><img src="assets/ui/proof-card.png" alt="Elide proof card PNG from the live run" /><div id="s18-glint"></div></div></div>`,
    js: `
tl.fromTo("#s18-card", { y: 1080 }, { y: 0, duration: 0.8, ease: "power3.inOut" }, 0);
tl.fromTo("#s18-card", { rotationX: 40, rotationY: -30, rotationZ: -4 }, { rotationX: 12, rotationY: -26, rotationZ: -2, duration: 1.2, ease: "power3.out" }, 0);
tl.to("#s18-card", { rotationX: 4, rotationY: -8, rotationZ: 0, x: 40, duration: 2.6, ease: "sine.inOut" }, 1.2);
tl.to("#s18-card", { rotationX: 0, rotationY: 0, rotationZ: 0, x: 0, duration: 0.75, ease: "power2.inOut" }, at(109.95));
tl.fromTo("#s18-glint", { x: 0 }, { x: 1900, duration: 1.1, ease: "power2.inOut" }, at(108.2));
// flip: edge-on at 111.2, where beat 19's screen picks up the turn
tl.to("#s18-card", { rotationY: 90, duration: 0.4, ease: "power2.in" }, at(110.8));
tl.set("#s18-card", { opacity: 0 }, at(111.2));`,
  },

  // 19 · Elide never makes anything up: the other side of the card is the real failed run (r5: the app's error card
  // re-set as HTML with its verbatim lines, white on cobalt).
  {
    id: "s19",
    async: true,
    css: `
$ #s19-stage { position: absolute; inset: 0; perspective: 1800px; }
$ #s19-g { position: absolute; left: 105px; top: 180px; width: 1050px; transform-origin: 50% 50%; }
$ #s19-card { position: relative; background: #fff; border-radius: 24px; padding: 54px 60px 57px; box-shadow: 0 50px 100px -50px rgba(4,10,48,.7); }
$ .e-h { margin: 0; font-weight: 800; font-size: 51px; line-height: 1.12; letter-spacing: -0.02em; color: ${C.navy}; }
$ .e-l { margin: 24px 0 0; font-weight: 600; font-size: 33px; line-height: 1.4; color: ${C.navy}; }
$ .e-l2 { margin-top: 12px; color: ${C.cobalt}; }
$ #s19-n, $ #s19-l1, $ #s19-l2 { background-repeat: no-repeat; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
$ #s19-n { background-image: linear-gradient(${C.accent}, ${C.accent}); background-position: 0 100%; background-size: 0% 9px; }
$ #s19-l1 { background-image: linear-gradient(${C.tint}, ${C.tint}); background-position: 0 50%; background-size: 0% 100%; }
$ #s19-l2 { background-image: linear-gradient(${C.accent}, ${C.accent}); background-position: 0 100%; background-size: 0% 4px; padding-bottom: 4px; }
$ .e-btn { display: inline-flex; align-items: center; height: 60px; margin-top: 36px; padding: 0 33px; border-radius: 30px; background: ${C.cobalt}; color: #fff; font-weight: 700; font-size: 27px; }
$ #s19-tag { display: inline-flex; align-items: center; height: 46px; margin-top: 30px; padding: 0 20px; border-radius: 23px; background: #fff; color: ${C.navy}; font-weight: 600; font-size: 24px; }
$ .s19-w { left: 1260px; margin: 0; font-weight: 800; font-size: 105px; line-height: 1; letter-spacing: -0.03em; color: #fff; white-space: nowrap; }
$ #s19-w2 span { background-image: linear-gradient(${C.accent}, ${C.accent}); background-repeat: no-repeat; background-position: 0 100%; background-size: 0% 14px; padding-bottom: 6px; }`,
    html: `
<div id="s19-stage"><div id="s19-g">
  <div id="s19-card">
    <p class="e-h">The audit stopped.<br /><span id="s19-n">Nothing was shown.</span></p>
    <p class="e-l"><span id="s19-l1">Savant returned unreadable or non-object audit JSON.</span></p>
    <p class="e-l e-l2"><span id="s19-l2">Elide never fills a gap with a made-up or partial answer.</span></p>
    <span class="e-btn">Try again</span>
  </div>
  <p id="s19-tag">Real run · Savant output unreadable · nothing shown</p>
</div></div>
<p class="abs s19-w" id="s19-w1" style="top:300px;">Never<br />made up.</p>
<p class="abs s19-w" id="s19-w2" style="top:555px;"><span>No guesses.</span></p>`,
    js: `
// poses of the card group (measured): the proof card's box at the flip, a big reading pose, then left for the words
const PR = probe(), GH = PR.querySelector("#s19-g").offsetHeight; PR.remove();
const C0 = [105 + 525, 180 + GH / 2];
const pose = (cx, cy, s) => ({ x: cx - C0[0], y: cy - C0[1], scale: s });
tl.set("#s19-g", { opacity: 0 }, 0);
tl.set("#s19-g", { opacity: 1 }, at(111.2));
tl.fromTo("#s19-g", { ...pose(960, 487.5, 1200 / 1050), rotationY: -90 }, { rotationY: 0, duration: 0.4, ease: "power2.out", immediateRender: false }, at(111.2));
tl.to("#s19-g", { ...pose(960, 450, 1.2), duration: 0.8, ease: "power3.inOut" }, at(111.6));
tl.to("#s19-g", { ...pose(C0[0], C0[1], 1), duration: 0.9, ease: "power3.inOut" }, at(117.7));
tl.set("#s19-tag", { opacity: 0 }, 0);
tl.fromTo("#s19-tag", { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, at(112.0));
// "never fills a gap" underlined; the unreadable JSON line marked; "Nothing was shown." underlined
tl.to("#s19-l2", { backgroundSize: "100% 4px", duration: 0.75, ease: "power2.inOut" }, at(112.56));
tl.to("#s19-l1", { backgroundSize: "100% 100%", duration: 0.55, ease: "power2.inOut" }, at(114.85));
tl.to("#s19-n", { backgroundSize: "100% 9px", duration: 0.5, ease: "power2.out" }, at(116.7));
tl.fromTo("#s19-w1", { y: 60, opacity: 0 }, { ...Z, duration: 0.6, ease: "power3.out" }, at(118.2));
tl.fromTo("#s19-w2", { y: 60, opacity: 0 }, { ...Z, duration: 0.6, ease: "power3.out" }, at(120.1));
tl.to("#s19-w2 span", { backgroundSize: "100% 14px", duration: 0.4, ease: "power2.out" }, at(120.75));
pushOut("#s19-mv", "up");`,
  },

  // 20 · Five companies: the chips fold into the stroke of the mark; 15/15, 0/15 and $0.1609 land as they are said.
  {
    id: "s20",
    css: `
$ #s20-title { left: ${G20.x0}px; top: ${G20.y - 118}px; font-size: 64px; }
$ .s20-card { position: absolute; top: ${G20.y}px; width: ${G20.w}px; height: ${G20.h}px; border-radius: 20px; background: ${C.surface}; transform-origin: 50% 50%; }
$ .s20-card .in { position: absolute; left: 30px; top: 28px; right: 24px; bottom: 26px; }
$ .s20-card .tk { display: inline-block; margin: 0; padding: 4px 13px; border-radius: 999px; background: ${C.cobalt}; color: #fff; font-weight: 700; font-size: 24px; letter-spacing: .02em; }
$ .s20-card .nm { font-size: 54px; font-weight: 500; letter-spacing: -0.025em; margin: 8px 0 0; line-height: 1.05; }
$ .s20-card .dl { position: absolute; left: 0; bottom: 0; margin: 0; padding-top: 16px; border-top: 1px solid ${C.line}; width: 100%; display: flex; align-items: baseline; gap: 14px; }
$ .s20-card .dl b { font-weight: 600; font-size: 84px; line-height: .8; letter-spacing: -0.04em; color: ${C.cobalt}; }
$ .s20-card .dl span { font-weight: 600; font-size: 24px; line-height: 1.2; color: ${C.navy}; }
$ .s20-slot { position: absolute; top: ${G20.y}px; width: ${G20.w}px; height: ${G20.h}px; border-radius: 20px; border: 2px dashed ${C.line}; box-sizing: border-box; }
$ .s20-dot { position: absolute; width: 34px; height: 34px; margin: -17px 0 0 -17px; border-radius: 50%; background: #fff; border: 7px solid ${C.cobalt}; }
$ .s20-dl { position: absolute; margin: 0; padding: 3px 12px; border-radius: 999px; background: ${C.cobalt}; color: #fff; font-weight: 700; font-size: 24px; white-space: nowrap; }
$ #s20-big { left: 820px; top: 380px; font-size: 210px; }
$ #s20-big i { font-style: normal; color: ${C.navy}; }
$ #s20-bigl { left: 830px; top: 596px; font-weight: 700; font-size: 36px; color: ${C.navy}; width: 1000px; line-height: 1.3; }
$ #s20-zero { color: ${C.accent}; }
$ #s20-cost { color: ${C.cobalt}; }
$ .s20-n { font-size: 112px; }
$ .s20-l { font-weight: 700; font-size: 32px; color: ${C.navy}; width: 470px; line-height: 1.3; text-wrap: balance; }`,
    html: `
<p class="abs lbl" id="s20-title">Five companies</p>
<svg class="abs" style="left:0; top:0;" width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
  <g transform="translate(120 380) scale(20)"><path id="s20-mp" class="s20-mark" d="${MARK_D}" stroke="${C.cobalt}" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>
${[0, 1, 2, 3, 4].map((i) => `<div class="s20-slot" style="left:${G20.x0 + i * G20.step}px;"></div>`).join("")}
${[["BA", "Boeing"], ["NVDA", "Nvidia"], ["TSLA", "Tesla"], ["SMCI", "Supermicro"], ["META", "Meta"]].map(([t, n], i) => `<div class="s20-card" style="left:${G20.x0 + i * G20.step}px;"><div class="in"><p class="tk">${t}</p><p class="nm">${n}</p><p class="dl"><b>3</b><span>deleted<br />warnings</span></p></div></div>
<div class="s20-dot" id="s20-dot${i}"></div><p class="s20-dl" id="s20-dl${i}">${t}</p>`).join("\n")}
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
const LOFF = [[-22, 34], [58, -40], [-42, -42], [-130, -4], [26, -8]];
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
    async: true,
    css: `
$ #s21-cam { transform-origin: 0 0; }
$ #s21-name { left: 900px; top: 380px; font-size: 150px; color: #fff; }
$ #s21-url { left: 906px; top: 556px; font-weight: 600; font-size: 46px; color: #fff; white-space: pre; }
$ #s21-url span { opacity: 0; }
$ #s21-by { left: 906px; top: 650px; font-weight: 600; font-size: 36px; color: #fff; }
$ #s21-markg, .s21-echo { transform-box: fill-box; }
`,
    html: `
<svg class="abs" style="left:0; top:0;" width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
  <g id="s21-markg"><g transform="translate(540 330) scale(11)">
    <path class="s21-echo" id="s21-e1" d="${MARK_D}" stroke="${C.light}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
    <path class="s21-echo" id="s21-e2" d="${MARK_D}" stroke="${C.light}" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>
    <path id="s21-lead" d="M-60 14 H2" stroke="none"/>
    <path id="s21-stroke" d="${MARK_D.replace(/^M2 14/, "M-60 14 H2")}" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  </g></g>
  <path class="s21-ul" d="M831.5 473 C878 473 872 616 920 616 H1362" stroke="${C.accent}" stroke-width="4" stroke-linecap="round"/>
</svg>
<p class="abs h" id="s21-name">Elide</p>
<p class="abs" id="s21-url">${[..."elide-sec.vercel.app"].map((c) => `<span>${c}</span>`).join("")}</p>
<p class="abs" id="s21-by">Built on SubQ Savant</p>`,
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
// the underline runs to the end of the link as set (measured)
{ const PR = probe(), uw = PR.querySelector("#s21-url").offsetWidth; PR.remove(); $(".s21-ul").setAttribute("d", "M831.5 473 C878 473 872 616 920 616 H" + (906 + uw + 4).toFixed(1)); }
draw(".s21-ul", 144.55, 2.85, "power1.inOut");
POP("#s21-by", 147.9, { y: 14, opacity: 0 }, 0.6);
`,
  },
];
