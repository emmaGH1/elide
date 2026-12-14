// r4: hand-made marks for the analog intro, generated at build time (seeded, so every build is identical).
// Pen loops, scribbles and tapered brush strokes are plain SVG path strings; the draw-on is done in the scene
// timeline (stroke-dashoffset on the pen path, or on the centre line of a mask over the brush polygon).
// The wobble/hash ideas follow the registry's hw-callout-circle family (hwHash, boiled ellipse).

export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const f = (n) => +n.toFixed(1);

// Catmull-Rom through points -> cubic bezier path
export function smooth(pts, closed = false) {
  const P = closed ? [pts.at(-1), ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts.at(-1)];
  let d = `M${f(P[1][0])} ${f(P[1][1])}`;
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

// A pen loop around a box: an ellipse that over-runs itself (turns > 1), drifts and wobbles like a hand.
export function penLoop({ cx, cy, rx, ry, turns = 1.3, seed = 1, wob = 0.05, start = -2.6, tilt = -0.04, grow = 0.06, n = 18 }) {
  const r = rng(seed);
  const N = Math.round(n * turns);
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const k = i / N, a = start + k * turns * Math.PI * 2;
    const g = 1 + grow * (k - 0.5) * 2 + (r() - 0.5) * wob;
    const x = Math.cos(a) * rx * g, y = Math.sin(a) * ry * g;
    pts.push([cx + x * Math.cos(tilt) - y * Math.sin(tilt) + (r() - 0.5) * 6, cy + x * Math.sin(tilt) + y * Math.cos(tilt) + (r() - 0.5) * 5]);
  }
  return smooth(pts);
}

// A jittered line through control points (pen strike, underline, scribble chase).
export function penLine(pts, seed = 1, jit = 4) {
  const r = rng(seed);
  return smooth(pts.map(([x, y]) => [x + (r() - 0.5) * jit, y + (r() - 0.5) * jit]));
}

// Sample a Catmull-Rom curve
function sample(pts, per = 24) {
  const P = [pts[0], ...pts, pts.at(-1)], out = [];
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    for (let s = 0; s < per; s++) {
      const t = s / per, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)));
    }
  }
  out.push(pts.at(-1));
  return out;
}

// A tapered brush stroke: a filled polygon around a centre line, thick in the middle, dry and ragged at the ends.
export function brush(pts, width, seed = 1, rough = 0.16) {
  const r = rng(seed);
  const S = sample(pts, 28), n = S.length;
  const L = [], R = [];
  for (let i = 0; i < n; i++) {
    const a = S[Math.max(0, i - 1)], b = S[Math.min(n - 1, i + 1)];
    let nx = -(b[1] - a[1]), ny = b[0] - a[0];
    const m = Math.hypot(nx, ny) || 1; nx /= m; ny /= m;
    const t = i / (n - 1);
    const prof = Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.02)), 0.55) * (1 - 0.25 * t);
    const w = (width / 2) * Math.max(0.06, prof);
    const e1 = 1 + (r() - 0.5) * rough * 2, e2 = 1 + (r() - 0.5) * rough * 2;
    L.push([S[i][0] + nx * w * e1, S[i][1] + ny * w * e1]);
    R.push([S[i][0] - nx * w * e2, S[i][1] - ny * w * e2]);
  }
  const poly = [...L, ...R.reverse()];
  return "M" + poly.map(([x, y]) => `${f(x)} ${f(y)}`).join(" L") + " Z";
}

// The film grain tile and the paper fibre, as SVG turbulence with fixed seeds (static images; the grain is
// stepped across the frame by the timeline, never by Math.random or a CSS animation).
// grain: luminance noise pushed to hard specks (alpha = contrast·noise + offset), in white or black
export const NOISE_TILE = (seed = 7, freq = 0.9, c = 1, k = 2.4, off = -1.05) =>
  `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='320'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='2' seed='${seed}' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 ${c} 0 0 0 0 ${c} 0 0 0 0 ${c} ${k} 0 0 0 ${off}'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E`;
// paper: fine dark fibres plus large soft blotches, multiplied over the ground colour
export const PAPER_FIBRE = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='480' height='480'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.55 .9' numOctaves='3' seed='11' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .1 0 0 0 0 .08 0 0 0 0 .05 0 0 0 .16 -.02'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)'/%3E%3C/svg%3E`;
export const PAPER_BLOTCH = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1920' height='1080'%3E%3Cfilter id='b'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.0022 .004' numOctaves='3' seed='5'/%3E%3CfeColorMatrix values='0 0 0 0 .2 0 0 0 0 .16 0 0 0 0 .1 0 0 0 .22 -.05'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23b)'/%3E%3C/svg%3E`;

// deterministic hash in [-1, 1] (the registry's hwHash)
export const HASH_JS = `const hh = (n, s) => { const x = Math.sin(n * 127.1 + s * 311.7) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; };`;

// A dry brush: a smooth tapered body plus thin bristle streaks offset across its width, some running past the
// body's tail and some breaking off early, so the stroke reads as ink dragged by a brush, not a blob.
export function dryBrush(pts, width, seed = 1, bristles = 9) {
  const r = rng(seed);
  const paths = [brush(pts, width * 0.78, seed, 0.035)];
  const nrm = pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const m = Math.hypot(nx, ny) || 1; return [nx / m, ny / m];
  });
  for (let k = 0; k < bristles; k++) {
    const o = (k / (bristles - 1) - 0.5) * width * 0.92 + (r() - 0.5) * 8;
    const ext = 0.86 + r() * 0.3;
    const P = pts.map((p, i) => [p[0] + nrm[i][0] * o, p[1] + nrm[i][1] * o]);
    const last = P.at(-1), prev = P.at(-2);
    P[P.length - 1] = [prev[0] + (last[0] - prev[0]) * ext, prev[1] + (last[1] - prev[1]) * ext];
    paths.push(brush(P, 10 + r() * 22, seed * 31 + k, 0.08));
  }
  return paths;
}
