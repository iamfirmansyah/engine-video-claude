# Storyboard siap produksi (D-082)

Dibuat **setelah naskah dikunci user (G4) dan VO jadi**, karena durasi diambil dari timeline VO nyata. Prinsip visual
ada di modul 12. Aturan teknis shot ada di `docs/production/rules-produksi.md`: shot ≤ 90 frame, sudut tidak
berulang, kamera selalu merayap.

## Kolom wajib
| Scene | Narasi | Deskripsi visual | Aksi karakter | Arah kamera | Emosi | Transisi | Estimasi durasi |
|---|---|---|---|---|---|---|---|

## Aturan
1. **Satu narator.** Visual menanggung sebagian cerita: tunjukkan, jangan ulang apa yang diucapkan narator.
2. **Setiap scene mengomunikasikan satu hal** (info baru, perubahan emosi, atau tanam/tuai). Scene tanpa fungsi
   dibuang.
3. **Scene berbeda secara visual:** tempat, sudut, cahaya, atau skala. Dua scene yang mirip berturut-turut = gabung
   atau ubah.
4. **Metafora visual yang mudah diingat:**
   - minimal satu per video;
   - kandidat cover;
   - contoh: bayangan yang dicap "DIPECAT", Voyager yang menoleh ke titik biru.
5. **Karakter konsisten:** "kamu" = mata besar + syal merah, apa pun wujudnya. Pakai ulang aset (`panitia-episode`
   → aset yang bisa dipakai ulang).
6. **Kompleksitas animasi secukupnya.** Pose + ekspresi + gerak kamera lebih murah dan lebih jelas daripada gerak
   rumit. Gerak jalan memakai `<Walker>` (`src/engine/motion.tsx`).
7. **Teks layar:**
   - hanya untuk angka, nama tempat/waktu, ucapan tokoh lain, atau punchline;
   - maksimal 5 kata;
   - di luar pita caption (y ≈ 1250–1420).

## Dari storyboard ke produksi
Storyboard → `episodes/<ep>/PLAN.md` (rentang frame dari VO) → `shots.json` → `Episode.tsx`. Kolom tambahan di
PLAN.md (cahaya, prop, SFX) mengikuti `rules-produksi.md`.
