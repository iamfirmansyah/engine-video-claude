"""Sound design Eps 2 "Jangan Lewat Jembatan": ambience + SFX sintetis (tanpa musik, tanpa unduhan) + isak Sari,
lalu mix dengan VO -> video-eps2/assets/mix.wav.

    python3 buat_sfx_eps2.py       (dari folder audio/)

Waktu shot, klip & kata dibaca dari ../vo-eps2/waktu.json (hasil vo-eps2/rakit.mjs). Lapisan mengikuti tabel E naskah
eps2_naskah_v1.md: sungai di jembatan; pangkalan (bohlam, dua ojek pergi, rolling door, detak jam sampai 00.00); tetes air
di jok; sawah (motor, kodok, jangkrik) yang berhenti di "meninggal"; hening di pertigaan (mesin langsam saja); tiga belokan;
isak yang naik di jembatan; mesin putus di "kosong". Tanpa stinger keras. Acak memakai seed tetap.
"""
import json
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 44100
W = json.load(open("../vo-eps2/waktu.json"))
TOTAL = W["total"]
N = int(round(TOTAL * SR))
T0 = {b["s"]: b["t0"] for b in W["shot"]}
DUR = {b["s"]: b["dur"] for b in W["shot"]}
T1 = {s: T0[s] + DUR[s] for s in T0}
KATA = {b["s"]: b["waktu"] for b in W["shot"]}
rng = np.random.default_rng(218)
tt = np.arange(N) / SR


def kata(s, i):
    """Waktu absolut kata ke-i shot s."""
    return T0[s] + KATA[s][i]


# momen kunci
T_MENINGGAL = kata(16, 3)  # "meninggal di sana": jangkrik & kodok berhenti
T_HENTI_PERTIGAAN = T0[13] + 1.6  # motor berhenti (zPertigaan di kit)
T_JAM00 = T0[7] + 0.72 * DUR[7]  # jam pos 00.00
T_PINTU = (T0[6] + 0.42 * DUR[6], T0[6] + 0.92 * DUR[6])  # rolling door turun
T_KEDIP = (T0[8] + 0.27 * DUR[8], T0[8] + 0.36 * DUR[8])  # lampu berkedip, Sari muncul (k .33)
T_SARI = T0[8] + 0.33 * DUR[8]
T_HENTI_JEMBATAN = T0[22] + 0.75 * DUR[22]
T_KOSONG = kata(28, len(KATA[28]) - 1)  # mesin putus
T_MULAI_ISAK = kata(23, 5) - 0.05  # "mulai menangis"


def db(x):
    return 10 ** (x / 20)


def env(pts):
    xs, ys = zip(*pts)
    return np.interp(tt, xs, ys)


def sos(kind, f, order=4):
    return signal.butter(order, f, btype=kind, fs=SR, output="sos")


def filt(x, kind, f, order=4):
    return signal.sosfilt(sos(kind, f, order), x)


def norm_rms(x):
    return x / (np.sqrt(np.mean(x**2)) + 1e-12)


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


LAP = {}

# ---------------------------------------------------------------- A. jangkrik & kodok (berhenti di "meninggal")
def jangkrik():
    out = np.zeros(N)
    lp = int(0.011 * SR)
    w = np.hanning(lp)
    for c in range(7):
        fc, amp = rng.uniform(3900, 5300), rng.uniform(0.35, 1.0)
        t, npulsa, jarak = rng.uniform(0, 0.8), rng.integers(3, 6), rng.uniform(0.45, 0.95)
        while t < TOTAL:
            for k in range(npulsa):
                tp = t + k * 0.034
                i = int(tp * SR)
                if i + lp >= N:
                    break
                out[i: i + lp] += np.sin(2 * np.pi * fc * (np.arange(lp) / SR + tp)) * w * amp
            t += jarak * rng.uniform(0.85, 1.15)
    e = env([
        (0, 0.75), (T0[3] - 0.005, 0.75), (T0[3], 0.35), (T0[4] - 0.005, 0.35), (T0[4], 0.7), (T1[10] - 0.005, 0.7),
        (T0[11], 0.95), (T_MENINGGAL - 0.02, 0.95), (T_MENINGGAL + 0.06, 0.0), (TOTAL, 0.0),
    ])
    return norm_rms(out) * e * db(-36)


