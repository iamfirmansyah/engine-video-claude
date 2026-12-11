# 13 — Narasi & Tempo: bahasa Indonesia lisan, satu narator

> Modul Story Intelligence System · ditulis 2026-11-26 · sumber web dicek **2026-11-26**.
> Status: **masukan riset, bukan keputusan.** Pasangan modul: 11 (register & natural vs. terjemahan), 05 (hook),
> 09 (twist), 14 (quality control).

**Label:** [RESMI] dokumen resmi · [TERVERIFIKASI] diukur/dicek langsung (data episode kita) · [RISET] penelitian ·
[BENCHMARK] angka industri · [INTERPRETASI] tafsiran · [HIPOTESIS] belum diuji.

---

## Definisi

- **Tempo narasi** = berapa banyak bahasa yang diucapkan per detik. Kita ukur dua cara:
  - **kata/dtk keseluruhan** = jumlah kata ÷ (detik kata terakhir − detik kata pertama), termasuk semua jeda;
  - **suku kata/dtk** = pembanding lintas bahasa (bahasa Indonesia ±2,2 suku kata per kata).
- **Pacing** = distribusi **informasi** dan **emosi** sepanjang waktu: kapan informasi baru masuk, kapan diam,
  kapan cepat, kapan lambat.
- **Jeda** = diam yang disengaja. Di pipeline kita: tanda baca di dalam satu potongan VO, atau tag `[jeda Xs]` yang
  memecah request VO (`docs/production/panduan-vo-elevenlabs.md`).
- **Kepadatan informasi** = berapa "hal baru" (fakta, belokan, gambar baru) per detik.
- **Satu narator** = semua suara cerita keluar dari George (D-082, menggantikan D-078). Tidak ada dialog
  multi-suara.

---

## Prinsip inti

1. **Tempo normal orang Indonesia ≈ 1,7–2,0 kata/dtk.** Penelitian di Surakarta (63 orang dewasa, 20–55 thn)
   melaporkan rata-rata kelompok **104–119 kata/menit** (≈ 1,74–1,98 kata/dtk) dan **225–259 suku kata/menit**
   (≈ 3,8–4,3 suku kata/dtk); nilai tertinggi 149 kata/menit (≈ 2,5 kata/dtk). [RISET: Aliyah dkk. 2024; satu kota,
   jenis tugas bicara belum saya baca di naskah lengkap]
2. **Narator AI kita sudah berada di tempo itu.** Diukur dari `words.json` 28 episode: **1,19–1,95 kata/dtk,
   median 1,75** (≈ 3,6–4,4 suku kata/dtk; ±2,2 suku kata/kata). [TERVERIFIKASI] Jadi George terdengar "normal",
   bukan lambat.
3. **Tabel target kata di `rules-produksi.md` (±2,2–2,6 kata/dtk) lebih cepat dari data kita dan data riset.**
   Naskah "1 menit = ±150 kata" dibacakan George jadi **±86 dtk**, bukan 60. [TERVERIFIKASI: hitungan] Ini
   **konflik dokumen** — dicatat di sini, tidak diselesaikan sepihak; perlu masuk `docs/open-questions.md` lewat
   user. [INTERPRETASI]
4. **Kalimat lisan pendek, tapi bervariasi.** Naskah kita yang sudah jadi: median **5 kata per kalimat**, 90%
   kalimat ≤ 10 kata. [TERVERIFIKASI] Kalimat pendek bukan masalah; **keseragaman** yang masalah.
5. **Satu ide per kalimat, satu gambar per kalimat.** Penonton tidak bisa "membaca ulang" audio. Kalimat yang
   memuat informasi kunci (aturan dunia, twist) ≤ 10–12 kata. [INTERPRETASI]
6. **Diam adalah ketukan, tapi bukan sihir.** Studi penampilan lelucon tidak menemukan jeda khusus sebelum
   punchline maupun perubahan kecepatan bicara. [RISET: Attardo & Pickering 2011] Di video yang diedit, kekuatan
   punchline datang dari **posisi kata** (paling akhir) dan **potongan gambar/reaksi**, bukan dari diam itu sendiri.
   [INTERPRETASI]
7. **Twist = kata terakhir yang diucapkan** (D-079). Kata paling penting di akhir kalimat; kalimat paling penting
   di akhir video.
