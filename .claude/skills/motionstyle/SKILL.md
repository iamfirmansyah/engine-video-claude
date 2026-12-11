---
name: motionstyle
description: Studio video pendek dari ketikan: naskah (Modern Story Arc + aturan tiap format), suara bebas pilih (ElevenLabs lewat konektor, rekam sendiri, atau TTS lain), visual dari 63 gaya kode HyperFrames/Three.js tanpa gambar AI, render, thumbnail, metadata. Series: cerita 3D toon bernarator pilihan A/B (banyak tokoh, HUD tawaran/jam mundur), what-if ("Bagaimana jika…", "Kalo lo jadi…"), misteri/horor/urban legend, POV zaman, clay 3D, showreel/iklan/tutorial "Claude made this", bikin dari nol ("benda raksasa, kok bisa…?"), explainer fakta, satire. Gaya mis. papan tulis, kapur, cetak biru, infografis, peta kuno, komik, cat air, wayang, neon, piksel, drama chat, promo, undangan, 3D low-poly/voxel/origami, kartun outline, stickman, horor cel-shaded, clay 3D, webcomic POV, showreel Clawd. Pakai saat pengguna minta bikin video/Short/Reel/TikTok apa pun atau menyebut format/gaya di atas.
---

# MotionStyle — naskah, suara, 63 gaya video, render

Satu mesin HyperFrames + 62 "kit gaya" (urut per kategori: Explainer 01–13 · Cerita 14–31 · Jualan 32–40 + 61 · 3D 41–51 + 62 · Sinematik 52–60), ditambah gaya **63 3D toon** yang bukan kit: dunianya shader GPU dari template `templates/toon3d.paket.json`. Tiap kit berisi tampilan lengkap gaya itu (latar, tekstur, sistem teks, transisi, primitif gambar/tokoh, adegan contoh) dan sudah diuji render. Video baru = pilih kit → tulis naskah → tulis adegan memakai primitif kit → cek → render.

- Pratinjau bergambar (tanpa render): `preview/format.jpg` (10 format), `preview/galeri-*.jpg` (63 gaya per kategori; satu gaya = dipotong dari sini, rumus di `MENU.md`), `preview/galeri.html`. Kirim/tunjukkan gambar ini setiap kali menawarkan pilihan format atau gaya (cara di `MENU.md`).
- Resep visual tiap gaya (palet hex, font, tata letak, gerak, ciri wajib, hindari): [`GAYA.md`](GAYA.md). **Baca resep gaya yang dipilih sebelum menulis adegan.**
- Kode kit: `engine/gaya/<slug>.js` — baca juga, terutama `info`, primitif yang diekspor, dan `adegan` contohnya.
- Mesin: `engine/index.html`, `engine/lib/` (lihat "Peta mesin" di bawah).
- Alat: `alat/buat.mjs` (proyek baru), `alat/vo.mjs` (olah VO + cek salah ucap), `alat/sinkron.mjs` (durasi + titik cek), `alat/uji.sh` (uji satu gaya), `alat/lembar.py` (lembar frame), `alat/buka_paket.py` (buka template paket, mis. toon3d).

## Mulai di sini: alur produksi satu video

**Lokasi skill:** `<skill>` = folder tempat SKILL.md ini berada. Skill bisa terpasang lewat menu Plugins (lokasinya bukan `.claude/skills/`), jadi path `.claude/skills/motionstyle/...` di dokumen ini dan file lain berarti `<skill>/...`: cari folder aslinya dulu (folder yang berisi SKILL.md ini) dan pakai path itu.

Pengguna bertanya cara pakai / "buka panduan motionstyle" → tampilkan isi `PANDUAN.md` di chat (bahasa awam).

**Langkah 0.** Sesi pertama, atau alat suara/render gagal → jalankan cek cepat di `SETUP.md` (suara bebas pilih: ElevenLabs lewat konektor, rekam sendiri, TTS/MCP lain, atau tanpa suara; lihat `produksi/VO.md`). Pengguna mengetik `/motionstyle` tanpa topik, "menu", atau "daftar gaya" → tampilkan **mode menu** (`MENU.md`): pilih format → (lihat 63 gaya / contoh gaya) → topik → produksi.

1. **Tentukan format** dari permintaan, lalu baca aturannya:

