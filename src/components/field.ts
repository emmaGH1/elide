// The Elide landscape: rows of real 10-K language receding to a horizon, with a
// clearing where one sentence used to be and a lone reader standing at its edge.

export const CORPUS = (
  "Our business financial condition operating results and cash flows can be impacted by a number of factors " +
  "We depend heavily on commercial airlines and are subject to unique risks in the commercial aviation industry " +
  "We derive a significant portion of our revenues from the U.S. government " +
  "We enter into fixed-price contracts which could subject us to losses if we have cost overruns " +
  "Our acquisition of Spirit AeroSystems subjects us to various risks and uncertainties " +
  "Some of our workforces are represented by labor unions which may lead to work stoppages " +
  "We are subject to substantial regulation by the Federal Aviation Administration " +
  "Note 11 Customer Financing financing receivables operating lease equipment " +
  "Note 15 Commitments and Contingencies Note 18 Postretirement Plans deferred production costs " +
  "Item 7 Liquidity and Capital Resources Item 8 Financial Statements backlog deliveries 737 767 777 787 "
)
  .split(" ")
  .filter(Boolean);

export interface FieldOptions {
  seed: number;
  dome: number; // how far the horizon bows down at the edges, px
  vx: number; // clearing centre, fraction of width
  rx: number; // clearing radius, fraction of width
}

export interface Clearing {
  vx: number;
  vy: number;
  rx: number;
  ry: number;
}

export function paintField(cv: HTMLCanvasElement, W: number, H: number, o: FieldOptions): Clearing {
  let seed = o.seed;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.round(W * dpr);
  cv.height = Math.round(H * dpr);
  cv.style.height = `${H}px`;
  const c = cv.getContext("2d");
  const vx = W * o.vx;
  const vy = H * 0.44;
  const rx = W * o.rx;
  const ry = H * 0.16;
  if (!c) return { vx, vy, rx, ry };
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, W, H);

  const cx = W * 0.5;
  const hz = (x: number) => o.dome * Math.pow((x - cx) / (W / 2), 2);

  c.save();
  c.beginPath();
  c.moveTo(0, hz(0));
  for (let x = 0; x <= W; x += 8) c.lineTo(x, hz(x));
  c.lineTo(W, H);
  c.lineTo(0, H);
  c.closePath();
  c.clip();
  c.fillStyle = "#E8ECF6";
  c.fillRect(0, 0, W, H);

  const scale = Math.min(1, Math.max(0.62, W / 1440));
  let y = 1;
  let wi = 0;
  while (y < H + 30) {
    const t = Math.min(1, y / H);
    const fs = (2 + 14 * Math.pow(t, 1.3)) * scale;
    c.font = `300 ${fs}px Spectral, Georgia, serif`;
    const base = 0.14 + 0.78 * Math.pow(t, 0.55);
    let x = -rnd() * 160;
    while (x < W + 20) {
      const word = CORPUS[wi++ % CORPUS.length];
      const w = c.measureText(word).width;
      const yy = y + hz(x + w / 2) * (1 - t * 0.85);
      const d = Math.pow((x + w / 2 - vx) / rx, 2) + Math.pow((yy - vy) / ry, 2);
      let a = base;
      if (d < 1) a = 0;
      else if (d < 1.7) {
        const k = (d - 1) / 0.7;
        if (rnd() > k * k) a = 0;
        else a *= k;
      }
      if (a > 0) {
        c.fillStyle = `rgba(30,60,200,${a.toFixed(3)})`;
        c.fillText(word, x, yy);
      }
      x += w + fs * 0.42;
    }
    y += fs * 1.2;
  }

  for (let i = 0, n = (W * H) / 60; i < n; i++) {
    c.fillStyle = `rgba(30,60,200,${(0.03 + rnd() * 0.06).toFixed(3)})`;
    c.fillRect(rnd() * W, rnd() * H, 1, 1);
  }

  // the reader, at the near rim of the clearing
  const fx = vx - rx * 0.1;
  const fy = vy + ry * 0.7;
  const s = (5 + 14 * Math.pow(fy / H, 1.3)) * scale;
  c.fillStyle = "rgba(10,16,32,.18)";
  c.beginPath();
  c.ellipse(fx + s * 1.6, fy + s * 0.05, s * 1.9, s * 0.16, -0.08, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = "#0A1020";
  c.beginPath();
  c.arc(fx, fy - s * 2.15, s * 0.22, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.moveTo(fx - s * 0.27, fy - s * 1.85);
  c.lineTo(fx + s * 0.27, fy - s * 1.85);
  c.lineTo(fx + s * 0.34, fy - s * 0.75);
  c.lineTo(fx - s * 0.34, fy - s * 0.75);
  c.closePath();
  c.fill();
  c.fillRect(fx - s * 0.2, fy - s * 0.8, s * 0.15, s * 0.8);
  c.fillRect(fx + s * 0.05, fy - s * 0.8, s * 0.15, s * 0.8);
  c.restore();

  return { vx, vy, rx, ry };
}
