// Shared pieces for the Elide film generator. Run tools/build.mjs; it writes the HTML.
export const C = {
  // r5 palette (STORYBOARD r5 § palette): cobalt field, white and sky grounds, navy for all text, ONE accent (flare
  // orange) with its highlight tint. The r4 names stay as aliases: ink and muted are navy (no grey text), pale and light
  // are white (no dimmed text on cobalt), surface and ground are sky, amber is the tint, crimson is the accent.
  navy: "#0A1A5C", sky: "#EEF3FF", white: "#FFFFFF", accent: "#FF6B1A", tint: "#FFD8BF", rule: "#C9D5FF",
  cobalt: "#1E3CC8", deep: "#1A34B4", site: "#203FCA",
  ink: "#0A1A5C", muted: "#0A1A5C", pale: "#FFFFFF", light: "#FFFFFF", surface: "#EEF3FF", ground: "#EEF3FF",
  line: "#C9D5FF", amber: "#FFD8BF", crimson: "#FF6B1A",
};

// Beat slots (absolute seconds). Each seam overlaps the next slot by 0.8 s (24 frames).
export const SLOTS = {
  world: [0, 152],
  // r2 opening: s01–s10 rebuilt inside 0–50.4 s (see REVIEW.md, "r2").
  // r5: the Ctrl+F intro (tools/scenes-intro.mjs): s01 A1–A4, s02 A5–A6, s03 A7 + the paper split. Each hands off on an
  // identical browser frame, so the 0.05 s overlaps never show two layouts.
  s01: [0.0, 11.45], s02: [11.4, 17.45], s03: [17.4, 22.8], s04: [22.0, 25.6],
  s05: [24.8, 28.6], s06: [27.8, 33.9], s07: [33.1, 37.0], s08: [36.2, 40.6],
  s09: [39.8, 48.0], s10: [47.2, 50.4], s11: [49.6, 55.0], s12: [54.2, 60.6],
  s13: [59.8, 64.2], s14: [63.4, 70.6], s15: [69.8, 82.9], s16: [80.4, 93.0],
  s17: [92.2, 107.0], s18: [106.2, 111.6], s19: [110.8, 122.4], s20: [121.6, 142.2],
  s21: [141.4, 152.0],
};

export const FONTS = `
@font-face { font-family: "Mona Sans"; src: url("assets/fonts/MonaSans.woff2") format("woff2"); font-weight: 200 900; font-style: normal; }
@font-face { font-family: "Spectral"; src: url("assets/fonts/Spectral-Light.woff2") format("woff2"); font-weight: 300; font-style: normal; }
@font-face { font-family: "Spectral"; src: url("assets/fonts/Spectral-LightItalic.woff2") format("woff2"); font-weight: 300; font-style: italic; }
@font-face { font-family: "Spectral"; src: url("assets/fonts/Spectral-Regular.woff2") format("woff2"); font-weight: 400; font-style: normal; }
@font-face { font-family: "Caveat"; src: url("assets/fonts/Caveat-700-latin.woff2") format("woff2"); font-weight: 700; font-style: normal; font-display: block; }`;

// Classes every scene gets, scoped to the scene by the generator ($ = the scene's root selector).
const BASE_CSS = `
#root { position: absolute; inset: 0; overflow: hidden; font-family: "Mona Sans", sans-serif; color: ${C.ink}; }
$ .mv, $ .cam { position: absolute; inset: 0; }
$ .abs { position: absolute; margin: 0; }
$ .h { font-weight: 600; letter-spacing: -0.03em; line-height: 0.95; }
$ .lbl { font-weight: 500; font-size: 54px; letter-spacing: -0.015em; line-height: 1.1; }
$ .mono { font-family: "IBM Plex Mono", monospace; letter-spacing: 0; }
$ .serif { font-family: "Spectral", serif; font-weight: 300; }
$ .shot { position: absolute; overflow: hidden; }
$ .shot img { position: absolute; display: block; left: 0; top: 0; }
$ .pill { position: absolute; display: flex; align-items: center; border-radius: 999px; background: #fff; color: ${C.ink}; }
$ svg { overflow: visible; }`;

