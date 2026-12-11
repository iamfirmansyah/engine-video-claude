# Analisis: "Kenapa Petani Ini Nabur Garam Dapur di Kebun Kelapanya?" (sampel viral-01 · v2)

> **Status: masukan riset, bukan keputusan.** Tidak ada satu pun isi file ini yang otomatis jadi aturan produksi.
> Metodologi: `modules/15-viral-research-methodology.md`. Template: `_TEMPLATE.md`.
>
> Label: [TERVERIFIKASI] dilihat/diukur langsung dari file · [INTERPRETASI] tafsiran · [HIPOTESIS] bisa diuji di
> channel kita. Niat kreator tidak pernah [TERVERIFIKASI].
>
> **Cara kerja analisis.** File video diberikan user (`references/viral-01/v2/video.mp4`). Saya tidak bisa mendengar,
> jadi semua klaim audio berasal dari pengukuran sinyal. Bukti visual berupa frame di `references/viral-01/v2/extra/`
> (daftar di §Bukti). Alat yang dipakai: ffmpeg (signalstats, ebur128, scdet), numpy (aliran kamera, spektrum,
> mid/side), dan tesseract (OCR caption). Tidak ada paket yang diinstal dan tidak ada akses internet.
>
> **Catatan timestamp.** Contact sheet `sheet_0N.jpg` dan `frames2fps` dibuat dengan filter `fps`. Isi frame
> berlabel *n* sebenarnya berasal dari ±*n*+0,47 dtk (sheet 1 fps) atau ±*n*+0,23 dtk (2 fps). Semua timestamp di
> file ini memakai waktu frame asli: diukur per frame (30 fps) atau dari frame yang saya ekstrak ulang dengan pts
> asli.
>
> **Ejaan.** Ejaan mengikuti caption terbakar di layar, bukan Whisper. Koreksi yang dipakai: "Ketangga" = tetangga,
> "menyeramnya" = menyiramnya, "chlorinenya" = klorinnya, "galebi" = **sepertiga lebih**, "meracunnya" = meracuni,
> "hapis" = habis. Semua dicek ke caption [TERVERIFIKASI].

## Header

| Field | Isi |
|---|---|
| **VIDEO** | "Kenapa Petani Ini Nabur Garam Dapur di Kebun Kelapanya?" Judul diambil dari nama file; tanda "?" di nama file tertulis "_" [TERVERIFIKASI: `SOURCE.txt`] |
| **CREATOR** | Tidak diketahui. File berasal dari pengunduh pihak ketiga (vidssave.com). Tidak terlihat watermark atau logo kanal di frame yang diperiksa [TERVERIFIKASI] |
| **PLATFORM** | Tidak dipastikan. Metadata kontainer berbunyi "ISO Media file produced by Google Inc." [TERVERIFIKASI: `scdet.txt`]. Kemungkinan besar sumbernya YouTube Shorts [INTERPRETASI] |
| **SOURCE URL** | Tidak tersedia |
| **Durasi** | 1:51 (111,2 dtk) · 720×1280 · 30 fps [TERVERIFIKASI] |
| **Tanggal unggah** | Tidak terlihat |
| **Bahasa / format** | Indonesia · karakter kartu 2D di dunia 3D low-poly · narasi orang ketiga satu narator (dialog ikut dibacakan; apakah ada suara kedua tidak bisa dipastikan) · caption karaoke terbakar [TERVERIFIKASI kecuali yang ditandai] |
| **Cara ditemukan** | Diberikan user sebagai referensi (folder `references/viral-01/`, 3 video) |
| **Pertanyaan riset** | Belum dirumuskan sempit oleh user. Kerja yang diminta: membongkar teknik video ±1 jt view. Pertanyaan kerja saya: bagaimana video 111 dtk bergaya "misteri perilaku + penjelasan sains" menahan penonton tanpa terasa menggurui? |
| **Peran di sampel** | Outlier (dilaporkan user). Belum ada pembanding gagal dari kreator yang sama |
| **Dianalisis oleh / tanggal** | Claude (subagen analisis), 2026-12-07 |

### OBSERVED PERFORMANCE

| Metrik | Nilai seperti tampil | Catatan |
|---|---|---|
| View | ±1 jt view (dilaporkan user, tidak terlihat di file) | tidak diverifikasi |
| Like | tidak terlihat | |
| Komentar | tidak terlihat | |
| Share / simpan | tidak terlihat | |
| Subscriber/follower kreator | tidak terlihat | kreator tidak diketahui |
| Median view ±10 video terakhir kreator | tidak terlihat | |
| **Rasio outlier** | tidak bisa dihitung | |
| Retensi / stayed to watch | tidak terlihat | |

- **tanggal dicek:** 2026-12-07 (hanya file; halaman platform tidak dibuka)
- **sumber angka:** klaim user, tanpa tangkapan layar
- **dicek dari perangkat/region:** tidak relevan (tidak ada akses platform)

---

## A. Tabel metrik terukur

Semua baris di tabel ini [TERVERIFIKASI] (diukur dari file), kecuali yang diberi label lain. Metode pengukuran ada
di kolom "cara ukur".

| Metrik | Nilai | Cara ukur / catatan |
|---|---|---|
| **Durasi** | 111,2 dtk (suara: 0,1–109,56 dtk; fade-out gambar 110,67–111,0) | ffprobe; RMS audio per 50 ms; YAVG per frame |
| **Jumlah kata** | **236** kata di caption (Whisper: 241 token) | Daftar 129 potongan caption dari OCR tesseract 10 fps, dikoreksi manual. Kata berulang dengan tanda hubung dan "30" dihitung 1 kata. Whisper memecah angka dan beberapa kata |
| **Kata/dtk** | **2,12** kata/dtk atas durasi total; **2,82** kata/dtk atas waktu bicara bersih (83,7 dtk, jeda ≥ 0,15 dtk dikeluarkan) | Per 10 dtk: 19–26 kata, cukup rata. Terpadat: 60–70 dtk (26 kata). 8 dtk pertama: **17 kata** |
| **Jumlah shot** | **33 shot**, dipotong oleh 32 potongan | scdet mendeteksi 34 kandidat. Dua (6,13 dan 12,13) ternyata akhir dip-to-black, bukan cut. 32,43 adalah punch-in (lompatan skala dalam 1 frame) dan dihitung sebagai cut. Semua dicek dengan frame |
| **Rata-rata & median shot** | rata-rata **3,37 dtk** (101 frame) · median **3,03 dtk** · rentang 0,77–7,5 dtk | **17 dari 33 shot > 90 frame** |
| **Shot terpanjang** | **7,5 dtk (94,43–101,93)**: potongan tanah dengan akar dan partikel biru mengalir ke akar, di tengah penjelasan sains. Kedua: **7,0 dtk (58,87–65,87)**: jalan setapak wide, waktu berlalu, hujan | Shot terpendek 0,77 dtk (32,43–33,2): wajah kaget di-punch-in |
| **% waktu kamera bergerak** | **88%** frame terukur punya gerak kamera: **31%** "gerak jelas" + **57%** "merayap". **12%** diam | Metode di bawah tabel |
| **Jenis transisi** | **17 hard cut** · **14 dip-to-black** · **1 punch-in/snap zoom** (32,43) · **1 fade-out** akhir (110,67–111,0) · whip 0 · crossfade 0 · zoom-blur 0 | Dip-to-black = cut ke hitam 3–6 frame, lalu fade-in 3–6 frame (total 0,20–0,33 dtk, rata-rata 0,27 dtk). Caption tetap tampil di atas layar hitam (6,0–6,1; 28,0) |
| **Kata per potongan caption** | rata-rata **1,83**, median 2, **maks 3** · 129 potongan: 44 × 1 kata, 63 × 2 kata, 22 × 3 kata | Hanya 2 potongan yang pecah jadi 2 baris (48,8–50,6). Caption tampil ±0,2–110,1 dtk (±99% durasi) |
| **Posisi caption** | Pusat teks di **±66,9% tinggi layar** (median 856 px dari 1280). Tepi atas ±64,8%, tepi bawah ±69,1% | Mask piksel teks putih/kuning yang berbatasan dengan garis gelap, dicek tiap 0,2 dtk. Wajah tokoh hampir selalu berada di atas pita caption (mis. 14,5; 30,8; 80,1) |
| **Huruf** | **Huruf biasa** (kapital hanya di awal kalimat dan nama). Sans geometris sangat tebal; "a" dan "g" satu tingkat. Mirip keluarga Poppins ExtraBold/Black, **jenis pastinya tidak bisa dipastikan**. Garis luar gelap tipis ±2 px (pada 720p) plus bayangan jatuh lembut ke kanan bawah. Tinggi blok 1 baris ±46 px dari 1280 (3,6% tinggi layar) | `extra/fullres_caption_1.75s.png`. Tiap potongan baru masuk dengan animasi skala yang melewati ukuran akhir lalu turun lagi (overshoot) dalam ±4 frame: `extra/caption_pop_93.66s_6frames.png` |
| **Warna sorotan & frekuensi** | **Kuning ±RGB(250,204,39) ≈ #FACC27**; kata lain putih (254,253,253) | Sorotan **karaoke**: kata yang sedang diucapkan berwarna kuning. Ada kuning di **100%** frame bercaption. Tidak ditemukan penekanan kata kunci di luar karaoke. Potongan 1 kata kuning penuh |
| **Loudness terintegrasi** | **−15,5 LUFS** · LRA 3,0 LU · true peak −1,7 dBTP | ffmpeg ebur128 |
| **Jeda bicara > 0,5 dtk** | **18 jeda ≥ 0,50 dtk** (13 jeda > 0,50 dtk). Semuanya 0,50–0,62 dtk. **Terpanjang 0,62 dtk di 77,28** (sebelum Karto bertanya). Tidak ada jeda ≥ 0,7 dtk. Ekor sunyi 1,6 dtk sesudah kata terakhir | Lokasi (awal jeda, dtk): 6,20 · 10,66 · 12,20 · 18,00 · 19,92 · 22,00 · 23,60 · 29,88 · 31,58 · 40,26 · 50,96 · 54,74 · 71,62 · **77,28** · 78,06 (di tengah pertanyaan Karto) · 93,16 · 104,08 · 108,34 (sebelum jawaban punchline). Batas kata Whisper ±0,1 dtk |
| **Jumlah karakter** | **5**: Pak Darman (kemeja hijau, sarung kotak, caping) · Pak Karto (kemeja kuning bergaris) · pemilik warung (rambut sanggul) · pembeli perempuan (baju pink) · tengkulak (topi merah) | 2 tokoh utama, 3 figuran |
| **Jumlah lokasi** | **7 lokasi + 1 insert**: kebun/jalan setapak (dua kebun berhadapan) · rumah malam (Karto) · warung (dalam dan luar) · rumah atap merah dengan pikap · pantai · lanskap pedalaman berkabut · potongan tanah/akar (ruang diagram) · insert layar HP | |

