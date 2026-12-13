"use client";

import { useState } from "react";
import type { AuditPayload } from "@/lib/types";
import { fmtInt, fmtMB, fmtSeconds, fmtUsd4 } from "./format";
import { downloadProofCard } from "./proofCardCanvas";

interface NoRationingReceiptProps {
  payload: AuditPayload;
  /** true only for the live /api/audit result: carries the journey-check hook. */
  live: boolean;
}

function Row({ label, value, tone }: { label: string; value: string; tone?: "red" | "amber" }) {
  return (
    <div className="flex min-w-0 items-baseline justify-between gap-3 py-1">
      <dt className="min-w-0 shrink text-ink/60">{label}</dt>
      <dd
        className={`shrink-0 text-right font-semibold tabular-nums ${
          tone === "red" ? "text-redline" : tone === "amber" ? "text-amberfoot" : ""
        }`}
      >
        {value}
      </dd>
    </div>
  );
}

export default function NoRationingReceipt({ payload, live }: NoRationingReceiptProps) {
  const r = payload.receipt;
  const [busy, setBusy] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const onDownload = async () => {
    setBusy(true);
    setExportError(null);
    try {
      await downloadProofCard(payload);
    } catch (e) {
      setExportError(e instanceof Error ? e.message : "PNG export failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section
      data-elide={live ? "no-rationing-receipt" : "preview-receipt"}
      aria-label="No-Rationing Receipt"
      className="perforated my-1 border-x border-ink bg-[#FFFDF9] px-4 py-6 font-mono text-[0.78rem] leading-snug"
    >
      <header className="text-center">
        <p className="text-[0.95rem] font-semibold tracking-[0.18em]">NO-RATIONING RECEIPT</p>
        <p className="mt-1 text-ink/60">
          {payload.model} · {payload.provider === "subq" ? "api.subq.ai" : "Vercel AI Gateway"}
        </p>
        <p className="text-ink/60 break-all">
          {payload.ticker} · {payload.auditedAt.replace("T", " ").slice(0, 19)} UTC
        </p>
      </header>

      <div className="my-3 border-t border-dashed border-ink/50" />

      <dl>
        <Row label="Input tokens" value={fmtInt(r.inputTokens)} />
        <Row label="Trimmed" value={`${r.trimmedPct}% trimmed`} tone="red" />
        <Row label="10-K filings, whole" value={String(r.filingsLoaded)} />
        <Row label="SEC bytes loaded" value={fmtMB(r.dataBytes)} />
        <Row label="Retrieval / chunks" value="none" />
        <Row label="Output tokens" value={fmtInt(r.outputTokens)} />
        <Row label="Reasoning tokens" value={fmtInt(r.reasoningTokens)} />
        <Row label="Latency" value={fmtSeconds(r.latencyMs)} />
      </dl>

      <div className="my-3 border-t border-dashed border-ink/50" />

      <div className="flex items-baseline justify-between gap-3">
        <span className="font-semibold">SAVANT TOTAL</span>
        <span className="text-lg font-semibold tabular-nums">{fmtUsd4(r.savantCostUsd)}</span>
      </div>

      {r.comparisons.length > 0 && (
        <>
          <p className="mt-4 text-[0.68rem] tracking-[0.14em] text-ink/60">
            SAME TOKENS, DENSE-MODEL LONG-CONTEXT TAX
          </p>
          <ul className="mt-1 divide-y divide-dotted divide-ink/30">
            {r.comparisons.map((c) => {
              const mult = r.savantCostUsd > 0 ? c.estimatedCostUsd / r.savantCostUsd : 0;
              return (
                <li key={c.model} className="py-1.5">
                  <div className="flex min-w-0 items-baseline justify-between gap-3">
                    <span className="min-w-0 break-words">{c.model}</span>
                    <span className="shrink-0 tabular-nums">{fmtUsd4(c.estimatedCostUsd)}</span>
                  </div>
                  <div className="flex min-w-0 items-baseline justify-between gap-3 text-[0.68rem] text-ink/60">
                    <span className="min-w-0 break-words">
                      {c.taxNote}
                      {!c.fitsWindow && " · exceeds window"}
                    </span>
                    {mult >= 1.05 && (
                      <span className="shrink-0 text-amberfoot">{mult.toFixed(1)}× Savant</span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}

      <div className="my-3 border-t border-dashed border-ink/50" />

      <p className="text-center text-[0.68rem] text-ink/60 break-all">RESP {payload.responseId}</p>
      {live && <p className="text-center text-[0.68rem] text-ink/60 break-all">TAG {payload.runTag}</p>}

      <button
        type="button"
        onClick={onDownload}
        disabled={busy}
        className="mt-4 w-full border border-ink bg-ink px-3 py-2.5 font-mono text-[0.75rem] font-semibold uppercase tracking-wider text-paper transition-colors duration-150 hover:bg-paper hover:text-ink disabled:opacity-60"
      >
        {busy ? "Engraving PNG…" : "Download X Proof Card (PNG)"}
      </button>
      {exportError && <p className="mt-2 text-center text-redline">{exportError}</p>}
    </section>
  );
}
