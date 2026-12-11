# Uji sistem 04 · "Voyager yang Ditinggal" (membangun ulang Voyager 1)

> **Tanggal:** 2026-11-26 · **Status:** draf terbaik untuk **G4**. Belum dikunci user, VO belum dibuat.
> **Konsep dari brief:** "What if you became Voyager and were abandoned in space?" (membangun ulang hit kita, 409 view).
> **Bahan lama:** `docs/fase2/naskah/05-voyager.md`, `episodes/05-voyager/episode.json` (teks VO final),
> `.claude/skills/story-research/references/lessons-from-our-episodes.md`, `docs/publish/performa.md`,
> `docs/publish/youtube-metadata.md`.
>
> **Modul yang dibaca (Langkah 0):** 05 hook · 08 emosi · 09 twist · 11 audiens Indonesia · 13 narasi & tempo ·
> 14 QC (penuh) · 04 struktur (penuh) · 02 psikologi audiens (§2, §4) · 07 konflik (TL;DR–§4.5) · 06 karakter (§F
> protagonis non-manusia) · 10 komedi (§A–F) · `engine/story-director.md` · `engine/scoring.md` ·
> `learning/hypotheses.md`.
> **Hipotesis yang dipakai (bukan aturan):** H-01, H-03 (ditinggal/pergi tak pulang), H-04 (lore tipis: di sini nol),
> H-05 (ending fakta nyata: salam bahasa Indonesia).

---

## 0. Ringkasan
- **Pendekatan terpilih:** B-1 "Daftar pemadaman". Mesin **Emotional Tragedy** (akhir yang tak bisa dicegah) dibaca
  lewat salah tafsir psikologis, dengan bumbu **Irony**. Struktur: **eskalasi aturan + twist berantai** (dua reveal,
  yang kedua lahir dari yang pertama). Busur emosi: turun → naik → turun yang hangat (pahit-manis).
- **Premis 1 kalimat:** Bagian tubuh Voyager 1 dimatikan satu per satu dan ia mengira sedang ditinggal pelan-pelan,
  padahal itu cara Bumi menjaganya tetap bicara. Suatu hari, justru dia yang akan pamit duluan.
- **Struktur berbeda dari konsep A** (A memakai misteri tertutup + bookend gambar; A dibuka stempel, B dibuka gerak
  tanpa stempel).
- **Skor final (v3):** **8,0** · terendah 8. Kelemahan terbesar: kepadatan fakta teknis di b10–b14 bisa terasa seperti
  explainer.

---

## 1. Analisis versi lama (Voyager 1, teks VO di `episode.json`)

**Data:** 409 view, judul "Tugasmu: Pergi Sejauh Mungkin dan Nggak Pernah Pulang". Campur tangan user tinggi. User:
"Oke, lanjut", dijadikan acuan cerita bermoral [TERVERIFIKASI: performa.md, lessons].

### Yang membuatnya bekerja (DIPERTAHANKAN)
| # | Unsur | Bukti di versi lama | Kenapa bekerja |
|---|---|---|---|
| K1 | Tema pergi/tak pulang di judul dan kalimat tugas | S03 "Tugasmu: pergi sejauh mungkin. Dan nggak pernah pulang." | ancaman keterikatan universal (modul 08 §3.12, H-03) |
| K2 | Fakta nyata yang menakjubkan + momentum waktu | S08 34 menit, S10 satu piksel, S13 satu hari cahaya | transportasi + rasa kagum; fakta = twist adil |
| K3 | Satu detail lokal ditanam lalu dituai | S05 salam bahasa Indonesia → S14 kalimat terakhir | modul 11: untuk premis kosmik cukup satu detail lokal |
| K4 | Kalimat terakhir = salam (bookend) | S14 "Selamat berpisah… dan sampai bertemu lagi." | pahit-manis, layak dikutip |
| K5 | "Kamu" memilih sesuatu (menoleh) | S09 | lessons #3 (protagonis aktif) |

### Yang lemah (DIPERBAIKI)
| # | Masalah | Bukti | Aturan/riset yang dilanggar |
|---|---|---|---|
| W1 | dtk 1–7 kalimat aturan Panitia; premis diumumkan ("Kamu jadi wahana antariksa") | S02–S03 | lessons #7, #8, H-04 |
| W2 | Belokan = memo Darto (suara kedua + lore), bukan kejadian dalam cerita | S07 "Memo. Hemat energi. Kamera dimatikan… permanen." | satu narator (D-082); H-04 |
| W3 | Konflik tipis: tidak ada yang menghalangi keinginan "kamu"; pilihan satu-satunya adalah dramatisasi | S09 | modul 07 P1 |
| W4 | Tengah = daftar perjalanan (Jupiter, Saturnus, kembaran belok) | S04, S06 | lessons #4 (zona datar) |
| W5 | S11 menggema pidato Pale Blue Dot yang terkenal | "Semua orang yang pernah kamu dengar suaranya… ada di titik itu." | orisinalitas |
| W6 | Hikmah mendekati nasihat | S14 "Kamu nggak pernah pulang. Tapi kamu bawa rumah ke mana-mana." | modul 08 prinsip 10 |
| W7 | CTA Darto setelah kalimat terakhir | S15 | lessons #6 |
| W8 | Konsep baru menuntut **"ditinggal"** sebagai mesin; versi lama tidak punya rasa ditinggal, hanya "pergi" | seluruh naskah | brief konsep B |

**Kesimpulan:** inti yang terbukti adalah **pergi tak pulang + fakta nyata yang membuat kagum + salam bahasa Indonesia
sebagai kalimat terakhir**. Yang dibuang: lore pembuka, memo Darto, montase planet, gema pidato terkenal, hikmah, CTA.
Yang ditambah: rasa **ditinggal** sebagai mesin, dan kejadian nyata 2023–2024 sebagai belokan.

---

## 2. Langkah 1 · Evaluasi ide ("kamu Voyager, ditinggal di luar angkasa")
| # | Uji | Jawaban | Alasan / tambalan |
|---|---|---|---|
| 1 | Menarik tanpa lore | **ya** | "Bagian tubuhmu dimatikan satu per satu, jauh dari rumah." |
| 2 | Paham ≤ 3 dtk | **lemah** | Banyak penonton tidak kenal Voyager. **Tambalan:** frame 0 + kalimat 1 bekerja tanpa tahu Voyager (tuas OFF + "Yang pertama dimatikan: matamu."); nama baru di b3. |
| 3 | Kail emosi | **ya** | takut ditinggal/dilupakan, rasa anak rantau yang jauh dari rumah. |
| 4 | Visual / cover | **ya** | wahana chibi dengan tuas OFF di badannya, satu mata padam, Bumi setitik. |
| 5 | Muat 60–120 dtk | **lemah** | Faktanya banyak (kamera, pemanas, instrumen, gangguan 2023, listrik). **Tambalan:** satu kalimat aturan + tangga pemadaman sebagai bahasa visual (tuas); angka minimal. |
| 6 | Potensi naratif | **ya** | tangga pemadaman → salah tafsir → penyelamatan nyata → pembalikan arti → reveal kedua. |