**Metode "% kamera bergerak"** [TERVERIFIKASI: metode dan angka; ambang kelas = INTERPRETASI saya]:
1. Frame diperkecil ke 360×640 grayscale. Setiap pasangan frame berjarak 3 frame (0,1 dtk) dibagi jadi ±54 blok
   64×64 px. Pita caption (56–78% tinggi) dikeluarkan supaya teks tidak terbaca sebagai gerak.
2. Pergeseran tiap blok diukur dengan phase correlation subpiksel. Lalu model global (geser x, geser y, skala)
   di-fit secara robust, dengan outlier seperti gerak tokoh dibuang.
3. Pasangan yang melintasi cut atau dip dikeluarkan. 3.081 dari 3.336 frame terukur.
4. Kelas tiap frame:
   - **jelas**: zoom ≥ 1%/dtk atau geser ≥ 2% lebar frame/dtk;
   - **merayap**: zoom 0,1–1%/dtk atau geser 0,3–2% lebar/dtk;
   - **diam**: di bawah ambang itu.
5. Uji silang: perbandingan langsung frame awal vs akhir shot.

| Shot | Gerak terukur |
|---|---|
| 9,5→11,9 | zoom +1,2% |
| 12,3→16,9 | geser 4,6% lebar |
| 36,0→41,4 | geser 3% lebar |
| 44,0→46,9 | zoom −1,4% |
| 88,0→91,7 | zoom +1,2% |

Jadi "merayap" adalah gerak sungguhan. Besarnya kecil, sekitar 1–2% per shot.

### Daftar shot (bukti untuk tabel di atas)

Transisi masuk: **D** = dip-to-black · **H** = hard cut · **P** = punch-in. Gerak kamera = hasil aliran kamera dan
dicek dengan frame [TERVERIFIKASI].

| # | Waktu (dtk) | Dur | Masuk | Isi | Kamera |
|---|---|---|---|---|---|
| 1 | 0,00–6,00 | 6,0 | — | Darman medium shot dengan karung; garam di tanah | mundur pelan sejak 0, lalu mundur cepat + naik 2,4–5,8 (skala −34%), berakhir di kebun luas dan tajuk |
| 2 | 6,00–9,40 | 3,4 | D | batang → tajuk: daun bawah kuning terkulai | tilt-up cepat |
| 3 | 9,40–12,00 | 2,6 | H | Darman frontal memegang kelapa kecil kuning | push-in ±1% |
| 4 | 12,00–17,00 | 5,0 | D | two-shot: Karto (kiri) mengamati Darman (kanan) | geser lateral ±4,6% lebar |
| 5 | 17,00–19,00 | 2,0 | H | close-up Karto, tangan di mulut | geser pelan |
| 6 | 19,00–23,50 | 4,5 | H | Karto bingung → menghitung → mata membulat | push-in ±0,5–1% |
| 7 | 23,50–28,00 | 4,5 | H | Karto jongkok, mencolek garam, mencicip, reaksi | hampir diam (yang bergerak tokohnya) |
| 8 | 28,00–30,80 | 2,8 | D | rumah malam, lampu oranye, Karto kecil dengan HP | push-in ±1,3% |
| 9 | 30,80–32,43 | 1,6 | H | MCU wajah Karto disinari HP | push-in +2,8%, mundur sedikit sebelum punch |
| 10 | 32,43–33,20 | 0,8 | P | wajah kaget lebih dekat, gigi bergerigi, garis kejut | settle |
| 11 | 33,20–35,50 | 2,3 | H | insert layar HP: grid gambar rumput rusak | push-in +10% |
| 12 | 35,50–41,50 | 6,0 | D | pagi: Karto menyodorkan HP ke Darman | hampir diam (geser ±3%) |
| 13 | 41,50–43,40 | 1,9 | H | close-up Karto kaget; garam terlempar masuk frame | geser pelan |
| 14 | 43,40–46,97 | 3,6 | D | depan warung: Darman membawa karung; pembeli datang | mundur ±1% |
| 15 | 46,97–49,37 | 2,4 | H | pembeli + pemilik warung | push-in pelan |
| 16 | 49,37–51,37 | 2,0 | H | two-shot lebih dekat: bergosip | push-in pelan |
| 17 | 51,37–54,77 | 3,4 | D | low angle tajuk; pelepah jatuh ke arah kamera | hampir diam |
| 18 | 54,77–58,87 | 4,1 | H | Karto tangan bersilang, puas, geleng | push-in pelan |
| 19 | 58,87–65,87 | 7,0 | D | jalan setapak wide; hujan, kemarau, Karto mengintip | hampir diam (+0,4–1,2%) |
| 20 | 65,87–68,90 | 3,0 | D | jalan di tengah; kiri kuning, kanan hijau | push-in +11% |
| 21 | 68,90–71,77 | 2,9 | H | low angle pohon Darman: hijau, tandan penuh | mundur pelan |
| 22 | 71,77–74,27 | 2,5 | H | rumah atap merah, pikap penuh kelapa, tengkulak | push-in +2% |
| 23 | 74,27–76,27 | 2,0 | H | Karto memegang kelapa kecil kuning | geser pelan |
| 24 | 76,27–80,07 | 3,8 | D | two-shot di jalan setapak; Karto bertanya | geser pelan |
| 25 | 80,07–84,27 | 4,2 | H | close-up Darman low angle, bertanya balik | push-in +1,9% + geser |
| 26 | 84,27–87,87 | 3,6 | D | kebun kelapa di pasir pantai | push-in diagonal +5% |
| 27 | 87,87–91,77 | 3,9 | H | low angle kelapa pantai + pondok bergaris | hampir diam |
| 28 | 91,77–94,43 | 2,7 | D | lanskap pedalaman berkabut, warna pudar | push-in +10% |
| 29 | 94,43–101,93 | 7,5 | D | potongan tanah: akar + partikel biru turun | push-in +16% + turun |
| 30 | 101,93–103,83 | 1,9 | D | tandan kelapa hijau → Darman | tilt-down cepat |
| 31 | 103,83–105,43 | 1,6 | H | Darman di samping batang hijau, menunjuk | hampir diam |
| 32 | 105,43–108,70 | 3,3 | D | dalam warung: pembeli kaget, bertanya | hampir diam |
| 33 | 108,70–111,20 | 2,5 | H | luar warung wide; Karto lewat memanggul karung | hampir diam; fade-out 110,67 |

**Tata bahasa transisi** (urutan dan jumlah [TERVERIFIKASI]; fungsinya [INTERPRETASI]):
- **Dip-to-black menandai lompatan.** Waktu: malam (28,0), subuh (35,5), sebulan (51,4), tiap minggu (58,9), minggu
  depan (105,4). Tempat: warung (43,4), pantai (84,3), pedalaman (91,8), bawah tanah (94,4). Bab baru: tetangga
  (12,0), "akhirnya bertanya" (76,3), dua kebun (65,9).
- **Hard cut dipakai di dalam satu adegan.** Pengecualian: 71,77 (pindah ke rumah dengan pikap, tanpa dip).
- Tata bahasa ini **terbalik** dari aturan D-079 kita ("hard cut hanya untuk lompatan tempat/waktu") [INTERPRETASI].
  Ini catatan, bukan usulan mengubah aturan.

**Sinkron cut dengan VO** [TERVERIFIKASI]:
- Cut jatuh median **0,22 dtk (±7 frame) sebelum** kata berikutnya.
- 29 dari 32 cut jatuh pada atau sebelum kata berikutnya. Tiga yang terlambat hanya 1–2 frame (−0,05 s/d −0,01
  dtk).
- Satu cut jelas terlambat dari awal kalimat: 74,27, sekitar 6 frame sesudah kalimat dimulai (74,06).

---

## B. Pecahan scene

Satu scene = satu perubahan visual, narasi, atau informasi (bukan tiap cut). Untuk tiap scene: **(A)** visual &
editing, **(B)** fungsi cerita, **(C)** retensi. Label per butir. Narasi diparafrasekan.

