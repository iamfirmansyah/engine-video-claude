# Mode MENU

Jalankan saat pengguna mengetik `/motionstyle` **tanpa topik**, `/motionstyle menu`, "menu", "daftar gaya", "mau bikin video tapi bingung", atau "pilihannya apa aja". Semua tampilan dalam bahasa pengguna (default Bahasa Indonesia), langsung di chat.

`<skill>` = folder skill ini. Gambar pratinjau sudah tersedia (tidak perlu render):
- `preview/format.jpg` — 10 kartu format bergambar.
- `preview/galeri-explainer.jpg`, `galeri-cerita.jpg`, `galeri-jualan.jpg`, `galeri-3d.jpg`, `galeri-sinematik.jpg` — 63 gaya per kelompok, bernomor.
- Gambar satu gaya = potongan dari galeri kategorinya (lihat "Potong satu gaya").
- `preview/galeri.html` — semua gaya dalam satu halaman (dibuka di browser).

## Cara menampilkan gambar (pilih yang tersedia, urut dari atas)
**Jangan** menampilkan gambar dengan markdown `![](path)` ke file lokal/folder skill: di chat itu tampil sebagai gambar rusak.

1. **claude.ai / aplikasi Claude (chat biasa, skill diunggah)**: folder skill hanya bisa dibaca (biasanya `/mnt/skills/user/motionstyle/`; pakai folder tempat `SKILL.md` ini dibaca). Salin gambarnya ke folder keluaran lalu tampilkan dengan alat penampil file (mis. `present_files`):
   `mkdir -p /mnt/user-data/outputs && cp <skill>/preview/format.jpg /mnt/user-data/outputs/`
   Gambar potongan satu gaya juga ditulis langsung ke `/mnt/user-data/outputs/`.
2. **Claude Code (aplikasi desktop tab Code)**: folder skill/plugin berada **di luar direktori kerja**, jadi kartu file dari situ tampil "tidak dapat dimuat". Salin dulu gambarnya ke folder scratchpad sesi (kalau system prompt menyebutnya) atau ke `./.motionstyle/` di folder kerja, lalu kirim salinannya dengan `SendUserFile` (`display: render`):
   `mkdir -p .motionstyle && cp "<skill>/preview/format.jpg" .motionstyle/`
   Gambar potongan satu gaya juga ditulis ke folder yang sama. Jangan pernah mengirim path di dalam folder skill/plugin.
3. **Claude Code di terminal**: buka di penampil bawaan: Windows `start "" "<path>"`, macOS `open "<path>"`, Linux `xdg-open "<path>"`. Untuk galeri lengkap buka `preview/galeri.html`.
4. Tidak ada alat file sama sekali → jangan tulis path yang tidak bisa dibuka pengguna; cukup tampilkan teks menu.

Kalau gambar gagal tampil, jangan mencoba berulang-ulang: lanjutkan dengan teks menu.

Gambar selalu ditemani teks menu di bawah (pengguna harus bisa memilih walau gambar tidak tampil).

## Potong satu gaya dari galeri
Galeri kategori: `galeri-explainer.jpg` (01–13), `galeri-cerita.jpg` (14–31), `galeri-jualan.jpg` (32–40), `galeri-3d.jpg` (41–51), `galeri-sinematik.jpg` (52–60). Untuk nomor `NN`: `i = NN − nomor pertama kategori`, `X = 22 + (i mod 5) × 238`, `Y = 150 + floor(i / 5) × 476`, lalu
`ffmpeg -y -loglevel error -i "<skill>/preview/galeri-<kategori>.jpg" -vf "crop=216:384:X:Y,scale=432:768:flags=lanczos" "<folder sementara>/gaya-NN.jpg"`
Contoh 60 (sinematik, i = 8): X = 22 + 3×238 = 736, Y = 150 + 1×476 = 626.

## Langkah 0 — cek kesiapan (sekali per sesi, diam-diam kalau beres)
Ikuti `SETUP.md` bagian "Cek cepat". Masalah (Node/ffmpeg belum ada; ElevenLabs hanya kalau pengguna memang mau memakainya) disebut dalam **satu baris** di bawah menu, bukan di atas; visual tetap bisa jalan.

## Langkah 1 — SAMBUTAN + MENU FORMAT, lalu tunggu jawaban
Kirim `preview/format.jpg`, lalu tampilkan teks ini (contoh judul boleh diganti yang lebih segar), lalu akhiri giliran:

