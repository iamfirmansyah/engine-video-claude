# Modul 14: Quality Control Cerita (editor tanpa ampun)

> Dipakai di Langkah 6 `engine/story-director.md` (edit kreatif) dan sebelum naskah diserahkan ke user (G4). Modul ini
> **tidak menggantikan G4**: user tetap editor terakhir (D-081). Tugas QC adalah memastikan yang sampai ke user
> sudah bebas dari masalah yang bisa ditemukan sendiri.
>
> Label: [TERVERIFIKASI] = dicek langsung (file proyek / halaman yang dibuka, 2026-11-26) · [RISET] = sumber luar ·
> [INTERPRETASI] = tafsiran kita · [HIPOTESIS] = dugaan yang perlu diuji.

---

## Definisi

**Quality control (QC) cerita** adalah serangkaian uji yang dijalankan pada naskah **sebelum VO**. Uji ini menemukan:
- kalimat mati;
- logika bolong;
- twist curang;
- nada menggurui;
- jejak tulisan generik/AI.

Hasil setiap uji adalah **daftar temuan dengan nomor baris + perbaikan**, bukan kesan umum.

Prinsipnya: naskah dianggap bersalah sampai terbukti tidak. Penulis (termasuk Claude) selalu buta terhadap kekurangan
naskahnya sendiri. Ia tahu apa yang dimaksud, sehingga tidak melihat apa yang benar-benar tertulis (*curse of
knowledge*) [RISET: Camerer, Loewenstein & Weber 1989; Newton 1990].

---

## Prinsip inti

1. **Baca sebagai orang asing.** Penonton tidak tahu lore, tidak tahu niatmu, dan bisa pergi kapan saja.
2. **Dengar, jangan cuma baca.**
   - Table read membongkar dialog kaku, situasi tidak masuk akal, dan bagian membosankan yang lolos di atas kertas
     [RISET: Table read].
   - Naskah kita hanya didengar sekali, oleh satu suara.
