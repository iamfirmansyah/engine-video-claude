# Cerita 3D Toon bernarator (pilihan A/B)

Video 3D bergaya kartun bertinta: dunia luar ruang (kompleks rumah, jalan, mobil), banyak tokoh badan penuh, **narator** + kutipan dialog tokoh, HUD di dunia (papan tawaran, jam mundur, label harga + panah), sering ditutup pilihan **A/B** yang memancing komentar. Patokan: `templates/toon3d/contoh/contoh_frame.jpg` + `thumbnail.png` (episode contoh, 55 dtk, 60 fps).

**Pemicu:** pengguna minta cerita 3D kartun bernarator dengan banyak tokoh, cerita pilihan A/B, "kayak reel 3D toon ini", atau episode lanjutan cerita toon3d. Bukan untuk POV tanpa narator.

**Beda dengan format lain:** format ini TIDAK memakai mesin kit (`engine/`). Dunianya shader GLSL yang dirender Chrome di GPU lokal (`lokal/render.cjs`); HyperFrames hanya untuk HUD + caption di atas video dasar. Syarat tambahan di `SETUP.md` → "Format toon3d".

## Jalan yang sudah TERBUKTI GAGAL (jangan diulang)
| Dicoba | Hasil | Gantinya |
| --- | --- | --- |
| Menebak referensi 2D padahal 3D | gaya salah total | Ukur frame rapat (badan berputar, mobil berputar, paralaks) sebelum menyebut 2D/3D |
| `npx hyperframes render` untuk shader 3D | di Windows (Direct3D) kompilasi tidak selesai, 0 frame | `lokal/render.cjs` (Vulkan/Metal): ±0,1 dtk per frame 1080x1920 |
| Posisi tokoh digeser smoothstep, kaki berayun sinus | "jalan cuma ngeslide" | `jalan()`: tapak terkunci, fase = jarak/langkah, IK, guling tumit-ujung kaki |
| Tokoh diam beku | "kaku banget" | Napas, pindah tumpuan, kedip, lirik, tangan kecil dari `u_time` + benih tokoh |
| Tokoh menatap lurus/acak | pandangan, ekspresi, gestur tidak nyambung cerita | `lihat(titik dunia)` untuk SETIAP tokoh di SETIAP bidikan, `gm()` gestur, `talk` ekspresi sesuai kalimat |
| Tanda rotasi tunduk/condong (`rot(-x)` pada yz) | kepala mendongak padahal harus menunduk | `rot(+x)` = ke depan; cek frame zoom tokoh menunduk ke HP/kertas tiap rig berubah |
| `lay(t)` per piksel untuk kode garis tinta | garis hitam bergeser di mobil/pohon saat kamera bergerak | `lay(jarak pusat objek)` |
| Kamera bebas menurut selera | angle tidak sejajar referensi | Lembar 3 frame tiap bidikan referensi, cocokkan tinggi tokoh di layar, kiri/kanan, arah dorong/mundur |
| Bunyi latar terus-menerus (detak jam, dengung, siaran) | menutupi VO dan terasa aneh | SFX hanya ketukan/benda di layar; cek ulang transkrip pada audio FINAL |
| Close-up rapat terus | dialog terasa sesak | Bidikan menengah + lewat bahu lawan; close-up cuma sengatan |

## Langkah (⛔ = gerbang pengguna; kalau pengguna menyerahkan semua, jalan terus dan laporkan di akhir)

**1. Salin template:** `python .claude/skills/motionstyle/alat/buka_paket.py .claude/skills/motionstyle/templates/toon3d.paket.json projects/<id>` (template dibungkus satu berkas paket; kalau yang ada folder `templates/toon3d/`, pakai `cp -r` folder itu) (episode lanjutan: pakai proyek lama, tambah bidikan). Isi `lokal/` = episode contoh (12 tokoh, rumah, 23 bidikan); ganti per video. Cerita contohnya jangan dipakai ulang: tulis cerita sendiri.

**2. Bedah referensi** (kalau ada reel referensi; minta pengguna mengirim file videonya) → `projects/<id>/referensi/`:
- Transkrip (`npx hyperframes transcribe ref.mp4`) → kalimat + detik; pisahkan narator vs suara tokoh.
- Batas bidikan (perubahan frame besar), lalu **satu lembar 3 frame per bidikan** (ffmpeg `select=eq(n,..)` + `tile=12x..`, 165 px). Catat per bidikan: kamera (dorong/mundur/geser/ikut), tinggi tokoh di layar, siapa di kiri/kanan/depan, siapa melihat apa, gestur, HUD.
- Gerak tokoh: lembar frame rapat jalan/lari (10–12 fps): langkah/dtk, rentang kaki, naik-turun badan, ayun lengan.
- Tulis tabel bidikan di `artifacts/bedah.md` (dtk | kamera | isi | kalimat asli | arah versi kita).
- Yang ditiru hanya **kualitas & ritme** (kamera, kepadatan, gerak). Cerita, tokoh, nama, kalimat: karangan sendiri.

**3. Desain tokoh & lokasi ⛔:** tunjukkan lembar desain sebelum naskah. Tokoh baru = sel atlas di `lokal/atlas/cast.jsx`/`head.jsx`/`edit.jsx` (`ID`, `CAST`), lalu `node lokal/atlas/gambar.cjs lokal/atlas/edit.jsx lokal/assets/tex wa,wb,bd,kn,rm,wc`. Sel: `wa` diam, `wb` bicara/merem, `wc` cemas, `bd` baju depan, `kn` kain, `rm` rumah/papan/uang/kontrak. Warna kulit/baju/celana per tokoh di larik `SK/TP/SV/CFc/LG/SO/BOT/SAN` di `orang.glsl`; topi/rambut di `topi()`. Maks 12 tokoh per atlas (4x3). Wajah: mata besar putih berlingkar tinta, alis tebal, garis tepi tebal, shading 2 tingkat.