8. **Jangan menarasikan yang sudah terlihat** (`rules-produksi.md`). Narasi memberi makna, gambar memberi bukti.
9. **Bahasa lisan, bukan terjemahan.** Tabel lengkap di modul 11; modul ini menambahkan sisi **telinga**: urutan
   kata, panjang frasa sebelum kata kerja, dan angka.

---

## Penjelasan psikologis

- **Audio itu linear.** Pembaca bisa mundur; pendengar tidak. Informasi yang terlewat = kebingungan, dan di feed
  kebingungan = geser. Kalimat pendek dengan kata kerja di depan mengurangi beban "menahan" kata di kepala sambil
  menunggu inti kalimat. [INTERPRETASI]
- **Ritme membangun harapan; memutus ritme membuat tekanan.** Tiga kalimat pendek sejajar membentuk pola; kalimat
  keempat yang berbeda (lebih pendek atau lebih panjang) terasa sebagai belokan. Contoh nyata kita: "Kamu yang bayar
  listrik. Kamu yang duduk di ujung meja. Kamu yang tanda tangan rapor adikmu." lalu hening 1,1 dtk. [TERVERIFIKASI:
  timing] [INTERPRETASI: efeknya]
- **Diam memindahkan perhatian ke gambar.** Saat narator berhenti, mata penonton bekerja. Diam yang tidak diisi gerak
  visual terasa seperti video macet. [INTERPRETASI]
- **Membaca dan mendengar berebut perhatian.** Teks layar panjang + narasi bersamaan = salah satunya kalah. Standar
  subtitle dewasa bahasa Indonesia: maksimal **17 karakter/dtk**, 42 karakter/baris, 2 baris. [RESMI: Netflix
  Indonesian Timed Text Style Guide — standar industri subtitle, bukan aturan platform Shorts]
- **Kepadatan di awal menentukan "paham atau pergi".** Di dtk 0–3 penonton harus menangkap satu hal saja. Data kita:
  3 video yang naik mengucapkan **12–13 kata di 8 dtk pertama**; 5 dari 7 video yang tidak naik mengucapkan 15–20
  kata (satu 14 kata). [TERVERIFIKASI: hitungan] Tapi ada pengecualian (Tama: 8 kata, tidak naik), n sangat kecil,
  dan distribusi belum dipisahkan → **[HIPOTESIS]**, bukan aturan.

---

## Penerapan praktis

### A. Kalkulator durasi (tempo George ±1,75 kata/dtk, termasuk jeda bawaan)

| Target durasi | Kata (tengah) | Rentang aman (1,6–1,9 kata/dtk) | Catatan |
|---|---|---|---|
| 60 dtk | ±105 | 95–115 | batas bawah format kita |
| 75 dtk | ±130 | 120–140 | |
| 90 dtk | ±160 | 145–170 | |
| 105 dtk | ±185 | 170–200 | Pengganti: 165 kata = 103 dtk (banyak hening) |
| 120 dtk | ±210 | 190–230 | batas atas D-053 |

- **Kurangi 2 kata untuk setiap 1 dtk hening yang disengaja** (mis. tiga hening 2 dtk = −12 kata). [INTERPRETASI]
- Rumus cepat: `durasi ≈ kata ÷ 1,75 + total [jeda] tambahan`.
- Hitung ulang dari `words.json` setelah VO jadi; jangan percaya tabel kata mana pun sebelum audio nyata ada
  (aturan storyboard: sinkron ke audio nyata).

### B. Panjang kalimat & ritme

| Jenis kalimat | Panjang | Fungsi | Contoh (milik kita) |
|---|---|---|---|
| Pukulan | 1–3 kata | penegasan, reveal, punchline | "Abu-abu." / "Kamu." / "Berwarna." |
| Pendek | 4–7 kata | default bercerita | "Malam itu kamu buka album lama." |
| Sedang | 8–12 kata | aturan dunia, sebab-akibat | "Kalau seseorang pergi, penggantinya maju satu langkah." |
| Panjang (jarang) | 13–16 kata | daftar yang menggelinding, membangun ke puncak | — maksimal 1–2 per episode |

