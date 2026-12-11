# Analisis: Rumah ditawar dua miliar sebelum tengah malam (viral-01 · v3)

> **Status: masukan riset, bukan keputusan.** Metodologi: `modules/15-viral-research-methodology.md`. Template:
> `_TEMPLATE.md`. Naskah **tidak** disalin; semua isi narasi diparafrasekan. Satu-satunya kutipan di file ini adalah
> judul video di Header.
>
> Label: [TERVERIFIKASI] dilihat/diukur langsung dari file · [INTERPRETASI] tafsiran · [HIPOTESIS] bisa diuji di
> channel kita. Niat kreator tidak pernah [TERVERIFIKASI].

## Header

| Field | Isi |
|---|---|
| **VIDEO** | "Rumahmu Mendadak Ditawar Dua Miliar… Sebelum Tengah Malam 🕛#shorts #cerita #story" (dari nama file pengunduh; judul di platform tidak dicek) |
| **CREATOR** | tidak diketahui (file dari situs pengunduh pihak ketiga; tidak ada watermark/handle di frame) |
| **PLATFORM** | tidak bisa dipastikan; tagar `#shorts` di nama file mengarah ke YouTube Shorts [INTERPRETASI] |
| **SOURCE URL** | tidak ada (file lokal `references/viral-01/v3/video.mp4`, disediakan user) |
| **Durasi** | 00:55 (55,02 dtk) · 720×1280 · 60 fps · audio AAC 44,1 kHz stereo 48 kbps [TERVERIFIKASI] |
| **Tanggal unggah** | tidak terlihat |
| **Bahasa / format** | Indonesia · animasi 2D kartun (karakter outline tebal, latar dilukis) + HUD motion graphic · narasi orang kedua "kamu" · caption terbakar kapital |
| **Cara ditemukan** | diberikan user sebagai 1 dari 3 referensi Shorts Indonesia (folder `viral-01`) |
| **Pertanyaan riset** | Bagaimana Shorts animasi narasi "kamu" ±55 dtk menahan penonton lewat eskalasi bertingkat dan mengubah ending tanpa jawaban menjadi komentar? (dirumuskan analis, belum dikonfirmasi user) |
| **Peran di sampel** | outlier (dilaporkan user); **tanpa pembanding gagal** dari kreator yang sama |
| **Dianalisis oleh / tanggal** | Claude (subagen analis) · 2026-12-07 |

### OBSERVED PERFORMANCE

| Metrik | Nilai seperti tampil | Catatan |
|---|---|---|
| View | ±1 jt view (dilaporkan user, tidak terlihat di file) | tidak diverifikasi |
| Like | tidak terlihat | |
| Komentar | tidak terlihat | jumlah & isi komentar A/B tidak diketahui |
| Share / simpan | tidak terlihat | |
| Subscriber/follower kreator | tidak terlihat | kreator tidak diketahui |
| Median view ±10 video terakhir kreator | tidak terlihat | |
| **Rasio outlier** | tidak bisa dihitung | |
| Retensi / stayed to watch | tidak terlihat | |

- **tanggal dicek:** 2026-12-07 (hanya file; tidak ada halaman platform yang dibuka).
- **sumber angka:** klaim user.
- **dicek dari perangkat/region:** tidak berlaku.

### Data & alat yang dipakai
- Contact sheet 1 fps, frame 2 fps, `cuts.txt` (scdet ambang 8), `motion_raw.txt`, `loud_raw.txt`, `silence.txt`,
  `transcript.json` (Whisper small; ejaan dikoreksi dari caption di layar).
- Ekstraksi tambahan di `references/viral-01/v3/extra/`: tile hook 10 fps (`hook_0-3_10fps.jpg`), strip caption
  5 fps (`capstrips_0..3.jpg`), tile HUD (`hud_tile_a.jpg`), tile transisi (`transitions_tile.jpg`,
  `cutcheck_tile.jpg`), awal/akhir shot (`shot_startend_tile.jpg`), CTA (`cta_tile.jpg`), spektrogram
  (`spectrogram_full.png`, `spectrogram_44-55.png`, `spec_3-17_lo.png`, `spec_25-38_lo.png`), zoom caption/ikon.
- Skrip numpy (di scratchpad, tidak disimpan di repo): estimasi gerak kamera global, level celah bicara, onset,
  pita frekuensi, F0 per frasa.
- Folder `references/` sudah di-`.gitignore` sehingga video tidak ikut repo [TERVERIFIKASI].

---

## 1. Tabel metrik terukur

| Metrik | Nilai | Metode / catatan | Label |
|---|---|---|---|
| **Durasi** | 55,02 dtk | ffprobe | [TERVERIFIKASI] |
| **Jumlah kata** | 151 kata terucap | dihitung dari ejaan caption + CTA lisan 4 kata; kata ulang (mis. bolak-balik) = 1 kata, angka dihitung sebagai kata yang diucapkan; Whisper memberi 152 token | [TERVERIFIKASI] |
| **Kata/dtk** | 2,74 (151 ÷ 55,02); 2,77 atas rentang bicara 0,2–54,72 dtk | | [TERVERIFIKASI] |
| **Jumlah shot** | **24** (23 pergantian) | 25 titik di `cuts.txt`: 0,017 = gerak awal (bukan cut), 53,517 + 53,533 = satu transisi, jadi 23 cut; semua dicek frame per frame; tidak ada cut terlewat (skor scdet berikutnya < 5) | [TERVERIFIKASI] |
| **Rata-rata / median panjang shot** | 2,29 dtk / 1,72 dtk | min 0,85 dtk (2,15–3,00); 9 shot < 1,5 dtk; 7 shot > 3 dtk | [TERVERIFIKASI] |
| **Shot terpanjang** | 5,55 dtk (37,45–43,00) | polisi berjalan dari jauh ke dekat kamera yang **diam**, lalu bicara; papan tawaran berganti 3× di dalam shot. Kedua: 5,45 dtk (20,08–25,53), kerumunan terbentuk di halaman | [TERVERIFIKASI] |
| **% waktu kamera bergerak** | **≈ 78%** (73–82% bila ambang 12–5 px/dtk; 52% bila ambang 20 px/dtk) | Lihat metode di bawah tabel | [TERVERIFIKASI: angka] |
| **Jenis transisi** | hard cut 22 · split-screen (geser 1–2 frame) 1 · zoom 0 · whip 0 · fade 0 · flash 0 | Gerak dramatis ada **di dalam** shot (push-in/pull-back/pan), bukan sebagai transisi | [TERVERIFIKASI] |
| **Kata per potongan caption** | rata-rata 3,6 · median 3 · maks 6 (4 potongan) · maks 4 kata per baris | 41 potongan subtitle (147 kata) + 1 banner CTA; sebaran: 2 kata ×14, 3 ×7, 4 ×6, 5 ×10, 6 ×4; 17 potongan dua baris; tiap potongan tampil rata-rata ±1,3 dtk | [TERVERIFIKASI] |
| **Posisi caption** | baris pertama berpusat di ±72% tinggi layar (y ≈ 920/1280); blok dua baris ±70–78% | piksel gelap-terang di frame 1,5 / 10,0 / 25,5 / 33,0 / 45,5; lebar baris maks ±74% lebar layar | [TERVERIFIKASI] |
| **Huruf** | KAPITAL semua; sans condensed sangat tebal; isi putih, outline hitam tebal + bayangan keras ke kanan-bawah; masuk dengan fade ±0,1–0,2 dtk | jenis font mirip keluarga Oswald Bold/Bebas (tidak bisa dipastikan); tinggi huruf kapital ±37 px di 720 px (±56 px bila 1080×1920) | [TERVERIFIKASI: tampilan] · [INTERPRETASI: nama font] |
| **Warna sorotan kata kunci** | kuning-emas (≈ RGB 248,200,30); ada di **25 dari 31** potongan narasi (81%), ±37 dari 113 kata narasi (±33%); rata-rata satu potongan bersorot tiap ±2,2 dtk | Yang disorot hampir selalu **token info baru**: tokoh baru, angka, benda petunjuk (ponsel, jam, tengah malam), kata "kamu" | [TERVERIFIKASI: hitungan] · [INTERPRETASI: pola] |
| **Warna dialog per tokoh** | orang asing pertama krem · ibu-ibu pink · pria berjas putih · polisi kuning muda · mbah hijau muda; opsi A/B hampir seluruhnya kuning | 10 potongan dialog; tiga warna cocok dengan kostum (baju pink, sarung hijau, seragam khaki) | [TERVERIFIKASI: warna] · [INTERPRETASI: kecocokan kostum] |
| **Loudness terintegrasi** | **−15,0 LUFS** · LRA 2,9 LU · true peak −1,9 dBFS | ffmpeg ebur128; momentary per 5 dtk datar (−14,7 s/d −18,3), tanpa build-up | [TERVERIFIKASI] |
| **Jeda bicara > 0,5 dtk** | **0** | Jeda terpanjang 0,50 dtk (25,12–25,62), tepat sebelum cut ke mobil hitam (25,53); 18 jeda 0,3–0,5 dtk; dari Whisper (galat ±50 ms) | [TERVERIFIKASI] |
| **Jumlah karakter** | 6 tokoh utama + ±10–14 figuran | "kamu" (tidak bicara), orang asing berbaju safari khaki, ibu-ibu daster bunga, pria berjas & kacamata hitam, polisi, mbah tetangga; figuran: 2 pria pikap, perempuan berhijab, nenek berkacamata, pria batik, pria bertopi merah, pria helm hijau, dll. Jumlah figuran pasti tidak bisa dihitung | [TERVERIFIKASI: tokoh] · tidak bisa dipastikan: figuran |
| **Jumlah lokasi** | 2 lokasi · 2 waktu | (1) jalan pulang (trotoar jalan raya + depan rumah tetangga biru, 0–2,15); (2) rumahmu: fasad, halaman, jalan depan, tepi jalan raya. Senja 0–51,47; malam 51,47–55 (opsi B) | [TERVERIFIKASI] |