**4. Naskah ⛔** (`naskah/ATURAN.md`): mulai di tengah konflik, puncak tiap 5–8 dtk, tutup dengan pilihan A/B + satu kalimat ajakan komen. Tanpa digit di naskah VO, "HP" ditulis `ha-pe`, label P/L. Narator + kutipan dialog tokoh dipisah. Tiap kalimat = satu bidikan.

**5. Suara** (`produksi/VO.md`, sumber bebas pilih): narator **satu take** berisi semua kalimat narasi (paragraf per kalimat + tag emosi), tiap tokoh **satu take** untuk kalimatnya (contoh: 6 suara ±1.450 kredit ElevenLabs). Simpan ke `assets/audio/<nama>.mp3`, cek salah ucap. Isi `SEG` (`"kata@detik"` per kata, dari stempel waktu ElevenLabs atau transkrip `npx hyperframes transcribe`), `TEMPO`, `NADA`, `JEDA` di `artifacts/naskah.py` → `python artifacts/naskah.py` = potong, tempo, level, `waktu.json`, `vo_full.wav`, data mulut 60 fps.

**6. Garis waktu:** `artifacts/garis.py` (daftar `B` = batas bidikan pada kata VO) → `lokal/adegan.json` (60 fps, bidikan, data mulut, daftar uji).

**7. Bidikan** di `adegan()` (`lokal/assets/glsl/dunia.glsl`, id 31..): untuk tiap bidikan tulis kamera (`cRo`, `cTa`, `cLn`, gerak pakai `c` 0..1 dengan `e`/`m`), tokoh (`add`/`jalan`), lalu **`lihat()` untuk setiap tokoh**, `gm()` gestur, `talk` ekspresi, mobil (`car`/`carG`, `MB[i].dr` pintu).
- Kamera menghadap +z → kanan layar = -x.
- Kecepatan: jalan ±2,3 langkah/dtk (langkah 0,6–0,65 m), lari ±3,3 (0,85 m). `f` naik linear terhadap `c`, jangan smoothstep posisi.
- Tinggi tokoh di layar = 1,75 · cLn / jarak.
- Pose: 0 bebas, 1 tali ransel, 2 koper tertutup, 3 koper terbuka, 4 lambai kunci, 5 HP, 6 tangan terbuka, 8 lari, 9 kipas uang, 10 kontrak + tas, 11 cengkeram (`cengkeram()`), 12 pena (`GRIP`), 13 tangan bertaut, 14 cek jam (`gm` HP→jam). `talk`: 0 diam, 1 bicara (mulut ikut suara), 2 tawa, 3 cemas, 4 cemas bicara, 5 kaget.
- Benda yang dibicarakan tokoh harus terlihat di tangannya; benda dipegang menempel ke tangan, bukan melayang.
- Latar padat (pagar, pot, got, kabel), tidak ada benda di badan jalan.

**8. Uji (wajib sebelum render penuh):** `cd lokal && python uji_gerak.py` (selip < 5 mm, tembus tanah < 1 mm, tungkai ≤ 0,75; membaca semua `jalan(...)`) dan `python tembus.py` (harus NOL). Lalu `node render.cjs lembar renders/lembar.jpg` (3 frame tiap bidikan, ±2 menit termasuk kompilasi) → bandingkan dengan lembar referensi; zoom tangan, wajah menunduk, HP, pena.

**9. Render & poles sampai skor ≥ 8** (`produksi/STUDIO.md`, loop tanpa tanya): `node render.cjs video renders/dasar.mp4` (kompilasi ±120 dtk, lalu ±0,1 dtk/frame; jalankan di latar belakang). Lembar 3 frame tiap bidikan dari `dasar.mp4` vs referensi.

**10. HUD, caption, SFX, final:** SFX menurut `produksi/AUDIO.md` (hanya benda di layar) → `assets/audio/sfx/`. Ukur dengan `python hud/ukur_sfx.py <file...>`, isi daftar `E` di `hud/mix.py`. HUD & caption di `hud/bangun.py` (papan tawaran, jam mundur, label harga + panah, baterai, tag A/B, pita komentar; caption Oswald putih tepi hitam, kata kunci kuning, dialog berwarna baju tokoh). Lalu `bash hud/rakit.sh` = geser ke bidikan malam + layar belah A/B + HUD + mix + `renders/final.mp4` + `final_hp.mp4`.

**11. Kemas** (`produksi/KEMAS.md`): thumbnail dari frame `dasar.mp4` tanpa caption (terang, ekspresi kuat) + teks Titan One (`ffmpeg drawtext fontfile=hud/assets/TitanOne.ttf`, teks tidak lewat tepi), `renders/upload-metadata.md`. Episode lanjutan: buka dari frame akhir episode sebelumnya.

## Cek kualitas sebelum kirim
- Tiap tokoh menatap objek yang dibicarakan; yang bicara mulutnya bergerak hanya saat suaranya; ekspresi sesuai kalimat.
- Kamera tiap bidikan sejajar referensi (lembar banding); tidak ada tokoh terpotong yang di referensi utuh.
- Jalan menapak (selip 0), lari punya fase melayang, belok sambil melangkah, tidak ada yang beku.
- Tangan memegang benda (cek tembus NOL), kepala menunduk benar ke HP/kertas.
- Audio −14 s/d −16 LUFS, tanpa musik, SFX hanya benda di layar.

Kekurangan rig yang diketahui: pinggang rok sedikit menonjol saat lari, telapak kaku, jari cengkeram berupa cincin, badan vs badan antartokoh belum diuji otomatis.