**Aturan ritme:**
- Jangan lebih dari **3 kalimat berpanjang sama berturut-turut** kecuali sengaja membuat pola (anafora).
- Setelah kalimat paling panjang di satu bagian, beri kalimat pukulan.
- Kalimat > 16 kata → pecah. Kalimat dengan dua "yang" bertingkat → pecah.
- Rentang `rules-produksi.md` (8–15 kata) lebih panjang dari praktik kita yang berhasil (median 5); anggap 8–15
  sebagai **batas atas**, bukan target. [INTERPRETASI]

### C. Jeda sebagai ketukan (perilaku pipeline kita) [TERVERIFIKASI: diukur dari 28 `words.json`]

| Cara menulis | Hold yang dihasilkan | Pakai untuk |
|---|---|---|
| Koma / titik dua | ±0,45 dtk | napas di dalam kalimat |
| Titik, tanda tanya | ±0,6 dtk | antar kalimat (default) |
| Elipsis "…" | ±0,6 dtk — **sama dengan titik** | nada menggantung; **bukan** cara membuat jeda panjang |
| Pergantian potongan VO | median ±0,5 dtk | pergantian adegan biasa |
| `[jeda 1s]`–`[jeda 1.5s]` | sesuai tag | ketukan sebelum kata kunci/reveal |
| `[jeda 2s]`–`[jeda 2.5s]` | sesuai tag | belokan besar; visual **harus bergerak** |
| `[jeda 3s]`–`[jeda 4s]` | sesuai tag | maksimal **1× per episode**, puncak emosi, ada aksi visual yang bercerita |

Catatan metode: jeda di dalam satu potongan VO "tersembunyi" di durasi kata (timing per karakter), jadi diukur
sebagai tambahan durasi kata setelah tanda baca. Angkanya perkiraan. [TERVERIFIKASI + catatan metode]

**Aturan jeda:**
- **Tidak ada hening > 1 dtk di 10 dtk pertama.** Di awal, diam = peluang untuk geser. [HIPOTESIS]
- Hening panjang harus **diisi**: gerak kamera, reaksi wajah, benda yang jatuh, SFX kecil. Musik berhenti + low hit
  untuk twist (D-079) adalah bentuk hening yang diisi.
