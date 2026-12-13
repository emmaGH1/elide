"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { AuditPayload } from "@/lib/types";
import ArchivalFooter from "./ArchivalFooter";
import AuditReport from "./AuditReport";
import Masthead from "./Masthead";
import TickerRibbon from "./TickerRibbon";
import { fmtInt } from "./format";

const YEARS = 5;
const EXPECTED_MS = 55_000;
const SNAPSHOT_BADGE = "VERIFIED DEC 13 LIVE RUN · BOEING (BA) · 422,877 TOKENS · 0% TRIMMED";

type Phase = "idle" | "running" | "done" | "error";

interface LogLine {
  t: number;
  message: string;
}

interface StreamEvent {
  type?: string;
  message?: string;
  payload?: AuditPayload;
  error?: string;
}

function humanizeError(e: unknown): string {
  if (e instanceof DOMException && e.name === "AbortError") {
    return "The audit request was cancelled before Savant returned a result.";
  }
  if (e instanceof TypeError) {
    return "Couldn't reach the audit server: the network request was blocked or dropped. No partial or cached result is shown.";
  }
  if (e instanceof Error && e.message) return e.message;
  return "The audit failed. No partial or cached result is shown.";
}

function isPayload(x: unknown): x is AuditPayload {
  return !!x && typeof x === "object" && "audit" in x && "receipt" in x && "responseId" in x;
}

