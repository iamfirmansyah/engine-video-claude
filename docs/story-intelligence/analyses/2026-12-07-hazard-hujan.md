# Analisis: Hazard pas hujan — bapak yang selalu mematikan (referensi viral-01 / v1)

> **Status: masukan riset, bukan keputusan.** Metodologi: `modules/15-viral-research-methodology.md`.
> Belajar pola, bukan menyalin. Satu-satunya teks persis di file ini adalah **judul video** di header (wajib template).
> Narasi tidak dikutip; semua isi cerita diparafrasekan.
>
> Label: [TERVERIFIKASI] dilihat/diukur langsung dari file · [INTERPRETASI] tafsiran · [HIPOTESIS] bisa diuji di
> channel kita. Niat kreator tidak pernah [TERVERIFIKASI].

## Header

| Field | Isi |
|---|---|
| **VIDEO** | "Kenapa Bapaknya Nggak Bolehin Dia Nyalain Hazard Pas Hujan?" (dari nama file) |
| **CREATOR** | tidak diketahui (file dari pengunduh pihak ketiga; tidak ada watermark/nama kanal di frame yang diperiksa) |
| **PLATFORM** | tidak diketahui (format 9:16, cocok untuk Shorts/Reels/TikTok) |
| **SOURCE URL** | tidak tersedia (`references/viral-01/v1/SOURCE.txt` hanya berisi nama file) |
| **Durasi** | 2:00,8 (120,8 dtk) · 720×1280 · 30 fps · AAC stereo 44,1 kHz 128 kbps |
| **Tanggal unggah** | tidak terlihat |
| **Bahasa / format** | Indonesia · animasi 3D low-poly dengan wajah chibi 2D · narasi orang ketiga (bukan "kamu") + dialog pendek · caption karaoke terbakar |
| **Cara ditemukan** | diberikan user sebagai 1 dari 3 referensi "viral-01" |
| **Pertanyaan riset** | (dirumuskan analis, perlu konfirmasi user) Bagaimana Shorts narasi Indonesia ±2 menit dengan animasi 3D sederhana menahan penonton sampai jawaban dari judul "kenapa"? |
| **Peran di sampel** | outlier (dilaporkan). Pembanding gagal: belum ada. |
| **Dianalisis oleh / tanggal** | Claude (subagen analisis) · 2026-12-07 |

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
| Retensi / stayed to watch / waktu tonton | tidak terlihat | |

- **tanggal dicek:** 2026-12-07 (file lokal; tidak ada akses platform)
- **sumber angka:** klaim user di chat, bukan data platform.
- **dicek dari perangkat/region:** tidak berlaku.

---

## Bahan & metode

- Bahan: `references/viral-01/v1/` (video, frame 2 fps, contact sheet 1 fps, scdet, skor gerak, loudness,
  silencedetect, transkrip Whisper). Frame bukti tambahan dibuat di `references/viral-01/v1/extra/`
  (`hook_0-3.jpg`, `cutpairs_01..03.jpg`, `shots_A/B.jpg`, `capband_0..2.jpg`, `s_*.jpg`, `combo_*.jpg`,
  `f025_3_plate.jpg`).
- **Ejaan diambil dari caption di layar**, bukan Whisper. Whisper salah dengar ±12 kata, termasuk dua yang mengubah
  makna: kata yang ditranskrip sebagai "dimin" ternyata *dingin* (tangan Tia), dan frasa "mau dipertamanya"
  ternyata memuat kata *mudik* (ini perjalanan mudik pertama Tia) [TERVERIFIKASI: `capband_0.jpg` 11,0 dtk;
  `capband_1.jpg` 45,0 dtk].
- Timestamp kata dari Whisper punya ketelitian kira-kira ±0,1 dtk [INTERPRETASI]. Semua angka sinkron di bawah mewarisi
  ketidakpastian itu.
- Saya tidak bisa mendengar. Semua klaim audio berasal dari pengukuran sinyal (lihat §5).

---

## 1. Tabel metrik terukur

