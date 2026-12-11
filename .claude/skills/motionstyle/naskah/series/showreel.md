# Format SHOWREEL / IKLAN PRODUK / TUTORIAL ("Claude made this")

Berlaku bersama `naskah/ATURAN.md`.

## Standar minimum
- **Satu dunia, kamera hidup:** semua objek ditaruh di satu bidang besar; pindah antar stasiun dengan whip-pan expo ≤0,45 dtk + speed lines; objek berikutnya selalu sudah ada di samping.
- **Tempo cepat:** kejadian visual tiap **0,3–0,8 dtk** (punch-zoom di kata kunci, flash tiap ganti bagian, burst saat objek pop, angka/stempel dihentak 2,4→1 power4.in, judul kinetik per kata). Drift kamera pelan 2–4 dtk terasa lambat dan kaku.
- **Tidak ada yang diam:** stasiun bergoyang pelan, garis putus berjalan, isi layar/HP beranimasi.
- **Karakter pemandu yang menjelaskan:** gelembung bicara tiap kalimat, ganti mata, prop, jalan, loncat. Konten tentang Claude cocok memakai maskot piksel Clawd (`kita/clawd.js`).
- **Gaya stiker:** garis tinta 4–6 px + bayangan keras `9px 9px 0 #1b1d24`, kertas krem + grain, aksen oranye `#ff5a1f`, judul Inter 800 + kata kunci Fraunces italic oranye. UI datar diam di tengah layar = membosankan.
- **Isi asli > mockup:** ambil foto, logo, font, warna dari situs produk (`npx hyperframes capture <url> --json`); jangan menggambar ulang UI dari imajinasi.

Kit: `39-showreel-claude`. Komposisi dunia penuh: `templates/showreel/world_clawd.html` (helper `cam/punch/flash/burst/whip/words/slam/pop/typeW/draw`, maskot `say/face/eyes/walk/prop/spin/hop/wave`).

## Aturan kerja
- Ikuti struktur referensi sedekat mungkin (kamera, tipografi, warna, beat, penutup). Kalau ada referensi kedua untuk urutan langkah, urutan dari yang kedua, gaya dari yang pertama.
- Kunci keputusan sebelum keluar kredit: bingkai (ikut referensi / full 9:16), suara, contoh, alat yang disebut, CTA. Perubahan di tengah = VO berkali-kali.
- Bingkai perangkat: monitor/laptop/HP dari kode (Three.js + layar DOM dipin homografi) atau foto layar hijau milik pengguna (`templates/showreel/prep_bg.py`, `find_screens_2layar.py`, `frame_laptop.html`). Bingkai membuat isi kecil di HP: tawarkan versi full 9:16.
- Tutorial untuk umum: sebut hanya alat gratis/dasar (Node.js, HyperFrames, Three.js, FFmpeg) kecuali diminta lain.
- Naskah `artifacts/script.md`: hook → build → body → payoff → CTA. Ejaan fonetik: "Nod J S", "Klod", "E Ay".
- **Suara Cahaya semangat** (eleven_v4, `[excited]`/`[enthusiastic]` tiap 2–3 kalimat + tanda seru). Gaya suara baru: kirim sampel ±15 dtk dulu sebelum full.
- **Frame uji** 15–20 dtk pertama dulu.

## Kamera 3D halus
Jangan merangkai kamera dari tween expo yang berhenti-mulai. Pakai satu jalur spline (Hermite lewat titik kunci, kecepatan menyambung); whip = segmen sendiri. Ukur kecepatan di layar (target puncak ≤ 15–20 px/frame 60 fps); titik kunci terlalu rapat = laju "patah". Lompatan > 240 px/frame = potongan, tanpa motion blur.

## Remake "sama persis"
Shot list 8 fps bertimestamp dari referensi; kunci detik adegan ke referensi, geser VO per kalimat ke slot referensi; bandingkan `npx hyperframes snapshot --against ref.mp4`.

## Jebakan teknis
id host = data-composition-id (jangan ada id sama di dalam) · `filter: blur` di induk membuat 3D gepeng · rotasi kamera di wrapper terpisah · judul di atas latar gelap butuh pita krem · tween `fontSize` gagal lint → pakai `scale` · tween `boxShadow` format awal & akhir harus sama · teks `THREE.` di HTML memicu lint, tulis `T&#72;REE.`.

## Biaya acuan
VO Cahaya v4 ±17 kredit per detik jadi (90 dtk ≈ 1.600); patch satu kalimat 30–80; sampel ±280. Bingkai & SFX gratis.
