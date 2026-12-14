"use client";

import { useState } from "react";
import type { FollowupResponse } from "@/lib/types";
import { fmtInt, fmtSeconds } from "./format";

const SUGGESTIONS = [
  "Which deleted risk still carries the largest dollar exposure in the footnotes?",
  "Quote the footnote that contradicts the removal of the first deleted risk.",
];

// Savant sometimes answers in markdown. Show **bold** as bold and drop other markers.
function renderAnswer(text: string) {
  const clean = text.replace(/^#{1,6}\s+/gm, "").replace(/(^|\s)[*_]([^*_\n]+)[*_](?=\s|[.,;:!?)]|$)/g, "$1$2");
  return clean.split(/\*\*([^*]+)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part.replace(/\*\*/g, "")));
}

export default function FollowupBox({ responseId, ticker }: { responseId: string; ticker: string }) {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [answer, setAnswer] = useState<FollowupResponse | null>(null);

  const ask = async (q: string) => {
    const trimmed = q.trim();
    if (!trimmed || loading) return;
    setLoading(true);
    setError(null);
    setAnswer(null);
    try {
      const res = await fetch("/api/followup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ responseId, ticker, question: trimmed }),
      });
      const data: unknown = await res.json().catch(() => null);
      const errMsg =
        data && typeof data === "object" && typeof (data as { error?: unknown }).error === "string"
          ? (data as { error: string }).error
          : null;
      if (!res.ok || errMsg || !data) throw new Error(errMsg ?? `The follow-up failed (HTTP ${res.status}).`);
      setAnswer(data as FollowupResponse);
    } catch (e) {
      setError(
        e instanceof TypeError
          ? "Couldn’t reach the follow-up service. Check your connection and try again."
          : e instanceof Error
            ? e.message
            : "The follow-up failed.",
      );
    } finally {
      setLoading(false);
    }
  };

  const cached = answer?.usage.cached_tokens ?? 0;
  const inTok = answer?.usage.input_tokens ?? 0;
  const cachedPct = inTok > 0 ? Math.round((cached / inTok) * 100) : 0;

  return (
    <section className="panel ask" aria-label="Ask a follow-up">
      <h3>Ask the same filings again</h3>
      <p>Savant keeps all five filings cached, so a follow-up doesn’t resend them.</p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void ask(question);
        }}
      >
        <label htmlFor="followup-q">Your question</label>
        <textarea
          id="followup-q"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Which footnote still carries the 737 MAX exposure?"
        />
        <div className="suggest">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              disabled={loading}
              onClick={() => {
                setQuestion(s);
                void ask(s);
              }}
            >
              {s}
            </button>
          ))}
        </div>
        <button type="submit" className="btn-solid" disabled={loading || !question.trim()}>
          {loading ? "Savant is re-reading…" : "Ask Savant"}
        </button>
      </form>
      {error && (
        <p role="alert" className="err">
          {error}
        </p>
      )}
      {answer && (
        <div aria-live="polite">
          <p className="answer">{renderAnswer(answer.answer)}</p>
          <p className="answer-meta">
            {fmtInt(cached)} of {fmtInt(inTok)} input tokens served from cache ({cachedPct}%), answered in{" "}
            {fmtSeconds(answer.latencyMs)}.
          </p>
        </div>
      )}
    </section>
  );
}
