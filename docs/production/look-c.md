# Look C (hibrida): spesifikasi kerja

> Status: **DISETUJUI** (D-033, 2026-11-25). Nilai-nilai ini dibekukan; komponen bersamanya ada di `src/look/kit.tsx`.
> Perubahan look berikutnya harus lewat keputusan baru.
> Sumber: `src/look/StyleFrames.tsx`. Hasil: `out/look/style-frames_gelas-tamu_v3.jpg`.

## Style frame
| # | Shot | Tujuan |
|---|---|---|
| SF1 | wide ruang tamu sore | dunia, mood cahaya, ukuran karakter, caption di atas wide |
| SF2 | close-up "kamu" (gelas) | ekspresi, ciri khas (mata besar + syal), DOF kuat, caption |
| SF3 | insert surat tugas + stempel | identitas dokumen, emblem, tangan Pak Darto, tekstur tinta & kertas |

## Nilai look
| Elemen | Nilai |
|---|---|
| Outline dunia | tinta `#221c22`, 5–9 px pada 1080 lebar (lebih tebal di benda dekat) |
| Outline karakter | plum `#241726` (sistem Pen), tebal-tipis menjauhi cahaya |
| Karakter | build `chibi` (kepala besar ±2,4 head-height); "kamu" mata besar + syal `#d8363a` |
| Palet | D-023 + warna set: dinding teal `#2c5a61→#4a8589`, kayu `#5d321c→#8d5331`, langit senja `#ffd08a→#f0823f→#c2455a` |
| Cahaya karakter | gradien di dalam siluet: hangat `rgba(255,176,96,.12–.22)` dari arah sumber, ungu `rgba(52,34,110,.18–.30)` di sisi jauh |
| Grade global | glow hangat (screen) dari sumber cahaya; gradien ungu `#2A1B3D` (multiply, .38–.45) dari kanan bawah; vignette .55 |
| DOF | latar jauh blur 14–16 px (close-up); latar depan blur 7–9 px; subjek tajam |
| Grain | overlay .09, noise 540×960 diskalakan |
| Bokeh | lingkaran hangat `#ffd08a` .3 di latar close-up |
| Kertas | gradien `#f7eed8→#e6d3ad` + serat; teks dicap pakai displacement noise (tinta), cap merah `#B3262A` dengan erosi noise |
| Tipografi dokumen | **Lora** (OFL) untuk kop & isi; **Poppins Bold** (OFL) untuk teks tugas besar |
| Caption | Poppins Bold 80 px, putih, outline tinta 16 px + bayangan 6 px, **kata kunci `#FFC83D`**, y ≈ 1330, 1–3 kata |
| Emblem fiktif | globe bersayap emas (garis lintang/bujur + dua sayap), bukan lambang instansi nyata |

## Catatan & batasan
- Ini still. Gerak (kamera, kedip, mulut bicara, transisi) diuji di tahap produksi.
- Pak Darto baru tampil sebagai **tangan + lengan seragam**. Wajahnya menunggu keputusan desain master (Q-008).
- Ibu memakai sistem Pen yang ada (rambut "helmet", gaun). Detail wajah dan baju bisa ditingkatkan nanti.
- Font Poppins & Lora berlisensi **SIL OFL 1.1** (file lisensi di `public/fonts/`), aman untuk penggunaan komersial.

## Pak Darto (D-035): character sheet v2, menunggu persetujuan
- Rig: `src/characters/Darto.tsx` (vektor SVG, lapisan cutout). Sheet: `out/look/darto_sheet_v2.jpg`.
- Props rig: `expr` datar/ngantuk/sinis/hm/kaget · `blink` 0–1 · `mouth` diam/a/o (lip-sync) · `armR` turun/cap-atas/mug ·
  `view` depan/samping · `look` arah pupil.
- Batas karakter: tidak pernah panik. Reaksi terbesar = "kaget kecil".
- Diketahui kurang: tampak samping masih terbaca semi-3/4 (profil hidung lemah). Shot pilot memakai tampak depan dan
  insert tangan.
