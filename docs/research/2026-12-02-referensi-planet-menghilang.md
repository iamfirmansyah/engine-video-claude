# Riset referensi: "Bagaimana Jika Semua Planet Menghilang Satu per Satu" (2026-12-02)

**Status:** masukan, bukan keputusan.
- File dikirim user dari Downloads dan hanya dipelajari. Tidak diunggah, tidak disalin.
- Kita tidak menyalin naskah, karakter, maupun shot-nya. Yang diambil hanya polanya.
- Metode:
  - `ffprobe` dan `ebur128` untuk spesifikasi teknis dan loudness;
  - deteksi ganti adegan dengan `ffmpeg select=scene>0.18`;
  - contact sheet 1 fps sebanyak 102 frame;
  - strip transisi tiap 2 frame di 8 titik potong.

## Angka terukur
| Aspek | Nilai |
|---|---|
| Teknis | 720×1280, 30 fps, 102,4 dtk, H.264 + AAC |
| Loudness | −15,9 LUFS, LRA **2,1 LU** (VO sangat rata dan padat) |
| Ganti adegan | 31 kali (rata-rata ±3,3 dtk per adegan) |
| Kejadian visual | ±1–1,5 dtk sekali: label muncul, emote (!/?), angka berubah, zoom. Tiap adegan punya 2–4 kejadian internal |
| Caption | 1–3 kata, putih tebal, kata kunci kuning, di ±64% tinggi layar |
| Lokasi | 6 lokasi yang **diulang dan berubah keadaan**: observatorium (6×), angkasa Matahari–Bumi (8×), kota malam + kerumunan (5×), konferensi pers, pasar, tampilan teleskop bulat, arsip data |
| Penanda bab | kartu "HARI N" muncul dengan kilat putih + pop (overshoot ±4 frame) di dtk 16, 29, 46, 59, kira-kira tiap 13–15 dtk |

## Kenapa tidak monoton (pola, bukan isi)
1. **Lokasi tetap yang berubah keadaan.** Penonton cepat paham "di mana kita". Tiap kunjungan ulang membawa perubahan (counter berkurang, layar makin merah), jadi terasa maju walau tempatnya sama.
2. **Lapisan HUD.**
   - Counter di atas (8 → 1) yang membuat eskalasi terlihat.
   - Pil label pendek (kuning = info, merah = bahaya, hijau = sinyal).
   - Stempel merah miring untuk fakta penting.
   - Lower-third berita.
   - Teks terminal yang diketik huruf per huruf.
3. **Pemeran tetap + kerumunan.**
   - Dua ilmuwan yang bereaksi berlebihan: emote memantul, badan bergetar.
   - Kerumunan 8–12 orang berwarna-warni untuk skala sosial.
   - Tokoh otoritas (juru bicara) untuk "keadaan darurat".
4. **Objek kaya.**
   - Matahari bersinar berduri dengan cahaya oranye.
   - Bumi dengan outline, benua, kilau, dan sisi gelap.
   - Cincin orbit, debu bintang, vignette.
   - Semua objek punya outline gelap tebal.
5. **Warna per bab.**
   - Dasar navy-ungu.
   - Sorot oranye hangat di adegan Matahari.
   - Merah untuk bahaya (target, kontrol hilang).
   - Hitam total untuk puncak ("sinyal hilang").
6. **Transisi bermakna.**
   - Hard cut mendominasi.
   - Kilat putih + pop di lompatan waktu.
   - Glitch garis merah di klimaks.
   - Blackout ±2 dtk sebelum reveal.
   - Kilat putih ke reveal akhir.
7. **Kamera.**
   - Push-in pelan pada tokoh.
   - Objek angkasa bergerak sendiri (orbit), kamera hampir diam.

## Diagnosis ep 39 v1 (Matahari Hilang) terhadap pola di atas
| Masalah v1 | Bukti (contact sheet 1 fps) |
|---|---|
| Latar sama terus | navy `#141a2c` di ±60% shot |
| Shot nyaris kosong | dtk 32–34, 53, 70–74: titik kecil di latar gelap |
| Tanpa pemeran pendukung | hanya "kamu" berdiri; 9 CU dengan pose yang sama |
| Tanpa HUD | teks hanya polos; tidak ada badge, stempel, atau counter |
| Lompatan waktu tak terlihat | "8 menit", "24 jam" cuma diucapkan |
| Objek datar | Matahari berupa lingkaran polos tanpa outline; Bumi sederhana |

## Terjemahan ke gaya kita (bukan menyalin)
| Pola referensi | Versi kita |
|---|---|
| Observatorium + 2 ilmuwan | **Pos Pemantau Langit** milik Panitia Hari Kiamat, dijaga **Pak Darto** (maskot brand, deadpan, mug kopi, stempel) |
| Kartu kalender "HARI N" | **slip laporan resmi** "LAPORAN KEJADIAN · MENIT KE-8 / JAM KE-6 / JAM KE-24" + stempel merah (signature brand) |
| Counter planet di atas | pil status: Matahari (ada/hilang/kembali) + jam cerita `T+ 00:08:20` yang terus berjalan |
| Stempel fakta | stempel Panitia: "TERKONFIRMASI", "TIDAK LANGSUNG MEMBEKU", "MELENCENG ±22.000 KM" |
| Kerumunan kota | warga kota kita (chibi, syal merah tetap hanya untuk "kamu") |
| Glitch di klimaks | Matahari padam seperti TV dimatikan (garis putih lalu titik) + glitch |
| Lower-third berita | TV warung, kanal fiktif "KABAR LANGIT" |

## Aturan untuk episode berikutnya (usulan; jadi aturan hanya kalau disetujui)
- **Lokasi tetap:** tiap episode punya 3–5 lokasi tetap. Tiap kunjungan ulang membawa perubahan keadaan yang terlihat.
- **Kejadian visual:** minimal satu tiap ≤1,5 dtk (label, emote, angka, gerak kamera), selain pergantian shot.
- **Lompatan waktu atau bab:** ditandai kartu + kilat putih, kira-kira tiap 12–20 dtk.
- **Shot kosong:** tidak ada shot "latar polos + 1 objek kecil" lebih dari 1 dtk.
- **Warna bab:** palet berganti per bab (netral → hangat → bahaya → hitam → lega).