3. **Setiap baris harus membayar tempatnya.** Baris itu menambah info, menggeser emosi, menanam, atau menuai. Kalau
   tidak, potong (Chekhov: unsur yang tidak dipakai dibuang) [RISET: Chekhov's gun].
4. **Potong dulu, poles belakangan.** Draf kedua = draf pertama dikurangi ±10% (Stephen King, *On Writing*, menirukan
   catatan editor masa mudanya) [RISET].
5. **Twist harus adil.** Petunjuk diperlihatkan sebelum reveal, tidak ada informasi baru yang muncul tiba-tiba di
   akhir, dan kebetulan tidak boleh menyelamatkan tokoh [RISET: Knox 1929; Emma Coats/Pixar #19].
6. **Ending mengubah arti, bukan menyimpulkan.** Nasihat di akhir = kegagalan ending (`scoring.md` kriteria 9;
   pelajaran Janji Jam Enam) [TERVERIFIKASI].
7. **Spesifik mengalahkan umum.** Kalimat yang bisa dipindah ke cerita lain tanpa diubah adalah kalimat generik.
8. **Temuan ≠ selera.** Bedakan "salah" (logika, kejelasan, policy) dari "bisa lebih baik" (pilihan kata). Yang salah
   wajib diperbaiki. Yang selera ditawarkan ke user di G4.

---

## Penjelasan psikologis

- **Curse of knowledge.**
  - Orang yang sudah tahu informasi sulit membayangkan posisi orang yang belum tahu.
  - Dalam studi "tapper" Newton (1990), pengetuk lagu terus-menerus melebih-lebihkan berapa lagu yang akan ditebak
    pendengar.
  - Peringatan saja tidak cukup untuk mengurangi bias ini [RISET: Curse of knowledge].
  - **Implikasi:** QC paling jujur dilakukan oleh pembaca yang belum melihat naskah, misalnya sub-agen tanpa konteks
    (lihat Teknik lanjutan).
- **Suspense vs surprise.**
  - Hitchcock: bom yang tiba-tiba meledak memberi kejut ±15 detik. Bom yang penonton tahu ada di bawah meja memberi
    tegang ±15 menit.
  - Pengecualiannya: kalau kejutan itu sendiri adalah puncak cerita (twist) [RISET: Hitchcock/Truffaut via No Film
    School; Scalar USC].
  - **Implikasi:** uji siapa-tahu-apa-kapan menentukan apakah kita membangun ketegangan atau hanya kejutan.
- **Reaktansi.**
  - Pesan yang terasa menekan atau menggurui memicu dorongan untuk melawan isinya.
  - Bahasa yang lebih konkret dan tidak mengontrol mengurangi reaksi itu [RISET: Reactance (psychology); Brehm 1966;
    Miller dkk. 2007].
  - **Implikasi:** moral yang diucapkan narator membuat penonton menolak rasa yang sudah dibangun gambar.
- **Kelancaran palsu.**
  - Tulisan generik terasa "rapi" tapi datar: nada formal-positif seragam, pembuka klise, otoritas kabur ("para ahli
    sepakat") [RISET: JawaPos 2025, mengutip Tom's Guide].
  - Penonton mungkin tidak bisa menunjuk masalahnya, tapi merasa "ini konten mesin" lalu pergi [HIPOTESIS].
  - Data channel mendukung arah ini: video "full AI" mendapat 2–5 view, video dengan campur tangan user 409–1,3 rb
    view (H-01, n = 10, ada variabel pengganggu) [TERVERIFIKASI angka; HIPOTESIS sebab].

---

## Penerapan praktis: 11 uji (jalankan berurutan)

Tulis hasil tiap uji sebagai `T#: baris N — masalah → perbaikan`. Uji 1–3 bisa membunuh draf. Jangan lanjut memoles
kalimat kalau uji 1–3 gagal.

### T1 · Uji cerita ulang satu kalimat
- Setelah sekali baca/dengar, ceritakan ulang dalam satu kalimat: **siapa "kamu" + mau apa + apa yang menghalangi +
  bagaimana berbelok**.
- Bandingkan dengan premis 1 kalimat di arsitektur (Langkah 3).
- **Gagal kalau:**
  - butuh dua kalimat;
  - butuh menyebut lore;
  - hasil cerita ulang berbeda dari premis yang dimaksud.
- **Perbaikan:** buang benang kedua, atau tulis ulang hook supaya pertanyaan utamanya muncul ≤ dtk 8
  (`lessons-from-our-episodes.md` aturan 1) [TERVERIFIKASI].

### T2 · Uji hapus baris
- Untuk setiap baris, tutup barisnya lalu baca sisanya. Apa yang hilang?
  - "Tidak ada" → hapus.
  - "Sedikit rasa" → kandidat dipadatkan.
  - "Cerita jadi tidak nyambung" → baris wajib.
- Target: **minimal 10% kata terpotong** dari draf pertama [RISET: King].

### T3 · Uji "terus kenapa?" (so what?)
Setelah tiap ketukan, tanyakan: *terus kenapa, buat "kamu"?* Kalau jawabannya tidak menyentuh taruhan (apa yang hilang,
siapa yang terdampak, apa yang berubah), ketukan itu dekorasi.
- **Gejala:** daftar kejadian lucu tanpa akibat; lore Panitia yang dijelaskan tapi tidak memengaruhi nasib "kamu"
  (H-04: lore tebal menurunkan kejelasan) [TERVERIFIKASI].
- **Perbaikan:** sambungkan ketukan dengan **TAPI / MAKA**, bukan "lalu" (`pattern-library.md`) [TERVERIFIKASI].

### T4 · Uji keadilan twist
Jawab setiap butir dengan ya/tidak:
1. Ada **≥ 2 tanam** yang bisa ditunjuk nomor barisnya atau shot-nya (`scoring.md` kriteria 8) [TERVERIFIKASI].
2. Twist **tidak memperkenalkan** tokoh, benda, atau aturan baru di detik-detik terakhir [RISET: semangat Knox aturan 1
   & 8].
3. Tidak ada **kebetulan yang menyelamatkan** atau penjelasan "ternyata mimpi" tanpa makna tambahan [RISET: Coats #19;
   `story-director` Langkah 2 "Plot Twist"].
4. Twist **mengubah arti** minimal satu adegan sebelumnya. Penonton ulang akan melihat tanamnya dengan mata baru.
5. Twist bisa dijelaskan dalam **satu kalimat polos** (pelajaran Dino: twist dijelaskan satu kalimat) [TERVERIFIKASI].
6. Twist **tidak dijelaskan dua kali**. Setelah kalimat twist, tidak ada kalimat yang menerangkan maknanya.

**Satu "tidak" di butir 1–3 = twist curang.** Kembali ke arsitektur.

### T5 · Uji logika & kontinuitas
Buat **lembar fakta dunia** (5–10 baris) dari naskah:
- aturan dunia ("surat datang jam 7", "jatah maaf = 3");
- angka;
- waktu;
- kondisi benda.

Lalu cek setiap baris terhadap lembar itu:
- **angka** konsisten (ditulis dengan kata, `rules-produksi.md`);
- **waktu** maju dengan jelas; lompatan waktu ditandai (white flash 6 frame di produksi);
- **benda tanam** muncul dengan wujud yang sama;
- **aturan dunia** tidak dilanggar demi ending;
- **fakta nyata** (kalau ada) punya sumber + tanggal cek (CLAUDE.md root, aturan fakta) [TERVERIFIKASI].

### T6 · Uji siapa-tahu-apa-kapan
Isi tabel ini per ketukan:

| Detik | Penonton tahu | "Kamu" tahu | Tokoh lain tahu | Narator membuka / menahan |
|---|---|---|---|---|

**Cek:**
- **Suspense:** apakah penonton tahu sesuatu yang "kamu" belum tahu (bom di bawah meja)? Kalau ada, apakah kita
  menahannya cukup lama?
- **Surprise:** kalau ending bergantung pada kejutan, pastikan narator **tidak berbohong**. Narator orang kedua boleh
  menahan informasi, tapi tidak boleh menyatakan hal yang salah tentang dunia.
- **Horizon narator:**
  - Apakah narator tahu akhir cerita (gaya kilas balik) atau berjalan bersama "kamu" (kala kini)? Pilih satu dan
    konsisten.
  - Gejala tidak konsisten: narator yang "kala kini" tiba-tiba berkata "kamu nggak tahu, ini hari terakhirmu"
    [INTERPRETASI].
- **Tokoh bisu:** ucapan tokoh lain hanya lewat kalimat tidak langsung, teks layar, atau akting (aturan satu narator)
  [TERVERIFIKASI].

### T7 · Uji cringe & menggurui
Tandai setiap kemunculan hal-hal berikut:
- **Moral diucapkan** ("Karena terkadang…", "Ingat, …", "Hidup itu…"). Hapus. Biarkan gambar terakhir bekerja
  [RISET: reaktansi; TERVERIFIKASI: Janji Jam Enam ditutup nasihat + CTA → user menilai ending kurang].
- **Ajakan komentar yang dibacakan.** CTA pindah ke teks layar kartu penutup (`rules-produksi.md` §1) [TERVERIFIKASI].
- **Slang dipaksakan** atau meme yang sudah basi. Uji: apakah kalimat ini akan diucapkan teman berumur 20-an tanpa
  ironi?
- **Lelucon yang dijelaskan.** Kalau punchline diikuti "maksudnya…", punchline gagal.
- **Menertawakan korban.** Yang ditertawakan birokrasi, bukan orang yang menderita (policy) [TERVERIFIKASI].
- **Melodrama:** air mata, isak, "hatimu hancur berkeping-keping". Emosi diumumkan, bukan dirasakan (`scoring.md`
  kriteria 7) [TERVERIFIKASI].
- **Lelucon di puncak emosi** (pelajaran "Besok Hari Terakhirmu") [TERVERIFIKASI].

### T8 · Uji jejak tulisan generik/AI (bahasa Indonesia)
Ini **gejala, bukan bukti**. Penulis manusia juga memakainya. Daftar Wikipedia sendiri menegaskan tanda-tanda ini
deskriptif dan bisa menyesatkan kalau dipakai sebagai alat vonis [RISET: Signs of AI writing]. Pakai sebagai daftar
cek gaya.

| Pola | Contoh Indonesia | Status |
|---|---|---|
| Pembuka generik / pertanyaan retoris | "Pernahkah kamu bertanya-tanya…", "Di era digital saat ini…" | [RISET: JawaPos 2025] + dilarang (CLAUDE.md root) |
| Otoritas kabur | "para ahli sepakat", "penelitian menunjukkan" (tanpa siapa) | [RISET: JawaPos; Wikipedia "vague attributions"] |
| Pembesaran makna | "menjadi simbol…", "bukti nyata bahwa…", "momen yang mengubah segalanya" | [RISET: Wikipedia "undue emphasis on significance"] |
| Paralelisme negatif | "Ini bukan sekadar X, melainkan Y", "tidak hanya… tetapi juga…" | [RISET: Wikipedia "negative parallelisms"] |
| Aturan tiga mekanis | tiga kata sifat / tiga contoh berderet tanpa eskalasi | [RISET: Wikipedia "rule of three"] |
| Ekor analisis | "…, yang menunjukkan betapa…", "…, menandakan bahwa…" | [RISET: Wikipedia "superficial analyses"] |
| Tanda pisah berlebihan | kalimat diselingi "—" berulang | [RISET: JawaPos mengutip NY Post; Wikipedia: indikator historis] |
| Nada positif-formal seragam | tidak ada ragu, tidak ada humor, tidak ada kalimat pendek kasar | [RISET: JawaPos] |
| Klise naratif | "jantungmu berdegup kencang", "seolah waktu berhenti", "namun takdir berkata lain", "dan saat itulah…", "tanpa kamu sadari…" | [INTERPRETASI: pola yang sering muncul di draf kita, belum diukur] |
| Bahasa tulis di naskah lisan | "tersebut", "yang mana", "adalah", "Anda", "merupakan", pasif "di-" beruntun | [INTERPRETASI] + bahasa lisan wajib (D-079) |
| Kalimat seragam | tiga kalimat berturut-turut diawali "Kamu…" dengan panjang mirip | [TERVERIFIKASI: larangan di `story-director` Langkah 5] |

**Perbaikan umum:** ganti dengan detail konkret yang hanya ada di cerita ini (angka, merek generik, benda, tempat lokal:
KRL, kos, grup WA keluarga). Lihat modul 11 untuk rasa Indonesia yang natural.

### T9 · Uji baca keras (table read satu orang)
- Baca keras dengan stopwatch pada tempo George ±1,7–2,0 kata/dtk (`story-director` Langkah 5) [TERVERIFIKASI].
- **Tandai:**
  - tempat lidah tersandung;
  - kalimat yang butuh dua napas;
  - kata yang bisa salah ucap TTS (singkatan, angka, kata asing);
  - bagian yang membuatmu ingin mempercepat bacaan. Itu bagian membosankan.
- Kalimat 8–15 kata, panjang divariasikan (`rules-produksi.md` §1) [TERVERIFIKASI].
- Durasi total masuk 60–120 dtk **dengan** jeda hening yang direncanakan.

### T10 · Uji pasangan visual + uji bisu
- Setiap baris punya pasangan visual yang jelas (`rules-produksi.md` §1) [TERVERIFIKASI].
- Baris yang hanya bisa divisualkan sebagai "tokoh berdiri sambil narator bicara" ditandai merah.
- Momen kunci (hook, pivot, twist) harus dipahami tanpa suara (modul 12) [TERVERIFIKASI].

### T11 · Uji policy (gerbang mati)
Tolak naskah kalau ada salah satu dari ini:
- referensi agama / teologis;
- gore;
- bunuh diri;
- penderitaan detail;
- jumpscare keras;
- sindiran ke instansi atau tokoh nyata;
- emblem nyata;
- fakta tanpa sumber.

Kematian hanya boleh sebagai urusan administrasi abstrak (CLAUDE.md root, `docs/policy.md`) [TERVERIFIKASI].

---

## Red flags (satu saja = berhenti dan perbaiki)

1. Hook berisi salam, konteks, atau pertanyaan generik.
2. Premis tidak bisa diceritakan ulang dalam satu kalimat.
3. "Kamu" pasif. Kejadian menimpa "kamu" tanpa satu pun pilihan atau tindakan (pelajaran Gelas Tamu)
   [TERVERIFIKASI].
4. Cerita pindah ke tokoh lain di paruh kedua.
5. Lebih dari 8–10 momen untuk 60–90 dtk (`lessons-from-our-episodes.md` aturan 4) [TERVERIFIKASI].
6. Taruhan baru terasa setelah dtk 8.
7. Twist tanpa tanam, atau twist yang dijelaskan dua kali.
8. Kalimat terakhir yang diucapkan bukan twist/payoff: nasihat, CTA, atau ringkasan (`rules-produksi.md` §1)
   [TERVERIFIKASI].
9. Lore Panitia dijelaskan lebih dari satu kalimat.
10. Ada suara kedua / dialog langsung tokoh lain.
11. Tiga atau lebih pola T8 dalam satu naskah.
12. Hook terlarang: "Bayangkan jika…", "Bagaimana jika…", "Coba bayangin…", "Apakah kamu pernah berpikir…",
    "Pada suatu hari…" [TERVERIFIKASI].
13. Format "kamu menjadi X" tanpa sudut baru (D-053 meminta variasi) [TERVERIFIKASI].
14. Angka atau fakta nyata tanpa sumber + tanggal cek.

---

## Checklist final sebelum VO (sebelum dan sesudah G4)

```
[ ] T1  Premis 1 kalimat = hasil cerita ulang pembaca baru
[ ] T2  ≥10% kata terpotong dari draf pertama; tiap baris lolos uji hapus
[ ] T3  Tiap ketukan tersambung TAPI/MAKA; taruhan terasa ≤ dtk 8
[ ] T4  ≥2 tanam (nomor baris), twist 1 kalimat, tidak dijelaskan ulang
[ ] T5  Lembar fakta dunia konsisten; angka ditulis kata; fakta bersumber + tanggal
[ ] T6  Tabel siapa-tahu-apa-kapan diisi; narator tidak berbohong; horizon narator konsisten
[ ] T7  Nol moral yang diucapkan; CTA hanya teks layar; tidak ada lelucon di puncak emosi
[ ] T8  ≤ 2 pola generik, masing-masing sudah dipertimbangkan
[ ] T9  Dibaca keras: durasi __ dtk (60–120), tidak ada kalimat dua napas, kata rawan TTS ditandai
[ ] T10 Setiap baris punya visual; hook/pivot/twist lolos uji bisu
[ ] T11 Policy bersih
[ ] Skor `engine/scoring.md` ditulis jujur + kelemahan terbesar
[ ] Diserahkan ke user (G4) dengan 3 titik yang paling diragukan. VO hanya setelah "dikunci user"
```

---

## Cara melakukan revisi (urutan memotong)

Potong dari yang paling murah dan paling aman. Hal yang paling sering salah:

1. **Penjelasan setelah twist.** Baris apa pun sesudah kalimat twist yang menerangkan maknanya.
2. **Moral, nasihat, CTA yang diucapkan.**
3. **Narasi yang mendeskripsikan gambar** ("kamu membuka pintu" saat pintu dibuka).
4. **Eksposisi lore** yang tidak dibutuhkan pertanyaan utama.
5. **Ketukan kembar.** Dua lelucon atau dua kejadian dengan fungsi sama. Pertahankan yang lebih spesifik.
6. **Pembuka berdeham.** Kalimat pertama yang belum masuk ke situasi. Mulai dari kalimat kedua atau ketiga, karena
   biasanya hook ada di sana.
7. **Kata sifat & keterangan emosi** ("sangat", "begitu", "benar-benar", "kaget dan bingung").
8. **Pelunak** ("sebenarnya", "mungkin", "sedikit", "agak").

**Setelah memotong, baru menambah**, dan hanya tiga jenis tambahan:
- **tanam** yang kurang (T4);
- **detail konkret** yang menggantikan kalimat umum (T8);
- **jeda hening** di puncak, ditulis sebagai `[jeda Xs]` (`rules-produksi.md`) [TERVERIFIKASI].

**Catat diff v1 → v2** (Langkah 6 engine). Baris yang dibuang tapi disayangi dicatat di bagian "darling" paket. Siapa
tahu user ingin mengembalikannya di G4.

---

## Contoh (ORISINAL; ilustrasi QC, bukan premis yang diajukan, D-081)

**Draf v1 (buruk, sengaja):**
```
1  Pernahkah kamu bertanya-tanya, apa jadinya kalau kata maaf ada batasnya?
2  Di era serba cepat ini, kata maaf sering kita ucapkan tanpa makna.
3  Suatu pagi, kamu menerima surat dari Panitia Hari Kiamat, sebuah organisasi misterius yang mengatur takdir manusia.
4  Surat itu mengatakan bahwa jatah maafmu tinggal tiga.
5  Kamu merasa sangat kaget dan bingung.
6  Kamu memakai satu untuk temanmu, satu untuk bosmu, dan satu untuk ibumu.
7  Ternyata, maaf terakhir seharusnya untuk dirimu sendiri.
8  Karena terkadang, orang yang paling butuh maaf adalah diri kita sendiri. Jangan lupa like dan subscribe!
```

**Temuan QC:**
- **T8/red flag 12:**
  - b1: hook terlarang + pertanyaan retoris generik.
  - b2: pembuka "di era…" + menggurui + "kita" (bukan "kamu").
- **T3/T2:**
  - b3: lore dijelaskan; "organisasi misterius" tidak memengaruhi nasib.
  - b4: mendeskripsikan surat yang sudah terlihat.
- **T7:** b5 emosi diumumkan.
- **T3:** b6 daftar tanpa eskalasi (aturan tiga mekanis). Tidak ada "tapi".
- **T4:**
  - b7: twist tanpa tanam, muncul tiba-tiba, dan berupa moral.
  - b8: moral diucapkan + CTA dibacakan (red flag 8).
- **T1:** gagal. Cerita ulangnya "kamu dapat kuota maaf lalu… belajar memaafkan diri?" Tidak ada konflik.

**Draf v2 (setelah potong → tambah tanam):**
```
1  Jatah maafmu tinggal tiga. Sisanya sudah habis sejak SD.            [visual: surat tugas, cap "SISA: 3"; latar: tumpukan surat serupa di meja Darto = tanam 2]
2  Satu langsung hilang di KRL. Kamu nyenggol orang. Refleks.          [insert: angka berubah 3 → 2]
3  Satu lagi kamu simpan. Buat Bapak, kalau kalian akhirnya ngobrol.   [tanam 1: foto lama, kursi kosong]
4  Tapi bosmu marah soal laporan yang bukan salahmu.
5  Dan mulutmu lebih cepat dari otak.                                    [angka 2 → 1; Darto mengecap tanpa ekspresi]
6  Sisa satu. Malamnya, HP-mu bunyi. Bapak.                              [insert: layar HP berdering, nama "Bapak"]
7  [jeda 1,5s]
8  Bapak juga dapat surat yang sama.                                     [layar HP: "Maaf ya, Nak." + cap kecil "SISA: 0"]
```

**Kenapa lebih baik:**
- Hook = pernyataan situasi bertaruhan (H-02).
- Eskalasi pakai TAPI.
- "Kamu" aktif: menyimpan, lalu kelepasan.
- Twist mengubah arti b3 dengan dua tanam.
- Kalimat terakhir = twist, tanpa moral.
- Kata yang diucapkan: 89 → 54 (±27–32 dtk pada tempo George). Ini mini-contoh; episode nyata menambah anak tangga eskalasi, bukan kalimat penjelas. Masih bisa dipotong lagi di G4 (misalnya b5).

---

## Kesalahan umum (dalam melakukan QC)

1. **QC jadi pujian.** Menulis "naskah sudah kuat" tanpa temuan bernomor baris. Draf pertama yang jujur biasanya skor
   6–7 (`scoring.md`) [TERVERIFIKASI].
2. **Memoles kalimat sebelum struktur lulus.** Kalimat indah di cerita yang gagal T1 tetap gagal.
3. **Menambah, bukan memotong.** Setiap masalah "diperbaiki" dengan kalimat penjelas tambahan. Durasi membengkak.
4. **Memakai T8 sebagai vonis.** Mencoret kalimat bagus hanya karena mirip pola AI. T8 adalah alarm, bukan hakim.
5. **Mengubah premis diam-diam.** QC menemukan premis lemah lalu Claude menggantinya sendiri. Salah: premis milik user
   (D-081). Laporkan, tawarkan maksimal 2 sudut, biarkan user memilih.
6. **Mengabaikan telinga.** Naskah lulus dibaca dalam hati, tapi tersandung saat diucapkan TTS.
7. **Skor dipakai untuk membujuk** user. Dilarang (`CLAUDE.md` story-intelligence aturan 4) [TERVERIFIKASI].

---

## Teknik lanjutan

- **Pembaca dingin (cold read).**
  - Berikan naskah **tanpa** paket arsitektur ke sub-agen baru atau orang lain.
  - Minta: cerita ulang 1 kalimat, detik ke berapa ingin menggeser, dan apa yang tidak dipahami.
  - Bandingkan dengan niatmu. Selisihnya = curse of knowledge [RISET + INTERPRETASI].
- **Reverse outline.** Dari naskah jadi, tulis ulang fungsi tiap baris dalam 2–3 kata (hook / tanam / eskalasi / tuai /
  ???). Baris berfungsi "???" dipotong.
- **Uji tukar.** Pindahkan satu kalimat ke naskah episode lain. Kalau tetap cocok, kalimat itu generik (T8).
- **Peta panas durasi.** Hitung kata per ketukan. Ketukan dengan rasio kata tinggi tapi info baru rendah = titik
  turun retensi yang mungkin [HIPOTESIS: belum dicocokkan dengan grafik retensi channel; lihat
  `learning/performance-kb.md`].
- **Tulis ending dulu, lalu cek mundur.** Setiap baris harus mengarah ke kalimat terakhir (Coats #7: putuskan ending
  sebelum tengah) [RISET].
- **Buang ide pertama.** Untuk twist dan punchline, tulis 3 alternatif lalu curigai yang pertama muncul. Ide pertama
  biasanya yang paling bisa ditebak (Coats #12) [RISET].
- **Esensi lalu bangun keluar.** Tulis versi 15 kata dari cerita. Kalau versi panjangnya tidak memperkaya versi 15
  kata itu, potong (Coats #22) [RISET].
- **Log "darling".** Simpan baris yang dibuang dengan alasannya. Ini data untuk G4 dan untuk belajar apa yang user
  kembalikan (D-081: kolom "apa yang user ubah" adalah data paling berharga) [TERVERIFIKASI].

---

## Kapan dipakai

- Langkah 6 engine, pada setiap draf sebelum diserahkan ke user.
- Setelah user memoles (G4), jalankan ulang **T5, T9, T11** dengan cepat. Perubahan user bisa memecah kontinuitas
  atau durasi. Jangan mengubah pilihan kata user tanpa izin.
- Saat menilai ulang episode backlog "full AI" yang akan dipoles (`alur-cerita.md`) [TERVERIFIKASI].
- Saat menganalisis kenapa episode terbit berkinerja buruk: cocokkan titik turun retensi dengan temuan T2/T3/T9.

## Kapan JANGAN dipakai

- **Di tahap premis (G1/G2).** QC kalimat pada ide yang belum dipilih adalah pemborosan. Pakai Langkah 1 engine
  (evaluasi ide).
- **Untuk mengganti selera user.** Kalau user sengaja memilih kalimat yang "melanggar" T8 atau aturan tiga, itu
  keputusan G4. Catat sebagai data, jangan diperdebatkan berulang.
- **Sebagai alat sensor gaya.** Daftar T8 bukan larangan absolut. Satu "tidak hanya… tetapi juga" yang tepat boleh
  dipakai.
- **Pada naskah faktual tanpa sumber.** Hentikan dulu dan cari sumber (aturan fakta), baru QC.
- **Berulang tanpa batas.** Maksimal 2 putaran revisi tambahan (`scoring.md`), lalu serahkan dengan kelemahan yang
  ditulis jujur.

---

## Sumber

Semua dicek 2026-11-26. Kutipan langsung dari sumber luar: tidak ada (semua diparafrasakan).

**Praktik penulisan & revisi**
- Table read: https://en.wikipedia.org/wiki/Table_read
- Chekhov's gun (surat Chekhov ke Lazarev, 1889): https://en.wikipedia.org/wiki/Chekhov%27s_gun
- Stephen King, *On Writing*: rumus draf kedua −10% (via Matt Linderman, Signal v. Noise, 2007):
  https://signalvnoise.com/posts/322-excerpts-from-stephen-kings-on-writing
- Emma Coats (eks story artist Pixar), 22 aturan bercerita (2011), via RedShark News:
  https://www.redsharknews.com/production/item/509-pixar-s-rules-for-great-storytelling

**Twist & pengetahuan penonton**
- Knox's Decalogue (1929): https://en.wikipedia.org/wiki/Knox%27s_Decalogue
- Hitchcock/Truffaut, suspense vs surprise:
  - Jason Hellerman, No Film School (2023): https://nofilmschool.com/alfred-hitchcock-and-francois-truffaut-explain-surprise-vs-suspense
  - Will DiGravio, Scalar USC (2019): https://scalar.usc.edu/works/hitchcocktruffaut/suspensesurprise

**Psikologi**
- Curse of knowledge (Camerer, Loewenstein & Weber 1989; Newton 1990): https://en.wikipedia.org/wiki/Curse_of_knowledge
- Reactance (Brehm 1966; Miller dkk. 2007): https://en.wikipedia.org/wiki/Reactance_(psychology)

**Tulisan generik/AI**
- Wikipedia: Signs of AI writing (dibaca sebagian, ±100 rb karakter pertama):
  https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing
- Amadea Nalini Innurshafa, JawaPos, 6 Sep 2025, "5 cara mudah bedakan tulisan ChatGPT…":
  https://www.jawapos.com/teknologi/2509060265/5-cara-mudah-bedakan-tulisan-chatgpt-dengan-manusia-betulan-dari-bahasa-yang-terlalu-rapi-hingga-gaya-tanda-baca-yang-janggal

**File proyek** (TERVERIFIKASI)
- CLAUDE.md root
- `docs/story-intelligence/CLAUDE.md`, `engine/story-director.md`, `engine/scoring.md`, `learning/hypotheses.md`
- `docs/production/rules-produksi.md`, `docs/production/alur-cerita.md`
- `.claude/skills/story-research/references/pattern-library.md`, `lessons-from-our-episodes.md`