- Data kita: Pengganti memakai hening 2,0 / 2,5 / 3,5 dtk tepat di tiga titik belok (foto lama, "kamu sendiri
  pengganti", adegan pagi). Kunang (tidak naik) juga punya dua hening ≥ 2 dtk. → hening bukan jaminan; **letaknya**
  yang penting. [TERVERIFIKASI: timing] [INTERPRETASI]

### D. Kepadatan informasi per detik

- **dtk 0–3:** satu hal saja (premis paling aneh atau gambar paling aneh). ±5–7 kata.
- **dtk 3–10:** aturan dunia / taruhan. Satu kalimat sebab-akibat.
- **Tengah:** satu informasi baru tiap ±3–5 dtk (tiap 1–2 kalimat). Informasi baru = fakta, belokan, gambar baru,
  atau pertanyaan baru. Kalimat yang hanya "menghias" → kandidat potong.
- **Puncak:** kepadatan **turun**. Kalimat pendek + hening. Jangan selipkan lelucon/lore di puncak emosi (aturan
  `lessons-from-our-episodes.md` #5).
- **Ending:** satu kalimat, satu makna baru, lalu selesai. Ajakan komentar di teks layar, tidak dibacakan (D-079).

### E. Kapan memotong (urutan uji)

Potong kalimat bila menjawab "ya" pada salah satu:
1. Menjelaskan apa yang sudah terlihat di layar?
2. Tidak menambah **Tanya / Taruhan / Belok / Jawab**?
3. Butuh lore Panitia untuk dipahami?
4. Mengulang informasi kalimat sebelumnya dengan kata lain?
5. Lelucon yang jatuh di puncak emosi?
6. Kata penghubung kosong di depannya ("Dan kemudian", "Setelah itu", "Tiba-tiba")?

**Urutan potong saat kepanjangan:** (1) duplikat di eskalasi tengah → (2) penjelasan → (3) kata sifat → (4)
kalimat transisi. **Jangan pernah memotong "tanam" yang dituai di ending.**

### F. Timing punchline

- **Kata pukulan di posisi terakhir kalimat.** "Kamu nggak punya pengganti… karena kamu sendiri pengganti." — inti
  ada di kata terakhir.
- **Setup panjang, punch pendek.** Rasio kira-kira 3:1 dalam jumlah kata. [INTERPRETASI]
- **Jangan menjelaskan punchline.** Kalau setelah punch masih ada kalimat "Artinya…", punch-nya gagal atau kalimat
  itu harus dihapus.
- **Jeda sebelum punch opsional**; riset penampilan lelucon tidak menunjukkan jeda wajib. Lebih andal: **jeda
  setelah punch** + gambar reaksi, supaya penonton sempat "dapat". [RISET + INTERPRETASI]
- **Untuk twist**: musik berhenti → low hit → kalimat twist → hening ±1 dtk → kartu penutup (D-079).

### G. Menghindari "bahasa terjemahan" — sisi telinga (pelengkap modul 11)

Tabel natural vs. terjemahan ada di modul 11 (jangan diduplikasi). Tambahan yang khusus untuk **didengar**:

| Gejala di telinga | Kaku | Lisan |
|---|---|---|
| Frasa panjang sebelum kata kerja | "Setelah dua belas tahun bekerja tanpa pernah sekali pun mengambil cuti, kamu akhirnya…" | "Dua belas tahun kamu kerja. Nggak pernah cuti. Sekali pun." |
| Nominalisasi (kata benda dari kata kerja) | "Panitia melakukan pengecekan terhadap berkasmu." | "Panitia ngecek berkasmu." |
| Pasif dengan "oleh" | "Suratnya ditandatangani oleh seseorang yang tidak dikenal." | "Yang tanda tangan… nggak ada yang kenal." |
| Pembuka gaya trailer | "Apa yang terjadi selanjutnya akan mengejutkanmu." | (hapus; langsung tunjukkan kejadiannya) |
| Angka ditulis digit | "Tahun 2026, 3 orang…" | "Tahun dua ribu dua puluh enam, tiga orang…" (angka ditulis kata: `rules-produksi.md`) |
| Kata hubung bertumpuk | "Namun demikian, oleh karena itu…" | "Tapi…" / "Jadi…" |
| Register campur tanpa sengaja | "Kamu tidak tahu, kok, padahal nggak sulit." | pilih satu: *nggak/tahu/kok* untuk narasi santai |

Hook generik yang dilarang (CLAUDE.md): "Bayangkan jika…", "Bagaimana jika…", "Coba bayangin…", "Apakah kamu
pernah berpikir…".

**Uji baca keras:** bacakan naskah dengan suara sendiri tanpa jeda yang dibuat-buat. Di mana kamu kehabisan napas
atau tersandung, di situ kalimatnya terlalu panjang atau berbau terjemahan. [INTERPRETASI]

### H. Satu narator: cara menyampaikan suara tokoh lain

| Teknik | Cara | Contoh |
|---|---|---|
| **Kalimat tidak langsung** | "Kata X, …" / "X cuma bilang: …" / "Pesannya satu: …" | "Kata Ibu, kamu makin mirip Bapak." (Pengganti) |
| **Gaya tidak langsung bebas** | pikiran tokoh lewat narasi tanpa tanda kutip | "Kamu sempat bangga." |
| **Teks layar** | chat, surat tugas, papan, stempel; narator diam saat teks dibaca | bubble chat 34 karakter → tahan ≥ 2,5 dtk |
| **Akting visual** | reaksi wajah, gestur, benda; Pak Darto tampil visual saja (D-053) | Darto mengetuk jam → tidak perlu kalimat "cepat!" |
| **SFX sebagai jawaban** | notifikasi, stempel, pintu | "Kamu tanya: boleh pulang?" → bunyi stempel DITOLAK |
| **Ringkasan dialog** | percakapan panjang dipadatkan jadi satu kalimat bernada | "Rapatnya tiga jam. Kesimpulannya: rapat lagi besok." |

**Waktu baca teks layar:** `detik tampil ≥ jumlah karakter ÷ 17 + 0,5` (dasar 17 karakter/dtk subtitle dewasa
bahasa Indonesia; +0,5 dtk untuk menemukan teks di layar). Maksimal 42 karakter per baris, 2 baris. [RESMI: Netflix
style guide + INTERPRETASI untuk tambahan 0,5 dtk]
- Kalau narator **membacakan** teks yang sama, teks boleh lebih singkat (gema kata kunci saja).
- Kalau teks **tidak** dibacakan, narator diam selama waktu baca. Jangan bicara hal lain di atas teks panjang.
- Panduan iklan TikTok menyebut 5–10 kata/dtk untuk teks; itu konteks iklan dengan teks pendek, tidak cocok untuk
  bubble cerita berbahasa Indonesia. [RESMI, konteks iklan] [INTERPRETASI]

**Jangan:** narator menirukan suara perempuan/anak, menyebut "dia berkata dengan suara bergetar" (tell), atau
membacakan percakapan bolak-balik "A bilang… B bilang… A bilang…" lebih dari dua giliran.

---

## Contoh

**Contoh 1 — anatomi tempo "Pengganti" (07-belakangmu, 165 kata, 103 dtk, 1,60 kata/dtk)** [TERVERIFIKASI]

| Waktu | Narasi | Teknik |
|---|---|---|
| 0,1–3,6 | Semua orang punya pengganti. Kecuali kamu. | 4 + 2 kata; premis + pengecualian; kata pukulan di akhir |
| 4,1–16,6 | aturan dunia + lelucon kecil ("kurang sabar") | humor di babak awal, bukan di puncak |
| 17,1–26,1 | Panitia masuk sebagai pembagi rata; "gantungan namamu… selalu kosong" | lore satu kalimat, langsung ke taruhan pribadi |
| 39,2–47,1 | Kamu yang bayar listrik. / … ujung meja. / … rapor adikmu. | anafora tiga ketukan, lalu hening 1,1 dtk |
| 54,2→56,2 | hening 2,0 dtk (album dibuka) | diam diisi gambar |
| 63,1–67,4 | Kamu nggak punya pengganti… karena kamu sendiri pengganti. | twist tengah; kata kunci terakhir |
| 67,4→69,9 | hening 2,5 dtk | penonton mencerna |
| 87,6→91,1 | hening 3,5 dtk (satu-satunya yang ≥ 3 dtk) | lompatan waktu ke pagi |
| 96,9–103,0 | Semua orang punya pengganti. Kecuali kamu. Dan kali ini… kamu yang memilih. | gema kalimat pertama + makna baru = ending |

Pelajaran yang bisa dipakai ulang (bukan rumus): hening hanya di titik belok; lelucon di depan; ending menggemakan
pembuka. Apakah ini **penyebab** 1,3 rb view belum diketahui (modul 03 §E). [INTERPRETASI]

**Contoh 2 — rewrite tempo (contoh buatan untuk modul ini, bukan naskah produksi)**

Sebelum (29 kata, 1 kalimat, terdengar seperti esai):
> Pada hari itu kamu menerima sebuah surat tugas dari Panitia Hari Kiamat yang menyatakan bahwa kamu harus menjadi
> hujan di kota yang belum pernah hujan selama sepuluh tahun.

Sesudah (20 kata, 5 kalimat, ritme pendek-pendek-pukulan):
> Surat tugasmu datang pagi ini. Isinya pendek: jadi hujan. Lokasinya kota yang sepuluh tahun nggak pernah hujan.
> Mereka… udah lupa caranya pakai payung.

Yang berubah: kata kerja maju ke depan, "sebuah/yang menyatakan bahwa" hilang, punchline (lupa pakai payung)
ditaruh paling akhir, hemat ±5 dtk.

**Contoh 3 — satu narator menggantikan dialog**

Dialog (butuh 2 suara):
> PAK DARTO: "Berkasmu kurang satu." KAMU: "Kurang apa?" PAK DARTO: "Tanda tangan saksi. Saksinya kamu, umur lima
> tahun."

Satu narator + visual:
> Kata Pak Darto, berkasmu kurang satu. *(Darto menunjuk kolom kosong di layar: "TTD Saksi")* Kurang tanda tangan
> saksi. Saksinya… kamu. Umur lima tahun.

---

## Kesalahan umum

1. Menulis memakai tabel kata 2,2–2,6 kata/dtk lalu kaget VO-nya 25–40% lebih panjang.
2. Mengandalkan "…" untuk jeda dramatis; di pipeline kita "…" sama dengan titik (±0,6 dtk). Pakai `[jeda Xs]`.
3. Semua kalimat panjangnya sama → narasi terdengar seperti daftar.
4. Hening panjang di 10 dtk pertama.
5. Hening tanpa gerak visual.
6. Punchline di tengah kalimat, lalu kalimat berlanjut.
7. Menjelaskan punchline/twist setelah diucapkan.
8. Narator membacakan teks layar panjang sambil penonton juga harus membacanya, atau teks layar berganti sebelum
   selesai dibaca (< 17 karakter/dtk).
9. Dialog bolak-balik dipaksa ke satu narator.
10. Angka ditulis digit sehingga TTS membacanya aneh.
11. Lore/lelucon birokrasi diselipkan di puncak emosi.
12. Menyamakan "kalimat pendek" dengan "terburu-buru": tempo kita sudah normal; yang membuat terasa buru-buru adalah
    **kepadatan informasi**, bukan kata/dtk.

---

## Teknik lanjutan

- **Peta tempo per 10 detik.** Setelah VO jadi, cek apakah ada jendela yang terlalu padat atau terlalu kosong:

  ```bash
  EP=07-belakangmu python3 -c "
  import json,os; w=json.load(open(f\"episodes/{os.environ['EP']}/words.json\"))['words']
  end=int(w[-1]['end'])+1
  for s in range(0,end,10):
      n=sum(1 for x in w if s<=x['start']<s+10)
      print(f'{s:3d}-{s+10:3d}s  {n:2d} kata  {n/10:.1f} kata/dtk  '+'#'*n)"
  ```
  Jendela > 2,2 kata/dtk = periksa apakah informasinya terlalu padat; jendela < 0,8 = pastikan ada aksi visual.
  [INTERPRETASI: ambang]
- **Tumpuk dengan grafik retensi** (modul 03 §D): dip di jendela yang padat → kepadatan; dip di jendela yang kosong
  → hening tak terisi.
- **Variasi kecepatan per potongan.** Parameter `speed` ElevenLabs (±0,7–1,2, `panduan-vo-elevenlabs.md`) bisa
  dipakai untuk 1–2 potongan saja: sedikit lebih lambat di kalimat twist, sedikit lebih cepat di montase daftar.
  Lebih dari itu terdengar tidak alami. [INTERPRETASI]
- **Aturan tiga dengan ketiga yang patah.** Dua item sejajar, item ketiga membelok ("Kamu yang bayar listrik. Kamu
  yang duduk di ujung meja. Kamu yang tanda tangan rapor adikmu." → item ketiga paling personal).
- **Gema (callback) di ending.** Ulang kalimat pembuka dengan satu kata/kalimat tambahan yang membalik maknanya.
  Hemat kata, dan memberi alasan alami untuk menonton ulang (modul 03). [INTERPRETASI]
- **Gambar dulu, narasi mengonfirmasi.** Biarkan reveal terlihat ±0,3–0,5 dtk sebelum narator menyebutnya; narasi
  jadi penegasan, bukan pengumuman ("hook ditunjukkan, bukan diumumkan", `lessons-from-our-episodes.md` #7).
  [INTERPRETASI]
- **Breath group untuk TTS.** Satu potongan VO = satu kelompok napas (1–3 kalimat yang satu emosi). Memecah potongan
  di tengah emosi membuat intonasi George "reset". [INTERPRETASI, dari cara `generate-vo.mjs` memecah request]

---

## Kapan dipakai

- Langkah menulis & mengedit naskah (Story Director: "Menulis narasi" → modul 13 + 11).
- Sebelum G4: cek durasi dengan kalkulator §A, ritme §B, letak jeda §C.
- Setelah VO jadi: peta tempo per 10 dtk dan pencocokan ke storyboard.
- Saat ada dialog di premis: ubah dengan teknik §H.
- Saat membaca dip retensi (bersama modul 03).

## Kapan JANGAN dipakai

- Untuk menentukan **premis** atau struktur — tempo tidak bisa menyelamatkan cerita yang tidak punya pertanyaan.
- Untuk "memadatkan" cerita yang terlalu panjang dengan mempercepat VO. Potong kalimat, jangan menaikkan `speed`.
- Sebagai pengganti telinga user di G4: angka di sini alat cek, bukan juri (D-081).
- Untuk konten bahasa Inggris (lokalisasi nanti): tempo dan panjang kalimat harus diukur ulang.
- Angka hipotesis (mis. ±13 kata di 8 dtk pertama) **jangan** dijadikan aturan sebelum lolos ambang
  `learning/performance-kb.md` (≥ 3 video pola awal, ≥ 5 video aturan).

---

## Sumber

| ID | Sumber | URL / lokasi | Tanggal cek | Label | Catatan |
|---|---|---|---|---|---|
| N1 | Aliyah, R. N., Sutanto, A. V., & Wiliyanto, D. A. (2024). Analisis Kecepatan Bicara Orang Dewasa Normal di Surakarta. *Jurnal ISO* 4(2), 1–14. DOI 10.53697/iso.v4i2.2047 | https://penerbitadm.pubmedia.id/index.php/iso/article/download/2047/2318/12121 | 2026-11-26 | [RISET] | Yang terbaca: abstrak (63 responden, 37 pria/26 wanita, usia 20–55, rata-rata 104,44–118,89 kata/menit & 225,44–259,22 suku kata/menit; perempuan cenderung lebih cepat). Metode tugas bicara & definisi "tertinggi/terendah" belum saya baca di badan artikel. Konversi ke per detik = hitungan saya. |
| N2 | Data internal: `episodes/*/words.json` (28 episode, timing per kata dari ElevenLabs) | lokal | 2026-11-26 | [TERVERIFIKASI] | Tempo 1,19–1,95 kata/dtk (median 1,75); kalimat median 5 kata (p90 10); hold tanda baca ±0,45/0,6 dtk; suku kata dihitung heuristik vokal (perkiraan). |
| N3 | Netflix Partner Help — Indonesian Timed Text Style Guide | https://partnerhelp.netflixstudios.com/hc/en-us/articles/216009727 | 2026-11-26 | [RESMI] (standar industri subtitle Netflix) | 17 karakter/dtk dewasa, 13 anak; 42 karakter/baris; maks 2 baris; register percakapan (enggak, bikin, kayak) boleh. |
| N4 | Attardo, S. & Pickering, L. (2011). Timing in the performance of jokes. *Humor* 24(2), 233–250. DOI 10.1515/HUMR.2011.015 | https://www.degruyterbrill.com/document/doi/10.1515/HUMR.2011.015/pdf | 2026-11-26 | [RISET] | Dibaca via abstrak/ringkasan: 20 penampilan lelucon; tidak ada bukti jeda sebelum punchline; kecepatan bicara tidak berubah signifikan. Konteks: lelucon lisan, bukan video yang diedit. |
| N5 | TikTok Ads Help — Creative best practices for performance ads (update Jun 2025) | https://ads.tiktok.com/help/article/creative-best-practices | 2026-11-26 | [RESMI, konteks iklan] | 5–10 kata/dtk untuk teks; hook 3/6 dtk. |
| N6 | `docs/production/rules-produksi.md` (D-079), `docs/production/panduan-vo-elevenlabs.md`, `docs/decisions.md` (D-053, D-078, D-082) | lokal | 2026-11-26 | keputusan proyek | Sumber konflik tabel kata (2,2–2,6 kata/dtk) dan aturan satu narator. |
| N7 | `.claude/skills/story-research/references/lessons-from-our-episodes.md` | lokal | 2026-11-26 | [TERVERIFIKASI: penilaian user] + inferensi | Aturan #5 (lelucon tidak di puncak) dan #7 (hook ditunjukkan). |
| N8 | Modul 11 (`11-indonesian-audience.md`) | lokal | 2026-11-26 | — | Tabel natural vs. terjemahan + sumber linguistik (Wijana 2006; Widiatmoko 2015). |

### Celah yang diketahui
- Belum ada riset tempo bicara bahasa Indonesia **untuk narasi/media** (yang ada: norma klinis satu kota).
- Belum ada riset kecepatan baca teks layar **di video vertikal** berbahasa Indonesia; dipakai standar subtitle.
- Hubungan tempo/hening dengan retensi channel kita belum diukur (metrik Studio belum dicatat; 7 video sudah
  diturunkan).
- Penghitung suku kata memakai heuristik vokal, bukan pemenggalan resmi KBBI.
