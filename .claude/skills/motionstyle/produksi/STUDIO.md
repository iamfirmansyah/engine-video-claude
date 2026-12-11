# Aturan studio, brief sutradara, loop kritik

## Inti
Prompt cuma 10%; 90% "harness": aturan studio, aset asli, referensi, file gaya + spec, grid ketukan, loop kritik. Iterasi itu metodenya, bukan kegagalan.

## Kontrak render
Film = fungsi murni dari waktu (seek-safe): tanpa CSS transition, setTimeout, rAF, state antar-frame; noise di-seed (`rng()`), jangan `Math.random`. Encode H.264 yuv420p.

## Default yang DILARANG
Judul di tengah di atas gradient · semua elemen masuk dengan fade · label di pojok + border frame · glow di UI · partikel generik · easing memantul berlebihan · layar diam tanpa kejadian.

## Wajib
- Satu font display + satu font UI + satu warna aksen (kecuali gaya menentukan lain).
- Ada hal baru di layar tiap kalimat (showreel: tiap 0,3–0,8 dtk; Short lain: paling lama tiap 2–4 dtk).
- Hook = gambar paling mencolok di 0–2 dtk; payoff visual tiap 3–5 dtk; frame terakhir menyiapkan frame pertama (loop).
- Aset asli (screenshot/logo/foto produk milik pengguna), jangan menggambar ulang UI dari imajinasi. Visual = kode (SVG/CSS/Three.js) atau stok berlisensi bebas; skill ini tidak memakai generator gambar/video AI.
- Subjek besar (≥40% tinggi frame); teks UI ≥38–46 px; keterbacaan dicek di lebar 360 px.
- **Jangan downgrade:** versi baru minimal setara karya terbaik sebelumnya; frame uji dulu kalau gaya baru.

## Loop kritik (sebelum menunjukkan apa pun / render penuh)
1. Snapshot satu frame per kalimat/ketukan → satu lembar (`alat/lembar.py`), LIHAT.
2. Skor 1–10: hook 0–2 dtk · keterbacaan HP · kualitas gerak (rig tidak kaku, tidak tembus mesh) · variasi · komposisi · akurasi gaya · sinkron suara (+ sumbu khusus format: horor tidak boleh terasa kartun anak, konsistensi karakter "kamu").
3. Perbaiki 3 masalah terburuk. Ulangi sampai **semua ≥8**. Catat skor + masalah tiap ronde di `projects/<id>/review/REVIEW_LOG.md`.
4. Jalankan terus tanpa bertanya ke pengguna tiap putaran sampai target tercapai.
5. Jujur: skor sendiri dari frame diam cenderung lebih longgar dari penilaian manusia; sebutkan apa yang belum dicek (gerak, audio).

## Brief sutradara (proyek besar)
Film dalam satu kalimat · referensi (pertahankan/dorong apa) · alat & budget · bible karakter (proporsi, palet, kunci identitas) · look 3–5 baris · beat sheet bertimestamp · teks di layar · gerbang kerja (rencana → rig → still → animatic → full pass → polish → audio → render) · loop kritik per shot · deliverables (`final.mp4`, `contact.png`, poster).

## Mencuri GAYA referensi (bukan isinya)
Ambil frame tiap 0,5 dtk → `style_guide.md` (palet, tipe huruf, panjang shot, transisi, kamera, tekstur, cara teks masuk/keluar) → shotlist. **Ambil tata bahasanya, jangan isinya, logo, atau karakternya.** Gaya baru yang mau dipakai ulang bisa disimpan sebagai kit baru di `engine/gaya/` + resep di `GAYA.md`.

## Grid ketukan = VO
Tanpa musik, grid-nya timestamp kata dari transkrip: awal kalimat = "downbeat" (ganti adegan/morph besar), kata ditekankan = "beat" (pop, slam, SFX).