**Metode % kamera bergerak.** Video diturunkan ke 180×320 abu-abu, 30 fps. Tiap 0,1 dtk, ±90 blok 16×16 dicocokkan
(block matching, sub-piksel) ke frame 0,1 dtk dan 0,5 dtk berikutnya **di dalam shot yang sama**. Area HUD (kiri
atas) dan pita caption dikecualikan. Model global *translasi + skala* dipasang secara robust (buang outlier 4×) agar
karakter yang bergerak tidak dihitung sebagai kamera. Laju dikonversi ke piksel per detik di resolusi asli
(translasi, dan skala diukur di jari-jari 640 px). Untuk gerak cepat dipakai jendela 0,1 dtk; untuk merayap pelan
jendela 0,5 dtk. Sampel dihitung "bergerak" bila laju ≥ 8 px/dtk. Lantai noise diukur di shot yang jelas diam
(37,6–42,8 dan 53,6–55): 1–3 px/dtk. Hasil per shot dicek visual dengan frame awal/akhir (`shot_startend_tile.jpg`).
Keterbatasan: karakter besar yang berjalan ke kamera bisa terbaca sebagai zoom kecil; total skala di shot 0 diremehkan
algoritma (secara visual subjek mengecil ±3×). [TERVERIFIKASI: metode & angka] [INTERPRETASI: ambang 8 px/dtk]

**Gerak kamera per shot** (dari estimasi + cek visual) [TERVERIFIKASI kecuali ditandai]:

| Shot | Waktu | Gerak | Laju median |
|---|---|---|---|
| 0 | 0,00–0,93 | pull-back cepat dari close-up wajah ke seluruh badan, ease-out; karakter berjalan ke kamera | 127 px/dtk |
| 1 | 0,93–2,15 | merayap mengikuti karakter berjalan (pan + push ±8%) | 64 |
| 2 | 2,15–3,00 | **push-in cepat ±17%** ke orang asing di pintu | 134 |
| 3 | 3,00–4,35 | nyaris diam (drift ≤ 6 px/dtk); orang asing berjalan mendekat | 6 |
| 4 | 4,35–8,23 | push-in pelan ±10% | 19 |
| 5 | 8,23–9,30 | push-in ±5% | 32 |
| 6 | 9,30–11,18 | pull-back pelan ±3–5% (wide) | 22 |
| 7 | 11,18–12,38 | push-in cepat ±24% + tilt, ease-out | 98 |
| 8 | 12,38–14,13 | pan horizontal cepat mengikuti ibu-ibu berlari (±320 px) | 203 |
| 9 | 14,13–16,98 | push-in pelan ±7% | 17 |
| 10 | 16,98–20,08 | pan mengikuti pikap (±70 px) | 21 |
| 11 | 20,08–25,53 | pull-back ±16% + tilt naik, ease-out; diam di ±1 dtk terakhir; kerumunan masuk dari tepi | 19 |
| 12 | 25,53–27,08 | pan mengikuti mobil hitam berhenti, ease-out | 50 |
| 13 | 27,08–28,55 | push-in ±16%, makin cepat di akhir | 55 |
| 14 | 28,55–32,48 | push-in pelan ±7% + geser | 15 |
| 15 | 32,48–36,30 | pull-back besar dari close-up (skala ±0,63) + tilt, cepat lalu melambat | 61 |
| 16 | 36,30–37,45 | pan pendek mengikuti mobil polisi, berhenti | 8 |
| 17 | 37,45–43,00 | **diam**; framing berubah karena polisi berjalan mendekat | 2 |
| 18 | 43,00–44,68 | push-in ringan | 20 |
| 19 | 44,68–47,00 | push-in pelan ±5% | 20 |
| 20 | 47,00–50,13 | push-in ±21% | 49 |
| 21 | 50,13–51,47 | push-in cepat ±31% | 151 |
| 22 | 51,47–53,52 | push-in ±15% (malam) | 86 |
| 23 | 53,52–55,02 | diam (split-screen) | 1 |

Pola: tiga shot terakhir sebelum CTA (47–53,5) punya push-in paling cepat yang berkelanjutan, jadi intensitas kamera
naik tepat di titik keputusan. [TERVERIFIKASI: laju] [INTERPRETASI: fungsi]

---

## 2. Pecahan scene

Scene = perubahan informasi/narasi, bukan tiap cut. "Lead" = berapa lama visual mendahului kata terkait (+) atau
terlambat (−); waktu kata dari Whisper (±50 ms), 1 frame = 16,7 ms. Median lead semua cut: **+0,09 dtk (±5 frame @60
fps)**, rentang −0,21 s/d +0,25 dtk [TERVERIFIKASI]. Caption berganti ±0,1 dtk sebelum kata pertama potongannya dan
masuk dengan fade ±0,1–0,2 dtk [TERVERIFIKASI].

