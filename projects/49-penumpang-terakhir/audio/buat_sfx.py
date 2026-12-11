"""Sound design Eps 1 "Penumpang Jam Dua Belas": ambience + SFX sintetis (tanpa musik, tanpa unduhan),
lalu mix dengan VO -> video/assets/mix.wav.

    python3 buat_sfx.py            (dari folder audio/)

Waktu shot & klip VO dibaca dari ../vo/waktu.json (hasil vo/rakit.mjs). Semua bunyi = benda/aksi di layar
(tabel E naskah). Acak memakai seed tetap supaya hasil sama tiap dijalankan.
"""
import json
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 44100
W = json.load(open("../vo/waktu.json"))
TOTAL = W["total"]
N = int(round(TOTAL * SR))
T0 = {b["s"]: b["t0"] for b in W["shot"]}
DUR = {b["s"]: b["dur"] for b in W["shot"]}
T1 = {s: T0[s] + DUR[s] for s in T0}
POS = W["pos"]
rng = np.random.default_rng(117)
tt = np.arange(N) / SR


def db(x):
    return 10 ** (x / 20)


def env(pts):
    """Amplop linear sepanjang timeline dari [(detik, nilai), ...]."""
    xs, ys = zip(*pts)
    return np.interp(tt, xs, ys)


def sos(kind, f, order=4):
    return signal.butter(order, f, btype=kind, fs=SR, output="sos")


def filt(x, kind, f, order=4):
    return signal.sosfilt(sos(kind, f, order), x)


def norm_rms(x):
    r = np.sqrt(np.mean(x**2)) + 1e-12
    return x / r


def taruh(buf, sig, t, g=1.0):
    i = int(round(t * SR))
    if i >= len(buf):
        return
    j = min(len(buf), i + len(sig))
    buf[i:j] += sig[: j - i] * g


def noise(n):
    return rng.standard_normal(n)


def coklat(n):
    x = np.cumsum(noise(n))
    return filt(x, "highpass", 20, 2)


LAP = {}  # lapisan -> buffer (untuk cek level)

# ---------------------------------------------------------------- A. jangkrik
def jangkrik():
    out = np.zeros(N)
    for c in range(7):
        fc = rng.uniform(3900, 5300)
        amp = rng.uniform(0.35, 1.0)
        t = rng.uniform(0, 0.8)
        npulsa = rng.integers(3, 6)
        jarak = rng.uniform(0.45, 0.95)
        lp = int(0.011 * SR)
        w = np.hanning(lp)
        while t < TOTAL:
            for k in range(npulsa):
                tp = t + k * 0.034
                i = int(tp * SR)
                if i + lp >= N:
                    break
                seg = np.sin(2 * np.pi * fc * (np.arange(lp) / SR + tp)) * w * amp
                out[i : i + lp] += seg
            t += jarak * rng.uniform(0.85, 1.15)
    e = env([
        (0, 1.0), (T0[3], 1.0), (T0[3] + 0.01, 0.45), (T0[4], 0.45), (T0[4] + 0.01, 0.7), (T0[5], 0.8),
        (T0[9], 0.8), (T0[12], 0.35), (T0[12] + 0.01, 0.5), (T0[17], 0.5), (T0[17] + 0.01, 0.6),
        (T0[21] - 0.005, 0.6), (T0[21], 0.0), (T0[23] - 0.005, 0.0), (T0[23], 0.25), (T0[26] + 0.6, 0.25),
        (T0[26] + 1.0, 0.12), (T0[29], 0.12), (T0[31] - 0.02, 0.45), (T0[31], 0.9),
        (T0[31] + 0.15, 0.9), (T0[31] + 0.16, 0.0), (TOTAL, 0.0),
    ])
    return norm_rms(out) * e * db(-36)


