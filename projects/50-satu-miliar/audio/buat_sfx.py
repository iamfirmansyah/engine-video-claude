"""Sound design Ep 50 "Satu Miliar, Tujuh Hari": ambience + SFX sintetis (tanpa musik, tanpa unduhan), lalu mix dengan
VO -> video/assets/mix.wav.

    python3 buat_sfx.py       (dari folder audio/)

Waktu adegan & kata dibaca dari ../vo/waktu.json (hasil vo/rakit.mjs); ketukan dibaca dari video/naskah.js (sama dengan
TOK TOK di layar). Lapisan mengikuti tabel E naskah_v1.md:
siang (hari 0–2): dengung ruangan + lalu lintas jauh; notif bank, kartu, bip gelang hijau, langkah telanjang kaki, saldo
ditarik, bel antar makanan, pesan grup, riuh pesta dari speaker HP.
malam (hari 3, 02.00): hujan + kulkas, detak jam, tiga ketukan (sedang, bukan jumpscare), lubang intip, klik gagang,
bip gelang merah seirama kedip lampu (4 Hz, nyala tiap 0,5 dtk), detak jantung pelan, pintu berderit (pilihan A),
dentum rendah lembut saat layar terbelah, tiga ketukan pelan di akhir (pilihan B). Acak memakai seed tetap.
"""
import json
import re
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 44100
W = json.load(open("../vo/waktu.json"))
TOTAL = W["total"]
N = int(round(TOTAL * SR))
A = {b["i"]: b for b in W["adegan"]}
T0 = {i: b["t0"] for i, b in A.items()}
DUR = {i: b["dur"] for i, b in A.items()}
T1 = {i: T0[i] + DUR[i] for i in T0}
rng = np.random.default_rng(50)
tt = np.arange(N) / SR

naskah = open("../video/naskah.js").read()
baris = [l for l in naskah.splitlines() if l.strip().startswith("{")]
KETUKAN = {}
for i, l in enumerate(baris):
    m = re.search(r'"ketukan":\[([^\]]*)\]', l)
    if m:
        KETUKAN[i] = [float(x) for x in m.group(1).split(",")]


def kata(i, j):
    return T0[i] + A[i]["waktu"][j]


def potong(i, j, cad):
    """Waktu pergantian sudut di kit: kKata = (waktu[j] - 0.06) / dur."""
    w = A[i]["waktu"]
    return T0[i] + (w[j] - 0.06 if w else cad * DUR[i])


def db(x):
    return 10 ** (x / 20)


def env(pts):
    xs, ys = zip(*pts)
    return np.interp(tt, xs, ys)


def filt(x, kind, f, order=4):
    return signal.sosfilt(signal.butter(order, f, btype=kind, fs=SR, output="sos"), x)


def norm_rms(x):
    return x / (np.sqrt(np.mean(x**2)) + 1e-12)


def puncak1(x):
    return x / (np.max(np.abs(x)) + 1e-12)


def taruh(buf, sig, t, g=1.0):
    i = int(round(t * SR))
    if i >= len(buf) or i + len(sig) <= 0:
        return
    a = max(0, -i)
    j = min(len(buf), i + len(sig))
    buf[max(i, 0):j] += sig[a: j - i] * g


def noise(n):
    return rng.standard_normal(n)


def coklat(n):
    return filt(np.cumsum(noise(n)), "highpass", 20, 2)


def tw(d):
    return np.arange(int(d * SR)) / SR


# ---------------------------------------------------------------- bunyi dasar
def ting(f0=2600, d=0.35):
    t = tw(d)
    x = sum(a * np.sin(2 * np.pi * f0 * r * t) * np.exp(-t * k) for r, a, k in [(1, 1, 14), (1.58, 0.5, 18), (2.27, 0.3, 24)])
    x[: int(0.002 * SR)] *= np.linspace(0, 1, int(0.002 * SR))
    return puncak1(x)


def bip(f0=2900, d=0.07):
    t = tw(d)
    x = np.sin(2 * np.pi * f0 * t) * np.minimum(1, t / 0.004) * np.minimum(1, (d - t) / 0.01)
    return puncak1(x)


def ketuk_pintu(berat=1.0):
    """Ketukan buku jari di pintu kayu: dentum badan pintu + klik."""
    t = tw(0.32)
    badan = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * k) for f, a, k in [(165, 1.0, 22), (240, 0.6, 30), (410, 0.35, 45)])
    klik = filt(noise(len(t)), "bandpass", [700, 3500], 2) * np.exp(-t * 160)
    x = badan * berat + klik * 0.9
    x[: int(0.001 * SR)] *= np.linspace(0, 1, int(0.001 * SR))
    return puncak1(x)


def gesek(d, lo=1000, hi=3200):
    n = int(d * SR)
    return puncak1(filt(noise(n), "bandpass", [lo, hi], 2) * np.hanning(n))


