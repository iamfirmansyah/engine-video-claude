# Format CLAY 3D (komedi karakter clay + robot, remake reel 3D)

Berlaku bersama `naskah/ATURAN.md`.

## Aturan
- Sering berupa remake reel referensi: **ikuti referensi** (angle POV, urutan adegan, pola naskah, format 9:16/16:9); yang beda cuma gaya visual & karakter sendiri.
- Visual Three.js kode: kit `51-clay-3d` (modul di `engine/gaya/kita/clay/`). Kualitas: kamar malam realistis (jendela berpemandangan, kasur, rak, kipas, tanpa neon), warna tidak terlalu terang, tangan berjari, GTAO + bokeh + bloom tipis.
- **Rig penuh, tidak kaku:** IK dua tulang tangan & kaki (tangan benar-benar menyentuh keyboard/HP), ekspresi (kelopak, alis, arah mata, mulut), gesture tepat waktu (shrug, nunjuk, menoleh). Robot hidup lewat squash/stretch, lean, napas, keringat, ganti bentuk mata.
- **Suara:** satu take per karakter berisi semua kalimatnya (eleven_v3), suara berbeda untuk tiap karakter (cari di `creative_list_voices`: anak muda laki-laki, robot, perempuan muda). Emosi suara ikut keadaan karakter per babak; arahkan dengan tag per kalimat.
- Audio tanpa musik (kecuali diminta). SFX sintesis untuk benda di layar: ketikan, ping, servo, colok, petir, kain.

## Modul (`engine/gaya/kita/clay/`)
`core.js` (clay(), skinMat, canvasTex, bump clay/rajut/kain, palet, rng, smooth) · `kid.js` (buildKid/poseKid: IK, handQuat, jari, wajah) · `bot.js` (buildBot/poseBot: squash, hop, lean, look, glow, keringat, mata) · `room.js` (buildRoom, buildLaptop keyWorld/pressKeys) · `stage.js` (renderer, ACES, bayangan, GTAO, bokeh, bloom) · `props.js` (topi, uap, kilau). Kit 57 memakai `a.kamera`, `a.bot`, `a.anak`, `a.layar`. Untuk film panjang: tulis director sendiri (track keyframe + `renderAt(t)` dari `hf-seek`, daftar `SHOTS` + `CAM`).

## Pelajaran revisi (cek sebelum kirim)
1. Bisa dibaca tanpa suara: aksi terlihat dari gambar (robot loncat di keyboard + daftar tugas dicentang). Robot yang cuma "gerak-gerak" tidak terbaca.
2. Logika adegan: setelah tokoh keluar frame, tidak ada dialog ke dia.
3. Jeda sebelum menjawab (titik-titik mengetik 0,6–1 dtk) dan ada fase kerja sebelum hasil muncul.
4. Kain/selimut tidak boleh menembus badan.
5. Jalur jalan antar karakter jangan memotong badan karakter lain.
6. Emissive glow maks ±0,6, lebih dari itu clay jadi pucat.
7. Ejaan khusus bisa merusak TTS; kalau salah dengar, coba ejaan biasa dulu.
8. Lembar frame tiap babak sebelum render penuh, termasuk frame transisi.

## Alur
Bedah referensi (unduh reel, lembar frame, transkrip; catat shot, angle, beat, durasi) → naskah mengikuti beat → **gerbang** (P/L, suara per karakter, rencana shot) → VO per karakter, potong per kalimat, cek salah ucap → adegan per babak + lembar frame + loop kritik → render → `final.mp4` + versi kecil untuk HP + thumbnail + metadata.