### S1 · 0,0–6,0 · Hook: perbuatan aneh + takaran (shot 1)
- **(A)**
  - Frame 0 langsung menampilkan aksi: Pak Darman sebagai kartu 2D (kepala bulat putih, garis tinta, kemeja hijau,
    sarung kotak-kotak, caping) memegang karung putih, dengan tumpukan garam di rumput. Latarnya kebun kelapa 3D
    low-poly berdaun kuning dengan kabut jarak jauh [TERVERIFIKASI: `extra/hook_0-6s_5fps.jpg`].
  - Butiran garam jatuh dari karung di 0,4–0,6 dan 2,2 [TERVERIFIKASI].
  - Kamera sudah bergerak mundur pelan sejak dtk 0. Di 2,4–5,8 kamera mundur cepat sambil naik (skala −34%),
    memperlihatkan puluhan pohon dan tajuk bertandan [TERVERIFIKASI].
  - Lingkaran garam putih di pangkal pohon terlihat di 5,6–5,8 [TERVERIFIKASI].
  - VO mulai ±0,1 dtk; caption muncul 0,2 dtk [TERVERIFIKASI].
  - Kalimat pertama berupa pernyataan (siapa + apa + di mana), bukan pertanyaan [TERVERIFIKASI].
  - Kontras takaran kecil vs besar diucapkan di 4,0–6,2. Kata takaran besar (5,46) jatuh saat kamera mencapai
    bingkai terluas (5,4–5,8) [TERVERIFIKASI].
  - Keluar lewat dip-to-black di 6,0; caption tetap di atas layar hitam [TERVERIFIKASI:
    `extra/s_dip_5.95-6.35_allframes.jpg`].
  - Kepadatan detail tinggi: partikel, kabut, puluhan pohon [INTERPRETASI].
- **(B)** Hook dan premis terbaca dalam 3,7 dtk. Takaran lalu dilipatgandakan sebagai penguat absurditas
  [INTERPRETASI].
- **(C)**
  - Pertanyaan di kepala penonton: kenapa garam? Bukankah garam merusak tanaman? [INTERPRETASI]
  - Yang ditahan: alasannya. Baru dibayar di 83,8–101,6 [TERVERIFIKASI: timing].
  - Risiko skip rendah, karena aksi sudah terlihat sebelum kata pertama selesai [INTERPRETASI].

### S2 · 6,0–12,0 · Situasi awal: kebunnya memang sakit (shot 2–3)
- **(A)**
  - Tilt-up cepat dari batang ke tajuk: daun bawah kuning, terkulai, tandan kecil [TERVERIFIKASI].
  - Hard cut 9,4 ke Darman frontal. Sejak frame pertama shot ini ia memegang kelapa kecil kuning, alisnya sedih
    (9,4–10,6) lalu datar (10,8+) [TERVERIFIKASI: `extra/s_9.4-12_5fps.jpg`].
  - Kelapa kecil sudah terlihat **1,8 dtk sebelum** narasi menyebut buah (11,18) [TERVERIFIKASI].
  - Push-in ±1% [TERVERIFIKASI].
- **(B)** Situasi awal sekaligus motif ambigu: kebun yang sakit diberi garam, berarti diobati atau dirusak?
  [INTERPRETASI]
- **(C)** Gambar mendahului kata, jadi info visual sudah terbaca sebelum narasi menyebutnya. Bagian deskriptif
  terasa singkat (6 dtk, 2 sudut) [INTERPRETASI].

### S3 · 12,0–18,5 · Pengamat diperkenalkan (shot 4–5)
- **(A)**
  - Two-shot: Pak Karto (kiri, kemeja kuning bergaris, satu alis terangkat) berdiri di jalan setapak berpagar
    sambil mengamati Darman (kanan, dengan karung) [TERVERIFIKASI: `extra/fullres_14.5s.jpg`].
  - Kamera geser lateral ±4,6% lebar selama 5 dtk [TERVERIFIKASI].
  - Hard cut 17,0 di tengah kalimat ke close-up Karto, tangan di mulut [TERVERIFIKASI].
  - Visual tetangga muncul ±0,57 dtk sebelum kata "tetangga" (12,13 vs 12,70) [TERVERIFIKASI].
  - Detail kecil: tanaman kecil bercahaya hijau di rumput [TERVERIFIKASI: 14,5].
- **(B)**
  - Narasi mengikuti sudut pandang Karto, si skeptis, bukan Darman, si pelaku [TERVERIFIKASI: di 18,5–80
    mayoritas kalimat berpusat pada tindakan atau pikiran Karto; Darman hanya dilihat dari luar]. Penonton dibuat sama tidak tahunya dengan Karto [INTERPRETASI].
  - Kebun Karto juga sakit. Ini menanam "pembanding" untuk pembalikan di 65,9 [INTERPRETASI].
- **(C)** Pertanyaan: apa yang akan dilakukan tetangga? Risiko sedang, karena belum ada aksi baru dan shot 5 dtk
  tergolong statis [INTERPRETASI].

### S4 · 18,5–28,0 · Penyelidikan bertingkat: hari 1 → 3 → 7 (shot 6–7)
- **(A)**
  - Karto bingung (19), lalu menunjuk dan menghitung (20,5–21,5), lalu matanya membulat saat jumlah pohon
    disebut (22,4–23,0) [TERVERIFIKASI].
  - Hard cut 23,5 ke framing lebih dekat. Karto jongkok (23,6–24,1), mencolek garam (24,6–25,2), membawanya ke mulut
    (25,4–26,2) [TERVERIFIKASI: `extra/s_23-28_6fps.jpg`].
  - Reaksi mata "><", lidah keluar, dan garis kejut muncul di 26,4–27,2, lalu wajah mual di 27,4–27,9
    [TERVERIFIKASI].
  - Reaksi wajah **mendahului** kata "menjilat" (26,90) ±15 frame dan kata "asin" (27,64) ±37 frame
    [TERVERIFIKASI].
  - Transien audio non-ucapan di 26,47 bertepatan dengan reaksi [TERVERIFIKASI]. Kemungkinan itu SFX reaksi
    kartun [INTERPRETASI].
  - Dip ke hitam di 28,0, tepat ketika kata "asin" selesai (28,02) [TERVERIFIKASI].
- **(B)**
  - Eskalasi rasa ingin tahu memakai tangga tiga hari. Tiap hari aksinya makin intim: melihat → menghitung →
    mencicip [INTERPRETASI].
  - "Asin" berfungsi sebagai tombol komedi sekaligus konfirmasi kecil [INTERPRETASI].
- **(C)**
  - Ada payoff kecil di 27,6, jadi penonton mendapat "hadiah" sebelum pertanyaan besar dilanjutkan
    [INTERPRETASI].
  - Risiko rendah [INTERPRETASI].

### S5 · 28,0–35,5 · Malam: internet "membuktikan" garam itu racun (shot 8–11)
- **(A)**
  - Eksterior rumah malam: ujung atap merah, bohlam menggantung dengan cahaya oranye volumetrik, dan Karto kecil di
    bawah frame dengan wajah diterangi biru dari HP [TERVERIFIKASI: `extra/s_28-36.jpg`].
  - Hard cut 30,8 ke MCU wajah: lampu oranye di belakang, cahaya biru HP dari bawah [TERVERIFIKASI].
  - Punch-in di 32,43 [TERVERIFIKASI: `extra/s_32.3-32.6_allframes.jpg`]:
    - 32,30–32,40 wajah sedikit mengecil (antisipasi);
    - dalam 1 frame framing melompat lebih dekat;
    - mulut berganti gigi bergerigi dan muncul garis kejut.
  - Hard cut 33,2 ke insert layar HP [TERVERIFIKASI]:
    - UI pencarian generik (ikon kaca pembesar, grid gambar rumput cokelat berbercak putih, tanpa merek);
    - HP agak miring;
    - push-in +10%.
  - Insert masuk tepat pada kata "buat" (33,22), selisih 1 frame [TERVERIFIKASI].
  - Reaksi kaget (32,43) diletakkan **sebelum** info kuncinya diucapkan (±33,6) [TERVERIFIKASI].
- **(B)** Info dan konflik: otoritas luar mengonfirmasi tebakan yang salah, sehingga taruhan naik
  [INTERPRETASI].
- **(C)**
  - Pertanyaan: Darman bodoh, atau tahu sesuatu? [INTERPRETASI]
  - Shot pendek (0,8–2,8 dtk), ada ganti cahaya dan suasana, dan cue musiknya berbeda (§F) [TERVERIFIKASI +
    INTERPRETASI].
  - Risiko rendah [INTERPRETASI].

### S6 · 35,5–43,4 · Konfrontasi: "aku sudah tahu, tetap kulakukan" (shot 12–13)
- **(A)**
  - Pagi. Two-shot hampir statis selama 6 dtk: Karto menjulurkan HP ke Darman di dekat pohon berlingkar garam
    besar; Darman membaca dengan wajah datar [TERVERIFIKASI].
  - Apakah ada animasi mengangguk tidak bisa dipastikan dari frame 2 fps.
  - Hard cut 41,5 ke close-up Karto kaget. Butiran garam masuk dari kiri bawah frame (42,4–42,9): aksi "lanjut
    menabur" ditunjukkan lewat partikel dari luar frame, bukan lewat Darman [TERVERIFIKASI: `extra/s_41-51_2fps.jpg`].
- **(B)** Konflik langsung dan komedi deadpan. Celah rasa ingin tahu jadi paling lebar di sini: ia tahu, tapi tetap
  melakukannya [INTERPRETASI].
- **(C)**
  - Shot 6 dtk yang hampir diam adalah risiko [INTERPRETASI].
  - Risiko itu ditahan oleh aksi menyodorkan HP dan kalimat pendek: 4 kalimat dalam ±8 dtk, tiga di antaranya
    ≤ 3 kata [TERVERIFIKASI: jumlah kalimat].
  - Close-up reaksi Karto menggantikan shot aksi, memberi tombol komedi [INTERPRETASI].

