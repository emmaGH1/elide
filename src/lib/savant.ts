import { fetchUntrimmedTenKs } from "./sec";
import type {
  AuditData,
  AuditPayload,
  AuditUsage,
  DeletedRisk,
  FilingMeta,
  FollowupResponse,
  NoRationingReceipt,
  RelocatedClause,
} from "./types";

export function buildAuditSystemPrompt(latestFilingDate: string): string {
  return (
    `You are Elide, a fast SEC 10-K omission auditor. ` +
    `Keep internal reasoning VERY SHORT (under 400 tokens; stop thinking as soon as you spot 2-3 clear Item 1A risk deletions and 1-2 relocated risks—do not exhaustively compare every paragraph). ` +
    `For each deleted risk, cross-check the latest filing's (${latestFilingDate}) Item 7 MD&A and Item 8 Notes to Financial Statements (NOT Risk Factor footnote markers) for remaining exposure or dollar figures. ` +
    `Return ONLY compact valid JSON (no markdown fences) with keys "deleted_risks" (2-3 items) and "relocated_not_deleted" (1-2 items). ` +
    `Each deleted_risk: {"topic","last_seen_filing_date","verbatim_quote_before" (20-35 exact words from earlier filing),"footnote_status" ("still_in_footnotes"|"resolved_or_recharacterized"|"absent_everywhere"),"footnote_reference" (e.g. "Note 15 / Item 7"),"footnote_cross_check" (1-2 sentences citing Note/Item and dollars),"severity" ("high"|"medium"),"why_it_matters" (1 sentence)}. ` +
    `Each relocated_not_deleted: {"topic","previous_location","current_location","explanation"}. Never invent quotes.`
  );
}

function roundUsd(n: number): number {
  return Math.round(n * 10000) / 10000;
}

export function buildNoRationingReceipt(args: {
  usage: AuditUsage;
  trimmedPct: number;
  dataBytes: number;
  filingsLoaded: number;
  latencyMs: number;
}): NoRationingReceipt {
  const { usage, trimmedPct, dataBytes, filingsLoaded, latencyMs } = args;
  const uncachedIn = Math.max(0, usage.input_tokens - usage.cached_tokens);
  const savantCostUsd = roundUsd(
    (uncachedIn / 1_000_000) * 0.1 +
      (usage.cached_tokens / 1_000_000) * 0.01 +
      (usage.output_tokens / 1_000_000) * 0.5
  );

  // Published SubQ comparison + founder long-context tax benchmarks
  const comparisons = [
    {
      model: "Claude Haiku 5.5 (5x tax >100K)",
      estimatedCostUsd: roundUsd((usage.input_tokens / 1_000_000) * 2.5 + (usage.output_tokens / 1_000_000) * 12.5),
      taxNote: usage.input_tokens > 100_000 ? "5x long-context surcharge triggered" : "Base tier",
      fitsWindow: usage.input_tokens <= 1_000_000,
    },
    {
      model: "Gemini 3.1 / Hydrogen (2x >200K)",
      estimatedCostUsd: roundUsd((usage.input_tokens / 1_000_000) * 3.0 + (usage.output_tokens / 1_000_000) * 11.25),
      taxNote: usage.input_tokens > 200_000 ? "2x input + 1.5x output tax triggered" : "Base tier",
      fitsWindow: usage.input_tokens <= 1_000_000,
    },
    {
      model: "Claude Sonnet 5.5",
      estimatedCostUsd: roundUsd((usage.input_tokens / 1_000_000) * 2.0 + (usage.output_tokens / 1_000_000) * 10.0),
      taxNote: "~20x higher per-token rate",
      fitsWindow: usage.input_tokens <= 1_000_000,
    },
  ];

  return {
    inputTokens: usage.input_tokens,
    cachedTokens: usage.cached_tokens,
    outputTokens: usage.output_tokens,
    reasoningTokens: usage.reasoning_tokens,
    totalTokens: usage.total_tokens,
    trimmedPct,
    dataBytes,
    filingsLoaded,
    latencyMs,
    savantCostUsd,
    comparisons,
  };
}

function extractResponsesText(data: Record<string, unknown>): string {
  if (typeof data.output_text === "string" && data.output_text.trim()) {
    return data.output_text;
  }
  const output = Array.isArray(data.output) ? data.output : [];
  const parts: string[] = [];
  for (const item of output) {
    const content = (item as { content?: Array<{ text?: string }> })?.content;
    if (Array.isArray(content)) {
      for (const c of content) {
        if (typeof c?.text === "string") parts.push(c.text);
      }
    }
  }
  return parts.join("");
}

