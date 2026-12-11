# Uji sistem 05 · "Semua orang punya pengganti, kecuali kamu" (membangun ulang Ep07)

> Uji akhir Story Intelligence System (D-082) · 2026-11-26 · konsep E
> **Status:** draf terbaik untuk G4. Belum dikunci user. Tidak ada VO, audio, atau render. Tidak ada file lain yang
> diubah.
> **Modul yang dibaca:** 02 · 04 · 05 · 07 · 08 · 09 (§1–4) · 11 · 13 · 14; sekilas 10 (§A, §D) dan 06 (§A–C). Ditambah
> `engine/story-director.md`, `engine/scoring.md`, `learning/hypotheses.md`, dan `CLAUDE.md` root (policy).
> **Bahan versi lama:** `docs/fase2/naskah/07-yang-berdiri-di-belakangmu.md`, `episodes/07-belakangmu/episode.json`
> dan `words.json`, `docs/publish/performa.md`, `.claude/skills/story-research/references/lessons-from-our-episodes.md`.
> **Fakta nyata di naskah:** tidak ada, jadi tidak ada sumber luar yang perlu dicek.

## 0. Ringkasan
- **Pendekatan terpilih:** E3 *"Kamu yang nyari pengganti"*.
  - Mesin: **Ironi** (keinginan terkabul, lalu harus ditolak), dengan bumbu Misteri.
  - Struktur: three-act padat ditutup bookend.
- **Naskah final v2:** 147 kata, estimasi ±82–93 dtk. Versi terbit: 165 kata, 103 dtk.
- **Skor:** v1 7,5 → v2 **8,1**. Nilai terendah 7 (orisinalitas).
- **Kelemahan terbesar:** twist inti ("kamu sendiri pengganti") sama dengan video yang sudah ditonton 1,3 rb orang.
  Kebaruannya bergantung pada bingkai ironi.

---

## 1. Analisis versi lama (Ep07)

**Data [TERVERIFIKASI]:**
- 165 kata, durasi nyata 103 dtk (`words.json`), jadi tempo keseluruhan 1,60 kata/dtk.
- 16 potongan narasi + 3 hening (1,5 / 2 / 3 dtk).
- 1,3 rb view, campur tangan user **tinggi** (`performa.md`).
- Judul: "Semua Orang Punya Pengganti. Kecuali Kamu."

**Catatan jujur:** kita tidak tahu *kenapa* video ini naik. Pengganggunya campur tangan user dan umur video (H-01).
Analisis di bawah adalah [INTERPRETASI] atas naskahnya, bukan penjelasan sebab.

### 1.1 Yang dipertahankan (inti yang terbukti)
| Unsur | Baris lama | Kenapa dipertahankan |
|---|---|---|
| Hook kontradiksi 6 kata + salinan abu-abu | #1 | Terbaca tanpa suara. Judulnya satu-satunya di channel yang tembus 1 rb. |
| Aturan satu kalimat + contoh barista | #2 | Aturan dunia ditunjukkan, bukan dijelaskan. "Dunia nggak sempat sedih" = kalimat paling khas. |
| Bangga → TAPI tak boleh capek | #5–6 | Taruhan personal yang konkret. |
| Anafora tiga + "Kata Ibu, kamu makin mirip Bapak" | #7–8 | Tanam yang adil. Item ketiga paling personal (rapor adik). |
| Foto: anak abu-abu di belakang Bapak + twist satu kalimat | #11–12 | Reveal yang mengubah arti hook (modul 09 P4). |
| Toples uang jajan + latihan niru tanda tangan | #15 | Detail spesifik, Indonesia banget. |
| Pilihan tanpa kata (hening 3 dtk) + bookend zebra cross | #17–19 | Lolos uji bisu. Gambar awal kembali dengan arti baru. |

### 1.2 Yang diperbaiki
| # | Kelemahan | Bukti di naskah lama | Arah perbaikan |
|---|---|---|---|
| W1 | "Kamu" tidak menginginkan sesuatu yang konkret sampai ±dtk 27, dan menemukan jawaban secara pasif | #6 (keinginan baru tersirat); #9 "Malam itu kamu buka album lama." | Keinginan eksplisit ≤ dtk 16, lalu dua usaha aktif |
| W2 | Satu kalimat lore Panitia tidak mengubah nasib "kamu" (T3), dan aset dinding gantungannya mahal | #4 "Panitia Hari Kiamat membagikannya rata…" | Dibuang (H-04: lore tipis/opsional) |
| W3 | Aturan "pengganti nggak punya pengganti" baru dinyatakan di akhir, tidak ditanam (diakui di kritik diri versi lama) | #12 | Ditanam lewat gambar: di belakang barista baru kosong. Ditambah usaha Dimas yang gagal. |
| W4 | Dua reveal terpisah, disambung "Lalu suatu malam…" | #14 | Satu belokan (keinginan terkabul) yang memicu dua reveal berantai |
| W5 | Lelucon tanpa fungsi cerita | #3 pengganti bos "kurang sabar" | Diganti lelucon yang sekaligus petunjuk (Dimas, token) |
| W6 | Kalimat akhir abstrak: memilih apa? | #19 "Dan kali ini… kamu yang memilih." | Kata kerja yang membalik keinginan awal |
| W7 | Frame 0 butuh ±1,5 dtk sampai penonton sadar belakangmu kosong (kritik diri versi lama) | P01–P02 | Penanda posisi di lantai: punya semua orang terisi, punyamu kosong |
| W8 | 103 dtk; banyak kalimat transisi | #9, #14, #16 | Target ±85–90 dtk |

