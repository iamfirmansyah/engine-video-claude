# 42 · CARA KERJA INTERNET (`/story`, topik dari user)

**Status:** ✅ **DIKUNCI user: SUDUT A "Kamu Jadi Paket Data"** ("Kunci sudut A", 2026-12-02, D-103). VO dibuat user di web ElevenLabs (Janu). **DIPRODUKSI** 80 dtk (`out/42-cara-kerja-internet/`). Episode `42-cara-kerja-internet`.
- **Topik & arahan user (2026-12-02):**
  - Jelaskan cara kerja internet.
  - Visualnya menarik dan **bisa dipahami tanpa mendengar suaranya** (silent-first).
- **Mesin:** Immersive POV fakta (`engine/immersive-pov.md`), dengan "kamu" berubah wujud (brief: protagonis berubah wujud tiap episode).
- **Modul yang dibaca:**
  - 05 hook;
  - 09 twist;
  - 13 narasi;
  - `engine/immersive-pov.md`;
  - `learning/hypotheses.md` (H-05 fakta yang mengubah arti, H-12 personal + Ibu).

## Langkah 1: Evaluasi ide
| Butir | Nilai | Alasan |
|---|---|---|
| Menarik | lemah → tambal | "Cara kerja internet" itu topik pelajaran. **Tambalannya:** jadikan perjalanan satu paket data yang punya misi personal |
| Langsung paham | ya | Ada satu tujuan yang terlihat: foto sampai ke HP Ibu |
| Kail emosi | ya | Foto ulang tahun untuk Ibu yang kerja di luar negeri (relatable untuk keluarga Indonesia) |
| Visual | ya | peta rute, potongan puzzle, buku telepon DNS, router-polisi lalu lintas, kabel bawah laut |
| Muat narasi pendek | ya | 5 konsep inti: paket, alamat angka + DNS, router, kabel laut, kirim ulang |
| Potensi naratif | ya | Belokan: paket "kamu" **hilang dan diganti salinan**, dan tidak ada yang tahu |

## Dua sudut (G2)
| | **A: "Kamu Jadi Paket Data"** (rekomendasi) | B: "Video Ini Datang dari Mana?" |
|---|---|---|
| Inti | "Kamu" = satu potongan foto ulang tahun yang dikirim anak di Jakarta ke Ibunya di Taiwan. Dipotong, diberi alamat, tanya DNS, dioper router, menyelam di kabel laut, **dibuang di antrean penuh**, lalu dikirim ulang | Kamu pencet "play". Ikuti permintaanmu: DNS → router → server. Twist fakta: video yang kamu tonton sering **tidak** datang dari luar negeri, tapi dari server cache di dekat kotamu |
| Rasa akhir | kagum + sedikit getir ("salah satu potongannya pernah hilang di jalan") | "oh!" (fakta yang mengubah cara pandang, H-05) |
| Silent-first | sangat kuat: karakter paket + peta rute + nomor potongan | sedang: lebih banyak diagram |
| Risiko | lebih panjang (±95 dtk) | dingin, kurang emosi; twist CDN perlu penjelasan |
| Skor | **7,8** | 7,2 |

## Skema visual tanpa suara (sudut A)
Prinsip: setiap ketukan bisa dimengerti dari **gambar + label 1–3 kata**, tanpa narasi.
1. **HUD rute tetap di atas layar:** `HP → WIFI → DNS → ROUTER ×12 → KABEL LAUT → HP IBU`. Titik merah (kamu) maju di sepanjang rute.
2. **Penghitung:** `PAKET #712` · `JARAK: 0 → 3.800 KM` · `WAKTU: 0,000 dtk`.
3. **"Kamu" = potongan puzzle foto** dengan mata besar + syal merah (ciri "kamu"), dan label alamat di punggung (`KE: 203.0.113.7`, alamat contoh, bukan IP asli).
4. **Kode warna:** kuning = data/kamu; biru = jaringan; merah = bahaya/hilang; hijau = sampai.
5. **Satu konsep = satu metafora visual yang konsisten:**
   - paket = potongan puzzle bernomor;
   - DNS = buku telepon raksasa (NAMA → ANGKA);
   - router = polisi lalu lintas dengan panah;
   - kabel laut = terowongan kaca dengan cahaya di dalamnya;
   - antrean penuh = kemacetan paket + tong sampah "DIBUANG";
   - kirim ulang = mesin fotokopi;
   - disusun ulang = puzzle lengkap.