function normalizeUsage(raw: unknown): AuditUsage {
  const u = (raw || {}) as {
    input_tokens?: number;
    prompt_tokens?: number;
    output_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
    input_tokens_details?: { cached_tokens?: number };
    prompt_tokens_details?: { cached_tokens?: number };
    output_tokens_details?: { reasoning_tokens?: number };
    completion_tokens_details?: { reasoning_tokens?: number };
  };
  const input_tokens = u.input_tokens ?? u.prompt_tokens ?? 0;
  const output_tokens = u.output_tokens ?? u.completion_tokens ?? 0;
  const cached_tokens =
    u.input_tokens_details?.cached_tokens ?? u.prompt_tokens_details?.cached_tokens ?? 0;
  const reasoning_tokens =
    u.output_tokens_details?.reasoning_tokens ?? u.completion_tokens_details?.reasoning_tokens ?? 0;
  const total_tokens = u.total_tokens ?? input_tokens + output_tokens;
  return { input_tokens, cached_tokens, output_tokens, reasoning_tokens, total_tokens };
}

function extractJsonObject(raw: string): Record<string, unknown> {
  const stripped = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  try {
    const parsed = JSON.parse(stripped);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
  } catch {
    // Fall back to slicing outermost braces if prose leaked around the JSON
  }
  const firstBrace = stripped.indexOf("{");
  const lastBrace = stripped.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    const sliced = stripped.slice(firstBrace, lastBrace + 1);
    const parsed = JSON.parse(sliced);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
  }
  throw new Error("Savant returned unreadable or non-object audit JSON.");
}

function coerceFootnoteStatus(rawStatus: unknown, crossCheck: string): DeletedRisk["footnote_status"] {
  const s = typeof rawStatus === "string" ? rawStatus.trim().toLowerCase() : "";
  if (s === "still_in_footnotes" || s === "resolved_or_recharacterized" || s === "absent_everywhere") {
    return s;
  }
  const combined = `${s} ${crossCheck.toLowerCase()}`;
  if (/\b(resolved|closed|completed|concluded|settled|terminated|extinguished)\b/.test(combined)) {
    return "resolved_or_recharacterized";
  }
  if (
    /(\bnote\s|\bitem\s|\$|\bstill\b|\bpresent\b|\bactive\b|\bremains?\b|\bcarries?\b|\brecorded\b|\bdisclosed\b)/.test(
      combined
    )
  ) {
    return "still_in_footnotes";
  }
  return "absent_everywhere";
}