| Metrik | Nilai | Cara ukur / catatan | Label |
|---|---|---|---|
| Durasi | 120,8 dtk; narasi 0,0–118,58; 2,2 dtk terakhir hold + fade | ffprobe + transkrip | [TERVERIFIKASI] |
| Jumlah kata | 236 | dihitung manual dari 136 potongan caption; Whisper juga 236 token | [TERVERIFIKASI] |
| Kata/dtk | **1,95** (236/120,8); 1,99 selama rentang bicara; 15 kata di 8 dtk pertama | per 10 dtk: 17–22 kata, cukup rata | [TERVERIFIKASI] |
| Jumlah shot | **65** | 72 deteksi scdet → 9 positif palsu dibuang (kilat ×3 di 88,4–88,7; kedip tombol ×3 di 116,4–117,1; swap ekspresi 89,93; lampu hazard menyala 105,23; crash zoom 61,47) + 1 potongan terlewat ditambah (5,0). Semua dicek dengan pasangan frame di `cutpairs_*.jpg`. | [TERVERIFIKASI] |
| Panjang shot rata-rata / median | **1,86 dtk (56 frame)** / 1,50 dtk (45 frame); min 0,47 dtk (26,8–27,27) | 7 shot < 1 dtk; 6 shot > 90 frame. Per kuartal: 0–30 dtk 1,67 · 30–60 1,67 · 60–90 1,76 · 90–120,8 **2,57** (melambat di bagian pelajaran). | [TERVERIFIKASI] |
| Shot terpanjang | **5,2 dtk (108,17–113,37)**: tampak belakang-atas lalu lintas yang semuanya berkedip, push-in pelan, saat narasi menjelaskan aturan. Berikutnya: 4,33 dtk (37,57–41,9, hitungan mobil top-down + zoom) dan 4,17 dtk (12,4–16,57, CU bapak + whip pan ke foto bus). | `shots_B.jpg` | [TERVERIFIKASI] |
| % waktu kamera bergerak | **±56%** (otomatis 55,7% + 0,3 dtk crash zoom yang lolos deteksi) | Metode: frame 10 fps, grayscale 90×160, di-blur. Tiap jendela 0,5 dtk di dalam satu shot dibandingkan dengan transformasi global terbaik (skala 0,89–1,13 × geser ±10 px; error = rata-rata 70% piksel paling cocok). Jendela dihitung **bergerak** bila transformasi terbaik ≠ identitas (skala ≥ 1,5% atau geser ≥ 1 px ≈ 1,1% lebar) **dan** error turun ≥ 10%. Dicek manual pada shot yang jelas bergerak (swoop 7,2; whip pan 15,1; tilt 22,2 dan 62,8) dan yang jelas diam (POV 29,2–31,4; spion 84,97–87,27). Batas: di CU wajah penuh, gerak kepala tak terpisah dari gerak kamera. Rayapan < 3%/dtk terhitung diam. Kilat dan hujan menambah noise. | [TERVERIFIKASI angka; batas metode = INTERPRETASI] |
| Jenis transisi | hard cut **63** · match cut **1** (27,27, cuaca berubah di komposisi sama) · whip pan dalam shot **1** (15,1–16,2) · tilt reveal **2** (22,2–23,4; 62,8–63,7) · fly-in/swoop **1** (7,2–10,4) · crash zoom **1** (61,47–61,8) · fade-out **1** (119,85–120,63) · dissolve **0** · flash kilat diegetik 2 (72,2; 88,4–88,7, bukan transisi) | frame berurutan di `s_*.jpg`, `combo_misc.jpg` | [TERVERIFIKASI] |
| Kata per potongan caption | **rata-rata 1,74 · median 2 · maks 3** (136 potongan: 55 × 1 kata, 62 × 2 kata, 19 × 3 kata) | potongan dihitung manual dari crop pita caption 4 fps (`capband_0..2.jpg`) | [TERVERIFIKASI] |
| Posisi caption | pusat teks **±65% tinggi dari atas** di ±94% sampel (531 dari 563 sampel 5 fps). Dipindah ke **±25%** di 16,6–17,5 (jam 15.00), 62,5–63,7 (jam 17.45) dan 98,2–99,9 (celah bumper). Dipindah ke **±80%** di 72,0–73,7 (tulisan bak truk). | deteksi piksel teks beroutline | [TERVERIFIKASI] |
| Huruf | **huruf besar-kecil mengikuti kalimat** (bukan all caps; akronim tetap kapital). Sans-serif tebal membulat, mirip Poppins/Montserrat ExtraBold (jenis pasti tidak bisa dipastikan). Outline hitam tebal + bayangan gelap lembut. Tinggi blok teks ±59 px (4,6% tinggi layar, termasuk descender); potongan 3 kata ±73% lebar. | crop full-res 9,8 dtk (`combo_detail.jpg`) | [TERVERIFIKASI; nama font = INTERPRETASI] |
| Warna sorotan & frekuensi | kuning-emas ±RGB(254,209,53) / #FED135, teks lain putih. **Sorotan = kata yang sedang diucapkan (karaoke)**, bukan kata kunci semantik. Tepat satu kata kuning per potongan, berpindah mengikuti ucapan; 100% potongan; potongan 1 kata tampil kuning penuh. | sampel piksel + `capband_*.jpg` | [TERVERIFIKASI] |
| Loudness terintegrasi | **−16,1 LUFS** · LRA 3,8 LU · true peak −2,3 dBTP · momentary maks −9,9 LUFS (52,2 dtk) | ffmpeg ebur128 | [TERVERIFIKASI] |
| Jeda bicara > 0,5 dtk | **25 jeda, total 16,4 dtk**. Tiga terpanjang: **1,30 dtk (103,30–104,60)** setelah beat "tidak ada yang bicara", sebelum pelajaran · **1,24 dtk (67,24–68,48)** sebelum kejutan · **1,10 dtk (99,40–100,50)** setelah near-miss. Sisanya 0,52–0,72 dtk, semua di batas kalimat: 4,42 · 6,80 · 7,96 · 11,94 · 16,18 · 18,72 · 21,30 · 25,32 · 33,82 · 37,20 · 41,52 · 44,44 · 45,94 · 46,78 · 54,56 · 57,42 · 76,34 · 79,22 · 84,58 · 97,74 · 101,74 · 107,88. Tidak ada jeda < −40 dB ≥ 0,25 dtk (silencedetect kosong). | timestamp Whisper | [TERVERIFIKASI ±0,1 dtk] |
| Jumlah karakter | **4**: Tia (pengemudi), Pak Sobri (bapak), dua penumpang belakang yang tidur (ibu & adik). Pengemudi kendaraan lain tidak tampil. | | [TERVERIFIKASI] |
| Jumlah lokasi | **1** lokasi (ruas tol), dua ruang (kabin & jalan), 5 keadaan cahaya/cuaca: hujan deras (hook) · siang kering · gerimis · hujan deras · magrib/malam | | [TERVERIFIKASI] |
| Sinkron potongan–VO | median potongan jatuh **80 ms (±2,4 frame) sebelum** awal kata terdekat; 51 dari 64 potongan jatuh 0–400 ms sebelum awal kata | gambar "pre-lap" tipis | [TERVERIFIKASI ±0,1 dtk] |
| Komposisi jenis shot | eksterior 17 · insert dashboard/pedal 15 · CU karakter 10 · two-shot 8 (7 di antaranya sudut depan yang sama) · POV/kaca belakang 6 · top-down 6 · spion 2 · swoop 1 | `shots_A/B.jpg` | [TERVERIFIKASI] |

---

## 2. Pecahan scene

Scene = perubahan visual, narasi, atau informasi. Total 16 scene.

### S1 · 0,0–7,2 · Hook: kilas maju ke jam 16.35
- **A. Visual & editing** [TERVERIFIKASI kecuali ditandai]
  - **0,0–1,6:** kamera rendah di aspal basah. Mobil putih ber-roof box biru mendekat sampai hampir memenuhi frame
    (1,5). Bus keluar dari kiri frame (0,0–0,9). Ada partikel hujan tebal, semprotan ban, dan bloom lampu depan.
    Kamera bergerak (`hook_0-3.jpg`).
  - **1,6–3,9:** top-down, mobil beriringan.
  - **3,9–5,0 dan 5,0–6,0:** insert dashboard, yaitu tombol hazard segitiga dan jam digital 16.35. Tangan berbentuk
    bola menekan tombol sampai menyala merah (±4,1–4,9). Hard cut ke sudut lain di 5,0, lalu tangan kedua
    mematikannya (5,1–5,5) (`combo_c.jpg` baris 3).
  - **6,0–7,2:** two-shot frontal dari luar kaca depan, kamera diam. Kap ada di bawah, roof box di atas. Tia di kiri
    layar, sesuai posisi setir kanan di Indonesia.
  - Caption muncul ≤ 0,1 dtk. Frame 0 tanpa caption.
  - Sinkron: potongan 1,6 mendahului kata pertama kalimat kedua 4 frame. Insert 3,9 terlambat 7 frame dari nama
    Tia. Potongan 5,0 mendahului penyebutan bapak 3 frame.
  - **Footage dashboard di hook sama dengan 35,2–36,9.** Selisih piksel rata-rata 2,2, sedangkan frame yang tidak
    berkaitan berselisih ±37. Kilas maju memakai ulang shot tengah.
  - Detail: tinggi. Warna abu-biru hujan.
- **B. Fungsi:** hook berupa konflik yang sedang terjadi. Ada aturan sosial (semua menyalakan hazard) dan satu
  pengecualian dari tokoh berotoritas (bapak mematikannya) tanpa penjelasan. Premis terbaca di ±6,8 dtk. Judul sudah
  mengajukan pertanyaan yang sama [INTERPRETASI].
- **C. Retensi** [INTERPRETASI]
  - Di kepala penonton: kenapa dimatikan, dan siapa yang benar?
  - Yang ditahan: alasannya, dan siapa mereka.
  - Risiko skip rendah: 6 shot dalam 7,2 dtk, 15 kata dalam 8 dtk.

### S2 · 7,2–12,4 · Mundur waktu, perkenalan Tia
- **A.** [TERVERIFIKASI]
  - **7,2–10,4: satu gerak kamera kontinu tanpa potongan.** Dimulai dari udara di siang cerah dan kering (rumput hijau,
    langit biru), turun ke mobil, masuk lewat jendela, lalu mendarat di CU Tia (10,2–10,45) (`combo_c.jpg` baris 1).
  - Pergeseran warna dari abu hujan ke siang terang menjadi penanda kilas balik tanpa kartu teks.
  - **10,77–12,4:** eksterior samping, kamera bergerak.
  - VO: frasa transisi dua kata. SIM Tia baru 3 bulan, dan ini mudik pertamanya.
  - Potongan 10,77 mendahului kata 2 frame.
