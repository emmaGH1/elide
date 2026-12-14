"""Swap only the word "Elide" in the approved voice takes for the respelled take ("EE-lide", pronunciation B).

Cuts sit at the quietest 5 ms inside the gaps around the word, the new word is level-matched to the old one,
time-stretched (rubberband, pitch kept) to the old word's exact length when the word sits mid-sentence,
and joined with 12 ms equal-power crossfades. Lengths and every later word time stay as they were,
except where noted per target.

Usage: python video/tools/splice.py <old_voice_dir> <new_take_dir> <out_dir>
"""
import json, subprocess, sys, os
import numpy as np
import soundfile as sf

SR = 44100
OLD, NEW, OUT = sys.argv[1:4]
os.makedirs(OUT, exist_ok=True)


def load(p):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


def spans(dirname, para, word):
    j = json.load(open(f"{dirname}/{para}.alignment.json"))
    a, t = j["alignment"], j["text"]
    st, en = a["character_start_times_seconds"], a["character_end_times_seconds"]
    out, i = [], t.find(word)
    while i >= 0:
        e = i + len(word)
        prev_end = en[i - 2] if i >= 2 else None
        next_st = st[e + 1] if e + 1 < len(st) else None
        out.append((st[i], en[e - 1], prev_end, next_st))
        i = t.find(word, e)
    return out, en[-1]


def quietest(x, lo, hi):
    lo, hi = max(0, int(lo * SR)), min(len(x), int(hi * SR))
    win = int(0.005 * SR)
    if hi - lo <= win:
        return lo
    e = np.convolve(x[lo:hi] ** 2, np.ones(win), "valid")
    return lo + int(np.argmin(e)) + win // 2


def cuts(x, sp, total):
    ws, we, pe, ns = sp
    a = 0 if pe is None or ws < 0.02 else quietest(x, pe - 0.02, ws + 0.02)
    b = len(x) if ns is None else quietest(x, we - 0.02, ns + 0.02)
    return a, b


def stretch(seg, n):
    if abs(len(seg) - n) < 0.002 * SR:
        return seg[:n] if len(seg) >= n else np.pad(seg, (0, n - len(seg)))
    tempo = len(seg) / n
    p = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                        "-af", f"rubberband=tempo={tempo:.5f}:pitchq=quality:formant=preserved",
                        "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], input=seg.tobytes(), capture_output=True, check=True)
    y = np.frombuffer(p.stdout, dtype=np.float32).copy()
    return y[:n] if len(y) >= n else np.pad(y, (0, n - len(y)))


def roomtone(x, n):
    win = int(0.1 * SR)
    e = np.convolve(x ** 2, np.ones(win), "valid")
    i = int(np.argmin(e))
    q = x[i:i + win]
    return np.resize(q, n) * 0.8


def rms(x):
    v = x[np.abs(x) > 0.01]
    return float(np.sqrt(np.mean(v ** 2))) if len(v) else 1e-6


XF = int(0.012 * SR)


def join(parts, xf=XF):
    out = parts[0]
    for p in parts[1:]:
        if len(out) < xf or len(p) < xf:
            out = np.concatenate([out, p]); continue
        t = np.linspace(0, np.pi / 2, xf)
        mid = out[-xf:] * np.cos(t) + p[:xf] * np.sin(t)
        out = np.concatenate([out[:-xf], mid, p[xf:]])
    return out


report = {}
for para in ["p1", "p2", "p6", "p8"]:
    old, new = load(f"{OLD}/{para}.mp3"), load(f"{NEW}/{para}.mp3")
    osp, otot = spans(OLD, para, "Elide")
    if para == "p8":  # "Elide is live now at elide-sec ..."
        osp += spans(OLD, para, "elide")[0]
    nsp, ntot = spans(NEW, para, "Ee-lide")
    assert len(osp) == len(nsp), (para, osp, nsp)
    pieces, pos, notes = [], 0, []
    for k, (o, n) in enumerate(zip(osp, nsp)):
        oa, ob = cuts(old, o, otot)
        na, nb = cuts(new, n, ntot)
        seg = new[na:nb]
        seg = seg * (rms(old[oa:ob]) / rms(seg))
        mid_sentence = o[3] is not None and o[2] is not None and o[0] >= 0.02
        if mid_sentence:
            need = (ob - oa) - len(seg)
            tail = old[ob - need:ob] if need > 0 else None
            if need > 0.04 * SR and tail is not None and rms(tail) < 0.02 and np.abs(tail).max() < 0.05:
                seg = np.concatenate([seg, tail])  # the old take paused here: keep its pause, don't slow the word
            elif len(seg) / (ob - oa) < 0.88:
                # the old word was slower: slow the new one by at most 12 % and give the rest back as a pause before it
                target = int(len(seg) / 0.88)
                seg = np.concatenate([roomtone(old, (ob - oa) - target), stretch(seg, target)])
            else:
                seg = stretch(seg, ob - oa)
        xf = XF if oa > 0 else 0  # the crossfade overlaps by XF: lend the old take XF samples on each side so nothing after moves
        pieces += [old[pos:oa + xf], seg]
        notes.append(dict(old_cut=[round(oa / SR, 3), round(ob / SR, 3)], new_cut=[round(na / SR, 3), round(nb / SR, 3)],
                          stretch=round((nb - na) / (ob - oa), 3) if mid_sentence else None, delta=round((len(seg) - (ob - oa)) / SR, 3)))
        pos = ob - XF if ob < len(old) else ob
    pieces.append(old[pos:])
    y = join(pieces)
    sf.write(f"{OUT}/{para}.wav", y, SR, subtype="FLOAT")
    report[para] = dict(old_len=round(len(old) / SR, 3), new_len=round(len(y) / SR, 3), words=notes)
print(json.dumps(report, indent=1))