### S7 · 43,4–51,4 · Riak sosial: garam warung habis, gosip (shot 14–16)
- **(A)**
  - Depan warung: konter kayu, rak barang warna-warni, balok atap merah, jalan berbatu [TERVERIFIKASI].
  - Darman pergi membawa karung (43,9–44,9); pembeli perempuan berbaju pink datang (45,4) [TERVERIFIKASI].
  - Hard cut 46,97 dan 49,37 makin dekat ke wajah bergosip [TERVERIFIKASI].
  - Ada untaian merah tergantung; tampak seperti renceng sachet, tapi tidak bisa dipastikan.
  - Dua caption 2 baris di 48,8–50,6 [TERVERIFIKASI].
  - Transien keras berfrekuensi rendah di 44,74 [TERVERIFIKASI]. Mungkin bunyi karung atau benturan
    [INTERPRETASI].
- **(B)**
  - Eskalasi lewat konsekuensi yang meluas ke dapur warga, ditambah komedi hiperbola [INTERPRETASI].
  - Adegan ini **menanam** warung yang kehabisan garam untuk callback di akhir [TERVERIFIKASI: muncul lagi di
    105,6–108,3].
- **(C)** Pindah lokasi segar setelah 43 dtk di kebun. Gosip menyuarakan tafsiran keliru publik, sehingga taruhan
  sosial naik. Risiko rendah–sedang [INTERPRETASI].

### S8 · 51,4–58,9 · Konfirmasi palsu (shot 17–18)
- **(A)**
  - Low angle tajuk. Satu pelepah kuning jatuh **ke arah kamera** dengan motion blur semi-transparan di 52,5–53,1,
    sekitar 5 frame sebelum kata "pelepah" (52,68) [TERVERIFIKASI: `extra/s_52.4-54.8_10fps.jpg`].
  - Hard cut 54,77: Karto tangan bersilang, wajah puas, menggeleng (55–57) [TERVERIFIKASI].
- **(B)** Tebakan salah yang wajar: kebun seolah benar-benar teracuni, dan si skeptis merasa menang. Ini menyiapkan
  pembalikan [INTERPRETASI].
- **(C)**
  - Penonton berpengalaman bisa menebak "nanti pasti kebalik" [INTERPRETASI]. Tapi kalimat penutup scene
    (Karto tetap mengintip tiap minggu) membuka pertanyaan baru tentang Karto [INTERPRETASI].
  - Sebab pelepah rontok **tidak pernah dijelaskan** [TERVERIFIKASI: tidak ada di narasi].

### S9 · 58,9–65,9 · Jembatan waktu dalam satu shot (shot 19)
- **(A)**
  - Wide dari atas, menyusuri jalan setapak; lingkaran garam di setiap pohon [TERVERIFIKASI].
  - Karto mengintip di kiri depan; Darman jauh di kanan menabur saat hujan (garis hujan 60,8–62,5)
    [TERVERIFIKASI: `extra/s_59-66_3fps.jpg`].
  - Lalu cuaca cerah dan Karto berjalan ke tengah. Kamera hampir diam [TERVERIFIKASI].
  - Noise broadband 4–16 kHz naik ±30 dB di 61–62,9 [TERVERIFIKASI]. Kemungkinan itu SFX hujan yang sinkron dengan
    gambar [INTERPRETASI].
- **(B)** Jembatan waktu: musim lewat, lalu dua tahun lompat, cukup dalam satu shot [INTERPRETASI].
- **(C)** Titik **berisiko skip kedua** [INTERPRETASI]: shot terpanjang kedua (7 dtk) dengan info rendah. Penahannya
  adalah perubahan cuaca, SFX, dan janji "dua tahun kemudian" di 63,8 [INTERPRETASI].

### S10 · 65,9–76,3 · Pembalikan: dua kebun beda warna (shot 20–23)
- **(A)**
  - Dip di 65,87 jatuh tepat di kata "kiri" [TERVERIFIKASI].
  - Komposisi simetris: jalan di tengah, kiri pohon kuning, kanan pohon hijau. Diukur pada 67,5: G−R kiri −17,6,
    kanan +20,2 [TERVERIFIKASI]. Push-in +11% [TERVERIFIKASI].
  - Berturut-turut [TERVERIFIKASI]:
    - pohon Darman hijau dengan tandan penuh, low angle (68,9);
    - rumah atap merah, pikap bermuatan kelapa hijau, tengkulak bertopi merah melambai (71,77);
    - Karto di kebun kuning memegang kelapa kecil kuning (74,27).
  - Shot 74,27 berkomposisi mirip Darman di 9,4–12,0 (frontal, kelapa kecil di perut) [TERVERIFIKASI: kedua frame].
    Ini rima visual pertukaran posisi [INTERPRETASI].
- **(B)** Twist 1 (pembalikan hasil) di 65,9, yaitu 59% durasi [TERVERIFIKASI: timing] [INTERPRETASI: fungsi].
- **(C)**
  - Payoff visual besar dan cepat: 4 shot dalam 10,4 dtk [TERVERIFIKASI].
  - Pertanyaan tunggal yang tersisa: kok bisa? Penonton dan Karto sekarang sama-sama ingin tahu
    [INTERPRETASI].

### S11 · 76,3–84,3 · Pertanyaan dan tanya balik (shot 24–25)
- **(A)**
  - Two-shot di jalan setapak; mulut Karto terbuka di 78,7 [TERVERIFIKASI].
  - Jeda terpanjang video (0,62 dtk) ada tepat sebelum pertanyaan, plus jeda 0,5 dtk di tengah pertanyaan
    [TERVERIFIKASI].
  - Hard cut 80,07 ke close-up Darman low angle (caping memenuhi atas frame): senyum di 81,2, lalu datar; mulut
    terbuka di 82,2 [TERVERIFIKASI: `extra/s_74-84_2fps.jpg`].
- **(B)** Pintu masuk penjelasan. Pertanyaan diucapkan oleh tokoh skeptis, lalu dijawab dengan pertanyaan balik
  berbasis pengamatan sehari-hari [INTERPRETASI].
- **(C)** Jeda sebelum pertanyaan memberi bobot. Risiko rendah [INTERPRETASI].

### S12 · 84,3–101,9 · Penjelasan sains di "ruang diagram" (shot 26–29)
- **(A)**
  - Pantai: kebun kelapa di pasir putih, kelapa berserakan, batu low-poly di latar depan, push-in diagonal +5%
    [TERVERIFIKASI: `extra/s_84-92_2fps.jpg`].
  - **Laut dan percikan air tidak terlihat** di frame yang diperiksa (84,3–91,8) [TERVERIFIKASI].
  - Lalu low angle kelapa pantai dengan pondok bergaris (87,87).
  - Lalu lanskap pedalaman berkabut dan pudar, push-in +10% (91,77) [TERVERIFIKASI: `extra/s_91-95_10fps.jpg`].
  - Lalu potongan tanah: pangkal batang, tanah merah-cokelat, akar menyebar. Titik biru mengalir turun ke akar
    (95–101,9); push-in +16% sambil turun (94,43) [TERVERIFIKASI].
  - Pantai jenuh dan terang (YAVG ±155–160) vs pedalaman pudar berkabut [TERVERIFIKASI]. Kontras warna ini
    membawa argumen "dekat laut subur, jauh dari laut kurang" [INTERPRETASI].
- **(B)** Info dan jawaban dalam 7 langkah sebab-akibat:
  1. kelapa = tanaman pantai;
  2. angin laut membawa garam;
  3. yang dibutuhkan klorinnya;
  4. tanah pedalaman kekurangan;
  5. garam yang ditabur melingkar larut ke akar saat hujan;
  6. peneliti di Filipina mencatat hasil bisa naik lebih dari sepertiga;
  7. jangan berlebihan.

  [TERVERIFIKASI: isi narasi, diparafrasekan]
- **(C)** Titik **paling berisiko skip** [INTERPRETASI]:
  - 19,5 dtk tanpa tokoh (84,3–103,8) [TERVERIFIKASI];
  - ada satu istilah teknis;
  - ada shot terpanjang (7,5 dtk) [TERVERIFIKASI].

  Mitigasinya [INTERPRETASI]: dunia visual berganti tiap 2,7–7,5 dtk, hanya ada 1 istilah dan 1 angka, dan
  penjelasan ini menjawab pertanyaan yang sudah ditahan 84 dtk.

### S13 · 101,9–105,4 · Kembali ke kebun + peringatan dosis (shot 30–31)
- **(A)**
  - Tajuk hijau dengan tandan kelapa hijau, lalu tilt-down cepat ke Darman [TERVERIFIKASI: `extra/s_102-111.jpg`].
  - Hard cut 103,83: Darman di samping batang, menunjuk pohon [TERVERIFIKASI].
  - Kebunnya kini hijau: G−R +6 di 104,5 vs −16 di 4,5 [TERVERIFIKASI].
- **(B)** Menutup info dan mengembalikan penonton ke dunia cerita sebelum punchline [INTERPRETASI].
- **(C)** Peringatan dosis hanya ±1,1 dtk (102,94–104,08) [TERVERIFIKASI]. Risiko rendah [INTERPRETASI].

