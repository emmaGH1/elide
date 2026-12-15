"""Put pronunciation B ("EE-lide") into the approved voice takes, whole phrases at a time.

The first version cut right beside the word using the alignment file's times. Those are up to 150 ms off, so cuts
landed inside speech: "and Elide" at 27 s lost most of its "and". Now each swap takes the whole phrase from the
new take, and every cut must sit in real silence (below -55 dBFS over 10 ms in its own take) or this script stops.
No stretching. Words after a swap keep their old film times.

Usage: python video/tools/splice.py <out_dir>   (reads video/assets/voice/takes-a = approved, takes-b = respelled)
"""
import os, subprocess, sys
import numpy as np

SR, XF = 44100, int(0.005 * 44100)
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "voice")
OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)

# Pieces in order: (take, from, to). None = file start / end. ("rest", s) = s seconds of the take's own pause.
EDL = {
    "p1": [("a", None, 21.610), ("b", 21.660, None)],                                        # "we built Elide."
    "p2": [("a", None, 2.215), ("b", 2.258, 2.445, "gain", 3), ("b", 2.475, None, "to-old", 2.850), ("a", 2.850, None)],  # "and Elide"
    "p6": [("b", None, 0.205), ("b", 0.235, 0.745), ("a", 0.645, None)],                     # "And Elide" (file is 70 ms longer: at 111.53)
    "p8": [("lead", 0.061), ("b", None, 2.159), ("a", 2.156, None)],                         # "Elide is live now at elide"
}


def load(t, p):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{HERE}/takes-{t}/{p}.mp3", "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


def db(x, t):
    s = x[int((t - 0.005) * SR):int((t + 0.005) * SR)]
    return 20 * np.log10(np.sqrt(np.mean(s ** 2)) + 1e-9)


def loud(x):
    v = x[np.abs(x) > 0.01]
    return float(np.sqrt(np.mean(v ** 2)))


def tojoin(a, b):
    t = np.linspace(0, np.pi / 2, XF)
    return np.concatenate([a[:-XF], a[-XF:] * np.cos(t) + b[:XF] * np.sin(t), b[XF:]])


for p, edl in EDL.items():
    take = {t: load(t, p) for t in "ab"}
    # one level for the whole phrase: the same words in both takes, matched by whole-take loudness
    take["b"] *= loud(take["a"]) / loud(take["b"])
    out, report = None, []
    for e in edl:
        if e[0] == "lead":
            seg = np.zeros(int(e[1] * SR), dtype=np.float32)
        else:
            x = take[e[0]]
            lo, hi = e[1], e[2]
            if len(e) > 3 and e[3] == "to-old":  # run in the new take until the old take's clock reaches e[4]
                hi = lo + (e[4] - len(out) / SR)
            for t in (lo, hi):
                if t is not None:
                    d = db(x, t)
                    report.append(f"{e[0]}@{t:.3f}:{d:.0f}dB")
                    if d > -55:
                        sys.exit(f"{p}: cut {e[0]}@{t:.3f} is inside sound ({d:.0f} dB)")
            i = 0 if lo is None else int(lo * SR) - XF  # lend the crossfade so nothing after moves
            j = len(x) if hi is None else int(hi * SR)
            seg = x[i:j]
            if len(e) > 3 and e[3] == "gain":  # "and" was said softer in the new take: bring it up to the old one
                seg = seg * 10 ** (e[4] / 20)
            if lo is None and out is not None:
                seg = np.concatenate([np.zeros(XF, dtype=np.float32), seg])
        out = seg if out is None else tojoin(out, seg)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "libmp3lame", "-b:a", "192k", f"{OUT}/{p}.mp3"],
                   input=out.astype(np.float32).tobytes(), check=True)
    print(p, f"a {len(take['a'])/SR:.3f}s -> {len(out)/SR:.3f}s", " ".join(report))
