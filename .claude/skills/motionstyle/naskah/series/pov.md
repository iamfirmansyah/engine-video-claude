# Format POV ("POV: kamu terbangun di zaman …")

Berlaku bersama `naskah/ATURAN.md`.

## Aturan
- Portrait 1080×1920, 30 fps, ±40–60 dtk. Frame 0 = subjek konkret + konflik (contoh: ujung tombak prajurit di depan muka kamu).
- POV orang kedua "kamu", langsung dibuka di dunia itu. Ada **jam yang berdetak** supaya penonton menunggu puncaknya. Sisipkan momen **FILM ✕ / NYATA ✓**, kail tiap 5–8 dtk, payoff = kesadaran yang membalik posisi penonton. CTA komentar paling banyak satu kalimat di visual terakhir.
- Hindari: daftar fakta datar, alur yang terlalu suram (jadi budak), "orang modern terlempar ke zaman barbar". Topik harus seru secara visual sejak judul. Tawarkan 2–3 sudut + konsep cover; cek video pesaing.
- Pace: visual ganti tiap 2–3 dtk; satu latar dipakai 2–3 shot lewat crop/pan/zoom + guncangan.
- Suara: **Bowo** eleven_v3, dipercepat 1.2×. VO ±80–120 kata ≈ 40–60 dtk. Cek salah ucap sebelum render.

## Visual: kit `59-pov-webcomic`
Webcomic SVG kode: tokoh "kamu" kepala telur putih (`kita/pov/kamu.js` + `POSES`), garis tinta bergetar tebal-tipis, latar lukisan kusam berlapis + kabut + grain, arsiran, banyak benda khas zaman. Latar digambar 1920×1080 lalu di-crop kamera portrait (`bidik()`: skala ≥1,78; pan horizontal). Ruang teks: pil atas ±y 150, caption ±y 1280–1500, wajah jangan di zona caption. **Frame uji 2–3 dulu** (hook, close-up kamu, latar lebar) sebelum membangun semua. Latar baru per lokasi = tambah fungsi di `kita/pov/bg.js` (±3–5 latar per Short; contoh bawaan: gerbang kota kuno, tembok bata, close-up), ID unik per instance.

## Cover
Pakai frame terkuat dari render (jangan bikin gambar baru): panel putih dengan tulisan tangan hitam 2–4 kata (Patrick Hand) di samping/bawah tokoh, panah coretan, jaga kepala & teks tidak terpotong. Di YouTube Shorts, pasang juga sebagai sampul Shorts lewat YouTube Studio (thumbnail API tidak muncul di feed Shorts).