def langkah_kaki():
    t = tw(0.16)
    x = filt(noise(len(t)), "bandpass", [250, 1600], 2) * np.exp(-t * 45) + 0.6 * np.sin(2 * np.pi * 90 * t) * np.exp(-t * 35)
    return puncak1(x)


def klik_logam():
    t = tw(0.12)
    x = filt(noise(len(t)), "bandpass", [2500, 7000], 2) * np.exp(-t * 120) + 0.5 * np.sin(2 * np.pi * 1900 * t) * np.exp(-t * 80)
    return puncak1(x)


def derit(d=0.9):
    t = tw(d)
    f = 520 + 160 * np.sin(2 * np.pi * 1.3 * t) + 90 * t
    x = signal.sawtooth(2 * np.pi * np.cumsum(f) / SR) * (0.5 + 0.5 * np.sin(2 * np.pi * 23 * t) ** 2)
    x = filt(x, "bandpass", [400, 2600], 2) * np.hanning(len(t))
    return puncak1(x)


def dentum(d=1.6):
    t = tw(d)
    x = np.sin(2 * np.pi * (48 + 10 * np.exp(-t * 6)) * t) * np.exp(-t * 2.4) * np.minimum(1, t / 0.01)
    return puncak1(x)


def jantung():
    t = tw(0.42)
    def dug(f, k):
        return np.sin(2 * np.pi * f * t) * np.exp(-t * k) * np.minimum(1, t / 0.006)
    x = dug(55, 18)
    x2 = np.zeros_like(x)
    off = int(0.17 * SR)
    x2[off:] = dug(50, 22)[: len(x) - off] * 0.7
    return puncak1(filt(x + x2, "lowpass", 180, 2))


def pop(f0=900):
    t = tw(0.09)
    f = f0 + 700 * t / 0.09
    return puncak1(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 45))


LAP = {}

# ---------------------------------------------------------------- A. ambience
T_MALAM = T0[6]
siang = env([(0, 1), (T_MALAM - 0.01, 1), (T_MALAM, 0), (TOTAL, 0)])
malam = 1 - siang
ruang = norm_rms(filt(coklat(N), "lowpass", 300)) * db(-46)
lalin = norm_rms(filt(coklat(N), "lowpass", 520)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.09 * tt)) * db(-41)
hujan = norm_rms(filt(noise(N), "bandpass", [900, 6500], 2)) * (0.85 + 0.15 * np.sin(2 * np.pi * 0.17 * tt))
tetes = np.zeros(N)
for _ in range(int(TOTAL * 9)):
    tp = rng.uniform(0, TOTAL)
    t = tw(0.03)
    taruh(tetes, np.sin(2 * np.pi * rng.uniform(1800, 4200) * t) * np.exp(-t * 160), tp, rng.uniform(0.2, 1.0))
hujan = hujan * db(-39) + norm_rms(tetes) * db(-45)
kulkas = (np.sin(2 * np.pi * 50 * tt) + 0.5 * np.sin(2 * np.pi * 100 * tt)) * db(-50)
LAP["ambience"] = (ruang + lalin) * siang + (ruang * 0.8 + hujan + kulkas) * malam

# riuh pesta dari speaker HP selama video call (tanpa musik): bisik ramai disaring seperti speaker kecil
murmur = norm_rms(filt(noise(N), "bandpass", [350, 2800], 2)) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 2.7 * tt) * np.sin(2 * np.pi * 1.1 * tt + 0.7)))
v1 = potong(5, 4, 0.45)
LAP["pesta"] = murmur * env([(0, 0), (T0[5], 0), (T0[5] + 0.15, 1), (v1, 1), (v1 + 0.05, 0.55), (T1[5] - 0.2, 0.55), (T1[5], 0), (TOTAL, 0)]) * db(-34)

# ---------------------------------------------------------------- B. SFX
sfx = np.zeros(N)
taruh(sfx, ting(2600, 0.3), 0.04, db(-15))  # notif bank
taruh(sfx, ting(3300, 0.4), 0.17, db(-17))
taruh(sfx, gesek(0.32, 2200, 7000), T0[1] + 0.02, db(-30))  # kartu di meja
taruh(sfx, bip(2300, 0.09), kata(2, 0) + 0.05, db(-27))  # gelang hijau
taruh(sfx, langkah_kaki(), kata(2, 6), db(-24))  # "langkah"
taruh(sfx, bip(700, 0.12), kata(2, 10), db(-21))  # "ditarik": saldo ditarik
taruh(sfx, bip(440, 0.2), kata(2, 10) + 0.14, db(-21))
taruh(sfx, ting(1320, 0.6), kata(3, 5), db(-25))  # bel antar makanan: "ting-tung"
taruh(sfx, ting(1050, 0.8), kata(3, 5) + 0.32, db(-25))
taruh(sfx, gesek(0.5, 1500, 6000), kata(3, 5) + 0.9, db(-31))  # kantong plastik
taruh(sfx, pop(1100), kata(4, 5) - 0.05, db(-24))  # pesan terkirim
for k in range(5):  # Ibu mengetik
    taruh(sfx, klik_logam(), kata(4, 8) + 0.15 + k * 0.16, db(-40))
