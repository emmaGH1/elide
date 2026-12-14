import type { AuditPayload } from "@/lib/types";
import { paintField } from "./field";
import { DELE_PATH } from "./Mark";
import { countFootnoteGhosts, fmtInt, fmtSeconds, fmtUsd4, shortCompany } from "./format";

/** X/Twitter large card: 1200x675 layout, rendered at 2x for crisp text. */
const W = 1200;
const H = 675;
const SCALE = 2;

const C = {
  accent: "#1E3CC8",
  onAccent: "#FFFFFF",
  onAccentMuted: "#C9D3F5",
  ink: "#0A1020",
  muted: "#4A5468",
  line: "#DCE1EC",
  white: "#FFFFFF",
};

function cssFontVar(name: string, fallback: string): string {
  if (typeof document === "undefined") return fallback;
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v ? `${v}, ${fallback}` : fallback;
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function clampLines(ctx: CanvasRenderingContext2D, lines: string[], max: number, maxWidth: number): string[] {
  if (lines.length <= max) return lines;
  const out = lines.slice(0, max);
  let last = out[max - 1];
  while (ctx.measureText(`${last}…`).width > maxWidth && last.length > 0) last = last.slice(0, -1);
  out[max - 1] = `${last.trimEnd()}…`;
  return out;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Same language as the site hero: cobalt ground, dele-mark logo, receipt panel, 10-K word-field landscape. */
export async function renderProofCard(payload: AuditPayload): Promise<Blob> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }
  const serif = cssFontVar("--font-spectral", "Georgia, serif");
  const sans = cssFontVar("--font-mona", "system-ui, sans-serif");

  const canvas = document.createElement("canvas");
  canvas.width = W * SCALE;
  canvas.height = H * SCALE;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available in this browser.");
  ctx.scale(SCALE, SCALE);
  ctx.textBaseline = "alphabetic";

  const risks = payload.audit.deleted_risks;
  const ghosts = countFootnoteGhosts(payload);
  const company = shortCompany(payload.companyName, payload.ticker);
  const r = payload.receipt;
  const M = 56;

  // cobalt ground
  ctx.fillStyle = C.accent;
  ctx.fillRect(0, 0, W, H);

  // word-field landscape along the bottom, as in the hero
  const FH = 230;
  const field = document.createElement("canvas");
  paintField(field, W, FH, { seed: 11, dome: 40, vx: 0.36, rx: 0.12 });
  ctx.drawImage(field, 0, H - FH, W, FH);

  // logo: dele mark + wordmark
  ctx.save();
  ctx.translate(M, 46);
  ctx.scale(1.4, 1.4);
  ctx.strokeStyle = C.onAccent;
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke(new Path2D(DELE_PATH));
  ctx.restore();
  ctx.fillStyle = C.onAccent;
  ctx.font = `600 28px ${sans}`;
  ctx.fillText("Elide", M + 50, 74);
  ctx.textAlign = "right";
  ctx.fillStyle = C.onAccentMuted;
  ctx.font = `500 17px ${sans}`;
  ctx.fillText("elide-sec.vercel.app", W - M, 72);
  ctx.textAlign = "left";

  // left column: headline, footnote line, struck quote
  const colW = 610;
  let size = 50;
  const headline = `${company} quietly dropped ${risks.length} risk warning${risks.length === 1 ? "" : "s"}.`;
  ctx.font = `600 ${size}px ${sans}`;
  let hLines = wrap(ctx, headline, colW);
  if (hLines.length > 2) {
    size = 40;
    ctx.font = `600 ${size}px ${sans}`;
    hLines = clampLines(ctx, wrap(ctx, headline, colW), 3, colW);
  }
  ctx.fillStyle = C.onAccent;
  let y = 160;
  for (const l of hLines) {
    ctx.fillText(l, M, y);
    y += size * 1.12;
  }
  ctx.font = `italic 400 36px ${serif}`;
  ctx.fillText(`${ghosts} still sit${ghosts === 1 ? "s" : ""} in the footnotes.`, M, y + 8);
  y += 62;

  if (risks[0]) {
    ctx.font = `400 19px ${serif}`;
    const qLines = clampLines(ctx, wrap(ctx, `“${risks[0].verbatim_quote_before}”`, colW), 2, colW);
    for (const l of qLines) {
      ctx.fillStyle = "rgba(255,255,255,.55)";
      ctx.fillText(l, M, y);
      ctx.fillStyle = C.onAccentMuted;
      ctx.fillRect(M, y - 6, ctx.measureText(l).width, 1.5);
      y += 26;
    }
    ctx.font = `500 14px ${sans}`;
    ctx.fillStyle = C.onAccentMuted;
    ctx.fillText(
      `Last printed ${risks[0].last_seen_filing_date}. Gone by ${risks[0].absent_in_filing_date}.`,
      M,
      y + 4,
    );
  }

  // right column: receipt panel
  const px = 772;
  const py = 118;
  const pw = W - M - px;
  const ph = 336;
  ctx.fillStyle = "rgba(10,16,32,.18)";
  roundRect(ctx, px, py + 6, pw, ph, 16);
  ctx.fill();
  ctx.fillStyle = C.white;
  roundRect(ctx, px, py, pw, ph, 16);
  ctx.fill();

  const ix = px + 26;
  const iw = pw - 52;
  ctx.fillStyle = C.ink;
  ctx.font = `600 18px ${sans}`;
  ctx.fillText("No-rationing receipt", ix, py + 42);
  const rows: Array<[string, string, boolean?]> = [
    ["Read in one call", `${fmtInt(r.inputTokens)} tokens`],
    ["Trimmed", `${r.trimmedPct}%`, true],
    ["Filings", `${r.filingsLoaded} complete 10-Ks`],
    ["Savant cost", fmtUsd4(r.savantCostUsd)],
    ["Time", fmtSeconds(r.latencyMs)],
  ];
  let ry = py + 66;
  for (const [label, value, hi] of rows) {
    ctx.fillStyle = C.line;
    ctx.fillRect(ix, ry, iw, 1);
    ctx.font = `400 15px ${sans}`;
    ctx.fillStyle = C.muted;
    ctx.fillText(label, ix, ry + 30);
    ctx.textAlign = "right";
    ctx.font = `600 19px ${sans}`;
    ctx.fillStyle = hi ? C.accent : C.ink;
    ctx.fillText(value, ix + iw, ry + 31);
    ctx.textAlign = "left";
    ry += 44;
  }
  ctx.font = `400 13px ${sans}`;
  ctx.fillStyle = C.muted;
  ctx.fillText(
    `${payload.mode === "live" ? "Live run" : payload.mode === "saved" ? "Saved live run" : "Verified run"}, ${payload.auditedAt.slice(0, 10)}, ${payload.model}`,
    ix,
    py + ph - 20,
  );

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("PNG export failed."))), "image/png");
  });
}

export async function downloadProofCard(payload: AuditPayload): Promise<void> {
  const blob = await renderProofCard(payload);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `elide-${payload.ticker.toLowerCase()}-proof-card.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