def kodok():
    out = np.zeros(N)
    for c in range(5):
        f0, amp, laju = rng.uniform(380, 820), rng.uniform(0.4, 1.0), rng.uniform(28, 42)
        t = T0[11] + rng.uniform(0, 1.2)
        while t < T_MENINGGAL + 0.5:
            d = rng.uniform(0.18, 0.4)
            n = int(d * SR)
            x = np.arange(n) / SR
            puls = (0.5 + 0.5 * np.sin(2 * np.pi * laju * x)) ** 3
            sig = np.sin(2 * np.pi * f0 * x * (1 + 0.04 * x / d)) * puls
            sig *= np.minimum(1, x / 0.012) * np.exp(-x * 3.5)
            taruh(out, sig * amp, t)
            t += rng.uniform(0.7, 2.4)
    out = filt(out, "lowpass", 2200)
    e = env([(0, 0), (T0[11] - 0.005, 0), (T0[11], 1.0), (T0[12] - 0.005, 1.0), (T0[12], 0.6),
             (T_MENINGGAL - 0.02, 0.6), (T_MENINGGAL + 0.06, 0.0), (TOTAL, 0.0)])
    return norm_rms(out) * e * db(-40)


# ---------------------------------------------------------------- B. angin
def angin():
    dasar = norm_rms(filt(coklat(N), "lowpass", 650)) * (0.65 + 0.35 * np.sin(2 * np.pi * 0.07 * tt + 1.3) * np.sin(2 * np.pi * 0.13 * tt))
    laju = norm_rms(filt(noise(N), "bandpass", [350, 2200], 2)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.21 * tt))
    e1 = env([
        (0, 0.45), (T0[3] - 0.005, 0.45), (T0[3], 0.08), (T0[4] - 0.005, 0.08), (T0[4], 0.3), (T1[10] - 0.005, 0.3),
        (T0[11], 0.8), (T0[12] - 0.005, 0.8), (T0[12], 0.5), (T0[17] - 0.005, 0.5), (T0[17], 0.0), (T0[18] - 0.005, 0.0),
        (T0[18], 0.45), (T0[22] - 0.005, 0.5), (T0[22], 0.35), (T0[26] - 0.005, 0.35), (T0[26], 0.05),
        (T0[27] - 0.005, 0.05), (T0[27], 0.25), (TOTAL, 0.2),
    ])
    e2 = env([
        (0, 0.0), (T0[2] - 0.005, 0.0), (T0[2], 0.55), (T0[3] - 0.005, 0.55), (T0[3], 0.0), (T0[11] - 0.005, 0.0),
        (T0[11], 0.9), (T0[12] - 0.005, 0.9), (T0[12], 0.4), (T_HENTI_PERTIGAAN, 0.0), (T0[18] + 0.6, 0.0),
        (T1[18], 0.6), (T1[19] - 0.005, 0.6), (T0[22], 0.3), (T_HENTI_JEMBATAN, 0.0), (TOTAL, 0.0),
    ])
    return dasar * e1 * db(-35) + laju * e2 * db(-39)


# ---------------------------------------------------------------- C. sungai di bawah jembatan
def sungai():
    gemuruh = norm_rms(filt(coklat(N), "lowpass", 420)) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.11 * tt))
    desis = norm_rms(filt(noise(N), "bandpass", [700, 2600], 2)) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 0.37 * tt + 0.4)))
    gelembung = np.zeros(N)
    t = 0.0
    while t < TOTAL:
        d = rng.uniform(0.03, 0.08)
        n = int(d * SR)
        x = np.arange(n) / SR
        f = rng.uniform(320, 1250) * (1 + 0.35 * x / d)
        g = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-x * rng.uniform(40, 90)) * rng.uniform(0.3, 1.0)
        taruh(gelembung, g, t)
        t += rng.exponential(1 / 14)
    air = gemuruh * 0.9 + desis * 0.35 + norm_rms(filt(gelembung, "lowpass", 2500)) * 0.45
    e = env([
        (0, 0.8), (T0[2] - 0.005, 0.8), (T0[2], 0.45), (T0[3] - 0.005, 0.45), (T0[3], 0.0), (T0[22] - 0.005, 0.0),
        (T0[22], 1.0), (kata(22, 6) - 0.06, 1.0), (kata(22, 6) - 0.05, 0.7), (T0[23] - 0.005, 0.7), (T0[23], 0.6),
        (T0[26] - 0.005, 0.6), (T0[26], 0.25), (T0[27] - 0.005, 0.25), (T0[27], 0.5), (T0[28], 0.55), (TOTAL, 0.6),
    ])
    return norm_rms(air) * e * db(-34)


