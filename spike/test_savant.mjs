#!/usr/bin/env node
import { readFileSync } from "node:fs";

const keyPath = process.argv[2];
const apiKey = (
  keyPath ? readFileSync(keyPath, "utf8") : process.env.SUBQ_API_KEY || ""
).trim();

if (!apiKey) {
  console.error("Missing SubQ API key.");
  process.exit(1);
}

const headers = {
  Authorization: `Bearer ${apiKey}`,
  "Content-Type": "application/json",
};

function extractResponsesText(data) {
  if (typeof data?.output_text === "string" && data.output_text.trim()) {
    return data.output_text.trim();
  }
  if (Array.isArray(data?.output)) {
    const parts = [];
    for (const item of data.output) {
      if (item?.type === "message" && Array.isArray(item.content)) {
        for (const c of item.content) {
          if (typeof c?.text === "string" && c.text.trim()) {
            parts.push(c.text.trim());
          }
        }
      } else if (typeof item?.text === "string" && item.text.trim()) {
        parts.push(item.text.trim());
      }
    }
    if (parts.length) return parts.join("\n");
  }
  return "";
}

async function main() {
  const modelsRes = await fetch("https://api.subq.ai/v1/models", {
    method: "GET",
    headers: { Authorization: headers.Authorization },
  });
  const modelsStatus = modelsRes.status;
  let savantInModels = false;
  let modelsRaw = "";
  try {
    modelsRaw = await modelsRes.text();
    const parsed = JSON.parse(modelsRaw);
    const list = Array.isArray(parsed?.data) ? parsed.data : [];
    savantInModels = list.some((m) => m?.id === "subq-savant-1.4");
  } catch {
    savantInModels = false;
  }

  console.log(`models_status=${modelsStatus}`);
  console.log(`savant_in_models=${savantInModels}`);
  if (!modelsRes.ok) {
    console.log(`models_error=${modelsRaw.slice(0, 300)}`);
  }

  let endpointUsed = "/v1/responses";
  const t0 = Date.now();
  let res = await fetch("https://api.subq.ai/v1/responses", {
    method: "POST",
    headers,
    body: JSON.stringify({
      model: "subq-savant-1.4",
      input:
        "Reply with exactly: OK - Savant 1.4 live. Then in one short sentence state your max context window.",
    }),
  });

  if (res.status === 404 || res.status === 405) {
    endpointUsed = "/v1/chat/completions";
    res = await fetch("https://api.subq.ai/v1/chat/completions", {
      method: "POST",
      headers,
      body: JSON.stringify({
        model: "subq-savant-1.4",
        messages: [
          {
            role: "user",
            content: "Reply with exactly: OK - Savant 1.4 live.",
          },
        ],
      }),
    });
  }

  const latencyMs = Date.now() - t0;
  const bodyText = await res.text();
  let usage = null;
  let assistantText = "";

  try {
    const data = JSON.parse(bodyText);
    usage = data?.usage ?? null;
    if (endpointUsed === "/v1/responses") {
      assistantText = extractResponsesText(data);
    } else {
      assistantText = (data?.choices?.[0]?.message?.content || "").trim();
    }
  } catch {
    assistantText = "";
  }

  console.log(`endpoint_used=${endpointUsed}`);
  console.log(`response_status=${res.status}`);
  console.log(`latency_ms=${latencyMs}`);
  console.log(`usage=${JSON.stringify(usage)}`);

  if (res.ok && assistantText) {
    console.log(`text=${assistantText.slice(0, 300)}`);
    process.exit(0);
  } else {
    console.log(`error_body=${bodyText.slice(0, 300)}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(`fatal=${err?.message || String(err)}`);
  process.exit(1);
});
