"""Master mix for the film: voice timeline + chosen music bed (ducked, silent before the flood) + sound effects on cues.json.
Usage: python3 video/tools/master.py <bed> [music_offset_s]  -> video/film/assets/mix/master.wav (151 s, -15 LUFS, -1.5 dBTP)"""
import json, os, subprocess, sys

V = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
bed = sys.argv[1]
off = float(sys.argv[2]) if len(sys.argv) > 2 else 0.0
tl = json.load(open(f"{V}/tools/timeline.json"))
cues = json.load(open(f"{V}/film/cues.json"))
L = tl["length"]
sil = cues["silence"][0]

ins, f, mixl = [], [], []
ins_idx = []
def add(path, pre=()):
    ins.extend([*pre, "-i", path]); ins_idx.append(path); return len(ins_idx) - 1

# music, with its own silence before the flood and a fade at the end
m = add(f"{V}/assets/music/{bed}.mp3", ("-ss", str(off)))
f.append(f"[{m}:a]loudnorm=I=-18:TP=-2,volume='if(between(t,{sil['start']},{sil['end']}),0,1)':eval=frame,"
         f"apad,atrim=0:{L},afade=t=out:st={L-2.5}:d=2.5[mus]")

# voice
vl = []
import re as _re
def clip_gain(rel):  # static gain to -16 LUFS. loudnorm's dynamic mode shifted the voice ~0.86 s early, so captions drifted.
    e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", f"{V}/{rel}", "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return round(-16 - float(_re.findall(r"I:\s+(-?[\d.]+) LUFS", e)[-1]), 2)
for v in tl["voice"]:
    i = add(f"{V}/{v['file']}")
    trim = ""
    if "from" in v or "to" in v:
        trim = f"atrim=start={v.get('from', 0)}" + (f":end={v['to']}" if "to" in v else "") + ",asetpts=PTS-STARTPTS,"
    ms = int(v["at"] * 1000)
    f.append(f"[{i}:a]{trim}volume={clip_gain(v['file'])}dB,aresample=48000,adelay={ms}|{ms}:all=1[v{i}]")
    vl.append(f"[v{i}]")
f.append(f"{''.join(vl)}amix=inputs={len(vl)}:normalize=0:duration=longest,apad,atrim=0:{L},asplit=3[vox][key][vstem]")

# sound effects: (file, time, gain dB)
S = []
for k, w in enumerate(cues["whoosh"]):
    S.append(("whoosh-a" if k % 2 == 0 else "whoosh-b", w["t"] - 0.15, -9))
hero = {"strike": ("strike", -4), "zero": ("impact", -5), "press": ("press", -3), "flood": ("flood", -3), "mark-lock": ("mark-lock", -4)}
for h in cues["hero"]:
    n, g = hero[h["name"]]
    S.append((n, h["t"] - (0.05 if n in ("strike", "press") else 0.0), g))
for c in cues["keys"]: S.append(("keys", c["t"], -14))
for c in cues["click"]:
    if abs(c["t"] - 30.9) > 0.3: S.append(("press", c["t"], -8))
for c in cues["paper"]: S.append(("paper", c["t"], -13))
for c in cues["printer"]: S.append(("printer", c["t"], -9))
for c in cues["cardSpin"]: S.append(("card-spin", c["t"], -9))
for c in cues["ticks"]: S.append(("ticks", c["t"], -15))
for c in cues.get("fx", []): S.append((c["name"], c["t"], c["gain"]))  # r4: named effects with their own gain
sl = []
for n, t, g in S:
    i = add(f"{V}/assets/sfx/{n}.mp3")
    ms = max(0, int(t * 1000))
    f.append(f"[{i}:a]volume={g}dB,adelay={ms}|{ms},apad,atrim=0:{L}[s{i}]")
    sl.append(f"[s{i}]")
f.append(f"{''.join(sl)}amix=inputs={len(sl)}:normalize=0[sfx]")

f.append("[mus][key]sidechaincompress=threshold=0.025:ratio=8:attack=25:release=350:makeup=1[duck]")
f.append(f"[duck][vox][sfx]amix=inputs=3:normalize=0,aresample=48000,atrim=0:{L}[out]")
os.makedirs(f"{V}/film/assets/mix", exist_ok=True)
outp = f"{V}/film/assets/mix/master.wav"
raw = f"{V}/assets/mix/master-raw.wav"
subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", *ins, "-filter_complex", ";".join(f), "-map", "[out]", "-ac", "2", raw, "-map", "[vstem]", "-ac", "1", f"{V}/assets/mix/voice-stem.wav"], check=True)
import re
def lufs(p):
    e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", p, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", e)[-1]), float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", e)[-1])
for _ in range(2):  # gain to -15 LUFS, true-peak limit at -1.5 dB; a second pass corrects what the limiter took
    i0, _pk = lufs(raw if _ == 0 else outp)
    src = raw if _ == 0 else outp + ".tmp.wav"
    if _ == 1: os.replace(outp, src)
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", src, "-af", f"volume={-15 - i0:.2f}dB,alimiter=limit=0.78:attack=2:release=60:level=false", outp], check=True)
    if _ == 1: os.remove(src)
print("master", lufs(outp))
subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", outp, "-b:a", "192k", f"{V}/assets/mix/master-{bed}.mp3"], check=True)
print("wrote", outp, "and", f"video/assets/mix/master-{bed}.mp3", "sfx placed:", len(S))
