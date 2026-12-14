// Generate the film voice: one take per paragraph, locked settings, with previous/next text for continuity.
// Usage: node video/tools/voice.mjs [indexes, e.g. 0,3]
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const VOICE = "nGEQDWp629ZOfm5BWYUs"; // Anne - Youthful & Warm
const key = fs.readFileSync(path.join(os.homedir(), ".config/elevenlabs/api_key"), "utf8").trim();
const out = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../assets/voice");
fs.mkdirSync(out, { recursive: true });

export const PARAS = [
  ["p1", "In January, Boeing dropped a warning from the risk factors in its annual report, the one about the lawsuits that followed the Alaska Airlines Flight 1282 accident. Those lawsuits didn't go away. They're still listed in Note 23 of the same filing. If you only read the latest report, you never see what was taken out, so we built Elide."],
  ["p2", "You type in any US ticker, and Elide pulls that company's last five annual reports straight from the SEC, every page and every footnote, and hands all of it to SubQ Savant in a single call. For Boeing that's four hundred and twenty-three thousand tokens, with nothing trimmed and nothing chunked."],
  ["p3", "Because Savant reads every year side by side, it can tell when a warning was printed year after year and then quietly disappeared. In this run it found three for Boeing, and when a warning was only moved or reworded, it says so, so you're not chasing false alarms."],
  ["p4", "All five filings stay cached, so you can keep asking. We asked where the latest report still mentions the Flight 1282 lawsuits. Eleven seconds later, Savant pointed to Note 23 and quoted it, and noted that Boeing discloses no dollar figure for them."],
  ["p5", "This read cost less than a cent, because the filings were already in Savant's cache. Even a cold read costs about four cents, twenty-five times less than the same tokens on Claude Haiku, and every run gives you a proof card you can share."],
  ["p6", "And Elide never makes anything up. If a read can't be completed, it tells you so, instead of showing a partial answer or a guess."],
  ["p7", "We ran it on Boeing, Nvidia, Tesla, Supermicro and Meta. It found fifteen deleted warnings, and every one checks out against the earlier SEC filings. Searching the latest filings finds none of them. All five audits together cost sixteen cents."],
  ["p8", "Elide is live now at elide-sec dot vercel dot app. Try it on a company you own."],
];

const only = process.argv[2] ? process.argv[2].split(",").map(Number) : PARAS.map((_, i) => i);
for (const i of only) {
  const [id, text] = PARAS[i];
  const body = {
    text,
    model_id: "eleven_v4",
    voice_settings: { stability: 0.85, similarity_boost: 0.8, style: 0, use_speaker_boost: true, speed: 1.06 },
    seed: 4242,
    previous_text: i > 0 ? PARAS[i - 1][1] : undefined,
    next_text: i < PARAS.length - 1 ? PARAS[i + 1][1] : undefined,
  };
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}/with-timestamps?output_format=mp3_44100_192`, {
    method: "POST",
    headers: { "xi-api-key": key, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!r.ok) { console.error(id, r.status, (await r.text()).slice(0, 300)); process.exit(1); }
  const j = await r.json();
  fs.writeFileSync(path.join(out, `${id}.mp3`), Buffer.from(j.audio_base64, "base64"));
  fs.writeFileSync(path.join(out, `${id}.alignment.json`), JSON.stringify({ text, alignment: j.alignment }, null, 0));
  const a = j.alignment;
  console.log(id, "chars", text.length, "dur", a.character_end_times_seconds.at(-1).toFixed(2), "s");
}