```
🎬 MOTIONSTYLE
Ketik ide, jadi video vertikal siap upload: naskah, suara, animasi, thumbnail.
Semua visual digambar pakai kode (tanpa gambar AI), 63 gaya siap pakai.

Mau bikin apa?

 1 🧟 What-if          "Kalo lo jadi nyamuk di kamar kos"
 2 👻 Horor / misteri  "Kasir minimarket ini melayani pembeli yang sama tiap jam 3 pagi"
 3 🏯 POV zaman        "POV: kamu bangun di zaman Majapahit"
 4 🏗️ Bikin dari nol   "Terowongan, kok nggak runtuh?"
 5 🧸 Clay 3D          komedi karakter clay + robot
 6 ✨ Showreel / iklan promo produk, tutorial, "Claude made this"
 7 🗞️ Satire           rekap kegilaan berita minggu ini
 8 💡 Explainer fakta  "Ternyata ini alasan kursi pesawat warnanya biru"
 9 🏘️ 3D toon A/B      "Rumahmu mendadak ditawar dua miliar. Jual atau tunggu?"
10 🎨 Bebas            topik apa saja, pilih sendiri dari 63 gaya

👉 Ketik nomor + topik → mis. 2 hantu di parkiran mal
👉 Ketik  gaya  → lihat 63 gaya visual bergambar
👉 Ketik  ide 1 → dicarikan ide dulu
```

## Langkah 2 — "gaya" (atau pilih 10): GALERI 62 GAYA
Kirim kelima `preview/galeri-*.jpg` (urutan: explainer, cerita, jualan, 3d, sinematik). Kalau gambar tidak bisa dikirim, buka `preview/galeri.html` (cara 2) atau beri path-nya. Lalu tampilkan teks ringkas ini (isinya dari tabel Katalog di `SKILL.md`, jangan mengarang gaya baru):

```
🎨 62 GAYA VISUAL — ketik nomornya

📚 EXPLAINER  01 kosmik · 02 matematika gelap · 03 papan tulis · 04 kapur · 05 cetak biru · 06 infografis
              07 balapan grafik · 08 peta kuno · 09 dokumen · 10 desktop jadul · 11 tutorial layar · 12 peta rute · 13 bikin dari nol
📖 CERITA     14 kartun sejarah · 15 kartun datar · 16 retro 50an · 17 bak truk · 18 kertas potong · 19 cat air
              20 komik · 21 sketsa pensil · 22 cukil kayu · 23 neon · 24 piksel · 25 wayang · 26 kolase · 27 drama chat
              28 kuis · 29 survival kotak · 30 poster sinematik · 31 batik
🛍️ JUALAN     32 demo aplikasi · 33 testimoni · 34 promo kilat · 35 profil perusahaan · 36 undangan
              37 logo reveal · 38 sebelum–sesudah · 39 showreel stiker · 40 bold pop · 61 kartu UI
🧊 3D         41 diorama · 42 dunia kotak · 43 potongan tanah · 44 mainan kayu · 45 flanel · 46 origami
              47 denah 3D · 48 studio produk · 49 karakter game · 50 low-poly senja · 51 clay · 62 obby plastik
🎥 SINEMATIK  52 kartun outline · 53 stickman · 54 boneka hangat · 55 flat vector · 56 vector survival
              57 kepala bulat · 58 bawah laut · 59 POV webcomic · 60 horor cel · 63 3D toon A/B

👉 Ketik nomor gaya (mis. 60) untuk lihat lebih dekat, atau nomor + topik untuk langsung mulai.
```

## Langkah 3 — nomor gaya tanpa topik: tunjukkan lebih dekat
1. Kirim gambar gaya itu (potong dari galeri, tanpa render).
2. Tulis 2–3 baris resepnya dari `GAYA.md` (rasa visual, cocok untuk apa) + format yang paling pas + 2 contoh topik.
3. Tawarkan: "mau lihat contoh bergeraknya? (render ±1–3 menit, gratis)". Kalau ya: `bash <skill>/alat/uji.sh <slug> <folder sementara>` lalu kirim `lembar.jpg`.
4. Tanya topiknya.

## Langkah 4 — nomor format/gaya + topik: mulai produksi
Masuk ke "Mulai di sini" di `SKILL.md`: baca aturan format → (ide bila diminta) → naskah lengkap berlabel P/L di chat → gerbang naskah + biaya → VO → visual → loop kritik → render → kemas. Saat menunjukkan naskah, kirim juga gambar gaya yang dipilih (potong dari galeri) supaya pengguna tahu tampilannya. Kalau format dipilih tanpa gaya, pilih gaya sendiri dari kit utama format itu dan sebutkan pilihannya + satu alternatif.

## Aturan menu
- Jangan langsung menulis naskah sebelum pengguna memilih format/topik.
- Jangan generate VO/kredit apa pun di mode menu (pratinjau & render contoh gratis).
- Kalau pengguna langsung memberi topik lengkap (`/motionstyle kalo lo jadi kecoa`), lewati menu: tebak format, sebutkan pilihannya + kirim gambar gayanya, lanjut.
