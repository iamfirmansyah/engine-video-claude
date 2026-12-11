# Workflow produksi Shorts (v1, 2026-11-25)

> **Tahap 0–1 (konsep & naskah) diganti oleh `docs/production/alur-cerita.md` (D-081):** premis & punch-up oleh user, gerbang G1–G8.

> Berlaku mulai sekarang untuk setiap Shorts. Menggabungkan pipeline brief §15, skema nalarka (D-029), tata bahasa
> editing dari referensi pilihan user (`docs/research/2026-11-25-referensi-visual.md`), dan pelajaran dari pilot
> "Gelas Tamu". Video panjang (16:9) memakai alur yang sama tanpa batas 60 dtk.
>
> **Aturan emas:** tidak ada tahap yang lanjut sebelum gerbangnya (✋) disetujui user. Tidak ada video yang
> ditunjukkan sebagai "video" kalau kualitasnya masih storyboard; labelnya harus jelas.

## Peta tahap
| # | Tahap | Output (file) | Gerbang |
|---|---|---|---|
| 0 | Konsep episode | baris di `docs/episodes.csv` + premis | ✋ user pilih konsep |
| 1 | Naskah VO | `docs/.../naskah/<ep>.md` + `episodes/<ep>/episode.json` | ✋ review manusia + pembaca independen |
| 2 | Look development *(baru)* | 3 style frame berkualitas akhir | ✋ user setujui look |
| 3 | Kunci VO | `public/episodes/<ep>/vo/*` + `episodes/<ep>/words.json` | ✋ user dengar take; gerbang ≤ 60 dtk otomatis |
| 4 | Shot list dari VO | `episodes/<ep>/shots.json` (+ papan still) | ✋ user lihat papan still |
| 5 | Produksi | komposisi Remotion `src/episodes/<ep>/` | – |
| 6 | Caption | dari `words.json` | – |
| 7 | Audio | VO + musik + SFX, mix | – |
| 8 | Render + QA otomatis | `out/<ep>/<ep>.mp4` + laporan `verify-render` | semua cek ✓ |
| 9 | QC manusia | catatan revisi | ✋ user approve |
| 10 | Packaging & publikasi | judul, deskripsi, cover per platform | ✋ user upload (manusia) |

## 0 · Konsep
- Isi checklist brief §8 (premis, rasa penasaran, visual, eskalasi, payoff, cocok Shorts?).
- Cek variasi terhadap episode sebelumnya: format × domain tugas × genre × jenis ending × teks dtk 0–1 × lokasi
  (eksplorasi H.3). Tidak boleh sama di lebih dari 2 sumbu dengan episode tepat sebelumnya.

## 1 · Naskah VO
- **≤ 140 kata**, ±2,5 kata/dtk. Target suara ≤ 55 dtk supaya total ≤ 60 dtk.
- Hook sesuai D-019. Satu ide per kalimat. Kalimat pendek supaya bisa dipecah jadi caption 1–3 kata.
- **Jangan menarasikan apa yang terlihat** (brief §10). Setiap kalimat narasi harus menambah sesuatu yang tidak
  ada di gambar.
- Cek otomatis: kata terlarang (pagar religius B.6). Cek manusia: **bacaan simbolik** oleh pembaca terpisah
  (pelajaran naskah 04).
- Fakta nyata yang disebut: sumber dicatat di naskah.

## 2 · Look development (tahap yang dulu terlewat)
Sebelum animasi apa pun, buat **3 style frame berkualitas akhir** (bukan sketsa):
1. **Wide establishing** (lokasi utama + mood cahaya).
2. **Close-up karakter** (ekspresi, outline, shading, ukuran di frame).
3. **Insert dokumen/benda** (surat tugas, ralat, angka) + contoh caption.
Kriteria lolos: sejajar dengan referensi pilihan user di 6 aspek (dunia, cahaya, karakter, framing, grafis,
caption) tanpa meniru adegan mereka. Look yang disetujui dibekukan sebagai konstanta (palet D-023, cahaya per mood,
tebal outline, preset kamera) dan dipakai ulang di semua episode. **Tahap ini hanya sekali per look**, bukan per
episode.

## 3 · Kunci VO
- Sumber: rekaman sendiri (bebas komersial) atau ElevenLabs (Free = non-komersial, D-027). Satu file per baris,
  nama sesuai `lembar-rekaman.md`.
- **Timing kata asli** untuk sinkron caption & animasi (D-032):
  ```bash
  python3 scripts/vo/align-whisper.py <ep>
  ```
  Ejaan dari naskah, waktu dari Whisper. Baris pelan/berbisik otomatis dicoba ulang lebih peka. Uji pilot: 79/79 kata cocok.
- `build-timeline` menghitung durasi = akhir ucapan + 1,5 dtk, dibulatkan ke atas, lalu **berhenti bila > 60 dtk**
  (D-029). Kalau gagal, naskahnya dipangkas; suara tidak boleh dipercepat atau dipotong.
- Setelah VO dikunci, **teks tidak boleh berubah** tanpa rekam ulang.

