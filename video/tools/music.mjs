// Generate the film's music bed with ElevenLabs Music, sections sized to the 151 s voice timeline.
// v2: product-demo energy (the human: v1 beds sounded like documentary music; B was closest).
// Usage: NODE_USE_SYSTEM_CA=1 node video/tools/music.mjs <bed-d|bed-e|bed-f>
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const key = fs.readFileSync(path.join(os.homedir(), ".config/elevenlabs/api_key"), "utf8").trim();
const out = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../assets/music");
fs.mkdirSync(out, { recursive: true });
const name = process.argv[2] || "bed-d";

const BASE = [
  "modern tech product launch video music", "upbeat, driving, confident", "punchy polished drums", "crisp claps and snappy hi-hats",
  "rolling analog synth arpeggio", "deep punchy sub bass groove", "clean, wide, loud modern mix", "forward momentum the whole way", "instrumental",
];
const NEG = ["documentary", "cinematic ambient underscore", "orchestral", "slow sad piano", "lo-fi", "true crime tension", "vocals", "choir", "lyrics", "dubstep", "corporate ukulele", "guitar solo", "meditative"];
const VARIANTS = {
  // closest to B: the dark analog arpeggio, now with a driving beat
  "bed-d": { bpm: 112, styles: ["dark-to-bright synthwave-pop energy", "pulsing sidechained analog arpeggio like bed B", "four-on-the-floor kick", "big gated snare on 2 and 4"] },
  // keynote / launch-event bounce
  "bed-e": { bpm: 120, styles: ["bouncy tech house groove", "bright synth stabs and plucks", "hand claps", "Silicon Valley keynote launch energy", "playful but premium"] },
  // ref A style: bass-forward, half-time hip-hop-electronic
  "bed-f": { bpm: 106, styles: ["bass-forward electronic hip-hop beat", "crunchy kick and tight snare", "catchy plucky synth hook", "groovy, cool, swaggering", "half-time feel"] },
};
const v = VARIANTS[name];
const S = (section_name, seconds, pos, neg = []) => ({ section_name, duration_ms: Math.round(seconds * 1000), positive_local_styles: pos, negative_local_styles: neg, lines: [] });

const plan = {
  positive_global_styles: [...BASE, `${v.bpm} BPM, steady 4/4`, ...v.styles],
  negative_global_styles: NEG,
  sections: [
    S("Hook", 24, ["starts immediately with the arpeggio and a filtered kick pulse", "building anticipation", "filter slowly opening", "snare roll into the next section"], ["full drums", "silence"]),
    S("Product reveal", 26, ["the full beat drops in on the first bar", "bass and drums locked", "main synth hook enters", "energetic"], []),
    S("Findings", 31, ["main groove continues", "add a counter melody", "extra percussion layer", "keeps driving"], ["breakdown"]),
    S("Payoff", 12, ["a quick half-bar drum dropout with the bass still holding, then a big full re-entry", "brightest moment so far", "wide chords"], ["silence", "long breakdown"]),
    S("Receipt", 18, ["full groove, crisp and bright", "playful plucks"], []),
    S("Fail closed", 8, ["breakdown: drums drop out", "bass and filtered arpeggio only", "tension riser at the end"], ["full drums"]),
    S("Results", 21, ["final full chorus of the groove", "biggest energy of the track", "all layers"], []),
    S("Outro", 11, ["the hook one last time", "then a clean ending on a strong hit with a short tail"], ["fade out", "long ambient tail", "silence"]),
  ],
};

const r = await fetch("https://api.elevenlabs.io/v1/music?output_format=mp3_44100_192", {
  method: "POST",
  headers: { "xi-api-key": key, "content-type": "application/json" },
  body: JSON.stringify({ composition_plan: plan, model_id: "music_v1", respect_sections_durations: true }),
});
if (!r.ok) { console.error(r.status, (await r.text()).slice(0, 800)); process.exit(1); }
fs.writeFileSync(path.join(out, `${name}.mp3`), Buffer.from(await r.arrayBuffer()));
fs.writeFileSync(path.join(out, `${name}.plan.json`), JSON.stringify(plan, null, 1));
console.log("wrote", name);