- **B.** Situasi awal dan taruhan: pengemudi baru di perjalanan keluarga.
- **C.** Pertanyaan baru: apa yang akan terjadi di perjalanan ini? Ini mulai eksposisi, tapi gerak kamera kontinu dan
  lompatan warna menahan mata [INTERPRETASI].

### S3 · 12,4–17,57 · Bapak & kredensialnya
- **A.** [TERVERIFIKASI]
  - **12,4–15,1:** CU Pak Sobri. Kepala bergoyang halus, kamera merayap.
  - **15,1–16,2:** whip pan ke kanan dengan motion blur, melewati pintu ke dashboard, lalu mendarat di foto bus
    tertempel (16,2–16,5). Ini reveal dalam satu shot (`s_14-17.jpg`). Gambar mendarat ±6 frame setelah kata "bus"
    mulai.
  - **16,57–17,57:** insert jam 15.00. Caption dipindah ke ±25% agar angka jam tidak tertutup. Potongan mendahului
    kata 9 frame.
- **B.** Info karakter: otoritas dan pengalaman (mantan sopir bus). Foto bus adalah tanaman yang muncul lagi di 82,6
  [TERVERIFIKASI kemunculan; fungsi = INTERPRETASI].
- **C.** Pertanyaan: apakah larangannya berasal dari pengalaman? Masih ditahan.

### S4 · 17,57–21,77 · Setting jam 15, keluarga
- **A.** 17,57–19,27: tol kering dengan lampu jalan, palem, dan bus di depan; kamera diam. 19,27–21,77: dua penumpang
  belakang tidur (CU), kamera merayap pelan. Potongan 19,27 tepat di kata (0 frame) [TERVERIFIKASI].
- **B.** Setting. Penumpang yang tidur menambah taruhan karena mereka rentan dan tidak tahu apa-apa [INTERPRETASI].
- **C.** Zona eksposisi tanpa ketegangan (±12 dtk sejak hook). Penahannya hanya jam yang terus maju, yang menyiratkan
  sesuatu akan terjadi [INTERPRETASI].

### S5 · 21,77–29,2 · Cuaca memburuk (jam 16)
- **A.** [TERVERIFIKASI]
  - **21,77–23,5:** dari jam 16.00, kamera tilt kontinu ke kaca depan yang bertetes gerimis, lalu rambu hijau
    (22,2–23,4, `s_22-23.jpg`).
  - **23,5–24,6:** insert kenop lampu.
  - **24,6–25,77:** eksterior depan, lampu menyala.
  - **25,77–26,8:** two-shot, kamera diam.
  - **26,8–27,27:** eksterior gerimis. **Match cut di 27,27** ke komposisi yang sama dengan hujan deras dan latar
    berbeda, tepat pada kata "hujan" (−0,8 frame) (`combo_misc.jpg` baris 1).
  - **27,27–29,2:** kamera bergerak.
- **B.** Eskalasi lingkungan. Kebiasaan bapak yang benar (lampu utama, jaga jarak) ditanam sebagai kredibilitas
  [INTERPRETASI].
- **C.** Pertanyaan: kapan hazard muncul lagi? Tempo shot 0,47–1,93 dtk.

### S6 · 29,2–37,57 · Hazard menular; kembali ke momen hook
- **A.** [TERVERIFIKASI]
  - **29,2–31,4:** POV kaca depan, statis, mobil di depan berkedip.
  - **31,4–32,9:** bus di samping, dengan semprotan ban.
  - **32,9–34,4:** top-down.
  - **34,4–35,17:** CU Tia cemas.
  - **35,17–36,93:** insert tombol, footage yang sama dengan hook. Jam kembali ke 16.35.
  - **36,93–37,57:** CU bapak dengan ekspresi datar.
- **B.** Konflik: tekanan sosial melawan bapak. Penonton kini punya konteks untuk hook. Penonton yang memperhatikan jam
  sadar cerita sudah menyusul pembukaan [INTERPRETASI].
- **C.** Sudah ±30 dtk tanpa jawaban. Risiko muncul pertanyaan "kapan dijawab?", diimbangi tempo shot 0,6–2,2 dtk
  [INTERPRETASI].

### S7 · 37,57–41,9 · Hitungan & lingkaran
- **A.** Top-down. Angka kuning muncul satu per satu di atas mobil (37,9–39,9). Lalu zoom-in cepat ke mobil mereka
  (40,4–41,9) dengan **lingkaran putus-putus** yang muncul ≤ 0,3 dtk sebelum narasi menyebut bahwa hanya mereka yang
  tidak menyalakan (`combo_c.jpg` baris 2). Ini satu-satunya motion graphic informatif di video [TERVERIFIKASI].
- **B.** Eskalasi sosial dari "semua" menjadi "15 lawan 1". Pengecualian dibuat terlihat [INTERPRETASI].
- **C.** Pertanyaan: apakah justru mereka yang dalam bahaya? [INTERPRETASI]

### S8 · 41,9–52,97 · Takut dari belakang; pertanyaan diucapkan
- **A.** [TERVERIFIKASI]
  - **41,9–44,77:** spion di latar hitam. Lampu truk di cermin membesar. Kamera diam, isi cerminnya yang mendekat.
  - **44,77–46,5:** CU Tia dengan **push-in kuat** (±10% skala per 0,5 dtk), mata membesar. VO menyebut tangannya
    dingin.
  - **46,5–49,27:** two-shot samping di kabin. Tia bertanya kepada bapak soal risiko ditabrak dari belakang.
  - **49,27–50,47:** two-shot depan.
  - **50,47–51,67:** POV ke mobil di depan.
  - **51,67–52,97:** eksterior samping dengan garis kuning tipis horizontal antar-mobil (`combo_d.jpg`). Garis ini
    mungkin penanda jarak, tapi tidak bisa dipastikan.
- **B.** Konflik memuncak. Ketakutan Tia adalah argumen terkuat untuk hazard. Bapak tidak menjelaskan; ia hanya
  menunjuk ke depan dan menyuruh menjauh. Curiosity gap diperpanjang secara eksplisit karena tokoh sendiri yang
  bertanya [INTERPRETASI].
- **C.** Pertanyaan penonton sama dengan pertanyaan Tia, dan banyak penonton kemungkinan memihak Tia. Risiko skip
  rendah [INTERPRETASI].

### S9 · 52,97–61,1 · Bapak memejam; Tia mencoba lagi
- **A.** [TERVERIFIKASI]
  - **52,97–55,2:** CU bapak dengan push-in. Ekspresi berganti ke mata terpejam (±54,0).
  - **55,2–57,8:** insert tombol, Tia menekan pelan.
  - **57,8–59,0:** two-shot.
  - **59,0–59,9:** tombol menyala merah.
  - **59,9–61,1:** tombol dimatikan dari sudut lain. VO: bapak melakukannya tanpa membuka mata. Jam masih 16.35.
- **B.** Eskalasi karakter: bapak tahu tanpa melihat. Ini menanam bahwa hazard bisa "terdengar" [INTERPRETASI]. Apakah
  bunyi tik terdengar di bagian ini tidak bisa dipastikan (§5).
- **C.** Ini siklus tekan–matikan ketiga. Variasinya (pelan, mata terpejam) menambah informasi, tapi bagian ini paling
  rawan terasa berulang [INTERPRETASI].