Hasil: 0 "tidak", 2 "lemah" (ditambal). Ide lanjut.

---

## 3. Tiga pendekatan yang benar-benar berbeda

**B-1 · "Daftar pemadaman".** Satu per satu bagian tubuhmu dimatikan: mata, pemanas, alat. Kamu mengira sedang
diputusin pelan-pelan. Lalu suaramu rusak (2023), dan mereka justru membongkar ingatanmu dari 24 miliar km untuk
memperbaikimu. Semua yang dimatikan ternyata cara menahanmu. Tapi listrik tetap turun: suatu hari kamu yang pamit,
pakai salam bahasa Indonesia yang kamu bawa sejak awal.
Mesin Emotional Tragedy + Irony · struktur eskalasi aturan + twist berantai · busur turun-naik-turun hangat.

**B-2 · "Lima bulan ngelantur".** Dibuka di tengah gangguan 2023: kamu bicara ngaco dan tidak sadar. Bumi diam
berbulan-bulan. Apakah mereka menyerah? Jawaban: lima bulan kemudian, mereka memperbaikimu.
Mesin Mystery (in medias res) · struktur misteri tertutup + kilas balik · busur Man in a hole.

**B-3 · "Yang ditinggal itu Bumi".** "Kamu" adalah insinyur fiktif yang melepas Voyager tahun 1977 dan sampai sekarang
masih menunggu kabarnya tiap pagi. Yang ditinggal ternyata kamu, bukan wahananya.
Mesin Emotional · struktur Story Circle yang dipatahkan (tidak pernah kembali).

### Perbandingan hook & mekanisme
| | **B-1 Daftar pemadaman** | B-2 Lima bulan ngelantur | B-3 Yang ditinggal itu Bumi |
|---|---|---|---|
| Frame pertama | wahana chibi melayang di hitam; tuas **KAMERA** di badannya bergeser ke **OFF** (klik pelan), dua mata padam | balon kata penuh "1010 1010 1010"; di Bumi, layar menampilkan angka yang sama | meja kerja malam hari, gelas kopi, layar dengan satu kedip lemah |
| Kalimat pertama | "Yang pertama dimatikan: matamu." | "Udah tiga bulan kamu ngomong ngaco. Kamu nggak sadar." | "Tiap pagi, kamu masih nungguin kabar dari yang kamu lepas tahun tujuh tujuh." |
| Tipe hook (modul 05) | B pernyataan taruhan + G (urutan "pertama" = janji tangga) | D in medias res + J ironi | B pernyataan + C kontradiksi peran |
| Mekanisme emosi | takut ditinggal (salah tafsir) → **ikatan terungkap** (kama muta) → poignancy "terakhir kali": kamu yang pamit | suspense (menyerah atau tidak?) → lega | menunggu ala orang tua → haru |
| Rasa akhir | pahit-manis + kagum | lega | haru |
| Pakai inti lama | K1–K5 (dengan bentuk baru) | sebagian K2 | K1 dibalik |
| Risiko utama | kepadatan fakta; personifikasi | eksposisi teknis (FDS) panjang; ending kecil; struktur misteri sama dengan konsep A | membuang premis "kamu = Voyager"; tokoh manusia di program nyata terkesan menggambarkan staf asli |

### Putusan: **B-1**
- **Kenapa B-1 menang:** rasa "ditinggal" menjadi mesin cerita (brief), dan pembalikannya **faktual**. NASA sendiri
  memberi judul pemadaman April 2026 "…to keep spacecraft operating". Ia mempertahankan K1–K5. Tangga pemadaman adalah
  bahasa visual yang murah dan jelas (tuas OFF). Reveal kedua ("yang pamit duluan… kamu") membuat salam lama punya arti
  baru.
- **Kenapa B-2 kalah:** satu kejadian saja tidak cukup untuk "ditinggal". Butuh eksposisi teknis panjang, ending-nya
  sekadar lega, dan salam bahasa Indonesia hilang. Strukturnya (misteri tertutup) juga sama dengan konsep A. Kejadian
  terbaiknya (gangguan 2023) diserap ke B-1 sebagai anak tangga tertinggi.
- **Kenapa B-3 kalah:** mengganti premis ("kamu = Voyager" jadi "kamu = manusia"). Tokoh insinyur fiktif di dalam
  program nyata berisiko terbaca sebagai orang sungguhan (policy: tokoh nyata) dan mencampur fiksi dengan fakta
  dokumenter. "Kamu" juga pasif (menunggu).

---

## 4. Langkah 2 · Mesin & struktur
- **Mesin utama: Emotional Tragedy.** Listrikmu habis dan tidak bisa dicegah (±4 watt per tahun). Kehilangan itu tidak
  dibatalkan.
- **Bumbu: Irony.** Tiap "dimatikan" yang dibaca "kamu" sebagai ditinggalkan ternyata cara menahannya. Hasil
  berlawanan dengan tafsir, dan tafsir pertama sengaja disetir (curse of knowledge, modul 09 §7.7).
- **Kenapa bukan Psychological murni:** isi kepala tanpa kejadian akan abstrak. Di sini salah tafsir hanya lensa; yang
  menggerakkan cerita tetap kejadian nyata.
- **Kenapa bukan Underdog** ("wahana kecil yang terus bertahan"): rawan jadi motivasi generik ("jangan menyerah").
- **Struktur: eskalasi aturan** (modul 04 §4.1: satu aturan aneh → konsekuensi kecil → sedang → besar → harga terakhir)
  + **twist berantai** (modul 09 §7.1: reveal 2 lahir dari reveal 1, maksimal dua).
  - Aturan: "Listrikmu turun tiap tahun. Jadi sesekali, satu bagian tubuhmu dimatikan."
  - Tangga: mata → pemanas → alat → suara.
  - Reveal 1: dimatikan = dipertahankan.
  - Reveal 2: yang pamit duluan kamu.

---