### S1 · 0,00–3,60 · Hook: pulang, ada orang asing di pintu (shot 0–3)
- **(A) Visual & editing.**
  - 0,00: frame pertama sudah close-up "kamu" (kupluk biru bergaris kuning, syal kotak merah-putih, kemeja flanel hijau, ransel oranye) berjalan di trotoar senja. Caption sudah tampil sejak frame 0 dan latar tidak didahului kartu judul. [TERVERIFIKASI]
  - 0,0–0,9: pull-back cepat sampai seluruh badan terlihat, dengan pikap merah di jalan. [TERVERIFIKASI: `hook_0-3_10fps.jpg`]
  - 0,93: cut ke "kamu" berjalan di depan rumah tetangga biru berpagar putih. Tangan kanannya di pergelangan kiri seperti melihat jam (0–2 dtk). [TERVERIFIKASI] Apakah ini tanam motif waktu tidak bisa dipastikan. [INTERPRETASI]
  - 2,15: cut ke fasad rumah teal (pintu merah ganda, pelat nomor biru, benda gantung bergaris mirip sangkar/lentera). Orang asing berbaju safari khaki berdiri di ambang pintu dengan push-in cepat ±17% dalam 0,85 dtk. [TERVERIFIKASI]
  - 3,00: cut ke over-the-shoulder dari belakang "kamu" (ransel di kanan frame); orang asing berjalan turun membawa koper. [TERVERIFIKASI]
  - Sinkron: cut 2,15 jatuh tepat di kata "asing" (lead ≈ 0) dan cut 3,00 tepat di "di depan" (≈ 0). [TERVERIFIKASI]
  - Caption: 4 potongan; kata "gunung" dan "asing" disorot kuning. [TERVERIFIKASI]
  - HUD: belum ada. [TERVERIFIKASI]
  - Kepadatan: 4 shot dalam 3,6 dtk, 2 latar berbeda. [TERVERIFIKASI]
- **(B) Fungsi.** Hook in-media-res berbentuk pernyataan orang kedua, bukan pertanyaan. Kalimat pertama memberi
  konteks (pulang setelah dua minggu di gunung) dan langsung kejanggalan (orang asing menunggu). [TERVERIFIKASI: isi]
  Bentuk ini bukan "Kalo/Kenapa" (D-065). [TERVERIFIKASI]
- **(C) Retensi.** Pertanyaan penonton: siapa dia, kenapa menunggu di rumahku? [INTERPRETASI] Info yang ditahan:
  maksud orang asing. Risiko skip rendah karena gerak, cut, dan kejanggalan muncul sebelum dtk 3. [INTERPRETASI]
  Judul (dua miliar, tengah malam) sudah memberi taruhan sebelum video diputar. [INTERPRETASI]

### S2 · 3,60–8,10 · Tawaran pertama: koper, 100 juta tunai (shot 3–4)
- **(A)**
  - 4,35: cut ke OTS lebih rapat. Koper terbuka berisi uang terlihat, lalu push-in pelan ±10% selama 3,9 dtk. [TERVERIFIKASI]
  - 5,2–5,3: **HUD pertama** muncul: papan gantung (pada palang horizontal di kiri atas) masuk dengan miring/berayun. Header merah berlabel tawaran tertinggi, isi putih dengan "Rp" merah. Angka menghitung naik 0 → 49 jt (5,5) → 85 jt (5,7) → 98 jt (5,9) → 100 jt (6,1). Hitungan dimulai bersamaan dengan kata "seratus" (5,18) dan selesai ±0,2 dtk setelah "juta". [TERVERIFIKASI: `hud_tile_a.jpg`]
  - Dialog orang asing tampil dalam caption **krem** bertanda kutip (2 potongan). [TERVERIFIKASI]
  - 6,6–7,5: dua celah audio hampir senyap (−65 dBFS). [TERVERIFIKASI]
- **(B) Fungsi.** Info + premis absurd: tawaran tunai yang mendesak. [INTERPRETASI]
- **(C) Retensi.** Pertanyaan: kenapa dia mau membayar segitu, dan kenapa harus sekarang? [INTERPRETASI] Penonton belum
  tahu apakah 100 juta itu mahal atau murah. Jawabannya datang di S3. [TERVERIFIKASI: urutan]

### S3 · 8,10–11,18 · Reaksi + jangkar harga (shot 5–6)
- **(A)**
  - 8,23: cut berbalik (reverse) ke "kamu" tertawa, dengan punggung orang asing di kanan; push-in ±5%. Visual mendahului kata "kamu" 0,09 dtk. [TERVERIFIKASI]
  - 9,30: wide shot keduanya di depan rumah dengan pull-back pelan. [TERVERIFIKASI]
  - ±10,1: **label pil** nilai rumahmu (90 juta) bergeser masuk dari kiri di bawah papan. Panah kuning bergaya coretan tangan "tergambar" ke arah rumah (10,3–10,7), lalu hilang di cut 11,18. [TERVERIFIKASI] Label muncul ±0,1 dtk sebelum angka diucapkan. [TERVERIFIKASI]
  - Caption 6 kata dengan sorotan pada "laku" dan nilai rupiahnya. [TERVERIFIKASI]
- **(B) Fungsi.** **Jangkar nilai**: harga wajar rumah ditetapkan sehingga tiap tawaran berikutnya terbaca sebagai
  kelipatan yang tidak masuk akal. [INTERPRETASI]
- **(C) Retensi.** Pertanyaan bergeser dari "berapa?" ke "kenapa semahal itu?". [INTERPRETASI] Risiko: rendah. [INTERPRETASI]

### S4 · 11,18–16,98 · Eskalasi 1: dia serius, ibu-ibu menawar 500 juta + mobil (shot 7–9)
- **(A)**
  - 11,18: push-in cepat ±24% ke orang asing memegang koper. [TERVERIFIKASI]
  - 12,38: ibu-ibu berdaster bunga pink berlari melintasi halaman. Kamera pan cepat mengikutinya (±200 px/dtk). Cut mendahului kata "ibu-ibu" 0,32 dtk. [TERVERIFIKASI]
  - 14,13: OTS ke ibu-ibu dengan push-in pelan. Dialognya muncul dalam caption **pink**. [TERVERIFIKASI]
  - 14,1–15,1: papan menghitung naik 100 → 212 → 392 → 475 → 499 → 500 jt, sinkron dengan angka yang ia teriakkan. [TERVERIFIKASI]
  - ±15,8: tag kecil "+ (ikon mobil merah)" berayun turun di bawah papan, ±0,5 dtk sebelum kata "mobilku". [TERVERIFIKASI]
  - Audio celah 15,2–15,6: bising pita lebar (centroid 3,8 kHz). [TERVERIFIKASI] Bentuknya cocok untuk efek "uang/whoosh" atau keramaian; jenisnya tidak bisa dipastikan. [INTERPRETASI]
- **(B) Fungsi.** Eskalasi + kompetisi: muncul penawar kedua dan nilai naik 5×. [TERVERIFIKASI: angka]
- **(C) Retensi.** Pertanyaan: kenapa orang lain juga mau? [INTERPRETASI] Pola "tokoh datang → angka naik" mulai
  terbentuk. [INTERPRETASI]

### S5 · 16,98–20,08 · Eskalasi 2: pikap berhenti, dua orang mengibaskan uang (shot 10)
- **(A)**
  - Pikap oranye penuh penumpang berhenti di jalan depan, dengan kamera pan mengikuti (±70 px). [TERVERIFIKASI]
  - Papan tidak berubah (tetap 500 jt + mobil). [TERVERIFIKASI]
  - Satu potongan caption sengaja memutus kalimat di kata "sambil" sebelum aksinya. [TERVERIFIKASI]
  - Celah 19,8–20,16 berisi bising pita lebar tepat sebelum cut 20,08. [TERVERIFIKASI] Bunyinya mungkin whoosh transisi. [INTERPRETASI]
- **(B) Fungsi.** Eskalasi jumlah orang, bukan nilai. [INTERPRETASI]
- **(C) Retensi.** **Risiko skip sedang**: tidak ada angka baru dan beat mengulang pola S4. [INTERPRETASI] Pemutusan
  caption di tengah kalimat menunda satu ketukan. [INTERPRETASI]