### S10 · 61,1–69,07 · Magrib: semua kedipan sama
- **A.** [TERVERIFIKASI]
  - **61,1–62,5:** eksterior depan bernuansa malam biru, dengan crash zoom 61,47–61,8.
  - **62,5–63,77:** jam 17.45, lalu tilt ke kaca yang diguyur hujan deras. Caption pindah ke atas (`s_62-64.jpg`).
  - **63,77–69,07:** dua POV dengan wiper dan lampu kuning berkedip di depan.
  - **Jeda bicara 1,24 dtk tanpa caption** (67,24–68,48 dan 67,7–69,0) diisi ambience hujan.
- **B.** Setup reveal: semua kedipan terlihat identik, jadi informasi hilang. Jedanya bekerja sebagai tarikan napas
  sebelum kejutan [INTERPRETASI].
- **C.** Pertanyaan: apa yang ada di depan? Ketegangan tinggi. Layar tanpa teks 1,3 dtk sedikit berisiko bagi penonton
  yang membaca, tapi gambar POV yang bergerak mengisinya [INTERPRETASI].

### S11 · 69,07–80,9 · Reveal: truk mogok, pengereman
- **A.** [TERVERIFIKASI]
  - **69,07–70,83:** POV di belakang sedan. Lampu rem sedan menyala ±69,4, sekitar 0,4 dtk sebelum kata "sedan".
  - **70,83–71,9:** top-down, sedan membanting ke kanan.
  - **71,9–73,8:** bak belakang truk bertuliskan peringatan hati-hati, dengan slebor bertuliskan kata tentang kesabaran
    dan keikhlasan. Ada kilat di 72,2 dan push-in. Caption turun ke ±80%.
  - **73,8–76,67:** kamera tracking di sisi truk yang lampu kuningnya berkedip.
  - **76,67–78,1:** insert pedal rem.
  - **78,1–79,57:** eksterior mobil berhenti.
  - **79,57–80,9:** top-down, mobil berhenti di belakang truk dengan pendar merah lampu rem, dan jaraknya terlihat
    (`combo_d.jpg`).
- **B.** Reveal pertama: alasan bapak **didemonstrasikan**. Kendaraan yang berhenti darurat berkedip persis sama
  dengan kendaraan yang berjalan. Ini *show* sebelum *tell* [INTERPRETASI].
- **C.** Payoff sebagian. Pertanyaan bergeser ke apakah mereka aman. Itu terjawab (jarak cukup), lalu langsung dibuka
  ancaman berikutnya [INTERPRETASI].

### S12 · 80,9–89,87 · Pembalikan: bapak sendiri yang menyalakan
- **A.** [TERVERIFIKASI]
  - **80,9–82,1:** CU bapak bicara.
  - **82,1–83,77:** insert tombol. **Foto bus terlihat lagi di dashboard** (`combo_detail.jpg`). Tangan bapak
    menekan, tombol menyala ±83,5, sekitar 0,6 dtk sebelum kata kerjanya.
  - **83,77–84,97:** eksterior, hazard mereka menyala di belakang truk.
  - **84,97–87,27:** spion, lampu kuning mendekat.
  - **87,27–89,87:** tampak belakang lewat kaca, lampu mendekat, ada kilat 88,4–88,7.
- **B.** Pembalikan: alat yang sama dipakai dengan benar, yaitu saat berhenti. Eskalasi kedua: ancaman dari belakang
  (gema S8) sekarang nyata [INTERPRETASI].
- **C.** Pertanyaan: apakah mobil di belakang akan berhenti? Titik tegang tertinggi [INTERPRETASI].

### S13 · 89,87–100,67 · Klimaks: rem dipompa
- **A.** [TERVERIFIKASI]
  - **89,87–91,03:** CU bapak dengan 4 ekspresi dalam ±1 dtk dan camera shake (`combo_90_end.jpg`).
  - **91,03–91,97:** CU Tia panik, dengan shake.
  - **91,97–94,37:** pedal dipompa. Skor gerak memuncak tiap ±0,3 dtk.
  - **94,37–95,8:** lampu rem berkedip, dilihat dari belakang.
  - **95,8–98,1:** sudut rendah, mobil merah berhenti di belakang. Ada pantulan merah di aspal basah.
  - **98,1–100,67:** celah bumper dari sudut rendah dengan bokeh oranye-merah. Caption naik ke atas.
  - Teriakan dialog terdeteksi bernada jauh lebih tinggi (±315 Hz) dibanding narasi (§5).
- **B.** Klimaks. Solusinya aktif: lampu rem dipakai sebagai sinyal. Hasilnya near-miss (selisih sejengkal)
  [INTERPRETASI].
- **C.** Pertanyaan "tabrakan?" terjawab di 97,7–99,4. Risiko skip sangat rendah [INTERPRETASI].

### S14 · 100,67–104,57 · Hening
- **A.** CU adik terbangun (ekspresi berganti ±100,9), lalu two-shot yang diam. Ada jeda bicara 1,10 + 1,30 dtk.
  Loudness momentary median turun ke −21,2 LUFS (rata-rata bagian lain −14 sampai −18). Tik 0,35 dtk terdeteksi
  (103,55; 103,90; 104,25) [TERVERIFIKASI].
- **B.** Resolusi emosi; ruang untuk lega dan syok [INTERPRETASI].
- **C.** Diam bisa terasa seperti akhir dan memicu swipe. Tapi jawaban eksplisit belum diucapkan, jadi penonton yang
  menunggu "kenapa" masih punya alasan bertahan [INTERPRETASI].

### S15 · 104,57–118,58 · Pelajaran & paradoks
- **A.** [TERVERIFIKASI]
  - **104,57–108,17:** top-down rekap posisi truk, mobil mereka, dan mobil belakang. Kamera tracking.
  - **108,17–113,37:** tampak belakang lalu lintas yang semuanya berkedip. Push-in pelan; ini shot terpanjang.
  - **113,37–115,97:** makro tulisan peringatan di bak truk.
  - **115,97–117,27:** makro tombol hazard yang berkedip (nyala/padam ±0,33–0,4 dtk).
  - **117,27–:** kembali ke two-shot.
  - Rata-rata shot 2,57 dtk (paling lambat).
- **B.** *Tell*: alasan dinyatakan, lalu dinaikkan menjadi **paradoks**. Kata terakhir yang diucapkan adalah kata kunci
  paradoks itu (soal terlihat) [TERVERIFIKASI posisi kata; fungsi = INTERPRETASI].
- **C.** Bagian didaktik 14 dtk berisiko bagi penonton yang sudah paham sejak 76 dtk. Paradoks di ujung memberi "aha"
  yang bisa dikutip [INTERPRETASI].

### S16 · 118,58–120,8 · Hold & fade
- **A.** Two-shot diam.
  - Kecerahan seluruh frame berdenyut ±2,5% dengan setengah periode ±0,33–0,35 dtk (cahaya hazard di kabin).
  - Klik audio di 118,81 · 119,16 · 119,51 · 119,87 · 120,22 · 120,57 cocok ±1–2 frame dengan pergantian
    terang–gelap.
  - Fade ke hitam 119,85–120,63. Tidak ada teks, tidak ada CTA.
  - [TERVERIFIKASI]
- **B.** Ending sunyi; tidak ada loop.
- **C.** Tidak ada pemicu tonton ulang yang eksplisit [INTERPRETASI].