---

## 2. Langkah 1 · Evaluasi ide (bentuk rebuild)
| # | Pertanyaan | Jawaban | Alasan |
|---|---|---|---|
| 1 | Menarik tanpa lore? | **ya** | Kontradiksi 6 kata. Satu-satunya judul kita yang tembus 1 rb [TERVERIFIKASI angka; sebab = INTERPRETASI]. |
| 2 | Paham ≤ 3 dtk? | **lemah → ya** | Versi lama butuh ±1,5 dtk. Tambalan: penanda lantai kosong di frame 0 (W7). |
| 3 | Kail emosi? | **ya** | Tergantikan, tak boleh capek, anak sulung (H-03). |
| 4 | Visual/cover? | **ya** | Salinan abu-abu adalah gambarnya. |
| 5 | Muat 60–120 dtk? | **ya** | Satu aturan dunia. |
| 6 | Potensi naratif? | **ya** | Keinginan → harga → pilihan. |
| + | Masih menarik untuk penonton Ep07? | **lemah** | Twist inti sama. Tambalan: ubah **mesin** (ironi), bukan sekadar memoles. |

**Hasil:** lolos (0 "tidak"). Dua "lemah" ditambal di arsitektur.

---

## 3. Tiga pendekatan berbeda

| | **E1 · Misteri dipoles** | **E2 · Dari belakang (POV adik)** | **E3 · Kamu yang nyari pengganti** |
|---|---|---|---|
| Mesin | Mystery → Emotional | Emotional (reveal ikatan) + ironi dramatik | **Irony** (keinginan terkabul berbalik) + bumbu Mystery |
| Struktur | misteri tertutup + Story Circle (rangka Ep07) | Story Circle dari sudut yang mengikuti | three-act padat: keinginan → 2 usaha → terkabul → harga → pilihan → bookend |
| Frame pertama | zebra cross; semua diikuti salinan abu-abu; belakangmu kosong | dapur jam 01.00: kakak menghitung tagihan; kamu (kecil, syal merah) melangkah ke ruang kosong di belakangnya, lalu jadi abu-abu | zebra cross yang sama + penanda lantai: punya semua orang terisi, punyamu kosong |
| Kalimat pertama | "Semua orang punya pengganti. Kecuali kamu." | "Belakang kakakmu kosong. Kamu mau ngisi." | "Semua orang punya pengganti. Kecuali kamu." |
| Mekanisme emosi | celah informasi ("kenapa kosong?") → pengenalan diri → terharu | kelembutan + penonton tahu harganya, adik belum → terharu | penonton ikut **berharap** kamu dapat pengganti → harapan terkabul jadi harga → pilihan mahal |
| "Kamu" aktif? | menemukan (album), memilih di akhir | aktif belajar, tapi pilihan puncak milik kakak | aktif sejak ±dtk 10 (dua usaha) + pilihan puncak |
| Risiko utama | sama dengan video terbit; "kamu" pasif ±60 dtk | identifikasi pindah ke anak; hook butuh konteks "kakakmu" | twist inti dikenal penonton lama; beat lebih banyak |

**Dipilih: E3.** Alasannya:
- Keinginan konkret ("satu hari libur") muncul di ±dtk 10. Ini menutup W1.
- Hook, aturan, tanam, dan foto lama tetap utuh. Inti yang terbukti tidak dibuang.
- Mesinnya baru: penonton **mendukung** sesuatu yang ternyata harus ditolak. Ini bentuk "kemenangan yang ada harganya"
  (modul 07, teknik 3).
- Ending membalik keinginan awal, bukan sekadar menyimpulkan.

**Kenapa E1 kalah:**
- Hasilnya video yang sama dengan polesan. Untuk channel yang sama, itu mendekati konten berulang (policy A.4).
- Kelemahan terbesarnya tetap: "kamu" tidak menginginkan apa-apa sampai lewat sepertiga durasi.
- Memoles tidak mengubah pengalaman menonton.