### S6 · 20,08–25,53 · Eskalasi 3 + petunjuk: sepuluh orang, semua cek ponsel & jam (shot 11)
- **(A)**
  - Shot terpanjang kedua (5,45 dtk): OTS dari belakang "kamu" di jalan setapak. [TERVERIFIKASI]
  - Kamera pull-back + tilt naik (ease-out). Figuran berjalan masuk dari tepi kiri/kanan (20,8–22) sampai halaman penuh ±9–10 orang yang memegang ponsel dan melihat jam tangan. [TERVERIFIKASI: `crowd_20-22.jpg`]
  - ±24,7: **HUD kedua**, jam weker (dua lonceng, bingkai biru, label kecil merah menuju tengah malam) pop-in kecil → overshoot → mantap (24,7–25,1), menampilkan 05:58:46. Ia muncul ±0,2 dtk sebelum kata "jam". [TERVERIFIKASI]
  - Jam berdetak **1 kali per detik nyata** (05:58:46 di 25,0 → 05:58:22 di 49,0 = 24 detik). [TERVERIFIKASI]
  - Audio 25,0–25,55: nada berdenyut ±760 Hz. [TERVERIFIKASI] Bunyinya cocok untuk dering/denting jam. [INTERPRETASI]
- **(B) Fungsi.** Tanam petunjuk: ada **informasi** (ponsel) dan **tenggat** (jam) yang dimiliki semua orang kecuali
  kamu. [INTERPRETASI]
- **(C) Retensi.** Pertanyaan baru: berita apa, dan jam berapa? [INTERPRETASI] Sisa ±6 jam di jam weker cocok dengan
  langit senja (±18.01). [TERVERIFIKASI: angka & warna langit] Risiko: shot panjang, tapi diisi kerumunan yang
  bertambah, gerak kamera, dan pop-in HUD. [INTERPRETASI]

### S7 · 25,53–32,48 · Eskalasi 4: mobil hitam, pria berjas, dua miliar + tenggat (shot 12–14)
- **(A)**
  - 25,53: sedan hitam berhenti dengan pan ease-out. Audio 25,6–28,3 berisi bising frekuensi rendah yang padat. [TERVERIFIKASI] Bunyinya cocok dengan mesin mobil. [INTERPRETASI]
  - 27,08: pria berjas berkacamata hitam turun membawa koper dan selembar dokumen; push-in ±16%. [TERVERIFIKASI]
  - 28,55: medium shot di tepi jalan raya, dengan push-in pelan. Dialognya muncul dalam caption **putih** bertanda kutip. [TERVERIFIKASI]
  - 28,6–29,5: papan menghitung 500 jt → 767 jt → 1,45 M → 1,82 M → 1,97 M → 2 M, dan tag mobil memudar. [TERVERIFIKASI]
  - Jam tetap berdetak di bawah papan. [TERVERIFIKASI]
- **(B) Fungsi.** Eskalasi puncak nilai + **taruhan eksplisit** (harus tanda tangan sebelum tengah malam). Kata
  "tengah malam" yang sudah ada di judul kini masuk cerita. [TERVERIFIKASI: urutan] [INTERPRETASI: fungsi]
- **(C) Retensi.** Pertanyaan utama terbentuk: apa yang terjadi tengah malam? [INTERPRETASI] Info ditahan: alasan
  tenggat. [INTERPRETASI]

### S8 · 32,48–36,30 · Pivot info: ponselmu mati sejak hari kedua (shot 15)
- **(A)**
  - 32,48: close-up "kamu" menunduk memegang ponsel, lalu pull-back besar (skala ±0,63) memperlihatkan kerumunan menatapnya. [TERVERIFIKASI]
  - ±33,0: ikon baterai merah 0% muncul di samping ponsel, bersamaan dengan kata "mati". [TERVERIFIKASI: `phone_33.6.png`]
  - Caption dibuka dengan pertanyaan dua kata yang dijawab sendiri. Satu potongan memutus kalimat sebelum kata "tahu", sehingga ada jeda baca ±0,6 dtk. [TERVERIFIKASI]
  - Audio: digital silence 32,43–32,56 tepat di cut. [TERVERIFIKASI]
- **(B) Fungsi.** **Pivot**: menjelaskan kenapa hanya kamu yang tidak tahu, sekaligus mengubah asimetri informasi
  menjadi pertanyaan inti. [INTERPRETASI] Kalimat penutup scene menamai celah penasaran secara terbuka. [TERVERIFIKASI: isi]
- **(C) Retensi.** Ini titik ±62% durasi. [TERVERIFIKASI] Penonton kini setara dengan "kamu": sama-sama buta info.
  [INTERPRETASI] Risiko skip rendah karena pertanyaan baru saja dipertajam. [INTERPRETASI]

### S9 · 36,30–43,00 · Eskalasi 5 (puncak absurd): polisi menawarkan rumah, sawah, pensiun (shot 16–17)
- **(A)**
  - 36,30: wide shot mobil polisi + pikap di jalan depan rumah tetangga; pan pendek ease-out. [TERVERIFIKASI]
  - Audio 36,2–37,9: nada ±1,6 kHz tertahan lalu meluncur turun ke ±700 Hz. [TERVERIFIKASI: `spec_25-38_lo.png`] Bentuknya cocok dengan sirene yang mereda. [INTERPRETASI]
  - 37,45: **kamera diam 5,55 dtk**. Polisi berjalan lurus dari tengah frame ke dekat kamera (bahu "kamu" di kiri frame), lalu bicara dengan mulut buka-tutup. Dialognya muncul dalam caption **kuning muda**. [TERVERIFIKASI]
  - Papan berubah dari angka ke daftar barang: nominal diganti "RUMAH" (±39,6–39,8; terlambat ±0,3 dtk dari kata), lalu "+ SAWAH" (±40,6), lalu "+ PENSIUN" (±42,0–42,2). Tanda "+" berwarna merah. [TERVERIFIKASI]
  - Jam terus berdetak. [TERVERIFIKASI]
- **(B) Fungsi.** Eskalasi kualitatif: bukan uang lagi, melainkan seluruh hidup seorang aparat. [INTERPRETASI] Ini puncak
  komedi absurd sekaligus tanda bahaya: kalau polisi pun begini, taruhannya sangat besar. [INTERPRETASI]
- **(C) Retensi.** Pertanyaan: separah apa yang akan terjadi? [INTERPRETASI] Variasi ritme: setelah 15 shot bergerak,
  satu shot diam panjang. [TERVERIFIKASI] Shot diam ini diisi gerak subjek + 3 perubahan HUD + 3 caption. [TERVERIFIKASI]

### S10 · 43,00–47,00 · Kekuatan berlawanan: mbah tetangga melarang menjual (shot 18–19)
- **(A)**
  - 43,00: mbah (baju koko putih, sarung hijau kotak, kacamata) menarik lenganmu, dengan pria berjas & orang asing di latar. [TERVERIFIKASI]
  - 44,68: two-shot rapat mbah dan "kamu", dengan pria berhelm merah memegang ponsel di tengah; push-in pelan. Dialog mbah muncul dalam caption **hijau muda**. [TERVERIFIKASI]
  - Audio kalimat mbah: spektrum jauh lebih "berdesis" (centroid ±1.650 Hz vs narator ±300–600 Hz). [TERVERIFIKASI]
  - Digital silence 46,97–47,15 tepat di cut berikutnya. [TERVERIFIKASI]
- **(B) Fungsi.** Twist arah: suara pertama yang **menentang** penjualan, sehingga dilema jadi dua arah. [INTERPRETASI]
- **(C) Retensi.** Pertanyaan berubah dari "kenapa mereka mau beli?" ke "apa yang terjadi kalau aku menunggu?".
  [INTERPRETASI]

### S11 · 47,00–50,13 · Pertanyaan dinyatakan + "kamu yang menentukan" (shot 20)
- **(A)**
  - 47,00: wide rendah, mobil polisi di depan dan kerumunan + rumah di belakang; push-in ±21%. [TERVERIFIKASI]
  - Jam weker pindah dari pojok ke **tengah atas dan membesar** (47,0–47,2) sambil tetap berdetak (05:58:24 → :22). [TERVERIFIKASI]
  - Audio 47,2–55 berisi lapisan pita lebar padat sampai 11 kHz + nada ±735 Hz. [TERVERIFIKASI] Bentuknya cocok dengan bed tegang/drone. [INTERPRETASI]
  - Tidak ditemukan periodisitas 1 Hz yang meyakinkan, jadi detak jam sebagai SFX **tidak terbukti**. [TERVERIFIKASI: autokorelasi ≤ 0,29]
