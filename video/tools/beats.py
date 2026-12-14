"""Beat grid for a music bed: tempo, beats, downbeat guess, loudness per section. Writes <bed>.beats.json."""
import json, sys
import numpy as np
import librosa

path = sys.argv[1]
y, sr = librosa.load(path, sr=22050, mono=True)
tempo, beats = librosa.beat.beat_track(y=y, sr=sr, units="time", start_bpm=100)
onset = librosa.onset.onset_strength(y=y, sr=sr)
times = librosa.times_like(onset, sr=sr)
# downbeat phase: pick the phase (0..3) whose beats carry the most low-frequency energy
S = np.abs(librosa.stft(y, n_fft=2048, hop_length=512))
low = S[: int(150 / (sr / 2048))].sum(0)
lt = librosa.frames_to_time(np.arange(low.shape[0]), sr=sr, hop_length=512)
energy = np.interp(beats, lt, low)
phase = int(np.argmax([energy[p::4].mean() for p in range(4)]))
downbeats = beats[phase::4]
rms = librosa.feature.rms(y=y)[0]
rt = librosa.times_like(rms, sr=sr)
env = [[round(float(t), 1), round(float(20 * np.log10(r + 1e-9)), 1)] for t, r in zip(rt[::43], rms[::43])]
out = {"tempo": float(np.atleast_1d(tempo)[0]), "beats": [round(float(b), 3) for b in beats], "downbeats": [round(float(b), 3) for b in downbeats], "rms_db_per_s": env}
json.dump(out, open(path.rsplit(".", 1)[0] + ".beats.json", "w"))
print("tempo", round(out["tempo"], 2), "beats", len(beats), "first downbeats", out["downbeats"][:6])
print("rms dB per ~1s:", " ".join(f"{t:.0f}:{d:.0f}" for t, d in env[::2]))