// Helpers injected into every scene script. Authored times are ABSOLUTE film seconds: at(t) maps to scene time.
const HELPERS = `
const at = (t) => Math.max(0, +(t - S).toFixed(3));
const tl = gsap.timeline({ paused: true });
const Z = { x: 0, y: 0, scale: 1, rotation: 0, opacity: 1 };
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));
const IN = (sel, from, o = {}) => tl.fromTo(sel, { ...from }, { ...Z, ...(o.to || {}), duration: o.d ?? 0.8, ease: o.e ?? "power3.out" }, o.t ?? 0);
const OUT = (sel, to, o = {}) => tl.fromTo(sel, { ...Z, ...(o.from || {}) }, { ...to, duration: o.d ?? 0.8, ease: o.e ?? "power3.in", immediateRender: false }, o.t ?? +(D - 0.8).toFixed(3));
const DRIFT = (sel, from, to, e = "none") => tl.fromTo(sel, from, { ...to, duration: D, ease: e }, 0);
const POP = (sel, t, from = { y: 24, opacity: 0 }, d = 0.5, e = "power3.out") => tl.fromTo(sel, from, { ...Z, duration: d, ease: e }, at(t));
function prep(p) { p.setAttribute("pathLength", "1"); p.style.strokeDasharray = "1 2"; p.style.strokeDashoffset = 1.001; return 1.001; }
function draw(sel, t, d, e = "power2.inOut", stagger = 0) {
  $$(sel).forEach((p, i) => { const L = prep(p); tl.set(p, { opacity: 0 }, 0); tl.set(p, { opacity: 1 }, at(t) + i * stagger); tl.fromTo(p, { strokeDashoffset: L }, { strokeDashoffset: 0, duration: d, ease: e }, at(t) + i * stagger); });
}
function undraw(sel, t, d, e = "power2.inOut") {
  $$(sel).forEach((p) => { const L = 1.001; tl.fromTo(p, { strokeDashoffset: 0 }, { strokeDashoffset: L, duration: d, ease: e, immediateRender: false }, at(t)); tl.set(p, { opacity: 0 }, at(t) + d); });
}
function typeText(el, text, t, d) {
  el.textContent = "";
  const o = { n: 0 };
  tl.fromTo(o, { n: 0 }, { n: text.length, duration: d, ease: "none", onUpdate: () => { el.textContent = text.slice(0, Math.round(o.n)); } }, at(t));
}
function blink(sel, t0, t1, every = 0.5) { for (let t = t0, on = true; t < t1; t += every, on = !on) tl.set(sel, { opacity: on ? 1 : 0 }, at(t)); tl.set(sel, { opacity: 0 }, at(t1)); }
// Seams. A push moves the whole scene one frame-length in dir, in lockstep with the next scene, which
// pushes in from the opposite side with the same curve, so the two never sit on top of each other.
// The motion blur is a directional SVG blur that peaks at the push's top speed.
const VEC = { left: [-1920, 0], right: [1920, 0], up: [0, -1080], down: [0, 1080] };
const MBF = document.getElementById(ID + "-mbg");
function MB(sel, dir, t0, d) {
  const v = dir === "left" || dir === "right" ? "34 0" : "0 26";
  tl.set(sel, { filter: "url(#" + ID + "-mbf)" }, t0);
  tl.fromTo(MBF, { attr: { stdDeviation: "0 0" } }, { keyframes: [ { attr: { stdDeviation: v }, duration: d * 0.5, ease: "power2.in" }, { attr: { stdDeviation: "0 0" }, duration: d * 0.5, ease: "power2.out" } ] }, t0);
  tl.set(sel, { filter: "none" }, t0 + d);
}
function pushOut(sel, dir, t0 = +(D - 0.8).toFixed(3), d = 0.8, e = "power3.inOut") { const [x, y] = VEC[dir]; tl.fromTo(sel, { x: 0, y: 0 }, { x, y, duration: d, ease: e, immediateRender: false }, t0); MB(sel, dir, t0, d); }
function pushIn(sel, dir, t0 = 0, d = 0.8, e = "power3.inOut") { const [x, y] = VEC[dir]; tl.fromTo(sel, { x: -x, y: -y }, { x: 0, y: 0, duration: d, ease: e }, t0); MB(sel, dir, t0, d); }
// Layout probe: a scene is display:none while its script builds, so measured layouts come from an
// off-screen clone of the scene (same scoped CSS, fonts loaded), taken out again after measuring.
function probe() {
  const host = document.querySelector('[data-composition-id="' + ID + '"]');
  const c = host.cloneNode(true);
  c.removeAttribute("id");
  c.style.cssText = "position:absolute;left:-30000px;top:0;width:1920px;height:1080px;visibility:hidden;display:block;";
  c.querySelectorAll("[style]").forEach((n) => { if (n.style.display === "none") n.style.display = ""; });
  document.body.appendChild(c);
  return c;
}
const fmtInt = (n) => String(Math.round(n)).replace(/\\B(?=(\\d{3})+(?!\\d))/g, ",");`;