6. **Lokasi tetap:** kamar anak di Jakarta (awal) ↔ kamar kos Ibu di Taiwan (akhir). Sama-sama malam, dua jendela, terhubung garis rute.

## Arsitektur (sudut A)
- **Premis:** "Kamu cuma satu potongan foto yang harus nyeberang laut lebih cepat dari kedipan mata."
- **Tokoh:** kamu = paket #712 (potongan puzzle, syal merah).
- **Misi:** sampai ke HP Ibu di Taiwan, menjadi bagian foto ulang tahun anaknya.
- **Taruhan:** foto Ibu tidak utuh kalau satu potongan hilang.
- **Eskalasi:**
  1. dipotong & dilabeli;
  2. mencari alamat (DNS);
  3. dioper belasan router;
  4. kabel laut (cahaya, jangkar kapal);
  5. antrean penuh: **dibuang**.
- **Tanam:**
  - nomor #712 diperkenalkan (S03);
  - saudara-saudara mengambil jalan lain (S07);
  - router hanya membaca alamat, tidak peduli (S06).
- **Twist:** kamu dibuang, tidak ada yang mencari; yang datang adalah "kamu yang kedua" (S10–S12).
- **Ending:** Ibu melihat foto utuh; dia tidak pernah tahu salah satu potongannya pernah hilang.

## Naskah (sudut A) · 177 kata ≈ ±90–100 dtk
| # | Narasi | Fungsi | Visual (silent-first) |
|---|---|---|---|
| S01 | Kamu cuma potongan kecil dari sebuah foto. Dan kamu harus nyeberang laut… lebih cepat dari kedipan mata. | **Hook** | Foto keluarga dipotong jadi kisi-kisi kecil. Satu potongan membuka mata besar + syal merah. Label **"KAMU"**. Mata raksasa berkedip di latar; timer `0,000 dtk` |
| S02 | Seorang anak di Jakarta mengirim foto ulang tahun ke Ibunya yang kerja di Taiwan. | Misi + emosi | Layar terbelah: kamar anak (kue, lilin) ↔ kamar kos Ibu (seragam kerja, foto anak di dinding). Garis rute putus-putus menghubungkan keduanya. Label **JAKARTA → TAIWAN** |
| S03 | Fotonya terlalu besar, jadi dipotong jadi lebih dari seribu paket. Kamu nomor tujuh ratus dua belas. | Konsep 1: paket | Foto pecah jadi puzzle; angka berjalan `#1 … #1.400`; zoom ke **#712** (kamu) |
| S04 | Alamat tujuanmu ditulis dalam angka. Jadi HP nanya dulu ke DNS, buku telepon internet yang ngubah nama jadi angka. | Konsep 2: alamat + DNS | Label di punggungmu: `KE: ???`. Buku telepon raksasa terbuka: `chat.app → 203.0.113.7`. Stempel **ALAMAT DITEMUKAN** |
| S05 | Lalu kamu dioper dari router ke router. Tiap router cuma baca alamatmu, lalu nunjuk: ke sana. | Konsep 3: router | WiFi → tiang operator → deretan kotak router, masing-masing "polisi" menunjuk panah. Penghitung **HOP 1…12** |
| S06 | Saudara-saudaramu ambil jalan lain. Nggak apa-apa, asal semua sampai. | **Tanam** | Peta dari atas: paket #711, #713 melesat lewat rute berbeda |
| S07 | Lalu kamu menyelam. Hampir semua data antarbenua lewat kabel di dasar laut, dan di dalamnya kamu melesat sebagai cahaya. | Konsep 4: kabel laut | Turun ke laut. Penampang kabel (pelindung → serat kaca). Kamu berubah jadi kilatan cahaya. Label **±99% DATA ANTARBENUA**, `200.000 KM/DTK` |
| S08 | Musuh kabel itu bukan hiu, tapi jangkar kapal. | Fakta lucu | Hiu lewat santai; jangkar kapal menyeret dasar laut. Label **HIU ✕ · JANGKAR ✓** |
| S09 | Lalu di satu router, antrean penuh. Dan kamu… dibuang. | **Belokan** | Antrean paket macet; lampu merah; kamu didorong ke tong **DIBUANG**. HUD rute: titik merah berhenti, berkedip |
| S10 | Nggak ada yang mencarimu. HP di Taiwan cuma sadar: nomor tujuh ratus dua belas belum datang. | Konsep 5: hilang | Puzzle di HP Ibu hampir lengkap, satu lubang berlabel **#712** |
| S11 | Jakarta mengirim ulang. Kamu yang kedua. | **Twist** | Mesin fotokopi mencetak "kamu" baru (syal sama, label `#712 · KIRIM ULANG`). Kamu yang pertama melihat dari tong |
| S12 | Kali ini sampai. Semua potongan disusun lagi sesuai nomor. | Penyelesaian | Rute cepat (montase); puzzle tersusun; **#712** mengunci di tempatnya |
| S13 | Ibu melihat foto anaknya. Utuh. Kurang dari sedetik. | Payoff | Ibu tersenyum di kamar kos; HUD hijau **SAMPAI**; timer berhenti di bawah 1 dtk |
| S14 | Dia nggak pernah tahu… salah satu potongannya pernah hilang di jalan. | **Sengatan** | Kamu yang pertama, sendirian di tong, melihat foto utuh dari jauh. Kartu: "Hari ini, berapa paket yang hilang demi chat kamu?" |