| Format | Aturan | Gaya kit utama | Suara (mode ElevenLabs) |
| --- | --- | --- | --- |
| What-if / "Kalo lo jadi…" | `naskah/series/whatif.md` | 52–58, 50, 13 | Cahaya (zombie/seram: Bowo) |
| Misteri / horor / urban legend | `naskah/series/misteri.md` | 60 (+57, 53) | Bowo |
| POV zaman | `naskah/series/pov.md` | 59 | Bowo |
| Clay 3D / remake reel 3D | `naskah/series/clay3d.md` | 51 | satu suara per karakter |
| Showreel / iklan / tutorial "Claude made this" | `naskah/series/showreel.md` | 39 | Cahaya semangat |
| Bikin dari nol ("<benda raksasa> kok bisa…?") | `naskah/series/bikin-dari-nol.md` | 13 | Cahaya |
| Explainer fakta | `naskah/series/fakta.md` | 06, 05, 09, 40, 13 | Cahaya |
| Satire rekap negeri | `naskah/series/satire.md` | 09, 26 | Bowo |
| Cerita 3D toon bernarator, pilihan A/B | `naskah/series/toon3d.md` | tanpa kit: `templates/toon3d.paket.json` (buka dengan `alat/buka_paket.py`) (shader GPU lokal, bukan mesin `engine/`) | narator + satu suara per tokoh |
| Bebas | — | pilih dari katalog di bawah | Cahaya |

2. **Ide** (kalau belum ada topik): `naskah/STRATEGI.md` (formula aktif, tes 1 detik, cara mencari & menyajikan ide).
3. **Naskah**: `naskah/ATURAN.md` (Modern Story Arc, blok hook & retensi, intensitas, retensi, aturan VO) + aturan format. Tampilkan lengkap di chat dengan label P/L.
4. **Gerbang**: tanya sumber suara (ElevenLabs / rekam sendiri / TTS lain / tanpa suara) kalau belum dipilih; naskah + biaya disetujui sebelum kredit berbayar.
5. **Suara**: `produksi/VO.md` (pilih suara, generate, `alat/vo.mjs`, cek salah ucap). **Audio**: `produksi/AUDIO.md` (tanpa musik).
6. **Visual**: pilih kit, baca resepnya di `GAYA.md`, buat proyek (alur di bawah), frame uji kalau gaya baru, loop kritik sampai ≥8 (`produksi/STUDIO.md`).
7. **Render, thumbnail, metadata**: `produksi/KEMAS.md` (upload hanya atas izin pengguna).

## Katalog (slug → kapan dipakai)