# ---------------------------------------------------------------- B. angin
def angin():
    n = coklat(N)
    lo = filt(n, "lowpass", 650)
    hi = filt(noise(N), "bandpass", [350, 2200], 2)
    mod = 0.65 + 0.35 * np.sin(2 * np.pi * 0.07 * tt + 1.3) * np.sin(2 * np.pi * 0.13 * tt)
    dasar = norm_rms(lo) * mod
    laju = norm_rms(hi) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.21 * tt))
    e1 = env([
        (0, 0.45), (T0[4], 0.45), (T0[4] + 0.01, 0.7), (T0[5], 0.25), (T0[9], 0.3), (T0[12], 0.3),
        (T0[12] + 0.01, 0.8), (T0[17], 0.8), (T0[17] + 0.01, 0.3), (T0[21] - 0.005, 0.3), (T0[21], 0.0),
        (T0[22] - 0.005, 0.0), (T0[22], 0.15), (T0[22] + 1.2, 0.45), (T0[23] - 0.005, 0.45), (T0[23], 0.06),
        (T0[31] - 0.005, 0.06), (T0[31], 0.35), (T0[31] + 0.16, 0.35), (T0[31] + 0.5, 0.18), (TOTAL, 0.18),
    ])
    e2 = env([(0, 0.0), (T0[2], 0.0), (T0[2] + 0.01, 0.5), (T0[3], 0.5), (T0[3] + 0.01, 0.0),
              (T0[4], 0.0), (T0[4] + 0.01, 0.6), (T0[5], 0.0), (T0[12], 0.0), (T0[12] + 0.01, 0.9),
              (T0[17], 0.9), (T0[17] + 1.5, 0.0), (TOTAL, 0.0)])
    return dasar * e1 * db(-35) + laju * e2 * db(-39)


# ---------------------------------------------------------------- C. mesin motor
def mesin(rpm, gain, kasar=0.35, lp=1400):
    """Motor bebek 4-tak: denyut pengapian (rpm/120 Hz) + napas knalpot."""
    f = rpm / 120.0
    fase = np.cumsum(f / SR)
    fr = fase - np.floor(fase)
    denyut = np.exp(-fr * 7.0)
    bunyi = denyut * (0.6 + kasar * noise(N)) + 0.25 * np.sin(2 * np.pi * 2 * fase) + 0.15 * np.sin(2 * np.pi * fase)
    bunyi = filt(bunyi, "lowpass", lp)
    bunyi = filt(bunyi, "highpass", 35, 2)
    return norm_rms(bunyi) * gain


def motor_rahmat():
    # rpm & gain per bagian; jarak = gain (1 = dekat)
    rpm = env([
        (0, 4800), (T0[5], 4800), (T0[12], 4600), (T0[13], 4700), (T0[17], 4500), (T0[17] + 2.2, 1500),
        (TOTAL, 1450),
    ]) * (1 + 0.025 * np.sin(2 * np.pi * 0.6 * tt))
    g = env([
        (0, 0.12), (T1[1] - 0.01, 0.5), (T0[2], 0.6), (T1[2] - 0.01, 0.6),
        (T0[3], 0.0), (T0[3] + 0.4, 0.2), (T0[3] + 1.0, 0.32), (T1[3] - 0.01, 0.12),
        (T0[4], 0.65), (T1[4] - 0.01, 0.65), (T0[5], 0.0),
        (T0[12] - 0.01, 0.0), (T0[12], 0.22), (T1[12] - 0.01, 0.22), (T0[13], 0.7), (T1[16] - 0.01, 0.65),
        (T0[17], 0.4), (T0[17] + 1.4, 0.3), (T0[17] + 1.5, 0.45), (T1[17] - 0.01, 0.5),
        (T0[18], 0.38), (T0[20], 0.38), (T0[20] + 0.01, 0.5), (T1[20] - 0.02, 0.5), (T1[20], 0.0), (TOTAL, 0.0),
    ])
    # suara Sari bicara saat dibonceng -> mesin turun 6 dB
    duk = np.ones(N)
    for nama, d in [("Sc", 4.57), ("E1", 2.79)]:
        a, b = POS[nama], POS[nama] + d
        duk *= np.where((tt > a - 0.2) & (tt < b + 0.2), db(-6), 1.0)
    duk = np.convolve(duk, np.ones(2205) / 2205, mode="same")
    sig = mesin(rpm, 1.0)
    # S3 dari dalam kamar: teredam
    redam = filt(sig, "lowpass", 380)
    di_kamar = ((tt >= T0[3]) & (tt < T1[3])).astype(float)
    sig = sig * (1 - di_kamar) + norm_rms(redam) * di_kamar * 0.9
    return sig * g * duk * db(-31)


