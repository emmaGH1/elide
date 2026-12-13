import type { AuditPayload } from "@/lib/types";
import { countFootnoteGhosts, fmtInt, fmtSeconds, fmtUsd4, shortCompany } from "./format";

/** X/Twitter large card: 1200x675 layout, rendered at 2x for crisp text. */
const W = 1200;
const H = 675;
const SCALE = 2;

const C = {
  paper: "#FAF8F4",
  ink: "#141413",
  redline: "#B91C1C",
  amber: "#B45309",
  rule: "#D6D1C7",
  archival: "#0F3D8C",
  muted: "#5B5852",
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

export async function renderProofCard(payload: AuditPayload): Promise<Blob> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }
  const serif = cssFontVar("--font-newsreader", "Georgia, serif");
  const mono = cssFontVar("--font-ibm-plex-mono", "ui-monospace, monospace");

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
  const M = 48;

  // paper + frame
  ctx.fillStyle = C.paper;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = C.ink;
  ctx.lineWidth = 2;
  ctx.strokeRect(M / 2, M / 2, W - M, H - M);

  // nameplate
  ctx.fillStyle = C.ink;
  ctx.font = `600 40px ${serif}`;
  const plate = "E L I D E";
  ctx.fillText(plate, M + 8, M + 54);
  const plateW = ctx.measureText(plate).width;
  ctx.fillStyle = C.redline;
  ctx.fillRect(M + 4, M + 40, plateW + 8, 3);

  ctx.textAlign = "right";
  ctx.fillStyle = C.ink;
  ctx.font = `500 15px ${mono}`;
  ctx.fillText("NO-RATIONING RECEIPT", W - M - 8, M + 34);
  ctx.fillStyle = C.muted;
  ctx.font = `400 13px ${mono}`;
  ctx.fillText(
    `${payload.mode === "live" ? "LIVE RUN" : "VERIFIED RUN"} · ${payload.auditedAt.slice(0, 10)} · ${payload.model}`,
    W - M - 8,
    M + 56,
  );
  ctx.textAlign = "left";

  // double rule
  ctx.fillStyle = C.ink;
  ctx.fillRect(M, M + 76, W - 2 * M, 1);
  ctx.fillRect(M, M + 80, W - 2 * M, 1);

  // headline
  const colW = 700;
  ctx.fillStyle = C.ink;
  ctx.font = `600 50px ${serif}`;
  const headline = `${company} (${payload.ticker}) quietly deleted ${risks.length} risk warning${risks.length === 1 ? "" : "s"}.`;
  const hLines = clampLines(ctx, wrap(ctx, headline, colW), 3, colW);
  let y = M + 146;
  for (const l of hLines) {
    ctx.fillText(l, M + 8, y);
    y += 56;
  }

  ctx.font = `italic 400 28px ${serif}`;
  ctx.fillStyle = C.amber;
  ctx.fillText(
    `${ghosts} still live in the financial footnotes.`,
    M + 8,
    y + 4,
  );
  y += 50;

  // first deleted quote, struck through in crimson
  if (risks[0]) {
    ctx.font = `400 19px ${serif}`;
    const qLines = clampLines(ctx, wrap(ctx, `“${risks[0].verbatim_quote_before}”`, colW), 3, colW);
    ctx.fillStyle = C.muted;
    for (const l of qLines) {
      ctx.fillText(l, M + 8, y);
      const lw = ctx.measureText(l).width;
      ctx.fillStyle = C.redline;
      ctx.fillRect(M + 8, y - 6, lw, 2);
      ctx.fillStyle = C.muted;
      y += 27;
    }
    ctx.font = `400 12px ${mono}`;
    ctx.fillStyle = C.ink;
    ctx.fillText(
      `LAST SEEN ${risks[0].last_seen_filing_date} → ABSENT ${risks[0].absent_in_filing_date}`.toUpperCase(),
      M + 8,
      y + 6,
    );
  }

  // right column: receipt stats
  const rx = M + colW + 48;
  const rw = W - M - rx - 8;
  ctx.fillStyle = C.rule;
  ctx.fillRect(rx - 24, M + 104, 1, 400);

  const r = payload.receipt;
  const stats: Array<[string, string, string?]> = [
    ["INPUT TOKENS", fmtInt(r.inputTokens)],
    ["TRIMMED", `${r.trimmedPct}% trimmed`, C.redline],
    ["10-K FILINGS", `${r.filingsLoaded} complete`],
    ["SAVANT COST", fmtUsd4(r.savantCostUsd)],
    ["LATENCY", fmtSeconds(r.latencyMs)],
    ["FOOTNOTE GHOSTS", String(ghosts), C.amber],
  ];
  let sy = M + 128;
  for (const [label, value, color] of stats) {
    ctx.font = `500 12px ${mono}`;
    ctx.fillStyle = C.muted;
    ctx.fillText(label, rx, sy);
    ctx.font = `600 30px ${mono}`;
    ctx.fillStyle = color ?? C.ink;
    ctx.textAlign = "right";
    ctx.fillText(value, rx + rw, sy + 30);
    ctx.textAlign = "left";
    ctx.fillStyle = C.rule;
    ctx.fillRect(rx, sy + 44, rw, 1);
    sy += 68;
  }

  // archival blue foot band
  const by = H - M / 2 - 60;
  ctx.fillStyle = C.archival;
  ctx.fillRect(M / 2, by, W - M, 60);
  ctx.fillStyle = C.paper;
  ctx.font = `500 15px ${mono}`;
  ctx.fillText("ONE SAVANT CALL · 0% RAG · EVERY PAGE, EVERY FOOTNOTE", M + 8, by + 37);
  ctx.textAlign = "right";
  ctx.font = `italic 400 20px ${serif}`;
  ctx.fillText("elide-sec.vercel.app", W - M - 8, by + 38);
  ctx.textAlign = "left";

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
