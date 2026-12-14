"""Rough audition mix: the voice timeline over one music bed, music ducked under voice.
Usage: python3 video/tools/roughmix.py bed-a [music_offset_s]  -> video/assets/mix/rough-bed-a.mp3"""
import json, subprocess, sys, os

root = os.path.join(os.path.dirname(__file__), "..")
bed = sys.argv[1]
offset = float(sys.argv[2]) if len(sys.argv) > 2 else 0.0  # seconds of the bed to skip
tl = json.load(open(os.path.join(root, "tools/timeline.json")))
os.makedirs(os.path.join(root, "assets/mix"), exist_ok=True)

args = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-ss", str(offset), "-i", f"assets/music/{bed}.mp3"]
filters, labels = [], []
for i, v in enumerate(tl["voice"]):
    args += ["-i", v["file"]]
    trim = ""
    if "from" in v or "to" in v:
        trim = f"atrim=start={v.get('from', 0)}" + (f":end={v['to']}" if "to" in v else "") + ",asetpts=PTS-STARTPTS,afade=t=out:st=" + (f"{v['to'] - v.get('from', 0) - 0.05}:d=0.05," if "to" in v else "0:d=0,")
    ms = int(v["at"] * 1000)
    filters.append(f"[{i + 1}:a]{trim}loudnorm=I=-16:TP=-2:LRA=7,adelay={ms}|{ms},apad[v{i}]")
    labels.append(f"[v{i}]")
n = len(labels)
filters.append(f"{''.join(labels)}amix=inputs={n}:normalize=0,atrim=0:{tl['length']},asplit=2[vox][key]")
filters.append(f"[0:a]loudnorm=I=-20:TP=-3,volume=-2dB,apad,atrim=0:{tl['length']}[mus]")
filters.append("[mus][key]sidechaincompress=threshold=0.03:ratio=6:attack=30:release=400[duck]")
filters.append(f"[duck][vox]amix=inputs=2:normalize=0,afade=t=out:st={tl['length'] - 3}:d=3,loudnorm=I=-15:TP=-1.5:LRA=9[out]")
args += ["-filter_complex", ";".join(filters), "-map", "[out]", "-ar", "48000", "-b:a", "192k", f"assets/mix/rough-{bed}.mp3"]
subprocess.run(args, check=True, cwd=root)
print("wrote", f"video/assets/mix/rough-{bed}.mp3")
