# 04 · Narrative Structures (struktur naratif & cara memadatkannya)

> Modul Story Intelligence System · Panitia Hari Kiamat · disusun 2026-11-26
> **Status: masukan riset, bukan keputusan.** Keputusan hanya ada di `docs/decisions.md`.
> Terkait: modul 01 (fundamental: unity, reversal) · modul 07 (konflik & taruhan) · modul 09 (twist & payoff).
> Dibangun di atas: `.claude/skills/short-story-writer/references/craft.md` §2 (bentuk cerita in-house).
>
> **Label klaim:** [TERVERIFIKASI] = sumber menyatakannya · [RISET] = temuan penelitian (dikutip) ·
> [INTERPRETASI] = tafsiran kreatif kita · [HIPOTESIS] = ide kita, belum diuji. `S#` = nomor di daftar Sumber.

---

## TL;DR
1. **Struktur = urutan informasi dan emosi, bukan cetakan.** Bahkan penyusunnya sendiri bilang tahapnya boleh
   dibuang, ditukar, atau dipadatkan. [TERVERIFIKASI · S6, S8, S9]
2. **Memadatkan berarti memotong pengantar, bukan memotong belokan.** Yang tidak boleh hilang: kondisi awal →
   gangguan → perubahan. [INTERPRETASI atas S1]
3. **Di Shorts, babak 1 menyusut drastis.** Film memakai ±¼ durasi untuk setup. Shorts harus sudah punya premis di
   dtk 0–8. [TERVERIFIKASI · S2 untuk film] + [HIPOTESIS untuk Shorts]
4. **Kishōtenketsu adalah struktur paling "murah" untuk 60 dtk.** Ia tidak perlu membangun konflik; cukup kontras di
   "ten". [RISET · S11] + [INTERPRETASI]
5. **Pilih struktur dari premis**, jangan memaksa premis masuk ke struktur favorit (aturan master no. 5).

---

## 1. Definisi

| Struktur | Inti | Asal & status |
|---|---|---|
| **Awal–tengah–akhir** | Keseluruhan punya awal, tengah, dan akhir. Tiap bagian mengikuti secara logis dari yang sebelumnya. | Aristoteles, *Poetics* VII. [TERVERIFIKASI · S1] |
| **Three-act (paradigma Field)** | Setup → confrontation → resolution, dipisah 2 *plot point* (kejadian yang membelokkan cerita ke arah baru). Untuk film 120 menit: PP1 ±menit 20–30, PP2 ±menit 80–90. Babak 3 menjawab apakah tokoh mencapai tujuannya. | Syd Field, *Screenplay* (1979). [TERVERIFIKASI · S2, ringkasan sekunder] |
| **Lima babak / Freytag** | Drama dibagi lima bagian. Label populernya: eksposisi → rising action → klimaks → falling action → katastrofe/denouement. Bentuk "piramida" adalah popularisasi belakangan dari teks yang membahas lima babak. | Gustav Freytag, *Die Technik des Dramas* (1863); terj. Inggris E. J. MacEwan. [TERVERIFIKASI · S3, S4] |
| **Hero's Journey** | Campbell (1949): pola keberangkatan → transformasi/inisiasi → kembali. Vogler meringkasnya jadi 12 tahap: Ordinary World · Call to Adventure · Refusal · Meeting the Mentor · Crossing the Threshold · Tests/Allies/Enemies · Approach to the Inmost Cave · Supreme Ordeal · Reward (Seizing the Sword) · Road Back · Resurrection · Return with the Elixir. | Campbell, *The Hero with a Thousand Faces* (1949); memo Vogler (1985) → *The Writer's Journey* (1992). [TERVERIFIKASI · S5, S6] |
| **Story Circle (Harmon)** | 8 langkah melingkar: **You · Need · Go · Search · Find · Take · Return · Change**. Tokoh kembali ke titik awal dalam keadaan berubah. Penyederhanaan Hero's Journey, dibuat untuk pembuat film pendek di Channel 101. | Dan Harmon. [TERVERIFIKASI · S7, sekunder; halaman asli Channel 101 tidak bisa dibuka] |
| **Story Spine** | Kerangka kalimat: *Once upon a time… · Every day… · But one day… · Because of that… · Until finally… · And ever since then…* | Kenn Adams, akhir 1980-an, untuk improvisasi teater dan lokakarya menulis. Masuk ke Pixar lewat pelatih improv Rebecca Stockley. [TERVERIFIKASI · S8] |
| **22 "rules" Emma Coats** | 22 tips yang di-tweet tahun 2011 oleh storyboard artist Pixar saat itu. **Bukan aturan resmi Pixar**; media yang menyebutnya "rules". Ini alat cek, bukan struktur. | [TERVERIFIKASI · S9, S10] |
| **Kishōtenketsu** | 4 bagian: **ki** (pengenalan) → **shō** (pengembangan) → **ten** (belokan/kontras) → **ketsu** (kesimpulan yang menyatukan). Berasal dari puisi Tiongkok (*qi cheng zhuan he*). Strukturnya induktif: minat tumbuh dari pengungkapan dan kontras, bukan dari konflik. Konflik *boleh* ada, tapi bukan penggerak. | Oh (2025), jurnal *TEXT*. [RISET · S11]. Label "tanpa konflik" adalah penyederhanaan populer. [TERVERIFIKASI · S12] |
| **Enam busur emosi** | Analisis sentimen 1.737 fiksi Project Gutenberg: *Rags to riches* (naik) · *Tragedy* (turun) · *Man in a hole* (turun-naik) · *Icarus* (naik-turun) · *Cinderella* (naik-turun-naik) · *Oedipus* (turun-naik-turun). | Reagan dkk. (2016), *EPJ Data Science*. [RISET · S13] |
| **Bentuk in-house** | Tanya → taruhan → belok → pilihan → jawab · Ki-Shō-Ten-Ketsu · Lubang (naik-turun-naik) · Eskalasi aturan · Misteri tertutup. | `craft.md` §2 (pelajaran episode kita). |

