"use client";

import { useState } from "react";
import type { AuditPayload } from "@/lib/types";
import { fmtInt, fmtMB, fmtSeconds, fmtUsd4 } from "./format";
import { downloadProofCard } from "./proofCardCanvas";

export default function NoRationingReceipt({ payload, live }: { payload: AuditPayload; live: boolean }) {
  const r = payload.receipt;
  const [busy, setBusy] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const onDownload = async () => {
    setBusy(true);
    setExportError(null);
    try {
      await downloadProofCard(payload);
    } catch (e) {
      setExportError(e instanceof Error ? e.message : "The image could not be created.");
    } finally {
      setBusy(false);
    }
  };

  const rows: Array<[string, string, boolean?]> = [
    ["Input tokens", fmtInt(r.inputTokens)],
    ["Trimmed", `${r.trimmedPct}% trimmed`, true],
    ["Complete 10-K filings", String(r.filingsLoaded)],
    ["SEC data loaded", fmtMB(r.dataBytes)],
    ["Retrieval or chunking", "None"],
    ["Output tokens", fmtInt(r.outputTokens)],
    ["Time", fmtSeconds(r.latencyMs)],
  ];

  return (
    <section data-elide={live ? "no-rationing-receipt" : "preview-receipt"} className="panel" aria-label="No-rationing receipt">
      <h3>No-rationing receipt</h3>
      <p>Savant read every filing whole, in one call.</p>
      <dl className="ledger-rows">
        {rows.map(([k, v, key]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd className={key ? "key" : undefined}>{v}</dd>
          </div>
        ))}
      </dl>
      <div className="total">
        <span>Cost on Savant</span>
        <strong>{fmtUsd4(r.savantCostUsd)}</strong>
      </div>
      {r.comparisons.length > 0 && (
        <ul className="compare" aria-label="Same tokens on dense models">
          {r.comparisons.map((c) => {
            const mult = r.savantCostUsd > 0 ? c.estimatedCostUsd / r.savantCostUsd : 0;
            return (
              <li key={c.model}>
                <span>{c.model.replace(/\s*\(.*\)$/, "")}</span>
                <b>
                  {fmtUsd4(c.estimatedCostUsd)}
                  {mult >= 1.05 ? `, ${mult.toFixed(0)}× more` : ""}
                </b>
              </li>
            );
          })}
        </ul>
      )}
      <p className="resp">
        Response {payload.responseId}
        {live && payload.runTag ? `, tag ${payload.runTag}` : ""}
      </p>
      <button type="button" className="btn-solid" onClick={onDownload} disabled={busy}>
        {busy ? "Creating image…" : "Download proof card"}
      </button>
      {exportError && <p className="err">{exportError}</p>}
    </section>
  );
}
