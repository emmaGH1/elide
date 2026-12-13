"use client";

import type { AuditPayload, DeletedRisk, FilingMeta, RelocatedClause } from "@/lib/types";
import FollowupBox from "./FollowupBox";
import NoRationingReceipt from "./NoRationingReceipt";
import {
  FOOTNOTE_STATUS_LABEL,
  countFootnoteGhosts,
  findFiling,
  fmtInt,
  shortCompany,
} from "./format";

interface AuditReportProps {
  payload: AuditPayload;
  /**
   * true  = the verified Dec 13 snapshot shown before any run (verified-preview).
   * false = a live /api/audit result (audit-result). Only live mode carries the
   * journey-check data-elide hooks and the cached follow-up form.
   */
  isLiveSnapshot?: boolean;
  /** Kicker badge shown above the headline. */
  badge: string;
}

function SourcePill({ filing, label }: { filing: FilingMeta; label?: string }) {
  return (
    <a
      href={filing.secUrl}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-w-0 max-w-full items-center gap-1.5 border border-rule px-2 py-0.5 font-mono text-[0.68rem] uppercase tracking-wide text-ink/80 transition-colors duration-150 hover:border-archival hover:text-archival"
    >
      {label && <span className="text-ink/50">{label}</span>}
      <span className="font-semibold">{filing.fiscalYear}</span>
      <span className="truncate">{filing.accessionNumber}</span>
      <span aria-hidden="true">↗</span>
    </a>
  );
}

const STATUS_TONE: Record<DeletedRisk["footnote_status"], string> = {
  still_in_footnotes: "bg-amberfoot text-paper border-amberfoot",
  resolved_or_recharacterized: "bg-paper text-ink border-ink",
  absent_everywhere: "bg-ink text-paper border-ink",
};

function DeletedRiskCard({
  risk,
  index,
  filings,
  live,
}: {
  risk: DeletedRisk;
  index: number;
  filings: FilingMeta[];
  live: boolean;
}) {
  const before = findFiling(filings, risk.last_seen_filing_date);
  const after = findFiling(filings, risk.absent_in_filing_date);
  return (
    <article
      data-elide={live ? "deleted-risk-card" : "preview-risk-card"}
      className="min-w-0 border-t border-ink py-6 first:border-t-0 first:pt-2 lg:py-8"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <span className="font-mono text-[0.7rem] text-ink/50">№ {String(index + 1).padStart(2, "0")}</span>
        <span
          className={`kicker border px-1.5 py-0.5 ${
            risk.severity === "high"
              ? "border-redline bg-redline text-paper"
              : "border-ink text-ink"
          }`}
        >
          {risk.severity} severity
        </span>
        <span className="font-mono text-[0.7rem] uppercase tracking-wide text-ink/70">
          Last seen {risk.last_seen_filing_date} → Absent {risk.absent_in_filing_date}
        </span>
      </div>

      <h3 className="mt-3 break-words font-serif text-[1.6rem] font-semibold leading-[1.12] sm:text-3xl">
        {risk.topic}
      </h3>

      <figure className="mt-4 border-l-2 border-redline pl-4">
        <figcaption className="kicker text-redline">Deleted from Item 1A</figcaption>
        <blockquote className="mt-1.5 break-words font-serif text-[1.08rem] italic leading-relaxed text-ink/75">
          <span className="redline">&ldquo;{risk.verbatim_quote_before}&rdquo;</span>
        </blockquote>
      </figure>

      <div className="mt-5 border border-amberfoot/60 bg-[#FBF3E6] p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="kicker text-amberfoot">Footnote cross-check</span>
          <span className={`kicker border px-1.5 py-0.5 ${STATUS_TONE[risk.footnote_status]}`}>
            {FOOTNOTE_STATUS_LABEL[risk.footnote_status]}
          </span>
        </div>
        {risk.footnote_reference && (
          <p className="mt-2 font-mono text-[0.72rem] uppercase tracking-wide text-ink/70 break-words">
            {risk.footnote_reference}
          </p>
        )}
        <p className="mt-2 break-words text-[0.95rem] leading-relaxed">{risk.footnote_cross_check}</p>
      </div>

      <p className="mt-4 break-words text-[0.95rem] leading-relaxed">
        <span className="font-semibold">Why it matters. </span>
        {risk.why_it_matters}
      </p>

      {(before || after) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {before && <SourcePill filing={before} label="Seen" />}
          {after && after !== before && <SourcePill filing={after} label="Gone" />}
        </div>
      )}
    </article>
  );
}

