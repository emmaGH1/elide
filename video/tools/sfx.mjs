// One ElevenLabs sound-effect take per cue type in video/film/cues.json. Two at a time (plan concurrency limit).
// Usage: NODE_USE_SYSTEM_CA=1 node video/tools/sfx.mjs [names,comma,separated]
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const key = fs.readFileSync(path.join(os.homedir(), ".config/elevenlabs/api_key"), "utf8").trim();
const out = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../assets/sfx");
fs.mkdirSync(out, { recursive: true });

const SFX = {
  "whoosh-a": [0.8, "fast clean airy whoosh, modern UI camera move transition, short, no impact"],
  "whoosh-b": [0.8, "smooth low swoosh pass-by, sleek motion graphics transition, short and soft"],
  strike: [0.7, "a quick marker pen strikethrough across paper, one crisp confident swipe"],
  impact: [1.6, "deep punchy impact hit with a short sub-bass drop, clean modern trailer hit, short tail"],
  press: [0.5, "satisfying soft UI button press click with a small bass thump"],
  flood: [2.2, "bright cinematic impact with a shimmering sparkle tail, uplifting reveal hit"],
  "mark-lock": [1.6, "logo reveal sting, crisp metallic click locking into place with a warm sub hit"],
  keys: [3.6, "quiet fast typing on a modern laptop keyboard, close and clean"],
  paper: [0.6, "a single sheet of paper sliding quickly across a desk, soft swish"],
  printer: [2.0, "small thermal receipt printer printing a short receipt and stopping"],
  "card-spin": [0.8, "quick playing card flick and spin whoosh, light and crisp"],
  ticks: [3.0, "fast soft digital counter ticking up, rapid UI ticks, clean"],
  // r5 intro (Ctrl+F screen recording): dry, close, no whooshes or slams
  "key-run": [1.0, "eight quick light keystrokes on a modern laptop keyboard, close mic, dry, clean, no room, then silence"],
  "key-enter": [0.5, "one single dry enter key press on a modern laptop keyboard, close mic, short"],
  "paper-slap": [0.5, "a paper sticker pressed flat onto a sheet of paper on a desk, one soft dry slap, short"],
  marker: [0.6, "one short soft felt highlighter marker stroke squeaking across paper"],
  tick: [0.5, "a single tiny soft dry click tick, like a mechanical pencil click"],
  tear: [0.8, "a short quiet tear of one sheet of paper, clean and soft"],
};
const want = process.argv[2] ? process.argv[2].split(",") : Object.keys(SFX);

async function gen(name) {
  const [duration_seconds, text] = SFX[name];
  const r = await fetch("https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_192", {
    method: "POST",
    headers: { "xi-api-key": key, "content-type": "application/json" },
    body: JSON.stringify({ text, duration_seconds, prompt_influence: 0.6 }),
  });
  if (!r.ok) { console.error(name, r.status, (await r.text()).slice(0, 300)); return; }
  fs.writeFileSync(path.join(out, `${name}.mp3`), Buffer.from(await r.arrayBuffer()));
  console.log("wrote", name);
}
for (let i = 0; i < want.length; i += 2) await Promise.all(want.slice(i, i + 2).map(gen));