- **(B) Fungsi.** Narator menyuarakan pertanyaan penonton, lalu menyerahkan keputusan kepada "kamu". [TERVERIFIKASI: isi]
- **(C) Retensi.** Ekspektasi jawaban dinaikkan tepat sebelum ditolak. [INTERPRETASI] Penonton yang menunggu jawaban
  bertahan sampai akhir. [INTERPRETASI]

### S12 · 50,13–53,52 · Dua masa depan divisualkan (shot 21–22)
- **(A)**
  - 50,13: HUD lama hilang dan diganti chip lingkaran kuning berlabel opsi A (jual 2 miliar). Visualnya pria berjas menyerahkan koper uang, "kamu" menjabat tangannya, ibu-ibu tersenyum di latar, masih senja; push-in cepat ±31%. [TERVERIFIKASI]
  - Cut 50,13 terlambat ±0,2 dtk dari ucapan "A". [TERVERIFIKASI]
  - 51,47: opsi B (tunggu tengah malam), adegan **malam**: langit biru tua berbintang, jendela kuning hangat, karakter diberi tint biru. Mbah, "kamu", nenek, polisi, dan figuran berdiri cemas menunggu. [TERVERIFIKASI]
  - Jam digital putih sederhana di kiri atas menunjukkan 23:59:58 → 23:59:59 (±53,0) dan **tidak pernah mencapai 00:00**. [TERVERIFIKASI]
  - Audio 51,8–55: pita sempit 4,1–4,9 kHz 7–17 dB di atas pita tetangganya, dengan modulasi berirama. [TERVERIFIKASI] Bentuknya cocok dengan jangkrik/serangga malam. [INTERPRETASI]
  - Caption opsi hampir seluruhnya kuning. [TERVERIFIKASI]
- **(B) Fungsi.** Menunjukkan, bukan cuma menyebut, kedua pilihan. [INTERPRETASI] Opsi B berhenti satu detik sebelum
  jawaban. [TERVERIFIKASI]
- **(C) Retensi.** Cliffhanger visual: hitungan mundur ke 00:00 yang dipotong. [INTERPRETASI]

### S13 · 53,52–55,02 · CTA: split-screen + banner komentar A/B (shot 23)
- **(A)**
  - 53,52: komposisi split-screen masuk dalam 1–2 frame (panel atas bergeser masuk). Atas: crop rapat jabat tangan opsi A, dengan chip A di kiri atas. Bawah: adegan malam opsi B, dengan chip B di kiri bawah. [TERVERIFIKASI: `transitions_tile.jpg`, `cta_tile.jpg`]
  - ±53,6–53,75: banner merah melintang di garis tengah (±50% tinggi) pop-in, berisi ajakan komentar dengan huruf A dan B kuning. [TERVERIFIKASI]
  - Kamera diam. Narator mengucapkan ajakan yang sama (53,50–54,72). Video berakhir 55,02 dengan ekor ±0,3 dtk ambience. [TERVERIFIKASI]
  - Tidak ada teks "part 2"/lanjutan di frame mana pun. [TERVERIFIKASI]
- **(B) Fungsi.** CTA interaktif; caption subtitle tidak dipakai di sini, digantikan banner. [TERVERIFIKASI]
- **(C) Retensi.** Diam + banner di detik terakhir cukup lama untuk dibaca, lalu video loop. [INTERPRETASI] Apakah loop
  ke frame 0 terasa nyambung tidak bisa dipastikan. [INTERPRETASI]

---

## 3. Struktur cerita

| Detik | Beat | Fungsi |
|---|---|---|
| 0,0–3,6 | Pulang dari gunung, orang asing menunggu | **Hook** + situasi awal |
| 3,6–8,1 | Tawaran 100 juta tunai sekarang | **Info** / premis |
| 8,1–11,2 | Kamu tertawa; rumah paling laku 90 juta | jangkar nilai (setup absurditas) |
| 11,2–16,98 | Dia serius; ibu-ibu menawar 500 juta + mobil | **Konflik** (perebutan) + eskalasi 1 |
| 16,98–20,1 | Pikap, dua orang mengibaskan uang | eskalasi 2 (jumlah) |
| 20,1–25,5 | Sepuluh orang, semua cek ponsel & jam | eskalasi 3 + **tanam petunjuk** |
| 25,5–32,5 | Pria berjas: 2 miliar, tanda tangan sebelum tengah malam | eskalasi 4 + taruhan/tenggat |
| 32,5–36,3 | Ponselmu mati sejak hari kedua; cuma kamu yang tidak tahu | **Pivot** + **curiosity gap** dinyatakan |
| 36,3–43,0 | Polisi menawarkan rumah, sawah, pensiun | eskalasi 5 (puncak absurd) |
| 43,0–47,0 | Mbah: jangan jual sebelum tengah malam | **Belokan arah** (kekuatan lawan) |
| 47,0–50,1 | Ada apa tengah malam? Kamu yang menentukan | pertanyaan dinyatakan, jawaban ditolak |
| 50,1–53,5 | Opsi A (jual) vs B (tunggu, 23:59:59) | **Ending** terbuka, divisualkan |
| 53,5–55,0 | Komentar A atau B | **CTA** |

- **Twist:** tidak ada twist pengungkapan. [TERVERIFIKASI] Yang ada (a) pivot info di 32,5 (alasan kamu tidak tahu)
  dan (b) belokan arah di 43,0 (ada yang melarang). [TERVERIFIKASI: isi] [INTERPRETASI: klasifikasi]
- **Mesin (modul 04):** "Eskalasi aturan" (satu kejanggalan → konsekuensi makin besar), digabung dengan bentuk in-house
  *Tanya → taruhan → belok → pilihan → jawab*. Langkah **jawab dihapus** dan **pilihan dipindah dari tokoh ke
  penonton**. [INTERPRETASI]
- **Proporsi:** pertanyaan pertama di dtk ±3,6; pertanyaan inti (tengah malam) di ±32; pivot di 62%; belokan di 78%;
  pilihan di 89%. [TERVERIFIKASI: detik] Bandingkan D-046 kita: satu pertanyaan utama ≤ dtk 8 dan **dijawab** di
  akhir. Video ini membuka pertanyaan inti jauh lebih lambat dan tidak menjawabnya. [TERVERIFIKASI: perbandingan]

### Bedah CTA A/B
- **Kenapa A menggoda.** [INTERPRETASI]
  - Pasti, konkret, dan ±22× nilai rumah (2 M vs 90 jt). Jangkar di S3 membuat angka ini terasa "kemenangan".
  - Divisualkan sebagai jabat tangan hangat di cahaya senja.
- **Kenapa B menggoda.** [INTERPRETASI]
  - Semua orang (termasuk polisi) panik membeli sebelum tengah malam. Artinya rumahmu kemungkinan jauh lebih berharga
    setelahnya.
  - Satu-satunya tokoh yang tidak menawar (mbah) justru melarang, sehingga ia terbaca sebagai sumber paling jujur.
  - B juga memuaskan rasa ingin tahu: memilih B = ingin tahu jawabannya.
- **Kenapa keduanya seimbang.** [INTERPRETASI]
  - Tiap opsi punya alasan tersembunyi yang masuk akal, dan tiap opsi punya risiko. A: mungkin menjual terlalu murah.
    B: tengah malam bisa membawa bencana; adegan malamnya dingin dan wajah-wajahnya cemas.
  - Dilema ini memancing **teori** di komentar, bukan sekadar huruf.