## 5. Langkah 3 · Arsitektur
| Butir | Isi |
|---|---|
| Premis sentral | Bagian tubuhmu dimatikan satu per satu, jauh dari rumah. Kamu kira kamu sedang ditinggal. |
| Tokoh utama | "Kamu" = Voyager 1 chibi: piringan antena sebagai kepala, mata besar (kamera), syal merah, piringan emas di dada. |
| Motivasi | **Want:** tetap didengar rumah. **Need:** menerima bahwa suatu hari kamu yang harus pamit, dan pamit dengan baik. |
| Konflik | Listrik yang terus turun (eksternal) + takut ditinggal (internal) + suaramu rusak (puncak). |
| Taruhan (≤ 8 dtk) | "Yang pertama dimatikan: matamu." + kilas rumah setitik (dtk 0–8): kamu kehilangan bagian dirimu, jauh dari rumah. |
| Eskalasi | mata (b1) → pemanas, dingin (b5) → alat (b6) → **suaramu sendiri** (b10) → harga terakhir: kamu yang pamit (b17). |
| Curiosity gap | "Kamu sedang ditinggal pelan-pelan?" Dibuka dtk 0–31, dijawab dtk 72–82. |
| Pivot | dtk ±57–64 (hening → "Mereka nyolek kamu"). **Tanam:** alasan "listrik" (b4), salah tafsir yang disetir (b7), kamu tetap kirim kabar (b9), piringan tanpa tombol (b8). |
| Payoff emosional | **pahit-manis + kagum**: kamu tidak pernah ditinggal; kamu yang akan pamit; kalimat pamitmu bahasa Indonesia. |
| Ending | "Dan kamu udah tahu mau pamit pakai kalimat apa." → "Selamat malam, hadirin sekalian. Selamat berpisah… dan sampai bertemu lagi." |

**Lembar konflik (modul 07 §4.1):** want = didengar · need = pamit dengan baik · luka = takut dilupakan · hambatan =
listrik/fisika (bukan manusia jahat) · taruhan eksternal = suaramu · relasional = "mereka" di rumah · internal = dari
"ditinggal" ke "aku yang pamit" · jam = tangga tuas (terbaca tanpa suara).

**Panitia:** tidak muncul. Pembalikan cerita sepenuhnya faktual, jadi lore tidak dibutuhkan (H-04). Brand hadir lewat
desain "kamu" (mata besar + syal merah) dan kartu penutup.

---

## 6. Langkah 4 · Desain retensi (berdasarkan naskah v3)
| # | Detik | Kejadian (yang terlihat) | Pertanyaan terbuka | Info baru | Tegangan |
|---|---|---|---|---|---|
| 1 | 0–8,5 | tuas KAMERA → OFF, mata padam; kilas titik biru pucat di berkas cahaya | Kenapa dimatikan? Apa yang berikutnya? | matamu dimatikan; yang terakhir kamu potret: rumah | 4 |
| 2 | 8,5–19,5 | peluncuran 1977 kilat; Bumi mengecil; panel tuas di badanmu | Bagian mana lagi? Sampai kapan? | kamu Voyager 1; nggak pulang; aturan pemadaman | 3 |
| 3 | 19,5–26 | tuas PEMANAS → OFF; embun beku; tuas-tuas alat OFF beruntun | Kapan giliran yang paling penting? | dingin; alatmu berkurang | 4 |
| 4 | 26–31,5 | kamu cemberut ke arah titik biru | Benar mereka mau ninggalin kamu? | salah tafsir: "diputusin pelan-pelan" (lucu, lelucon terakhir) | 3 |
| 5 | 31,5–41 | close-up piringan emas, satu-satunya tanpa tuas; teks "55 BAHASA" | Salam bahasa Indonesia isinya apa? | benda yang tak bisa dimatikan | 3 |
| 6 | 41–46,5 | kamu memancarkan sinyal kecil tiap hari ke kegelapan, tanpa balasan yang terlihat | Masih ada yang dengar? | pilihanmu: tetap kirim kabar | 4 |
| 7 | 46,5–57 | balon katamu jadi "1010 1010"; teks layar "NOV 2023"; tuas RADIO bergetar | Sekarang mereka pergi? | suaramu rusak; alasan sempurna untuk ditinggal | 5 |
| 8 | 57–64 | **hening 2 dtk**; satu kedip kecil dari Bumi menyentuh kepalamu; ribuan baris kode menyembur keluar | Mereka masih ada? | mereka menyolek; kamu menjawab dengan seluruh ingatan | 5 |
| 9 | 64–76,5 | jendela-jendela kantor menyala malam hari (siluet tanpa wajah); potongan kode terbang balik seperti kunang-kunang; balon katamu jernih | Berhasil? | chip rusak, isi dipindah dari 24 miliar km; lima bulan; mereka tak menutup telepon (**jeda napas lega**) | 4 |
| 10 | 76,5–82 | kilas cepat semua tuas OFF; tiap kali, garis sinyal ke Bumi tetap menyala | — (arti tangga berubah) | dimatikan = dipertahankan | 5 |
| 11 | 82–89 | bar listrik menipis; tinggal tuas RADIO; **hening 1,5 dtk** | Lalu akhirnya? | yang pamit duluan: kamu | 5 |
| 12 | 89–101 | kamu menatap piringan emas; piringan berkilau; kamu menjauh, kecil; teks "18 NOV 2026 · SEHARI CAHAYA DARI RUMAH" | — | kamu memilih kalimat pamit: salam bahasa Indonesia | 4 |

**Cek tabel**
- **Bosan:** tiap baris punya info baru. Baris 4–5 (tegangan 3) dirawat dengan energi berbeda (lelucon) dan loop baru
  (isi salam). Ini zona paling rawan geser.
- **Kurva:** 4-3-4-3-3-4-5-5-**4**-5-5-4. Naik secara umum, dengan satu jeda napas (baris 9, lega) sebelum dua puncak
  twist berantai.
- **Kalimat berikutnya (2 baris terlemah):**
  - Baris 5, alternatif: "Cuma satu yang nggak punya tombol: piringan emas di dadamu. Salam dari Bumi, lima puluh lima
    bahasa. Satu… bahasa Indonesia." Lebih ritmis tapi 3 kata lebih panjang. Ditawarkan di G4.
  - Baris 2, alternatif: "Listrikmu nyusut empat watt tiap tahun. Jadi sesekali, ada yang harus dikorbankan." Lebih
    spesifik, tapi "dikorbankan" terlalu cepat membocorkan arah twist. Ditolak.
- **Ending sepadan?** Ya. Salam lama mendapat arti baru: dulu salam dari Bumi untuk siapa pun di luar sana, sekarang
  salam pamitmu sendiri ke rumah.
- **Cliffhanger palsu:** tidak ada. "Kalau mereka mau ninggalin kamu…" dibayar oleh kejadian nyata (poke, Maret 2024).