def motor_pergi():
    """Shot 7: dua ojek distarter lalu menjauh (terus terdengar redup di shot 8)."""
    out = np.zeros(N)
    for mulai, nada in [(0.08, 1.0), (0.30, 0.93)]:
        t0 = T0[7] + mulai * DUR[7]
        # starter: dengung motor listrik 0,35 dtk
        ns = int(0.35 * SR)
        ts = np.arange(ns) / SR
        st = (np.sign(np.sin(2 * np.pi * (38 + 25 * ts / 0.35) * ts)) * 0.5 + 0.3 * noise(ns))
        st = filt(st, "bandpass", [150, 1800], 2) * np.hanning(ns)
        taruh(out, norm_rms(st) * db(-33), t0 - 0.35)
        rpm = env([(0, 1500), (t0, 1500), (t0 + 0.25, 3200 * nada), (t0 + 0.9, 4200 * nada), (TOTAL, 4300 * nada)])
        g = env([(0, 0), (t0 - 0.02, 0), (t0, 0.6), (t0 + 0.4, 0.75), (t0 + 1.2, 0.4), (t0 + 2.6, 0.12),
                 (t0 + 4.2, 0.02), (t0 + 4.5, 0.0), (TOTAL, 0.0)])
        out += mesin(rpm, 1.0, kasar=0.45) * g * db(-29)
    return out


# ---------------------------------------------------------------- D. bunyi kecil
def ting(f0=2600, d=0.35, g=1.0):
    n = int(d * SR)
    t = np.arange(n) / SR
    x = sum(a * np.sin(2 * np.pi * f0 * r * t) * np.exp(-t * k) for r, a, k in [(1, 1, 14), (1.58, 0.6, 18), (2.27, 0.35, 24), (3.1, 0.2, 30)])
    x[: int(0.002 * SR)] *= np.linspace(0, 1, int(0.002 * SR))
    return x / np.max(np.abs(x)) * g


def ketuk(f0=1800, d=0.05, g=1.0, terang=1.0):
    """Detak jam / ketukan kayu."""
    n = int(d * SR)
    t = np.arange(n) / SR
    klik = filt(noise(n), "bandpass", [1500, 5000], 2) * np.exp(-t * 900) * terang
    res = np.sin(2 * np.pi * f0 * t) * np.exp(-t * 110)
    x = klik * 0.6 + res
    return x / np.max(np.abs(x)) * g


def tetes(g=1.0):
    n = int(0.06 * SR)
    t = np.arange(n) / SR
    f = 900 + 1700 * t / 0.06
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 70)
    return x / np.max(np.abs(x)) * g


def langkah(basah=True, g=1.0):
    n = int(0.14 * SR)
    t = np.arange(n) / SR
    tamparan = filt(noise(n), "bandpass", [700, 3200], 2) * np.exp(-t * 60)
    x = tamparan
    if basah:
        cek = filt(noise(n), "bandpass", [250, 700], 2) * np.exp(-((t - 0.05) ** 2) / 0.0006)
        x = x + 0.8 * cek
    x[: int(0.003 * SR)] *= np.linspace(0, 1, int(0.003 * SR))
    return x / np.max(np.abs(x)) * g


def gesek(d, f_lo=1000, f_hi=3200, g=1.0):
    n = int(d * SR)
    x = filt(noise(n), "bandpass", [f_lo, f_hi], 2) * np.hanning(n)
    return x / np.max(np.abs(x)) * g


def derit(d=0.65, g=1.0):
    """Engsel pintu berderit pelan."""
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