| Kelompok | Slug | Cocok untuk |
| --- | --- | --- |
| Explainer | `01-explainer-kosmik` | "gimana kalau…", sains, luar angkasa, makhluk imut |
|  | `02-matematika-gelap` | matematika, logika, rumus, paradoks |
|  | `03-papan-tulis-tangan` | keuangan pribadi, tips, tangan menggambar di whiteboard |
|  | `04-kapur-papan-tulis` | pelajaran sekolah, sains dasar |
|  | `05-cetak-biru` | cara kerja benda/alat, gambar teknik |
|  | `06-infografis-gerak` | angka, kebiasaan harian, statistik editorial |
|  | `07-balapan-grafik` | perbandingan data antar negara/merek dari tahun ke tahun |
|  | `08-peta-kuno` | sejarah perdagangan, penjelajahan, peta |
|  | `09-explainer-dokumen` | kasus, bukti, misteri sejarah, investigasi |
|  | `10-desktop-jadul` | kenangan/misteri komputer jadul |
|  | `11-tutorial-layar` | tutorial aplikasi langkah demi langkah |
|  | `12-peta-rute` | rute, lokasi, peta lingkungan |
|  | `13-bikin-dari-nol` | "<benda raksasa>, kok bisa …?" seri bikin dari nol: masalah → solusi (3D) |
| Cerita | `14-kartun-sejarah` | sejarah Indonesia, tokoh, peristiwa |
|  | `15-kartun-datar` | komedi sehari-hari, ojol, dialog |
|  | `16-kartun-retro-50an` | komedi slapstick, kabar lucu |
|  | `17-lukisan-bak-truk` | humor jalanan, slogan, maskot |
|  | `18-kertas-potong` | dongeng laut/alam, cerita haru |
|  | `19-cat-air-dongeng` | cerita haru keluarga, anak-anak |
|  | `20-komik-halftone` | komedi dua tokoh, plot twist |
|  | `21-sketsa-pensil` | cerita sunyi/haru, kenangan |
|  | `22-cukil-kayu` | puisi, cerita rakyat, kerja keras, kampung |
|  | `23-neon-retro` | kisah kota malam, neon |
|  | `24-piksel-16bit` | petualangan, pilihan interaktif |
|  | `25-wayang-kelir` | cerita rakyat Jawa, fabel |
|  | `26-kolase-zine` | tips langkah demi langkah, DIY, zine |
|  | `27-drama-chat` | drama grup chat (pesan suara, salah kirim, disematkan) |
|  | `28-kuis-interaktif` | kuis pengetahuan dengan ajakan komen |
|  | `29-survival-kotak` | petualangan game sandbox blok berpiksel: tambang, rakit, bertahan, orang pertama + hotbar (3D) |
|  | `30-poster-sinematik` | fakta dramatis, "gimana kalau" sinematik |
|  | `31-batik-gerak` | proses budaya/kerajinan |
| Jualan | `32-demo-aplikasi` | demo fitur aplikasi |
|  | `33-testimoni-chat` | ulasan pelanggan |
|  | `34-promo-kilat` | diskon, flash sale, voucher |
|  | `35-profil-perusahaan` | profil usaha, tim, lowongan |
|  | `36-undangan-elegan` | undangan pernikahan/acara |
|  | `37-logo-reveal` | pengungkapan logo (3 varian) |
|  | `38-sebelum-sesudah` | jasa bersih/renovasi/perawatan |
|  | `39-showreel-claude` | iklan/showreel/tutorial produk "Claude made this" |
|  | `40-bold-pop` | fakta cepat kuning-hitam di atas stok/foto |
|  | `61-kartu-ui` | promo SaaS/fitur: kartu UI morph tanpa potong (bar → ketik → kartu), letterbox + teks atas-bawah |
| 3D | `41-diorama-lowpoly` | proses langkah demi langkah (dari X ke Y) |
|  | `42-dunia-kotak` | cerita anak/petualangan voxel |
|  | `43-potongan-tanah` | pekerjaan bertahap di tanah, lapisan tanah, air tanah |
|  | `44-mainan-kayu` | edukasi balita, berhitung |
|  | `45-flanel-jahit` | resep masakan imut (SVG + filter flanel) |
|  | `46-origami` | cerita lembut, perjalanan |
|  | `47-denah-3d` | properti, denah & renovasi rumah |
|  | `48-studio-produk` | iklan app di HP 3D titanium (layar UI hidup, ikon 3D, kamera spline) |
|  | `49-karakter-3d-game` | komedi meme 3D |
|  | `50-lowpoly-senja` | what-if emosional keluarga, angka/waktu melayang (3D) |
|  | `51-clay-3d` | komedi karakter clay + robot oranye (3D clay) |
|  | `62-obby-plastik` | game parkour rintangan: gagal–coba lagi, teman main, nametag & chat (3D plastik) |
| Sinematik | `52-kartun-outline` | survival/what-if "kamu" di kota malam, emosi wajah, tokoh full body |
|  | `53-stickman-sinematik` | horor/thriller beraturan, ruang tertutup, banyak HP/pesan |
|  | `54-boneka-hangat` | sejarah/religi/perjalanan, kerumunan, episodik |
|  | `55-flat-vector` | sains/alam skala besar, hewan raksasa di kota |
|  | `56-vector-sinematik` | survival di satu tempat, tugas berhitung, denah, timer |
|  | `57-kepala-bulat` | horor kos/rumah, pilihan A/B, dialog keluarga |
|  | `58-kusam-bawah-laut` | dunia alternatif tenang-misterius, diagram |
|  | `59-pov-webcomic` | "POV: kamu terbangun di zaman …" |
|  | `60-horor-cel` | horor POV 3D cel-shaded (pintu, chat, lubang intip) |
|  | `63-toon3d` | cerita 3D kartun bertinta bernarator: banyak tokoh badan penuh, kompleks rumah/jalan/mobil, HUD tawaran & jam mundur, pilihan A/B. **Bukan kit**: dipilih → ikuti `naskah/series/toon3d.md` (tidak lewat `alat/buat.mjs`) |

Kalau pengguna tidak menyebut gaya: pilih yang paling cocok dengan subjek dari tabel, sebutkan pilihan + 1 alternatif dalam satu kalimat, lalu jalan (jangan menunggu kecuali pengguna minta memilih).

## Alur kerja visual (proyek dari satu kit)