export default function ElideApp({ snapshot }: { snapshot: AuditPayload }) {
  const [ticker, setTicker] = useState("BA");
  const [focus, setFocus] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [result, setResult] = useState<AuditPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [log, setLog] = useState<LogLine[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const reportRef = useRef<HTMLDivElement | null>(null);

  // live elapsed clock while a run is in flight
  useEffect(() => {
    if (phase !== "running") return;
    const id = window.setInterval(() => setElapsed(Date.now() - startRef.current), 250);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const pushLog = useCallback((message: string) => {
    setLog((l) => [...l, { t: Date.now() - startRef.current, message }]);
  }, []);

  const fail = useCallback((message: string) => {
    setResult(null);
    setError(message);
    setPhase("error");
  }, []);

  const runAudit = useCallback(async () => {
    const t = ticker.trim().toUpperCase();
    if (!t) {
      fail("Enter a US stock ticker, e.g. BA, NVDA or TSLA.");
      return;
    }
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    startRef.current = Date.now();
    setElapsed(0);
    setResult(null);
    setError(null);
    setLog([]);
    setPhase("running");
    pushLog(`Requesting every 10-K for ${t} from SEC EDGAR (${YEARS} fiscal years, untrimmed)…`);

    const runTag = focus.trim() || `live-${Date.now()}`;

    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "text/event-stream" },
        body: JSON.stringify({ ticker: t, years: YEARS, focus: focus.trim(), runTag }),
        signal: controller.signal,
      });

      const ct = (res.headers.get("content-type") || "").toLowerCase();

      if (!res.ok) {
        const body: unknown = await res.json().catch(() => null);
        const msg =
          body && typeof body === "object" && typeof (body as { error?: unknown }).error === "string"
            ? (body as { error: string }).error
            : `The audit server returned HTTP ${res.status}.`;
        fail(msg);
        return;
      }

      // Direct JSON fallback
      if (ct.includes("application/json")) {
        const body: unknown = await res.json();
        const candidate =
          body && typeof body === "object" && "payload" in body
            ? (body as { payload: unknown }).payload
            : body;
        if (body && typeof body === "object" && typeof (body as { error?: unknown }).error === "string") {
          fail((body as { error: string }).error);
          return;
        }
        if (!isPayload(candidate)) {
          fail("The audit server returned an unreadable response.");
          return;
        }
        setResult(candidate);
        setPhase("done");
        return;
      }

      if (!res.body) {
        fail("The audit stream could not be opened in this browser.");
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let terminal = false;

      const handleBlock = (block: string): void => {
        const dataLines: string[] = [];
        for (const raw of block.split("\n")) {
          const line = raw.replace(/\r$/, "");
          if (!line || line.startsWith(":")) continue; // ": ping" heartbeats
          if (line.startsWith("data:")) dataLines.push(line.slice(5).trimStart());
        }
        if (dataLines.length === 0) return;
        const data = dataLines.join("\n");
        if (data === "[DONE]") return;
        let evt: StreamEvent;
        try {
          evt = JSON.parse(data) as StreamEvent;
        } catch {
          return;
        }
        if (evt.type === "progress" && evt.message) {
          pushLog(evt.message);
        } else if (evt.type === "result" && isPayload(evt.payload)) {
          terminal = true;
          setResult(evt.payload);
          setError(null);
          setPhase("done");
        } else if (evt.type === "error") {
          terminal = true;
          fail(evt.error || "Savant could not complete the audit.");
        }
      };

      while (!terminal) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let idx = -1;
        while (!terminal && (idx = buffer.indexOf("\n\n")) !== -1) {
          const block = buffer.slice(0, idx);
          buffer = buffer.slice(idx + 2);
          handleBlock(block);
        }
      }
      if (!terminal) {
        buffer += decoder.decode();
        if (buffer.trim()) handleBlock(buffer);
      }
      if (!terminal) {
        fail("The audit stream ended before Savant returned a result. Nothing was rendered.");
      }
      reader.cancel().catch(() => undefined);
    } catch (e) {
      if (controller.signal.aborted && abortRef.current !== controller) return; // superseded run
      fail(humanizeError(e));
    }
  }, [ticker, focus, fail, pushLog]);

  // bring the live report into view once it lands
  useEffect(() => {
    if (phase === "done" && reportRef.current) {
      reportRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [phase]);

  const running = phase === "running";
  const progress = phase === "done" ? 1 : Math.min(0.94, elapsed / EXPECTED_MS);
  const lastLog = log[log.length - 1];

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-paper">
      <Masthead />
      <TickerRibbon current={ticker} disabled={running} onPick={(t) => setTicker(t)} />

      <main
        data-elide="app-ready"
        className="mx-auto w-full min-w-0 max-w-7xl flex-1 px-4 sm:px-6"
      >
        {/* Lead: question + audit form */}
        <section className="grid min-w-0 grid-cols-1 gap-5 border-b border-ink py-5 lg:grid-cols-12 lg:gap-10 lg:py-10">
          <div className="min-w-0 lg:col-span-7">
            <p className="kicker text-redline">Silent 10-K deletions</p>
            <h2 className="mt-2 break-words font-serif text-[1.75rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl">
              Which risk warnings did they stop printing, and are they still in the footnotes?
            </h2>
            <p className="mt-3 hidden max-w-2xl font-serif text-lg leading-snug text-ink/75 sm:block">
              Elide sends five complete annual reports to SubQ Savant in a single request. Every page,
              every footnote, 0% trimmed. It finds Item 1A warnings that disappeared and checks
              whether the exposure still sits in the financial notes.
            </p>
          </div>

          <form
            className="min-w-0 border border-ink p-4 lg:col-span-5 lg:self-end lg:p-5"
            onSubmit={(e) => {
              e.preventDefault();
              void runAudit();
            }}
          >
            <div className="flex min-w-0 gap-3">
              <label className="flex w-28 shrink-0 flex-col">
                <span className="kicker text-ink/60">Ticker</span>
                <input
                  data-elide="ticker-input"
                  value={ticker}
                  onChange={(e) => setTicker(e.target.value.toUpperCase().replace(/[^A-Z0-9.-]/g, "").slice(0, 10))}
                  autoCapitalize="characters"
                  autoComplete="off"
                  spellCheck={false}
                  inputMode="text"
                  aria-label="Stock ticker"
                  className="mt-1 w-full min-w-0 border-b-2 border-ink bg-transparent py-1 font-mono text-2xl font-semibold uppercase tracking-wider text-ink focus:outline-none"
                />
              </label>
              <label className="flex min-w-0 flex-1 flex-col">
                <span className="kicker text-ink/60">Focus</span>
                <input
                  data-elide="focus-input"
                  value={focus}
                  onChange={(e) => setFocus(e.target.value)}
                  placeholder="Optional focus (e.g. FAA, debt, litigation)"
                  autoComplete="off"
                  aria-label="Optional focus"
                  className="mt-1 w-full min-w-0 border-b border-rule bg-transparent py-2 text-sm text-ink placeholder:text-ink/40 focus:border-ink focus:outline-none"
                />
              </label>
            </div>
            <button
              data-elide="run-audit"
              type="submit"
              disabled={running}
              className="mt-4 w-full bg-ink px-4 py-3 font-mono text-sm font-semibold uppercase tracking-[0.14em] text-paper transition-colors duration-150 hover:bg-redline disabled:cursor-wait disabled:opacity-70"
            >
              {running ? `Auditing… ${(elapsed / 1000).toFixed(0)}s` : "Run Live Audit"}
            </button>
            <p className="mt-2 font-mono text-[0.66rem] uppercase tracking-wide text-ink/50">
              {YEARS} untrimmed 10-Ks · 1 Savant call · ~40–60 s
            </p>
          </form>
        </section>

        {/* Live progress wire */}
        {running && (
          <section aria-live="polite" className="border-b border-rule py-5">
            <div className="flex items-baseline justify-between gap-3">
              <p className="kicker text-ink/60">On the wire · {ticker}</p>
              <p className="font-mono text-sm tabular-nums">{(elapsed / 1000).toFixed(1)} s</p>
            </div>
            <div className="relative mt-2 h-[3px] w-full overflow-hidden bg-rule">
              <div
                className="absolute inset-y-0 left-0 bg-ink transition-[width] duration-300 ease-out"
                style={{ width: `${progress * 100}%` }}
              />
              <div className="progress-scan absolute inset-y-0 left-0 w-1/4 bg-redline/60" />
            </div>
            {lastLog && (
              <p className="mt-3 break-words font-serif text-lg leading-snug">{lastLog.message}</p>
            )}
            <ol className="mt-3 space-y-1 font-mono text-[0.7rem] text-ink/60">
              {log.map((l, i) => (
                <li key={i} className="flex min-w-0 gap-2">
                  <span className="shrink-0 tabular-nums">[{(l.t / 1000).toFixed(1).padStart(4, "0")}s]</span>
                  <span className="min-w-0 break-words">{l.message}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Fail-closed error: no result may coexist with it */}
        {phase === "error" && error && (
          <section
            data-elide="audit-error"
            role="alert"
            className="my-6 border-l-4 border-redline bg-[#FBEFEF] px-4 py-4"
          >
            <p className="kicker text-redline">Audit stopped · nothing rendered</p>
            <p className="mt-1 break-words font-serif text-lg leading-snug">{error}</p>
            <button
              type="button"
              onClick={() => void runAudit()}
              className="mt-3 border border-ink px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider hover:bg-ink hover:text-paper"
            >
              Try again
            </button>
          </section>
        )}

        {/* Verified snapshot: first paint only, before any run */}
        {phase === "idle" && (
          <section data-elide="verified-preview" className="py-6 lg:py-10">
            <AuditReport payload={snapshot} isLiveSnapshot badge={SNAPSHOT_BADGE} />
          </section>
        )}

        {/* Live result: only after an SSE "result" event */}
        {phase === "done" && result && !error && (
          <section data-elide="audit-result" ref={reportRef} className="scroll-mt-4 py-6 lg:py-10">
            <AuditReport
              payload={result}
              badge={`LIVE RUN · ${result.companyName.toUpperCase()} (${result.ticker}) · ${fmtInt(
                result.usage.input_tokens,
              )} TOKENS · ${result.trimmedPct}% TRIMMED`}
            />
          </section>
        )}
      </main>

      <ArchivalFooter />
    </div>
  );
}
