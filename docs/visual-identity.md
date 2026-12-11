# Identitas visual, logo, banner, avatar, arah animasi

> Turunan dari `docs/brand-brief.md` §6.1, §10, §11 (Fase 0, 2026-11-25).
> ⚠️ `assets/brand/reference/` masih kosong saat Fase 0 — semua deskripsi referensi di bawah belum dicocokkan
> dengan gambar.

## Estetika [§11]
- Dokumen pemerintahan, **birokrasi vintage**, animasi surealis, **tipografi kuat**, komedi visual.
- **Hindari kesan "animasi AI generik".**
- Palet dari referensi: **merah-oranye kiamat, ungu gelap, krem/kertas tua, emas, hitam.** (Kode warna belum
  ditentukan.)

## Surat tugas sebagai objek visual [§11]
Harus ikonik: kop surat, nomor registrasi, stempel, tanda tangan, cap "DITOLAK", tekstur kertas.

## Logo (referensi) [§11]
Lencana bulat berisi Petugas Panitia memegang surat tugas, judul "PANITIA HARI KIAMAT", pita "BAGIAN DISTRIBUSI
TAKDIR".

## Banner (referensi) [§11]
- Isi: Petugas duduk dengan kaki di meja dan mug "TAKDIR DULU", judul di tengah, langit kiamat merah, siluet makhluk
  (dinosaurus, hantu), papan "Tidak Menerima Pengunduran Diri", tulisan "Surat Tugas Selalu Ada...".
- Ukuran: YouTube **umumnya merekomendasikan 2560×1440** dengan **area aman tengah ±1546×423** — *belum
  diverifikasi; cek di YouTube Studio*.
- Elemen di pinggir kiri/kanan banner referensi berisiko terpotong di HP; **judul dan karakter harus di area
  tengah**.

## Avatar [§11]
Di HP foto profil tampil sangat kecil → teks di logo bulat tidak terbaca. Buat **versi avatar sederhana: wajah + topi
Petugas di latar merah**.

## Karakter (ringkas; detail di `docs/characters/`)
- Petugas Panitia: chibi, topi pet hitam emblem globe bersayap (fiktif), seragam krem, dasi hitam, mata setengah
  tertutup. Dua tingkat detail (detail vs vektor sederhana), rig cutout 2D, desain master dikunci.
- "Kamu": berubah wujud tiap episode; harus serasi dengan Petugas; ciri khas belum final.
- Seragam/emblem tetap fiktif — tidak menyerupai lambang instansi asli (Garuda, Korpri, dll).

## Arah animasi [§10]
- **Bukan** ilustrasi statis dengan narasi.
- Teknik: animasi karakter 2D, 2.5D, lingkungan 3D ringan, gerakan kamera sinematik, parallax, ekspresi karakter,
  komedi fisik, metafora visual, transformasi surealis, transisi dinamis, environmental storytelling, pencahayaan
  dramatis, visual gag, perubahan adegan tak terduga, motif visual berulang.
- Prinsip: jangan jelaskan lewat narasi kalau visual bisa menyampaikannya lebih baik; setiap adegan punya tujuan;
  kompleksitas animasi melayani cerita, bukan pamer.
- **Kompromi teknis awal:** dokumen & elemen birokrasi dalam **2D**; adegan cerita **2D/2.5D ringan**; **3D hanya bila
  sepadan** dengan beban render di hardware yang ada (lihat `docs/production/tech-notes.md`).

## Thumbnail
Gaya thumbnail **belum diputuskan** (`docs/open-questions.md`). Petugas Panitia dijadwalkan muncul di thumbnail
(§6.1). Rencana skill `thumbnail/` (generate dari Remotion still) ada di tech-notes.

## Belum ditentukan
Kode warna palet, tipografi (font), desain master Petugas, ciri khas "kamu", gaya thumbnail, tekstur kertas,
desain stempel.