---

## 3. Struktur cerita bertimestamp

| Elemen | Detik | Isi (parafrase) | Label |
|---|---|---|---|
| Hook | 0,0–7,2 | semua menyalakan hazard; Tia ikut; bapak langsung mematikan | [TERVERIFIKASI] |
| Situasi awal | 7,2–21,8 | kilas balik jam 15: pengemudi baru, mudik pertama, bapak mantan sopir bus, keluarga tidur | [TERVERIFIKASI] |
| Info | 12,4–17,6 (kredensial) · 21,8–29,2 (kebiasaan bapak yang benar) · 37,6–41,9 (15 lawan 1) | | [TERVERIFIKASI] |
| Konflik | 3,9–6,8 (pertama) · 34,4–37,6 (diulang dengan konteks) · 41,9–52,97 (Tia takut & bertanya) · 52,97–61,1 (siklus ketiga) | aturan sosial + rasa takut lawan larangan bapak | [TERVERIFIKASI beat; tafsir = INTERPRETASI] |
| Curiosity gap | dibuka 5,1–6,8 (+ judul) → dipertegas 46,5–48,9 → dibayar sebagian 73,98–76,34 → eksplisit 104,6–112,6 → digeneralisasi 113,1–118,6 | "kenapa dimatikan?" ditahan ±68 dtk sampai demonstrasi, ±98 dtk sampai kalimat | [TERVERIFIKASI] |
| Eskalasi | cuaca: kering 15.00 → gerimis 16.00 → deras 27,3 → magrib 17.45 (61–63) · sosial: 1 → semua → 15 · ancaman: truk di spion (42–45) → truk mogok di depan (72) → mobil di belakang (85–99) | | [TERVERIFIKASI] |
| Twist / reveal | 73,98–76,34 (kedipan truk mogok sama persis) · pembalikan 81,0–84,6 (bapak menyalakan sendiri) · paradoks penutup 113,1–118,6 | lebih tepat disebut *reveal + reversal*, bukan twist yang membalik makna | [INTERPRETASI] |
| Klimaks | 89,98–99,4 | perintah injak rem, pompa rem, berhenti sejengkal | [TERVERIFIKASI] |
| Ending | 100,5–120,8 | adik bangun, hening, pelajaran, fade | [TERVERIFIKASI] |
| CTA | tidak ada | tidak ada teks atau ucapan ajakan | [TERVERIFIKASI] |

Mesin cerita (modul 04): **pertanyaan "kenapa" + demonstrasi**. Bentuknya mirip *flash-forward → rewind →
catch-up*, dengan siklus berulang (tekan/matikan ×3) yang berakhir pada pembalikan [INTERPRETASI].

---

## 4. Retensi

**Bagian paling kuat** [INTERPRETASI, dengan bukti]
1. **0–7,2:** konflik terjadi dalam 6,8 dtk; 6 shot; caption dari ≤ 0,1 dtk; 15 kata di 8 dtk pertama.
2. **41,9–52,97:** ancaman dari spion, push-in ke wajah takut, dan pertanyaan penonton diucapkan tokoh. Jawaban tetap
   ditolak.
3. **63,8–100,7:** rangkaian kejutan–pengereman–pembalikan–near-miss tanpa jeda, dengan tempo shot 0,8–2,9 dtk.
4. **Kembalinya footage hook di 35,2** memberi kepuasan "sudah nyambung" kepada penonton yang memperhatikan.

**Bagian berisiko skip** [INTERPRETASI]
1. **7,2–25,8 (±18 dtk eksposisi):** konflik rendah setelah hook yang kuat. Yang menahan hanya gerak kamera, jam yang
   maju, dan ingatan akan pertanyaan di hook.
2. **52,97–61,1:** siklus tekan–matikan ketiga.
3. **104,6–118,6 (pelajaran):** alasan sudah terlihat di 74–80 dtk, jadi penjelasan eksplisit terasa ulang bagi
   sebagian penonton. Shot juga melambat (2,57 dtk/shot).
4. **100,7–104,6:** keheningan setelah klimaks terasa seperti ending dan bisa memicu swipe.

**Info yang sengaja ditahan dan kapan dibayar** [TERVERIFIKASI timestamp; "sengaja" = INTERPRETASI]

| Ditahan | Dibuka | Dibayar |
|---|---|---|
| alasan bapak mematikan hazard | 5,1–6,8 | demonstrasi 73,98–80,6; kalimat 104,6–112,6 |
| apakah bapak benar (pengalaman) | 15,1–16,5 (foto bus) | tindakan benar di 79,8–84,6; foto bus muncul lagi 82,6 |
| apakah ditabrak dari belakang (takut Tia) | 41,9–48,9 | dibalik: mobil berhenti → ancaman dari belakang nyata 85–99, selesai sejengkal |
| kenapa bapak bisa tahu tanpa melihat | 57,98–60,8 | tidak dijawab dengan kata. Tik hazard yang terdengar di 102–105 dan 117–120,8 bisa jadi jawaban tersirat, tapi tidak bisa dipastikan. |

**Payoff akhir:** memuaskan [INTERPRETASI].
- Jawaban didemonstrasikan dulu, lalu disimpulkan menjadi paradoks yang berbalik arah dari intuisi pembuka (lampu
  untuk terlihat justru membuat tak terlihat).
- Pembalikan tindakan bapak (81–84,6) memberi rasa adil: larangannya bukan sikap keras kepala, melainkan aturan
  pakai.
- Kelemahannya: penjelasan diulang dua kali (show lalu tell).

---

## 5. Audio (saya tidak bisa mendengar; semua dari pengukuran)

**Metode.**
- Audio didekode ke PCM 44,1 kHz (mono = rata-rata L/R; juga mid/side).
- Celah antar-kata diambil dari timestamp Whisper (65 celah ≥ 0,2 dtk, dipangkas 50 ms tiap sisi). Di tiap celah
  diukur level, spectral flatness, centroid, dan porsi energi < 200 Hz dan > 4 kHz.
- Puncak nada diukur dengan FFT resolusi tinggi di celah panjang.
- Onset dicari dengan spectral flux, lalu dipisahkan yang jatuh di luar kata.
- Periodisitas klik diukur dengan autokorelasi selubung pita 6–16 kHz per jendela 3 dtk.
- Pita 4–16 kHz dibandingkan sebelum/sesudah potongan.
- Nada suara diperkirakan dengan autokorelasi kasar.
- Semua dengan python + numpy (skrip di scratchpad, tidak disimpan di proyek).

