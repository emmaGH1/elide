"""Flash scan for a rendered film: decode every frame at 160x90 grey and report
(1) A->B->A flash events: a frame-to-frame mean absolute pixel change over 6 that reverses
    (the frame after next is back within 6 of the first) within one or two frames;
(2) big luminance flips: frames whose mean luma jumps by more than 40 (of 255) from the previous
    frame, and the most in any 1 s window (limit 3).
Usage: python video/tools/flashscan.py <video> [start_s] [end_s]"""
import subprocess, sys
import numpy as np

path = sys.argv[1]
t0 = float(sys.argv[2]) if len(sys.argv) > 2 else 0.0
t1 = float(sys.argv[3]) if len(sys.argv) > 3 else None
args = ["ffmpeg", "-v", "error", "-ss", str(t0), "-i", path]
if t1 is not None: args += ["-t", str(t1 - t0)]
args += ["-vf", "scale=160:90,format=gray", "-f", "rawvideo", "-"]
raw = subprocess.run(args, capture_output=True, check=True).stdout
F = np.frombuffer(raw, np.uint8).reshape(-1, 90, 160).astype(np.float32)
fps = 30.0
n = len(F)
mad = np.abs(np.diff(F, axis=0)).mean(axis=(1, 2))
mean = F.mean(axis=(1, 2))
flashes = []
for i in range(n - 3):
    if mad[i] > 6:
        for k in (2, 3):
            if np.abs(F[i + k] - F[i]).mean() < 6 and np.abs(F[i + 1] - F[i]).mean() > 6:
                flashes.append(round(t0 + (i + 1) / fps, 3)); break
jumps = np.abs(np.diff(mean))
big = [(round(t0 + (i + 1) / fps, 3), round(float(jumps[i]), 1)) for i in np.where(jumps > 40)[0]]
times = [t for t, _ in big]
worst = max((sum(1 for u in times if t <= u < t + 1.0) for t in times), default=0)
print(f"frames {n}  A-B-A flash events {len(flashes)} {flashes[:20]}")
print(f"big luma flips (>40/255) {len(big)}; most in any 1 s window: {worst} (limit 3)")
for t, j in big: print(f"  {t:7.3f} s  jump {j}")
top = np.argsort(mad)[::-1][:8]
print("largest frame changes (MAD):", ", ".join(f"{t0 + (i + 1) / fps:.2f}s={mad[i]:.1f}" for i in sorted(top)))