# ---------------------------------------------------------------- D. mesin motor
def mesin(rpm, gain, kasar=0.35, lp=1400):
    """Motor bebek 4-tak: denyut pengapian (rpm/120 Hz) + napas knalpot."""
    fase = np.cumsum((rpm / 120.0) / SR)
    fr = fase - np.floor(fase)
    bunyi = np.exp(-fr * 7.0) * (0.6 + kasar * noise(N)) + 0.25 * np.sin(2 * np.pi * 2 * fase) + 0.15 * np.sin(2 * np.pi * fase)
    bunyi = filt(filt(bunyi, "lowpass", lp), "highpass", 35, 2)
    return norm_rms(bunyi) * gain


def motor_rahmat():
    d3 = DUR[19] / 3
    rpm_pts = [
        (0, 4300), (T1[3], 4300), (T0[11], 4400), (T_HENTI_PERTIGAAN - 3.0, 4400), (T_HENTI_PERTIGAAN, 1500),
        (T0[18] + 0.15, 1500), (T0[18] + 0.6, 3600), (T1[18], 4200),
    ]
    for i in range(3):  # tiga belokan: tiap potongan gas dibuka lagi
        a = T0[19] + i * d3
        rpm_pts += [(a, 3300), (a + 0.22, 4600), (a + d3 - 0.01, 4100)]
    rpm_pts += [(T0[22], 3800), (T_HENTI_JEMBATAN, 1500), (TOTAL, 1450)]
    rpm = env(rpm_pts) * (1 + 0.025 * np.sin(2 * np.pi * 0.6 * tt))
    s19 = [T0[19] + i * d3 for i in range(3)]
    g = env([
        (0, 0.25), (T1[1] - 0.01, 0.4), (T0[2], 0.6), (T1[2] - 0.01, 0.6),
        (T0[3], 0.0), (T0[3] + 0.6, 0.3), (T0[3] + 1.3, 0.38), (T1[3] - 0.01, 0.1), (T0[4], 0.0),
        (T1[10], 0.0), (T0[11], 0.3), (T1[11] - 0.01, 0.3), (T0[12], 0.45), (T1[12] - 0.01, 0.3),
        (T0[13], 0.45), (T1[15] - 0.01, 0.45), (T0[16], 0.4), (kata(16, 4) - 0.07, 0.4), (kata(16, 4) - 0.06, 0.3),
        (T1[16] - 0.01, 0.3), (T0[17], 0.35), (T1[17] - 0.01, 0.35), (T0[18], 0.4), (T1[18] - 0.01, 0.3),
        (s19[0], 0.45), (s19[1] - 0.01, 0.45), (s19[1], 0.3), (s19[2] - 0.01, 0.3), (s19[2], 0.25), (T1[19] - 0.01, 0.25),
        (T0[22], 0.25), (kata(22, 6) - 0.06, 0.3), (kata(22, 6) - 0.05, 0.4), (T1[22] - 0.01, 0.4),
        (T0[23], 0.35), (T1[25] - 0.01, 0.3), (T0[26], 0.08), (T1[26] - 0.01, 0.08), (T0[27], 0.25), (T0[28], 0.3),
        (T_KOSONG - 0.01, 0.3), (T_KOSONG + 0.03, 0.0), (TOTAL, 0.0),
    ])
    sig = mesin(rpm, 1.0)
    di_kamar = ((tt >= T0[3]) & (tt < T1[3])).astype(float)  # S3 dari dalam kamar: teredam
    sig = sig * (1 - di_kamar) + norm_rms(filt(sig, "lowpass", 380)) * di_kamar * 0.9
    return sig * g * db(-31)


def motor_pergi():
    """Shot 5: dua ojek langsam lalu pergi (k .05 & .45), terdengar redup sejak shot 4."""
    out = np.zeros(N)
    for mulai, nada in [(0.05, 1.0), (0.45, 0.93)]:
        t0 = T0[5] + mulai * DUR[5]
        rpm = env([(0, 1500 * nada), (t0, 1500 * nada), (t0 + 0.25, 3200 * nada), (t0 + 0.9, 4200 * nada), (TOTAL, 4300 * nada)])
        g = env([(0, 0), (T0[4] - 0.01, 0), (T0[4], 0.12), (t0, 0.2), (t0 + 0.4, 0.7), (t0 + 1.2, 0.4), (t0 + 2.6, 0.12),
                 (t0 + 4.2, 0.02), (t0 + 4.5, 0.0), (TOTAL, 0.0)])
        out += mesin(rpm, 1.0, kasar=0.45) * g * db(-30)
    return out