| Temuan | Angka | Label |
|---|---|---|
| Selalu ada bed suara | silencedetect (−40 dB, 0,25 dtk) **kosong**; celah antar-kata −22 sampai −34 dB | [TERVERIFIKASI] |
| Hampir mono | side (L−R) −39,7 dB vs mid −18,8 dB | [TERVERIFIKASI] |
| Dua profil ambience | (a) **datar/broadband**: flatness 0,25–0,44, centroid 1,6–2,5 kHz, energi > 4 kHz hanya ±6 dB di bawah total. Muncul di shot eksterior/top-down hujan (mis. 32,6; 38,9–42,1; 67,2; 79,2; 95,5–113,1). (b) **gelap/tonal**: flatness ≤ 0,1, energi < 200 Hz dominan, > 4 kHz −20 sampai −50 dB. Muncul di shot kabin/dashboard/CU dan di bagian kering 8–22 dtk. | [TERVERIFIKASI] |
| Tafsir dua profil | (a) desis hujan, (b) kabin teredam dan/atau musik | [INTERPRETASI] |
| **Ambience dipotong per sudut pandang** | pita 4–16 kHz melompat tepat di potongan kabin↔jalan: 61,1 **+12,5 dB** · 51,67 **+12,7** · 37,57 **+10,6** · 41,9 **−12,4** · 84,97 **−19,3** · 25,77 **−21,9** | [TERVERIFIKASI angka; "per sudut pandang" = INTERPRETASI] |
| Lantai bising naik saat hujan deras | celah di 7–25 dtk (kering) ±−33 dB; sejak ±28 dtk ±−23 sampai −28 dB | [TERVERIFIKASI] |
| **Indikasi musik bernada** | puncak tepat-nada di celah sunyi: 7,98–8,52 dtk F3 (+0 sen), A3 (+3), C4 (+1), C5 (+4), yaitu akord F mayor; 118,7–120,0 dtk D3 (−18), F3 (−3), A3 (−2), F4 (−5), yaitu D minor; 13,2–13,45 A3 (+3); 14,85–15,25 F5 (−1) | [TERVERIFIKASI angka] |
| Tafsir musik | ada pad/musik lembut bernada F mayor / D minor (kunci relatif) di level rendah. Ketukan drum yang jelas tidak terdeteksi. Instrumen, genre, dan apakah musik berjalan sepanjang video tidak bisa dipastikan. | [INTERPRETASI] |
| **Klik periodik 0,35 dtk** | di pita 6–16 kHz; jelas hanya di bagian sunyi 102–105 dtk dan 117–120,8 dtk (autokorelasi 0,27–0,28 vs ≤ 0,14 di jendela lain). Waktu klik 118,81 / 119,16 / 119,51 / 119,87 cocok ±1–2 frame dengan denyut cahaya kabin. | [TERVERIFIKASI] |
| Tafsir klik | SFX tik relay hazard yang disinkronkan dengan kedip lampu, jadi satu motif suara yang jadi bunyi penutup. Alternatif: hi-hat musik ±86/171 BPM, tapi itu kurang cocok karena sinkron dengan cahaya. Apakah tik juga ada di 35 dtk atau 55–61 dtk (saat bapak tahu tanpa melihat) tidak bisa dipastikan karena tertutup suara. | [INTERPRETASI] |
| Onset non-kata lain | transien frekuensi tinggi di 4,73 dan 35,85 (bertepatan dengan tombol ditekan) → kandidat SFX klik tombol. 22,71 (saat tilt ke kaca gerimis), 89,75–89,88 (potongan ke CU teriak), 90,59, 91,65, 94,10 → bisa SFX aksen, ambience, atau benturan; tidak bisa dibedakan. | [TERVERIFIKASI waktu; jenis = INTERPRETASI] |
| Guntur? | celah 72,58–72,90 sangat rendah-frekuensi (puncak 43 Hz, flatness 0,004), ±0,4 dtk setelah kilat 72,2 → kemungkinan gemuruh guntur atau hit bass. Kilat kedua (88,4–88,7) tertutup kata. | [INTERPRETASI] |
| Tidak ada jumpscare | momentary maks −9,9 LUFS (52,2), −10,3 (26,2), −10,8 (96,3); LRA 3,8 LU (sangat rata) | [TERVERIFIKASI] |
| Rasio suara–ambience | rata-rata di dalam kata −17,7 dB vs celah −24,7 dB; di bagian hujan, celah hanya ±6–10 dB di bawah suara | [TERVERIFIKASI] |
| Tafsir rasio | ambience hujan imersif, tapi bisa bersaing dengan VO di speaker HP | [INTERPRETASI] |
| Suara | nada median narasi ±140–184 Hz; dialog bapak ±178–193 Hz; dialog Tia ±190 Hz; teriakan ±315 Hz | [TERVERIFIKASI, estimasi kasar] |
| Tafsir suara | kemungkinan **satu pengisi suara** untuk narasi dan semua dialog, dengan variasi intonasi. Jenis suara (pria bernada tinggi/wanita bernada rendah) dan apakah manusia atau AI tidak bisa dipastikan. | [INTERPRETASI] |

**Yang tidak bisa dipastikan:**
- apakah ada musik di seluruh durasi atau hanya di beberapa bagian;
- jenis instrumen;
- isi SFX selain klik;
- kualitas, emosi, dan jenis suara narator;
- apakah ada efek ruang (reverb) pada dialog;
- keberadaan suara mesin.

---

## 6. Visual yang terlihat sederhana tapi sebenarnya detail

Semua [TERVERIFIKASI] kecuali kolom "kenapa penting" = [INTERPRETASI].

1. **Roof box biru sebagai penanda identitas mobil** di shot lebar dan top-down (0,0; 7,95; 24,6; 41,0; 80,2;
   104,6). Penonton selalu tahu mobil mana yang "kita" tanpa label.
2. **Jam digital dashboard sebagai kartu bab diegetik**: 16.35 (4,0) → 15.00 (16,6) → 16.00 (21,8) → 16.35 (35,2 dan
   55–60) → 17.45 (62,5) → 17,5x (82,2, terpotong). Waktu cerita terbaca tanpa teks tambahan.
3. **Tombol hazard sebagai prop protagonis**: 13 insert dashboard. Status tombol (padam/menyala merah) menjadi meteran
   konflik.
4. **Color script mengikuti eskalasi**: abu-biru (hook) → siang terang hijau-biru (7–21) → abu mendung (22–29) →
   abu-biru deras (29–61) → biru tua malam dengan titik lampu amber/merah (61–120).
5. **Caption dipindah 4 kali** supaya angka jam, tulisan bak truk, dan celah bumper tetap terlihat.
6. **Hujan berlapis**:
   - partikel hujan;
   - tetes di kaca yang berbeda antara gerimis (22,6–23,4) dan deras (63+);
   - semprotan ban (0,0–1,6; 31,4);
   - kabut;
   - pantulan merah di aspal basah (95,8–100);
   - bokeh lampu (98–100);
   - kilat (72,2; 88,4–88,7);
   - wiper di POV (63,8+).
7. **Gerak kamera kontinu sebagai pengganti potongan**: swoop dari udara ke wajah (7,2–10,4), whip pan ke foto
   (15,1–16,2), tilt dari jam ke kaca (22,2–23,4; 62,8–63,7). Informasi baru masuk tanpa memutus mata.
8. **Wajah chibi dengan swap tekstur 2D**: animasi murah, tapi swap dipakai tepat di beat (mata terpejam ±54,0; empat
   ekspresi dalam ±1 dtk di 89,9–90,9; adik bangun ±100,9).
9. **Tangan berbentuk bola** pada aksi kunci menekan tombol. Tidak perlu animasi jari, tapi aksinya tetap terbaca.
10. **Push-in hanya pada CU emosi** (Tia 44,8–46,5; bapak 52,97–55,2) dan **shake hanya di klimaks** (89,9–92,0).
11. **Motion graphic hanya sekali** (angka & lingkaran 37,9–41,9), untuk informasi yang sulit dilihat dari gambar.
12. **Detail lokal**:
    - bak dan slebor truk bertulisan (72–74; 113–116);
    - pelat nomor format Indonesia, putih dengan huruf hitam (25,3);
    - posisi pengemudi di kanan mobil;
    - konteks mudik;
    - palem dan lampu jalan tol.
