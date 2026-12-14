// Pronunciation B ("EE-lide"): regenerate the voice lines that say Elide with a phonetic respelling,
// same voice and settings as voice.mjs, into a scratch folder. splice.py then swaps only the word into
// the approved takes, so no film timing moves.
// Usage: NODE_USE_SYSTEM_CA=1 node video/tools/respell.mjs <outdir> [seed]
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const VOICE = "nGEQDWp629ZOfm5BWYUs";
const key = fs.readFileSync(path.join(os.homedir(), ".config/elevenlabs/api_key"), "utf8").trim();
const src = fs.readFileSync(new URL("./voice.mjs", import.meta.url), "utf8");
const PARAS = [...src.matchAll(/\["(p\d)", "([^"]+)"\]/g)].map((m) => [m[1], m[2]]);
const say = (t) => t.replace(/elide-sec/g, "Ee-lide sec").replace(/Elide/g, "Ee-lide");
const out = process.argv[2];
const seed = +(process.argv[3] || 4242);
fs.mkdirSync(out, { recursive: true });
for (let i = 0; i < PARAS.length; i++) {
  const [id, text] = PARAS[i];
  if (!/elide/i.test(text)) continue;
  const body = {
    text: say(text), model_id: "eleven_v4", seed,
    voice_settings: { stability: 0.85, similarity_boost: 0.8, style: 0, use_speaker_boost: true, speed: 1.06 },
    previous_text: i > 0 ? say(PARAS[i - 1][1]) : undefined,
    next_text: i < PARAS.length - 1 ? say(PARAS[i + 1][1]) : undefined,
  };
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}/with-timestamps?output_format=mp3_44100_192`, {
    method: "POST", headers: { "xi-api-key": key, "content-type": "application/json" }, body: JSON.stringify(body),
  });
  if (!r.ok) { console.error(id, r.status, (await r.text()).slice(0, 300)); process.exit(1); }
  const j = await r.json();
  fs.writeFileSync(path.join(out, `${id}.mp3`), Buffer.from(j.audio_base64, "base64"));
  fs.writeFileSync(path.join(out, `${id}.alignment.json`), JSON.stringify({ text: body.text, alignment: j.alignment }));
  console.log(id, "dur", j.alignment.character_end_times_seconds.at(-1).toFixed(2));
}
