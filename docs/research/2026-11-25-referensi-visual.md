# Riset: referensi visual pilihan user (2026-11-25)

> Masukan untuk keputusan, bukan keputusan (CLAUDE.md). Video referensi adalah karya kreator lain: **hanya untuk
> dipelajari**. Jangan disalin adegan, karakter, naskah, atau penempatan teksnya; jangan diunggah atau
> didistribusikan ulang. File aslinya tetap di `~/Downloads`, tidak dimasukkan ke repo.

## Bahan
| Kode | File | Spesifikasi terukur |
|---|---|---|
| REF-A | "Warung Nasi Jam 3 Pagi…" (OWALAAH!, #shorts) | 1080×1920, 30 fps, 82,5 dtk, H.264/AAC, **−15,9 LUFS**, LRA 5,9 LU |
| REF-B | "Jam 2 Pagi, Penagih… (Part 5)" (DraftKisah) | 720×1280, 30 fps, 173,4 dtk, H.264/AAC, **−14,0 LUFS**, LRA 2,9 LU |
| REF-C | `stick-figure-windows-v2.zip`: skill `/stick-figure` (Artem Novitckii, MIT) + installer Windows | dibaca saja; installer tidak dijalankan |

Metode: contact sheet (REF-A 1 frame/2 dtk, REF-B 1 frame/4 dtk), deteksi potongan `ffmpeg select=gt(scene,0.3)`,
loudness `ebur128`. Pergantian shot yang halus (pan, crossfade) tidak semuanya terdeteksi, jadi angka potongan adalah
**batas bawah**.

## Temuan
| Aspek | REF-A (OWALAAH) | REF-B (DraftKisah) | Kesamaan → pelajaran |
|---|---|---|---|
| Ritme potong | 37 potongan / 82 dtk ≈ **2,2 dtk per shot** | 36 / 173 dtk ≈ **4,8 dtk per shot** | setiap frasa/ide = shot baru; tidak ada panel diam 5–6 dtk |
| Dunia | 2,5D: bangunan & pohon bervolume, **DOF** latar, cahaya malam biru + lampu warung hangat, vignette | 2D datar vektor, interior detail (kursi, jam, kalender, poster), palet biru malam + kuning hangat | **mood cahaya** (malam biru vs lampu hangat) jadi pusat emosi |
| Karakter | kepala bulat putih besar, badan kacang, kaki stik, outline tebal, mata titik/setengah tertutup | kepala besar, badan kacang berkancing, outline tebal, ekspresi kuat (mata, alis, mulut gigi) | karakter **besar di frame**; close-up wajah sering; ekspresi = punchline |
| Framing | variasi wide → medium → CU wajah → insert benda (nasi bungkus, kalender, tanda BUKA 03.00) | variasi + **insert UI HP** (chat, panggilan, foto), dokumen (surat kuasa, KTP), papan nama | **insert dokumen/benda** = alat cerita. Cocok sekali dengan surat tugas & birokrasi |
| Grafis cerita | angka lingkaran (20, 12, 3), timer (+10, +30), gelembung pikiran, gelembung "sst!" | layar HP, dokumen | grafis diegetik untuk angka/waktu, bukan narasi |
| Caption | 1–3 kata, putih bold, outline gelap, **kata kunci kuning/oranye**, ±65–70% tinggi layar | 2–4 kata, sama, kata kunci kuning, ±68–72% tinggi | caption pendek + highlight kata kunci |
| Kamera | push-in, sudut rendah, framing dari balik pohon (mengintip) | push-in, tilt, dutch | tidak ada frame benar-benar diam |
| Tekstur | grain halus + vignette | flat bersih | vignette ringan menambah "sinematik" |
| Narasi | satu narator pendongeng, cerita misteri sehari-hari Indonesia | narasi orang pertama, drama keluarga, berseri (Part 5) | cerita lokal + misteri = retensi |

REF-C (skill `/stick-figure`) mengkodifikasi tata bahasa yang sama: 10–12 setup per 40 dtk (2–4 dtk), hook langsung
beraksi di frame 1, kamera terus bergerak + handheld drift, transisi whip, caption 1–2 kata huruf kecil di band
y≈1250–1420, safe area x 100–980 / y 220–1500, vignette + grain, SFX di bawah suara, musik pelan di-duck.
Batasan: TTS Kokoro & penyelaras kata Parakeet **khusus bahasa Inggris**. Tidak dipakai untuk narasi Indonesia.

## Kenapa animatic kita terasa jelek (diagnosis jujur)
1. **Panel diam 4–8 dtk**, padahal referensi ganti shot tiap 2–5 dtk. Ini penyebab terbesar rasa "slideshow".
2. **Karakter kecil di frame wide**; tidak ada close-up wajah, padahal di referensi ekspresi adalah punchline.
3. **Tanpa mood cahaya**: latar krem rata. Referensi memakai malam biru + lampu hangat + vignette.
4. **Latar kotak CSS**, bukan ilustrasi: lemari dan ruangan tidak punya bentuk, kedalaman, atau tekstur.
5. **Caption 26 karakter per baris, tanpa highlight**; referensi 1–3 kata dengan kata kunci berwarna.
6. **Karakter tidak hidup**: tidak kedip, tidak bicara, tidak bergerak.
7. **Tanpa musik & SFX berlapis**, hanya 4 SFX sintetis.
8. **Proses salah:** animatic berkualitas storyboard ditunjukkan sebagai "video", sebelum ada *look development*
   (frame contoh berkualitas akhir yang disetujui lebih dulu). Ini kesalahan alur kerja penulis, bukan masalah
   ide cerita.

## Arah yang perlu diputuskan user
- **Look A, 2,5D ala REF-A:** dunia bervolume + DOF + cahaya. Paling dekat dengan skill mromidev (D-025), paling berat
  di-render dan dibangun.
- **Look B, 2D datar ala REF-B:** ilustrasi vektor detail, insert HP/dokumen. Paling ringan, paling cepat diproduksi,
  dan cocok dengan kompromi teknis brief §10.
- **Look C, hibrida:** karakter & dokumen 2D datar, latar 2D berlapis (parallax) dengan cahaya, DOF palsu, dan
  vignette. Kualitas mendekati REF-A dengan beban mendekati REF-B.
