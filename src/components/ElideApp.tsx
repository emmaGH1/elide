"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { AuditPayload } from "@/lib/types";
import AuditReport from "./AuditReport";
import SiteFooter from "./SiteFooter";
import Story from "./Story";
import Mark from "./Mark";
import WordField from "./WordField";

const YEARS = 5;
const EXPECTED_MS = 55_000;
const PRESETS = ["BA", "NVDA", "TSLA", "SMCI", "META"];
const HERO_FIELD = { seed: 11, dome: 48, vx: 0.62, rx: 0.15 };
const heroFieldHeight = (w: number) => (w < 900 ? 220 : Math.round(Math.max(820, window.innerHeight) * 0.36));

type Phase = "idle" | "running" | "done" | "error";

interface LogLine {
  t: number;
  message: string;
}

interface StreamEvent {
  type?: string;
  code?: string;
  message?: string;
  payload?: AuditPayload;
  error?: string;
}

const UNAVAILABLE_MSG = "Live Savant runs are paused right now: the API key is out of credit.";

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

export default function ElideApp() {
  const [ticker, setTicker] = useState("BA");
  const [focus, setFocus] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [result, setResult] = useState<AuditPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [log, setLog] = useState<LogLine[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const reportRef = useRef<HTMLElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const endRef = useRef<HTMLElement | null>(null);
  const tagRef = useRef<HTMLDivElement | null>(null);
  const tickerRef = useRef<HTMLInputElement | null>(null);
  const [navTone, setNavTone] = useState<"clear" | "light" | "blue">("clear");
  const [menuOpen, setMenuOpen] = useState(false);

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

  // Live Savant is out of credit: the five example tickers replay their saved live run, clearly labelled.
  const showSaved = useCallback(
    async (t: string, reason: string) => {
      if (!PRESETS.includes(t)) {
        fail(`${reason} Try one of the examples (${PRESETS.join(", ")}) to see a saved live run.`);
        return;
      }
      try {
        const r = await fetch(`/saved-runs/${t}.json`, { cache: "force-cache" });
        const p: unknown = r.ok ? await r.json() : null;
        if (!isPayload(p)) throw new Error("bad saved run");
        setResult({ ...p, mode: "saved" });
        setError(null);
        setPhase("done");
      } catch {
        fail(reason);
      }
    },
    [fail],
  );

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
        if (body && typeof body === "object" && (body as { code?: unknown }).code === "savant_unavailable") {
          await showSaved(t, UNAVAILABLE_MSG);
          return;
        }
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
        } else if (evt.type === "error" && evt.code === "savant_unavailable") {
          terminal = true;
          void showSaved(t, evt.error || evt.message || UNAVAILABLE_MSG);
        } else if (evt.type === "error") {
          terminal = true;
          fail(evt.error || evt.message || "Savant could not complete the audit.");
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
      // Let the stream end on its own (the server closes right after the result) instead of cancelling it.
      if (terminal) {
        for (;;) {
          const { done } = await reader.read().catch(() => ({ done: true }));
          if (done) break;
        }
      }
    } catch (e) {
      if (controller.signal.aborted && abortRef.current !== controller) return; // superseded run
      fail(humanizeError(e));
    }
  }, [ticker, focus, fail, pushLog, showSaved]);


  // bring the results into view when a run starts and when it lands
  useEffect(() => {
    if (phase !== "idle" && reportRef.current) {
      reportRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [phase]);

  // nav: clear over the hero, white over the page, cobalt over the closing section
  useEffect(() => {
    const onScroll = () => {
      const heroH = heroRef.current?.offsetHeight ?? 0;
      const endTop = endRef.current?.getBoundingClientRect().top ?? Infinity;
      const navH = window.innerWidth < 900 ? 64 : 72;
      setNavTone(endTop <= navH ? "blue" : window.scrollY > heroH - navH ? "light" : "clear");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const startOver = useCallback(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.setTimeout(() => tickerRef.current?.focus({ preventScroll: true }), 400);
  }, []);

  const running = phase === "running";
  const progress = phase === "done" ? 1 : Math.min(0.94, elapsed / EXPECTED_MS);
  const lastLog = log[log.length - 1];
  const secs = Math.floor(elapsed / 1000);

  return (
    <div data-elide="app-ready">
      <nav className={`nav ${menuOpen ? "light open" : navTone === "clear" ? "on-blue" : navTone === "blue" ? "blue on-blue" : "light"}`} aria-label="Main">
        <div className="wrap">
          <a className="mark" href="#top" onClick={() => setMenuOpen(false)}>
            <Mark />
            Elide
          </a>
          <div className="nav-links" id="nav-links">
            <a href="#cut" onClick={() => setMenuOpen(false)}>What gets cut</a>
            <a href="#still" onClick={() => setMenuOpen(false)}>What stays</a>
            <a href="#how" onClick={() => setMenuOpen(false)}>How it reads</a>
            <button type="button" className="nav-cta in-menu" onClick={startOver}>
              Audit a company
            </button>
          </div>
          <button type="button" className="nav-cta desk" onClick={startOver}>
            Audit a company
          </button>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </nav>

      <header className="hero on-blue" id="top" ref={heroRef}>
        <div className="wrap hero-copy">
          <h1>
            Find the risks a company’s 10-K <span className="filing">stopped mentioning.</span>
          </h1>
          <div className="hero-side">
            <p>
              Elide reads a company’s last <strong>five annual reports, every page,</strong> in one SubQ Savant call.
              Then it checks whether the money behind each deleted warning is still in the footnotes.
            </p>
            <form
              className="run-form"
              onSubmit={(e) => {
                e.preventDefault();
                void runAudit();
              }}
            >
              <label htmlFor="ticker">US stock ticker</label>
              <div className="run-row">
                <input
                  id="ticker"
                  ref={tickerRef}
                  data-elide="ticker-input"
                  value={ticker}
                  onChange={(e) => setTicker(e.target.value.toUpperCase().replace(/[^A-Z0-9.-]/g, "").slice(0, 10))}
                  autoCapitalize="characters"
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="NVDA"
                />
                <button data-elide="run-audit" type="submit" className="run-btn" disabled={running}>
                  {running ? `Reading… ${secs}s` : "Run the audit"}
                </button>
              </div>
              <div className="focus-row">
                <label htmlFor="focus">Topic</label>
                <input
                  id="focus"
                  data-elide="focus-input"
                  value={focus}
                  onChange={(e) => setFocus(e.target.value)}
                  placeholder="Optional, e.g. FAA, debt, litigation"
                  autoComplete="off"
                />
              </div>
              <div className="try">
                Or try
                {PRESETS.map((p) => (
                  <button key={p} type="button" aria-pressed={ticker === p} disabled={running} onClick={() => setTicker(p)}>
                    {p}
                  </button>
                ))}
              </div>
            </form>
          </div>
        </div>
        <WordField
          className="field"
          options={HERO_FIELD}
          height={heroFieldHeight}
          onPaint={(c, _w, h) => {
            const tag = tagRef.current;
            const hero = heroRef.current;
            if (!tag || !hero) return;
            tag.style.left = `${c.vx + c.rx * 0.55}px`;
            tag.style.top = `${hero.clientHeight - h + c.vy - c.ry * 1.9}px`;
            tag.classList.add("in");
          }}
        />
        <div className="field-tag" ref={tagRef} aria-hidden="true">
          Boeing, FY2025. One sentence is missing here:
          <span className="filing">“…concentrated among certain customers…”</span>
        </div>
      </header>

      {phase !== "idle" && (
        <section className="results" ref={reportRef} aria-label="Audit">
          <div className="wrap">
            {running && (
              <div aria-live="polite">
                <div className="progress-head">
                  <h2>
                    Reading every page of {ticker}’s last five <span className="filing">annual reports.</span>
                  </h2>
                  <p className="clock">
                    {(elapsed / 1000).toFixed(1)}
                    <small>s</small>
                  </p>
                </div>
                <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
                  <i style={{ width: `${progress * 100}%` }} />
                </div>
                {lastLog && <p className="now">{lastLog.message}</p>}
                <ol className="log">
                  {log.map((l, i) => (
                    <li key={i}>
                      <time>{(l.t / 1000).toFixed(1)}s</time>
                      <span>{l.message}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {phase === "error" && error && (
              <div data-elide="audit-error" role="alert" className="alert">
                <h2>The audit stopped. Nothing was shown.</h2>
                <p>{error}</p>
                <p>Elide never fills a gap with a made-up or partial answer.</p>
                <button type="button" className="btn-ghost" onClick={() => void runAudit()}>
                  Try again
                </button>
              </div>
            )}

            {phase === "done" && result && !error && (
              <div data-elide="audit-result">
                <AuditReport payload={result} />
              </div>
            )}
          </div>
        </section>
      )}

      <Story />
      <div ref={(el) => { endRef.current = el?.firstElementChild as HTMLElement | null; }}>
        <SiteFooter onStart={startOver} />
      </div>
    </div>
  );
}