**Buku besar loop**
| Loop | Dibuka | Kalimat/visual | Dibayar | Pembayaran |
|---|---|---|---|---|
| utama | dtk 0–31 | b1, b4, b7 ("cara orang mutusin kamu") | dtk 72–82 | b15 "nggak pernah nutup telepon" + b16 "biar suaramu nggak ikut mati" |
| kecil 1 | dtk ±17 | "satu bagian tubuhmu dimatikan" | dtk 19–26 | pemanas, alat |
| kecil 2 | dtk 46–57 | suaramu rusak + "alasan paling gampang" | dtk 59–76 | mereka menyolek, membongkar, memperbaiki |
| tanam panjang | dtk ±38 | "Ada yang bahasa Indonesia." | dtk ±95 | salam = kalimat pamitmu |
| akhir | dtk ±85 | "yang pamit duluan… kamu" | dtk 89–101 | kamu memilih kalimatnya |

Catatan: "isi salam" sengaja tanam panjang (> 15 dtk), bukan loop kecil. Lihat catatan uji sistem §13.

---

## 7. Langkah 5 · Naskah v1 (draf pertama, apa adanya)
```
1  Yang pertama dimatikan: matamu.
2  Tiga puluh empat menit sebelumnya, kamu sempat motret rumah. Cuma setitik.
3  Kamu Voyager satu. Tugasmu: pergi sejauh mungkin, dan nggak pulang.
4  Listrikmu berkurang tiap tahun. Jadi tiap beberapa tahun, satu bagian dari kamu dimatikan.
5  Habis mata, pemanas. Kamu mulai kedinginan.
6  Lalu alat-alatmu. Satu per satu.
7  Kamu kenal pola ini. Dimatiin pelan-pelan, biar nggak kerasa ditinggal.
8  Satu yang nggak bisa dimatikan: piringan emas di dadamu. Dia nggak butuh listrik.
9  Isinya salam dari Bumi. Ada satu dalam bahasa Indonesia. Kamu belum pernah dengar.
10 Lalu tahun dua ribu dua puluh tiga, suaramu sendiri rusak.
11 Tiap hari kamu kirim kabar. Yang sampai cuma satu-nol, satu-nol. Berbulan-bulan.
12 Kalau mereka mau ninggalin kamu… ini alasan paling gampang.
13 [jeda 2s]
14 Lima bulan, mereka baca ingatanmu baris demi baris. Nemu satu chip rusak.
15 Terus isi kepalamu dipindah, sepotong-sepotong, dari jarak dua puluh empat miliar kilometer.
16 Kamu ngomong lagi. Mereka nggak pernah nutup telepon.
17 Semua yang dimatikan itu… bukan buat ninggalin kamu. Biar suaramu nggak ikut mati.
18 Tahun ini, mereka matiin satu alat lagi. Sekarang kamu tahu artinya.
19 Tapi listrikmu tetap turun. Suatu hari, yang pamit duluan… kamu.
20 [jeda 1.5s]
21 Untung, salamnya udah kamu bawa dari awal.
22 Selamat malam, hadirin sekalian. Selamat berpisah… dan sampai bertemu lagi.
```
**198 kata** → ±99–113 dtk bicara + 3,5 dtk jeda = **±103–117 dtk** (melewati target ≤ 105).

---

## 8. Langkah 6 · Edit tanpa ampun (modul 14, T1–T11 pada v1)
- **T1 cerita ulang:** lolos ("Voyager dikira ditinggal, ternyata dijaga, suatu hari dia yang pamit"), tapi tanpa
  tindakan "kamu".
- **T2 hapus baris:**
  - b9 "Kamu belum pernah dengar" tidak berfungsi.
  - b8 "Dia nggak butuh listrik" menjelaskan.
  - b18 "Tahun ini, mereka matiin satu alat lagi. Sekarang kamu tahu artinya." menjelaskan twist untuk kedua kalinya.
- **T3 / red flag 3: "kamu" pasif.** Semua kejadian menimpa "kamu". b11 "Tiap hari kamu kirim kabar" tidak dibingkai
  sebagai pilihan. Di penyelamatan (b14–b15), "kamu" hanya objek.
- **T4 keadilan twist:**
  - Tanam: lolos (b4 alasan listrik, b7 salah tafsir).
  - **Butir 6 gagal:** b17 lalu b18 menjelaskan twist dua kali.
  - b17 terlalu panjang (dua kalimat + elipsis).
- **T5 fakta:**
  - **b14 salah urut:** memori baru terbaca lewat perintah "poke" pada Maret 2024. "Lima bulan" adalah total gangguan
    (14 Nov 2023 → 20 Apr 2024), bukan lama membaca.
  - "baris demi baris" dramatisasi berlebih.
  - b10 "tahun dua ribu dua puluh tiga" benar, tapi lebih hemat sebagai teks layar.
- **T6 siapa-tahu-apa:** narator berjalan bersama "kamu" (kala kini). b7 adalah tafsir "kamu" (gaya tidak langsung
  bebas) yang dikoreksi di b17. Narator tidak menyatakan hal salah tentang dunia.
- **T7 cringe:** b21 "Untung," = lelucon ringan di zona haru (modul 10 §F) → buang.
- **T8 jejak generik:** "Lalu" (b6, b10) + "Terus" (b15) = sambungan episodik, bukan TAPI/MAKA.
- **T9 baca keras:**
  - Durasi kelebihan.
  - Uji TTS untuk "Voyager satu", "chip", "satu-nol, satu-nol", "nyolek".
- **T10 visual:** lolos. Tangga tuas = bahasa visual tunggal, terbaca tanpa suara.
- **T11 policy:**
  - Bersih: tanpa agama, gore, atau jumpscare.
  - Tim di Bumi = "mereka", siluet tanpa wajah, tidak ada tokoh nyata.
  - NASA tidak disebut dan tidak disindir.
  - "Pamit" = mesin yang berhenti bicara, bukan kematian manusia.
- **Opening:** kuat. "Matamu" adalah kata pukulan di posisi terakhir.

### Diff v1 → v2
| v1 | Masalah | v2 |
|---|---|---|
| b4 (13 kata) | panjang | "Listrikmu turun tiap tahun. Jadi sesekali, satu bagian tubuhmu dimatikan." (10) |
| b6 "Satu per satu." | ritme datar | "Satu. Satu." (dua ketukan = dua tuas OFF) |
| b7 "Dimatiin pelan-pelan, biar nggak kerasa ditinggal." | menjelaskan | "Cara orang mutusin kamu… tanpa ngomong." (relatable, menyetir tafsir yang salah) |
| b8–b9 | dua kalimat tak berfungsi | "Yang nggak bisa dimatikan cuma piringan emas di dadamu. Isinya salam dari Bumi. Ada yang bahasa Indonesia." |
| — | "kamu" pasif | **+** "Kamu bisa ngambek. Tapi tiap hari, kamu tetap kirim kabar." |
| b10–b11 (21 kata) | "Lalu", tahun dibacakan | "Sampai suaramu sendiri rusak. Yang diterima rumah cuma satu-nol, satu-nol." (tahun → teks layar) |
| b14–b15 | fakta salah urut; "kamu" objek | "Mereka nyolek kamu. Kamu jawab… pakai seluruh isi kepalamu." + "Ingatanmu dibongkar. Ketemu satu chip rusak. Isinya dipindah sepotong-sepotong, dari dua puluh empat miliar kilometer." |
| b16 | — | "**Lima bulan.** Mereka nggak pernah nutup telepon." (durasi di tempat yang benar) |
| b17 | dua kalimat + elipsis | "Yang mereka matiin itu bagian-bagianmu. Biar suaramu nggak ikut mati." |
| b18 | twist dua kali | **dibuang** (log darling) |
| b21 "Untung, …" | lelucon di zona haru | "Salamnya udah kamu bawa dari awal." |