function normalizeAuditData(
  raw: Record<string, unknown>,
  args: {
    ticker: string;
    filings: FilingMeta[];
    dataBytes: number;
    trimmedPct: number;
  }
): AuditData {
  const filings_analyzed = args.filings.map((f) => ({
    fiscal_year: f.fiscalYear,
    filing_date: f.filingDate,
    accession_number: f.accessionNumber,
  }));

  const defaultLastSeen = args.filings[1]?.filingDate || args.filings[0].filingDate;
  const latestFilingDate = args.filings[0].filingDate;

  const rawDeleted = Array.isArray(raw.deleted_risks) ? raw.deleted_risks : [];
  const deleted_risks: DeletedRisk[] = rawDeleted
    .filter((x): x is Record<string, unknown> => Boolean(x && typeof x === "object"))
    .map((item) => {
      const topic = typeof item.topic === "string" ? item.topic.trim() : "";
      const verbatim_quote_before =
        typeof item.verbatim_quote_before === "string" ? item.verbatim_quote_before.trim() : "";
      const last_seen_filing_date =
        typeof item.last_seen_filing_date === "string" && item.last_seen_filing_date.trim()
          ? item.last_seen_filing_date.trim()
          : defaultLastSeen;
      const absent_in_filing_date =
        typeof item.absent_in_filing_date === "string" && item.absent_in_filing_date.trim()
          ? item.absent_in_filing_date.trim()
          : latestFilingDate;
      const footnote_cross_check =
        typeof item.footnote_cross_check === "string" ? item.footnote_cross_check.trim() : "";
      const rawRef = typeof item.footnote_reference === "string" ? item.footnote_reference.trim() : "";
      const footnote_reference = /^(none|n\/a)$/i.test(rawRef) ? "" : rawRef;
      const footnote_status = coerceFootnoteStatus(item.footnote_status, footnote_cross_check);
      const rawSev = typeof item.severity === "string" ? item.severity.trim().toLowerCase() : "";
      const severity: DeletedRisk["severity"] =
        rawSev === "high" || rawSev === "medium"
          ? rawSev
          : footnote_status === "still_in_footnotes"
            ? "high"
            : "medium";
      const why_it_matters =
        typeof item.why_it_matters === "string" && item.why_it_matters.trim()
          ? item.why_it_matters.trim()
          : "Material risk disclosure removed from Item 1A between prior filings and the latest 10-K.";

      return {
        topic,
        last_seen_filing_date,
        absent_in_filing_date,
        verbatim_quote_before,
        footnote_status,
        footnote_cross_check,
        footnote_reference,
        severity,
        why_it_matters,
      };
    })
    .filter((r) => Boolean(r.topic && r.verbatim_quote_before));

  if (deleted_risks.length < 1) {
    throw new Error("Savant returned zero verified deleted risk disclosures.");
  }

  const rawRelocated = Array.isArray(raw.relocated_not_deleted) ? raw.relocated_not_deleted : [];
  const relocated_not_deleted: RelocatedClause[] = rawRelocated
    .filter((x): x is Record<string, unknown> => Boolean(x && typeof x === "object"))
    .map((item) => ({
      topic: typeof item.topic === "string" ? item.topic.trim() : "",
      previous_location: typeof item.previous_location === "string" ? item.previous_location.trim() : "",
      current_location: typeof item.current_location === "string" ? item.current_location.trim() : "",
      explanation: typeof item.explanation === "string" ? item.explanation.trim() : "",
    }))
    .filter((item) => Boolean(item.topic && (item.previous_location || item.current_location || item.explanation)));

  const rawNote =
    typeof raw.methodology_honesty_note === "string" ? raw.methodology_honesty_note.trim() : "";
  const methodology_honesty_note =
    rawNote ||
    `Audited ${args.filings.length} complete untrimmed SEC 10-K filings (${args.dataBytes.toLocaleString(
      "en-US"
    )} bytes, ${args.trimmedPct}% trimmed) in one SubQ Savant 1.4 request. Only provided SEC text was inspected.`;

  return {
    ticker: args.ticker,
    filings_analyzed,
    deleted_risks,
    relocated_not_deleted,
    methodology_honesty_note,
  };
}

export function hasSponsorKey(): boolean {
  return Boolean(process.env.SUBQ_API_KEY?.trim() || process.env.AI_GATEWAY_API_KEY?.trim());
}