13. **Cahaya kabin berdenyut ±2,5% mengikuti hazard**, sinkron dengan klik audio (117,4–120,6).
14. **Foto bus di dashboard** sebagai tanaman visual kredensial bapak (16,2) yang muncul lagi saat bapak bertindak
    (82,6).
15. **Pemakaian ulang footage hook di 35,2–36,9**: hemat produksi sekaligus jadi penanda "kita sudah sampai di momen
    pembuka".

---

## 7. Teknik yang bisa direplikasi (prinsip) & kelemahan video ini

### Teknik (prinsip, bukan salinan) — semua [HIPOTESIS] untuk channel kita
1. **Larangan tanpa alasan dari tokoh berotoritas, plus judul "kenapa".** Hook memperlihatkan larangan itu dalam
   aksi (≤ 7 dtk), lalu alasannya ditahan lama.
2. **Kilas maju → mundur → menyusul.** Pakai penanda waktu yang hidup di dunia cerita, dan kembali ke momen hook di
   tengah video.
3. **Satu prop sebagai meteran konflik.** Siklusnya diulang dengan variasi, lalu dibalik: pihak yang melarang
   akhirnya memakai alat itu sendiri, dengan benar.
4. **Biarkan protagonis mengucapkan keberatan penonton** dan biarkan pertanyaannya tidak dijawab. Gap jadi lebih
   panjang tanpa terasa curang.
5. **Show sebelum tell.** Demonstrasi (74–80) datang dulu, baru kalimat (104+). Lebih baik lagi kalau *tell* dipendekkan
   menjadi satu paradoks.
6. **Ancaman simetris**: belakang → depan → belakang lagi. Ketakutan awal tokoh dibalik menjadi bahaya nyata yang
   datang karena alasan berbeda.
7. **Shot diagram top-down** untuk logika ruang (6 kali di video ini).
8. **Caption sebagai elemen tata letak**: dipindah kalau menutupi informasi visual kunci. Karaoke 1 kata kuning
   menjaga mata di teks.
9. **Ambience per sudut pandang** dan **satu motif SFX** yang tersisa di akhir.
10. **Hening 1–1,3 dtk setelah klimaks**, sebelum kalimat penutup.
11. **Kata terakhir = kunci paradoks.** Ini sejalan dengan aturan D-079 (twist sebagai kata terakhir).
12. **Penanda warna identitas** di shot lebar. Untuk kita, syal merah "kamu" sudah memenuhi fungsi ini.

### Kelemahan (1 juta view ≠ sempurna) [INTERPRETASI kecuali ditandai]
1. **Eksposisi ±18 dtk (7,2–25,8) tepat setelah hook kuat.** Konflik baru kembali di 29–37.
2. **Siklus tekan–matikan diulang 3 kali** (4,1 / 35,2 / 55–61) sebelum reveal. Siklus ketiga nyaris redundan.
3. **Pelajaran eksplisit 14 dtk** setelah demonstrasi yang sudah jelas: alasan disampaikan dua kali.
4. **Caption kurang rapi** [TERVERIFIKASI]:
   - titik nyasar sebelum satu kata (14,25–15,0);
   - satu potongan menyeberang batas kalimat dengan huruf kapital di tengah (81,4–82,2);
   - nama bapak terbelah ke dua potongan (48,5–50,0);
   - panjang potongan tidak konsisten (55 potongan satu kata).
5. **Durasi 120,8 dtk dengan 1,95 kata/dtk dan 25 jeda > 0,5 dtk** [TERVERIFIKASI]. Ini panjang dan lambat untuk
   format pendek; penonton yang tidak sabar bisa pergi sebelum demonstrasi di 74 dtk.
6. **Sudut berulang** [TERVERIFIKASI]: two-shot depan 7×, insert tombol 13×, footage hook dipakai ulang. Efisien, tapi
   melanggar prinsip variasi yang kita pakai (D-079).
7. **Akting karakter minim**: wajah berganti tekstur, tubuh hampir statis. Emosi bergantung pada VO dan kamera.
8. **Tidak ada CTA dan tidak ada loop** [TERVERIFIKASI]. Ending tidak memancing tonton ulang.
9. **Klaim keselamatan tanpa sumber di layar.** Kebenaran teknisnya tidak diverifikasi di analisis ini, dan klaim
   seperti ini berisiko memicu debat atau koreksi di komentar. Debat itu bisa positif untuk engagement, tapi juga
   risiko reputasi.
10. **Ambience hujan keras relatif terhadap VO** (celah hanya 6–10 dB di bawah suara). Ini berisiko bagi
    keterbacaan di speaker HP.

---

## Analisis 12 titik (ringkas; detail di atas)

### 1. Opening hook (dtk 0–3)
- **dtk 0–1:** kamera rendah di jalan tol basah, mobil ber-roof box biru mendekat, bus keluar frame, hujan tebal.
  Caption karaoke muncul ≤ 0,1 dtk. VO menyebut hujan deras di tol [TERVERIFIKASI].
- **dtk 1–3:** potong ke top-down lalu lintas. VO: semua mobil menyalakan hazard [TERVERIFIKASI].
- **Premis tertangkap:** ±6,8 dtk, setelah bapak mematikan hazard Tia. Judul sudah membawa pertanyaannya
  [TERVERIFIKASI].
- **Label:** pernyataan situasi → aksi → pengecualian. Bukan hook pertanyaan dan bukan "bayangkan jika"
  [INTERPRETASI].

### 2. Premis
- Seorang ayah mantan sopir bus terus mematikan hazard yang dinyalakan anaknya, pengemudi baru, di tengah hujan deras
  saat mudik. Penonton baru tahu alasannya ketika nyawa keluarga dipertaruhkan [INTERPRETASI parafrase].
- Yang aneh: larangan itu melawan kebiasaan umum dan naluri aman. Taruhannya: tabrakan dengan keluarga di dalam mobil
  [INTERPRETASI].

### 3. Struktur
Lihat §3. Mesin: pertanyaan "kenapa" → siklus berulang → demonstrasi → pembalikan → paradoks [INTERPRETASI].

### 4. Konflik
- Tia + norma sosial (semua menyalakan) + rasa takut, melawan larangan bapak yang tak dijelaskan. Di balik itu ada
  konflik yang lebih besar: manusia melawan visibilitas di hujan [INTERPRETASI].
- Taruhan: keselamatan keluarga dan kepercayaan anak kepada ayah [INTERPRETASI].

### 5. Eskalasi
- Cuaca, jumlah mobil, dan ancaman naik bertahap (lihat §3). Tiap ketukan lebih besar [TERVERIFIKASI urutan].
- Datar di 7,2–25,8 (eksposisi) dan 52,97–61,1 (siklus ketiga) [INTERPRETASI].

### 6. Mekanisme penasaran
| Pertanyaan yang dibuka | Detik dibuka | Detik dijawab |
|---|---|---|
| Kenapa bapak mematikan hazard? | 5,1–6,8 | 73,98–80,6 (demonstrasi) · 104,6–112,6 (kalimat) |
| Siapa mereka / akan terjadi apa? | 7,2 | 7,2–21,8 |
| Apakah mereka yang justru dalam bahaya (15 lawan 1)? | 37,6–41,9 | 69–80,9 |
| Bagaimana kalau ditabrak dari belakang? | 41,9–48,9 | 85–99,4 (dibalik) |
| Kenapa bapak tahu tanpa melihat? | 57,98–60,8 | tidak dijawab eksplisit |
| Apa yang ada di depan? (jeda 1,24 dtk) | 63,8–68,5 | 72,0–73,5 |
| Akankah mobil belakang berhenti? | 85,1–89,6 | 95,9–99,4 |

