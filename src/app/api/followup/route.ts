import { NextResponse } from "next/server";
import { runCachedFollowup } from "@/lib/savant";

export const runtime = "nodejs";
export const maxDuration = 120;

export async function POST(req: Request) {
  let body: { responseId?: string; question?: string; ticker?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const responseId = String(body.responseId || "").trim();
  const question = String(body.question || "").trim();
  const ticker = String(body.ticker || "").trim().toUpperCase();

  if (!responseId || !question || !ticker) {
    return NextResponse.json(
      { error: "responseId, ticker, and question are required." },
      { status: 400 }
    );
  }

  try {
    const out = await runCachedFollowup({ responseId, question, ticker });
    return NextResponse.json(out, { status: 200 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Follow-up request failed.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