**Kata:** 198 → **168** (−15%).

---

## 9. Naskah v3 (final kandidat untuk G4)
v2 sama dengan tabel ini, **kecuali b19** (lihat §10: putaran revisi tambahan karena v2 = 7,9).

| # | Narasi | Fungsi | Visual |
|---|---|---|---|
| b1 | Yang pertama dimatikan: matamu. | **hook** (taruhan + janji tangga "pertama") | frame 0 sudah bergerak: kamu (wahana chibi, mata besar, syal merah, piringan emas di dada) melayang di hitam; tuas **KAMERA** di badanmu bergeser ke **OFF** (klik pelan); dua mata padam bergantian; teks kecil "14 FEB 1990". VO mulai ≤ 0,3 dtk |
| b2 | Tiga puluh empat menit sebelumnya, kamu sempat motret rumah. Cuma setitik. | fakta + taruhan "rumah" | kilas: berkas cahaya, satu titik biru pucat; potret itu tersimpan sebagai polaroid di dadamu |
| b3 | Kamu Voyager satu. Tugasmu: pergi sejauh mungkin, dan nggak pulang. | identitas + premis (kalimat tugas lama yang terbukti, K1) | peluncuran 1977 secepat kilat; Bumi mengecil di belakangmu |
| b4 | Listrikmu turun tiap tahun. Jadi sesekali, satu bagian tubuhmu dimatikan. | **ATURAN** (fakta) + TANAM 1 (alasan listrik) | panel tuas di badanmu: KAMERA ✕ · PEMANAS · ALAT ×10 · RADIO; bar listrik turun sedikit |
| b5 | Habis mata, pemanas. Kamu mulai kedinginan. | anak tangga 1 | tuas PEMANAS → OFF; embun beku merambat di syalmu; kamu menggigil |
| b6 | Lalu alat-alatmu. Satu. Satu. | anak tangga 2 | dua tuas alat → OFF tepat di kata "Satu", lalu montase cepat tuas lain |
| b7 | Kamu kenal pola ini. Cara orang mutusin kamu… tanpa ngomong. | **salah tafsir disetir** (TANAM 2) + lelucon terakhir (dtk ±30) | kamu cemberut melirik titik biru; ekspresi "aku tahu ini ke mana" |
| b8 | Yang nggak bisa dimatikan cuma piringan emas di dadamu. Isinya salam dari Bumi. Ada yang bahasa Indonesia. | TANAM 3 (piringan) + tanam panjang (isi salam) | close-up piringan emas; tidak ada tuas di sana; teks "55 BAHASA"; satu label kecil "INDONESIA" berkilau |
| b9 | Kamu bisa ngambek. Tapi tiap hari, kamu tetap kirim kabar. | **pilihan 1** (aktif) + TANAM 4 | kamu memancarkan garis sinyal tipis ke arah titik biru; hari berganti (angka hari di pojok); tidak ada balasan yang terlihat |
| b10 | Sampai suaramu sendiri rusak. Yang diterima rumah cuma satu-nol, satu-nol. | anak tangga 3 (paling personal) | teks layar "NOV 2023"; balon katamu berubah "1010 1010"; di Bumi, layar menampilkan pola sama |
| b11 | Kalau mereka mau ninggalin kamu, ini alasan paling gampang. | taruhan puncak (peluang buruk) | kamu mengecil di hamparan hitam; tuas RADIO bergetar |
| b12 | [jeda 2s] | hening; musik berhenti + low hit (titik belok) | sunyi; lalu satu kedip kecil datang dari arah Bumi |
| b13 | Mereka nyolek kamu. Kamu jawab… pakai seluruh isi kepalamu. | **PIVOT** + **aksi "kamu"** (fakta: perintah "poke" → isi memori terkirim) | kedip menyentuh kepalamu; dari kepalamu menyembur ribuan baris kode ke arah Bumi |
| b14 | Ingatanmu dibongkar. Ketemu satu chip rusak. Isinya dipindah sepotong-sepotong, dari dua puluh empat miliar kilometer. | **REVEAL 1** (fakta) | di Bumi: jendela kantor menyala tengah malam, siluet kecil tanpa wajah; satu chip menyala merah di peta ingatanmu; potongan kode terbang balik seperti kunang-kunang |
| b15 | Lima bulan. Mereka nggak pernah nutup telepon. | jawab loop kecil 2 (jeda napas lega) | balon katamu jernih lagi; titik biru berkedip membalas |
| b16 | Yang mereka matiin itu bagian-bagianmu. Biar suaramu nggak ikut mati. | **TWIST arti** (membalik b1–b7) | kilas cepat semua tuas OFF; tiap kali tuas turun, garis sinyal ke Bumi tetap menyala, malah makin terang |
| b17 | Tapi listrikmu tetap turun. Suatu hari, yang pamit duluan… kamu. | **REVEAL 2** (lahir dari reveal 1; harga terakhir) | bar listrik hampir habis; tinggal satu tuas: RADIO |
| b18 | [jeda 1.5s] | hening | kamu menunduk menatap piringan emas di dadamu |
| b19 | Dan kamu udah tahu mau pamit pakai kalimat apa. | **pilihan akhir** (want × need bertemu) | piringan emas berkilau; label "INDONESIA" menyala |
| b20 | Selamat malam, hadirin sekalian. Selamat berpisah… dan sampai bertemu lagi. | **ENDING** (bookend lama, arti baru: kini kamu yang pamit) | kamu menjauh, makin kecil; teks layar kecil "18 NOV 2026 · SEHARI CAHAYA DARI RUMAH"; fade. CTA (opsional) hanya teks di kartu penutup |

**Jumlah kata:** 171 (dihitung otomatis; kata ulang bertanda hubung = 1).
**Estimasi durasi:** 171 ÷ 1,75–2,0 = 86–98 dtk bicara + 3,5 dtk jeda + ±1 dtk tahan akhir = **±90–102 dtk**.
Reveal 1 di dtk ±59–76, twist arti di dtk ±77–82, reveal 2 di dtk ±82–87 (peta 90–120 dtk, modul 09 §4.3).