- **Info yang sengaja tidak diberikan.** [TERVERIFIKASI: tidak ada di video]
  - Isi berita yang dilihat semua orang di ponsel.
  - Apa yang terjadi pada 00:00 (jam berhenti di 23:59:59).
  - Kenapa tenggatnya tengah malam.
  - Motif mbah.
  - Kenapa rumahmu (bukan rumah lain).
- **Part 2 tersirat?** Tidak ada teks/ucapan "part 2". [TERVERIFIKASI] Tetapi hitung mundur yang dipotong satu detik
  sebelum 00:00, ditambah judul yang menjanjikan "sebelum tengah malam", membuat lanjutan terasa tersirat.
  [INTERPRETASI] Apakah kreator membuat lanjutan tidak bisa dipastikan. [TERVERIFIKASI: tidak ada data]

---

## 4. Retensi

- **Bagian paling kuat.**
  - **0–3,6:** gerak kamera besar sejak frame 0, 4 shot, dan kejanggalan disebut di kalimat pertama. [TERVERIFIKASI: hitungan] Kemungkinan menahan swipe awal. [INTERPRETASI]
  - **5,2–16,98:** meteran HUD yang menghitung naik setiap ada penawar baru memberi "skor" yang bisa diikuti mata. [TERVERIFIKASI: 3 animasi hitung] Ini terbaca seperti game atau lelang. [INTERPRETASI]
  - **32,5–36,3:** pivot ponsel mati. Penjelasan satu kalimat + ikon baterai membuat asimetri informasi terasa adil dan personal. [INTERPRETASI]
  - **47–53,5:** jam membesar ke tengah, push-in tercepat, dan hitungan 23:59:59. [TERVERIFIKASI] Ketegangan visual naik tepat di akhir. [INTERPRETASI]
- **Bagian berisiko skip.** [INTERPRETASI kecuali ditandai]
  - **16,98–25,5:** dua beat berturut-turut tanpa angka baru di papan (pikap, kerumunan). Pola "tokoh datang → nilai naik" juga sudah bisa ditebak, dan shot kerumunan berlangsung 5,45 dtk. [TERVERIFIKASI: papan tetap 500 jt dari 15,1 sampai 28,6] Penyelamatnya: jam pop-in (24,7) dan kerumunan yang bertambah.
  - **47–50:** narator mengucapkan pertanyaan penonton lalu langsung menolak menjawab. Penonton yang sadar tidak akan ada jawaban mungkin kecewa, meski hanya tersisa ±5 dtk.
- **Info yang ditahan:** daftar di bedah CTA. [TERVERIFIKASI] Video ini menahan **satu** misteri inti dari dtk 20 sampai
  habis, dan tidak membuka misteri sampingan. [INTERPRETASI]
- **Payoff.**
  - Payoff mikro ada: angka yang berubah, alasan kamu tidak tahu (32,5), dan HUD yang berganti dari uang ke barang (39,8). [TERVERIFIKASI]
  - **Payoff utama tidak ada.** [TERVERIFIKASI]
  - Ketiadaan itu dialihkan menjadi aksi penonton (komentar). [INTERPRETASI]
  - Dampaknya pada like/kepuasan tidak bisa diukur dari file. [TERVERIFIKASI: data tidak ada]
- **Ritme kebaruan.** Rata-rata ada perubahan visual baru tiap ±0,7 dtk: 41 caption + 23 cut + ±16 kejadian HUD
  dalam 55 dtk. [TERVERIFIKASI: hitungan] [INTERPRETASI: dampak]

---

## 5. Audio (tidak didengar; diperkirakan dari data) — seluruh bagian ini [INTERPRETASI] kecuali angka ukur

**Metode:**
1. Loudness EBU R128 (ffmpeg `ebur128`).
2. RMS 10–20 ms dengan topeng bicara dari waktu kata Whisper; level di tengah tiap celah bicara (buang 80 ms setelah
   kata dan 30 ms sebelum kata berikutnya).
3. Spektrogram 0–11 kHz dan 0–3 kHz.
4. Onset spectral-flux dibandingkan dengan onset kata.
5. Energi kanal side (L−R).
6. Energi pita sempit vs pita tetangganya.
7. Autokorelasi selubung frekuensi tinggi untuk mencari detak periodik.
8. F0 per frasa (autokorelasi, 40 ms) + spectral centroid.

**Terukur** [TERVERIFIKASI]:
- Mix **mono** (kanal side −120 dB; L = R), padahal file stereo.
- −15,0 LUFS, LRA 2,9 LU (sangat padat), true peak −1,9 dBFS; tanpa build-up loudness.
- Median bicara −19,5 dBFS. Level tengah celah median −28 dBFS, rentang −101 s/d −17,5 dBFS.
- 6,6–7,5 dtk hampir senyap (−65 dBFS).
- **12 potongan digital silence** (< −80 dBFS, 20–210 ms). Enam tepat di cut (8,15–8,36 · 11,21–11,35 · 12,37–12,48 ·
  32,43–32,56 · 43,02–43,10 · 46,97–47,15), sisanya di 0,0–0,1, ±5,1–5,3, 9,41, 10,92, 14,22.
- Codec AAC 48 kbps.

**Perkiraan:**
- **Musik latar kontinu: tidak ada bukti.** Celah senyap di 6,6–7,5 dan digital silence di enam cut berarti tidak ada
  bed yang terus berjalan menembus potongan. Kemungkinan audio disusun per segmen/shot. Ada lapisan non-bicara bernada
  (spectral flatness rendah) di banyak celah, tapi tidak bisa dibedakan antara musik pelan, SFX, atau ekor reverb suara.
  **Tidak bisa dipastikan** ada musik, apa genrenya, atau tempo-nya.
- **SFX/ambience yang mungkin:**
  - 9,04–9,44: denyut bersuara dengan pitch turun setelah kata "ketawa"; cocok dengan tawa.
  - 15,2–15,6 dan 19,8–20,16: bising pita lebar (flatness 0,37/0,56); cocok dengan whoosh/uang/keramaian.
  - 25,0–25,55: nada berdenyut ±760 Hz bersamaan dengan pop-in jam; cocok dengan dering jam.
  - 25,6–28,3: bising frekuensi rendah padat; cocok dengan mesin mobil hitam.
  - 36,2–37,9: nada ±1,6 kHz meluncur ke ±700 Hz; cocok dengan sirene mereda.
  - 47,2–55: lapisan pita lebar padat + nada ±735 Hz; cocok dengan bed tegang/drone.
  - 51,8–55: pita 4,1–4,9 kHz berirama; cocok dengan jangkrik malam.
  - Detak jam per detik **tidak terdeteksi** meski jam tampil berdetak.
- **Suara tokoh dalam kutip vs narator.** F0 narator per frasa sangat lebar: median 128–254 Hz, ekspresif.
  - Ibu-ibu: 365/279 Hz vs narator di sekitarnya 254/236 Hz; jarak harmonik ±350–480 Hz terlihat di spektrogram. Kemungkinan **suara berbeda** (lebih tinggi).
  - Pria berjas: 97–103 Hz vs narator 128–140 Hz. Kemungkinan **suara berbeda** (lebih berat).
  - Orang asing pertama: 138–144 Hz vs narator 155 Hz. **Tidak bisa dibedakan.**
  - Polisi: 233 Hz vs narator 201–224 Hz. **Tidak bisa dibedakan** (mungkin narator yang menyuarakan).
  - Mbah: F0 221 Hz (sama dengan narator 224 Hz), tetapi centroid ±1.650 Hz dan spektrum berdesis. Kemungkinan suara serak/diproses; apakah penuturnya beda **tidak bisa dipastikan**.
- **Tidak bisa dipastikan sama sekali:** apakah suara TTS atau manusia, gender narator, keberadaan gumam kerumunan,
  dan apakah digital silence terdengar sebagai "putus" atau sengaja sebagai aksen.

---

## 6. Visual yang terlihat sederhana tapi sebenarnya detail

