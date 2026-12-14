import { NextResponse } from "next/server";
import { fetchUntrimmedTenKs } from "@/lib/sec";
import { hasSponsorKey, runLiveAudit } from "@/lib/savant";

export const runtime = "nodejs";
export const maxDuration = 300;

export async function POST(req: Request) {
  let body: {
    ticker?: string;
    years?: number;
    focus?: string;
    runTag?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const rawTicker = String(body.ticker || "").trim().toUpperCase();
  if (!/^[A-Z0-9.-]{1,10}$/.test(rawTicker)) {
    return NextResponse.json(
      { error: "Enter a valid US stock ticker symbol (e.g. BA, NVDA, TSLA)." },
      { status: 400 }
    );
  }

  if (!hasSponsorKey()) {
    return NextResponse.json(
      { error: "Live Savant API key is not configured on this server.", code: "savant_unavailable" },
      { status: 503 }
    );
  }

  const years = Number(body.years || 5);
  const focus = typeof body.focus === "string" ? body.focus.trim() : "";
  const runTag =
    (typeof body.runTag === "string" && body.runTag.trim()) ||
    (focus.startsWith("check-") ? focus : `live-${Date.now()}`);

  // Fetch SEC EDGAR untrimmed filings BEFORE opening stream so invalid tickers fail fast with clean 4xx
  let secData: Awaited<ReturnType<typeof fetchUntrimmedTenKs>>;
  try {
    secData = await fetchUntrimmedTenKs(rawTicker, years);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to load SEC EDGAR filings.";
    return NextResponse.json({ error: msg }, { status: 404 });
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (obj: unknown) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(obj)}\n\n`));
      };

      send({
        type: "progress",
        stage: "savant",
        message: `Loaded ${secData.filings.length} complete untrimmed 10-Ks for ${secData.ticker} (${(
          secData.dataBytes / 1_000_000
        ).toFixed(2)} MB · ${secData.trimmedPct}% trimmed). SubQ Savant 1.4 is reading every filing and footnote...`,
        filings: secData.filings,
        dataBytes: secData.dataBytes,
        trimmedPct: secData.trimmedPct,
      });

      const pingTimer = setInterval(() => {
        try {
          controller.enqueue(encoder.encode(`: ping ${Date.now()}\n\n`));
        } catch {
          // ignore closed stream
        }
      }, 4000);

      try {
        const payload = await runLiveAudit({
          ticker: secData.ticker,
          companyName: secData.companyName,
          filings: secData.filings,
          corpus: secData.corpus,
          dataBytes: secData.dataBytes,
          trimmedPct: secData.trimmedPct,
          focus,
          runTag,
          onProgress: (stage, message) => send({ type: "progress", stage, message }),
        });
        send({ type: "result", payload });
      } catch (err) {
        const message = err instanceof Error ? err.message : "Savant audit failed.";
        // The sponsor refused for credit, auth or rate reasons: say so plainly so the page can offer a saved run.
        if (/returned HTTP (401|402|403|429)\b/.test(message)) {
          send({
            type: "error",
            code: "savant_unavailable",
            error: "Live Savant runs are paused right now: the API key is out of credit.",
          });
        } else {
          send({ type: "error", error: message });
        }
      } finally {
        clearInterval(pingTimer);
        controller.close();
      }
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