### S14 · 105,4–111,2 · Punchline: garam habis lagi, siapa pemborongnya? (shot 32–33)
- **(A)**
  - Dalam warung: pemilik di kiri, pembeli pink kaget lalu bertanya [TERVERIFIKASI].
  - Hard cut 108,7 ke luar warung, wide (motor, bukit hijau) [TERVERIFIKASI].
  - Karto **masuk frame dari kanan di ±109,4**, saat namanya diucapkan (109,16–109,56). Ia memanggul karung putih,
    berjalan ke kiri, menghadap kamera dengan wajah datar (109,6–110,2), lalu keluar ±110,6 [TERVERIFIKASI:
    `extra/s_108-111_10fps.jpg`].
  - Caption hilang 110,1; fade-out 110,67–111,0 [TERVERIFIKASI].
  - Ada empat transien berfrekuensi rendah berjarak teratur 0,44–0,45 dtk (109,59 · 110,04 · 110,48 · 110,92),
    bertepatan dengan Karto berjalan [TERVERIFIKASI]. Kemungkinan itu SFX langkah kaki [INTERPRETASI].
  - Frame pertama (Darman dengan karung garam) dan frame akhir (Karto dengan karung garam) saling mencerminkan
    [TERVERIFIKASI: isi kedua frame] [INTERPRETASI: fungsi bookend].
- **(B)** Twist 2/punchline:
  - callback ke warung yang kehabisan garam (43,4–47);
  - si skeptis diam-diam ikut cara Darman;
  - kata terakhir yang diucapkan adalah nama Karto [TERVERIFIKASI].
  - Tidak ada CTA [TERVERIFIKASI].
- **(C)** Pertanyaan "siapa" dibuka di 107,5 dan dijawab 1,2 dtk kemudian, tapi sekaligus menutup busur Karto yang
  dibuka sejak 12,7 [INTERPRETASI]. Ekor 1,6 dtk sesudah kata terakhir [TERVERIFIKASI].

---

## C. Struktur cerita bertimestamp

| Beat | Detik | Isi (parafrase) | Label |
|---|---|---|---|
| **Hook** | 0,0–6,2 | aksi aneh sudah tampil di frame 0, lalu takaran dilipatgandakan dan kamera mundur | [TERVERIFIKASI] |
| **Situasi awal** | 6,7–12,2 | kebun sakit: daun kuning, buah kecil | [TERVERIFIKASI] |
| **Info (pengamat)** | 12,7–18,0 | tetangga dengan kebun yang sama sakitnya ikut mengamati | [TERVERIFIKASI] |
| **Curiosity gap utama** | dibuka 0–3,7 (dan judul) · dijawab 83,8–101,6 | "kenapa garam?" ditahan ±80 dtk | [TERVERIFIKASI: timing] [INTERPRETASI: pertanyaan utama] |
| **Eskalasi 1 (penyelidikan)** | 18,5–28,0 | tangga hari 1/3/7, berakhir dengan "asin" | [TERVERIFIKASI] |
| **Info yang keliru** | 28,0–35,5 | internet: garam pembunuh rumput | [TERVERIFIKASI] |
| **Konflik** | 35,5–43,4 | dikonfrontasi, membaca, tetap lanjut | [TERVERIFIKASI] |
| **Eskalasi 2 (sosial)** | 43,4–51,4 | garam warung habis, warga masak tanpa garam, gosip "meracuni kebun sendiri" | [TERVERIFIKASI] |
| **Konfirmasi palsu** | 51,4–58,9 | pelepah rontok; si skeptis puas | [TERVERIFIKASI] |
| **Jembatan waktu** | 58,9–65,9 | musim berganti, dua tahun | [TERVERIFIKASI] |
| **Twist 1 (pembalikan)** | 65,9–76,3 (59% durasi) | kebun pelaku hijau dan laku; kebun skeptis tetap kuning | [TERVERIFIKASI] |
| **Pertanyaan eksplisit** | 76,3–79,0 | si skeptis akhirnya bertanya | [TERVERIFIKASI] |
| **Info/jawaban** | 79,5–104,1 (±22% durasi) | tanya balik, lalu 7 langkah sains plus peringatan dosis | [TERVERIFIKASI] |
| **Twist 2 / ending** | 104,6–111,2 | garam habis lagi; pemborongnya si skeptis | [TERVERIFIKASI] |
| **CTA** | tidak ada | tidak ada ajakan lisan maupun teks | [TERVERIFIKASI] |

- **Mesin/struktur (modul 04):**
  - Paling dekat ke **misteri tertutup**: kejanggalan → petunjuk (asin) → tebakan salah yang wajar (internet,
    gosip, pelepah rontok) → jawaban adil. Ditambah **pembalikan dua tokoh** [INTERPRETASI].
  - Rangkanya juga mengikuti Story Spine: setiap hari… → sampai suatu hari… → karena itu… → sampai akhirnya…
    [INTERPRETASI].
  - Busur emosi Darman = *man in a hole*: dianggap gila, lalu terbukti benar. Busur Karto = *Icarus* kecil: puas,
    lalu kalah, lalu ikut [INTERPRETASI].

**Bagaimana penjelasan sains disisipkan tanpa terasa menggurui** [INTERPRETASI, kecuali yang ditandai]:
1. **Ditaruh setelah jawabannya diminta.** Sains baru muncul di 79,5/83,8 (72–75% durasi), sesudah hasil dibalik
   (65,9) dan sesudah tokoh skeptis bertanya langsung (77,9–79,0) [TERVERIFIKASI: timing]. Penonton sudah
   "meminta" penjelasan, jadi penjelasan terasa sebagai hadiah, bukan kuliah.
2. **Dibuka dengan pertanyaan balik dari pengamatan sehari-hari**, bukan definisi. Penonton diajak menyimpulkan
   sendiri sebelum diberi istilah.
3. **Rantai sebab-akibat pendek-pendek.** 7 langkah dalam ±20 dtk, tiap langkah 2–4 dtk dengan dunia visualnya
   sendiri: pantai, pedalaman, bawah tanah [TERVERIFIKASI: durasi shot].
4. **Satu istilah, satu angka, satu otoritas.** Klorin; "lebih dari sepertiga"; peneliti di Filipina. Tanpa
   rumus dan tanpa nama ilmiah [TERVERIFIKASI: isi narasi].
5. **Visual "ruang diagram".** Kebun berpindah ke potongan tanah dengan partikel bergerak, seperti infografik
   hidup, tetapi dengan gaya 3D yang sama sehingga tidak terasa keluar dari dunia cerita.
6. **Penonton tidak dibiarkan lama di mode kuliah.** Peringatan dosis 1,1 dtk, lalu langsung kembali ke warung dan
   punchline. Sains dibungkus komedi di kedua sisinya.
7. **Penjelasan tidak diucapkan pelaku sampai selesai.** Darman hanya bertanya balik; sisanya narator. Ini
   menghindari tokoh yang "menceramahi" tokoh lain.

**Bagaimana punchline akhir bekerja** [INTERPRETASI, kecuali yang ditandai]:
- **Callback.** Situasi "garam warung habis" sudah ditanam di 43,4–47 sebagai gara-gara Darman. Saat situasi yang
  sama terulang (105,6), penonton otomatis menebak "Darman lagi?", lalu dijawab dengan nama si skeptis. Jadi yang
  dibalik adalah ekspektasi yang dibangun video sendiri.
- **Penutup busur karakter, bukan sekadar lelucon.** Karto sudah mengintip "tiap minggu" (58,6–60,7), puas saat
  pelepah rontok, lalu kalah. Punchline menunjukkan ia diam-diam mengakui kalah tanpa satu kalimat pengakuan.
- **Kata terakhir = jawaban.** Nama diucapkan di 108,9–109,6, lalu gambar memperlihatkan buktinya: Karto lewat
  memanggul karung [TERVERIFIKASI: timing]. Tidak ada kalimat sesudahnya.
- **Bookend visual.** Dibuka dengan pelaku dan karung, ditutup dengan si skeptis dan karung.
- **Kelemahan:** tidak ada reaksi Darman, dan fade-out cepat. Payoff selesai dalam ±1,6 dtk, sehingga sebagian
  penonton mungkin belum sempat "menikmati" sebelum video berakhir. Tapi ini juga bisa memancing tonton ulang.

---

## D. Retensi

**Bagian paling kuat** [INTERPRETASI, dengan bukti]:

| Rentang (dtk) | Kenapa kuat | Bukti |
|---|---|---|
| 0–6 | Pertanyaan terbentuk sebelum kalimat pertama selesai | aksi di frame 0; premis terbaca 3,7 dtk; kamera mundur sinkron dengan takaran |
| 23,5–35,5 | Komedi fisik + reaksi + ganti suasana malam + punch-in + insert HP | 6 shot dalam 12 dtk; shot 0,8–4,5 dtk; cue musik berbeda |
| 65,9–76,3 | Payoff visual terbesar | warna kiri/kanan terukur berbeda; 4 shot dalam 10,4 dtk |
| 104,6–111,2 | Callback + jawaban satu kata | — |

**Bagian berisiko skip** [INTERPRETASI]:

| Rentang (dtk) | Kenapa berisiko | Bukti |
|---|---|---|
| **84,3–101,9 (sains)** | 19,5 dtk tanpa tokoh, ada istilah teknis | shot 7,5 dtk (terpanjang); laut/percikan yang jadi inti sebab-akibat tidak tergambar |
| **58,9–65,9** | shot 7 dtk hampir diam, info rendah | — |
| **12,0–17,0** | shot 5 dtk dengan geser pelan, hanya perkenalan | — |
| **35,5–41,5** | two-shot 6 dtk hampir statis | — |

Catatan: semua titik rawan di atas adalah **shot ≥ 5 dtk** [TERVERIFIKASI]. Retensi aktual video ini tidak
terlihat, jadi dugaan ini belum bisa dicek.