### 7. Mekanisme emosi
- Cemas dan tegang (arousal tinggi) → lega → hening/renung (arousal rendah). Humor tidak ada [INTERPRETASI].
- Momen terkuat: 89,98–99,4 (perintah injak rem sampai sejengkal dari bumper). Momen sunyi terkuat: 100,5–104,6
  [TERVERIFIKASI timestamp; "terkuat" = INTERPRETASI].

### 8. Twist / payoff
- Yang berubah artinya: hazard, dari tanda "aman, aku terlihat" menjadi alat yang menyamarkan kendaraan yang benar-benar
  berhenti. Larangan bapak juga berubah arti, dari keras kepala menjadi pengetahuan [INTERPRETASI].
- Ditanam di: 15,1–16,5 (foto bus), 21,8–29,2 (bapak menjaga jarak), 37,6–41,9 (semua sama), 61–66 (semua kedipan
  sama). Dituai di: 73,98–84,6 [TERVERIFIKASI timestamp].
- Adil: ya. Penonton bisa merekonstruksi alasannya dari 61–66 dtk sebelum reveal [INTERPRETASI].

### 9. Ending
- Gambar terakhir: dua tokoh diam di kabin yang berdenyut cahaya hazard, lalu fade ke hitam. Kalimat terakhir
  menyimpulkan paradoks visibilitas (parafrase) [TERVERIFIKASI].
- Tidak menyambung ke frame pembuka secara visual. Secara tematik ia menjawab hook [INTERPRETASI].
- CTA: tidak ada [TERVERIFIKASI].

### 10. Kenapa penonton terus menonton [INTERPRETASI]
- **0–10 dtk:** larangan yang terasa salah, ditambah judul "kenapa".
- **Tengah:** jam yang maju, cuaca makin buruk, protagonis menyuarakan keberatan penonton, dan ancaman di spion.
- **Akhir:** kejutan, pembalikan, dan near-miss. Setelah itu, keinginan mendengar jawaban eksplisit.

### 11. Kenapa layak dibagikan [INTERPRETASI]
- **Berguna:** pengetahuan keselamatan praktis yang menantang kebiasaan umum.
- **Identitas:** sosok "bapak yang ternyata benar", dan pengemudi baru yang mudik.
- **Kalimat yang bisa dikutip:** paradoks penutup.
- **Bahan debat:** "selama ini aku salah?". Komentar dan share kemungkinan naik karena ini.
- **Musiman:** konteks mudik.

### 12. Yang dipelajari tanpa menyalin
| Tingkat | Isi |
|---|---|
| Permukaan (TIDAK diambil) | mobil, hujan, hazard, ayah–anak, truk mogok, mudik, foto bus, kalimat paradoks, adegan pompa rem |
| Perangkat (device) | larangan tanpa alasan di hook · penanda waktu diegetik · prop-meteran yang dibalik · protagonis mengucapkan keberatan penonton · show sebelum tell · hening setelah klimaks · caption yang menghindari info visual |
| Prinsip | tahan "kenapa" sambil menaikkan taruhan; bayar dengan demonstrasi, lalu tutup dengan satu kalimat yang membalik intuisi pembuka |
| Versi kita (dunia Panitia, "kamu", surat tugas) | bentuk umum saja, **bukan premis** (premis tetap dari user, D-081): stempel/cap waktu di surat tugas bisa menjadi penanda waktu diegetik; satu benda administrasi bisa menjadi prop-meteran yang dibalik di akhir; Pak Darto yang deadpan cocok dengan peran "otoritas yang tak menjelaskan". Semua [HIPOTESIS]. |
| Garis merah (yang tidak boleh mirip) | tidak ada kendaraan/hazard/hujan sebagai mekanisme; tidak ada pelajaran keselamatan lalu lintas; tidak ada struktur kilas maju ke tombol yang sama; tidak ada kalimat paradoks soal "terlihat" |

- **Uji kedekatan:** tidak, selama yang diambil hanya perangkat di baris 2–3 [INTERPRETASI].

---

## Bukti & keterbatasan
- **Bukti yang membantah / menguji aturan kita:**
  - Video ini memakai 6 shot > 90 frame dan mengulang sudut berkali-kali (two-shot ×7, insert tombol ×13), dua hal
    yang dilarang D-079 [TERVERIFIKASI].
  - Kalau view-nya benar ±1 jt, aturan itu mungkin bukan syarat perlu [INTERPRETASI].
  - n = 1 dan belum ada pembanding gagal, jadi ini bukan alasan mengubah aturan [INTERPRETASI].
- **Pengganggu yang belum bisa disingkirkan:**
  - platform, kreator, tanggal unggah, dan audiens tidak diketahui;
  - angka view hanya laporan user;
  - topik musiman (mudik) dan topik debat publik (hazard saat hujan) bisa mendorong distribusi terlepas dari kualitas
    cerita;
  - kualitas suara dan musik tidak bisa dinilai.
- **Keterbatasan pengukuran:**
  - timestamp Whisper ±0,1 dtk;
  - % kamera bergerak tergantung ambang;
  - analisis audio tanpa pemisahan sumber;
  - font tidak bisa diidentifikasi pasti;
  - shot 1,6–3,9 (top-down) terhitung diam oleh metode otomatis, padahal lalu lintas di dalamnya bergerak, sehingga
    gerak kamera di shot itu tidak bisa dipastikan.
- **Kutipan:** tidak ada selain judul di header.

## Keluaran
- **Kandidat pola** (belum lolos syarat modul 15: n = 1, 1 kreator; bandingkan dengan v2/v3 dulu):
  1. "Larangan dari tokoh berotoritas tanpa alasan di ≤ 7 dtk + judul 'kenapa'". Dipakai saat premis punya rahasia
     yang bisa didemonstrasikan. Risiko: jawaban mengecewakan kalau tidak bisa diperlihatkan.
  2. "Prop-meteran berulang yang dibalik oleh pemilik larangan". Risiko: siklus ketiga terasa berulang.
  3. "Penanda waktu diegetik untuk kilas maju → mundur". Risiko: tidak terbaca kalau penandanya terlalu kecil.
- **Hipotesis** untuk `learning/hypotheses.md` (format: jika ___ maka ___):
  - Jika hook memperlihatkan larangan/aturan tanpa alasan dari tokoh berotoritas (dengan judul "kenapa"), maka stayed
    to watch naik dibanding hook pernyataan situasi biasa. Diuji dengan pasangan episode setara (G4).
  - Jika jawaban didemonstrasikan dalam gambar sebelum diucapkan, dan *tell* dipangkas ke ≤ 1 kalimat, maka APV naik
    dan dip retensi di 15 dtk terakhir berkurang.
  - Jika ada jeda hening 1–1,3 dtk setelah klimaks sebelum kalimat penutup, maka like/komentar per view naik. Ini
    paling sulit diisolasi; uji terakhir.
- **Status:** masukan riset, bukan keputusan.