export function scene({ id, css = "", html = "", js = "", async = false }) {
  const [S0, S1] = SLOTS[id];
  const D = +(S1 - S0).toFixed(3);
  const scope = `[data-composition-id="${id}"]`;
  const scopedCss = (BASE_CSS + "\n" + css).replace(/\$/g, scope);
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <!-- Generated by tools/build.mjs from the beat grid; slot ${S0}–${S1} s. -->
  </head>
  <body>
    <template>
      <style>${FONTS}
${scopedCss}
      </style>
      <div id="root" data-composition-id="${id}" data-width="1920" data-height="1080">
        <svg width="0" height="0" style="position:absolute; left:0; top:0;" aria-hidden="true"><filter id="${id}-mbf" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur id="${id}-mbg" stdDeviation="0 0"/></filter></svg>
        <div class="mv" id="${id}-mv"><div class="cam" id="${id}-cam">
${html}
        </div></div>
      </div>
      <script>
        (function () {
          const S = ${S0}, D = ${D}, ID = "${id}";
          const build = () => {
${HELPERS}
${js}
          window.__timelines["${id}"] = tl;
${async ? `          if (window.__hfForceTimelineRebind) window.__hfForceTimelineRebind();` : ""}
          };
${async ? `          // word flights are measured from the laid-out text, so the build waits for the fonts.
          Promise.all([document.fonts.load('300 34px "Spectral"'), document.fonts.load('400 30px "Spectral"'), document.fonts.load('600 40px "Mona Sans"'), document.fonts.load('400 20px "IBM Plex Mono"'), document.fonts.load('700 40px "Caveat"')]).then(build, build);` : `          build();`}
        })();
      </script>
    </template>
  </body>
</html>
`;
}

// The cursor used in the product beats.
export const CURSOR = (id, x, y, w = 52) =>
  `<svg class="abs" id="${id}" style="left:${x}px; top:${y}px;" width="${w}" height="${Math.round(w * 30 / 22)}" viewBox="0 0 22 30"><path d="M1 1 L1 23 L7 17.5 L11 27 L15 25.3 L11 16 L19 16 Z" fill="#fff" stroke="${C.ink}" stroke-width="1.5" stroke-linejoin="round"/></svg>`;

// Elide's mark: a line that loops back on itself (the site's logo).
export const MARK_D = "M2 14 H12 C17 14 21 11 21 6.5 C21 3 18 1.8 15.8 3.4 C13.4 5.2 14.6 10.4 19 12.4 C21.5 13.5 24 13.6 26.5 13";
