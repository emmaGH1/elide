// Generate the film's music bed with ElevenLabs Music, sections sized to the voice timeline.
// Usage: NODE_USE_SYSTEM_CA=1 node video/tools/music.mjs <name>
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const key = fs.readFileSync(path.join(os.homedir(), ".config/elevenlabs/api_key"), "utf8").trim();
const out = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../assets/music");
fs.mkdirSync(out, { recursive: true });
const name = process.argv[2] || "bed-a";
const VARIANTS = {
  "bed-a": [],
  "bed-b": ["darker cinematic pulse", "analog synth arpeggio", "tension like a documentary investigation", "deep 808-style sub"],
  "bed-c": ["bright and optimistic", "felt piano leads the melody", "soft house groove", "warm Rhodes chords"],
};

const S = (section_name, seconds, pos, neg = []) => ({ section_name, duration_ms: Math.round(seconds * 1000), positive_local_styles: pos, negative_local_styles: neg, lines: [] });

const plan = {
  positive_global_styles: [
    "premium product launch film score", "minimal modern electronic", "100 BPM, steady 4/4", "deep warm sub bass leads",
    "soft felt piano motif", "clean muted plucks", "tight dry kick", "spacious, confident, calm", "instrumental", "mixed to sit under a voiceover", ...(VARIANTS[name] || []),
  ],
  negative_global_styles: ["vocals", "choir", "lyrics", "EDM drop", "dubstep", "trap hi-hats", "epic orchestral", "cheesy corporate ukulele", "lo-fi vinyl crackle", "guitar solo"],
  sections: [
    S("Cold open", 24, ["sparse and tense", "low sub pulse on every bar", "a single felt piano note motif", "clock-like tick", "lots of space"], ["drums", "full beat"]),
    S("The product", 26, ["kick enters on the first bar", "warm bass groove", "plucks rise", "forward motion, curious"], ["big drop"]),
    S("Findings", 31, ["steady groove", "piano motif returns over the bass", "light percussion", "focused"], ["build-up riser"]),
    S("Payoff", 12, ["opens with half a bar of near silence", "then the full warm bed lands", "fuller chords, uplifting"], []),
    S("Receipt", 12, ["light and crisp", "plucks and soft clap", "bright"], []),
    S("Fail closed", 8, ["filtered and darker", "bass only, low-pass", "held tension"], ["drums"]),
    S("Results", 22, ["full confident groove", "piano motif and bass together", "rising energy, satisfying"], ["aggressive"]),
    S("Outro", 10, ["resolve to the home chord", "elements drop out one by one", "final piano note rings out"], ["abrupt ending"]),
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