**Info yang sengaja ditahan dan kapan dibayar** [TERVERIFIKASI: timing] [INTERPRETASI: pertanyaannya]:

| Pertanyaan | Dibuka | Dibayar | Jarak |
|---|---|---|---|
| Kenapa menabur garam? (juga di judul) | 0–3,7 | 83,8–101,6 (alasan); 65,9 (hasilnya) | ±80 dtk |
| Garam obat atau racun? | 6,7–8 (kebun sakit) | 65,9–71,6 | ±58 dtk |
| Apa yang ditemukan si pengamat? | 18,5 | 27,6 (asin) | 9 dtk |
| Kenapa ia tetap lanjut padahal tahu? | 39–43 | 79,5–101,6 | ±40 dtk |
| Benarkah kebunnya mati? | 48,7–55 (gosip, pelepah) | 65,9–68,9 | ±15 dtk |
| Apa yang akan dilakukan si skeptis? | 58,6–60,7 (mengintip tiap minggu) | 108,9–110,6 | ±49 dtk |
| Siapa pemborong garam? | 107,5 | 108,9–109,6 | 1,2 dtk |

- **Pola:** pertanyaan besar ditahan lama, sementara pertanyaan kecil dibayar cepat (asin dalam 9 dtk; "siapa"
  dalam 1,2 dtk). Penonton terus mendapat hadiah kecil sambil menunggu hadiah besar [INTERPRETASI].
- **Payoff akhir memuaskan?**
  - Bukti "ya" [INTERPRETASI]:
    - semua pertanyaan di tabel dijawab;
    - jawaban sains konkret dan bisa dipraktikkan;
    - punchline menutup busur tokoh kedua, tidak menambah pertanyaan baru.
  - Bukti "kurang" [INTERPRETASI]:
    - sebab pelepah rontok (51–55) tidak dijelaskan;
    - klaim sains tanpa sumber yang bisa dicek di layar;
    - ending sangat cepat.

---

## E. Audio (tidak bisa didengar → semua tafsiran berbasis ukuran)

**Metode** [TERVERIFIKASI: langkah yang dijalankan]:
1. Audio stereo 44,1 kHz dari `video.mp4` dipecah jadi **mid** (L+R)/2 dan **side** (L−R)/2. Suara narator yang
   di tengah stereo hampir hilang di kanal side, jadi side menjadi "jendela" ke musik dan ambiens.
2. RMS di celah antar-kata (dari waktu kata Whisper).
3. Spektrum rata-rata kanal side per bagian (FFT 16k) untuk mencari puncak nada.
4. Energi pita frekuensi dan *spectral flatness* per detik (noise vs nada).
5. Spectral flux untuk onset di luar kata.
6. Autokorelasi onset untuk tempo.
7. Estimasi F0 kasar per baris dialog.
8. ebur128 untuk loudness.

**Temuan:**

| # | Temuan | Ukuran | Tafsiran |
|---|---|---|---|
| 1 | **Ada lapisan suara terus-menerus** | silencedetect (−40 dB, 0,25 dtk) tidak menemukan satu pun keheningan [TERVERIFIKASI: `silence.txt` kosong]. Korelasi L/R 0,85. Kanal side ±−34 dBFS (0–46 dtk) dan ±−24 s/d −31 dBFS (46–110 dtk), **sama kerasnya saat bicara dan saat jeda** [TERVERIFIKASI] | Musik latar/ambiens stereo berjalan sepanjang video tanpa putus. Level rata-rata celah ±8,5 dB di bawah suara (mid saat bicara −17,6 dBFS vs non-bicara −26,1 dBFS) [INTERPRETASI] |
| 2 | **Cue musik berubah di adegan malam (28–35,5)** | Kanal side punya puncak nada stabil di 221 Hz (A3), 261 (C4), 331 (E4), 441 (A4), 525 (C5), 659 (E5), serta F2/F3. Semua dalam ±0,25 semiton dari tala A440. Energi > 2 kHz turun tajam [TERVERIFIKASI] | Pad/akor berkelanjutan bernuansa A minor/F, tanpa perkusi tinggi. Suasana malam "penyelidikan" diberi musik berbeda. Instrumennya tidak bisa dipastikan [INTERPRETASI] |
| 3 | **Level bed naik ±6 dB mulai ±46 dtk**, dan naik lagi di 84–93 dtk | side −34 → −28 dBFS (46 dtk); −24 dBFS (84–93) [TERVERIFIKASI] | Mungkin ganti cue saat riak sosial, lalu ambiens pantai/angin di adegan pantai. Tidak bisa dipastikan apakah musik atau ambiens [INTERPRETASI] |
| 4 | **Noise broadband 61–62,9 dtk** | pita 4–16 kHz naik ±30 dB, flatness 0,48–0,50 [TERVERIFIKASI] | SFX **hujan**, sinkron dengan garis hujan di gambar (60,8–62,5) [INTERPRETASI] |
| 5 | **Noise broadband 95–99,9 dtk** | pita 4–16 kHz naik ±27 dB, flatness 0,44–0,51 [TERVERIFIKASI] | SFX air/desis "larut ke akar", sinkron dengan partikel biru [INTERPRETASI] |
| 6 | **Transien non-ucapan** | 26,47 (pusat spektrum ±530 Hz, di tengah stereo) · 44,74 (rendah, terkeras) · 35,55 · 41,58 · 51,48 · 108,68 · empat ketukan 109,59–110,92 berjarak 0,44–0,45 dtk [TERVERIFIKASI] | 26,47 = SFX reaksi "asin"; 44,74 = bunyi karung/benturan; 109,6–110,9 = **langkah kaki** Karto. Sisanya mungkin aksen transisi [INTERPRETASI] |
| 7 | **Transisi umumnya tanpa whoosh** | Hanya 3 dari 32 cut (35,5 · 41,5 · 46,97) yang punya lonjakan HF side > +5 dB [TERVERIFIKASI] | SFX dipakai untuk aksi di dalam cerita (hujan, langkah, reaksi), bukan untuk menghias cut [INTERPRETASI] |
| 8 | **Tempo lemah** | autokorelasi onset hanya 0,13–0,16; puncak ±108–111 BPM (0–46 dtk), ±100 BPM (46–59 dtk) [TERVERIFIKASI] | Ada denyut ritmis ringan, tapi tempo dan genre **tidak bisa dipastikan** [INTERPRETASI] |
| 9 | **Satu suara atau banyak?** | Median F0: narasi 158–194 Hz; baris dialog 151–215 Hz; rentangnya tumpang tindih [TERVERIFIKASI: estimasi kasar] | Tidak ada bukti suara berbeda untuk dialog. Mungkin narator membawakan semua dialog. Jenis kelamin dan identitas suara tidak bisa dipastikan dari F0 160–195 Hz [INTERPRETASI] |
| 10 | **Awal & akhir** | VO mulai ±0,1 dtk; bed terdengar sejak ±0,1 dtk dan stabil di ±2 dtk. Bed tidak berhenti sebelum punchline, ikut fade bersama gambar (110,7–111,1) [TERVERIFIKASI] | Tidak ada "musik berhenti → punchline". Punchline dibawa oleh kata dan gambar saja [INTERPRETASI] |
| 11 | **Loudness** | −15,5 LUFS, LRA 3,0 LU, true peak −1,7 dBTP [TERVERIFIKASI] | Sangat terkompresi dan rata, khas master mobile [INTERPRETASI] |

**Yang tidak bisa dipastikan:**
- jenis musik dan instrumen;
- apakah ada lagu/beat yang sedang tren;
- apakah suara buatan AI;
- jenis kelamin dan gaya membaca narator;
- emosi dalam intonasi;
- apakah transien 35,5/41,5/51,5/108,7 benar SFX (whoosh, sting) atau bagian musik;
- apakah lonjakan di 84–93 adalah ombak/angin atau musik.

---

## F. Visual yang terlihat sederhana tapi sebenarnya detail

Semua butir di bawah [TERVERIFIKASI] pada timestamp yang disebut, kecuali yang diberi [INTERPRETASI].

1. **Kartu 2D di dunia 3D penuh.** Tokohnya datar (kepala bulat, kaki lidi, garis tinta). Dunianya 3D low-poly
   dengan kabut atmosfer di kejauhan (14,5), cahaya volumetrik lampu (28–30,8), dan cahaya biru HP yang menyinari
   wajah dari bawah (30,8–33,2).
2. **Kontinuitas lingkaran garam.** Garam ditabur **melingkar** di pangkal pohon dan konsisten muncul di 5,6;
   9,4; 24–27; 36–41; 59–66. Visual ini baru dijelaskan narasi di 95–96 (ditabur melingkar lalu larut).
   Penanaman visual dengan jarak ±90 dtk [INTERPRETASI: fungsi].
3. **Warna sebagai status cerita.**
   - Kebun Darman kuning di awal (G−R −16 di 4,5), hijau di akhir (+6 di 104,5).
   - Dua kebun dibelah kiri/kanan di 67,5 (G−R −17,6 vs +20,2).
   - Pantai jenuh vs pedalaman pudar berkabut (84–94).
4. **Rima komposisi.** Darman memegang kelapa kecil (9,4–12,0) lalu Karto dengan pose serupa (74,27–76,27).
   Karung di frame pertama vs karung di frame terakhir.
5. **Aksi ditampilkan lewat reaksi.** Darman "lanjut menabur" hanya terlihat sebagai butiran garam yang masuk
   frame di depan wajah kaget Karto (41,5–43,4).
6. **Benda jatuh ke kamera.** Pelepah dengan motion blur semi-transparan (52,5–53,1) memberi kedalaman latar
   depan dan "bukti" konfirmasi palsu.