def sfx():
    out = np.zeros(N)
    # S5 sendok beradu gelas di warung (jauh)
    for i, dt in enumerate([0.35, 0.62, 0.9]):
        taruh(out, ting(2700 + 90 * i, g=db(-36)), T0[5] + dt)
    # S6 tetes air dari motor ke tanah kering (dekat) + lap menggosok helm
    for i, per0 in enumerate([0.55, 0.68, 0.81, 0.94, 1.07]):
        if i < 2:
            continue  # tetes spakbor depan hampir tak jatuh
        k = 0
        while True:
            ti = (0.95 + k) * per0 - i * 0.37
            k += 1
            if ti < T0[6]:
                continue
            if ti > T1[6]:
                break
            taruh(out, tetes(db(-33 - 2 * i)), ti)
    nlap = int(DUR[6] * SR)
    tl = np.arange(nlap) / SR + T0[6]
    lapg = np.abs(np.sin(tl * 5.2)) ** 2
    taruh(out, norm_rms(filt(noise(nlap), "bandpass", [900, 4000], 2)) * lapg * np.hanning(nlap) ** 0.3 * db(-44), T0[6])
    # S9 langkah sandal basah (jauh -> mendekat) ; S19 langkah ke pintu (menjauh)
    t = T0[9] + 0.25
    i = 0
    while t < T1[9] - 0.1:
        u = (t - T0[9]) / DUR[9]
        taruh(out, langkah(True, db(-38 + 8 * u) * (0.85 if i % 2 else 1.0)), t)
        t += 0.48
        i += 1
    jalan_akhir = T0[19] + 0.78 * DUR[19]
    t = T0[19] + 0.1
    i = 0
    while t < jalan_akhir:
        u = (t - T0[19]) / (jalan_akhir - T0[19])
        taruh(out, langkah(True, db(-31 - 9 * u) * (0.85 if i % 2 else 1.0)), t)
        t += 0.34
        i += 1
    # pintu menutup pelan (k .7 -> 1)
    taruh(out, derit(0.62, db(-40)), T0[19] + 0.7 * DUR[19])
    taruh(out, gedebuk(db(-34)), T1[19] - 0.12)
    # S20 gantungan kunci bergoyang
    for dt, g in [(0.18, -42), (0.62, -45), (1.05, -47)]:
        taruh(out, ting(5200, d=0.12, g=db(g)), T0[20] + dt)
    # S24 gelas kopi diletakkan
    taruh(out, ketuk(950, d=0.08, g=db(-32), terang=0.4), T0[24] + 0.6 * DUR[24])
    taruh(out, ting(3100, d=0.25, g=db(-40)), T0[24] + 0.6 * DUR[24] + 0.005)
    # S25 sendok mengaduk lalu berhenti
    henti = T0[25] + 0.72 * DUR[25]
    t = T0[25] + 0.05
    i = 0
    while t < henti:
        taruh(out, ting(2500 + 120 * (i % 3), d=0.22, g=db(-35 - (i % 2) * 3)), t)
        t += 0.3 + 0.04 * (i % 2)
        i += 1
    # S28 receh didorong sendok, Bu Imah mundur dua langkah
    taruh(out, gesek(0.7, 1200, 3800, db(-41)), T0[28] + 0.02)
    taruh(out, ting(4300, d=0.18, g=db(-40)), T0[28] + 0.74)
    for dt in (0.86, 1.18):
        taruh(out, langkah(False, db(-43)), T0[28] + dt * DUR[28] / 1.65 + 0.1)
    return out


# ---------------------------------------------------------------- E. dengung, drone, detak jam
def dengung_bohlam():
    x = sum(a * np.sin(2 * np.pi * f * tt + p) for f, a, p in [(100, 1, 0), (200, 0.5, 1), (300, 0.3, 2), (400, 0.12, 3)])
    e = env([(0, 0), (T0[5] - 0.005, 0), (T0[5], 1), (T1[8] - 0.005, 1), (T1[8], 0),
             (T0[23] - 0.005, 0), (T0[23], 1), (T0[26] + 0.6, 1), (T0[26] + 1.0, 0.35), (T1[30] - 0.005, 0.35), (T1[30], 0), (TOTAL, 0)])
    return norm_rms(x) * e * db(-49)


def drone():
    x = np.sin(2 * np.pi * 48 * tt) + 0.6 * np.sin(2 * np.pi * 72.4 * tt) + 0.3 * norm_rms(filt(noise(N), "lowpass", 120))
    e = env([(0, 0), (T0[22], 0), (T0[22] + 1.3, 1), (T1[22] - 0.2, 1), (T1[22], 0), (TOTAL, 0)])
    return norm_rms(x) * e * db(-38)