## Skor (sudut A)
| Hook | Orig | Penasaran | Jelas | Konflik | Eskalasi | Emosi | Twist | Payoff | Ulang | Visual | Indonesia | Overall |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 8 (S01) | 8 (paket bernomor + kirim ulang) | 7 | 8 (S03–S07 satu konsep per kalimat) | 7 | 8 (S03→S09) | 8 (S02, S14) | 8 (tanam S03, S05, S06) | 8 (S14) | 7 | 9 | 8 (Ibu kerja di Taiwan) | **7,8** · terendah 7 |

- **Kelemahan terbesar:** 177 kata membuatnya lebih panjang dari biasanya (±95 dtk).
- **Perbaikan:** kalau perlu dipadatkan, hapus S06 dan S08. Twist tetap jalan.

## 3 titik yang paling diragukan
1. **"Kamu" sebagai paket, padahal "anak di Jakarta" juga ada:** penonton harus paham bahwa "kamu" = potongan foto. Dijaga oleh label **"KAMU"** di dtk 1 dan wujud puzzle bersyal merah.
2. **Penyederhanaan teknis:**
   - pesan aplikasi biasanya mampir dulu ke server aplikasi;
   - "dibuang" terjadi saat antrean router penuh (packet drop).
   
   Keduanya benar secara prinsip, tapi disederhanakan (lihat tabel fakta).
3. **Durasi:** di atas 90 dtk. Bisa dipangkas (lihat di atas).