7. **Sistem ekspresi.** Mata membulat (22,4), mata "><" dengan lidah dan garis kejut (26,4–27,2), gigi bergerigi
   (32,43+, 41,9), alis sedih ke datar (9,4–10,8), tangan bersilang dan menggeleng (55–57). Gerak mulut saat
   dialog ada, tapi minimal (78,7; 81,2; 82,2).
8. **Antisipasi sebelum punch-in.** Wajah sedikit menjauh 3 frame sebelum lompatan skala (32,30–32,43).
9. **Insert HP yang aman merek.** UI pencarian generik dengan grid gambar rumput rusak, tanpa logo (33,2–35,5).
10. **Cuaca berganti di dalam satu shot.** Hujan, lalu cerah (60,8–63,7), ditambah noise yang naik bersamaan
    [INTERPRETASI: SFX hujan].
11. **Properti cerita kecil.** Pikap bermuatan kelapa hijau dan tengkulak bertopi merah (71,77); renceng
    merah di warung (47+; jenis benda tidak bisa dipastikan); motor di luar warung (108,7+); tanaman kecil
    bercahaya (14,5).
12. **Caption yang "hidup".** Karaoke kuning per kata, pop-in dengan overshoot ±4 frame, garis tipis plus
    bayangan, dan posisi ±67% yang menjaga wajah di atas pita caption.
13. **Kamera tidak pernah benar-benar mati.** 88% frame punya gerak terukur, kebanyakan merayap ±1–2% per shot.
    Gerak besar disimpan untuk momen reveal: mundur 0–6, tilt 6–9, push-in 33, 66, 92, 94–102, tilt-down 102.
14. **Dip-to-black singkat ±0,27 dtk** sebagai tanda baca bab, dan caption tetap di atas hitam sehingga kalimat
    tidak terputus (6,0; 28,0).

---

## G. Teknik yang bisa direplikasi (prinsip, bukan salinan)

Semua [INTERPRETASI]. Butir yang bisa diuji di channel kita diberi [HIPOTESIS].

1. **Aksi aneh sudah berlangsung di frame 0, narasi menyebutnya dalam kalimat pertama berbentuk pernyataan**, lalu
   satu penguat skala yang disinkronkan dengan gerak kamera: makin besar takarannya, makin lebar bingkainya.
2. **Sudut pandang dipegang pengamat skeptis, bukan pelaku.** Keraguan penonton disuarakan tokoh, dan misteri
   bertahan karena narasi tidak pernah masuk ke kepala pelaku.
3. **Tangga penyelidikan tiga anak tangga** (hari 1/3/7) dengan aksi yang makin intim, ditutup tombol komedi
   indrawi (rasa).
4. **Otoritas luar mengonfirmasi tebakan yang salah**, lalu ada riak sosial, lalu konfirmasi palsu. Tiga lapis
   "bukti" untuk dugaan keliru sebelum dibalik.
5. **Pembalikan memakai komposisi belah dua berwarna**, bukan kalimat penjelasan.
6. **Penjelasan hanya setelah tokoh bertanya**, dibuka dengan tanya balik dari pengamatan sehari-hari: 1 istilah,
   1 angka, 1 peringatan, ganti dunia visual tiap 3–7 dtk.
7. **Punchline = callback ke konsekuensi yang sudah ditanam**, dengan kata terakhir berupa jawaban satu nama dan
   gambar yang membuktikan. Ini sejalan dengan aturan D-079 kita "twist sebagai kata terakhir".
8. **Tata bahasa editing:**
   - dip-to-black singkat (±0,27 dtk) untuk lompatan bab/waktu/tempat, hard cut di dalam adegan;
   - cut ±7 frame sebelum kalimat berikutnya;
   - reaksi wajah mendahului kata kunci 15–37 frame.
9. **Audio:** bed tanpa putus, ganti cue untuk ganti suasana, SFX untuk aksi di dalam cerita (hujan, langkah,
   reaksi), bukan untuk menghias cut.
10. **Caption:** 1–3 kata, karaoke satu warna sorot, pop-in, di ±67% tinggi layar.

**Terjemahan ke dunia Panitia (mekanisme saja, bukan premis).** Premis tetap dari user (D-081).
- Struktur "tindakan resmi yang tampak merusak → pengamat skeptis menyelidiki → bukti salah berlapis → hasil
  terbalik → aturan ternyata masuk akal → si skeptis ikut antre" cocok dengan kontras birokrasi serius vs situasi
  absurd [INTERPRETASI].
- Pelaku deadpan yang membaca, mengangguk, lalu lanjut sejalan dengan watak Pak Darto [INTERPRETASI].
- Video ini memakai orang ketiga. Di format kita, "kamu" bisa menempati posisi pengamat skeptis supaya misteri
  tetap bekerja [INTERPRETASI].
- Ini perlu diuji, bukan diasumsikan [HIPOTESIS].

**Garis merah.** Jangan meniru hal-hal berikut:
- petani/tetangga/kebun;
- garam sebagai pupuk;
- warung yang kehabisan;
- nama tokoh;
- kalimat tanya balik;
- urutan adegan pantai → pedalaman → akar.

### Kelemahan video ini (1 jt view ≠ sempurna)

1. **Klaim sains tanpa sumber di layar.** Peneliti di Filipina dan angka "lebih dari sepertiga" tidak disertai
   lembaga, tahun, atau tautan [TERVERIFIKASI: tidak ada teks sumber di frame yang diperiksa]. Peringatan dosis
   hanya ±1,1 dtk [TERVERIFIKASI]. Ada risiko penonton menabur garam dapur ke tanaman lain atau secara berlebihan
   [INTERPRETASI].
2. **Mata rantai sebab-akibat kunci tidak tergambar.** Laut dan percikan garam tidak terlihat di adegan pantai
   (84,3–91,8) [TERVERIFIKASI].
3. **19,5 dtk tanpa tokoh di blok sains** (84,3–103,8) [TERVERIFIKASI]. Ini potensi titik turun retensi terbesar
   [INTERPRETASI].
4. **Lubang logika kecil.** Pelepah rontok sebulan kemudian (52–55) tidak pernah dijelaskan: efek garam, daun tua,
   atau tanda membaik? [TERVERIFIKASI: tidak dijelaskan] Bagaimana Darman tahu caranya juga tidak dijelaskan
   [TERVERIFIKASI].
5. **Animasi tokoh hemat.** Pose kartu kaku, gerak mulut minim, dan lip-sync tidak rapat (78,7; 81,2; 82,2)
   [TERVERIFIKASI]. Ini kemungkinan pilihan efisiensi produksi [INTERPRETASI].
6. **Shot panjang statis** (12–17; 35,5–41,5; 58,9–65,9) [TERVERIFIKASI: durasi dan gerak].
7. **Beberapa dip jatuh di tengah kalimat** (65,87 tepat di kata "kiri"). Jeda hitam memotong frasa
   [TERVERIFIKASI]. Efeknya ke penonton tidak bisa diukur.
8. **Ending sangat cepat.** 1,6 dtk sesudah kata terakhir lalu fade, tanpa reaksi pelaku [TERVERIFIKASI]. Tidak
   ada loop ke pembuka selain rima karung [INTERPRETASI].
9. **Dialog kemungkinan dibacakan narator yang sama** [INTERPRETASI: dari F0]. Karakterisasi suara tipis.
10. **Tampilan aset low-poly generik.** Kalau dipakai berulang tanpa variasi, bisa terbaca seperti konten massal
    [INTERPRETASI]. Ini relevan dengan aturan orisinalitas kita.

**Catatan klaim sains di video (bukan verifikasi).**
- Isi klaim [TERVERIFIKASI: diparafrasekan dari narasi]:
  - kelapa tanaman pantai yang biasa kena garam dari angin laut;
  - unsur yang dibutuhkan adalah klorin;
  - tanah jauh dari laut sering kekurangan;
  - garam yang ditabur melingkar larut ke akar saat hujan;
  - peneliti kelapa di Filipina mencatat buah bisa naik lebih dari sepertiga;
  - jangan berlebihan.
- Sepengetahuan umum saya, pemupukan NaCl untuk kelapa memang dibahas dalam literatur agronomi kelapa. Namun angka,
  sumber, dan dosisnya **belum dicek dalam analisis ini** dan wajib dicek ke sumber primer sebelum dipakai di konten
  apa pun [INTERPRETASI]. Internet tidak diakses.

---

## Analisis 12 titik (template)

### 1. Opening hook (dtk 0–3)
- **dtk 0–1:**
  - Petani dengan karung dan garam di tanah, kamera mulai mundur [TERVERIFIKASI].
  - VO mulai ±0,1 dtk, menyebut waktu (subuh) dan nama pelaku [TERVERIFIKASI].
  - Caption muncul 0,2 dtk [TERVERIFIKASI].
- **dtk 1–3:** Kata kerja + objek aneh (menabur garam dapur) dan lokasi (kebun kelapa). Caption karaoke 2–3 kata.
  Butiran garam jatuh di 2,2. Kamera mulai mundur cepat di 2,4 [TERVERIFIKASI].
- **Premis pertama tertangkap:** ±2,4 dtk (kata "garam" + gambar), lengkap di 3,7 dtk [TERVERIFIKASI: timing].
- **Label:** hook pernyataan konkret + aksi visual; bukan hook generik yang dilarang brief [INTERPRETASI].
- Judulnya berbentuk "Kenapa…?", sejalan dengan pola D-065. Kalimat pertamanya pernyataan, bukan pertanyaan
  [TERVERIFIKASI].

