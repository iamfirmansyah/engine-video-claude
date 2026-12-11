"""SFX lembut (tanpa musik) untuk showreel/tutorial; jadwal ditulis dalam detik VO.
Salin ke proyek, isi jadwal bunyi, lalu: python build_sfx_soft.py -> assets/sfx.wav"""
import numpy as np, wave, pathlib

SR, O = 48000, 0.6
DUR = float(__import__("os").environ.get("SFX_DUR", "102.6"))
N = int(SR * DUR)
rng = np.random.default_rng(57)
out = np.zeros(N)
_rt = pathlib.Path(__file__).resolve().parent / "retime.json"
RT = __import__("json").load(open(_rt)) if _rt.exists() else [[0, 0], [1, 1]]
def M(t):  # peta waktu kata VO lama -> VO baru (artifacts/retime.py)
    for (a0, b0), (a1, b1) in zip(RT, RT[1:]):
        if t <= a1: return b0 + (t - a0) * (b1 - b0) / (a1 - a0)
    return RT[-1][1] + (t - RT[-1][0])
V = lambda t: M(t) + O


def tt(d): return np.arange(int(SR * d)) / SR


def filt(x, lo=None, hi=None, order=2):
    n = len(x); f = np.fft.rfftfreq(n, 1 / SR); H = np.ones_like(f)
    if hi: H /= np.sqrt(1 + (f / hi) ** (2 * order))
    if lo: H /= np.sqrt(1 + (lo / np.maximum(f, 1e-3)) ** (2 * order))
    return np.fft.irfft(np.fft.rfft(x) * H, n)


def soft(sig, a=0.004, r=0.01):
    n = len(sig); ia, ir = min(n, int(a * SR)), min(n, int(r * SR))
    env = np.ones(n)
    if ia: env[:ia] = np.sin(np.linspace(0, np.pi / 2, ia)) ** 2
    if ir: env[-ir:] *= np.cos(np.linspace(0, np.pi / 2, ir)) ** 2
    return sig * env


def brown(n):
    x = np.cumsum(rng.standard_normal(n)); x -= np.linspace(x[0], x[-1], n)
    return x / (np.abs(x).max() + 1e-9)


def put(at, sig, g=1.0):
    i = int(at * SR); j = min(N, i + len(sig))
    if 0 <= i < N: out[i:j] += g * sig[: j - i]


def tock(f=760, d=0.07):
    t = tt(d); s = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t)
    return soft(s * np.exp(-t * 70), 0.002, 0.01)


def bloop(f0=380, f1=720, d=0.11):
    t = tt(d); f = f0 + (f1 - f0) * (1 - np.exp(-t * 40))
    return soft(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 30), 0.004, 0.02)


def key(d=0.018):
    t = tt(d); s = filt(rng.standard_normal(len(t)), 1500, 4000) * np.exp(-t * 320)
    return soft(s / (np.abs(s).max() + 1e-9), 0.0015, 0.004)


def whoosh(d=0.4, peak=0.55, lo=250, hi=2600):
    t = tt(d); x = t / d
    env = np.where(x < peak, np.sin(np.pi / 2 * x / peak) ** 2, np.cos(np.pi / 2 * (x - peak) / (1 - peak)) ** 2)
    n = filt(brown(len(t)), lo, min(hi, 2600))  # tanpa white noise: desis terdengar seperti noise
    return soft(n / (np.abs(n).max() + 1e-9) * env, 0.01, 0.02)


def shimmer(d=0.45):
    t = tt(d); s = sum(np.sin(2 * np.pi * f * t + i) for i, f in enumerate([2093, 2637, 3136, 3951]))
    return soft(s / 4 * np.sin(np.pi * np.minimum(t / d, 1)) ** 2, 0.02, 0.05)


def riser(d=0.8):
    t = tt(d); x = t / d
    n = filt(brown(len(t)), 200, 1800) * x ** 2
    tone = np.sin(2 * np.pi * np.cumsum(220 + 220 * x) / SR) * 0.15 * x ** 2
    return soft(n / (np.abs(n).max() + 1e-9) * 0.8 + tone, 0.05, 0.03)