1. **Pilih gaya** dan baca resepnya di `GAYA.md` + kit-nya.
2. **Naskah.** 4–12 adegan, total 15–40 dtk. Satu kalimat pendek per adegan (≤10 kata), 1–2 kata sorot `*kata*`. Kalimat pertama langsung ke konflik/subjek. Akhiri dengan adegan ajakan (CTA) yang memakai gaya itu sendiri. Aturan lengkap ada di `naskah/ATURAN.md` + `naskah/series/<series>.md` (Modern Story Arc, tanpa digit di naskah VO, suara per series, tanpa musik latar).
3. **Proyek.** `node .claude/skills/motionstyle/alat/buat.mjs projects/<id> <slug>` → `projects/<id>/video/` berisi mesin + `naskah.js` (naskah contoh gaya, siap diganti) + `adegan.js` (kosong).
4. **Adegan.** Isi `naskah.js`. Untuk adegan yang tidak ada di kit, tulis fungsi di `adegan.js` memakai primitif kit (`import * as G from "./gaya/<slug>.js"`) dan helper `lib/`. Gambar subjek konkret (bukan ikon abstrak), satu gerak utama + 1–2 gerak hidup per adegan, tak ada layar diam >1 dtk.
5. **VO (opsional).** Generate VO, transkrip per kata (`npx hyperframes transcribe … --language id`), isi `a.waktu` (detik tiap kata relatif awal adegan) dan `dur` tiap adegan dari transkrip, tambahkan `<audio id="vo" …>` di `index.html` (baris contoh sudah ada, tinggal dibuka komentarnya).
6. **Sinkron + cek.** `node alat/sinkron.mjs projects/<id>/video` (menulis `data-duration`, mencetak titik cek), lalu `npx hyperframes snapshot --at <titik> --no-end -o <folder>` dan `python alat/lembar.py <folder>` untuk satu lembar. Bandingkan dengan resep (palet, font, ciri wajib). `npx hyperframes check --json` harus 0 error.
7. **Render.** `npx hyperframes render . -q high -o ../renders/final.mp4` (3D: pastikan GPU terdeteksi; ±1–3 menit per 20 dtk).

Uji cepat sebuah gaya tanpa proyek: `bash alat/uji.sh <slug> <folder keluaran>` (memutar naskah contoh kit).

## Peta mesin (`engine/lib/`)

- `core.js` — `rencana(N)` (waktu adegan & kata), `kata(box, a, tl, {mode:"tinta|pop|naik|muncul|ketik", sorot})`, `ketik()`, `masuk(tl, el, t, "pop|jatuh|kiri|kanan|bawah|atas|pudar|cap|tumbuh|lipat|zoom|gambar")`, `gambar()` (stroke tergambar), `keluar()`, `kamera()`, `goyang()`, `hidup(tl, el, t0, t1, "napas|melayang|goyang|denyut")`, `kedip()`, `hitung()` (angka bergulir format id-ID), `h()`, `kanvas()`, `rng()`, `boot()`.
- `tekstur.js` — filter SVG: `goyah`, `kapur`, `pensil`, `catair`, `cukil`, `flanel`, `robek`, `bayang`, `nyala`, `emboss`; pola `titik`, `arsir`, `arsir-silang`, `grid-biru`, `grid-kertas`, `kotak-meja`; `butir()`, `vinyet()`, `kertas()`, `boil()` (line boil), `defs()`.
- `gambar.js` — `tangan({alat:"spidol|kapur|pensil|canting|jari"})`, `gambarDenganTangan()` (tangan mengikuti garis yang sedang digambar), `orangLidi()`, `ikon.*`.
- `insan.js` — **tokoh manusia BADAN PENUH detail (pakai ini untuk semua tokoh 2D)**: `insan({baju, rambut, topi, pose, sudut, eks, mata, kepala, bendaK, bendaN, ...})` dengan siku/lutut bersendi, tangan berjari, baju berkerah/kancing/saku, sepatu; `sendi(o)` titik sendi; animasi `bicaraI()`, `kedipI()`, `jalanI()`, `ayunI()`, `napasI()`.
- `tokoh.js` — `tokoh({...})` tokoh kartun bersendi (gaya `bulat`/`kurus`, rambut, jilbab, peci, helm, kacamata, kumis, ekspresi), `bicara()`, `jalan()`, `angkat()`, `duduk()`, `ekspresi()`.
- `ui.js` — `ponsel()`, `kursor()` (+`ke`, `klik`), `gelembung()`, `tombol()`, `kartu()`, `marquee()`, `stepper()`, `toast()`, `timerBulat()`.
- `bumi.js` — peta asli Natural Earth (domain publik): `DUNIA` (daratan dunia, equirectangular 720×360, `dunia(bujur, lintang)` → titik), `MALUKU` (Maluku–Banda 1:10 jt + `titik` nama tempat), `bolaBumi(r, {laut, darat, bujur})` bola Bumi flat dengan benua asli, `putarBumi(tl, el, t0, dur, derajat)` rotasi arah asli. **Jangan menggambar benua/pulau dengan gumpalan karangan; pakai pustaka ini.**
- `tiga.js` — `panggung(ctx, {preset:"siang|malam|studio|putih|hangat", dof, bloom})`, material `datar/halus/plastik/kaca/toon/kayu/kertas3`, `kotak/bola/silinder/pohon/orang/voxel`, `teksturKanvas()`, `jalur()`, `jalurKamera(A, STASIUN)`.