function RelocatedItem({ item }: { item: RelocatedClause }) {
  return (
    <li className="min-w-0 border-t border-rule py-4 first:border-t-0 first:pt-0">
      <p className="font-serif text-lg font-semibold leading-snug break-words">{item.topic}</p>
      <dl className="mt-2 space-y-2 text-sm leading-relaxed">
        <div className="min-w-0">
          <dt className="kicker text-ink/50">Before</dt>
          <dd className="break-words text-ink/80">{item.previous_location}</dd>
        </div>
        <div className="min-w-0">
          <dt className="kicker text-ink/50">Now</dt>
          <dd className="break-words text-ink/80">{item.current_location}</dd>
        </div>
      </dl>
      <p className="mt-2 break-words text-sm italic text-ink/70">{item.explanation}</p>
    </li>
  );
}

export default function AuditReport({ payload, isLiveSnapshot = false, badge }: AuditReportProps) {
  const live = !isLiveSnapshot;
  const risks = payload.audit.deleted_risks;
  const relocated = payload.audit.relocated_not_deleted;
  const ghosts = countFootnoteGhosts(payload);
  const company = shortCompany(payload.companyName, payload.ticker);

  return (
    <div className="min-w-0">
      {/* Front-page headline */}
      <div className="border-b border-ink pb-5">
        <p
          className={`kicker inline-block max-w-full break-words border px-2 py-1 leading-relaxed ${
            live ? "border-redline text-redline" : "border-ink bg-ink text-paper"
          }`}
        >
          {badge}
        </p>
        <h2 className="mt-4 break-words font-serif text-[2.1rem] font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
          {company} quietly deleted {risks.length} risk warning{risks.length === 1 ? "" : "s"}.{" "}
          <span className="italic text-amberfoot">
            {ghosts} still live{ghosts === 1 ? "s" : ""} in the footnotes.
          </span>
        </h2>
        <p className="mt-3 max-w-3xl font-serif text-lg leading-snug text-ink/75">
          {fmtInt(payload.usage.input_tokens)} tokens from {payload.filingsLoaded} complete 10-K
          filings read in one call. Front-section warnings that vanished are struck through; each is
          checked against the latest financial notes.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {payload.filings.map((f) => (
            <SourcePill key={f.accessionNumber} filing={f} />
          ))}
        </div>
      </div>

      <div className="grid min-w-0 grid-cols-1 lg:grid-cols-12">
        {/* Lead column: deleted risks */}
        <div className="min-w-0 lg:col-span-8 lg:border-r lg:border-rule lg:pr-8">
          <p className="kicker pt-5 text-ink/60">
            Deleted risks · {risks.length} found
          </p>
          {risks.length === 0 ? (
            <p className="py-6 font-serif text-lg italic text-ink/70">
              No front-section risk warnings were silently removed across these filings.
            </p>
          ) : (
            risks.map((r, i) => (
              <DeletedRiskCard
                key={`${r.topic}-${i}`}
                risk={r}
                index={i}
                filings={payload.filings}
                live={live}
              />
            ))
          )}
        </div>

        {/* Side column: receipt, relocated, follow-up */}
        <aside className="min-w-0 space-y-8 border-t border-ink pt-6 lg:col-span-4 lg:border-t-0 lg:pl-8 lg:pt-5">
          <NoRationingReceipt payload={payload} live={live} />

          <section
            data-elide={live ? "relocated-section" : "preview-relocated"}
            className="min-w-0 border-t border-ink pt-4"
          >
            <p className="kicker text-ink/60">Moved, not deleted</p>
            <h3 className="mt-1 font-serif text-xl font-semibold leading-tight">
              Re-worded or relocated, so we don&rsquo;t call these deletions.
            </h3>
            {relocated.length === 0 ? (
              <p className="mt-3 text-sm italic text-ink/70">No relocated clauses reported.</p>
            ) : (
              <ul className="mt-3">
                {relocated.map((item, i) => (
                  <RelocatedItem key={`${item.topic}-${i}`} item={item} />
                ))}
              </ul>
            )}
            <div className="mt-4 border-t border-rule pt-3">
              <p className="kicker text-ink/50">Methodology note</p>
              <p className="mt-1 break-words text-sm leading-relaxed text-ink/75">
                {payload.audit.methodology_honesty_note}
              </p>
            </div>
          </section>

          {live ? (
            <FollowupBox responseId={payload.responseId} ticker={payload.ticker} />
          ) : (
            <div className="border-t border-ink pt-4">
              <p className="kicker text-ink/60">Cached follow-up</p>
              <p className="mt-1 text-sm leading-relaxed text-ink/70">
                Run a live audit to ask Savant follow-up questions over the same cached filings.
              </p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