### 2. Premis
- **Satu kalimat:** seorang petani rutin menabur garam dapur berkarung-karung ke kebun kelapanya yang sakit,
  sementara tetangganya yakin ia sedang meracuni kebunnya sendiri [INTERPRETASI: perumusan].
- **Yang aneh:** garam dikenal sebagai perusak tanaman [INTERPRETASI].
- **Yang dipertaruhkan:** kebun (penghasilan) dan reputasi di kampung [INTERPRETASI].

### 3. Struktur
Lihat §C (tabel bertimestamp). Mesinnya misteri tertutup + pembalikan dua tokoh [INTERPRETASI].

### 4. Konflik
- **Siapa melawan apa:** pelaku vs keyakinan umum (internet, warga), dengan tetangga skeptis sebagai lawan pasif
  [INTERPRETASI].
- **Taruhan:** bagi Darman, kebun dan nama baik. Bagi Karto, harga diri sebagai yang "benar" [INTERPRETASI].

### 5. Eskalasi
- Naik dari pengamatan → penyelidikan → bukti internet → konfrontasi → riak sosial → konfirmasi palsu
  [INTERPRETASI].
- Datar di 58,9–65,9 (jembatan waktu) dan 84,3–101,9 (penjelasan) [INTERPRETASI].

### 6. Mekanisme penasaran
Lihat tabel "info yang ditahan" di §D.

### 7. Mekanisme emosi
- **Emosi utama** [INTERPRETASI]:
  - penasaran dan geli (arousal sedang);
  - kepuasan "ternyata begitu";
  - sedikit schadenfreude yang dibalik.
- **Momen terkuat:**
  - reaksi "asin" (26,4–28,0);
  - wajah kaget di depan HP (32,43);
  - kebun belah dua (65,9);
  - punchline (108,9–110,6).

  [TERVERIFIKASI: timestamp] [INTERPRETASI: kekuatannya]

### 8. Twist / payoff
- **Twist 1:** "meracuni" berubah arti jadi "memupuk".
  - Ditanam: kebun sakit (6–12), lingkaran garam (5,6+), kebun tetangga sama sakitnya (16,7).
  - Dituai: 65,9–71,6. [TERVERIFIKASI: timing]
- **Twist 2:** "warung kehabisan garam" berubah arti, dari ulah pelaku menjadi ulah si skeptis.
  - Ditanam: 43,4–47.
  - Dituai: 108,9. [TERVERIFIKASI: timing]
- **Adil?** Ya untuk keduanya: petunjuknya ada di layar sebelum dituai [INTERPRETASI].

### 9. Ending
- **Gambar terakhir:** si skeptis lewat memanggul karung garam, lalu fade [TERVERIFIKASI].
- **Menyambung ke pembuka:** rima karung, tapi bukan loop kalimat [INTERPRETASI].
- **CTA:** tidak ada [TERVERIFIKASI].

### 10. Kenapa penonton terus menonton [INTERPRETASI]
- **0–10 dtk:** tindakan yang terasa salah dan takaran yang dilipatgandakan.
- **Tengah:** tiap ±5–8 dtk ada hadiah kecil (asin, internet, HP, gosip, pelepah), sementara pertanyaan besar
  ditahan.
- **Akhir:** pembalikan visual, lalu jawaban yang diminta tokoh, lalu punchline callback.

### 11. Kenapa layak dibagikan [INTERPRETASI]
- **Berguna:** tips praktis pertanian yang kontra-intuitif.
- **Fakta yang mudah diteruskan:** garam dapur ternyata bisa jadi pupuk kelapa (parafrase saya, bukan kutipan).
- **Lucu dan relatable kampung:** warung, ibu-ibu, gosip, tengkulak, tetangga gengsi.
- **"Ini kamu banget"** untuk tipe tetangga yang diam-diam meniru.
- Lensa Berger & Milkman (2012): konten berguna + arousal sedang [RISET sebagai lensa, bukan bukti untuk video
  ini].

### 12. Yang dipelajari tanpa menyalin
| Tingkat | Isi |
|---|---|
| Permukaan (TIDAK diambil) | petani, tetangga, garam, kelapa, warung, pantai, akar, nama tokoh, kalimat tanya balik |
| Perangkat (device) | aksi aneh di frame 0 · penguat takaran + kamera mundur · POV pengamat skeptis · tangga 3 hari · bukti salah berlapis · komposisi belah dua · tanya balik sebelum penjelasan · callback ke konsekuensi yang ditanam · nama sebagai kata terakhir |
| Prinsip | Tahan alasan, bayar bukti kecil. Biarkan tokoh yang meminta penjelasan. Balikkan ekspektasi yang dibangun video sendiri |
| Versi kita | Mekanisme dipakai pada premis dari user, dengan "kamu" sebagai pengamat atau penerima surat tugas (§G). Bukan premis |
| Garis merah | Lihat §G |

- **Uji kedekatan:** tidak, selama premis, dunia, dan bentuk penjelasan diturunkan ulang dari dunia Panitia dan
  urutan adegannya tidak diikuti [INTERPRETASI].

---

## Bukti & keterbatasan

- **Bukti yang membantah:**
  - Belum ada. n = 1, tanpa pembanding gagal dari kreator yang sama.
  - Video v1 dan v3 di sampel yang sama belum saya bandingkan.
- **Pengganggu yang belum bisa disingkirkan:**
  - audiens kreator tidak diketahui;
  - tanggal unggah tidak diketahui;
  - angka view tidak terverifikasi;
  - topik "tips pertanian" mungkin punya audiens niche besar;
  - kemungkinan dibagikan ulang lintas platform;
  - kualitas suara dan musik tidak bisa dinilai karena tidak terdengar.
- **Ketidakpastian teknis:**
  - Batas kata Whisper ±0,1 dtk.
  - Kelas "merayap/diam" bergantung pada ambang yang saya pilih.
  - Estimasi F0 kasar karena musik latar ikut terukur.
  - OCR dikoreksi manual. Hitungan 129 potongan bisa meleset ±2 di bagian yang OCR-nya kacau (8,7–9,1; 19,0–20,3;
    24,5–25,0; 77,9–78,5; 85,7–89,9), tapi semua bagian itu sudah dicocokkan ke frame.
- **Kutipan** (satu-satunya, < 15 kata): pertanyaan balik Pak Darman, "Pernah lihat kelapa di pinggir pantai yang
  kurus?" (narasi video v2, ±81,1–83,4 dtk).
- **File bukti** di `references/viral-01/v2/extra/`:
  - `hook_0-6s_5fps.jpg`
  - `s_dip_5.95-6.35_allframes.jpg`
  - `s_9.4-12_5fps.jpg`
  - `fullres_14.5s.jpg`
  - `s_23-28_6fps.jpg`
  - `s_28-36.jpg`
  - `s_32.3-32.6_allframes.jpg`
  - `s_41-51_2fps.jpg`
  - `s_52.4-54.8_10fps.jpg`
  - `s_59-66_3fps.jpg`
  - `s_74-84_2fps.jpg`
  - `s_84-92_2fps.jpg`
  - `s_91-95_10fps.jpg`
  - `s_102-111.jpg`
  - `s_108-111_10fps.jpg`
  - `fullres_caption_1.75s.png`
  - `fullres_caption_49.6s.png`
  - `caption_pop_93.66s_6frames.png`

## Keluaran

- **Kandidat pola** untuk `pattern-library.md`: **belum memenuhi syarat** (n = 1, satu kreator). Tiga mekanisme yang
  perlu dicek di v1, v3, dan video lain:
  1. Penjelasan diletakkan sesudah tokoh bertanya, dibuka tanya balik.
  2. Dip-to-black singkat untuk lompatan + hard cut di dalam adegan.
  3. Punchline callback ke konsekuensi yang sudah ditanam, dengan nama sebagai kata terakhir.
- **Hipotesis** untuk `learning/hypotheses.md` (usulan; belum ditulis ke file itu):
  - [HIPOTESIS] Jika info faktual diletakkan **setelah** tokoh/narasi mengajukan pertanyaannya secara eksplisit (bukan
    sebelum), maka dip retensi di segmen info lebih kecil. Diuji dengan pasangan episode yang beda hanya posisi
    pertanyaan; metrik: kurva retensi di segmen info dan APV.
  - [HIPOTESIS] Jika lompatan waktu/tempat ditandai dip-to-black ±0,25 dtk (bukan hard cut), maka penurunan retensi
    di titik lompatan tidak lebih besar daripada di hard cut. Diuji lewat titik dip pada kurva retensi beberapa
    episode.
  - [HIPOTESIS] Jika punchline berupa jawaban 1–2 kata yang menjadi callback hal yang ditanam di 30–50% durasi, maka
    APV dan replay naik dibanding ending fakta baru. Diuji dengan pasangan jenis ending (sejalan variabel "jenis
    ending" di modul 15 §F).
- **Data untuk perbandingan dengan v1/v3** (baris yang sama di tabel §A): 2,12 kata/dtk (2,82 bersih) · 33 shot ·
  rata-rata 3,37 dtk / median 3,03 dtk · 88% kamera bergerak (31% jelas) · 1,83 kata/caption (maks 3) · caption
  ±67% · −15,5 LUFS · 17 kata di 8 dtk pertama.
- **Catatan terhadap aturan kita** (observasi, bukan usulan perubahan) [TERVERIFIKASI angka] [INTERPRETASI
  relevansi]:
  - 17/33 shot video ini > 90 frame;
  - lompatan ditandai dip, bukan hard cut;
  - kamera merayap hampir di semua shot.

  Dua poin pertama berbeda dari D-079; poin ketiga sejalan.
- **Status:** masukan riset, bukan keputusan.