export async function runLiveAudit(args: {
  ticker: string;
  companyName: string;
  filings: FilingMeta[];
  corpus: string;
  dataBytes: number;
  trimmedPct: number;
  focus?: string;
  runTag: string;
  onProgress?: (stage: string, message: string) => void;
}): Promise<AuditPayload> {
  const subqKey = process.env.SUBQ_API_KEY?.trim();
  const gatewayKey = process.env.AI_GATEWAY_API_KEY?.trim();
  if (!subqKey && !gatewayKey) {
    throw new Error("Server is missing SUBQ_API_KEY (and AI_GATEWAY_API_KEY backup).");
  }

  const latestFilingDate = args.filings[0].filingDate;
  const systemPrompt = buildAuditSystemPrompt(latestFilingDate);
  const taskLine =
    args.focus && !args.focus.startsWith("check-")
      ? `Audit all ${args.filings.length} complete untrimmed ${args.companyName} (${args.ticker}) 10-K filings above. Priority focus: "${args.focus.slice(0, 140)}". Think briefly (<400 tokens) and return compact valid JSON only.`
      : `Audit all ${args.filings.length} complete untrimmed ${args.companyName} (${args.ticker}) 10-K filings above. Think briefly (<400 tokens) and return compact valid JSON only.`;

  // Keep [systemPrompt, corpus] byte-for-byte stable for automatic KV prefix caching
  const messages = [
    { role: "system", content: systemPrompt },
    { role: "user", content: args.corpus },
    { role: "user", content: taskLine },
  ];

  const t0 = Date.now();
  let provider: "subq" | "vercel-ai-gateway" = "subq";
  let responseId = "";
  let model = "subq-savant-1.4";
  let usage: AuditUsage = {
    input_tokens: 0,
    cached_tokens: 0,
    output_tokens: 0,
    reasoning_tokens: 0,
    total_tokens: 0,
  };
  let rawJsonText = "";

  if (subqKey) {
    const res = await fetch("https://api.subq.ai/v1/chat/completions", {
      method: "POST",
      signal: AbortSignal.timeout(180_000),
      headers: {
        Authorization: `Bearer ${subqKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "subq-savant-1.4",
        stream: true,
        stream_options: { include_usage: true },
        reasoning_effort: "low",
        max_tokens: 7500,
        messages,
      }),
    });

    if (res.ok) {
      if (!res.body) {
        throw new Error("SubQ Savant response stream was empty.");
      }
      args.onProgress?.(
        "reasoning",
        `All ${args.filings.length} untrimmed 10-Ks ingested by Savant 1.4. Comparing Item 1A warnings against latest financial footnotes...`
      );

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let emittedWriting = false;

      const processLine = (rawLine: string) => {
        const line = rawLine.trim();
        if (!line || line.startsWith(":") || !line.startsWith("data:")) return;
        const dataStr = line.slice(5).trim();
        if (!dataStr || dataStr === "[DONE]") return;
        let chunk: {
          id?: string;
          model?: string;
          usage?: unknown;
          error?: { message?: string };
          choices?: Array<{ delta?: { content?: string } }>;
        };
        try {
          chunk = JSON.parse(dataStr);
        } catch {
          return;
        }
        if (chunk.error?.message) {
          throw new Error(`SubQ Savant stream error: ${chunk.error.message}`);
        }
        if (chunk.id) responseId = chunk.id;
        if (chunk.model) model = chunk.model;
        if (chunk.usage) usage = normalizeUsage(chunk.usage);
        const contentDelta = chunk.choices?.[0]?.delta?.content;
        if (typeof contentDelta === "string" && contentDelta.length > 0) {
          if (!emittedWriting) {
            emittedWriting = true;
            args.onProgress?.(
              "writing",
              "Cross-check complete. Writing cited findings and No-Rationing Receipt..."
            );
          }
          rawJsonText += contentDelta;
        }
      };

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let idx = -1;
        while ((idx = buffer.indexOf("\n")) !== -1) {
          const line = buffer.slice(0, idx);
          buffer = buffer.slice(idx + 1);
          processLine(line);
        }
      }
      buffer += decoder.decode();
      if (buffer.trim()) {
        processLine(buffer);
      }
      if (!responseId) responseId = `chatcmpl-${Date.now()}`;
    } else if ([401, 402, 403, 429].includes(res.status) && gatewayKey) {
      provider = "vercel-ai-gateway";
    } else {
      const errBody = (await res.text()).slice(0, 400);
      throw new Error(`SubQ Savant returned HTTP ${res.status}: ${errBody}`);
    }
  } else {
    provider = "vercel-ai-gateway";
  }

  if (provider === "vercel-ai-gateway") {
    if (!gatewayKey) throw new Error("Vercel AI Gateway backup key is missing.");
    const res = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", {
      method: "POST",
      signal: AbortSignal.timeout(180_000),
      headers: {
        Authorization: `Bearer ${gatewayKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "subquadratic/subq-savant-1.4",
        reasoning_effort: "low",
        max_tokens: 7500,
        messages,
      }),
    });
    if (!res.ok) {
      const errBody = (await res.text()).slice(0, 400);
      throw new Error(`Vercel AI Gateway Savant returned HTTP ${res.status}: ${errBody}`);
    }
    const data = (await res.json()) as {
      id?: string;
      model?: string;
      usage?: unknown;
      choices?: Array<{ message?: { content?: string } }>;
    };
    rawJsonText = data.choices?.[0]?.message?.content || "";
    responseId = data.id || `gw-${Date.now()}`;
    model = data.model || "subquadratic/subq-savant-1.4";
    usage = normalizeUsage(data.usage);
  }

  const parsedObj = extractJsonObject(rawJsonText);
  const audit = normalizeAuditData(parsedObj, {
    ticker: args.ticker,
    filings: args.filings,
    dataBytes: args.dataBytes,
    trimmedPct: args.trimmedPct,
  });
  const latencyMs = Date.now() - t0;

  return {
    mode: "live",
    provider,
    model,
    responseId,
    runTag: args.runTag,
    ticker: args.ticker,
    companyName: args.companyName,
    filingsLoaded: args.filings.length,
    trimmedPct: args.trimmedPct,
    dataBytes: args.dataBytes,
    latencyMs,
    auditedAt: new Date().toISOString(),
    usage,
    receipt: buildNoRationingReceipt({
      usage,
      trimmedPct: args.trimmedPct,
      dataBytes: args.dataBytes,
      filingsLoaded: args.filings.length,
      latencyMs,
    }),
    filings: args.filings,
    audit,
  };
}