**Lembar fakta dunia (T5):**
- aturan: listrik turun → bagian dimatikan (b4);
- tangga: mata (b1) → pemanas (b5) → alat (b6) → suara rusak (b10);
- benda tanpa tombol: piringan emas (b8);
- waktu: 1977 (b3) → 1990 (b1) → Nov 2023 (b10) → lima bulan (b15) → 2026 (teks b20);
- jarak: 24 miliar km saat perbaikan (b14), sehari cahaya sekarang (teks b20).

---

## 10. Langkah 7 · Skor (`engine/scoring.md`)

**v1**
| Hook | Orig | Penasaran | Jelas | Konflik | Eskalasi | Emosi | Twist | Payoff | Ulang | Visual | Indonesia | Overall |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 8 (b1–b2) | 7 | 7 | 7 | **5** | 7 | 7 | 7 | 7 | 6 | 8 (b1, b5–b6) | 7 | **6,9** · terendah 5 |

Konflik 5 = revisi wajib ("kamu" pasif, red flag 3).

**v2** (setelah diff §8)
| Hook | Orig | Penasaran | Jelas | Konflik | Eskalasi | Emosi | Twist | Payoff | Ulang | Visual | Indonesia | Overall |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 8 (b1–b2) | 8 (b7, b13, b16–b17) | 8 (b1, b4, b11 → b15–b16) | 8 (b3–b4, b16) | 7 | 8 (b1 → b5 → b6 → b10 → b17) | 8 (b12–b15) | 8 (b4, b7, b9 → b16) | 8 (b8 → b20) | 8 (b1, b7, b8) | 8 (b1, b5–b6, b13–b14) | 8 (b7, b15, b20) | **7,9** · terendah 7 |

