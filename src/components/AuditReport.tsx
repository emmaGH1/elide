"use client";

import type { AuditPayload, DeletedRisk, FilingMeta, RelocatedClause } from "@/lib/types";
import FollowupBox from "./FollowupBox";
import NoRationingReceipt from "./NoRationingReceipt";
import { FOOTNOTE_STATUS_LABEL, countFootnoteGhosts, findFiling, fmtInt, shortCompany } from "./format";

function fmtDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

function FilingLink({ filing, label }: { filing: FilingMeta; label: string }) {
  return (
    <a href={filing.secUrl} target="_blank" rel="noopener noreferrer">
      {label} {filing.fiscalYear} 10-K, {filing.accessionNumber}
    </a>
  );
}

function DeletedRiskCard({ risk, filings }: { risk: DeletedRisk; filings: FilingMeta[] }) {
  const before = findFiling(filings, risk.last_seen_filing_date);
  const after = findFiling(filings, risk.absent_in_filing_date);
  const live = risk.footnote_status === "still_in_footnotes";
  return (
    <article data-elide="deleted-risk-card" className="risk">
      <p className="risk-when">
        Last printed <strong>{before ? `${before.fiscalYear}, ` : ""}{fmtDate(risk.last_seen_filing_date)}</strong>. Gone by{" "}
        <strong>{after ? `${after.fiscalYear}, ` : ""}{fmtDate(risk.absent_in_filing_date)}</strong>.{" "}
        {risk.severity === "high" ? "High severity." : "Medium severity."}
      </p>
      <h3>{risk.topic}</h3>

      <figure className="removed">
        <figcaption>Removed from Item 1A</figcaption>
        <blockquote>“{risk.verbatim_quote_before}”</blockquote>
      </figure>

      <div className="foot">
        <p className="foot-status">
          <strong className={live ? "live" : undefined}>{FOOTNOTE_STATUS_LABEL[risk.footnote_status]}</strong>
          {risk.footnote_reference && <span>{risk.footnote_reference}</span>}
        </p>
        <p>{risk.footnote_cross_check}</p>
      </div>

      <p className="why">
        <strong>Why it matters. </strong>
        {risk.why_it_matters}
      </p>

      {(before || after) && (
        <div className="sources">
          {before && <FilingLink filing={before} label="Seen in" />}
          {after && after !== before && <FilingLink filing={after} label="Missing from" />}
        </div>
      )}
    </article>
  );
}

function Relocated({ items, note }: { items: RelocatedClause[]; note: string }) {
  return (
    <section data-elide="relocated-section" className="panel" aria-label="Moved, not deleted">
      <h3>Moved, not deleted</h3>
      <p>Reworded or relocated, so Elide does not count these as deletions.</p>
      {items.length === 0 ? (
        <p>No relocated clauses in these filings.</p>
      ) : (
        <ul className="moved">
          {items.map((it, i) => (
            <li key={`${it.topic}-${i}`}>
              <strong>{it.topic}</strong>
              <p>
                From {it.previous_location} to {it.current_location}. {it.explanation}
              </p>
            </li>
          ))}
        </ul>
      )}
      {note && <p className="method">{note}</p>}
    </section>
  );
}

export default function AuditReport({ payload }: { payload: AuditPayload }) {
  const risks = payload.audit.deleted_risks;
  const ghosts = countFootnoteGhosts(payload);
  const company = shortCompany(payload.companyName, payload.ticker);
  const audited = new Date(payload.auditedAt);
  const saved = payload.mode === "saved";
  const runDate = audited.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <div>
      <div className="report-head">
        <h2>
          {company} quietly dropped {risks.length} risk warning{risks.length === 1 ? "" : "s"}.{" "}
          <span className="filing">
            {ghosts === 0
              ? "None still sit in the footnotes."
              : `${ghosts} still sit${ghosts === 1 ? "s" : ""} in the footnotes.`}
          </span>
        </h2>
        <div>
          {saved && (
            <p className="saved-note" data-elide="saved-run-banner">
              Saved from a live Savant run on {runDate}, run ID <code>{payload.responseId}</code>. Live runs are paused
              right now because our API key is out of credit, so this is the real result from that run, not a new one.
            </p>
          )}
          <p>
            {saved ? "Saved run" : "Live run"}, {runDate}.{" "}
            <strong>{fmtInt(payload.usage.input_tokens)} tokens</strong> from {payload.filingsLoaded} complete 10-K
            filings, read in one SubQ Savant call with nothing trimmed.
          </p>
          <div className="sources">
            {payload.filings.map((f) => (
              <a key={f.accessionNumber} href={f.secUrl} target="_blank" rel="noopener noreferrer">
                {f.fiscalYear} 10-K
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="report-grid">
        <div className="risks">
          {risks.length === 0 ? (
            <p className="empty">No risk warnings were quietly removed across these five filings.</p>
          ) : (
            risks.map((r, i) => <DeletedRiskCard key={`${r.topic}-${i}`} risk={r} filings={payload.filings} />)
          )}
        </div>
        <aside className="aside">
          <NoRationingReceipt payload={payload} live />
          <Relocated items={payload.audit.relocated_not_deleted} note={payload.audit.methodology_honesty_note} />
          {!saved && <FollowupBox responseId={payload.responseId} ticker={payload.ticker} />}
        </aside>
      </div>
    </div>
  );
}