def detak():
    out = np.zeros(N)
    akhir = T0[31]
    n = 0
    while True:
        t = akhir - n
        if t < T0[23] + 0.2:
            break
        jelas = t > T0[26] + 0.6
        g = db(-30 if jelas else -37)
        if n == 0:
            g = db(-27)
        taruh(out, ketuk(1850 if n % 2 else 1650, g=g), t)
        n += 1
    return out


def kedip_lampu():
    """Shot 31: lampu jalan berkedip -> dengung listrik ikut padam/nyala."""
    pola = [1, 1, 0.15, 1, 0.1, 0.9, 1, 0.2, 1, 1, 1, 0.1, 0.05, 1]
    k = np.clip((tt - T0[31]) / DUR[31], 0, 0.9999)
    idx = np.floor(k * 14).astype(int)
    v = np.array(pola)[idx] * ((tt >= T0[31]) & (tt < T1[31]))
    v = np.convolve(v, np.ones(220) / 220, mode="same")
    x = sum(a * np.sin(2 * np.pi * f * tt) for f, a in [(120, 1), (240, 0.6), (360, 0.4), (480, 0.2)])
    return norm_rms(x) * v * db(-46)


# ---------------------------------------------------------------- susun
LAP["jangkrik"] = jangkrik()
LAP["angin"] = angin()
LAP["motor"] = motor_rahmat()
LAP["motor_pergi"] = motor_pergi()
LAP["sfx"] = sfx()
LAP["bohlam"] = dengung_bohlam()
LAP["drone"] = drone()
LAP["detak"] = detak()
LAP["kedip"] = kedip_lampu()

sr_vo, vo = wavfile.read("../video/assets/vo.wav")
vo = vo.astype(np.float64) / 32768.0
if vo.ndim > 1:
    vo = vo.mean(axis=1)
vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]

# ducking ambience di bawah VO (-4 dB), SFX tidak di-duck
amb = LAP["jangkrik"] + LAP["angin"] + LAP["motor"] + LAP["motor_pergi"] + LAP["bohlam"] + LAP["drone"] + LAP["kedip"]
vo_env = np.sqrt(np.convolve(vo**2, np.ones(2205) / 2205, mode="same"))
aktif = (vo_env > db(-40)).astype(float)
aktif = np.convolve(aktif, np.ones(8820) / 8820, mode="same")  # lepas ±0,2 dtk
duk = 1 - (1 - db(-4)) * np.clip(aktif * 1.5, 0, 1)
# hening total shot 21: semua lapisan mati (VO juga diam di sana)
sunyi = ~((tt >= T0[21]) & (tt < T1[21]))
bed = (amb * duk + LAP["sfx"] + LAP["detak"]) * sunyi
mix = vo + bed
puncak = np.max(np.abs(mix))
if puncak > db(-1.5):
    mix *= db(-1.5) / puncak
mix *= db(-2.0)  # mono -> stereo di MP4 menambah ±3 LU; target akhir ±-14,5 LUFS stereo
wavfile.write("bed.wav", SR, (bed / max(1e-9, np.max(np.abs(bed))) * 0.5 * 32767).astype(np.int16))
wavfile.write("../video/assets/mix.wav", SR, (mix * 32767).astype(np.int16))

# laporan level: RMS per lapisan & bed vs VO per detik
def rms_db(x):
    return 20 * np.log10(np.sqrt(np.mean(x**2)) + 1e-12)

print(f"total {TOTAL:.2f} dtk, puncak mix {20*np.log10(np.max(np.abs(mix))):.1f} dBFS")
for k, v in LAP.items():
    print(f"  {k:12s} RMS {rms_db(v):6.1f} dBFS")
print("detik  VO    bed   selisih")
for s in range(int(TOTAL)):
    a, b = s * SR, (s + 1) * SR
    v, d = rms_db(vo[a:b]), rms_db(bed[a:b])
    print(f"{s:4d} {v:6.1f} {d:6.1f} {v - d:6.1f}{'  ⚠' if v > -40 and v - d < 10 else ''}")