# ---------------------------------------------------------------- E. bunyi kecil
def ting(f0=2600, d=0.35, g=1.0):
    n = int(d * SR)
    t = np.arange(n) / SR
    x = sum(a * np.sin(2 * np.pi * f0 * r * t) * np.exp(-t * k) for r, a, k in [(1, 1, 14), (1.58, 0.6, 18), (2.27, 0.35, 24), (3.1, 0.2, 30)])
    x[: int(0.002 * SR)] *= np.linspace(0, 1, int(0.002 * SR))
    return x / np.max(np.abs(x)) * g


def ketuk(f0=1800, d=0.05, g=1.0, terang=1.0):
    n = int(d * SR)
    t = np.arange(n) / SR
    x = filt(noise(n), "bandpass", [1500, 5000], 2) * np.exp(-t * 900) * terang * 0.6 + np.sin(2 * np.pi * f0 * t) * np.exp(-t * 110)
    return x / np.max(np.abs(x)) * g


def tetes(g=1.0):
    n = int(0.06 * SR)
    t = np.arange(n) / SR
    f = 900 + 1700 * t / 0.06
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 70)
    return x / np.max(np.abs(x)) * g


def gesek(d, f_lo=1000, f_hi=3200, g=1.0):
    n = int(d * SR)
    x = filt(noise(n), "bandpass", [f_lo, f_hi], 2) * np.hanning(n)
    return x / np.max(np.abs(x)) * g


def derit(d=0.65, g=1.0):
    n = int(d * SR)
    t = np.arange(n) / SR
    f = 380 + 160 * np.sin(2 * np.pi * 1.7 * t) + 30 * filt(noise(n), "lowpass", 8, 2)
    x = signal.sawtooth(2 * np.pi * np.cumsum(f) / SR) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 23 * t)))
    x = filt(x, "bandpass", [500, 2600], 2) * np.hanning(n)
    return x / np.max(np.abs(x)) * g


def gedebuk(g=1.0):
    n = int(0.25 * SR)
    t = np.arange(n) / SR
    x = filt(noise(n), "lowpass", 220) * np.exp(-t * 22) + 0.5 * np.sin(2 * np.pi * 70 * t) * np.exp(-t * 18)
    return x / np.max(np.abs(x)) * g


def rolling_door(t0, t1, g=1.0):
    """Daun seng bergulir turun: gemeretak bilah + gemuruh, lalu membentur lantai (tanpa letupan keras)."""
    d = t1 - t0
    n = int((d + 0.9) * SR)
    out = np.zeros(n)
    t = 0.0
    while t < d:
        u = t / d
        m = int(0.045 * SR)
        x = np.arange(m) / SR
        klik = filt(noise(m), "bandpass", [1200, 6000], 2) * np.exp(-x * 600)
        res = sum(a * np.sin(2 * np.pi * f * x) * np.exp(-x * k) for f, a, k in [(1150, 1, 70), (2380, 0.6, 90), (3710, 0.35, 120)])
        taruh(out, (klik * 0.7 + res * 0.5) * rng.uniform(0.45, 1.0) * (0.6 + 0.4 * np.sin(np.pi * u)), t)
        t += 1 / rng.uniform(18, 30)
    nd = int(d * SR)
    gem = filt(noise(nd), "lowpass", 260) * np.sin(np.linspace(0, np.pi, nd)) ** 0.5
    out[:nd] += norm_rms(gem) * 0.12
    # bentur lantai: gedebuk + dentang seng pendek
    taruh(out, gedebuk(0.8), d)
    m = int(0.7 * SR)
    x = np.arange(m) / SR
    dentang = sum(a * np.sin(2 * np.pi * f * x) * np.exp(-x * k) for f, a, k in [(182, 1, 7), (411, 0.7, 9), (733, 0.5, 11), (1172, 0.35, 14), (1834, 0.2, 18)])
    taruh(out, dentang / np.max(np.abs(dentang)) * 0.35, d + 0.005)
    return out / np.max(np.abs(out)) * g