taruh(sfx, pop(700), kata(4, 10) + 0.45, db(-22))  # balasan Ibu
# detak jam dinding di sudut jam 02.00
for k in range(4):
    tp = T0[6] + 0.25 + k
    if tp < potong(6, 5, 0.6):
        taruh(sfx, filt(klik_logam(), "lowpass", 4000), tp, db(-27))
# ketukan (sama dengan TOK TOK di layar)
for tk in KETUKAN.get(7, []):
    taruh(sfx, ketuk_pintu(1.0), T0[7] + tk, db(-12))
for tk in KETUKAN.get(13, []):
    taruh(sfx, filt(ketuk_pintu(0.8), "lowpass", 1800), T0[13] + tk, db(-19))
taruh(sfx, filt(gesek(0.45, 200, 1200), "lowpass", 900), T0[9], db(-30))  # mata ke lubang intip
T_GAGANG = T0[11] + 0.35
taruh(sfx, klik_logam(), T_GAGANG, db(-25))  # tangan menekan gagang
taruh(sfx, filt(derit(0.35), "lowpass", 2500), T_GAGANG + 0.05, db(-33))
# bip gelang merah seirama kedip (kit: nyala saat floor(t*4) genap -> mulai tiap 0,5 dtk)
B0, B1 = potong(11, 5, 0.5), T0[13] + 0.6
k = int(np.ceil(B0 * 2))
while k / 2 < B1:
    tp = k / 2
    g = db(-23) if tp < potong(12, 3, 0.45) else db(-28)
    g *= min(1.0, (B1 - tp) / 0.6)
    taruh(sfx, bip(2900, 0.07), tp, g)
    k += 1
# detak jantung pelan dari tangan di gagang sampai layar terbelah
T_BELAH = potong(13, 2, 0.38)
tp, laju = T0[11], 0.86
while tp < T_BELAH:
    taruh(sfx, jantung(), tp, db(-27) * min(1, (tp - T0[11]) / 1.5 + 0.4))
    tp += laju
    laju = max(0.62, laju - 0.012)
taruh(sfx, derit(0.9), T0[13] + 0.02, db(-27))  # pintu terbuka (pilihan A)
taruh(sfx, dentum(1.8), T_BELAH, db(-15))  # layar terbelah
LAP["sfx"] = sfx

# ---------------------------------------------------------------- susun
sr_vo, vo = wavfile.read("../video/assets/vo.wav")
vo = vo.astype(np.float64) / 32768.0
if vo.ndim > 1:
    vo = vo.mean(axis=1)
vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]

# ducking ambience di bawah VO -4 dB; SFX tidak di-duck
vo_env = np.sqrt(np.convolve(vo**2, np.ones(2205) / 2205, mode="same"))
aktif = np.convolve((vo_env > db(-40)).astype(float), np.ones(8820) / 8820, mode="same")
duk = 1 - (1 - db(-4)) * np.clip(aktif * 1.5, 0, 1)
bed = (LAP["ambience"] + LAP["pesta"]) * duk + LAP["sfx"]
bed *= np.clip(tt / 0.05, 0, 1) * np.clip((TOTAL - tt) / 0.3, 0, 1)
mix = vo + bed
puncak = np.max(np.abs(mix))
if puncak > db(-1.5):
    mix *= db(-1.5) / puncak
mix *= db(-0.9)  # setara Eps 1–2: mix mono ±-17 LUFS -> MP4 stereo ±-14 LUFS
wavfile.write("bed.wav", SR, (bed / max(1e-9, np.max(np.abs(bed))) * 0.5 * 32767).astype(np.int16))
wavfile.write("../video/assets/mix.wav", SR, (mix * 32767).astype(np.int16))


def rms_db(x):
    return 20 * np.log10(np.sqrt(np.mean(x**2)) + 1e-12)


print(f"total {TOTAL:.2f} dtk, puncak mix {20*np.log10(np.max(np.abs(mix))):.1f} dBFS")
print(f"momen: malam {T_MALAM:.2f}, ketukan {[round(T0[7]+x,2) for x in KETUKAN.get(7,[])]}, gagang {T_GAGANG:.2f}, "
      f"bip {B0:.2f}-{B1:.2f}, belah {T_BELAH:.2f}, ketukan akhir {[round(T0[13]+x,2) for x in KETUKAN.get(13,[])]}")
for k_, v in LAP.items():
    print(f"  {k_:10s} RMS {rms_db(v):6.1f} dBFS")
print("detik  VO    bed   selisih")
for s in range(int(TOTAL)):
    a, b = s * SR, (s + 1) * SR
    v, d = rms_db(vo[a:b]), rms_db(bed[a:b])
    print(f"{s:4d} {v:6.1f} {d:6.1f} {v - d:6.1f}{'  ⚠' if v > -40 and v - d < 10 else ''}")
