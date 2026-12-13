import type {
  AuditData,
  AuditPayload,
  AuditUsage,
  FilingMeta,
  FollowupResponse,
  NoRationingReceipt,
} from "./types";

const AUDIT_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: [
    "ticker",
    "filings_analyzed",
    "deleted_risks",
    "relocated_not_deleted",
    "methodology_honesty_note",
  ],
  properties: {
    ticker: { type: "string" },
    filings_analyzed: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["fiscal_year", "filing_date", "accession_number"],
        properties: {
          fiscal_year: { type: "string" },
          filing_date: { type: "string" },
          accession_number: { type: "string" },
        },
      },
    },
    deleted_risks: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: [
          "topic",
          "last_seen_filing_date",
          "absent_in_filing_date",
          "verbatim_quote_before",
          "footnote_status",
          "footnote_cross_check",
          "footnote_reference",
          "severity",
          "why_it_matters",
        ],
        properties: {
          topic: { type: "string" },
          last_seen_filing_date: { type: "string" },
          absent_in_filing_date: { type: "string" },
          verbatim_quote_before: { type: "string" },
          footnote_status: {
            type: "string",
            enum: ["still_in_footnotes", "resolved_or_recharacterized", "absent_everywhere"],
          },
          footnote_cross_check: { type: "string" },
          footnote_reference: { type: "string" },
          severity: { type: "string", enum: ["high", "medium"] },
          why_it_matters: { type: "string" },
        },
      },
    },
    relocated_not_deleted: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["topic", "previous_location", "current_location", "explanation"],
        properties: {
          topic: { type: "string" },
          previous_location: { type: "string" },
          current_location: { type: "string" },
          explanation: { type: "string" },
        },
      },
    },
    methodology_honesty_note: { type: "string" },
  },
};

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
}): Promise<AuditPayload> {
  const subqKey = process.env.SUBQ_API_KEY?.trim();
  const gatewayKey = process.env.AI_GATEWAY_API_KEY?.trim();
  if (!subqKey && !gatewayKey) {
    throw new Error("Server is missing SUBQ_API_KEY (and AI_GATEWAY_API_KEY backup).");
  }

  const userFocus =
    args.focus && !args.focus.startsWith("check-")
      ? ` User priority focus: "${args.focus.slice(0, 140)}" (prioritize checking risks related to this focus while still reporting top material omissions).`
      : "";

  const instructions =
    `You are Elide, an SEC 10-K omission auditor. Every loaded 10-K below is complete and untrimmed (Business, Item 1A Risk Factors, Legal, MD&A, and all Financial Footnotes). ` +
    `Identify up to 4 material risk disclosures present in earlier filings that vanished from Item 1A Risk Factors by the latest filing (${args.filings[0].filingDate}). ` +
    `Keep each verbatim quote concise (20-50 words, exact substring from the text). ` +
    `For EACH deleted risk, cross-check the latest filing's Item 7 / Item 8 financial footnotes in the same context to classify footnote_status: ` +
    `"still_in_footnotes" if the underlying exposure/liability still sits in the latest filing's footnotes or Item 1/7, ` +
    `"resolved_or_recharacterized" if the underlying event completed/resolved and only residual footnotes remain, or ` +
    `"absent_everywhere" if no trace remains anywhere in the latest filing. Provide footnote_reference (e.g. "Note 15 / Item 1") and a concise exact footnote quote in footnote_cross_check. ` +
    `Also list up to 3 clauses under relocated_not_deleted that were merely reworded or moved between sections without losing substance. Never invent quotes.` +
    userFocus;

  const inputPrompt = `${args.corpus}\n\n[Audit Run: ${args.runTag}]\nTASK: Audit all ${args.filings.length} complete ${args.companyName} (${args.ticker}) 10-K filings above and return strict JSON.`;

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
  let audit: AuditData | null = null;

  if (subqKey) {
    const res = await fetch("https://api.subq.ai/v1/responses", {
      method: "POST",
      signal: AbortSignal.timeout(240_000),
      headers: {
        Authorization: `Bearer ${subqKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "subq-savant-1.4",
        reasoning: { effort: "low" },
        max_output_tokens: 16000,
        prompt_cache_key: `elide-${args.ticker}-${args.filings[0].accessionNumber}`,
        instructions,
        input: inputPrompt,
        text: {
          format: {
            type: "json_schema",
            name: "elide_full_10k",
            strict: true,
            schema: AUDIT_SCHEMA,
          },
        },
      }),
    });

    if (res.ok) {
      const data = (await res.json()) as Record<string, unknown>;
      const txt = extractResponsesText(data);
      audit = JSON.parse(txt) as AuditData;
      responseId = String(data.id || `resp-${Date.now()}`);
      model = String(data.model || "subq-savant-1.4");
      usage = normalizeUsage(data.usage);
    } else if (res.status === 402 && gatewayKey) {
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
      signal: AbortSignal.timeout(240_000),
      headers: {
        Authorization: `Bearer ${gatewayKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "subquadratic/subq-savant-1.4",
        reasoning_effort: "low",
        max_tokens: 16000,
        messages: [
          { role: "system", content: instructions },
          { role: "user", content: inputPrompt },
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "elide_full_10k",
            strict: true,
            schema: AUDIT_SCHEMA,
          },
        },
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
    const txt = data.choices?.[0]?.message?.content || "";
    audit = JSON.parse(txt) as AuditData;
    responseId = data.id || `gw-${Date.now()}`;
    model = data.model || "subquadratic/subq-savant-1.4";
    usage = normalizeUsage(data.usage);
  }

  if (!audit) throw new Error("Savant returned empty audit JSON.");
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
  if (!subqKey) {
    throw new Error("Cached previous_response_id follow-up requires SUBQ_API_KEY.");
  }

  const t0 = Date.now();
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