1. **Penghitung tawaran bergulir** (count-up ±0,8–1 dtk) yang mulai di kata angka dan selesai ±0,2 dtk setelahnya,
   3 kali (5,2 · 14,1 · 28,6). [TERVERIFIKASI]
2. **Papan HUD berfisika**: digantung pada palang, masuk berayun (5,3), tag mobil berayun (15,8), tag memudar saat
   diganti (28,7). [TERVERIFIKASI]
3. **Jam weker berdetak real-time** (1 tik per detik tonton). Sisa ±6 jam selaras dengan langit senja; jam pindah ke
   tengah dan membesar saat klimaks (47,0). [TERVERIFIKASI]
4. **HUD berganti tipe data** (angka → daftar barang, 39,6–42,2) mengikuti isi dialog, kata per kata. [TERVERIFIKASI]
5. **Label jangkar + panah tergambar** ke rumah (10,1–11,1): angka abstrak dijadikan objek di layar. [TERVERIFIKASI]
6. **Ikon baterai 0%** (±33,0): satu ikon membuktikan klaim narasi. [TERVERIFIKASI]
7. **Caption bersandi warna per penutur** (5 warna) + sorotan kuning khusus token info baru. [TERVERIFIKASI]
8. **Pemutusan caption sebelum kata kunci** (di kata "sambil" dan sebelum kata "tahu"). [TERVERIFIKASI] Ini memberi
   jeda baca kecil. [INTERPRETASI]
9. **OTS konsisten**: kepala/ransel "kamu" ada di ≥ 6 shot (3,0–8,2 · 14,1–17,0 · 20,1–25,5 · tepi kiri 28,6–32,5 dan
   37,5–43,0). [TERVERIFIKASI] Penonton "berdiri" di posisi protagonis. [INTERPRETASI]
10. **Kerumunan dibangun di dalam satu shot** (figuran masuk dari tepi sambil kamera mundur, 20,1–22,5).
    [TERVERIFIKASI]
11. **Variasi kamera diam yang disengaja**: polisi berjalan ke kamera diam (37,5–43,0) di tengah video yang ±78%
    bergerak. [TERVERIFIKASI: angka] [INTERPRETASI: disengaja]
12. **Relighting malam**: karakter diberi tint biru, jendela kuning hangat, bintang (51,5–55). [TERVERIFIKASI]
13. **Ease-out di hampir semua gerak** (pan mobil berhenti, pull-back kerumunan, pull-back ponsel): cepat di awal,
    pelan di akhir. [TERVERIFIKASI: kurva laju]
14. **Kekhasan Indonesia di props**: tandon air oranye di menara, tiang & kabel listrik, batik, hijab, sarung, baju
    koko, safari khaki, helm ojek, pikap bak terbuka, pelat nomor rumah. [TERVERIFIKASI]
15. **Kontinuitas waktu**: gradasi langit ungu-pink senja konsisten di semua shot 0–50. [TERVERIFIKASI]
16. **Frame 0 sudah bergerak & sudah ber-caption** (tanpa intro diam). [TERVERIFIKASI]

---

## 7. Teknik yang bisa direplikasi (prinsip) & kelemahan

### Prinsip yang bisa diambil
1. **Jangkar nilai lalu penyimpangan ekstrem**: tetapkan nilai wajar sesuatu dengan satu angka di layar, lalu biarkan
   dunia memperlakukannya jauh di atas/bawah nilai itu. Penonton langsung bertanya "kenapa?". [INTERPRETASI]
2. **Meteran persisten yang naik tiap eskalasi**: satu elemen HUD yang hidup sepanjang video, diperbarui tepat di kata
   kuncinya. Eskalasi jadi terlihat, bukan hanya terdengar. [INTERPRETASI]
3. **Asimetri informasi yang dibenarkan in-world**: semua tahu kecuali "kamu", dengan alasan konkret satu kalimat +
   satu bukti visual. [INTERPRETASI]
4. **Tenggat diperkenalkan di tengah, lalu divisualkan sebagai jam yang terus berdetak.** [INTERPRETASI]
5. **Suara penentang di ±75–80% durasi** untuk mengubah satu arah menjadi dilema. [INTERPRETASI]
6. **Variasi skala eskalasi**: uang → jumlah orang → otoritas → "seluruh hidup". [INTERPRETASI]
7. **Caption: sorot hanya token info baru; warnai dialog per penutur.** [INTERPRETASI]
8. **Kamera hampir selalu bergerak, dengan satu shot diam panjang sebagai jeda kontras.** [INTERPRETASI]
9. **Cut mendahului kata ±5 frame (60 fps).** [TERVERIFIKASI: angka] [INTERPRETASI: nilai tiru]

**Versi kita (contoh arah, bukan premis; premis tetap dari user per D-081)** [HIPOTESIS]
- Meteran di dunia Panitia bisa berupa kelengkapan berkas, jumlah stempel, atau sisa waktu penundaan kiamat.
- Jangkar nilai bisa berupa nilai "resmi" di surat tugas yang lalu dilanggar oleh situasi.
- **Catatan konflik aturan.** [TERVERIFIKASI: isi aturan] Ending pilihan A/B tanpa jawaban bertentangan dengan dua aturan kita:
  - D-079: twist harus jadi kata terakhir; ajakan komentar dipindah ke teks layar.
  - D-046: pertanyaan utama harus dijawab.
  - Bila ingin diuji, ini butuh keputusan user. Bentuk yang kompatibel: twist tetap diucapkan, A/B hanya di teks layar.
- **Garis merah.** Jangan meniru:
  - premis rumah ditawar menjelang tengah malam;
  - pendaki berkupluk + ransel + syal kotak merah. Ini rawan bertabrakan dengan ciri "kamu" kita, syal merah;
  - deretan penawar (ibu-ibu, pria berjas, polisi, mbah);
  - desain papan gantung + jam weker;
  - split-screen jual/tunggu.

### Kelemahan video ini [INTERPRETASI kecuali ditandai]
- **Tanpa payoff.** Pertanyaan inti dibuka di ±32 dan tidak pernah dijawab. [TERVERIFIKASI] Ini bisa terasa
  sebagai umpan komentar dan tidak memberi alasan menonton ulang demi petunjuk.
- **Protagonis pasif**: "kamu" hanya tertawa, melihat ponsel, dan ditarik. Satu-satunya pilihan diserahkan ke penonton.
- **Eskalasi berulang dan bisa ditebak** di 17–25. Papan tidak berubah selama 13,5 dtk (15,1–28,6). [TERVERIFIKASI]
- **Logika longgar**: masih ±6 jam tersisa tapi semua orang panik. Polisi menawar "seluruh hidup" tanpa reaksi
  institusional. Papan berganti dari angka ke barang sehingga "tawaran tertinggi" tidak bisa dibandingkan dengan 2 M.
- **Audio putus**: digital silence 80–210 ms di 6 cut. [TERVERIFIKASI] Ini mungkin terdengar patah. Mix mono 48 kbps
  (mungkin dari pengunduh). [TERVERIFIKASI: codec]
- **Posisi caption ±70–78% tinggi** berisiko bertabrakan dengan judul/kanal yang ditampilkan UI Shorts/TikTok di
  bawah.
- **Beban kognitif tinggi**: 2,74 kata/dtk + caption + 5 warna dialog + HUD + jam di layar bersamaan. Penonton baru
  bisa kewalahan.
- **Animasi terbatas**: gerak cutout, mulut buka-tutup, banyak figuran nyaris statis. Teknik pembuatan (rig cutout, AI
  image-to-video, atau campuran) **tidak bisa dipastikan**.
- **Banyak hard cut di lokasi yang sama** (22). [TERVERIFIKASI] Ini kebalikan dari D-079 kita (hard cut hanya untuk
  lompatan tempat/waktu). Artinya pola mereka tidak otomatis cocok untuk kita.