def thunk():
    t = tt(0.16); f = 180 * np.exp(-t * 6) + 90
    return soft(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 26), 0.003, 0.02)


W = lambda d=0.4, pk=0.45, lo=300, hi=5000: 0.55 * whoosh(d, pk, lo, hi)
typing = lambda a, d, n: [put(a + i * d / n + (rng.random() - 0.5) * 0.012, key(), 0.04) for i in range(n)]

# ---- ambience kamar tipis (bukan musik) ----
bed = filt(brown(N), 60, 350) * 0.4 + filt(rng.standard_normal(N), 3000, 9000) * 0.04
tb = np.arange(N) / SR
# ambience dimatikan: terdengar sebagai noise di HP

# pergantian adegan (lihat jadwal v4 di bawah)
# ---- jadwal v4 (dunia + kamera + maskot) ----
# geser kamera
for t in (6.4, 10.45, 13.2, 15.05, 21.35, 22.0, 23.7, 25.5, 26.9, 30.15, 33.35, 50.7, 56.0, 65.9, 71.5, 74.85, 78.3, 84.0, 87.9):
    put(V(t), W(0.5, 0.45, 300, 5000), 0.28)
for t in (36.35, 38.76, 41.8, 44.2, 46.68): put(V(t) - 0.45, W(0.45, 0.45, 350, 5500), 0.24)
put(V(90.5), W(1.5, 0.5, 150, 2500), 0.3)
# hentakan angka / stempel
for t in (7.5, 10.75, 15.3, 21.6, 33.65, 35.68, 56.3, 73.83, 75.1, 75.87, 84.3, 8.6, 28.32, 28.9):
    put(V(t) + 0.28, thunk(), 0.36)
# hook
put(0.05, W(0.7, 0.4, 250, 4000), 0.3)
for i in range(3): put(0.1 + i * 0.1, bloop(300 + i * 70, 620, 0.1), 0.16)
for i in range(3): put(V(3.5) + i * 0.12, tock(520 - i * 60, 0.05), 0.16)
put(V(5.1), W(0.5, 0.6, 600, 6000), 0.14)
# maskot loncat
for t in (5.7, 12.95, 28.9, 35.7, 55.0, 57.3, 73.9, 76.0, 82.5, 86.75, 95.6, 96.5, 97.4):
    put(V(t), bloop(260, 520, 0.14), 0.2)
# klik kursor
for t in (22.46, 24.1, 24.67, 25.64, 26.08, 26.55, 31.58, 96.36, 97.25): put(V(t), tock(1100, 0.04), 0.24)
# ketikan
typing(V(16.76), 0.6, 8); typing(V(52.6), 1.3, 20); typing(V(61.5), 4.0, 64)
put(V(65.65), tock(1000, 0.05), 0.24)
# langkah 1-3
put(V(11.24), riser(1.7), 0.06); put(V(12.95), bloop(500, 1000, 0.1), 0.22)
put(V(14.4), W(0.25, 0.5, 600, 7000), 0.16); put(V(14.6), W(0.25, 0.5, 600, 7000), 0.16); put(V(14.75), bloop(380, 760, 0.1), 0.2)
put(V(16.31), bloop(380, 760, 0.12), 0.26)
for i in range(4): put(V(18.45) + i * 0.3, bloop(500 + i * 60, 900, 0.07), 0.16)
put(V(24.15), bloop(600, 900, 0.07), 0.14); put(V(25.7), bloop(500, 850, 0.08), 0.16)
for i in range(3): put(V(27.0) + i * 0.6, tock(1700, 0.025), 0.1)
put(V(32.05), bloop(420, 820, 0.12), 0.26)
# langkah 4
for i in range(5): put(V(33.7) + i * 0.08, bloop(300 + i * 40, 520, 0.08), 0.1)
for t in (36.35, 38.76, 41.8, 44.2, 46.68): put(V(t) - 0.1, W(0.4, 0.5, 600, 6000), 0.14); put(V(t) + 0.3, bloop(420, 900, 0.1), 0.22)
for i in range(5): put(V(54.25) + i * 0.1, tock(1600 + i * 100, 0.025), 0.12)
put(V(54.92), shimmer(0.5), 0.1)
# langkah 5
for t in (66.2, 67.24, 68.15, 68.72, 69.31): put(V(t), bloop(380, 760, 0.1), 0.22)
put(V(68.4), W(0.3, 0.4, 500, 6000), 0.12)
for t in (67.24, 69.31, 69.68, 70.92, 73.83): put(V(t), tock(1800, 0.025), 0.1)
for i in range(5): put(V(72.05) + i * 0.45, bloop(600, 1100, 0.07), 0.16)
# bonus
put(V(75.3), W(1.2, 0.3, 200, 2500), 0.2); put(V(75.6), shimmer(0.7), 0.1)
put(V(79.34), W(0.5, 0.6, 600, 6000), 0.12); put(V(80.16), bloop(480, 900, 0.1), 0.26)
put(V(82.2), W(0.3, 0.5, 400, 5000), 0.16); put(V(82.45), bloop(400, 900, 0.12), 0.26); put(V(82.87), bloop(380, 760, 0.1), 0.2)
# langkah 6
put(V(85.07), riser(1.6), 0.07); put(V(86.7), bloop(400, 900, 0.14), 0.28); put(V(86.72), shimmer(0.5), 0.12)
for i in range(3): put(V(88.6) + i * 0.12 + 0.2, thunk(), 0.26)
# payoff + CTA
put(V(90.9), riser(1.4), 0.07); put(V(94.15), shimmer(0.7), 0.12)
put(V(95.9), W(0.5, 0.4, 300, 4500), 0.24); put(V(96.42), bloop(450, 900, 0.1), 0.24); put(V(97.3), bloop(520, 1000, 0.1), 0.24); put(V(97.35), shimmer(0.5), 0.1)