## 4 · Shot list dari VO
Aturan tata bahasa (dari referensi):
| Aturan | Nilai |
|---|---|
| Panjang shot | mayoritas **2–4 dtk**; maks 5 dtk kecuali momen hening yang disengaja |
| Jumlah shot | ±15–25 per 60 dtk |
| Ganti shot | setiap ide/frasa baru, dan pada kata kunci |
| Variasi framing | wide → medium → **close-up wajah** → **insert** (dokumen, angka, benda); tidak ada dua framing sama berturut-turut |
| Ukuran karakter | close-up: wajah ≥ 40% lebar frame; medium: karakter ≥ 50% tinggi frame |
| Kamera | selalu bergerak: push-in 0,15–0,35%/frame, punch-in di kata kunci; whip/cut di pergantian ide; shake kecil pada impact (stempel) |
| Reaksi | jatuh 0–3 frame sebelum katanya (skill mromidev) |
| Zona | wajah & properti kunci di luar band caption (y 1250–1420); konten penting di safe area x 100–980, y 220–1500 (nilai sementara, D-015) |
| Grafis diegetik | angka, waktu, gelembung pikiran/bicara untuk informasi yang biasanya dinarasikan |
Output: `shots.json` berjangkar **kata** (`{seg, word}`; reaksi 2 frame sebelum kata), sehingga tetap berlaku saat VO
berubah asal teks sama. Lalu jalankan:
```bash
node scripts/shots/resolve-shots.mjs <ep>
```
Script itu menghitung frame dan mengecek aturan; tandai `lanjutan` atau `kilat` untuk pengecualian yang disengaja.
Sesudah itu buat **papan still** (1 frame per shot) untuk direview sebelum produksi.

## 5 · Produksi
- Engine: Remotion (sudah jalan). Komponen look dari tahap 2; karakter berkerangka (kedip, mulut bicara saat VO,
  napas/sway idle).
- Kerjakan per shot, render still di titik tersibuk setiap shot sebelum render penuh.

## 6 · Caption (burned-in)
1–3 kata, huruf tebal putih + outline gelap, **kata kunci disorot** (warna emas brand), posisi ±68% tinggi layar,
muncul per kata mengikuti `words.json`. Suara Pak Darto: warna berbeda (konsisten). Tanpa tanda baca dan tanpa em
dash di layar.

## 7 · Audio
- VO dominan. Musik latar pelan, di-duck di bawah VO; **hening sesaat sebelum twist** (brief §13). Ambience
  konstan; SFX tepat di kata/aksi; **stempel = signature**.
- Target loudness ±**−14 sampai −16 LUFS** (referensi terukur −14,0 & −15,9), true peak ≤ −1 dBTP. Tanpa
  lonjakan keras.

## 8 · Render + QA otomatis
Urutan perintah (pilot Gelas Tamu):
```bash
COMP=GelasTamu node scripts/render-video.mjs out/<ep>/_raw.mp4 1 18
```
```bash
scripts/qa/finalize-audio.sh out/<ep>/_raw.mp4 out/<ep>/<ep>.mp4
```
`finalize-audio.sh` menormalkan loudness ke −15 LUFS dan menyalin video tanpa re-encode.
`node scripts/qa/verify-render.mjs <mp4> <timeline.json> --shorts`: jumlah frame = timeline, detik penuh, ≤ 60 dtk,
30 fps konstan, H.264 + AAC, resolusi, tanpa frame hitam/beku, loudness/true peak. Tambahan: rata-rata panjang shot
(target ≤ 4 dtk). Satu **clean master tanpa watermark** (D-015).

## 9 · QC manusia
User menonton di **HP** (bukan hanya layar laptop): keterbacaan caption, ekspresi, safe zone, rasa pacing. Catatan
revisi dipetakan ke tahap asalnya.

## 10 · Packaging
Judul, deskripsi, hashtag, cover per platform (skill `judul-deskripsi/`, `thumbnail/` saat sudah dibuat).
Disclosure AI dievaluasi per video (D-014). Publikasi oleh user.

## Status pilot "Gelas Tamu" terhadap workflow ini
| Tahap | Status |
|---|---|
| 0–1 | ✅ naskah v3 (58 dtk dengan VO sementara), menunggu persetujuan pangkasan |
| 2 | ✅ look C disetujui (D-033), `docs/production/look-c.md` |
| 3 | menunggu rekaman VO asli (Whisper ✅ terpasang & teruji) |
| 4 | ◐ shot list 27 shot berjangkar kata (`episodes/01-gelas-tamu/shots.json`, rata-rata 2,15 dtk, lolos validasi); **papan still v2** `out/board/papan-still_gelas-tamu_v2.jpg` (komposisi `GelasBoard`, set di `src/episodes/gelas-tamu/sets.tsx`), menunggu review |
| 5–8 | ◐ animasi + caption + audio + render: `out/gelas-tamu/gelas-tamu_v2_vo-sementara.mp4` (58,0 dtk, 1740 frame, −15 LUFS, 11/11 cek lolos). **VO masih sementara (macOS)**; ganti VO asli → `align-whisper` → `build-timeline` → `resolve-shots` → `gelas-music.py` → render → `finalize-audio.sh` → `verify-render` |
| 9–10 | belum (QC manusia di HP, packaging) |
