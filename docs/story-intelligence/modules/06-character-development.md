# Modul 06 · Pengembangan karakter dalam 60–120 detik

> Modul Story Intelligence System. Ditulis 2026-11-26, riset web dicek pada tanggal yang sama.
> Status: **masukan riset, bukan keputusan.** `docs/decisions.md` dan `docs/policy.md` yang berlaku bila berbeda.
>
> **Label klaim**
> - **[TERVERIFIKASI]**: sumber dibuka (abstrak/halaman/teks) dan sesuai klaim.
> - **[RISET]**: berbasis riset, tetapi dibaca lewat ringkasan sekunder atau abstrak parsial.
> - **[INTERPRETASI]**: penalaran saya.
> - **[HIPOTESIS]**: perlu diuji lewat `docs/publish/performa.md`.
>
> **Catatan bukti:** riset tentang kata ganti dan perspektif membaca, antropomorfisme, *baby schema*, dan efek
> Kuleshov cukup kuat. **Narasi orang kedua di video pendek** belum pernah diteliti langsung sejauh yang saya temukan.
> Aturan "kamu" di sini adalah turunan, bukan temuan langsung.

---

## Definisi

**Karakter dalam 60–120 detik** = kumpulan *minimum* yang membuat penonton peduli dan bisa menebak apa yang
dipertaruhkan:
1. **satu keinginan** (yang dikejar sekarang),
2. **satu luka atau cacat** (kenapa keinginan itu sulit),
3. **satu ciri visual** (yang dikenali tanpa narasi),
4. **satu pilihan** di bawah tekanan (yang membuktikan siapa dia).

Tidak ada ruang untuk *backstory*. Karakter terbentuk dari **tindakan dan pilihan**, bukan deskripsi.

**Posisi tokoh di brand ini** (`CLAUDE.md`, `D-018`, `D-053`):
- **"Kamu"**: protagonis yang dihuni penonton, berubah wujud per episode. Ciri tetapnya mata besar + syal merah
  ("Pita Tanda Penerima Tugas"), proporsi chibi.
- **Pak Darto**: maskot dan wajah brand, petugas deadpan. **Bukan protagonis.** Untuk produksi saat ini tampil
  **visual saja, tanpa suara**. Boleh tidak dipakai bila cerita tidak membutuhkannya (`D-051`).
- **Satu narator.** Tokoh lain tidak bicara langsung. Ucapan mereka lewat kalimat tidak langsung, teks layar, atau
  akting visual (`docs/story-intelligence/CLAUDE.md` aturan 3).

---

## Prinsip inti

1. **Kartu 4-1:** satu keinginan, satu luka, satu ciri visual, satu pilihan. Kalau satu kosong, karakternya kosong.
   [INTERPRETASI]