## Cek fakta (dicek 2026-12-02)
| Klaim | Status | Sumber / catatan |
|---|---|---|
| Data dipecah jadi paket, tiap paket berlabel alamat & nomor urut; disusun ulang di tujuan | [RESMI] prinsip TCP/IP | standar dasar internet. Paket umum ±1.500 byte (MTU Ethernet), jadi foto ±2 MB ≈ 1.400 paket ("lebih dari seribu") |
| Alamat internet berupa angka (IP); DNS menerjemahkan nama jadi angka | [RESMI] | prinsip DNS. Contoh `203.0.113.7` memakai blok alamat khusus dokumentasi (RFC 5737), **bukan alamat asli** |
| Router hanya membaca alamat lalu meneruskan; paket bisa lewat jalur berbeda | [RESMI] | prinsip routing IP |
| Paket bisa dibuang saat antrean router penuh; pengirim mengirim ulang | [RISET] | TCP retransmission: timeout / fast retransmit ([Baeldung](https://www.baeldung.com/cs/tcp-retransmission-rules)) |
| Hampir semua (±99%) data antarbenua lewat kabel bawah laut | [RISET] | TeleGeography 2023 mythbusting ([sumber](https://resources.telegeography.com/2023-mythbusting-part-3)): angka 99% untuk lalu lintas **antarbenua/internasional**, bukan semua internet |
| Di serat kaca, data merambat sebagai cahaya ±200.000 km/dtk | [RESMI] fisika | ±2/3 kecepatan cahaya (indeks bias kaca ±1,47) |
| Penyebab utama kabel putus = jangkar & jaring kapal, bukan hiu | [RISET] | ICPC: 70–80% kerusakan akibat aktivitas manusia, terutama penangkapan ikan & jangkar ([TeleGeography](https://blog.telegeography.com/what-happens-when-submarine-cables-break)); gigitan ikan (termasuk hiu) tercatat 0 kerusakan 2007–2014 (data ICPC, dikutip TeleGeography) |
| Perjalanan satu paket Jakarta–Taiwan lebih cepat dari kedipan | [INTERPRETASI] | ±3.800 km garis lurus ≈ 20–40 ms di serat; kedipan ±100–400 ms. Total dengan kirim ulang tetap "kurang dari sedetik" |
| Penyederhanaan | — | Pesan aplikasi biasanya lewat server aplikasi dulu; di naskah diringkas jadi satu perjalanan ke HP Ibu |

## 3 opsi judul
1. **(pernyataan situasi)** "Kamu Cuma Potongan Foto yang Harus Nyeberang Laut" (51)
2. **(pertanyaan)** "Gimana Foto dari Jakarta Bisa Sampai ke Taiwan Kurang dari Sedetik?" (66)
3. **(kontradiksi)** "Fotomu Sampai Utuh. Padahal Satu Potongannya Hilang di Jalan" (59)

## Konsep cover
- **Gambar:** potongan puzzle bersyal merah (kamu) melesat sebagai cahaya di dalam kabel bawah laut; HP Ibu di ujung dengan satu lubang puzzle.
- **Teks:** "INI CARA *INTERNET* KERJA".
- **Stiker:** "KAMU = PAKET #712".

## Teks VO untuk web ElevenLabs (pakai SETELAH dikunci)
**Satu file narator** (Janu, atau Maya seperti ep 41; Stability 0.50, Similarity 0.80, Style 0.30, Speed 1.05)
```
Kamu cuma potongan kecil dari sebuah foto. Dan kamu harus nyeberang laut… lebih cepat dari kedipan mata.

Seorang anak di Jakarta mengirim foto ulang tahun ke Ibunya yang kerja di Taiwan.

Fotonya terlalu besar, jadi dipotong jadi lebih dari seribu paket. Kamu nomor tujuh ratus dua belas.

Alamat tujuanmu ditulis dalam angka. Jadi HP nanya dulu ke DNS, buku telepon internet yang ngubah nama jadi angka.

Lalu kamu dioper dari router ke router. Tiap router cuma baca alamatmu, lalu nunjuk: ke sana.

Saudara-saudaramu ambil jalan lain. Nggak apa-apa, asal semua sampai.

Lalu kamu menyelam. Hampir semua data antarbenua lewat kabel di dasar laut, dan di dalamnya kamu melesat sebagai cahaya.

Musuh kabel itu bukan hiu, tapi jangkar kapal.

Lalu di satu router, antrean penuh. Dan kamu… dibuang.

Nggak ada yang mencarimu. HP di Taiwan cuma sadar: nomor tujuh ratus dua belas belum datang.

Jakarta mengirim ulang. Kamu yang kedua.

Kali ini sampai. Semua potongan disusun lagi sesuai nomor.

Ibu melihat foto anaknya. Utuh. Kurang dari sedetik.

Dia nggak pernah tahu… salah satu potongannya pernah hilang di jalan.
```
(Baca "DNS" sebagai "di-en-es". Kalau suara salah ucap, tulis "D N S".)
