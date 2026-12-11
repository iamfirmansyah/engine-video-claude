# Modul 11 · Penonton Indonesia: bahasa, rasa, dan realitas

> Modul Story Intelligence System. Ditulis 2026-11-26, riset web dicek pada tanggal yang sama.
> Status: **masukan riset, bukan keputusan.** Kalau bertentangan dengan `docs/decisions.md` atau
> `docs/policy.md`, dua dokumen itu yang berlaku.
>
> **Label klaim**
> - **[TERVERIFIKASI]**: saya membuka sumbernya (abstrak, halaman, atau teks PDF) dan isinya sesuai klaim.
> - **[RISET]**: berbasis riset atau data, tetapi saya baca lewat ringkasan, abstrak parsial, atau media yang
>   mengutip. Cek ulang sebelum dijadikan angka keputusan.
> - **[INTERPRETASI]**: penalaran saya dari sumber + data proyek.
> - **[HIPOTESIS]**: dugaan yang perlu diuji lewat `docs/publish/performa.md`.
>
> **Catatan jujur soal bukti:** riset akademik Indonesia tentang *bagaimana penonton bereaksi terhadap register
> bahasa di video pendek* hampir tidak ada. Yang tersedia: studi sosiolinguistik (pemakaian *aku/gue*, *bahasa
> gaul*, bahasa Jaksel), studi humor kualitatif berskala kecil, data platform, dan data box office. Banyak aturan di
> modul ini karena itu berlabel [INTERPRETASI]. Data paling valid tetap penilaian langsung user atas episode kita
> sendiri (`.claude/skills/story-research/references/lessons-from-our-episodes.md`).

---

## Definisi

**"Rasa Indonesia"** dalam naskah = kalimat, situasi, dan emosi yang membuat penonton Indonesia 15–35 merasa
*"ini hidupku"* dalam 3 detik pertama, tanpa merasa diceramahi, dibuat-buat, atau sedang membaca terjemahan.

Tiga lapis yang dibahas modul ini:
1. **Bahasa:** register (kamu/aku vs lo/gue), partikel lisan, ritme kalimat, beda tulisan natural vs terjemahan.
2. **Rasa:** humor receh, plesetan, ironi gelap, haru keluarga, horor/mistis yang aman kebijakan.
3. **Realitas:** tekanan ekonomi, keluarga besar, kerja, pulang kampung, pertanyaan eksistensial. Semua ini
   bahan cerita. Yang ditertawakan sistem fiktif Panitia, bukan orang yang sedang susah.

---

## Prinsip inti

1. **Spesifik mengalahkan universal.** "Token listrik bunyi tit-tit jam 11 malam" lebih kena daripada
   "hidupmu sulit". Detail benda dan jam lebih dipercaya daripada kata sifat. [INTERPRETASI; didukung efek
   referensi-diri, lihat Penjelasan psikologis]
2. **Narator bicara seperti kakak yang kenal kamu, bukan seperti pembawa berita.** Pakai *kamu/nggak/udah/aja*,
   kalimat pendek, sesekali partikel (*sih, kok, deh, kan*). *Lo/gue* dan campuran Inggris ala Jaksel tidak dipakai
   di suara narator. [INTERPRETASI dari Djenar 2007; Firdhaus dkk. 2025; keputusan narasi "kamu" di `CLAUDE.md`]
3. **Dua register, satu lelucon.** Narator santai ("kamu"), dokumen Panitia formal ("Anda", nomor surat, pasal).
   Benturan dua register itu adalah mesin komedi brand. Jangan dicampur dalam satu kalimat. [INTERPRETASI;
   pengamatan di `docs/universe/organisasi.md`]
4. **Relatable bukan berarti mengeluh.** Situasi susah dipakai sebagai *pintu masuk*, lalu dibelokkan oleh aturan
   absurd Panitia. Penonton datang karena merasa dikenali, bertahan karena ada belokan. [INTERPRETASI]