---

## 2. Prinsip inti

### P1 · Struktur adalah alat urut, bukan cetakan
- Vogler sendiri menulis bahwa urutan 12 tahapnya hanya satu variasi. Tahap bisa dibuang, diperluas, atau diacak
  tanpa kehilangan efeknya. [TERVERIFIKASI · S6]
- Kenn Adams tidak menganggap kesuksesan Pixar bergantung pada Story Spine. [TERVERIFIKASI · S8]
- Tips Coats disebut "rules" oleh media, bukan oleh Pixar. [TERVERIFIKASI · S9]
- **Tanya diri:** "Apakah aku memilih struktur ini karena premisnya butuh, atau karena aku hafal strukturnya?"

### P2 · Inti yang tidak boleh hilang saat dipadatkan
- Plot harus cukup panjang untuk menunjukkan perubahan nasib, tapi cukup pendek untuk diingat sekaligus.
  [TERVERIFIKASI · S1, VII]
- Semua struktur di atas memuat tiga unsur yang sama: **kondisi awal → gangguan/kontras → kondisi baru**.
  Itulah yang wajib bertahan. Yang lain (mentor, refusal, falling action, ally) adalah aksesori. [INTERPRETASI]

### P3 · Proporsi film tidak bisa dibawa mentah ke Shorts
- Dalam paradigma Field, setup memakan ±20–30 menit dari 120 (±¼ durasi). [TERVERIFIKASI · S2]
- Di Shorts kita, hook dtk 0–3 dan pertanyaan utama ≤ dtk 8 (lessons #1). Itu berarti "babak 1" kita ≈ **10–15%**
  durasi, sementara babak 3 justru relatif lebih besar karena payoff dan hening butuh ruang. [HIPOTESIS]
- Keputusan proyek: titik belok nada di ±dtk 40–50 untuk Shorts ±60 dtk (CLAUDE.md root, dengan variasi). Untuk
  90–120 dtk, titik itu bergeser proporsional. [TERVERIFIKASI (dok. proyek)] + [INTERPRETASI]

### P4 · Kishōtenketsu cocok untuk Shorts karena tidak butuh waktu membangun lawan
- Ki memberi dasar, shō membangunnya, ten menghadirkan unsur kontras yang memberi sudut pandang baru, dan ketsu
  merekonsiliasi. [RISET · S11]
- Oh mencatat struktur ini memungkinkan protagonis pasif dan struktur siklis tanpa resolusi konkret. [RISET · S11]
- **Peringatan dari data kita:** protagonis pasif adalah penyebab gagalnya *Gelas Tamu* (lessons #3). Jadi di Shorts
  kita, kishōtenketsu tetap butuh **"kamu" yang mengalami ten secara pribadi**, walau tanpa lawan. [INTERPRETASI]

### P5 · Pilih bentuk emosi dulu, babak kemudian
- Reagan dkk. menemukan 6 busur emosi dasar. Pada sampel mereka, *Icarus*, *Oedipus*, dan dua *Man in a hole*
  berturut-turut punya median unduhan tertinggi. Penulisnya mengingatkan bahwa unduhan hanya proksi kasar.
  [RISET · S13]
- Datanya berupa novel berbahasa Inggris, bukan video 60 dtk. Gunakan sebagai **kosakata** (naik/turun), bukan resep
  sukses. [INTERPRETASI]
- **Tanya diri:** "Di detik terakhir, penonton lebih tinggi atau lebih rendah daripada di detik 10? Berapa kali
  arahnya berbalik?" Untuk 60 dtk, 1–2 kali berbalik sudah maksimal. [HIPOTESIS]

### P6 · Ending dulu, struktur mengikuti
- Tips Coats: tentukan ending sebelum mengerjakan tengah, karena ending paling sulit. [TERVERIFIKASI · S10]
- Andrew Stanton (TED 2012): tahu ke mana cerita menuju. [TERVERIFIKASI · S14]
- craft.md §3: tulis kalimat pertama dan terakhir dulu. Struktur adalah jembatan di antara keduanya.

---

## 3. Penjelasan psikologis
- **Struktur = harapan yang bisa dimainkan.** Teori structural-affect (Brewer & Lichtenstein, 1982) mengaitkan
  susunan wacana dengan afek suspense, curiosity, dan surprise (modul 01). Struktur yang dikenal memberi penonton
  "peta". Belokan terasa karena peta itu ada. [RISET · S15] + [INTERPRETASI]
- **Freytag vs kishōtenketsu:** Oh mencatat grafik keduanya mirip (naik ke puncak lalu turun), tapi fokusnya beda.
  Freytag bertumpu pada ketegangan; kishōtenketsu bekerja secara induktif lewat pengungkapan bertahap. [RISET · S11]
  Artinya untuk Shorts: kalau tidak sempat membangun ketegangan, bangun **rasa ingin tahu** (apa yang akan terungkap
  berikutnya). [INTERPRETASI]
- **Akhir punya bobot lebih di ingatan.** Dalam eksperimen Kahneman dkk. (1993), peserta lebih memilih mengulang
  pengalaman sakit yang lebih panjang asalkan bagian akhirnya lebih ringan. Penilaian ingatan tidak menjumlahkan
  semua momen. [RISET · S16] Penerapannya ke cerita adalah [INTERPRETASI]: saat memadatkan, **korbankan tengah, jangan
  korbankan puncak dan akhir.**
- **Lingkaran (Harmon) memuaskan karena kembali.** Tokoh kembali ke titik awal dalam keadaan berubah (S7), sehingga
  penonton bisa membandingkan "sebelum" dan "sesudah" dalam satu bingkai. Inilah mekanisme bookend kita (*Pengganti*:
  penyeberangan pagi di awal dan di akhir). [INTERPRETASI]

---

## 4. Penerapan praktis

### 4.1 Tabel utama: struktur → Shorts → ketukan minimum → kegagalan saat dipadatkan
| Struktur | Paling cocok untuk Shorts jenis | Ketukan minimum (60–90 dtk) | Kegagalan saat dipadatkan |
|---|---|---|---|
| **Three-act** (Field) | tujuan + rintangan + satu pilihan mahal; drama kecil, petualangan, "tugas" dari surat tugas | **5**: premis/hook · PP1 (gangguan) · eskalasi (1–2) · PP2 (krisis + pilihan) · resolusi | babak 1 dibuat ¼ durasi sehingga penonton menggeser sebelum PP1; babak 2 jadi daftar rintangan tanpa sebab-akibat; resolusi dijelaskan narator |
| **Freytag** (5 babak) | ironi/tragedi: naik lalu jatuh (*Icarus*); "kejayaanmu ternyata awal kejatuhan" | **4–5**: eksposisi (1 kalimat) · rising · klimaks · (falling digabung) · katastrofe/denouement | falling action makan durasi sehingga antiklimaks; di Shorts, akhir harus *dekat* klimaks. Eksposisi panjang = hook mati |
| **Hero's Journey** (Vogler 12) | jarang ideal; petualangan "besar" lewat montage, atau parodi birokrasi (surat tugas = Call) | **5** dari 12: dunia biasa (implisit, ≤ 1 shot) · panggilan · ambang · ujian puncak · kembali membawa sesuatu | dipakai sebagai checklist 12 momen (> batas 8–10); mentor dan ally makan durasi; terasa epik tapi kosong emosi |
| **Story Circle** (Harmon 8) | perubahan diri "kamu" + bookend; cerita sehari-hari yang berputar balik | **4 pasang**: You+Need · Go+Search · Find+Take · Return+Change | "Take" (harga) dibuang demi waktu sehingga perubahan terasa murah; "Change" diucapkan narator, bukan ditunjukkan |
| **Story Spine** (Adams) | draf cepat apa pun; menguji sebab-akibat; cerita rutinitas yang terganggu | **6 kalimat**: Once upon a time · Every day · But one day · Because of that (1–2×) · Until finally · Ever since | "Every day" terlalu panjang; "Because of that" berubah jadi "lalu" (episodik); "Ever since" berubah jadi nasihat |
| **Kishōtenketsu** | absurd tenang, surreal, slice-of-life, emosional tanpa antagonis, komedi juxtaposisi, ending merinding yang sunyi | **4**: ki · shō · ten · ketsu | ten tidak terkait ki/shō sehingga terasa acak; ketsu tidak menyatukan sehingga penonton bertanya "terus?"; "kamu" cuma penonton (pasif) |
| **Tanya → taruhan → belok → pilihan → jawab** (in-house) | bentuk *Meteor v4* / *Voyager*; fakta nyata + pilihan bermakna | **5** | belok tanpa tanam; pilihan dilakukan tokoh lain |
| **Misteri tertutup** (in-house) | kejanggalan → petunjuk → tebakan salah yang wajar → jawaban adil (*Pengganti*) | **4–5** | petunjuk terlalu sedikit (curang) atau terlalu jelas (bisa ditebak dtk 10) |
| **Eskalasi aturan** (in-house) | satu aturan aneh → konsekuensi kecil → sedang → besar → harga terakhir | **4–5** | eskalasi datar (konsekuensi setara); harga terakhir tidak menyentuh "kamu" |
| **Coats' 22 tips** | bukan struktur; alat cek | — | dipakai sebagai template; dianggap "hukum Pixar" |

Status tabel: kolom "struktur" [TERVERIFIKASI · S2–S13]. Kolom "cocok untuk", "ketukan minimum", dan "kegagalan"
adalah [INTERPRETASI] berdasarkan pelajaran episode kita, belum diuji A/B.

### 4.2 Peta detik (proporsi awal untuk diuji) [HIPOTESIS]
| Struktur | 60 dtk | 90 dtk |
|---|---|---|
| Three-act | hook+premis 0–6 · PP1 6–12 · eskalasi 12–40 · PP2/pilihan 40–50 · resolusi 50–60 | 0–8 · 8–18 · 18–60 · 60–75 · 75–90 |
| Freytag | eksposisi 0–6 · rising 6–35 · klimaks 35–48 · katastrofe/denouement 48–60 | 0–8 · 8–55 · 55–72 · 72–90 |
| Hero's Journey (5 tahap) | panggilan 0–6 · ambang 6–14 · ujian (montage) 14–38 · ordeal 38–50 · kembali 50–60 | 0–8 · 8–18 · 18–50 · 50–70 · 70–90 |
| Story Circle (4 pasang) | You+Need 0–10 · Go+Search 10–30 · Find+Take 30–48 · Return+Change 48–60 | 0–12 · 12–40 · 40–68 · 68–90 |
| Kishōtenketsu | ki 0–8 · shō 8–34 · ten 34–48 · ketsu 48–60 | 0–10 · 10–50 · 50–70 · 70–90 |

Aturan pakai: hook dtk 0–3 dan pertanyaan utama ≤ dtk 8 berlaku di **semua** struktur. Hening 2–4 dtk di puncak
diambil dari jatah "tengah", bukan dari jatah akhir.

### 4.3 Pohon keputusan: 5 pertanyaan
1. **Apakah "kamu" mengejar sesuatu dan ada yang menghalangi?** Ya → three-act / tanya→jawab / eskalasi aturan.
   Tidak → lanjut ke 2.
2. **Apakah nilai cerita ada pada satu kontras atau pengungkapan, bukan pada perjuangan?** Ya → kishōtenketsu.
3. **Apakah cerita tentang "kamu" yang berubah dan kembali ke tempat semula?** Ya → Story Circle (bookend).
4. **Apakah nasib naik dulu lalu jatuh (ironi)?** Ya → Freytag / busur *Icarus*.
5. **Apakah ada misteri yang jawabannya mengubah arti?** Ya → misteri tertutup, dengan twist sesuai modul 09.
   Kalau tidak ada yang cocok: tulis dulu dengan **Story Spine** (6 kalimat). Biasanya bentuknya akan kelihatan.

### 4.4 Tiga episode yang berhasil, dipetakan [INTERPRETASI]
| Episode | Struktur yang paling mirip | Busur emosi | Catatan |
|---|---|---|---|
| *Kamu jadi dinosaurus di hari terakhir* | tanya → taruhan → belok → pilihan → jawab (three-act padat; PP2 = reveal "kamu meteornya") | *Cinderella*: naik (persahabatan) → turun (kamu penyebab akhir) → naik (fakta burung, hangat) | babak 1 sangat pendek; payoff fakta di akhir |
| *Voyager 1* | three-act dengan PP2 = pilihan (menoleh) | turun-naik pahit-manis | langkah "Return" Story Circle **dibalik**: tidak pernah pulang secara fisik, tapi "pulang" lewat salam di piringan emas. Lingkaran sengaja dipatahkan sehingga terasa bittersweet. |
| *Semua orang punya pengganti, kecuali kamu* | misteri tertutup + Story Circle | *Man in a hole* | You (belakangmu kosong) · Need (ingin bisa berhenti) · Go/Search (album lama) · Find (kamu pengganti Bapak) · Take (adik mulai jadi kamu) · Return (penyeberangan pagi) · Change (adik di samping, bukan di belakang) |

---

## 5. Contoh (baris orisinal)

### 5.1 Satu premis, tiga struktur
Premis latihan: *Setiap malam jam dindingmu menunjukkan pukul 25.00. Satu jam ekstra, cuma untukmu.*

**Three-act (60 dtk)**
- Hook: [VISUAL: jam dinding berdetak ke angka 25] "Jam dindingmu punya satu angka lebih banyak."
- PP1: "Satu jam ekstra, setiap malam. Kamu pakai buat tidur. Lalu buat main. Lalu buat kerja."
- Eskalasi (MAKA): "Makin kamu pakai, makin jam tetangga melambat."
- PP2 + pilihan: "Jam itu dipinjam dari orang lain. [jeda] Dari Ibu, yang tiap malam tertidur di kursi menunggumu."
  → kamu memutar jarum kembali.
- Resolusi: "Malam ini jam dindingmu berhenti di dua belas. Di ruang tengah, Ibu masih bangun."

**Story Circle (90 dtk, versi ringkas)**
- You/Need: "Kamu selalu kurang satu jam." · Go/Search: angka 25 muncul, kamu memanfaatkannya
- Find/Take: kamu dapat semua yang kamu mau, *tapi* waktumu bersama orang rumah ikut hilang
- Return/Change: kembali ke jam dua belas, kali ini duduk di ruang tengah. Bookend: "Kamu masih kurang satu jam.
  Sekarang kamu tahu jam itu buat siapa."

**Kishōtenketsu (60 dtk, premis lain yang memang tanpa lawan)**
Premis: *Loket Barang Hilang Panitia: semua benda yang hilang di dunia berakhir di sini.*
- Ki: "Hari pertamamu jaga loket Barang Hilang."
- Shō: "Kaus kaki sebelah. Ribuan. Pulpen. Tutup botol. Satu payung yang selalu ditinggal di angkot."
- Ten: [SFX: stempel] "Lalu datang kotak berlabel namamu. Isinya: tidur siang waktu kamu umur tujuh."
- Ketsu: "Sore itu kamu tutup loket lebih awal. Pulang. Dan, untuk pertama kalinya sejak SD… tidur siang."
- Catatan: tidak ada lawan, tapi "kamu" mengalami ten secara pribadi (P4).

### 5.2 Story Spine sebagai draf 6 kalimat
> Dulu… kamu petugas stempel di Panitia. · Setiap hari… kamu mencap 10.000 surat tugas tanpa membaca. ·
> Tapi suatu hari… kamu membaca satu, dan namanya namamu. · Karena itu… kamu mencoba menunda stempelnya. ·
> Sampai akhirnya… kamu sadar: kalau kamu tidak mencap, orang lain yang mencap. · Sejak itu… kamu membaca setiap surat
> sebelum mencapnya.
Uji: setiap kalimat harus *akibat* kalimat sebelumnya. Kalau satu kalimat bisa diawali "lalu", kalimat itu lemah.

### 5.3 Referensi terkenal (satu baris saja; pengetahuan umum, **tidak** diverifikasi di modul ini)
- *Star Wars* (1977): contoh yang paling sering dipakai untuk menjelaskan Hero's Journey.
- Komik empat panel (*yonkoma*): sering disebut sebagai wadah kishōtenketsu. Empat panel ≈ empat ketukan Shorts.
  [INTERPRETASI]
- *Community* / *Rick and Morty*: serial Harmon yang sering dianalisis memakai Story Circle.

---

## 6. Kesalahan umum
| Kesalahan | Gejala | Perbaikan |
|---|---|---|
| Template sebelum premis | semua episode terasa sama (pelanggaran "inauthentic/mass-produced" di policy) | pilih lewat pohon keputusan §4.3; variasikan struktur antar episode |
| Babak 1 film-size | dtk 0–15 dipakai untuk aturan dunia | satu kalimat aturan; sisanya ditunjukkan sambil jalan |
| 12 tahap = 12 momen | Hero's Journey jadi montage tanpa rasa | pertahankan 5 tahap (§4.2) |
| Kishōtenketsu tanpa ketsu | ten aneh, lalu video selesai | ketsu wajib menyatukan ten dengan ki (lebih baik lewat gambar yang menggema ki) |
| Ten yang acak | kontras tidak berhubungan dengan yang sudah dibangun | ten harus memakai bahan dari ki/shō, hanya dari sudut lain |
| Change diucapkan | "Dan sejak itu kamu berubah jadi lebih baik" | tunjukkan perubahan lewat tindakan yang menggema adegan awal |
| Falling action panjang | 15 dtk setelah klimaks berisi penjelasan | akhiri ≤ 10 dtk setelah klimaks; biarkan hening yang bekerja |
| Menganggap Coats/Vogler/Harmon "hukum" | debat "struktur ini wajib ada mentor" | ingat P1: penyusunnya sendiri bilang fleksibel |

---

## 7. Teknik lanjutan
1. **Struktur bertingkat.** Kerangka besar three-act, tapi satu ketukan komedi di babak awal dibentuk sebagai
   kishōtenketsu mini 4 shot (setup · ulang · belok · punchline). [INTERPRETASI]
2. **Kishōtenketsu berlapis.** Oh mencatat beberapa kishōtenketsu bisa ditumpuk menjadi satu kishōtenketsu besar
   (S11). Untuk Shorts 120 dtk: dua siklus kecil dengan ten berbeda, lalu satu ten besar. [RISET + HIPOTESIS]
3. **Lingkaran yang dipatahkan.** Sengaja menghapus "Return" (Voyager) menghasilkan rasa bittersweet. Lingkaran yang
   tidak menutup terasa sebagai kehilangan, *asal* penonton tahu lingkarannya seharusnya menutup. [INTERPRETASI]
4. **Mulai sedekat mungkin ke akhir.** Ini tips Vonnegut (S17). Untuk Shorts: buka di PP1, bukan di dunia biasa.
   "Dunia biasa" cukup tersirat dari satu shot. [TERVERIFIKASI · S17] + [INTERPRETASI]
5. **Freytag terbalik (*Oedipus*: turun-naik-turun).** Harapan palsu di tengah membuat jatuh terakhir lebih terasa.
   Pakai untuk ending merinding. Busur ini termasuk yang unduhannya tinggi di S13. [RISET + INTERPRETASI]
6. **Surat tugas sebagai "Call to Adventure" gratis.** Signature brand kita otomatis menjalankan tahap Panggilan.
   Hemat dtk, asalkan isi tugasnya sendiri sudah memancing pertanyaan. [INTERPRETASI]
7. **Uji ganti struktur.** Tulis ulang premis yang lemah dengan struktur lain dalam 6 kalimat (Story Spine). Kalau
   tetap lemah di semua struktur, masalahnya ada di premis, bukan di struktur. [HIPOTESIS]

---

## 8. Kapan dipakai
- **Langkah arsitektur** (engine story-director): memilih bentuk setelah premis disetujui.
- **Saat draf terasa "ngalor-ngidul":** petakan ke tabel §4.1 untuk melihat ketukan mana yang hilang.
- **Saat semua episode mulai terasa sama:** rotasikan struktur dan busur emosi antar episode.
- **Saat memadatkan naskah 120 dtk ke 60–90 dtk:** potong menurut kolom "ketukan minimum".

## 9. Kapan JANGAN dipakai
- **Jangan pakai struktur untuk menutupi premis lemah.** Struktur hanya mengatur urutan; ia tidak membuat ide jadi
  menarik.
- **Jangan pakai Hero's Journey penuh** untuk 60 dtk. Terlalu banyak tahap.
- **Jangan pakai kishōtenketsu** kalau premisnya memang perjuangan melawan sesuatu. Kontras tanpa taruhan akan terasa
  datar bila penonton menunggu konflik yang dijanjikan hook.
- **Jangan pakai proporsi film** (Field) untuk menghitung detik Shorts.
- **Jangan jadikan data Reagan dkk.** dasar klaim "busur X lebih viral". Itu data unduhan novel, bukan retensi video.
- **Jangan menyamakan pola dengan nada.** Struktur tidak menentukan lucu atau gelap. Default lucu → twist gelap tetap
  harus divariasikan (keputusan proyek).

---

## 10. Sumber
Semua URL dibuka atau dicari pada 2026-11-26.

| # | Sumber | URL | Catatan |
|---|---|---|---|
| S1 | Aristoteles, *Poetics* VII (awal-tengah-akhir, ukuran plot), terj. Butcher | https://classics.mit.edu/Aristotle/poetics.html | dibaca |
| S2 | Syd Field, *Screenplay: The Foundations of Screenwriting* (1979); ringkasan paradigma & posisi plot point | https://en.wikipedia.org/wiki/Screenplay_(book) · https://www.studiobinder.com/blog/syd-field-screenwriting | ringkasan sekunder; buku tidak dibaca |
| S3 | Gustav Freytag, *Freytag's Technique of the Drama*, terj. E. J. MacEwan (cet. 1900, ©1894; ditulis 1863) | https://archive.org/details/freytagstechniqu00freyuoft | metadata & daftar isi |
| S4 | Utrecht Dramaturgy Database, "Die Technik des Dramas" (pengaruh Freytag pada konsep piramida) | https://dramaturgydatabase.hum.uu.nl/record/die-technik-des-dramas/ | ringkasan |
| S5 | Joseph Campbell, *The Hero with a Thousand Faces* (1949); ringkasan pola keberangkatan–transformasi–kembali | https://theconversation.com/are-you-monomythic-joseph-campbell-and-the-heros-journey-27074 | sekunder |
| S6 | Christopher Vogler, "A Practical Guide to *The Hero with a Thousand Faces*" (memo 1985); *The Writer's Journey* (1992) | https://ilacp.memberclicks.net/vogler-7-page-memo · https://en.wikipedia.org/wiki/Christopher_Vogler | memo dibaca (12 tahap + catatan fleksibilitas) |
| S7 | Dan Harmon, "Story Structure 101" (Channel 101 Wiki); ringkasan 8 langkah | https://channel101.fandom.com/wiki/Story_Structure_101:_Super_Basic_Shit (402 saat dibuka) · https://nofilmschool.com/2018/04/understanding-dan-harmons-story-circle-through-lens-dark-knight · https://en.wikipedia.org/wiki/Dan_Harmon | sekunder; nama 8 langkah konsisten di banyak sumber |
| S8 | NPR (23 Jun 2026), "Meet the creator of the Story Spine" (wawancara Kenn Adams) | https://www.kunc.org/2026-06-23/meet-the-creator-of-the-story-spine-an-8-sentence-tool-to-create-and-analyze-stories · https://www.npr.org/transcripts/nx-s1-5750619 | dibaca (mirror stasiun NPR) |
| S9 | Cartoon Brew (19 Okt 2013), komentar tentang "22 Rules" & Joe Ranft | https://cartoonbrew.com/ideas-commentary/must-read-commentary-on-pixar-joe-ranft-and-the-22-rules-of-storytelling-90047.html | dibaca |
| S10 | NYFA, "Pixar's Rules for Great Storytelling" (daftar tips Emma Coats) | https://www.nyfa.edu/student-resources/pixars-rules-for-great-storytelling/ | dibaca; tweet asli tidak dicek |
| S11 | Oh, G. (2025). Kishōtenketsu and its potential applications to prose writing. *TEXT*, 29(2), 1–19. DOI 10.52086/001c.146391 | https://doi.org/10.52086/001c.146391 · https://textjournal.scholasticahq.com/article/146391-kishotenketsu-and-its-potential-applications-to-prose-writing | PDF dibaca sebagian (definisi, perbandingan Freytag, konflik, protagonis pasif, struktur bertumpuk) |
| S12 | "Kishōtenketsu", Wikipedia (label "tanpa konflik" sebagai penyederhanaan) | https://en.wikipedia.org/wiki/Kish%C5%8Dtenketsu | ringkasan |
| S13 | Reagan, A. J., Mitchell, L., Kiley, D., Danforth, C. M. & Dodds, P. S. (2016). The emotional arcs of stories are dominated by six basic shapes. *EPJ Data Science*, 5, 31. DOI 10.1140/epjds/s13688-016-0093-1 | https://doi.org/10.1140/epjds/s13688-016-0093-1 · https://arxiv.org/abs/1606.07772 | dibaca (ar5iv): 6 busur + temuan unduhan |
| S14 | Andrew Stanton, "The clues to a great story" (TED 2012); ringkasan MPR News | https://www.ted.com/talks/andrew_stanton_the_clues_to_a_great_story · https://www.mprnews.org/story/2012/03/12/what-makes-a-great-story | ringkasan; transkrip tidak terambil |
| S15 | Brewer & Lichtenstein (1982), *Journal of Pragmatics* 6, 473–486 | https://core.ac.uk/display/4825998 | abstrak |
| S16 | Kahneman, D., Fredrickson, B. L., Schreiber, C. A. & Redelmeier, D. A. (1993). When more pain is preferred to less: Adding a better end. *Psychological Science*, 4(6), 401–405 | https://doi.org/10.1111/j.1467-9280.1993.tb00589.x | abstrak |
| S17 | Kurt Vonnegut, 8 tips menulis cerpen (pengantar *Bagombo Snuff Box*, 1999), via The Marginalian | https://www.themarginalian.org/2012/04/03/kurt-vonnegut-on-writing-stories/ | dibaca |

**Celah yang diketahui:**
- Tidak ada riset yang kami temukan yang menguji struktur naratif khusus pada video vertikal 30–120 dtk. Semua
  proporsi detik (§4.2) adalah [HIPOTESIS] dan sebaiknya dicatat di `learning/hypotheses.md` bila diuji.
- Teks asli Harmon (Channel 101) dan tweet asli Coats tidak terbaca langsung; dipakai versi sekunder yang konsisten.
- Buku Field, Campbell, dan Vogler tidak dibaca utuh; klaim spesifik dibatasi pada yang dikonfirmasi sumber di atas.