---

## Analisis 12 titik (ringkas; detail di §2–§7)

### 1. Opening hook (dtk 0–3)
- **dtk 0–1:** close-up protagonis berjalan dengan pull-back cepat. Caption 5 kata sudah tampil dan kata "gunung"
  disorot. Narasi orang kedua mulai ±0,2 dtk. [TERVERIFIKASI]
- **dtk 1–3:** cut ke jalan depan rumah tetangga (0,93), lalu cut + push-in cepat ke orang asing di pintu (2,15).
  [TERVERIFIKASI]
- **Kapan premis bisa ditangkap:** kejanggalan di ±3,6 dtk. Premis penuh (rumah ditawar tak wajar) di ±6,6 dtk.
  [TERVERIFIKASI]
- **Label:** pernyataan situasi in-media-res, orang kedua. [INTERPRETASI]

### 2. Premis
- **Satu kalimat:** pulang dari pendakian, kamu mendapati orang-orang berebut membeli rumahmu dengan harga gila sebelum
  tengah malam, dan cuma kamu yang tidak tahu alasannya. [INTERPRETASI: parafrase]
- **Apa yang aneh / dipertaruhkan:** nilai rumah vs tawaran ±22×, tenggat, dan informasi yang hilang. [INTERPRETASI]

### 3. Struktur
- Lihat tabel §3. [TERVERIFIKASI: detik]
- **Mesin:** eskalasi aturan + tanya–taruhan–belok–pilihan, tanpa jawab. [INTERPRETASI]

### 4. Konflik
- **Siapa melawan apa:** kamu vs ketidaktahuan + tekanan sosial para penawar; kemudian penawar vs mbah. [INTERPRETASI]
- **Taruhan:** rumah (dan kemungkinan sesuatu yang lebih besar setelah tengah malam). [INTERPRETASI]

### 5. Eskalasi
- Nilai naik 100 jt → 500 jt + mobil → 2 M → rumah + sawah + pensiun. [TERVERIFIKASI]
- Datar di 17–25 (jumlah orang naik, nilai tetap). [TERVERIFIKASI]

### 6. Mekanisme penasaran

| Pertanyaan yang dibuka | Detik dibuka | Detik dijawab |
|---|---|---|
| Siapa orang asing itu / mau apa? | ±3,6 | 5,2–6,6 (mau membeli rumah) |
| Kenapa tawarannya setinggi itu? | ±6,6 (dipertajam jangkar 10,1) | tidak dijawab |
| Apa yang dilihat semua orang di ponsel & jam? | ±23–25 | sebagian 32,5–36 (kamu tak tahu karena ponsel mati); isi berita tidak dijawab |
| Ada apa tengah malam? | ±30–32 (dinyatakan 47,2) | tidak dijawab (jam berhenti 23:59:59) |
| Jual atau tunggu? | ±43–50 | diserahkan ke penonton |

[TERVERIFIKASI: detik] [INTERPRETASI: rumusan pertanyaan]

### 7. Mekanisme emosi
- **Emosi utama:** heran/geli → cemas. Arousal tinggi dan naik. [INTERPRETASI]
- **Momen terkuat:** polisi menawarkan seluruh hidupnya (39,4–42,7) dan hitungan 23:59:59 (52,4–53,5). [INTERPRETASI]

### 8. Twist / payoff
- **Yang berubah artinya:** keramaian yang tadinya lucu menjadi pertanda (32,5; 43,0). [INTERPRETASI]
- **Tanam → tuai:** ponsel & jam ditanam di 22,6–25,1 dan dituai sebagian di 32,5–36,3. [TERVERIFIKASI]
- **Adil?** Pivot adil (ada tanam). Payoff akhir tidak ada. [INTERPRETASI]

### 9. Ending
- **Gambar terakhir:** split-screen jual vs tunggu + banner komentar, dengan jam berhenti satu detik sebelum 00:00.
  [TERVERIFIKASI]
- **Menyambung ke pembuka?** Tidak menyambung. [INTERPRETASI]
- **CTA:** dibacakan + teks banner (53,5–55,0). [TERVERIFIKASI]

### 10. Kenapa terus menonton [INTERPRETASI]
- **0–10:** gerak + kejanggalan + meteran yang langsung hidup.
- **Tengah:** skor naik + tenggat berdetak + pivot "cuma kamu yang tidak tahu".
- **Akhir:** janji jawaban, jam membesar, hitungan 23:59:59.

### 11. Kenapa layak dibagikan / dikomentari [INTERPRETASI]
- Dilema "uang pasti vs misteri" mudah diperdebatkan.
- Komentar A/B butuh usaha minimal, dan teori bisa dipamerkan.
- Polisi yang menawar seluruh hidupnya lucu untuk dikirim ke teman.

### 12. Yang dipelajari tanpa menyalin

| Tingkat | Isi |
|---|---|
| Permukaan (TIDAK diambil) | premis rumah ditawar, para penawar, pendaki berkupluk, papan gantung, jam weker, split-screen jual/tunggu, kalimat narasi |
| Perangkat (device) | meteran HUD yang naik per eskalasi; label jangkar nilai; ikon bukti satu frame; caption bersandi warna penutur |
| Prinsip | jangkar + penyimpangan ekstrem = pertanyaan instan; asimetri info yang dibenarkan in-world; tenggat yang terlihat; penentang di akhir untuk dilema |
| Versi kita (dunia Panitia, "kamu", surat tugas) | menunggu premis user (D-081); kandidat meteran: kelengkapan berkas/stempel/sisa penundaan kiamat; twist tetap diucapkan di akhir (D-079) |
| Garis merah (yang tidak boleh mirip) | lelang rumah + tengah malam; ending A/B identik; desain HUD & ciri pakaian protagonis mereka |

- **Uji kedekatan:** tidak, selama premis dan desain HUD tidak dipinjam. [INTERPRETASI]

---

## Bukti & keterbatasan
- **Bukti yang membantah:** belum ada pembanding gagal dari kreator yang sama, jadi tidak bisa dibedakan apakah ciri di
  atas (HUD, warna caption, CTA A/B) juga ada di video kreator ini yang sepi. [TERVERIFIKASI: tidak ada data]
- **Pengganggu:** kreator, audiens, umur video, tren format "komen A atau B", dan distribusi tidak diketahui. Angka view
  hanya klaim user. [TERVERIFIKASI]
- **Batas teknis:**
  - Whisper ±50 ms.
  - Estimasi kamera bisa tertipu karakter besar yang bergerak.
  - Audio tidak didengar; semua identifikasi SFX/musik adalah tafsiran.
  - F0 autokorelasi bisa salah oktaf.
  - Nama font tidak bisa dipastikan.
- **Kutipan:** hanya judul di Header.

## Keluaran
- **Kandidat pola:** belum memenuhi syarat modul 15 (n = 1). Bandingkan dengan v1 dan v2 untuk:
  - "meteran HUD yang naik tiap eskalasi";
  - "sorotan = token info baru";
  - "ending pilihan A/B".
- **Hipotesis untuk `learning/hypotheses.md`** (belum ditulis ke file itu; menunggu user) [HIPOTESIS]:
  1. Jika episode punya meteran HUD persisten yang diperbarui di kata kunci tiap eskalasi, maka stayed-to-watch dan APV
     naik dibanding episode setara tanpa meteran. Diuji dengan pasangan 2 episode, mesin cerita sama.
  2. Jika teks layar akhir memberi pilihan A/B (twist tetap diucapkan, sesuai D-079), maka komentar per 1.000 view naik
     tanpa menurunkan like ratio. Diuji dengan pasangan 2 episode.
  3. Jika alasan "kamu tidak tahu" dibuktikan dengan satu ikon visual di ±60% durasi, maka dip retensi di tengah
     berkurang. Diuji lewat grafik retensi di Studio.
- **Status:** masukan riset, bukan keputusan.