5. **Humor receh adalah jeda, bukan tujuan.** Riset Gen Z menunjukkan humor receh dipakai sebagai pengalih emosi
   sementara. Taruh di babak awal sebagai "napas", jangan di puncak emosi. [TERVERIFIKASI: Khoerunisa dkk. 2025;
   aturan #5 lessons-from-our-episodes]
6. **Haru keluarga Indonesia ditunjukkan lewat tindakan, bukan pernyataan.** "Udah makan?" lebih berat daripada
   "aku sayang kamu". [INTERPRETASI; didukung analisis jarak emosional ayah–anak di NKCTHI, RISET]
7. **Gelap boleh, kejam jangan.** Penerimaan *dark jokes* di kalangan pelajar dipengaruhi segmentasi audiens,
   batas etis, dan kurasi materi. Sasaran tawa: birokrasi fiktif. [TERVERIFIKASI: Panuluh & Parahita 2025]
8. **Mistis tanpa agama.** Horor Indonesia kuat karena folklor lokal yang akrab. Sebagian figur hantu populer
   berakar pada praktik keagamaan, jadi tidak boleh kita pakai. Kita pakai rasa *janggal yang akrab* (rumah lama,
   jam dinding, foto, nama dipanggil), bukan simbol religius. [TERVERIFIKASI: Guild 2023; `docs/policy.md` A.1]
9. **Tidak ada nasihat penutup.** "Jangan menyerah", "kamu pasti bisa", "hargai orang tuamu selagi ada" itu
   ceramah. Ending = reveal yang mengubah arti (aturan #2 data proyek). [TERVERIFIKASI: lessons-from-our-episodes]
10. **Tulis untuk telinga dulu.** Video pendek ditonton sambil lalu. Satu gagasan per kalimat, subjek di depan,
    kata kerja konkret. [INTERPRETASI]

---

## Penjelasan psikologis

### 1. Kenapa register (kamu/aku vs lo/gue) penting
- Pilihan kata ganti diri dalam bahasa Indonesia bukan cuma soal formal/informal. Djenar (2007) menganalisis
  wawancara selebriti di TV: *aku, saya, gue* dan nama diri bisa berganti-ganti bahkan pada penutur dan situasi
  yang sama. *Aku* cenderung menandai identitas **personal**, sedangkan istilah lain bisa menandai identitas
  personal maupun **sosial** (kelompok). [TERVERIFIKASI]
- Turunan untuk kita [INTERPRETASI]: narator yang memakai *kamu* (pasangan alami *aku*) terdengar personal dan
  intim. *Lo/gue* membawa identitas sosial "anak Jakarta/gaul". Ini cocok untuk tokoh tertentu, tapi
  bisa menjauhkan penonton luar Jakarta kalau dipakai narator.
- *Bahasa gaul* menandai modernitas anak muda dan keinginan akan relasi sosial yang lebih setara dan cair
  (Smith-Hefner 2007). [RISET: abstrak] Manns (2013) menemukan gaya gaul dalam percakapan anak muda Malang dipakai
  di titik-titik tertentu untuk mengambil sikap. Contohnya pertanyaan berani, jawaban ironis, dan *curhat*.
  [TERVERIFIKASI: abstrak]
  → Gaya gaul paling hidup saat **curhat dan ironi**. Itu dua mode yang sering dipakai narator kita.
- Bahasa Jaksel (campur Inggris) berfungsi sebagai penanda kelas dan akses ke pendidikan internasional. Bahasa ini
  juga **sering diejek sebagai tanda kedangkalan** (Firdhaus dkk. 2025). Studi kasus video YouTube menemukan campur
  kode Jaksel dipakai dalam obrolan santai dan lelucon. Saat dibutuhkan kejelasan, penutur kembali ke bahasa
  Indonesia standar (Mustikawati & Saddhono 2024). [TERVERIFIKASI: abstrak keduanya]
  → Campuran Inggris di narasi berisiko terdengar "sok" dan mengurangi kejelasan. Simpan untuk karakterisasi
  tokoh. [INTERPRETASI]
- Sneddon (2006) mendeskripsikan bahasa Indonesia kolokial Jakarta dari rekaman tutur orang terdidik. Beberapa
  katalog menyebutnya ragam informal yang bergengsi dan makin menjadi standar gaya informal. [RISET: deskripsi
  katalog] → Penanda kolokial yang ringan (*nggak, udah, aja, banget, kayak*) dipahami luas. Kosakata Betawi atau
  slang yang lebih dalam belum tentu begitu. [INTERPRETASI]

### 2. Kenapa situasi relatable menahan jempol
- **Efek referensi-diri:** informasi yang diproses dalam kaitan dengan diri sendiri lebih diingat daripada yang
  diproses secara semantik biasa (Rogers, Kuiper & Kirker 1977; meta-analisis Symons & Johnson 1997 mengonfirmasi).
  [RISET]
- **"You" generik:** orang memakai "you" generik untuk menormalkan pengalaman negatif, membuatnya berlaku lebih
  luas dari diri sendiri (Orvell, Kross & Gelman 2017). Studi lanjutan (PNAS 2020) menemukan kalimat yang memakai
  "you" generik lebih sering di-*highlight* pembaca. [RISET: abstrak & rilis pers]
  → Bahasa Indonesia memakai *kamu* untuk dua fungsi sekaligus: orang kedua spesifik ("kamu yang nonton") dan
  generik ("kalau kamu anak sulung, kamu tahu rasanya"). Narasi "kamu" kita bisa memanfaatkan dua-duanya.
  [INTERPRETASI]

### 3. Humor receh: kenapa laku, dan batasnya
- Studi kualitatif Gen Z (akun @memecomic.id dan @kuku_salma): humor receh dipakai sebagai hiburan **dan** pengalih
  emosi sementara. Humor ini memberi jeda, tapi tidak menyelesaikan akar masalah (Khoerunisa, Kurniawan &
  Mujianto 2025). [TERVERIFIKASI: abstrak]
- Liputan Antara (2023) mengutip dosen psikologi Undip: orang yang lelah mencari hiburan ringan. Selera humor
  dibentuk pendidikan, lingkungan, usia, dan kepribadian. Artikel yang sama mengaitkan "receh" dengan literasi
  rendah. Klaim itu opini populer, bukan temuan riset. [TERVERIFIKASI: isi artikel; klaim literasi = tidak
  didukung data]
  → Penonton kita sering menonton dalam keadaan capek (malam, perjalanan). Lelucon ringan di babak awal menurunkan
  "biaya masuk" cerita. Jangan menganggap penonton bodoh. [INTERPRETASI]

### 4. Plesetan: mesin humor lokal
- Wijana (UGM) menelaah permainan bahasa dalam humor Indonesia sejak 1990-an (kartun, plesetan peribahasa,
  angka/huruf). Kerangkanya: humor muncul saat pembaca merasakan ketidaksesuaian lalu menyelesaikannya lewat makna
  tersembunyi dalam permainan kata. [RISET: lewat referensi sekunder dan daftar artikel Humaniora]
- Analisis plesetan Cak Lontong (Pratama & Hermintoyo 2025) menemukan enam relasi makna yang dieksploitasi:
  inklusi, tumpang tindih, keberlawanan, persinggungan, homonimi, ketaksaan. Penulis mencatat logika lawakannya
  terkesan aneh tetapi masih logis bila dinalar. [TERVERIFIKASI: teks artikel]
  → Plesetan terbaik di dunia Panitia = **istilah resmi yang dibaca harfiah** ("Divisi Perubahan Wujud" benar-benar
  mengubah wujud). [INTERPRETASI]

### 5. Dark comedy di mata penonton muda Indonesia
- Pelajar SMA–mahasiswa penikmat stand-up di Surakarta memaknai *dark jokes* sebagai ekspresi keresahan sosial
  dan kritik isu tabu. Penerimaannya dipengaruhi tujuh faktor: latar budaya lokal, segmentasi audiens, pengalaman
  pribadi komika, fungsi sosial humor, tingkat paparan, batas etis, dan kurasi materi (Panuluh & Parahita 2025).
  [TERVERIFIKASI: abstrak]
- Persepsi remaja Purwokerto terhadap konten *dark joke* YouTube beragam, positif dan negatif, dengan efek kognitif,
  afektif, dan perilaku (Agushar & Sukendro 2022). [TERVERIFIKASI: abstrak]
- Tradisi stand-up Indonesia menekankan materi yang berangkat dari **keresahan**: pengamatan sehari-hari,
  pengalaman pribadi, kegelisahan sosial (beberapa skripsi/jurnal, misalnya repositori IAIN Kediri dan jurnal
  Unesa). [RISET: kutipan cuplikan]
  → Gelap yang diterima = gelap yang terasa *jujur tentang keresahan bersama*, bukan gelap demi kaget.
  [INTERPRETASI]

### 6. Horor & mistis
- Box office: *KKN di Desa Penari* (2022) mencatat sekitar 10 juta penonton, rekor horor. Pada 2025 horor tetap
  kuat (*Pabrik Gula* ±4,7 juta), tetapi film nasional terlaris 2025 adalah animasi *Jumbo* (±10,2 juta) dan komedi
  *Agak Laen: Menyala Pantiku!* (±9,1 juta), menurut data Cinepoint yang dikutip media. [RISET: angka berbeda antar
  tanggal laporan]
- Guild (2023, Indonesia at Melbourne): horor laku karena mengambil mitologi lokal yang akrab sejak kecil. Contoh
  figurnya *kuntilanak, tuyul, wewe gombel*, dan *pocong* yang **berbasis praktik pemakaman keagamaan**. Horor
  juga murah dibuat. [TERVERIFIKASI]
- Joko Anwar (JawaPos, 2022) menyebut horor "genre yang paling jujur". Menurutnya horor jadi pelarian orang yang
  sedang susah, dan horor yang terlalu seram membuat penonton tidak bisa menikmati. [TERVERIFIKASI]
  → Untuk kita: ketegangan "merinding tapi masih bisa dinikmati" sejalan dengan larangan jumpscare suara keras di
  `docs/policy.md`. [INTERPRETASI]

### 7. Realitas sosial-ekonomi (bahan, bukan bahan ejekan)
| Realitas | Angka | Label |
|---|---|---|
| Generasi sandwich | Survei Litbang Kompas 2022: ±67% responden menopang beban ekonomi lintas generasi (dikutip Katadata 2026) | [RISET: sampel survei, bukan sensus] |
| Pengangguran usia 15–24 | ±16–17% sepanjang 2025, tertinggi dibanding kelompok umur lain (Sakernas BPS, via pemberitaan) | [RISET: belum dicek ke tabel BPS] |
| Kredit macet pinjol | Kelompok 19–34 tahun menyumbang porsi terbesar, ±48–54% tergantung periode dan basis data OJK | [RISET: via Kontan/Bisnis] |
| Kesehatan mental remaja | I-NAMHS 2022: 1 dari 3 remaja 10–17 tahun mengalami masalah kesehatan mental dalam 12 bulan; hanya 2,6% yang mengakses layanan | [RISET: rilis UGM] |
| Pulang kampung | Realisasi pergerakan periode libur panjang 2025: ±154,6 juta orang (Kemenhub, via media) | [RISET] |

→ Tekanan ekonomi dan rasa "bertahan hidup" adalah pengalaman mayoritas audiens 15–35, bukan tema niche.
Karena angka kesehatan mental remaja tinggi, cerita tentang kesepian dan beban **harus memberi ruang**, bukan
memperberat. Tetap tanpa bunuh diri dan penderitaan detail (`docs/policy.md` A.3). [INTERPRETASI]

### 8. Konteks platform
- DataReportal (Jan 2025): 212 juta pengguna internet (74,6%). Jangkauan iklan YouTube 143 juta. TikTok 108 juta
  dewasa 18+. Median umur penduduk 30,4. [TERVERIFIKASI]
- We Are Social, *Digital 2026 Indonesia* (Nov 2025): rata-rata waktu harian di TikTok ±1 jam 53 menit. YouTube
  punya sesi rata-rata terpanjang (16 menit 49 detik). Orang Indonesia rata-rata memakai 7,7 platform per bulan.
  [TERVERIFIKASI]
- APJII 2025: penetrasi ±80,66% (±229 juta). Gen Z (13–28 th) 87,8%, milenial 89,12%. [RISET: via GoodStats dan
  media]
  → Audiens kita = pengguna lintas platform yang sangat terlatih menggeser. Tiga detik pertama harus berbunyi
  "lokal" dan "spesifik". [INTERPRETASI]

---

## Penerapan praktis

### A. Panduan register narator (wajib dibaca sebelum menulis)
| Elemen | Pakai | Hindari | Alasan |
|---|---|---|---|
| Kata ganti penonton | **kamu**, *-mu* | *Anda* (kecuali dokumen Panitia), *lo/lu*, *kau* (terlalu sastrawi) | keputusan narasi orang kedua + intim personal |
| Kata ganti narator (jarang) | *aku*, atau hilangkan subjek | *gue*, *saya* (kaku untuk narator) | Djenar 2007 [INTERPRETASI] |
| Negasi | *nggak* / *enggak* | *tidak* di narasi (boleh di dokumen) | ritme lisan |
| Penanda lisan | *udah, aja, banget, kayak, gitu, emang, cuma* | *sangat, hanya, seperti* berturut-turut | |
| Partikel | maks. **1 per kalimat**, maks. ±1 tiap 3 kalimat: *sih, kok, deh, kan, lho, dong* | menumpuk ("kok sih gitu deh") | partikel = sikap; terlalu banyak terdengar dibuat-buat [INTERPRETASI] |
| Campuran Inggris | hanya istilah yang memang dipakai umum (*deadline, chat, notif*) | *literally, which is, basically* di narasi | Firdhaus dkk. 2025 |
| Slang musiman | hindari di narasi | *gabut, salty, slay, healing* sebagai lelucon utama | cepat basi + terdengar memaksa [HIPOTESIS] |
| Dokumen Panitia | *Anda, dengan ini, terhitung sejak, tidak menerima* | santai di dokumen | kontras register = humor |

**Tes "kakak sepupu"** [INTERPRETASI]: baca kalimat keras-keras. Kalau terdengar seperti kakak sepupu yang cerita
di teras, lolos. Kalau terdengar seperti terjemahan film, iklan bank, atau guru BK, tulis ulang.

**Tes slang memaksa** [INTERPRETASI], slang gagal kalau:
1. kalimat tetap jalan tanpa slang itu (berarti cuma tempelan);
2. slang dipakai untuk "membuktikan" kita gaul, bukan untuk karakter;
3. slang itu baru viral < 3 bulan (umurnya pendek, episode kita *evergreen*);
4. slangnya dari satu kota/kelompok saja dan bukan bagian dari tokoh.

**Catatan TTS** [HIPOTESIS]: narator kita suara AI (`D-042`). Partikel (*sih, deh, lho*) sangat bergantung
intonasi dan rawan dibaca datar atau salah tekanan. Uji render tiap kalimat berpartikel. Kalau intonasinya salah,
hapus partikelnya dan pindahkan sikapnya ke jeda atau pilihan kata.

### B. Bank situasi relatable → belokan Panitia
| Situasi | Emosi inti | Detail spesifik (pakai 1) | Belokan Panitia (contoh arah) | Risiko |
|---|---|---|---|---|
| Kos-kosan | sendirian di kota orang | galon terakhir, sandal hilang, tetangga kamar yang cuma dikenal dari suara | Surat tugas: kamu jadi *suara* yang didengar tetangga kamar | klise mi instan |
| Ojol / kerja harian | dinilai terus-menerus | rating bintang, orderan nyasar, hujan jam 5 sore | Takdir dibagikan lewat rating; satu bintang = satu kesialan kiriman | menertawakan pengemudi → posisikan "kamu" sebagai pengemudi |
| Gaji UMR / tanggal tua | hitung-hitungan | tanggal 23, saldo dikali dua, kalkulator HP | Departemen Kesialan menukar tanggal gajian dengan tanggal tua | jadi "poverty porn" |
| Cicilan / pinjol | dikejar | notif jam 7 pagi, nomor tak dikenal | Panitia juga menagih, tapi yang ditagih *waktu* | jangan beri kesan menyalahkan peminjam |
| Keluarga besar | dinilai, dibandingkan | "kapan…?", grup WhatsApp keluarga, sepupu yang selalu juara | Unit Pengaduan Nasib menerima komplain soal pertanyaan "kapan" | hindari simbol hari raya keagamaan |
| Pulang kampung | rindu, orang tua menua | kamar lama yang tak berubah, ibu yang makin kecil | Bagian Arsip menyimpan "kamu versi umur 10" di kamar itu | jangan ikat ke ritual hari raya |
| Lembur / kantor | tak terlihat, tergantikan | lampu lantai 7 yang tinggal satu, absen sidik jari | *07 Belakangmu* (pengganti) adalah contoh yang berhasil | menyindir perusahaan nyata |
| Sekolah | malu, ranking | rapor, piket, kelompok yang tinggal sisa | Surat tugas: jadi kursi paling belakang | |
| Anak sulung / generasi sandwich | memikul | token listrik, tanda tangan rapor adik | (sudah dipakai di *07*) variasikan sudut: adik, ibu, kursi | pengulangan premis |
| Cari kerja | ditolak tanpa kabar | "kami akan menghubungi Anda", 47 lamaran | Panitia juga tidak menghubungi siapa pun, ternyata sedang memproses kiamat | pahit tanpa belokan |

**Aturan belokan** [INTERPRETASI]: situasi nyata → **aturan dunia absurd** → konsekuensi yang dirasakan "kamu".
Kalau belokannya cuma "dan ternyata hidup memang berat", itu bukan cerita, itu keluhan.

### C. Humor receh & plesetan
- **Tempat:** babak awal (±dtk 3–35), maks. 2–3 lelucon untuk 60–90 dtk. Setiap lelucon juga harus menanam
  sesuatu (aturan #4 data proyek: tiap baris lolos uji Tanya/Taruhan/Belok/Jawab).
- **Plesetan aman:** nama departemen, formulir, istilah Panitia, ungkapan kantor ("sesuai prosedur").
- **Plesetan terlarang:** istilah agama, lambang/instansi negara nyata, nama tokoh nyata, nama etnis
  (`docs/policy.md` A.1, A.5).
- **Visual receh > verbal receh:** salinan abu-abu yang mengetuk jam tangan (*07*) lucu tanpa kata. Lelucon visual
  tidak memakan durasi narasi. [INTERPRETASI]

### D. Ironi & dark comedy (versi Indonesia)
- Ironi paling kena saat **institusi mengucapkan kalimat sopan yang isinya kejam**: "Komplain Anda telah kami
  terima dan tidak akan kami proses." Penonton Indonesia akrab dengan nada administratif yang dingin. Sasarannya
  tetap Panitia fiktif, **bukan** kantor pemerintahan nyata. [INTERPRETASI; `docs/policy.md` A.5]
- Uji tujuh faktor Panuluh & Parahita sebelum memakai lelucon gelap: apakah segmen 15–35 kita menerima? apakah
  ada batas etis yang dilewati? apakah ini kurasi atau kaget-kagetan?

### E. Cerita emosional (keluarga, pertemanan, bertahan)
- **Ibu/ayah:** cinta ditunjukkan lewat kebiasaan kecil yang berulang (menyisakan lauk, menunggu di teras, menelepon
  cuma untuk tanya sudah makan). Sebut kebiasaan itu sekali di awal, lalu muncul lagi di akhir dengan arti baru.
  [INTERPRETASI]
- **Ayah yang berjarak:** pola relasi ayah–anak yang berjarak sering dibahas dalam film keluarga Indonesia. Analisis
  *NKCTHI* (jurnal MADIA 2024) menemukan jarak emosional signifikan antara Aurora dan ayahnya. Studi resepsi Gen Z
  (Interaksi Online) menemukan pemaknaan penonton dipengaruhi kondisi keluarga masing-masing. [RISET: cuplikan]
  → Jangan jelaskan perasaan ayah. Biarkan penonton mengisinya dengan ayahnya sendiri. [INTERPRETASI]
- **Animasi bisa membuat dewasa menangis:** *Jumbo* (2025) membahas keluarga, persahabatan, dan "urusan orang
  dewasa". Ulasan CNN Indonesia mencatat adegan penutupnya sangat emosional bagi penonton dewasa. [RISET: ulasan]
- **Generasi sandwich:** *Home Sweet Loan* (2024) banyak dibahas media sebagai potret pekerja kantoran yang
  menopang keluarga. Ulasan menyebut penonton muda merasa *relate*. [RISET: ulasan media, sebagian promosi]
- **Bertahan hidup:** tunjukkan *strategi kecil* tokoh (akal-akalan, humor diri), bukan penderitaannya. Penonton
  menghormati usaha (lihat Modul 06). [INTERPRETASI]

### F. Pertanyaan eksistensial
- Bentuk yang cocok untuk 60–120 dtk: **satu pertanyaan, satu benda.** "Kalau kamu menghilang besok, siapa yang
  pertama sadar?" + benda: gelas di kantor yang tetap di meja. [INTERPRETASI]
- Hindari filsafat abstrak di narasi ("apa arti hidup?"). Tanyakan lewat situasi administratif: formulir dengan
  kolom "alasan Anda ada" yang terlalu kecil. [INTERPRETASI]

### G. Checklist horor/mistis tanpa agama
- [ ] Tidak ada figur atau simbol yang berakar pada praktik keagamaan (contoh: *pocong*, ritual doa, tokoh agama,
      kitab, rumah ibadah). [Guild 2023; `docs/policy.md` A.1]
- [ ] Ketakutan datang dari **yang akrab tapi janggal**: rumah nenek, lorong kos jam 2, angkot terakhir, foto
      keluarga dengan satu orang ekstra, nama dipanggil dua kali.
- [ ] Ada **aturan** yang bisa dipahami ("jangan menyahut kalau dipanggil dari arah dapur"). Aturan memberi rasa
      folklor tanpa agama. [INTERPRETASI]
- [ ] Tidak ada jumpscare suara keras, gore, atau penderitaan detail.
- [ ] Penjelasan akhir boleh birokratis ("makhluk itu cuma pegawai Panitia yang salah alamat"), tapi rasa merinding
      jangan dibunuh dengan lelucon di detik puncak (Modul 10).
- [ ] Kalau memakai figur folklor (misal *tuyul, wewe gombel*): pastikan tidak dibingkai lewat penangkal religius,
      dan jangan memakai nama daerah/kelompok etnis sebagai "sumber seram". [INTERPRETASI]

### H. Legenda lokal
- **Pakai strukturnya, bukan ejek isinya.** Legenda = premis siap pakai dengan aturan yang sudah dikenal (larangan,
  tenggat, kutukan). Panitia bisa menjadi "berkas" di balik legenda. [INTERPRETASI]
- Kecocokan dengan kebijakan [INTERPRETASI, cek per episode]:
  | Legenda | Struktur yang bisa dipakai | Catatan kebijakan |
  |---|---|---|
  | Danau Toba (ikan & larangan) | janji + larangan dilanggar | sudah dipakai di *26-ikan-mas-toba*; variasikan sudut |
  | Sangkuriang | tenggat semalam, fajar dipalsukan | aman; birokrasi "tenggat" sangat cocok |
  | Timun Mas | kejar-kejaran + benda pelindung | aman |
  | Malin Kundang | anak yang lupa pulang | versi populer melibatkan doa ibu → buang unsur doa, atau ceritakan dari sudut batu/kapal |
  | Roro Jonggrang | tenggat seribu bangunan | bangunannya *candi* (bangunan religius) → abstrakkan atau hindari |
  | Figur laut selatan dan yang sejenis | — | masih dihormati dalam ritual hidup → **hindari** |
- Jangan menyebut legenda sebagai "fakta". Pakai bingkai arsip: "Menurut berkas Bagian Arsip…"

---

## Natural vs terjemahan: perbandingan berdampingan

**Kenapa naskah "terjemahan" langsung ketahuan** [INTERPRETASI + RISET]:
- **Kalimat penghubung pinjaman.** *di mana* sebagai penanda klausa relatif adalah pengaruh "where" bahasa Inggris
  (Wijana 2006, Humaniora 18(3)). Pemakaiannya sebagai kata hubung makin diterima umum, tapi tidak ada dalam tata
  bahasa baku (Widiatmoko 2015). [TERVERIFIKASI: teks kedua artikel] Bagi telinga penonton, ini tanda "tulisan
  esai", bukan cerita.
- **Kopula dan artikel tiruan:** *adalah seorang*, *sebuah* di setiap benda (dari "a/an").
- **Struktur trailer Hollywood:** "Apa yang kamu tidak tahu adalah…", "…yang akan mengubah hidupmu selamanya".
- **Kata sifat menumpuk, kata kerja abstrak:** *memutuskan untuk melakukan*, *merasakan perasaan*.
- **Interjeksi impor:** "Oh tidak!", "Apa yang telah aku lakukan?!"

| # | Kaku / terjemahan | Natural (narator kita) | Diagnosis |
|---|---|---|---|
| 1 | Di sebuah kota di mana tidak ada seorang pun yang tidur… | Di kota ini nggak ada yang tidur. Lampunya aja yang gantian istirahat. | *di mana* relatif, *sebuah*, *seorang pun* |
| 2 | Kamu adalah seorang anak sulung yang memiliki tanggung jawab yang besar. | Anak sulung itu nggak pernah dilantik. Tahu-tahu kamu udah pegang token listrik. | kopula *adalah seorang*, tell bukan show |
| 3 | Kamu tidak tahu bahwa hari ini akan mengubah hidupmu selamanya. | Pagi itu kamu cuma mau beli gas. Itu aja. | klise trailer; ketegangan lahir dari kesederhanaan |
| 4 | Apa yang kamu tidak tahu adalah, surat itu bukan untukmu. | Masalahnya, surat itu bukan buat kamu. | *What you don't know is* |
| 5 | Dia memberikanmu sebuah senyuman. | Dia senyum. Ke kamu. Pertama kalinya. | *gave you a smile* |
| 6 | Ibumu mencintaimu lebih dari apa pun di dunia ini. | Ibu nggak pernah bilang sayang. Ibu cuma selalu nyisain kulit ayam buat kamu. | pernyataan vs kebiasaan |
| 7 | Kamu memutuskan untuk mengambil tindakan. | Kamu ambil kunci motor. | kata kerja abstrak → aksi |
| 8 | Oh tidak! Apa yang telah aku lakukan?! | …Lho. | interjeksi impor; *lho* + jeda lebih jujur |
| 9 | Dia berjalan pergi tanpa melihat ke belakang. | Dia pergi. Nggak noleh. | *walked away without looking back* |
| 10 | Kamu sedang dalam perjalanan pulang ketika tiba-tiba sesuatu terjadi. | Jam sebelas malam, ojolmu nyasar tiga kali. Yang ketiga berhenti di depan kantor yang nggak ada di peta. | "tiba-tiba sesuatu" kosong → detail spesifik |
| 11 | Literally, kamu which is anak kos harus survive sampai gajian. | Tanggal 23. Isi dompetmu tinggal dua lembar: struk, sama kartu nama orang yang kamu lupa siapa. | slang Jaksel memaksa → detail lucu |
| 12 | Ini adalah hari terburuk dalam hidupmu. | Hari ini jelek. Jeleknya sampai kucing tetangga pun milih lewat jalan lain. | superlatif kosong → hiperbola lokal |
| 13 | Tidak ada yang tahu mengapa, tetapi kiamat telah ditunda lagi. | Kiamat ditunda lagi. Alasan resminya: kurang satu tanda tangan. | birokrasi konkret > misteri kosong |
| 14 | Jangan pernah menyerah, karena kamu lebih kuat dari yang kamu kira. | Besok kamu bangun jam lima lagi. Bedanya, sekarang kamu tahu buat siapa. | nasihat → tindakan + makna baru |
| 15 | Waktu terus berjalan dan kamu menyadari bahwa kamu sendirian. | Grup kelas udah sepi dari 2019. Yang terakhir kirim pesan… kamu. | abstraksi → bukti |

**Aturan cepat:** kalau satu kalimat mengandung dua dari {*adalah, bahwa, di mana, sebuah, seorang, untuk
melakukan, telah*}, curigai terjemahan. Tulis ulang dari gambar, bukan dari kalimat. [INTERPRETASI]

---

## Contoh (baris ORIGINAL)

**Hook relatable (dtk 0–3), ditunjukkan bukan diumumkan:**
- (visual: token listrik berbunyi, angkanya 0,3) "Listrik kosanmu tinggal nol koma tiga. Surat tugasmu baru masuk."
- (visual: 47 email lamaran, satu balasan dari alamat asing) "Dari 47 lamaran, cuma satu yang balas. Pengirimnya
  bukan perusahaan."

**Narasi santai yang natural:**
- "Kamu anak tengah. Di foto keluarga posisimu selalu sama: agak kepotong."
- "Gajimu UMR. Mimpimu, sayangnya, nggak ikut aturan UMR."
- "Kamu nggak capek kerja, kok. Kamu cuma capek pura-pura nggak capek."

**Register Panitia (kontras):**
- Dokumen di layar: "Dengan ini Anda ditetapkan sebagai PENERIMA HUJAN PERTAMA. Masa tugas: satu musim. Tidak
  menerima pengunduran diri."
- Narator langsung menyambung: "Iya. Kamu. Yang jemurannya belum diangkat."

**Haru tanpa ceramah:**
- "Bapak nggak pernah nanya kabarmu. Bapak cuma selalu nanya: motormu udah ganti oli belum."
  (dibayar di akhir) "Di bengkel, montirnya bilang olimu baru diganti. Kemarin. Bukan sama kamu."

**Mistis tanpa agama:**
- "Di rumah nenek ada satu aturan: kalau namamu dipanggil dari dapur, jangan jawab. Nenek tinggal di ruang tengah."

**Eksistensial dengan satu benda:**
- "Formulir itu cuma punya satu kolom: *Alasan Anda masih di sini.* Kolomnya kecil. Tulisanmu harus kecil banget."

---

## Kesalahan umum

1. **Narasi "terjemahan"**: lihat tabel di atas. Gejala paling sering: *di mana*, *adalah seorang*, *sebuah*.
2. **Slang sebagai kostum**: *literally, which is, gabut* ditempel supaya "kekinian". Penonton membaca ini
   sebagai usaha. [HIPOTESIS]
3. **Relatable = mengeluh**: 30 detik daftar penderitaan tanpa aturan dunia. Ini bukan cerita.
4. **Menertawakan yang susah**: lelucon tentang orang miskin, pengemudi, peminjam pinjol. Sasaran harus sistem
   fiktif.
5. **Menyindir instansi nyata**: kelurahan, kantor pajak, nama kementerian. Dilarang (`policy.md` A.5). Ganti
   dengan departemen Panitia.
6. **Mistis yang kebablasan ke agama**: pocong, doa penangkal, tokoh agama, lokasi ibadah. Dilarang.
7. **Nasihat di akhir**: "Hargai keluargamu selagi masih ada." Data proyek: ending nasihat dan CTA memotong rasa
   (*Janji Jam Enam* dinilai gagal). [TERVERIFIKASI: lessons-from-our-episodes]
8. **Ibu/ayah sebagai pidato**: tokoh orang tua menjelaskan cinta mereka dengan kalimat lengkap. Orang tua
   Indonesia di layar lebih kena saat *tidak bilang apa-apa*. [INTERPRETASI]
9. **Jakarta-sentris tanpa sadar**: KRL, Jaksel, nama jalan Jakarta sebagai default. Penonton Medan, Makassar, dan
   Kupang juga 15–35. Pilih detail yang ada di banyak kota (kos, angkot/ojol, warung, grup WA keluarga).
   [INTERPRETASI; APJII: Jawa ±58% kontribusi penetrasi, jadi di luar Jawa tetap besar]
10. **Hook generik**: "Bayangkan jika…", "Pernahkah kamu berpikir…". Dilarang kecuali benar-benar kuat (`D-053`).

---

## Teknik lanjutan

1. **Detail tiga-kota** [INTERPRETASI]: sebelum memakai detail lokal, tanyakan "apakah ini ada di Jakarta, di kota
   kabupaten, dan di kampung?" Kalau ya di ketiganya, pakai. Contoh lolos: token listrik, grup WA keluarga,
   kalender dinding gratisan. Contoh gagal: MRT.
2. **Partikel sebagai kamera emosi**: *kok* = heran yang menyiratkan seharusnya tidak begitu; *sih* = melunakkan atau
   mengakui; *lho* = menunjuk sesuatu yang luput; *kan* = mengajak setuju. Gunakan satu partikel di **kalimat
   belokan** saja, supaya bobotnya terasa. [INTERPRETASI; partikel *kok, sih, dong, lho* adalah yang paling sering
   dalam percakapan kolokial menurut Karàj 2021, RISET]
3. **Plesetan yang menanam twist**: istilah Panitia yang lucu di awal ("Divisi Perubahan Wujud") dibaca harfiah di
   akhir dan ternyata menjelaskan reveal. Pola "tanam lelucon → tuai makna" (Meteor v4: "kamu karnivora" → burung).
   [TERVERIFIKASI: lessons-from-our-episodes]
4. **"Kamu" generik → "kamu" spesifik**: buka dengan *kamu* generik ("kalau kamu anak kos, kamu tahu…") untuk
   menarik banyak orang, lalu sempitkan ke *kamu* spesifik ("tapi kamu yang ini…"). Efek: dikenali dulu, lalu
   dipilih. [INTERPRETASI dari Orvell dkk. 2017]
5. **Kebiasaan sebagai bookend haru**: kebiasaan kecil orang tua di dtk 5–15 → kebiasaan yang sama dilakukan
   "kamu" atau orang lain di akhir. Tanpa satu kata pun tentang cinta. [INTERPRETASI]
6. **Folklor sebagai aturan, bukan monster**: ambil *bentuk* pamali ("jangan…, nanti…") dan isi dengan logika
   administratif Panitia. Hasilnya terasa lokal tanpa pinjam figur religius. [INTERPRETASI]
7. **Satu kata daerah, bukan satu kalimat**: kalau tokoh dari daerah tertentu, satu sapaan atau satu kata cukup
   (*mamak, abang, akang*) dan pastikan tetap hormat. Aksen penuh lewat TTS berisiko karikatur. [HIPOTESIS]

---

## Kapan dipakai

- **Setiap naskah**: panduan register (A) dan tabel natural vs terjemahan.
- Premis yang butuh pintu masuk emosional cepat: pakai bank situasi (B).
- Episode lucu-ke-gelap: humor receh di babak awal (C) + ironi Panitia (D).
- Episode haru: teknik kebiasaan-sebagai-bookend (E, Teknik 5).
- Episode horor-lite: checklist G wajib dicentang semua.
- Saat mengevaluasi episode yang gagal: cek kesalahan umum #1, #3, #7 dulu.

## Kapan JANGAN dipakai

- **Jangan paksakan "lokal" pada premis non-manusia/kosmik** (Voyager, dinosaurus). Kedekatan lewat satu detail
  saja (salam bahasa Indonesia di piringan emas), bukan menumpuk slang. [TERVERIFIKASI: lessons Voyager]
- **Jangan pakai bank situasi sebagai template.** Kalau tiga episode berturut-turut dibuka dengan "kamu anak kos…",
  itu pola produksi massal (`policy.md` A.4).
- **Jangan pakai realitas ekonomi untuk episode yang tujuannya lucu ringan.** Pinjol dan pengangguran membawa beban
  nyata. Masukkan hanya kalau cerita siap menanggungnya.
- **Jangan pakai legenda yang masih punya ritual hidup** atau yang intinya bergantung pada unsur keagamaan.
- **Jangan pakai versi lokalisasi Inggris dari panduan ini.** Saat nanti lokalisasi, register harus dirancang
  ulang, bukan diterjemahkan.

---

## Celah bukti (jujur)

- Belum ada studi eksperimen Indonesia tentang reaksi penonton terhadap *kamu/aku* vs *lo/gue* di video pendek.
  Semua aturan register di sini = [INTERPRETASI] dari sosiolinguistik + keputusan proyek.
- Manns (2012) tentang variasi kata ganti, sikap, dan identitas tidak bisa saya buka (paywall). Yang saya pakai
  hanya abstrak Manns (2013).
- Data box office ≠ perilaku Shorts. Popularitas horor di bioskop belum tentu sama dengan retensi horor-lite 60 dtk.
- Klaim "detail spesifik menaikkan retensi" belum diuji di channel kita. Isi `docs/publish/performa.md` dengan
  catatan "detail pembuka" per episode untuk mengujinya.
- Angka sosial-ekonomi diambil lewat media. Cek ke BPS, OJK, dan Kompas langsung sebelum dipakai di naskah sebagai
  fakta.

---

## Sumber
Semua diakses 2026-11-26. **(ID)** = sumber Indonesia atau tentang Indonesia secara spesifik.

1. (ID) Djenar, D. N. (2007). Self-reference and its variation in Indonesian. *Electronic Journal of Foreign Language Teaching*, 4(Suppl. 1), 23–40. https://e-flt.nus.edu.sg/v4s12007/djenar.pdf
2. (ID) Manns, H. (2013). *Gaul, conversation and youth genre(s) in Java* (abstrak simposium). https://lingdy.aa-ken.jp/wp-content/uploads/2017/09/130217-intl-symp-and-ws-Howard_Mann_ab.pdf
3. (ID) Manns, H. (2012). First-person pronominal variation, stance and identity in Indonesia. *Australian Journal of Linguistics*, 32(4). https://www.tandfonline.com/doi/abs/10.1080/07268602.2012.744265 (full text tidak terbaca)
4. (ID) Smith-Hefner, N. J. (2007). Youth language, gaul sociability, and the new Indonesian middle class. *J. Linguistic Anthropology* 17(2); cetak ulang *Jurnal Studi Pemuda*. https://journal.ugm.ac.id/jurnalpemuda/article/view/32076
5. (ID) Sneddon, J. N. (2006). *Colloquial Jakartan Indonesian*. Pacific Linguistics, ANU. https://openresearch-repository.anu.edu.au/items/87a2e806-d4d4-4861-a505-7ad605103a9a/full
6. (ID) Firdhaus, M., Rajagukguk, E. B., & Lumban Gaol, B. (2025). Indo-Slang and Identity Performance: Bahasa Anak Jaksel. *Indonesia Discourse* 2(2). https://doi.org/10.15294/indi.v2i2.43174
7. (ID) Mustikawati, W., & Saddhono, K. (2024). Analisis penggunaan bahasa Jaksel pada video YouTube. *BASA* IV(II). https://riset.unisma.ac.id/index.php/BASA/article/download/22031/16671
8. (ID) Karàj, D.-M. (2021). Indonesian discourse particles in conversations and written text. *Wacana* 22(2). https://scholarhub.ui.ac.id/wacana/vol22/iss2/3
9. (ID) Wijana, I D. P. (2006). Pemakaian kata *di mana* dalam tulisan mahasiswa. *Humaniora* 18(3), 254–262. https://journal.ugm.ac.id/jurnal-humaniora/article/download/881/728
10. (ID) Widiatmoko, B. (2015). Pemakaian *di mana* dan *yang mana* sebagai kata hubung. *Jurnal Pujangga* 1(2). https://journal.unas.ac.id/pujangga/article/view/319/217
11. (ID) Pratama, L., & Hermintoyo, M. (2025). Relasi makna dalam permainan bahasa plesetan humor Cak Lontong. *Wicara* 4(1). https://ejournal2.undip.ac.id/index.php/wicara/article/download/23252/07
12. (ID) Daftar artikel Wijana tentang plesetan & permainan bahasa (Humaniora UGM). https://journal.ugm.ac.id/jurnal-humaniora/article/download/676/522
13. (ID) Khoerunisa, R. A., Kurniawan, A. W., & Mujianto, H. (2025). Konten humor receh melalui Instagram dalam proses emotional closure Generasi Z. *Komunikasiana* 7(2). https://ejournal.uin-suska.ac.id/index.php/komunikasiana/article/view/37681
14. (ID) Antara Makassar (2023). Mengapa mereka mudah terkekeh oleh konten receh. https://makassar.antaranews.com/berita/502170/mengapa-mereka-mudah-terkekeh-oleh-konten-receh
15. (ID) Panuluh, R. M., & Parahita, B. N. (2025). Konstruksi makna dark jokes. *Sosial Budaya* 22(1). https://ejournal.uin-suska.ac.id/index.php/SosialBudaya/article/view/36916
16. (ID) Agushar, K. B. Z., & Sukendro, G. G. (2022). Persepsi remaja Purwokerto terhadap konten dark joke di YouTube. *Koneksi* 6(2). https://journal.untar.ac.id/index.php/koneksi/article/view/15554
17. (ID) Materi stand-up dari keresahan (skripsi IAIN Kediri; jurnal Unesa). https://etheses.iainkediri.ac.id/25532/3/933510118_bab1.pdf · https://ejournal.unesa.ac.id/index.php/Commercium/article/download/60372/46607
18. (ID) Guild, J. (2023). Why horror films are dominating the Indonesian box office. *Indonesia at Melbourne*. https://indonesiaatmelbourne.unimelb.edu.au/why-horror-films-are-dominating-the-indonesian-box-office/
19. (ID) JawaPos (2022). Sutradara Joko Anwar sebut horor genre film paling jujur. https://www.jawapos.com/music-movie/01400640/sutradara-joko-anwar-sebut-horor-genre-film-paling-jujur
20. (ID) Data box office 2025 (Cinepoint, via GoodStats) dan rekor horor (Medcom). https://goodstats.id/article/10-film-terlaris-dengan-jumlah-penonton-tertinggi-di-2025-uKWlN · https://www.medcom.id/hiburan/film/0KvZWzRK-daftar-film-horor-indonesia-paling-laris-ada-yang-tembus-10-juta-penonton
21. (ID) CNN Indonesia (2025). Review film: Jumbo. https://www.cnnindonesia.com/hiburan/20250327130012-220-1213686/review-film-jumbo
22. (ID) CNN Indonesia (2024). Review film: Home Sweet Loan. https://www.cnnindonesia.com/hiburan/20240927191026-220-1149253/review-film-home-sweet-loan
23. (ID) Analisis NKCTHI (MADIA, 2024) dan resepsi Gen Z (Interaksi Online). https://jurnal.umb.ac.id/index.php/madia/article/view/8373/4930 · https://ejournal3.undip.ac.id/index.php/interaksi-online/article/download/32656/26207
24. (ID) Fimela (2017). Ernest Prakasa pertahankan genre komedi. https://www.fimela.com/entertainment/read/2830393/anggap-kekuatan-ernest-prakasa-pertahankan-genre-komedi
25. (ID) Katadata (2026). Dari generasi sandwich ke ayam geprek (mengutip Litbang Kompas 2022). https://katadata.co.id/indepth/opini/6a006358ee2a2/dari-generasi-sandwich-ke-ayam-geprek-di-tengah-ekonomi-yang-sulit
26. (ID) Pengangguran usia muda 2025 (BPS, via CNBC Indonesia dan detik). https://www.cnbcindonesia.com/news/20260806131950-4-757114/tingkat-pengangguran-usia-15-24-terus-naik-paling-banyak-lulusan-smk · https://www.bps.go.id/id/pressrelease/2025/11/05/2479
27. (ID) Kredit macet pinjol usia 19–34 (OJK, via Bisnis.com). https://finansial.bisnis.com/read/20260508/563/1972406/ojk-ungkap-kredit-macet-pinjol-didominasi-generasi-muda-usia-19-34-tahun
28. (ID) I-NAMHS 2022 (UGM). https://ugm.ac.id/en/news/23169-burden-of-adolescent-mental-disorders-in-indonesia-results-from-indonesia-s-first-national-mental-health-survey/
29. (ID) Pergerakan libur panjang 2025 (Kemenhub, via Investortrust). https://investortrust.id/national/63699/pergerakan-mudik-lebaran-2025-capai-154-juta-orang-lampaui-prediksi
30. (ID) Kemp, S. (2025). *Digital 2025: Indonesia*. DataReportal. https://datareportal.com/reports/digital-2025-indonesia
31. (ID) We Are Social (2025). Digital 2026: top trends in Indonesia. https://wearesocial.com/id/blog/2025/11/digital-2026-top-digital-and-social-media-trends-in-indonesia/
32. (ID) APJII 2025 per generasi (GoodStats) dan total pengguna (detik). https://data.goodstats.id/statistic/penetrasi-internet-indonesia-menurut-generasi-2025-milenial-dan-gen-z-terdepan-jw8fn · https://inet.detik.com/telecommunication/d-8047759/survei-apjii-pengguna-internet-indonesia-2025-tembus-229-juta-jiwa
33. Rogers, T. B., Kuiper, N. A., & Kirker, W. S. (1977). Self-reference and the encoding of personal information. *JPSP* 35. https://pmc.ncbi.nlm.nih.gov/articles/PMC3226761 (ringkasan & meta-analisis sekunder)
34. Orvell, A., Kross, E., & Gelman, S. (2017). How "you" makes meaning. *Science* 355. https://www.pubmed.gov/28336666/ · https://www.eurekalert.org/news-releases/581183

**Kutipan langsung di modul ini (1):** "genre yang paling jujur" (Joko Anwar, JawaPos 2022).
