"use client";

import { useState } from "react";
import type { FollowupResponse } from "@/lib/types";
import { fmtInt, fmtSeconds } from "./format";

interface FollowupBoxProps {
  responseId: string;
  ticker: string;
}

const SUGGESTIONS = [
  "Which deleted risk still carries the largest dollar exposure in the footnotes?",
  "Quote the footnote that contradicts the removal of the first deleted risk.",
];

export default function FollowupBox({ responseId, ticker }: FollowupBoxProps) {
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
      if (!res.ok || errMsg || !data) {
        throw new Error(errMsg ?? `Follow-up failed (HTTP ${res.status}).`);
      }
      setAnswer(data as FollowupResponse);
    } catch (e) {
      setError(
        e instanceof TypeError
          ? "Couldn't reach the follow-up service. Check your connection and try again."
          : e instanceof Error
            ? e.message
            : "Follow-up failed.",
      );
    } finally {
      setLoading(false);
    }
  };

  const cached = answer?.usage.cached_tokens ?? 0;
  const inTok = answer?.usage.input_tokens ?? 0;
  const cachedPct = inTok > 0 ? Math.round((cached / inTok) * 100) : 0;

  return (
    <div className="border-t border-ink pt-4">
      <p className="kicker text-ink/60">Cached follow-up</p>
      <h3 className="mt-1 font-serif text-xl font-semibold leading-tight">
        Ask the same five filings again, without re-sending them.
      </h3>
      <form
        className="mt-3 flex flex-col gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          void ask(question);
        }}
      >
        <label htmlFor="followup-q" className="sr-only">
          Follow-up question
        </label>
        <textarea
          id="followup-q"
          rows={3}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="e.g. Which footnote still carries the 737 MAX exposure?"
          className="w-full min-w-0 resize-y border border-rule bg-paper px-3 py-2 font-sans text-sm text-ink placeholder:text-ink/40 focus:border-ink focus:outline-none"
        />
        <div className="flex flex-wrap gap-1.5">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setQuestion(s);
                void ask(s);
              }}
              disabled={loading}
              className="min-w-0 border border-rule px-2 py-1 text-left text-xs text-ink/75 transition-colors hover:border-ink hover:text-ink disabled:opacity-50"
            >
              {s}
            </button>
          ))}
        </div>
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="self-start border border-ink px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-colors duration-150 hover:bg-ink hover:text-paper disabled:opacity-50"
        >
          {loading ? "Savant is re-reading…" : "Ask Savant"}
        </button>
      </form>

      {error && (
        <p role="alert" className="mt-3 border-l-2 border-redline pl-3 text-sm text-redline">
          {error}
        </p>
      )}

      {answer && (
        <div className="mt-4">
          <p className="whitespace-pre-wrap break-words font-serif text-[1.02rem] leading-relaxed">
            {answer.answer}
          </p>
          <p className="mt-3 border-t border-dotted border-ink/30 pt-2 font-mono text-[0.7rem] text-ink/60 break-words">
            cached_tokens {fmtInt(cached)} / {fmtInt(inTok)} input ({cachedPct}%) · out{" "}
            {fmtInt(answer.usage.output_tokens)} · {fmtSeconds(answer.latencyMs)}
          </p>
        </div>
      )}
    </div>
  );
}