# ---- v5: gelembung bicara maskot, langkah kaki, punch ----
SAY = [1.6, 3.7, 5.75, 7.9, 11.3, 13.45, 15.4, 18.5, 22.0, 24.7, 26.1, 27.1, 28.35, 30.35, 33.75, 35.7, 36.6, 39.0, 41.9, 44.3, 46.9,
       51.0, 52.6, 54.95, 56.35, 58.3, 61.0, 63.5, 66.35, 68.8, 71.8, 73.9, 75.4, 76.9, 78.6, 80.2, 82.45, 84.35, 86.75, 88.2, 90.75, 92.4, 96.4, 97.3, 98.6]
put(0.8, bloop(700, 1200, 0.06), 0.12)
for t in SAY: put(V(t), bloop(700, 1250, 0.06), 0.11)
for a, d in ((0.25, 0.45), (V(65.6), 0.6), (V(74.8), 0.55), (V(95.7), 0.5)):
    for k in range(int(d / 0.09)): put(a + k * 0.09, tock(260 + (k % 2) * 40, 0.03), 0.07)
for t in (5.6, 44.3, 56.4, 75.9): put(V(t), W(0.4, 0.5, 600, 7000), 0.12)
for t in (1.71, 2.57, 5.02, 6.61, 9.67, 16.31, 18.36, 20.07, 24.67, 26.08, 32.05, 49.41, 53.93, 57.32, 59.94, 64.03, 66.2, 68.15, 69.68, 70.92, 77.05, 79.34, 81.63, 82.4, 85.07, 88.74, 89.92, 91.42, 95.65, 99.68):
    put(V(t), tock(140, 0.09), 0.18)

# ---- reverb pendek + master ----
ir_t = tt(0.7); ir = filt(rng.standard_normal(len(ir_t)), 200, 5000) * np.exp(-ir_t / 0.18)
ir /= np.sqrt((ir ** 2).sum())
L = 1 << int(np.ceil(np.log2(N + len(ir))))
wet = np.fft.irfft(np.fft.rfft(out, L) * np.fft.rfft(ir, L), L)[:N]
mix = filt(out + 0.22 * wet, 30, 12000)
mix = np.tanh(mix / (np.abs(mix).max() + 1e-9) * 1.3) / np.tanh(1.3) * 0.89
assert np.isfinite(mix).all() and len(mix) == N
p = pathlib.Path(__file__).resolve().parents[1] / "room" / "assets" / "sfx.wav"
with wave.open(str(p), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
print("ok", p)