7,9 < 8 → **putaran revisi tambahan 1**. Kelemahan: di klimaks "kamu" tidak memilih apa-apa. b19 v2 ("Salamnya udah
kamu bawa dari awal.") hanya menyatakan kepemilikan. Want ("tetap didengar") dan need ("pamit dengan baik") belum
bertabrakan dalam satu tindakan (modul 07 P6).

**Diff v2 → v3**
| v2 | Masalah | v3 |
|---|---|---|
| b19 "Salamnya udah kamu bawa dari awal." | pasif; tidak ada pilihan di klimaks | "**Dan kamu udah tahu mau pamit pakai kalimat apa.**" (kamu yang memilih kalimat terakhirmu; salam jadi keputusan, bukan barang bawaan) |

168 → 171 kata.

**v3 (final)**
| Hook | Orig | Penasaran | Jelas | Konflik | Eskalasi | Emosi | Twist | Payoff | Ulang | Visual | Indonesia | Overall |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 8 (b1–b2) | 8 (b7, b13, b16–b17) | 8 (b1, b4, b11 → b15–b16) | 8 (b3–b4, b16) | 8 (b9, b11, b13, b17–b19) | 8 (b1 → b5 → b6 → b10 → b17) | 8 (b12–b15) | 8 (b4, b7, b9 → b16) | 8 (b8 → b19–b20) | 8 (b1, b7, b8) | 8 (b1, b5–b6, b13–b14) | 8 (b7, b15, b20) | **8,0** · terendah 8 |

Bukti nilai ≥ 8:
- **Hook (b1–b2):** tuas OFF + mata padam terbaca tanpa suara. Kalimat 4 kata dengan kata pukulan di akhir. b2
  menambah harga: yang terakhir kamu lihat adalah rumah.
- **Orisinalitas (b7, b13, b16–b17):** wahana yang membaca pemadaman sebagai "diputusin", lalu menjawab colekan dengan
  seluruh ingatannya, lalu pembalikan ganda. Sudut ini tidak ada di versi lama maupun cerita Pale Blue Dot yang umum.
- **Penasaran (b1, b4, b11 → b15–b16):** kata "pertama" menjanjikan tangga. "Alasan paling gampang" menahan sampai
  pembalikan.
- **Jelas (b3–b4, b16):** satu kalimat aturan. Twist satu kalimat polos. Tidak ada lore.
- **Konflik (b9, b11, b13, b17–b19):** takut ditinggal vs. tetap mengirim kabar. Suara rusak. Kamu menjawab. Kamu
  memilih kalimat pamit.
- **Eskalasi:** tiap anak tangga lebih personal: mata → hangat tubuh → alat → **suaramu** → **kamu sendiri yang
  pergi**.
- **Emosi (b12–b15):** hening 2 dtk lalu "Lima bulan. Mereka nggak pernah nutup telepon." Ikatan terungkap tanpa kata
  emosi.
- **Twist (b4, b7, b9 → b16):** tanam alasan listrik (verbal), salah tafsir disetir (verbal), kirim kabar tiap hari
  (visual). Lolos uji bisu di b16: tuas turun, garis sinyal tetap nyala. Mengubah arti hook ("yang pertama dimatikan").
- **Payoff (b8 → b19–b20):** salam yang ditanam di dtk ±38 jadi kalimat pamit pilihanmu. Arti baru dari kalimat lama
  yang terbukti.
- **Ulang (b1, b7, b8):** tontonan kedua membaca setiap OFF sebagai penjagaan, "diputusin" sebagai salah paham, label
  "INDONESIA" sejak awal.
- **Visual (b1, b5–b6, b13–b14):** tuas sebagai satu bahasa visual; kode menyembur dan kembali seperti kunang-kunang.
- **Indonesia (b7, b15, b20):** "mutusin tanpa ngomong", "nggak pernah nutup telepon", salam bahasa Indonesia.
  Relatable tanpa slang tempelan.

- **Kelemahan terbesar:** b10–b14 padat fakta teknis (suara rusak, colekan, ingatan, chip) dan bisa terasa seperti
  explainer bagi penonton yang tidak kenal Voyager.
- **Perbaikan yang disarankan:** di G4, uji baca keras b13–b14. Kalau berat, sederhanakan b14 menjadi "Ingatanmu
  dibongkar dari jauh. Yang rusak dipindah, sepotong-sepotong." Biarkan "24 miliar km" pindah ke teks layar.

---

## 11. Fakta & sumber (dicek 2026-11-26)
| Klaim (baris) | Status | Sumber |
|---|---|---|
| Diluncurkan 1977 (b3); sehari cahaya dari Bumi pada 18 Nov 2026; perintah butuh ±24 jam sekali jalan (teks b20) | [TERVERIFIKASI: halaman dibaca] | NASA SVS "How Far Away Is Voyager 1? One Light-Day, Explained": https://svs.gsfc.nasa.gov/15120 · Space.com: https://space.com/space-exploration/voyager/1-light-day-from-earth-nasas-voyager-1-probe-hits-huge-milestone-in-interstellar-space |
| Foto Bumi 14 Feb 1990 pukul 04.48 GMT, 34 menit sebelum kamera dimatikan selamanya; Bumi cuma setitik (b1–b2) | [TERVERIFIKASI] | NASA Science, "Voyager 1's Pale Blue Dot": https://science.nasa.gov/mission/voyager/voyager-1s-pale-blue-dot · NASA, "10 things you might not know…": https://science.nasa.gov/earth/10-things-you-might-not-know-about-voyagers-famous-pale-blue-dot-photo/ |
| "Yang **pertama** dimatikan: matamu" (b1). Tahun 1990 beberapa instrumen dimatikan bersamaan untuk hemat energi; instrumen plasma rusak 1980, dimatikan 2007 | [RISET: via ringkasan; "pertama" = **pemadatan**] | JPL, "NASA turns off two Voyager science instruments to extend mission": https://www.jpl.nasa.gov/news/nasa-turns-off-two-voyager-science-instruments-to-extend-mission/ |
| Listrik turun ±4 W/tahun; pemanas & instrumen dimatikan bertahap agar tetap beroperasi; LECP dimatikan 17 Apr 2026; tinggal dua instrumen (b4–b6, b16) | [TERVERIFIKASI: halaman dibaca] | NASA Science, 17 Apr 2026, "NASA Shuts Off Instrument on Voyager 1 to Keep Spacecraft Operating": https://science.nasa.gov/blogs/voyager/2026/04/17/nasa-shuts-off-instrument-on-voyager-1-to-keep-spacecraft-operating/ |
| Pemanas instrumen mulai dimatikan ±41 tahun sesudah peluncuran (urutan "habis mata, pemanas", b5) | [RISET: via ringkasan pencarian] | JPL (idem "turns off two instruments") |
| Kontak terjadwal hampir harian lewat Deep Space Network (mis. 18 & 19 Okt 2026, berjarak 24 jam) (b9 "tiap hari") | [TERVERIFIKASI; disederhanakan] | NASA Science, 29 Okt 2026: https://science.nasa.gov/blogs/voyager/2026/10/29/nasas-voyager-1-conserves-power-resolves-brief-communications-pause/ |
| Sejak 14 Nov 2023 data tak terbaca; pola biner berulang (b10) | [TERVERIFIKASI tanggal; pola biner via ringkasan] | JPL, "NASA's Voyager 1 Resumes Sending Engineering Updates to Earth": https://www.jpl.nasa.gov/news/nasas-voyager-1-resumes-sending-engineering-updates-to-earth · Smithsonian: https://www.smithsonianmag.com/smart-news/nasas-voyager-1-is-glitching-sending-nonsense-from-interstellar-space-180983448/ |
| Perintah "poke" 1 Mar 2024 → Voyager mengirim isi seluruh memori FDS (diterima 3 Mar, terbaca 10 Mar) (b13) | [RISET: via ringkasan, konsisten di banyak media] | NASA Science, 15 Mar 2024: https://science.nasa.gov/blogs/voyager/2024/03/15/nasa-engineers-make-progress-toward-understanding-voyager-1-issue |
| Satu chip memori rusak; kode dipecah & dipindah ke beberapa lokasi; data teknik kembali 20 Apr 2024; jarak 24 miliar km (b14) | [TERVERIFIKASI: halaman dibaca] | JPL (idem "Resumes Sending…") |
| "Lima bulan" (b15) = 14 Nov 2023 → 20 Apr 2024 | [TERVERIFIKASI: hitungan] | JPL (idem) |
| "Suatu hari, yang pamit duluan… kamu" (b17): listrik terus turun; NASA tidak memberi tanggal akhir (Okt 2026: pertukaran "Big Bang" memperpanjang umur instrumen) | [INTERPRETASI dari fakta 4 W/tahun] | NASA Science 17 Apr & 29 Okt 2026 (idem) |
| Salam bahasa Indonesia di Golden Record: "Selamat malam hadirin sekalian, selamat berpisah dan sampai bertemu lagi di lain waktu"; 55 bahasa (b8, b20; naskah memendekkan) | [TERVERIFIKASI] | NASA, "Greetings to the Universe in 55 Different Languages": https://science.nasa.gov/mission/voyager/golden-record-contents/greetings/ |

**Dramatisasi yang wajib ditulis di deskripsi:**
- "Kamu sempat motret rumah": foto itu dibuat atas perintah tim.
- "Kamu bisa ngambek": personifikasi.
- "Kamu jawab pakai seluruh isi kepalamu": kiasan dari isi memori yang terkirim setelah perintah "poke".
- "Kamu memilih kalimat pamit": piringan emas tidak dipancarkan ke Bumi; ini dramatisasi.
- Tim di Bumi digambarkan sebagai siluet tanpa nama.
- Rekaman asli salam tidak dipakai; salam dibacakan narator kita.

---

## 12. Langkah 8 · Paket untuk G4

### Naskah final (v3), siap dipoles user
```
Yang pertama dimatikan: matamu.
Tiga puluh empat menit sebelumnya, kamu sempat motret rumah. Cuma setitik.
Kamu Voyager satu. Tugasmu: pergi sejauh mungkin, dan nggak pulang.
Listrikmu turun tiap tahun. Jadi sesekali, satu bagian tubuhmu dimatikan.
Habis mata, pemanas. Kamu mulai kedinginan.
Lalu alat-alatmu. Satu. Satu.
Kamu kenal pola ini. Cara orang mutusin kamu… tanpa ngomong.
Yang nggak bisa dimatikan cuma piringan emas di dadamu. Isinya salam dari Bumi. Ada yang bahasa Indonesia.
Kamu bisa ngambek. Tapi tiap hari, kamu tetap kirim kabar.
Sampai suaramu sendiri rusak. Yang diterima rumah cuma satu-nol, satu-nol.
Kalau mereka mau ninggalin kamu, ini alasan paling gampang.
[jeda 2s]
Mereka nyolek kamu. Kamu jawab… pakai seluruh isi kepalamu.
Ingatanmu dibongkar. Ketemu satu chip rusak. Isinya dipindah sepotong-sepotong, dari dua puluh empat miliar kilometer.
Lima bulan. Mereka nggak pernah nutup telepon.
Yang mereka matiin itu bagian-bagianmu. Biar suaramu nggak ikut mati.
Tapi listrikmu tetap turun. Suatu hari, yang pamit duluan… kamu.
[jeda 1.5s]
Dan kamu udah tahu mau pamit pakai kalimat apa.
Selamat malam, hadirin sekalian. Selamat berpisah… dan sampai bertemu lagi.
[TEKS LAYAR: 14 FEB 1990 (b1) · NOV 2023 (b10) · 18 NOV 2026 · SEHARI CAHAYA DARI RUMAH (b20)]
```
171 kata · ±90–102 dtk · satu narator · tanpa Panitia di narasi.

### Tiga titik yang paling diragukan
1. **Kepadatan fakta di b10–b14.** Suara rusak, colekan, ingatan, chip, 24 miliar km dalam ±25 dtk. Bila terasa
   explainer saat dibaca keras, pakai versi ringan b14 (§10) dan pindahkan jarak ke teks layar.
2. **Personifikasi vs. akurasi.** "Kamu sempat motret", "kamu jawab pakai seluruh isi kepalamu", dan "kamu tahu mau
   pamit pakai kalimat apa" adalah dramatisasi (lihat §11). Ini perlu persetujuan user, terutama b19 yang paling jauh
   dari fakta. Selain itu, "yang **pertama** dimatikan" adalah pemadatan dari pemadaman 1990.
3. **Nada b7 dan umur fakta.**
   - "Cara orang mutusin kamu… tanpa ngomong" relatable untuk 15–35, tapi bisa terasa terlalu ringan untuk wahana yang
     sedang sekarat. Butuh telinga user untuk delivery (datar, sedikit getir).
   - Status Voyager berubah cepat: Okt 2026 sempat hilang kontak dua hari, April 2026 instrumen dimatikan. **Cek ulang
     semua fakta H-1 sebelum upload.**
   - Durasi ±90–102 dtk dekat batas atas. Kandidat potong pertama: b2.

### Tiga opsi judul (bentuk berbeda)
1. **Pernyataan situasi:** "Kamu Voyager 1. Mereka Mematikanmu Satu-satu." (45 karakter)
2. **Pertanyaan (jawabannya hanya ada di cerita):** "Kalau Kamu Dimatikan Satu-satu, Masih Ada yang Nungguin?"
3. **Kontradiksi:** "Kamu Nggak Pernah Pulang. Tapi Salam Pamitmu Bahasa Indonesia."

Catatan: tidak ada judul yang membocorkan twist ("dimatikan supaya tetap hidup"), dan tidak ada judul yang sama
dengan kalimat pertama.

### Konsep cover
Wahana chibi melayang di hitam pekat:
- kepala piringan antena, mata besar dengan **satu mata padam**, syal merah, piringan emas di dada;
- di sampingnya, tuas besar bertuliskan **OFF** setengah tertarik;
- di pojok bawah, Bumi sebagai satu titik biru kecil.

Teks ≤ 5 kata: **"SATU-SATU DIMATIKAN"**. Kontras: hitam + kuning tuas + merah syal + emas piringan. Twist tidak
dibocorkan.

### Dibanding versi lama (Voyager 1)
| | Versi lama | Versi baru | Kenapa |
|---|---|---|---|
| Pembuka | kalimat aturan Panitia 6 dtk + "Kamu jadi wahana antariksa" | tuas OFF di frame 0 + "Yang pertama dimatikan: matamu." | lessons #7–#8, H-04 |
| Mesin | perjalanan + satu pilihan (menoleh) | **takut ditinggal** → dijaga → kamu yang pamit | brief konsep "abandoned"; H-03 |
| Struktur | tanya → taruhan → belok → pilihan → jawab | eskalasi aturan + twist berantai | variasi struktur; beda dari konsep A |
| Belokan | memo Darto "kamera dimatikan" (suara kedua) | kejadian nyata 2023–2024 (poke, chip, lima bulan) | satu narator; twist lahir dari dunia nyata |
| "Kamu" | sekali memilih (menoleh) | tetap kirim kabar, menjawab colekan, memilih kalimat pamit | lessons #3; modul 07 P6 |
| Tengah | montase Jupiter, Saturnus, kembaran | tangga tuas: mata → pemanas → alat → suara | lessons #4 |
| Hikmah | "kamu bawa rumah ke mana-mana" (nasihat) | tidak ada; makna lewat pembalikan | modul 08 prinsip 10 |
| Akhir | salam + CTA Darto | salam sebagai pilihan pamitmu; CTA hanya teks | lessons #6 |
| **Dipertahankan** | | kalimat tugas "pergi sejauh mungkin, dan nggak pulang"; 34 menit + rumah setitik; salam bahasa Indonesia sebagai kalimat terakhir; rasa pahit-manis + kagum; momentum sehari cahaya (kini teks layar) | inti yang terbukti (K1–K5) |
| **Dibuang** | | Voyager 2, Jupiter/Saturnus, gema pidato Pale Blue Dot, Panitia & Darto | memangkas momen (≤ 10–14) dan menghindari kalimat turunan |

### Log darling (dibuang, bisa dikembalikan di G4)
- "Tahun ini, mereka matiin satu alat lagi. Sekarang kamu tahu artinya." (v1 b18): pembalikan yang indah, tapi
  menjelaskan twist dua kali. Bisa dipakai bila b16 dipotong.
- "Untung, salamnya udah kamu bawa dari awal." (v1 b21): lelucon di zona haru.
- Fakta cadangan (belum dipakai, sumber JPL Mei 2025): pendorong utama yang dianggap mati sejak 2004 berhasil
  dihidupkan lagi. Kandidat anak tangga "mereka masih berjuang" bila user ingin versi 120 dtk.
  https://www.jpl.nasa.gov/news/nasas-voyager-1-revives-backup-thrusters-before-command-pause/

**Gerbang:** naskah ini **belum dikunci**. VO tidak dibuat sebelum user memoles dan mengunci (G4).

---

## 13. Catatan uji sistem (temuan untuk perbaikan engine)
1. **Loop kecil "≤ +15 dtk" (modul 05 §6.3) vs. tanam panjang.** Salam bahasa Indonesia dibuka di dtk ±38 dan dibayar
   di dtk ±95. Buku besar loop perlu kolom terpisah untuk **tanam** agar tidak terbaca sebagai pelanggaran.
2. **Protagonis aktif untuk benda nyata yang tidak bisa memilih.** Voyager tidak punya kehendak. Engine perlu pedoman
   dramatisasi: pilihan boleh dipersonifikasi asal dicatat di deskripsi. Ini juga dibutuhkan untuk kunang-kunang,
   meteor, dan sejenisnya.
3. **Fakta yang hidup.** Topik dengan status yang berubah mingguan (Voyager) butuh langkah "cek ulang fakta H-1 upload"
   di engine (Langkah 8/9). Saat ini aturan fakta hanya meminta tanggal cek.
4. **Rubrik bekerja sebagai rem.** v2 tertahan di 7,9 karena satu kriteria (konflik). Putaran tambahan memperbaiki satu
   kalimat yang tepat sasaran tanpa membengkakkan durasi (+3 kata).