def sfx():
    out = np.zeros(N)
    # S3 gorden ditutup (k .7 -> .98)
    taruh(out, gesek(0.8, 500, 2600, db(-41)), T0[3] + 0.7 * DUR[3])
    # S4 lap menggosok meja (gerak tangan Bu Imah: a = t*6)
    nlap = int(DUR[4] * SR)
    tl = np.arange(nlap) / SR + T0[4]
    lapg = np.abs(np.sin(tl * 6)) ** 2 * (1 - np.clip((tl - T0[4] - 0.4 * DUR[4]) / (0.25 * DUR[4]), 0, 1))
    taruh(out, norm_rms(filt(noise(nlap), "bandpass", [900, 4000], 2)) * lapg * db(-45), T0[4])
    # S6 rolling door ditarik turun oleh Bu Imah
    taruh(out, rolling_door(T_PINTU[0], T_PINTU[1], db(-27)), T_PINTU[0])
    # S8 lampu berkedip: relai klik di awal & akhir
    for tk in T_KEDIP:
        taruh(out, ketuk(3100, d=0.02, g=db(-44)), tk)
    # tetes air dari baju Sari ke jok (S8 sejak muncul s.d. S10)
    t = T_SARI + 0.12
    i = 0
    while t < T1[10] - 0.05:
        taruh(out, tetes(db(-36 - 3 * (i % 3))), t)
        t += rng.uniform(0.45, 0.8)
        i += 1
    # S13 tangan dingin memegang bahu: gesekan kain
    taruh(out, gesek(0.35, 700, 3000, db(-41)), T0[13] + 0.12)
    # S19 tiga belokan: rumpun bambu berderit + daun (potongan 1), daun jauh (potongan 2)
    d3 = DUR[19] / 3
    taruh(out, derit(0.5, db(-43)), T0[19] + 0.05)
    taruh(out, gesek(0.55, 2500, 7000, db(-42)), T0[19])
    taruh(out, gesek(0.45, 2500, 7000, db(-48)), T0[19] + d3)
    # S22 kaki Rahmat menapak saat motor berhenti di mulut jembatan
    taruh(out, gesek(0.12, 600, 2200, db(-42)), T_HENTI_JEMBATAN + 0.05)
    return out


# ---------------------------------------------------------------- F. bohlam, detak jam
def dengung_bohlam():
    x = sum(a * np.sin(2 * np.pi * f * tt + p) for f, a, p in [(100, 1, 0), (200, 0.5, 1), (300, 0.3, 2), (400, 0.12, 3)])
    e = env([(0, 0), (T0[4] - 0.005, 0), (T0[4], 1), (T1[10] - 0.005, 1), (T1[10], 0), (TOTAL, 0)])
    padam = ((tt > T_KEDIP[0]) & (tt < T_KEDIP[1])).astype(float)
    padam = np.convolve(padam, np.ones(220) / 220, mode="same")
    return norm_rms(x) * e * (1 - 0.92 * padam) * db(-49)


def detak():
    """Jam pos berdetak tiap detik; detak 00.00 paling jelas; satu detak lagi di 'lewat satu detik', lalu diam."""
    out = np.zeros(N)
    n = 0
    while True:
        t = T_JAM00 - n
        if t < T0[4] + 0.2:
            break
        if t >= T0[7]:
            g = -28
        elif t >= T0[6]:
            g = -35
        else:
            g = -40
        if n == 0:
            g = -25
        taruh(out, ketuk(1850 if n % 2 else 1650, g=db(g)), t)
        n += 1
    taruh(out, ketuk(1850, g=db(-33)), T_JAM00 + 1.0)
    return out