export async function runCachedFollowup(args: {
  responseId: string;
  question: string;
  ticker: string;
}): Promise<FollowupResponse> {
  const subqKey = process.env.SUBQ_API_KEY?.trim();
  const gatewayKey = process.env.AI_GATEWAY_API_KEY?.trim();
  if (!subqKey && !gatewayKey) {
    throw new Error("Follow-up requires SUBQ_API_KEY (or AI_GATEWAY_API_KEY backup).");
  }

  const t0 = Date.now();
  if (args.responseId.startsWith("resp_") && subqKey) {
    const res = await fetch("https://api.subq.ai/v1/responses", {
      method: "POST",
      signal: AbortSignal.timeout(90_000),
      headers: {
        Authorization: `Bearer ${subqKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "subq-savant-1.4",
        previous_response_id: args.responseId,
        reasoning: { effort: "low" },
        max_output_tokens: 4000,
        instructions:
          `You are continuing an uncompacted SEC 10-K audit for ${args.ticker}. Answer strictly from the complete filings already loaded in this session. Cite exact filing dates, items, and Note numbers. If something is not in the loaded filings, state that plainly.`,
        input: args.question.slice(0, 600),
      }),
    });

    if (!res.ok) {
      const errBody = (await res.text()).slice(0, 300);
      throw new Error(`Follow-up request failed (${res.status}): ${errBody}`);
    }

    const data = (await res.json()) as Record<string, unknown>;
    const answer = extractResponsesText(data).trim();
    if (!answer) throw new Error("Savant returned an empty follow-up reply.");

    return {
      answer,
      responseId: String(data.id || args.responseId),
      provider: "subq",
      usage: normalizeUsage(data.usage),
      latencyMs: Date.now() - t0,
    };
  }

  const secData = await fetchUntrimmedTenKs(args.ticker, 5);
  const payload = {
      model: "subq-savant-1.4",
      reasoning_effort: "low",
      max_tokens: 2500,
      stream: false,
      messages: [
        { role: "system", content: buildAuditSystemPrompt(secData.filings[0].filingDate) },
        { role: "user", content: secData.corpus },
        {
          role: "user",
          content: `Do NOT return JSON for this follow-up turn. Answer in concise plain prose strictly from the loaded ${secData.ticker} 10-K filings above, citing exact filing dates, Item numbers, Note numbers, and dollar figures. If not present in the loaded filings, state that plainly.\n\nQuestion: ${args.question.slice(0, 600)}`,
        },
      ],
    };
  const call = (url: string, key: string, model: string) =>
    fetch(url, {
      method: "POST",
      signal: AbortSignal.timeout(90_000),
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, model }),
    });
  let provider: "subq" | "vercel-ai-gateway" = "subq";
  let res = subqKey
    ? await call("https://api.subq.ai/v1/chat/completions", subqKey, "subq-savant-1.4")
    : null;
  if (gatewayKey && (!res || [401, 402, 403, 429].includes(res.status))) {
    provider = "vercel-ai-gateway";
    res = await call("https://ai-gateway.vercel.sh/v1/chat/completions", gatewayKey, "subquadratic/subq-savant-1.4");
  }
  if (!res) throw new Error("No Savant provider is configured.");

  if (!res.ok) {
    const errBody = (await res.text()).slice(0, 300);
    throw new Error(`Follow-up request failed (${res.status}): ${errBody}`);
  }

  const data = (await res.json()) as {
    id?: string;
    usage?: unknown;
    choices?: Array<{ message?: { content?: string } }>;
  };
  const answer = String(data.choices?.[0]?.message?.content || "").trim();
  if (!answer) throw new Error("Savant returned an empty follow-up reply.");

  return {
    answer,
    responseId: String(data.id || args.responseId),
    provider,
    usage: normalizeUsage(data.usage),
    latencyMs: Date.now() - t0,
  };
}
