# Keputusan karakter (Fase 2 — 2026-11-25)

**Ciri khas final: A+B — mata besar + syal merah.** Dipilih dari lineup Base / A / B / C×3 / A+B
(`out/fase2/lineup_v2.jpg`, tes in-scene `out/fase2/scene_sheet.jpg`).

Alasan: syal = penanda dari jauh (feed, thumbnail, wide shot); mata besar = penanda dari dekat + ruang ekspresi
untuk twist gelap. Keduanya bertahan saat karakter berubah wujud (dites di wujud gelas).

## Spesifikasi (sandbox `src/videos/bridge_char/toon.ts`, aktif lewat `Sig`)
- Syal: `#d8363a`, lilitan di leher + ekor berumbai (depan: ekor kanan; samping: ekor ke belakang).
  Di wujud tanpa leher (gelas) syal melingkar di badan atas, ekor di tepi supaya tidak menutup mata.
- Mata besar: sklera putih 25u×31u (u = 1 % lebar kepala), pupil tinta, jarak antar-pusat 33u. Kelopak
  (neutral/stern) = isian warna kulit dipotong di dalam mata — tanpa garis menjulur (dulu terbaca kacamata).
  Ekspresi mata tertutup (happy/squeeze/dash/spiral) tetap gaya lama.
- Wajah saat mata besar: mata turun 3u, mulut 27u di bawah pusat; poni rambut dinaikkan (cut 0.25 HH).
- Referensi: `out/fase2/model_AB.jpg` (14 ekspresi, samping, gelas).

## Masih default (belum diputuskan)
- Penampilan dasar "Si Kamu": rambut `#3a2a22`, baju `#6f88a8`, celana `#3b3f52`, sepatu `#4a3426`.
- Desain wujud gelas (`glassFront`).
- Ekspresi shock memakai mata shock lama (lebih kecil dari mata besar).