2. **"Kamu" harus aktif.** "Kamu" mencoba, memilih, dan menanggung taruhan. Penonton menghargai usaha lebih dari
   hasil (Pixar rule #1). [RISET-praktisi] Data kita: *Gelas Tamu* gagal karena protagonisnya pasif.
   [TERVERIFIKASI: lessons-from-our-episodes]
3. **Tunjukkan tindakan "kamu", jangan beri tahu perasaan "kamu".** Kata ganti "you/I" membuat pembaca mengambil
   sudut pandang pelaku (Brunyé dkk. 2009). Kalimat "kamu merasa sedih" memaksa penonton mengamati dirinya dari
   luar. [TERVERIFIKASI: abstrak; turunan = INTERPRETASI]
4. **Situasi boleh diklaim, identitas jangan.** "Lampu kamarmu mati" bisa diterima. "Kamu orang yang suka kopi"
   ditolak penonton yang tidak suka kopi. [INTERPRETASI]
5. **Transformasi mikro:** satu keyakinan atau kebiasaan berubah, dibuktikan oleh **satu gestur yang diulang dengan
   arti berbeda**. Tidak diucapkan. [INTERPRETASI]
6. **Tokoh sampingan = fungsi.** Maks. 1–2 tokoh yang berarti. Tokoh penting masuk ≤ dtk 20. Data kita: tokoh anak
   yang baru muncul di dtk 43 ikut membuat *Besok Hari Terakhirmu* membingungkan. [TERVERIFIKASI: lessons]
7. **Cerita tidak pindah tangan.** Tokoh lain boleh menyentuh hati, tapi taruhan dan pilihan tetap milik "kamu".
   (*Gelas Tamu* berpindah ke Ibu → gagal.) [TERVERIFIKASI: lessons]
8. **Protagonis non-manusia = satu keinginan manusiawi + satu keterbatasan nyata + satu fakta nyata.** Orang mudah
   memberi pikiran pada benda dan hewan bila perilakunya bisa dibaca (Epley dkk. 2007). [RISET + INTERPRETASI]
9. **Pak Darto bereaksi, tidak bertindak.** Darto tidak menyelamatkan, tidak menjelaskan, tidak mengambil pilihan
   "kamu". Wajah datarnya "dibaca" penonton dari konteks gambar (efek Kuleshov). [RISET: Barratt dkk. 2016]
10. **Ciri visual "kamu" adalah jangkar lintas wujud.** Wujud boleh dinosaurus, wahana antariksa, atau bayangan.
    Mata besar dan syal merah harus terbaca, supaya penonton tahu "itu aku". [INTERPRETASI; `D-018`]

---

## Penjelasan psikologis

### 1. Kenapa narasi "kamu" bisa dihuni
- **Kata ganti menggeser perspektif.** Pembaca mengambil perspektif pelaku saat kalimat memakai "you" atau "I", dan
  perspektif luar saat memakai "he". Eksperimen kedua menemukan konteks wacana singkat bisa menggeser "I" ke
  perspektif luar (Brunyé dkk. 2009, *Psychological Science*). [TERVERIFIKASI: abstrak]
  → Kata "kamu" saja tidak cukup. **Konteks kalimat** (tindakan, indra, tubuh) yang menjaga penonton tetap di dalam.
  [INTERPRETASI]
- **Imersi.** Cerita sastra versi orang pertama menghasilkan imersi lebih tinggi, terutama transportasi dan citra
  mental, dibanding versi orang ketiga (Hartung dkk. 2016, *PLOS ONE*). [TERVERIFIKASI: abstrak] Orang kedua tidak
  diuji di studi itu. [HIPOTESIS]: "kamu" bekerja mirip "aku" *selama* tidak mengklaim identitas penonton.
- **Efek referensi-diri.** Informasi yang dikaitkan dengan diri lebih diingat (Rogers dkk. 1977; meta-analisis
  Symons & Johnson 1997). [RISET]
- **"Kamu" generik.** "You" generik membantu orang menormalkan pengalaman negatif dan membuat gagasan lebih
  beresonansi (Orvell dkk. 2017; 2020). [RISET] Lihat Modul 11, Teknik 4.

### 2. Kontrak orang kedua: kenapa surat tugas penting
[INTERPRETASI] Narasi orang kedua berisiko ditolak: "aku bukan dinosaurus." Surat tugas memecahkan ini. Penonton
tidak **dituduh** menjadi sesuatu. Penonton **ditugaskan** menjadi sesuatu. Peran yang ditugaskan lebih mudah
diterima daripada identitas yang diklaim. Ini alasan naratif di balik signature brand, di luar fungsi visualnya.

### 3. Antropomorfisme: kenapa dinosaurus, wahana, dan kunang-kunang bisa membuat orang peduli
- Teori tiga faktor (Epley, Waytz & Cacioppo 2007). Orang lebih mudah memberi sifat manusia pada non-manusia bila:
  (a) pengetahuan tentang manusia mudah diterapkan, (b) ada dorongan memahami dan memprediksi perilaku agen
  (*effectance*), dan (c) ada kebutuhan koneksi sosial (*sociality*). Ringkasan Chicago Booth mencatat orang yang
  kesepian lebih cenderung mengantropomorfisasi benda. [RISET]
  → Beri non-manusia **perilaku yang bisa diprediksi** (keinginan jelas) dan **mata yang bisa dibaca**. Audiens
  15–35 yang sering merasa sendiri mungkin lebih mudah terikat. [HIPOTESIS]
- **Kasus wahana Mars *Opportunity*:** setelah misinya berakhir (2019), publik meratapinya seperti tokoh.
  Studi Holland (2021, *Persona Studies*) membaca ±100 kartu pos digital berisi cinta, duka, dan terima kasih.
  Futurity melaporkan "you" muncul di lebih dari separuh tweet sampel, dan 72% di antaranya menyapa wahana itu
  langsung. [RISET]
  → Konsisten dengan keberhasilan *Voyager* kita: mesin dengan misi panjang + momen waktu nyata + satu pilihan.
  [INTERPRETASI; Voyager 409 view dan dinilai user "oke, lanjut", TERVERIFIKASI]

### 4. Chibi & mata besar: *baby schema*
Wajah bayi yang ciri *baby schema*-nya dinaikkan (mata besar, dahi tinggi, wajah bulat) dinilai lebih imut dan
memicu motivasi merawat yang lebih kuat (Glocker dkk. 2009, *Ethology*, n=122). [RISET: abstrak]
→ Desain "kamu" (chibi, mata besar) bukan cuma gaya. Desain itu memicu rasa *ingin melindungi*, dan rasa itu menaikkan
taruhan tanpa kata. Akibatnya, ancaman terhadap "kamu" terasa lebih berat. Pakai ini untuk ketegangan, bukan untuk
menyiksa (`docs/policy.md` A.3). [INTERPRETASI]

### 5. Deadpan Darto & efek Kuleshov
- Replikasi modern eksperimen Kuleshov (Barratt dkk. 2016, *Perception*): wajah netral yang diselingi konteks
  emosional dinilai sesuai konteksnya. Valensi dan *arousal* bergeser ke arah yang diharapkan. [TERVERIFIKASI:
  abstrak]
- Keaton mendapati tawa bertambah saat wajahnya datar (lihat Modul 10). [RISET]
  → Darto tanpa suara justru **lebih fleksibel**. Wajah yang sama bisa terbaca lucu, dingin, atau iba tergantung
  potongan sebelum dan sesudahnya. [INTERPRETASI]

### 6. Usaha > hasil
Pixar rule #1: "You admire a character for trying more than for their successes." (Emma Coats, 2011)
[RISET-praktisi] → Dalam 60 detik, penonton lebih terikat pada **usaha "kamu" yang gagal satu kali** daripada
keberhasilan mulus. [INTERPRETASI]

---

## Penerapan praktis

### A. Kartu karakter 60–120 dtk (isi sebelum naskah)
| Kolom | Pertanyaan | Batas |
|---|---|---|
| Wujud & tugas | "kamu" jadi/mengurus/bertemu apa? | 1 kalimat |
| Keinginan | apa yang dikejar **sekarang**, yang bisa difilmkan? | konkret, ada jam/tempat |
| Luka / cacat | kenapa itu sulit untuk "kamu" khususnya? | ditunjukkan lewat 1 kebiasaan |
| Ciri visual | apa yang terbaca dalam siluet + warna? | syal merah wajib + 1 ciri wujud |
| Keterbatasan | apa yang tidak bisa dilakukan wujud ini? | khusus non-manusia: wajib |
| Pilihan | dua jalan, dua-duanya ada harganya | muncul di belokan |
| Bukti perubahan | gestur awal → gestur akhir | tanpa kalimat "kamu berubah" |
| Tokoh sampingan | siapa, fungsinya apa, masuk detik berapa? | maks. 2, ≤ dtk 20 |
| Darto | dipakai? di mana? reaksi apa? | opsional, visual saja |

Contoh terisi (ORIGINAL, belum disetujui sebagai premis):
- Wujud & tugas: kamu ditugaskan menjadi **lampu jalan** di gang buntu.
- Keinginan: menyala saat satu-satunya orang yang lewat pulang.
- Luka: kamu dipasang dengan timer rusak; kamu selalu nyala jam enam, dia selalu lewat jam lima.
- Ciri visual: kap lampu bulat seperti mata besar; syal merah terlilit di tiang.
- Keterbatasan: tidak bisa bergerak dan tidak bisa bicara; satu-satunya "suara" = kedip.
- Pilihan: membakar sisa daya untuk menyala satu jam lebih awal (lalu padam selamanya), atau tetap aman.
- Bukti perubahan: awal kedip = rusak; akhir kedip = sapaan.
- Tokoh sampingan: perempuan yang pulang kerja (fungsi: taruhan hidup), masuk dtk 6.
- Darto: muncul sekali di awal, mencap "TIMER: TIDAK DAPAT DIUBAH", lalu tidak ada lagi.

### B. Membuat penonton menghuni "kamu"
1. **Buka dengan tubuh dan indra.** "Kamu bangun. Lantainya basah. Bukan hujan." Tindakan dan sensasi menjaga
   perspektif pelaku (Brunyé dkk. 2009). [INTERPRETASI]
2. **Peran lewat surat tugas, bukan klaim.** "Surat tugasmu: menjadi…" > "Kamu adalah…" (kontrak orang kedua).
3. **Klaim situasi, bukan selera/sifat.** Hindari "kamu pasti…", "kamu tipe orang yang…".
4. **Keraguan ditunjukkan lewat gerak kecil.** "Tanganmu udah di gagang pintu. Dua kali." Narator tidak perlu
   bilang "kamu ragu".
5. **Pilihan yang nyata.** Dua jalan, dua-duanya ada harga. Kalau jawaban benarnya jelas, itu bukan pilihan.
6. **"Kamu" tidak berdialog.** Kalau "kamu" perlu bicara, pakai kalimat tidak langsung ("Kamu bilang iya. Pelan.")
   atau teks layar pendek.
7. **POV di momen kunci.** Satu atau dua shot dari mata "kamu" (benda yang dilihat), sisanya *over-the-shoulder*.
   Detail di modul storyboard. [INTERPRETASI]
8. **Jaga syal merah terlihat** di shot penting, terutama setelah transformasi wujud.

### C. Transformasi mikro
| Jenis | Sebelum (dtk 3–20) | Bukti di tengah | Sesudah (akhir) |
|---|---|---|---|
| Keyakinan | "Kalau nggak minta, nggak ditolak." | kamu akhirnya minta, dan ditolak | kamu minta lagi, untuk orang lain |
| Kebiasaan | duduk paling dekat pintu, biar gampang pergi | ada alasan untuk tinggal | duduk di tengah |
| Relasi | tidak pernah menoleh ke tokoh X | X melakukan hal kecil untukmu | menoleh (cukup satu gerak kepala) |
| Peran | kamu yang menanggung semuanya | muncul "penerus" (adik, orang lain) | kamu memilih menanggung, atau membiarkan dia memilih |

**Aturan:** perubahannya *satu derajat*, bukan 180°. Dalam 60 detik, perubahan total terasa dipaksakan. Gestur yang
sama dengan arti baru terasa jujur. [INTERPRETASI]

### D. Tokoh sampingan sebagai fungsi
| Fungsi | Tugas dalam cerita | Contoh | Catatan |
|---|---|---|---|
| **Pemberi aturan** | menetapkan dunia & batas | surat tugas, dokumen, Darto (visual) | jangan jadi penjelas lore panjang |
| **Taruhan hidup** | orang/benda yang akan kehilangan kalau "kamu" gagal | adik, ibu, orang yang lewat jam lima | masuk ≤ dtk 20 |
| **Cermin** | menunjukkan siapa "kamu" sebenarnya | foto lama, pengganti abu-abu (*07*) | sering jadi kunci reveal |
| **Penghalang** | yang membuat keinginan sulit | prosedur, waktu, timer rusak | lebih baik sistem daripada orang jahat |
| **Saksi** | penonton di dalam layar; memvalidasi momen | Darto berhenti mencap; kucing tetangga | tanpa kata |
| **Penerus** | yang akan mewarisi peran "kamu" | adik di *07* | bagus untuk ending pahit-manis |

**Aturan tokoh sampingan** [INTERPRETASI]:
- maks. 2 tokoh dengan fungsi emosional;
- satu tanda visual per tokoh (warna, benda);
- tidak bicara langsung (satu narator);
- tidak boleh mengambil pilihan akhir dari "kamu".

### E. Pak Darto: aturan pakai (visual saja)
| Boleh | Jangan |
|---|---|
| Mencap surat tugas di pembuka (bingkai signature) | Bicara, berdialog, atau "dibacakan" narator sebagai tokoh utama |
| Reaksi datar 0,8–1,2 dtk di antara dua gambar (Kuleshov) | Menjelaskan aturan dunia panjang lebar |
| Satu gag visual kecil di babak awal | Gag di zona hening (belokan → reveal + 2 dtk) |
| Jadi **saksi** bisu di akhir: mencap SELESAI, merapikan berkas | Menyelamatkan "kamu" atau memutuskan nasibnya |
| Satu "retak deadpan" per episode (berhenti mencap sejenak) | Tersenyum lebar, menangis, ekspresi besar |
| Name tag saat pertama muncul (`D-045`) | Muncul di setiap adegan |
| Tidak tampil sama sekali bila cerita lebih kuat tanpanya (`D-051`) | Dipaksakan masuk demi branding |

**Pola edit "roti lapis Kuleshov"** [INTERPRETASI dari Barratt dkk. 2016]:
`[gambar kejadian]` → `[Darto datar 1 dtk]` → `[gambar akibat]`. Penonton mengisi emosinya sendiri. Ganti gambar
pengapitnya, dan wajah yang sama akan terbaca lain.

### F. Protagonis non-manusia
**Checklist:**
- [ ] **Satu keinginan manusiawi** (ingin dilihat, ingin pulang, ingin menyelesaikan tugas, ingin diingat).
- [ ] **Satu keterbatasan nyata dari wujudnya** (umur pendek, ukuran, tidak bisa bicara, jarak). Keterbatasan ini
      adalah taruhan.
- [ ] **Satu fakta nyata yang diverifikasi** sebagai jangkar ending (*Meteor v4*: burung adalah keturunan dinosaurus;
      *Voyager*: jarak & salam di piringan emas). Fakta dicek ke sumber kredibel per episode.
- [ ] **Perilaku yang bisa dibaca:** mata, kedip, condong, berhenti. Bukan manusia berkostum.
- [ ] **Skala waktu/ruang yang berbeda** dari manusia (detik bagi kunang-kunang, tahun cahaya bagi wahana).
- [ ] **Variasi mesin premis:** "kamu menjadi X" sudah terlalu sering (aturan #8 lessons, `D-053`). Alternatif:
      kamu *mengurus* X sebagai pegawai baru Panitia, kamu *bertemu* X, X *milikmu*, atau kamu ternyata X (reveal).

**Protagonis non-manusia kita sejauh ini** (fakta dari `docs/publish/performa.md` dan lessons):
| Episode | Wujud | Data | Pelajaran |
|---|---|---|---|
| 02 Meteor v4 | dinosaurus | 1,1 rb view; dijadikan acuan user | satu pertanyaan jelas + fakta nyata yang mengubah arti [TERVERIFIKASI] |
| 05 Voyager | wahana antariksa | 409 view; "oke, lanjut" | momentum waktu nyata + pilihan menoleh [TERVERIFIKASI] |
| 08 Kunang | kunang-kunang | 4 view; campur tangan user rendah | format mirip Dino. Belum bisa disimpulkan karena umur video & distribusi belum dikendalikan (Q-012) |
| 27 Bayangan | bayangan | belum ada data | — |

---

## Contoh (baris ORIGINAL)

**Keinginan (konkret, bisa difilmkan)**
- "Kamu cuma mau satu hal: sampai rumah sebelum lampu teras dimatikan."
- "Tugasmu sederhana: nyala jam enam. Masalahnya, satu-satunya orang yang lewat… pulang jam lima."

**Luka lewat kebiasaan (tanpa backstory)**
- "Sejak kelas lima kamu punya trik: kalau nggak minta apa-apa, nggak ada yang bisa nolak."
- "Di setiap foto, kamu berdiri di pinggir. Biar gampang dipotong kalau bingkainya kekecilan."

**Ciri visual diperkenalkan lewat cerita**
- "Syal merah itu datang bareng suratnya. Ukurannya pas. Kayak udah lama diukur."

**Kontrak orang kedua**
- "Surat tugasmu pagi ini: menjadi payung yang ketinggalan di kereta terakhir. Masa tugas: sampai ada yang
  mencarimu."

**Pilihan dengan harga**
- "Kamu bisa pulang sekarang, dan semuanya balik normal. Atau tinggal satu malam lagi, dan dia ingat namamu.
  Tapi cuma namamu."

**Keraguan tanpa kata "ragu"**
- "Tanganmu udah di gagang pintu. Dua kali."

**Transformasi mikro (bookend)**
- Awal: "Kamu selalu duduk paling dekat pintu. Biar gampang pergi."
- Akhir: "Malam itu kamu duduk di tengah."

**Tokoh sampingan sebagai fungsi (taruhan + penerus)**
- "Adikmu jarang ngomong. Dia cuma selalu duduk di tempat yang bisa lihat kamu ngitung uang."

**Darto (arahan visual, tanpa suara)**
- `[Darto mencap surat. Membaca namamu. Mencap sekali lagi, lebih pelan.]`
- `[Akhir: Darto merapikan berkasmu, menaruhnya di rak paling atas, lalu meluruskan sudutnya.]`

---

## Kesalahan umum

1. **Protagonis pasif.** Hal-hal terjadi *pada* "kamu" dan "kamu" hanya menonton (*Gelas Tamu*).
2. **Cerita berpindah ke tokoh lain.** Emosi puncak milik Ibu/adik, bukan pilihan "kamu".
3. **Tokoh penting datang terlambat.** Muncul setelah dtk 20, penonton belum sempat peduli.
4. **Memberi tahu perasaan.** "Kamu merasa sangat sedih." → ganti dengan tindakan atau benda.
5. **Mengklaim identitas penonton.** "Kamu yang hobi begadang…" → sebagian penonton langsung keluar.
6. **Backstory panjang.** Tiga kalimat masa kecil sebelum cerita jalan. Luka cukup satu kebiasaan.
7. **Terlalu banyak tokoh.** Lebih dari dua tokoh sampingan bermakna dalam 60–90 dtk = bingung.
8. **Darto mencuri cerita.** Darto bicara, menjelaskan, menyelamatkan, atau melucu di puncak.
9. **Non-manusia tanpa keterbatasan.** Kunang-kunang yang bisa melakukan apa saja = tanpa taruhan.
10. **Transformasi diucapkan.** "Sejak hari itu kamu berubah." → ganti dengan gestur yang diulang.
11. **Syal merah hilang** setelah transformasi wujud, sehingga penonton kehilangan jangkar "itu aku".
12. **"Kamu" sebagai pengamat lore.** Episode jadi tur departemen Panitia. Organisasi adalah bingkai, bukan plot.

---

## Teknik lanjutan

1. **Surat tugas sebagai kontrak.** Gunakan isi surat untuk menetapkan *keinginan resmi* yang ternyata berbeda dari
   *keinginan pribadi* "kamu". Konfliknya lahir dari situ. [INTERPRETASI]
2. **Benda sebagai pengganti dialog.** Karena satu narator, relasi dibangun lewat benda: gelas yang disisakan, kursi
   yang dikosongkan, pesan yang tidak terkirim. [INTERPRETASI]
3. **Gestur terbalik.** Gestur yang sama di awal dan akhir, artinya terbalik (kedip rusak → kedip sapaan).
   [INTERPRETASI]
4. **Reveal identitas.** "Kamu" ternyata adalah sesuatu yang sudah tampak sejak awal (*07*: kamu adalah pengganti
   Bapak). Tanam tanda yang adil, minimal 3. [TERVERIFIKASI: *07* = episode 1,3 rb view, campur tangan user tinggi]
5. **Keterbatasan sebagai mesin taruhan.** Hitung mundur alami wujud (daya baterai, musim, umur) menggantikan jam
   dramatis buatan. [INTERPRETASI]
6. **Roti lapis Kuleshov untuk Darto** (lihat E). Satu reaksi datar di tempat tepat > satu kalimat lelucon.
7. **"Retak deadpan" sebagai tanda serius.** Darto yang berhenti mencap sepersekian detik memberi tahu penonton
   bahwa momen ini penting, tanpa melanggar zona hening (Modul 10). [HIPOTESIS]
8. **Tokoh penerus untuk ending pahit-manis.** Pilihan akhir "kamu" bukan menang atau kalah, tapi *mewariskan* atau
   *memutus* sesuatu. [INTERPRETASI; pola *07*]
9. **Syal merah sebagai alat plot.** Syal dipinjamkan, dilepas, atau ditemukan di tempat tak terduga. Itu bisa
   menjadi reveal identitas tanpa kata. [INTERPRETASI]

---

## Kapan dipakai

- **Setiap naskah:** kartu karakter (A) diisi sebelum menulis baris pertama.
- Premis dengan protagonis non-manusia: checklist F wajib.
- Episode haru: transformasi mikro (C) + benda pengganti dialog.
- Saat naskah terasa "datar walau ide bagus": cek prinsip 2 (aktif) dan 3 (tindakan > perasaan).
- Saat memutuskan apakah Darto dipakai: tabel E.

## Kapan JANGAN dipakai

- **Jangan isi kartu dengan backstory** hanya karena kolomnya ada. Satu kebiasaan cukup untuk luka.
- **Jangan memaksakan transformasi** pada cerita yang kekuatannya justru keteguhan (tokoh yang tetap sama di tengah
  dunia yang berubah adalah busur juga).
- **Jangan memaksakan Darto** pada episode emosional yang lebih kuat tanpa bingkai birokrasi (`D-051`).
- **Jangan membuat non-manusia terlalu manusiawi** (berbicara, berpikir dalam kalimat panjang). Daya tariknya justru
  keterbatasannya.
- **Jangan pakai efek *baby schema* untuk menyiksa.** Ancaman ke "kamu" yang imut boleh menegangkan, tapi tetap
  tanpa penderitaan detail (`docs/policy.md` A.3).
- **Jangan buat "kamu" menjadi tokoh dengan nama atau sifat tetap** lintas episode. Konsistensi hanya di ciri visual
  dan peran sebagai penerima tugas.

---

## Celah bukti (jujur)

- Belum ada studi langsung tentang narasi orang kedua di video pendek. Brunyé (2009) dan Hartung (2016) meneliti
  teks tertulis. Hartung tidak menguji orang kedua.
- "Kontrak surat tugas" adalah interpretasi saya. Belum ada data channel yang memisahkan efek surat tugas dari faktor
  lain.
- Data non-manusia kita (Dino, Voyager vs Kunang) dicampur faktor umur video dan campur tangan user. Belum bisa
  dijadikan aturan (Q-012).
- Glocker (2009) meneliti wajah bayi manusia. Penerapan ke karakter chibi animasi adalah ekstrapolasi.

---

## Sumber
Semua diakses 2026-11-26.

1. Brunyé, T. T., Ditman, T., Mahoney, C. R., Augustyn, J. S., & Taylor, H. A. (2009). When you and I share
   perspectives: Pronouns modulate perspective taking during narrative comprehension. *Psychological Science* 20(1).
   https://www.psychologicalscience.org/journals/psychological-science/j.1467-9280.2008.02249.x/ ·
   https://www.sciencedaily.com/releases/2009/02/090218135124.htm
2. Hartung, F., Burke, M., Hagoort, P., & Willems, R. M. (2016). Taking perspective: Personal pronouns affect
   experiential aspects of literary reading. *PLOS ONE* 11(5). https://pmc.ncbi.nlm.nih.gov/articles/PMC4883771
3. Rogers, T. B., Kuiper, N. A., & Kirker, W. S. (1977). Self-reference and the encoding of personal information.
   *JPSP* 35 (ringkasan & meta-analisis sekunder). https://pmc.ncbi.nlm.nih.gov/articles/PMC3226761
4. Orvell, A., Kross, E., & Gelman, S. (2017). How "you" makes meaning. *Science* 355.
   https://www.pubmed.gov/28336666/ · https://www.eurekalert.org/news-releases/581183
5. Epley, N., Waytz, A., & Cacioppo, J. T. (2007). On seeing human: A three-factor theory of anthropomorphism.
   *Psychological Review* 114(4). https://pubmed.ncbi.nlm.nih.gov/17907867/ ·
   https://www.chicagobooth.edu/review/are-you-looking-at-me
6. Holland, T. (2021). "My battery is low and it's getting dark". *Persona Studies*.
   https://ojs.deakin.edu.au/index.php/ps/article/view/1465 · Futurity: https://www.futurity.org/robot-death-tweets-opportunity-rover-2413222-2/
7. Glocker, M. L., dkk. (2009). Baby schema in infant faces induces cuteness perception and motivation for
   caretaking in adults. *Ethology* 115. https://repository.upenn.edu/cog_neuro_pubs/11
8. Barratt, D., Cabak Rédei, A., Innes-Ker, Å., & van de Weijer, J. (2016). Does the Kuleshov effect really exist?
   *Perception* 45(8). https://pubmed.ncbi.nlm.nih.gov/27056181/
9. Buster Keaton & deadpan: https://kids.britannica.com/students/article/Buster-Keaton/328055 ·
   https://www.rogerebert.com/reviews/great-movie-the-films-of-buster-keaton
10. Coats, E. (2011). Pixar's 22 rules of storytelling. https://gizmodo.com/the-22-rules-of-storytelling-according-to-pixar-5916970
11. Data proyek: `.claude/skills/story-research/references/lessons-from-our-episodes.md`, `docs/publish/performa.md`,
    `docs/decisions.md` (D-018, D-045, D-051, D-053), `docs/fase2/naskah/07-yang-berdiri-di-belakangmu.md`.

**Kutipan langsung di modul ini (1):** "You admire a character for trying more than for their successes."
(Emma Coats, Pixar's 22 Rules, 2011).