# ---------------------------------------------------------------- G. isak Sari (file ElevenLabs, napas terisak)
def isak():
    sr_i, x = wavfile.read("../vo-eps2/isak/vo.wav")
    x = x.astype(np.float64) / 32768.0
    if x.ndim > 1:
        x = x.mean(axis=1)
    assert sr_i == SR
    potong = [(0.0, len(x) / SR), (1.64, 4.88), (5.26, 8.48)]
    xf = int(0.04 * SR)
    seq = np.zeros(0)
    for a, b in potong:
        p = x[int(a * SR): int(b * SR)].copy()
        p[:xf] *= np.linspace(0, 1, xf)
        p[-xf:] *= np.linspace(1, 0, xf)
        seq = np.concatenate([seq, p])
    seq = filt(filt(seq, "highpass", 120, 2), "lowpass", 6500)
    out = np.zeros(N)
    taruh(out, seq, T_MULAI_ISAK)
    e = env([
        (0, 0), (T_MULAI_ISAK, 0), (T_MULAI_ISAK + 0.5, 0.55), (T0[24], 1.0), (T1[24] - 0.1, 1.0), (T0[25], 0.55),
        (T1[25] - 0.1, 0.55), (T0[26], 1.0), (T1[26] - 0.05, 1.0), (T0[27], 0.6), (T1[27], 0.6), (T0[28], 0.5),
        (T_KOSONG, 0.45), (TOTAL - 0.7, 0.35), (TOTAL, 0.0),
    ])
    return out * e * db(-7)


# ---------------------------------------------------------------- susun
LAP["jangkrik"] = jangkrik()
LAP["kodok"] = kodok()
LAP["angin"] = angin()
LAP["sungai"] = sungai()
LAP["motor"] = motor_rahmat()
LAP["motor_pergi"] = motor_pergi()
LAP["bohlam"] = dengung_bohlam()
LAP["sfx"] = sfx()
LAP["detak"] = detak()
LAP["isak"] = isak()

sr_vo, vo = wavfile.read("../video-eps2/assets/vo.wav")
vo = vo.astype(np.float64) / 32768.0
if vo.ndim > 1:
    vo = vo.mean(axis=1)
vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]

# ducking di bawah VO: ambience -4 dB (-6 dB saat dialog pangkalan S9–S10), isak -3 dB; SFX & detak tidak di-duck
vo_env = np.sqrt(np.convolve(vo**2, np.ones(2205) / 2205, mode="same"))
aktif = np.convolve((vo_env > db(-40)).astype(float), np.ones(8820) / 8820, mode="same")
dialog = ((tt >= T0[9]) & (tt < T1[10])).astype(float)
duk = 1 - (1 - db(-4) + (db(-4) - db(-6)) * dialog) * np.clip(aktif * 1.5, 0, 1)
duk_isak = 1 - (1 - db(-3)) * np.clip(aktif * 1.5, 0, 1)
amb = LAP["jangkrik"] + LAP["kodok"] + LAP["angin"] + LAP["sungai"] + LAP["motor"] + LAP["motor_pergi"] + LAP["bohlam"]
bed = amb * duk + LAP["sfx"] + LAP["detak"] + LAP["isak"] * duk_isak
ujung = np.clip((TOTAL - tt) / 0.3, 0, 1)  # 0,3 dtk terakhir memudar
bed *= ujung
mix = vo + bed
puncak = np.max(np.abs(mix))
if puncak > db(-1.5):
    mix *= db(-1.5) / puncak
mix *= db(-0.9)  # setara Eps 1: mix mono ±-17,4 LUFS -> MP4 stereo ±-14,4 LUFS
wavfile.write("bed_eps2.wav", SR, (bed / max(1e-9, np.max(np.abs(bed))) * 0.5 * 32767).astype(np.int16))
wavfile.write("../video-eps2/assets/mix.wav", SR, (mix * 32767).astype(np.int16))


def rms_db(x):
    return 20 * np.log10(np.sqrt(np.mean(x**2)) + 1e-12)


print(f"total {TOTAL:.2f} dtk, puncak mix {20*np.log10(np.max(np.abs(mix))):.1f} dBFS")
print(f"momen: pintu {T_PINTU[0]:.2f}-{T_PINTU[1]:.2f}, 00.00 {T_JAM00:.2f}, Sari muncul {T_SARI:.2f}, meninggal {T_MENINGGAL:.2f}, "
      f"isak {T_MULAI_ISAK:.2f}, kosong {T_KOSONG:.2f}")
for k, v in LAP.items():
    print(f"  {k:12s} RMS {rms_db(v):6.1f} dBFS")
print("detik  VO    bed   selisih")
for s in range(int(TOTAL)):
    a, b = s * SR, (s + 1) * SR
    v, d = rms_db(vo[a:b]), rms_db(bed[a:b])
    print(f"{s:4d} {v:6.1f} {d:6.1f} {v - d:6.1f}{'  ⚠' if v > -40 and v - d < 10 else ''}")