Aset bersama gaya 3D & sinematik (39, 40, 51–60) ada di `engine/gaya/kita/` (rig/set SVG lama, `pov/`, `toon/` mesin horor, `clay/` mesin clay, `clawd.js`). Pustaka yang membuat canvas saat dimuat (toon, clay) wajib diimpor dinamis di `setup`, karena `alat/*.mjs` mengimpor kit di Node.

Kontrak kit (`engine/gaya/<slug>.js`): `info` (nama, palet, font), `setup(ctx)` (latar & lapisan tetap), `teks(ctx, a)` (sistem teks gaya), opsional `transisi(ctx, prev, a)` dan `akhir(ctx)`, `adegan` (fungsi adegan bernama, `default`), `contoh` (naskah uji). Gaya 3D/kanvas mengisi `ctx.render = (t) => …` di `setup`; mesin memanggilnya tiap seek.

## Jebakan yang sudah ketemu (wajib diikuti)

1. **Jangan animasikan elemen SVG yang punya atribut `transform`** (posisi dari `translate(...)`): GSAP menimpanya dan objek melompat. Bungkus: `<g transform="translate(x y)"><g class="obj">…</g></g>` lalu animasikan `.obj`.
2. **Font**: semua font sudah disertakan sebagai file di `assets/fonts` dan dideklarasikan di `index.html`. Teks dibuat lewat skrip, jadi font "bawaan" HyperFrames tidak terdeteksi otomatis; kalau menambah font baru, tambahkan file + `@font-face`.
3. **Angka**: jangan `tl.set(el, {textContent: "1.670"})` — GSAP membacanya sebagai desimal. Pakai `hitung()` atau `innerHTML`.
4. Semua gerak harus fungsi dari waktu timeline: tanpa `Math.random()` (pakai `rng(seed)`), tanpa timer, tanpa `repeat:-1` (pakai loop `for` atas waktu seperti di `hidup()`).
5. 3D: kamera terlalu dekat adalah kesalahan paling sering — mulai dari `jarak` 1.6–2 di `jalurKamera` lalu dekatkan. Layar tegak membuat bidang horizontal sempit: untuk bidikan lebar (denah, eksterior) pakai FOV ≥45°. Pastikan tidak ada objek di antara kamera dan subjek.
6. Teks di atas lapisan adegan: lapisan adegan z-index 10; overlay kit z-index 40–60. Kartu CTA yang harus menutup rangka kit: set `g.style.zIndex` lebih tinggi.
7. Snapshot >9 frame dipecah jadi beberapa contact sheet; pakai `alat/lembar.py` untuk satu lembar.
8. Gerak "stop-motion"/"on twos": pakai `ease: "steps(n)"` (n ≈ durasi × 12).
9. Kamera geser+zoom di atas peta SVG besar: jangan tween `x/y/scale` + `svgOrigin` di `<g>` (posisi meleset saat zoom-out). Tween objek proxy `{x,y,k}` dan tulis `setAttribute("transform", …)` di `onUpdate` (contoh: `08-peta-kuno.js`).
10. Diorama berlapis (kertas potong): objek yang harus terlihat ditaruh di antara lapisan, di atas garis ombak berikutnya, bukan di bawahnya.
12. Kit yang memuat skrip global lama pakai `muatSkrip("gaya/kita/x.js")` (core.js) di `setup`. Jangan pilih elemen rig dengan `[id^="..."]` yang terlalu umum (contoh: `cw-e` ikut kena `cw-eyes`).
13. Tokoh manusia selalu BADAN PENUH (kaki & sepatu kelihatan) — jangan setengah badan atau kepala+badan saja; taruh meja/benda di BELAKANG tokoh, bukan menutupi kakinya.
11. Subjek harus besar: tokoh/objek utama mengisi ≥40% tinggi frame (referensi selalu close-up). Teks UI di dalam ponsel/jendela minimal 38–46px.

## Asal & lisensi

Gaya-gaya ini direkonstruksi dari pengamatan visual video contoh publik (palet, komposisi, ritme). Tidak ada kode, aset, cerita, tokoh, atau merek pihak lain yang disalin; semua naskah contoh, tokoh, dan gambar di kit ditulis ulang. Jangan memakai nama merek/tokoh milik pihak lain di video hasil. Font: OFL/Apache (Google Fonts), lisensi di `engine/assets/fonts/OFL.txt`. Three.js: MIT.