**Kenapa E2 kalah:**
- Penonton 15–35 lebih banyak berada di posisi *yang memikul*, bukan *yang mengikuti* (H-03: tema tergantikan).
- Pilihan di puncak dilakukan kakak, bukan "kamu". Itu pelajaran Gelas Tamu (lessons #3).
- "Kakakmu" butuh konteks, sehingga uji paham ≤ 3 dtk melemah.
- Hook terbukti ("Kecuali kamu") hilang.

---

## 4. Langkah 2 · Mesin cerita
- **Mesin utama: Irony.** Hasil berlawanan dengan niat. Kamu ingin pengganti supaya bisa istirahat. Saat pengganti
  akhirnya datang, itu adikmu, dan kamu harus menolaknya.
- **Bumbu: Mystery.** "Kenapa cuma belakangmu yang kosong?" ditahan sampai ±dtk 72.
- **Kenapa bukan Mystery sebagai mesin utama:** itu E1. Kalau misterinya yang utama, "kamu" hanya penyelidik.
- **Kenapa bukan Emotional Tragedy:** tidak ada kehilangan yang tak bisa dicegah. Ceritanya tentang pilihan, dan
  tragedi akan mencabut agensi itu.
- **Struktur:** three-act padat (modul 04 §4.1) dengan PP2 = keinginan terkabul. Ditutup bookend (Return/Change ala
  Story Circle).
- **Busur emosi:** ringan-lucu (naik) → jatuh (adik, lalu foto) → naik pahit-manis (pilihan + bookend). Kira-kira
  *Cinderella* dengan ending pahit-manis.
- Konsep F (`06-lahir-miskin.md`) sengaja memakai struktur lain (kishōtenketsu + satu jam).

## 5. Langkah 3 · Arsitektur
- **Premis sentral:** Semua orang punya pengganti kecuali kamu. Kamu cuma mau libur sehari, dan waktu akhirnya ada yang
  berdiri di belakangmu, itu adikmu.
- **Tokoh utama:** "kamu", anak sulung ±24 tahun, pegawai kantor. Ciri visual: syal merah + jam tangan pria
  kebesaran (punya Bapak).
- **Motivasi:**
  - want: satu hari libur, yang berarti butuh pengganti;
  - need: tidak mewariskan perannya ke adik, dan menjadi kakak, bukan "orang tua kedua".
- **Konflik:** tidak ada yang bisa maju menggantikanmu. Saat akhirnya ada, harganya adikmu sendiri.
- **Taruhan (terasa ≤ 8 dtk lewat gambar kosong + "Kecuali kamu"):**
  - eksternal: istirahat, listrik rumah;
  - relasional: adik jadi "kamu" berikutnya;
  - internal: menerima bahwa kamu sendiri pengganti.
- **Eskalasi (TAPI/MAKA):**
  1. kantor: Dimas sudah belajar semua kerjaanmu, **TAPI** belakangmu tetap kosong;
  2. rumah: kantor aman, **TAPI** token listrik bunyi, semua menoleh ke kamu;
  3. masa kecil: **MAKA** terlihat sejak kapan, lewat anafora tiga;
  4. adik: keinginan terkabul, **TAPI** yang datang adikmu.
- **Curiosity gap:** "kenapa kosong?" dibuka dtk 0, dijawab ±dtk 72–77. Pertanyaan kedua, "dapat libur nggak?", dibuka
  ±dtk 10 dan dibalik di kalimat terakhir.
- **Pivot:** ±dtk 47 ("akhirnya ada yang berdiri di belakangmu"). Tanamnya ada di tabel di bawah (≥ 2 per twist).
- **Payoff emosional:** haru-hangat, pahit-manis.
- **Ending:** "Semua orang punya pengganti. Kecuali kamu. Kali ini… kamu yang nolak."

**Kartu aturan dunia (modul 10 §C):**
1. **Aturan:** setiap orang diikuti salinan abu-abu, yaitu penggantinya: orang yang diam-diam mempelajari
   *perannya*.
2. **Penegak:** tidak disebut. Panitia nol kalimat (H-04).
3. **Konsekuensi:** kalau orang itu pergi, penggantinya maju dan jadi berwarna. Dunia tidak sempat sedih.
4. **Batas:**
   - yang diganti *peran*, bukan pekerjaan;
   - di belakang orang yang baru maju, kosong, sampai ada yang mulai mempelajari perannya.
5. **Uji konsistensi:**
   - barista baru, belakangnya kosong ✔
   - Dimas belajar pekerjaan, bukan peran, jadi tetap kosong ✔
   - kamu maju umur 12, jadi kosong selama 12+ tahun ✔
   - adik mulai belajar peranmu, jadi dia muncul ✔

**Tanam → tuai:**
| Tanam | Baris v2 | Lapis | Dituai di |
|---|---|---|---|
| Calon barista yang memperhatikan seniornya lalu maju | b2 (visual) | struktural | b9 (adik belajar peranmu) |
| Di belakang barista baru: kosong | b2 (visual, tahan 0,5 dtk) | visual | b11 (pengganti = belakangnya kosong) |
| Dimas belajar kerjaan, belakangmu tetap kosong | b4 | verbal | b5–b6 (peranmu di rumah, bukan di kantor) |
| Token, ujung meja, rapor sejak umur dua belas | b5–b6 | verbal | b10 (foto, umur dua belas) |
| Adik meniru gerak tanganmu saat kamu tanda tangan rapor | b6 (visual) | visual | b9 (latihan niru tanda tangan) |
| "Makin mirip Bapak" + jam tangan Bapak | b7 | verbal + visual | b10–b11 |

---

## 6. Langkah 4 · Desain retensi

Detik dihitung dari naskah v2 pada ±1,75 kata/dtk ditambah tag jeda.

| # | Detik | Kejadian (terlihat) | Pertanyaan terbuka | Info baru | Tegangan |
|---|---|---|---|---|---|
| 1 | 0–3,9 | zebra cross; salinan abu-abu di belakang semua orang; penandamu kosong | kenapa cuma kamu? | dunia + kejanggalan | 3 |
| 2 | 3,9–10,2 | barista pergi; calon barista maju, jadi berwarna; di belakangnya kosong | apa artinya buatmu? | aturan dunia | 2 |
| 3 | 10,2–16,5 | kalender meja, satu tanggal dilingkari; kamu menguap | bisakah kamu libur? | keinginan + taruhan | 3 |
| 4 | 16,5–23,8 | Dimas mencatat; salinan Dimas ikut mencatat; belakangmu kosong | kenapa gagal? | pekerjaan ≠ peran | 3 |
| 5 | 23,8–32,2 | cuti; token berbunyi; Ibu dan adik menoleh ke kamu | peran apa yang kamu pegang? | perannya di rumah | 3 |
| 6 | 32,2–43,6 | struk token; kursi ujung meja; rapor + adik meniru | sejak kapan? kenapa? | umur dua belas; posisi Bapak | 3 (napas) |
| 7 | 43,6–47 | Ibu menatap; jam tangan Bapak di pergelanganmu | Bapak ke mana? | kamu "jadi" Bapak | 3 |
| 8 | 47–54,3 | dapur jam 01.00; siluet kecil muncul; kamu tersenyum | siapa itu? | keinginan terkabul | 4 |
| 9 | 54,3–62,2 | adik dengan toples TOKEN + kertas tanda tangan tiruan | apa yang akan kamu lakukan? | harga: adik mewarisi | 5 |
| 10 | 62,2–77 | foto: kamu kecil, abu-abu, di belakang Bapak → twist | (pertanyaan utama terjawab) | kamu sendiri pengganti | 5 |
| 11 | 77–80 | hening: adik dipindah ke sampingmu | — | pilihan | 4 |
| 12 | 80–84 | zebra cross pagi; bergandengan sejajar | — | bookend gambar | 3 |
| 13 | 84–92,5 | kalimat hook + "kamu yang nolak" | — | arti hook berubah | 4 |

**Cek tabel:**
- **Bosan:** tidak ada baris tanpa info baru. Baris 7 pendek (3,4 dtk), dan menambah "mirip Bapak".
- **Kurva:** naik umum. Satu jeda napas di 6–7 sebelum belokan. Puncak di 9–11.
- **Dua baris terlemah dan alternatifnya (untuk G4):**
  - Baris 2 (tegangan 2). Alternatif: "Kalau ada yang pergi, penggantinya langsung maju. Nggak ada yang sempat kangen."
  - Baris 7. Alternatif yang lebih visual: "Kata Ibu, caramu ngitung uang persis Bapak."
  - Versi di naskah dipertahankan karena terbukti di Ep07.
- **Ending:** sepadan. Kalimat terakhir menjawab dua pertanyaan sekaligus: kenapa kosong (b11), dan nasib keinginan
  libur (b3).
- **Cliffhanger palsu:** tidak ada. "Kamu hampir lega" adalah kemajuan nyata (keinginan terkabul).

**Buku besar loop (modul 05 §6.3):**
| Loop | Dibuka | Kalimat/visual | Dibayar | Pembayaran |
|---|---|---|---|---|
| utama | 0–3,9 | "Kecuali kamu" + penanda kosong | 72–77 | "karena kamu sendiri pengganti" |
| kecil 1 (keinginan) | 10,2–16,5 | "satu hari libur… ada yang gantiin" | 47–62, lalu 84–91 | pengganti datang (adik), lalu kamu tolak |
| kecil 2 | 16,5–23,8 | Dimas gagal | 23,8–32,2 | perannya di rumah (token) |
| kecil 3 | 47–54,3 | "ada yang berdiri di belakangmu" | 54,3–62,2 | adikmu |

**T6 · Siapa tahu apa, kapan:**
| Detik | Penonton tahu | "Kamu" tahu | Tokoh lain tahu | Narator |
|---|---|---|---|---|
| 0–32 | kamu tak punya pengganti; perannya di rumah | sama | Ibu menoleh ke kamu (tahu siapa yang memegang) | menahan alasan |
| 47–62 | ada siluet kecil | sama | adik tahu dia sedang belajar jadi kamu | menahan identitas ±2 dtk |
| 62–77 | foto lama | sama | Ibu (tersirat) tahu sejak dulu | membuka. Tidak berbohong: aturan b2 tetap berlaku. |

Horizon narator: kala kini dengan lompatan waktu, konsisten.

---

## 7. Langkah 5 · Naskah v1 (draf pertama, 164 kata)
| # | Narasi v1 | Kata |
|---|---|---|
| 1 | Semua orang punya pengganti. [jeda 0.5s] Kecuali kamu. | 6 |
| 2 | Kalau ada yang pergi, penggantinya maju selangkah. Dunia nggak sempat sedih. | 11 |
| 3 | Ada yang sabar nunggu giliran. Ada juga yang… kurang sabar. | 10 |
| 4 | Kamu cuma pengen satu hari libur. Buat itu, kamu butuh pengganti. | 11 |
| 5 | Kamu ajarin Dimas semua kerjaanmu. Dia nyatet. Rapi banget. [jeda 0.4s] Belakangmu tetap kosong. | 12 |
| 6 | Kamu nekat cuti sehari. Kantor aman. [jeda 0.4s] Jam dua siang, token listrik bunyi. Semua mata… ke kamu. | 16 |
| 7 | Sejak umur dua belas, kamu yang beli token. Kamu yang duduk di ujung meja. Kamu yang tanda tangan rapor adikmu. | 20 |
| 8 | Kata Ibu, kamu makin mirip Bapak. | 6 |
| 9 | Lalu suatu malam, akhirnya… ada yang berdiri di belakangmu. [jeda 0.4s] Kamu hampir lega. | 12 |
| 10 | Kecil. Abu-abu. [jeda 0.5s] Adikmu. Diam-diam nyisihin uang jajan buat token. Latihan niru tanda tanganmu. | 13 |
| 11 | Kamu kenal posisi itu. [jeda 1s] Di foto lama, di belakang Bapak, berdiri anak dua belas tahun. Abu-abu. Kamu. | 17 |
| 12 | Kamu nggak pernah punya pengganti… karena kamu sendiri pengganti. | 9 |
| 13 | [HENING 3s] | – |
| 14 | Paginya, kalian nyeberang bareng. Dia di sampingmu. Bukan di belakang. | 10 |
| 15 | Semua orang punya pengganti. Kecuali kamu. [jeda 0.8s] Kali ini… kamu yang nolak. | 11 |

## 8. Langkah 6 · Edit tanpa ampun (modul 14)
| Uji | Baris v1 | Temuan | Perbaikan di v2 |
|---|---|---|---|
| T2/T3 | b3 | Lelucon "kurang sabar" tidak menanam apa pun dan tidak menyentuh taruhan "kamu" | **dipotong** (−10 kata). Fungsi napas lucu dipindah ke b5 (salinan Dimas) |
| T8 | b4–b6 | Tiga kalimat berturut diawali "Kamu…" (dilarang Langkah 5), lalu disambung anafora "Kamu yang…" | b4: "Syaratnya: ada yang gantiin." · b5: "Dimas kamu ajarin…" · b6: "Senin itu, kamu nekat cuti." |
| T2 | b6 | "Jam dua siang" = detail tanpa fungsi | "Terus token listrik bunyi." |
| T3 | b9 | "Lalu" = sambungan kosong; seharusnya TAPI/MAKA | "Sampai suatu malam…" (sambungan sebab-waktu) |
| T4/T10 | b11 | "Kamu kenal posisi itu" pasif; 17 kata; "berdiri anak dua belas tahun… Kamu" mengulang | "Kamu pernah berdiri di situ." (pengenalan aktif) + dipadatkan jadi 15 kata |
| T2/T7 | b14 | "Bukan di belakang." menjelaskan gambar yang sudah bicara | **dipotong** |
| Opening | b1 | Bukan kalimatnya, tapi frame 0 yang lambat terbaca (W7) | penanda posisi di lantai (visual) |
| Plot mudah ditebak | b11–b12 | Penonton Ep07 sudah tahu twist-nya | **tidak bisa ditutup sepenuhnya.** Mitigasi: belokan dipindah ke keinginan terkabul (b8), sehingga yang dinikmati adalah ironinya. Dicatat sebagai keraguan #1. |
| Terjemahan? | semua | Tidak ditemukan *adalah/di mana/sebuah/telah*. Register "kamu/nggak/pengen/nyatet" konsisten. | — |

**Diff v1 → v2:** 164 → 147 kata (**−10,4 %**).
- Dipotong: b3, "Jam dua siang", "Bukan di belakang", "berdiri anak dua belas tahun… Kamu".
- Diubah: tiga awal kalimat, "Lalu" jadi "Sampai", b11 jadi pengenalan aktif.
- Visual: penanda lantai di frame 0.

**Log darling (dibuang, siapa tahu dikembalikan di G4):** "Ada yang sabar nunggu giliran. Ada juga yang… kurang
sabar." Ini lelucon lama yang disukai, tapi tidak punya fungsi cerita.

---

## 9. Naskah final v2

Satu narator (George). Ucapan tokoh lain hanya lewat akting atau teks layar. Tanpa CTA dibacakan.

| # | Narasi | Fungsi | Visual |
|---|---|---|---|
| 1 | Semua orang punya pengganti. [jeda 0.5s] Kecuali kamu. | HOOK · TANYA (kontradiksi) | Frame 0 sudah bergerak. Zebra cross pagi, 5–6 orang. Di belakang tiap orang ada salinan abu-abu (opacity 0,45, telat ½ dtk) berdiri di atas penanda lantai bulat. Kamu (syal merah) di tengah depan; penanda di belakangmu **kosong**. Push-in ke penanda kosong di kata "kamu". |
| 2 | Kalau ada yang pergi, penggantinya maju selangkah. Dunia nggak sempat sedih. | ATURAN · tanam struktural + visual | Kafe. Barista senior melepas celemek lalu pergi. Calon barista abu-abu, yang dari tadi memperhatikan tangannya, maju, jadi berwarna, lanjut menuang. Pelanggan tidak menoleh. **Tahan 0,5 dtk: penanda di belakang barista baru kosong.** |
| 3 | Kamu cuma pengen satu hari libur. Syaratnya: ada yang gantiin. | KEINGINAN · TARUHAN | Meja kantor jam sembilan malam. Kalender meja, satu tanggal dilingkari merah. Kamu menguap; penanda di belakangmu kosong. |
| 4 | Dimas kamu ajarin semua kerjaanmu. Dia nyatet. Rapi banget. [jeda 0.4s] Belakangmu tetap kosong. | USAHA 1 (lucu) · tanam "pekerjaan ≠ peran" | Dimas mencatat di buku tebal. Salinan abu-abu Dimas di belakangnya ikut mencatat (lelucon visual). Kamu menoleh ke belakangmu: kosong. |
| 5 | Senin itu, kamu nekat cuti. Kantor aman. [jeda 0.4s] Terus token listrik bunyi. Semua mata… ke kamu. | USAHA 2 → TAPI (petunjuk: perannya di rumah) | Insert kantor normal (Dimas mengacungkan jempol). Cut ke rumah siang: kamu berpiyama di sofa. Meteran token berkedip, SFX "tit-tit-tit". Ibu dan adik (seragam sekolah, ±12 thn) menoleh pelan ke kamu. |
| 6 | Sejak umur dua belas, kamu yang beli token. Kamu yang duduk di ujung meja. Kamu yang tanda tangan rapor adikmu. | TANAM ×3 (item ketiga paling personal) | Tiga cut: kamu kecil di warung memegang struk token · kursi ujung meja makan · kamu menandatangani rapor, sementara adik mengintip dari pinggir meja dan menirukan gerak tanganmu di udara. |
| 7 | Kata Ibu, kamu makin mirip Bapak. | TANAM | Ibu menatapmu dari seberang meja. Insert: jam tangan pria kebesaran di pergelanganmu. |
| 8 | Sampai suatu malam… akhirnya ada yang berdiri di belakangmu. [jeda 0.4s] Kamu hampir lega. | BELOK (keinginan terkabul = ironi) | Dapur jam 01.00: tagihan, kalkulator. Siluet abu-abu kecil memudar masuk di belakangmu. Bahumu turun, senyum kecil. |
| 9 | Kecil. Abu-abu. [jeda 0.5s] Adikmu. Diam-diam nyisihin uang jajan buat token. Latihan niru tanda tanganmu. | REVEAL 1 · HARGA | Kamu menoleh. Di ambang pintu, adik asli memeluk toples bertulisan "TOKEN". Insert meja belajarnya: kertas penuh tanda tanganmu yang ditiru. Musik turun. |
| 10 | Kamu pernah berdiri di situ. [jeda 1s] Di foto lama, di belakang Bapak. Umur dua belas. Abu-abu. | REVEAL 2 · tafsir ulang hook | White flash, lalu foto keluarga di dinding: Bapak tersenyum; di belakangnya anak abu-abu bersyal merah. Push lambat. **Musik berhenti + low hit.** |
| 11 | Kamu nggak pernah punya pengganti… karena kamu sendiri pengganti. | TWIST (satu kalimat polos) | Close-up wajahmu, pantulan lampu dapur. Jam tangan Bapak terlihat. |
| 12 | [HENING 3s] | PILIHAN tanpa kata (uji bisu) | Kamu berlutut, menggandeng adik, memindahkannya dari belakangmu ke **sampingmu**. Abu-abunya luruh jadi berwarna. Hanya piano. |
| 13 | Paginya, kalian nyeberang bareng. Dia di sampingmu. | BOOKEND gambar | Zebra cross pagi, bingkai sama dengan #1. Kalian bergandengan, sejajar. |
| 14 | Semua orang punya pengganti. Kecuali kamu. [jeda 0.8s] Kali ini… kamu yang nolak. | JAWAB · kalimat hook berubah arti (kutukan → penolakan aktif), menutup keinginan #3 | Crane naik pelan: kota pagi, semua orang dengan salinannya. Penanda di belakangmu kosong; adik di sampingmu. Tahan 1,5 dtk. |

**Jumlah kata:** 147.

**Estimasi durasi:**
- pada 1,75 kata/dtk: 84 dtk;
- tambah tag jeda 4,0 dtk + hening 3 dtk + tahan akhir 1,5 dtk;
- total **±92 dtk**. Pada 2,0 kata/dtk: ±82 dtk.
- **Rentang: ±82–93 dtk.** Dibanding versi terbit: 103 dtk.

**Catatan produksi:**
- Pak Darto boleh muncul sekali sebagai pejalan kaki di zebra cross b1, dengan salinannya sendiri, tanpa narasi.
  Opsional; tidak dihitung sebagai lore.
- Usia adik ±12 tahun sengaja sama dengan umurmu di foto. Hanya visual, tidak diucapkan; ini detail tonton ulang.

## 10. QC ringkas (modul 14)
| Uji | Hasil |
|---|---|
| T1 cerita ulang | "Kamu nggak punya pengganti; kamu cuma pengen libur; waktu akhirnya ada, itu adikmu, dan foto lama bilang kamu sendiri pengganti Bapak; kamu menolak." Lulus (satu kalimat, tanpa lore). |
| T2 hapus baris | −10,4 %. Setiap baris v2 punya fungsi di kolom Fungsi. |
| T3 terus kenapa? | Setiap ketukan tersambung TAPI/MAKA ke taruhan (lihat Eskalasi §5). |
| T4 keadilan twist | ≥ 2 tanam per reveal ✔ · tidak ada aturan baru setelah dtk ±20 ✔ · tidak ada kebetulan penyelamat ✔ · mengubah arti hook ✔ · satu kalimat (b11) ✔ · tidak dijelaskan ulang ✔ |
| T5 logika | Kartu aturan §5 konsisten. Angka ditulis kata. |
| T6 | Tabel §6. Narator tidak berbohong. |
| T7 cringe | Nol moral diucapkan, nol CTA dibacakan, tidak ada lelucon di zona hening (b8–b12). |
| T8 jejak generik | Pola tiga di b6 = anafora sengaja (modul 13). Kepadatan "kamu" tinggi (±22× dalam ±90 dtk), dicatat di keraguan #3. |
| T9 baca keras | Tidak ada kalimat dua napas. Rawan TTS: "nyatet", "nyisihin" (cek intonasi). |
| T10 visual | Setiap baris punya visual. Hook, belokan, dan pilihan lolos uji bisu. |
| T11 policy | Bersih: tanpa agama, gore, bunuh diri, atau sindiran instansi. Kantor fiktif. |

---

## 11. Langkah 7 · Skor (`engine/scoring.md`)

**v1 (164 kata)**
```
| Hook | Orig | Penasaran | Jelas | Konflik | Eskalasi | Emosi | Twist | Payoff | Ulang | Visual | Indonesia | Overall |
| 8 (b1) | 6 | 8 (b1→b12, b4→b9) | 7 | 8 (b4–b6) | 7 | 7 | 8 (b2, b7, b8 → b11–b12) | 7 | 7 | 9 (b1, b6, b11, b13) | 8 (b6, b7, b10) | 7,5 · terendah 6 |
```
Kelemahan terbesar v1: twist inti sama dengan Ep07, ditambah lelucon tanpa fungsi (b3) dan tiga kalimat "Kamu…"
berturut-turut. **Overall < 8 → revisi.**

**v2 (147 kata)**
```
| Hook | Orig | Penasaran | Jelas | Konflik | Eskalasi | Emosi | Twist | Payoff | Ulang | Visual | Indonesia | Overall |
| 8 (b1 + frame penanda) | 7 | 8 (b1→b11; b3→b8→b14) | 8 (b2, b3, b11) | 8 (b3–b5, b12) | 8 (b4→b5→b6→b9) | 8 (b9, b12) | 8 (b2, b6, b7 → b10–b11) | 8 (b14 ↔ b1 & b3) | 8 (b2, b6, b7) | 9 (b1, b5, b10, b12) | 9 (b5, b6, b9) | 8,1 · terendah 7 |
```
Bukti singkat untuk nilai ≥ 8:
- **Hook:** kontradiksi 6 kata (b1) + kejanggalan yang terbaca di frame 0.
- **Penasaran:** dua loop, masing-masing dibayar (b11; b14).
- **Jelas:** satu aturan (b2), satu keinginan (b3), twist satu kalimat (b11).
- **Konflik:** keinginan pribadi + dua usaha aktif + pilihan mahal (b3–b5, b12).
- **Eskalasi:** kantor → rumah → masa kecil → adik, makin personal.
- **Emosi:** detail uang jajan dan tanda tangan (b9) + pilihan tanpa kata (b12).
- **Twist:** tanam struktural (b2), verbal (b6–b7), visual (b6 adik meniru).
- **Payoff:** kalimat hook dibalik dan menutup keinginan b3.
- **Ulang:** penanda kosong barista, adik meniru, jam Bapak.
- **Visual:** salinan abu-abu, token, foto, pilihan bisu.
- **Indonesia:** token listrik "tit-tit", ujung meja, rapor, uang jajan, anak sulung.

**Orisinalitas tetap 7**, tidak dinaikkan: premis, aturan, dan twist inti milik Ep07. Yang baru hanya bingkainya.

**Kelemahan terbesar:** penonton yang sudah menonton Ep07 akan menebak "kamu sendiri pengganti" begitu foto muncul.
Daya kejutnya untuk mereka tinggal ironi (b8) dan kalimat akhir.

**Perbaikan yang disarankan:** di G4, putuskan apakah pusat kejutan dipindah sepenuhnya ke b8–b9 (adik), dengan foto
diperlakukan sebagai konfirmasi singkat. Atau terima versi ini sebagai "sudut baru" untuk penonton baru, dengan judul
dan cover yang berbeda dari Ep07.

---

## 12. Langkah 8 · Paket untuk user (G4)

### Naskah final (salin)
```
N1  (pelan)      Semua orang punya pengganti. [jeda 0.5s] Kecuali kamu.
N2  (hangat)     Kalau ada yang pergi, penggantinya maju selangkah. Dunia nggak sempat sedih.
N3  (datar)      Kamu cuma pengen satu hari libur. Syaratnya: ada yang gantiin.
N4  (lebay)      Dimas kamu ajarin semua kerjaanmu. Dia nyatet. Rapi banget. [jeda 0.4s] Belakangmu tetap kosong.
N5  (lebay→datar) Senin itu, kamu nekat cuti. Kantor aman. [jeda 0.4s] Terus token listrik bunyi. Semua mata… ke kamu.
N6  (hangat)     Sejak umur dua belas, kamu yang beli token. Kamu yang duduk di ujung meja. Kamu yang tanda tangan rapor adikmu.
N7  (pelan)      Kata Ibu, kamu makin mirip Bapak.
N8  (melambat)   Sampai suatu malam… akhirnya ada yang berdiri di belakangmu. [jeda 0.4s] Kamu hampir lega.
N9  (pelan)      Kecil. Abu-abu. [jeda 0.5s] Adikmu. Diam-diam nyisihin uang jajan buat token. Latihan niru tanda tanganmu.
N10 (pelan)      Kamu pernah berdiri di situ. [jeda 1s] Di foto lama, di belakang Bapak. Umur dua belas. Abu-abu.
N11 (melambat)   Kamu nggak pernah punya pengganti… karena kamu sendiri pengganti.
--  [HENING 3s · musik berhenti · kamu memindahkan adik ke sampingmu]
N12 (hangat)     Paginya, kalian nyeberang bareng. Dia di sampingmu.
N13 (melambat)   Semua orang punya pengganti. Kecuali kamu. [jeda 0.8s] Kali ini… kamu yang nolak.
```
147 kata · estimasi ±82–93 dtk · tanpa CTA dibacakan.

### Tiga titik yang paling diragukan
1. **Kebaruan dan risiko duplikat.**
   - Twist inti sama dengan Ep07, yang masih tayang dan merupakan video terbaik kita.
   - Kalau diunggah berdampingan, ada risiko terasa mengulang (policy A.4).
   - Kalau menggantikan Ep07, kita membuang data 1,3 rb view.
   - Ini keputusan user, bukan keputusan naskah.
2. **Makna "Kali ini… kamu yang nolak."**
   - Bisa dibaca sebagai "kakak sulung harus menanggung semuanya sendiri" (glorifikasi beban).
   - Gambar akhir (adik di samping, berwarna, tertawa) mengarahkan ke "biar adik tetap jadi adik", tapi kalimatnya
     sendiri keras.
   - Alternatif: "Kali ini, kamu yang milih." (versi lama, lebih lunak) atau "Kali ini, kosongnya kamu yang jaga."
3. **Kepadatan "kamu" dan anafora.**
   - ±22 kali "kamu/-mu" dalam ±90 dtk.
   - Anafora "Kamu yang…" (N6) datang tepat setelah dua usaha, jadi bisa terasa seperti daftar.
   - Alternatif: N6 jadi dua item saja (token + rapor adik), hemat ±4 dtk.

### Tiga opsi judul (bentuk berbeda; ±35 karakter pertama memuat situasi)
1. **Pernyataan situasi:** "Kamu Cuma Mau Libur Sehari. Masalahnya, Nggak Ada yang Bisa Gantiin"
2. **Pertanyaan** (jawabannya hanya ada di cerita): "Kenapa Cuma Belakangmu yang Kosong?"
3. **Kontradiksi:** "Semua Orang Bisa Libur. Kecuali Kamu."

Twist (adik, foto) tidak bocor di judul mana pun. Judul Ep07 sengaja tidak dipakai ulang persis.

### Konsep cover (D-062)
- **Shot:** frame b1 (zebra cross). Semua orang dengan salinan abu-abu; kamu di tengah. Penanda kosong di belakangmu
  dilingkari kuning (`circle`).
- **Teks:** `SEMUA BISA` / `*LIBUR*.` / `KECUALI KAMU`.
- **Stiker:** `BELAKANGMU KOSONG`.
- **Jujur:** semua ada di video. Adik dan foto tidak tampil, jadi twist aman.

### Dibanding versi lama
| Aspek | Ep07 (terbit) | Rebuild v2 |
|---|---|---|
| Kata / durasi | 165 kata / 103 dtk (nyata) | 147 kata / ±82–93 dtk (estimasi) |
| Mesin | misteri tertutup → emosional | ironi keinginan (+ bumbu misteri) |
| Keinginan "kamu" | tersirat ±dtk 27 ("kalau kamu capek…") | eksplisit ±dtk 10 ("satu hari libur") |
| "Kamu" aktif | membuka album (penemuan pasif) | dua usaha (Dimas, cuti) + pilihan |
| Lore Panitia | 1 kalimat + aset dinding gantungan | nol (H-04) |
| Aturan "pengganti tak punya pengganti" | dinyatakan di akhir, tidak ditanam | ditanam lewat gambar (b2) dan usaha gagal (b4) |
| Belokan | 2 reveal terpisah ("Lalu suatu malam…") | 1 belokan (keinginan terkabul) → 2 reveal berantai (adik → foto) |
| Lelucon | pengganti bos "kurang sabar" (tanpa fungsi) | salinan Dimas ikut nyatet; token bunyi (petunjuk) |
| Kalimat akhir | "Dan kali ini… kamu yang memilih." | "Kali ini… kamu yang nolak." (membalik keinginan awal) |
| Frame 0 | ±1,5 dtk sampai terbaca | penanda lantai kosong, terbaca < 1 dtk (harus diuji di render) |
| Dipertahankan utuh | — | hook, salinan abu-abu, barista, anafora tiga, "mirip Bapak", foto, toples, uang jajan, tanda tangan, hening 3 dtk, bookend zebra cross |

### Catatan untuk `learning/` (setelah terbit; bukan aturan)
- Uji H-03 (tema tergantikan) dan H-01 (campur tangan user): catat seberapa banyak user mengubah naskah ini di G4.
- Bandingkan "stayed to watch" dengan Ep07 hanya bila tingkat campur tangan user sama (`performa.md`).
- Bukan uji H-05: tidak ada fakta nyata di ending.
