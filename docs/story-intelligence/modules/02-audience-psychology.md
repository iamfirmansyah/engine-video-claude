# Modul 02 — Psikologi Audiens

> Bagian dari Story Intelligence System (D-082). Ini **masukan riset, bukan keputusan**. Keputusan tetap di
> `docs/decisions.md`. Riset web dicek 2026-11-26.

**Label klaim**
- [TERVERIFIKASI]: dicek langsung, yaitu data channel kita (`docs/publish/performa.md`, penilaian user), dokumen resmi
  platform, atau detail bibliografi.
- [RISET]: temuan studi yang dikutip. Nomor sumber [Sx] ada di bagian Sumber, dan kekuatan buktinya dicatat.
- [INTERPRETASI]: penerapan kita ke Shorts 60–120 dtk.
- [HIPOTESIS]: dugaan yang harus diuji dengan data performa (kandidat `learning/hypotheses.md`).

**Kekuatan bukti:** *kuat* (meta-analisis / replikasi besar) · *sedang* (beberapa studi konsisten) · *lemah* (satu
studi, sampel kecil, atau baru teori) · *diperdebatkan* (replikasi gagal atau hasilnya bertentangan).

**Peringatan jujur:** hampir semua riset di sini memakai teks tertulis, iklan, berita, atau film, dengan peserta
kebanyakan dari negara Barat. Belum ada yang menguji Shorts animasi berbahasa Indonesia dengan narasi "kamu". Jadi setiap
lompatan dari lab ke feed kita = [INTERPRETASI]. Korelasi ≠ sebab-akibat; banyak studi berbagi (sharing) bersifat
observasional.

---

## 1. Definisi

Psikologi audiens adalah mekanisme mental yang menentukan apakah penonton:
1. **berhenti menggeser** (dtk 0–3),
2. **bertahan** sampai pertanyaan utama terjawab,
3. **merasakan** sesuatu yang spesifik di puncak,
4. **mengingat & membagikan** setelah video selesai.

Modul ini memetakan 13 konsep ke empat tugas itu. Untuk tiap konsep: apa buktinya, kapan dan bagaimana dipakai di
Short, dan batasnya. Modul terkait: `05-hook-engineering.md` (detik pertama) dan `08-emotional-storytelling.md` (rasa).

---

## 2. Prinsip inti

| # | Prinsip | Mekanisme utama | Kekuatan bukti |
|---|---|---|---|
| 1 | Buka **celah informasi yang terasa bisa ditutup**, lalu tutup dengan adil | information gap [S1][S2] | sedang–kuat |
| 2 | Biarkan penonton **menebak**, lalu belokkan tebakannya secara adil | prediksi & prediction error [S7][S8][S12] | sedang (teori kuat, bukti naratif terbatas) |
| 3 | Penonton merasa untuk orang yang **situasinya mereka pahami** | appraisal empathy, identifikasi [S14][S15][S16] | sedang |
| 4 | "Kamu" memberi **posisi aktor**, tapi tidak menjamin keterlibatan | perspektif kata ganti [S18][S19][S22] | lemah–sedang |
| 5 | Suspense = **peduli + tidak pasti** | tension & disposition [S6][S9] | sedang |
| 6 | Imaji konkret → **transportasi** → cerita terasa dialami | transportation [S26][S27] | kuat (meta-analisis) |
| 7 | **Suara narator menular**; nada lebih kuat dari kata sifat | mood contagion [S23][S24] | sedang |
| 8 | Berbagi didorong arousal, identitas, dan kegunaan, tetapi efeknya bergantung konteks | Berger & Milkman, STEPPS [S28]–[S32] | sedang; sebagian diperdebatkan |
| 9 | **Jangan bersandar pada klaim lemah** (Zeigarnik versi ingatan, oksitosin) | — | diperdebatkan |

---

## 3. Penjelasan psikologis (13 konsep)

Format tiap kartu: **Apa** · **Bukti** · **Kapan & cara pakai** · **Batas** · **Tanya dirimu**.

### 3.1 Curiosity gap / information-gap theory
- **Apa:** rasa ingin tahu muncul saat kita sadar ada celah antara yang kita tahu dan yang ingin kita tahu. Rasanya
  seperti "gatal" yang ingin ditutup [S1].
- **Bukti:** [RISET] Loewenstein (1994) menyusun ulang riset rasa ingin tahu menjadi teori celah informasi [S1]. Kang dkk.
  (2009) menemukan rasa ingin tahu pada soal trivia paling tinggi saat keyakinan peserta **sedang**, bukan nol dan bukan
  penuh (kurva U terbalik). Rasa ingin tahu juga terkait aktivitas sirkuit reward dan ingatan yang lebih baik [S2].
  Kidd & Hayden (2015) mengingatkan bahwa definisi dan tugas lab untuk rasa ingin tahu belum seragam [S3].
  *Kekuatan: sedang–kuat untuk mekanisme dasar; lemah untuk penerapan ke video naratif.*
- **Kapan & cara pakai:** [INTERPRETASI] dtk 0–8. Beri **cukup** informasi agar penonton bisa menebak (keyakinan
  sedang), tapi jangan jawabannya. "Dinosaurus terakhir" + "cuma kamu yang tahu" = penonton tahu 70%; 30% sisanya
  (kenapa kamu tahu? kamu siapa?) membuat bertahan.
- **Batas:** celah yang terlalu kabur ("Sesuatu akan terjadi…") tidak memancing apa-apa, karena penonton tidak punya
  bahan untuk menebak. Celah yang terlalu jelas sudah tertutup sebelum dibuka. Riset judul berita menunjukkan celah
  yang dibuat-buat bisa menurunkan kepercayaan (lihat modul 05).
- **Tanya dirimu:** Bisakah penonton menebak **dua** jawaban yang masuk akal setelah dtk 3? Kalau tidak bisa menebak
  sama sekali, celahnya terlalu lebar.

### 3.2 Open loop & efek Zeigarnik (diperdebatkan)
- **Apa:** klaim populer bahwa tugas yang belum selesai lebih diingat (Zeigarnik), sehingga "loop terbuka" memaksa
  penonton bertahan.
- **Bukti:** [RISET] Meta-analisis Ghibellini & Meier (2025) **tidak menemukan keunggulan ingatan** untuk tugas yang
  terputus. Yang mereka temukan adalah kecenderungan umum untuk **melanjutkan** tugas yang terputus (efek Ovsiankina) [S4].
  *Kekuatan: diperdebatkan untuk Zeigarnik; sedang untuk kecenderungan melanjutkan.*
- **Kapan & cara pakai:** [INTERPRETASI] Pakai loop terbuka karena dua alasan yang lebih kuat: celah informasi (3.1)
  dan dorongan menyelesaikan. Jangan pakai karena "otak tidak bisa melupakan loop terbuka". Setiap loop wajib dibayar
  di video yang sama (aturan kita: pertanyaan utama ditutup paling akhir).
- **Batas:** loop yang tidak dibayar bukan teknik retensi. Itu janji palsu, dan penonton yang merasa ditipu
  belajar untuk menggeser video berikutnya [HIPOTESIS].
- **Tanya dirimu:** Untuk setiap loop, di detik berapa dibuka dan di detik berapa dibayar? (Isi "buku besar loop",
  modul 05.)

### 3.3 Cognitive dissonance
- **Apa:** rasa tidak nyaman saat dua keyakinan, atau keyakinan dan tindakan, saling bertentangan. Orang terdorong
  meredakannya [S5].
- **Bukti:** [RISET] Teori Festinger (1957) diperbarui dalam ulasan Harmon-Jones & Mills (2019) [S5]. *Kekuatan: kuat
  untuk teori umum. Ini teori tentang kognisi **diri sendiri**, bukan teori penceritaan.*
- **Kapan & cara pakai:** [INTERPRETASI] Dalam narasi "kamu", disonansi muncul saat **"kamu" melakukan atau percaya
  sesuatu yang bertentangan dengan citra diri penonton** ("Kamu yang menekan tombolnya."). Penonton terdorong mencari
  alasan, jadi mereka bertahan. Juga di hook kontradiksi ("Semua orang punya pengganti. Kecuali kamu.") yang
  bertabrakan dengan keyakinan "aku bisa digantikan".
- **Batas:** disonansi yang tidak diberi jalan keluar bisa membuat penonton **menolak** identifikasi ("Aku nggak
  begitu") lalu menggeser. Beri alasan yang manusiawi untuk tindakan "kamu" dalam ≤ 10 dtk. Hati-hati: label
  "disonansi" di sini adalah analogi; mekanisme yang lebih tepat untuk cerita adalah inkongruitas + celah informasi.
- **Tanya dirimu:** Kalau "kamu" melakukan hal yang tidak akan dilakukan penonton, kapan alasannya muncul?

### 3.4 Emotional investment (disposisi terhadap tokoh)
- **Apa:** penonton peduli pada hasil cerita sebesar mereka peduli pada tokohnya.
- **Bukti:** [RISET] Comisky & Bryant (1982) meneliti dua faktor suspense: ketidakpastian hasil dan sikap penonton
  terhadap tokoh utama [S6]. Saya hanya bisa memverifikasi abstraknya, bukan angka hasilnya. Lehne & Koelsch (2015)
  merangkum bahwa ketegangan muncul dari ketidakpastian atas kejadian yang **penting secara emosional** [S9].
  *Kekuatan: sedang.*
- **Kapan & cara pakai:** [INTERPRETASI] Dalam narasi "kamu", investasi tidak otomatis ("kamu" belum tentu disukai).
  Bangun dengan cepat (dtk 3–15): satu **keinginan kecil yang bisa dimaklumi** ("Kamu cuma mau pulang sebelum gelap")
  dan satu **kerentanan** ("…dan kamu takut gelap"). Taruhan harus jatuh ke "kamu", bukan ke tokoh lain (pelajaran
  Gelas Tamu [TERVERIFIKASI]).
- **Batas:** investasi butuh waktu. Short 60 dtk tidak bisa membangun tokoh kompleks, jadi andalkan **situasi universal**
  (ditinggal, digantikan, tidak sempat pamit) daripada detail biografi panjang.
- **Tanya dirimu:** Apa satu hal yang "kamu" inginkan, dan apakah penonton akan menginginkannya juga?

### 3.5 Pattern recognition, prediksi & prediction error
- **Apa:** otak terus memprediksi input berikutnya. Selisih antara prediksi dan kenyataan (prediction error) adalah
  sinyal untuk memperbarui model dan menarik perhatian [S7].
- **Bukti:** [RISET] Clark (2013) mengulas kerangka "predictive brain" [S7]. Huron (2006) menjelaskan rasa puas dan
  tegang dari ekspektasi musik lewat model ITPRA (imagination–tension–prediction–reaction–appraisal) [S8]. Lehne &
  Koelsch (2015) memakai predictive coding untuk menjelaskan ketegangan lintas musik, film, dan sastra [S9].
  *Kekuatan: teori kuat dan berpengaruh; bukti langsung pada cerita pendek masih terbatas.*
- **Kapan & cara pakai:** [INTERPRETASI] **Ajari polanya, lalu patahkan sekali.** Contoh: pola tiga (dua kejadian
  membangun aturan, yang ketiga membelok), pengulangan kalimat ("Kamu menunggu." ×2, lalu "Kamu berhenti menunggu."),
  atau aturan dunia yang diumumkan di awal lalu dilanggar di puncak. Titik belok kita ±dtk 40–50 adalah tempat
  prediction error terbesar.
- **Batas:** pola yang dipatahkan terlalu sering membuat penonton berhenti memprediksi (semua terasa acak). Belokan
  tanpa pola sebelumnya bukan kejutan, melainkan kebingungan (pelajaran "Besok Hari Terakhirmu": ±20 momen
  [TERVERIFIKASI]).
- **Tanya dirimu:** Pola apa yang penonton pelajari di 30 dtk pertama, dan di detik berapa pola itu patah?

### 3.6 Surprise vs. expectation
- **Apa:** kejutan = kejadian tak terduga. Rasa ingin tahu = penonton tahu ada informasi yang hilang. Suspense =
  hasil yang ditunda. Tiga struktur ini berbeda (Brewer & Lichtenstein, 1982) [S10].
- **Bukti:** [RISET] Teori "structural-affect" menyatakan cerita menghibur lewat suspense, rasa ingin tahu, dan
  kejutan yang diatur urutan penyajiannya [S10]. Hoeken & van Vliet (2000) menguji ketiganya secara eksperimen [S11]
  (detail hasil belum saya verifikasi). Itti & Baldi (2009) menunjukkan pandangan mata manusia condong ke bagian
  layar yang paling "mengejutkan" secara Bayesian, yaitu yang paling mengubah keyakinan pengamat, bukan sekadar yang
  langka [S12]. *Kekuatan: sedang.*
- **Kapan & cara pakai:** [INTERPRETASI] Kejutan yang bagus **mengubah arti** hal yang sudah dilihat, bukan cuma
  hal baru yang aneh. Itu sebabnya ending Meteor v4 (karnivora → burung) bekerja: fakta baru membuat ulang makna lelucon
  awal [TERVERIFIKASI: disukai user]. Uji fair play: tunjuk minimal 2 tanam sebelum twist.
- **Batas:** kejutan murni tanpa tanam = "cheap twist". Kejutan visual atau suara keras dibatasi policy (tanpa
  jumpscare suara keras). Spoiler: Leavitt & Christenfeld (2011) menemukan spoiler justru menaikkan kenikmatan cerita
  pendek, tetapi replikasi independen menemukan sebaliknya [S13]. *Diperdebatkan.* Jadi jangan bocorkan twist di judul
  atau cover.
- **Tanya dirimu:** Setelah twist, apakah penonton ingin memutar ulang untuk mencari tanamnya?

### 3.7 Anticipation & suspense
- **Apa:** ketegangan menunggu hasil yang penting, saat penonton bisa membayangkan beberapa kemungkinan, termasuk yang
  buruk.
- **Bukti:** [RISET] Lehne & Koelsch (2015): ketegangan lahir dari konflik, ketidakstabilan, atau ketidakpastian yang
  memicu prediksi ke kejadian penting. Arousal tinggi tidak selalu berarti ketegangan (kejutan juga arousal tinggi) [S9].
  Beberapa peneliti mencatat suspense bisa tetap ada walau hasil sudah diketahui [S11]. *Kekuatan: sedang (teori);
  lemah untuk format 60 dtk.*
- **Kapan & cara pakai:** [INTERPRETASI] Suspense di Short paling murah lewat **jam yang terlihat**: hitungan mundur,
  baterai 13%, "dua minggu buat nyala", "satu kali lagi". Beri penonton informasi yang "kamu" tidak punya (narator
  tahu lebih), misalnya "Kamu belum tahu, ini terakhir kalinya kamu melihatnya." Ini dramatic irony versi orang kedua.
- **Batas:** suspense butuh waktu tunda. Kalau ditunda terlalu lama tanpa kemajuan, ia berubah jadi kebosanan. Di
  60–120 dtk, tunda maksimal satu pertanyaan besar dan tutup pertanyaan kecil lebih cepat.
- **Tanya dirimu:** Apa yang sedang ditunggu penonton di detik 30? Kalau jawabannya "tidak ada", tengah video bocor.

### 3.8 Empati & identifikasi
- **Apa:** identifikasi = mengalami cerita "dari dalam", seolah kejadiannya menimpa diri sendiri (Cohen, 2001) [S14].
  Empati = merasakan emosi untuk orang lain.
- **Bukti:** [RISET] Wondra & Ellsworth (2015) mengusulkan bahwa emosi untuk orang lain lahir dari **penilaian kita
  atas situasi mereka**, sama seperti emosi pribadi lahir dari penilaian situasi sendiri [S15]. De Graaf dkk. (2012)
  memanipulasi sudut pandang cerita dan menemukan identifikasi memediasi efeknya pada sikap [S16]. Hoeken, Kolthoff &
  Sanders (2016): pilihan sudut pandang bisa membuat pembaca mengidentifikasi tokoh, bahkan saat ada tokoh lain yang
  lebih mirip dengan mereka [S17]. *Kekuatan: sedang.*
- **Kapan & cara pakai:** [INTERPRETASI] Karena empati mengikuti **penilaian situasi**, tugas naskah adalah membuat
  situasinya jelas, bukan menamai emosinya. "Kursinya masih hangat. Orangnya sudah nggak ada." lebih kuat daripada
  "Kamu sangat sedih." Sudut pandang lebih penting dari kemiripan, jadi "kamu" boleh menjadi meteor, gelas, atau
  wahana antariksa asal situasinya bisa dinilai secara manusiawi.
- **Batas:** identifikasi turun bila protagonis pasif atau cerita pindah ke tokoh lain (Gelas Tamu: cerita pindah ke
  Ibu [TERVERIFIKASI]).
- **Tanya dirimu:** Bisakah penonton menjelaskan situasi "kamu" dalam satu kalimat tanpa narator menyebut emosinya?

### 3.9 Narasi orang kedua ("kamu")
- **Apa:** narator menyapa penonton sebagai protagonis. Ini ciri khas kita (D-003).
- **Bukti:** [RISET] Brunyé dkk. (2009): kalimat dengan "you" atau "I" membuat pembaca mengambil perspektif pelaku,
  sedangkan "he" membuat mereka mengambil perspektif pengamat (diuji pada kalimat pendek) [S18]. Macrae (2016) menemukan
  orang kedua memicu perspektif internal lebih konsisten daripada orang pertama, tetapi tanpa beda identifikasi yang
  signifikan [S19]. Hartung dkk. (2016) menemukan cerita orang pertama menghasilkan imersi lebih tinggi daripada orang
  ketiga. Orang kedua tidak diuji di studi itu [S20]. Orvell, Kross & Gelman (2017): "you" generik dipakai orang untuk
  memaknai pengalaman negatif sebagai hal yang umum, dan memberi jarak psikologis [S21]. Meyers-Levy & Peracchio
  (1996): rujukan-diri **sedang** menaikkan persuasi, tetapi rujukan-diri **ekstrem** malah menurunkannya [S22].
  *Kekuatan: lemah–sedang; riset orang kedua masih tipis dan hasilnya tidak konsisten.*
- **Kapan & cara pakai:** [INTERPRETASI] "Kamu" bekerja di **dua mode**. Mode-aktor ("Kamu membuka pintu") untuk aksi
  dan ketegangan. Mode-generik ("Kamu tahu rasanya ditinggal duluan") untuk momen makna, karena membuat pengalaman terasa
  universal. Pindah dari aktor ke generik tepat sebelum ending bisa membuat cerita fiksi terasa "tentang semua orang".
- **Batas:** terlalu banyak "kamu" (tiap kalimat) bisa terasa memaksa, sejalan dengan temuan rujukan-diri ekstrem
  [HIPOTESIS untuk format kita]. "Kamu" yang diberi sifat buruk tanpa alasan memicu penolakan (3.3). Klaim bahwa
  orang kedua "pasti lebih imersif" **tidak didukung** bukti saat ini.
- **Tanya dirimu:** Berapa kali "kamu" muncul per 10 dtk? Apakah ada kalimat yang tetap jelas bila "kamu" dihapus?

### 3.10 Relatability
- **Apa:** rasa "ini aku banget". Penonton mengenali situasi, bukan identitas, tokohnya.
- **Bukti:** [RISET] Kemiripan tokoh tidak sekuat sudut pandang dalam membangun identifikasi [S17]. Kebutuhan untuk
  diterima dan terhubung adalah motivasi dasar manusia (Baumeister & Leary, 1995) [S37]. *Kekuatan: sedang.*
- **Kapan & cara pakai:** [INTERPRETASI] Cari **situasi universal di dalam premis mustahil**. "Kamu jadi dinosaurus"
  itu mustahil, tetapi "kamu tahu sesuatu yang orang tersayangmu tidak tahu" itu universal. Tiga video kita yang naik
  menyentuh rasa digantikan, ditinggal, dan "terakhir kali" [TERVERIFIKASI: judul & tema; penyebab = INTERPRETASI].
  Untuk audiens 15–35: pesan yang tidak dibalas, kursi kosong, pindahan, teman yang menjauh, takut tertinggal.
- **Batas:** relatable bukan berarti biasa. Situasi sehari-hari tanpa belokan = vlog, bukan cerita. Hindari detail
  yang mengikat ke satu kelas sosial atau daerah kecuali disengaja.
- **Tanya dirimu:** Situasi universal apa yang disembunyikan premis mustahil ini?

### 3.11 Emotional contagion
- **Apa:** kecenderungan meniru ekspresi, suara, dan postur orang lain lalu ikut merasakan emosinya (Hatfield,
  Cacioppo & Rapson, 1993) [S23].
- **Bukti:** [RISET] Neumann & Strack (2000): pendengar teks netral yang dibacakan dengan suara **sedikit** sedih atau
  senang ikut menunjukkan suasana hati yang sesuai, tanpa sadar [S24]. Eksperimen Facebook (Kramer dkk., 2014)
  melaporkan penularan emosi lewat feed, tetapi efeknya kecil dan studinya mendapat *expression of concern* soal etika
  [S25]. *Kekuatan: sedang untuk suara; lemah–diperdebatkan untuk penularan lewat feed.*
- **Kapan & cara pakai:** [INTERPRETASI] **Narator (George) adalah alat musik utama.** Nada "sedikit" sedih lebih
  menular daripada suara menangis. Arahkan VO: datar-hangat di babak awal, melambat dan merendah di puncak, tanpa isak.
  Ekspresi wajah "kamu" (mata besar) dan Pak Darto (deadpan) juga menular, jadi deadpan Darto meredam emosi, bukan
  menambahnya.
- **Batas:** penularan berlebihan terasa manipulatif (lihat modul 08). Kontras deadpan dan situasi absurd adalah
  sumber humor kita, jadi jangan menyamakan nada narator dengan isi di babak komedi.
- **Tanya dirimu:** Apakah tingkat emosi suara narator **di bawah** tingkat emosi situasinya?

### 3.12 Narrative transportation
- **Apa:** keadaan "tenggelam" di dunia cerita: perhatian terpusat, imaji jelas, dan perasaan ikut terlibat (Green &
  Brock, 2000) [S26].
- **Bukti:** [RISET] Green & Brock (2000) memperkenalkan konsep dan skala transportasi. Penonton yang lebih
  "terbawa" lebih mungkin menerima keyakinan yang sesuai cerita [S26]. Meta-analisis van Laer dkk. (2014; 132 efek dari
  76 artikel) merangkum anteseden dan konsekuensi transportasi [S27]. *Kekuatan: kuat untuk keberadaan efek;
  besarnya efek bervariasi.*
- **Kapan & cara pakai:** [INTERPRETASI] Transportasi dibangun lewat **imaji konkret** (angka, benda, bunyi, cuaca) dan
  **gangguan minimal**. Di Short, gangguan terbesar adalah lore yang tidak dijelaskan (Meteor v2 [TERVERIFIKASI]),
  lelucon tanpa fungsi cerita, dan CTA di tengah. Satu dunia, satu aturan, satu kalimat.
- **Batas:** sebagian besar studi memakai teks panjang atau film. Transportasi di video 60 dtk yang bisa digeser kapan
  saja belum banyak diteliti. Transportasi juga membuat penonton lebih mudah percaya klaim di dalam cerita, jadi
  **fakta nyata di ending (Dino, Voyager) wajib akurat** (policy: sumber resmi).
- **Tanya dirimu:** Apa tiga detail sensorik yang membuat dunia ini bisa dibayangkan tanpa melihat layar?

### 3.13 Pendorong berbagi (sharing): arousal, STEPPS, dan batasnya
- **Apa:** kenapa orang meneruskan konten.
- **Bukti:**
  - [RISET] Berger & Milkman (2012), dari artikel NYT yang paling banyak di-email ditambah eksperimen: konten yang
    membangkitkan emosi **arousal tinggi** (kagum/awe, marah, cemas) lebih viral. Emosi arousal rendah seperti **sedih**
    kurang viral. Konten positif secara umum lebih viral daripada negatif [S28]. *Sedang.*
  - [RISET] Berger (2011) melaporkan arousal fisik (lari di tempat) menaikkan berbagi [S29]. Dua replikasi
    langsung yang lebih besar **gagal** menemukan efek itu untuk berbagi di media sosial [S29]. *Diperdebatkan.*
  - [RISET] STEPPS (Berger, *Contagious*, 2013): Social currency, Triggers, Emotion, Public, Practical value, Stories
    [S30]. Ini kerangka buku populer yang disusun dari riset, bukan satu temuan eksperimen.
  - [RISET] Tellis dkk. (2019), pada iklan video YouTube: emosi positif (geli, semangat, inspirasi, hangat) menaikkan
    berbagi. Penempatan merek yang menonjol (awal, lama, terus-menerus) menurunkannya. Durasi moderat (±1,2–1,7 menit)
    paling banyak dibagikan [S31]. *Sedang; konteksnya iklan.*
  - [RISET] Robertson dkk. (2023), ribuan uji A/B judul Upworthy: kata negatif menaikkan klik. Kata **sedih**
    menaikkan klik, sedangkan kata takut dan senang menurunkannya [S32]. Penulisnya menduga marah/takut mungkin lebih
    berperan di berbagi (publik) daripada klik (pribadi).
- **Kapan & cara pakai:** [INTERPRETASI] Ada ketegangan menarik: tema kita yang berhasil (kehilangan, digantikan)
  condong **sedih**, emosi yang menurut Berger & Milkman kurang dibagikan, tetapi menurut Robertson menaikkan klik.
  Strategi yang masuk akal: **sedih untuk menarik dan menahan, lalu tutup dengan arousal positif** (kagum, hangat,
  merinding-indah) yang lebih layak dibagikan. Voyager (kagum) dan Meteor v4 (hangat) sesuai pola ini [HIPOTESIS].
  Social currency: satu kalimat ending yang layak dikutip ("kalimat yang dikirim ke teman"). Trigger: kaitkan dengan
  momen nyata yang berulang (hujan, malam minggu, bunyi notifikasi).
- **Batas:** kita **belum punya data share** per video (`performa.md` tidak mencatatnya [TERVERIFIKASI]). Semua studi
  di atas memakai berita, artikel, atau iklan; formula "viral" dari sana bukan aturan platform. Merek: surat tugas
  adalah alat cerita (premis), bukan logo. Studi Tellis tentang merek di awal berlaku untuk iklan, jadi penerapannya ke
  hook surat tugas (D-002/D-019) = [INTERPRETASI], bukan alasan mengubah keputusan.
- **Tanya dirimu:** Kenapa seseorang mengirim video ini ke satu orang tertentu? Siapa orang itu?

### 3.14 Catatan wajib: klaim oksitosin & "storytelling hormone" (lemah)
- [RISET] Zak (2015) melaporkan cerita dengan arc dramatis terkait kenaikan kortisol dan oksitosin, dan oksitosin
  intranasal menaikkan donasi setelah iklan layanan masyarakat [S33]. Zak sendiri mencatat studi infus oksitosin
  terbuka untuk diragukan.
- [RISET] Ulasan kritis Nave, Camerer & McCullough (2015): bukti bahwa oksitosin menaikkan kepercayaan **tidak
  bereplikasi dengan baik** [S34]. Walum, Waldman & Young (2016): studi oksitosin intranasal rata-rata hanya punya
  *power* statistik ±16%, sehingga banyak temuan yang terbit kemungkinan bukan efek nyata [S35]. Replikasi terdaftar
  besar Declerck dkk. (2020) tidak menemukan efek oksitosin pada kepercayaan [S36].
- **Kesimpulan:** jangan memakai "oksitosin" sebagai alasan keputusan kreatif. Ukur perilaku (bertahan, menonton
  ulang, komentar), bukan kimia otak yang tidak bisa kita ukur.

---

## 4. Penerapan praktis — peta psikologi per detik (Short 60–120 dtk)

| Jendela | Tugas audiens | Konsep utama | Cek cepat |
|---|---|---|---|
| dtk 0–3 | berhenti menggeser | kejutan visual (3.6), celah informasi (3.1) | gambar ganjil + kalimat ≤ 8 kata (modul 05) |
| dtk 3–8 | paham "kamu" siapa & mau apa | identifikasi (3.8), "kamu" mode-aktor (3.9) | pertanyaan utama sudah tertanam ≤ dtk 8 |
| dtk 8–25 | peduli | investasi (3.4), relatability (3.10), transportasi (3.12) | satu keinginan + satu kerentanan + 3 detail konkret |
| dtk 25–45 | menebak | pola & prediksi (3.5), suspense (3.7) | ada pola yang dipelajari; ada "jam" yang berjalan |
| dtk 40–55 (titik belok) | terkejut tapi paham | prediction error (3.5), kejutan adil (3.6) | ≥ 2 tanam bisa ditunjuk |
| puncak | merasakan | penularan lewat suara (3.11), empati (3.8) | narator di bawah situasi; hening 2–4 dtk |
| akhir | ingat & bagikan | penutupan celah (3.1), arousal positif (3.13) | satu kalimat layak dikutip; tanpa nasihat |

Untuk 90–120 dtk: ulangi siklus "tanya → tebak → belok" maksimal 2 kali sebelum puncak, dengan ±14 momen
(aturan kita, `craft.md`).

### Checklist psikologi audiens (sebelum G4)
- [ ] Celah informasi di dtk 0–3 **bisa ditebak** (keyakinan sedang), tidak kabur dan tidak terjawab.
- [ ] Pertanyaan utama bisa diucapkan dalam satu kalimat, tertanam ≤ dtk 8, dijawab paling akhir.
- [ ] Semua loop tercatat (buka/bayar). Tidak ada yang yatim.
- [ ] "Kamu" punya satu keinginan yang bisa dimaklumi dan menanggung taruhannya sendiri.
- [ ] Ada pola yang dipelajari penonton sebelum dipatahkan.
- [ ] Twist mengubah arti sesuatu yang sudah dilihat; ≥ 2 tanam.
- [ ] Emosi lahir dari situasi yang jelas, bukan dari narator yang menamai emosi.
- [ ] Frekuensi "kamu" wajar; tidak ada sifat buruk "kamu" tanpa alasan.
- [ ] Ada "jam" atau tunda yang terlihat di babak tengah.
- [ ] Arah VO: nada narator di bawah tingkat emosi situasi.
- [ ] Fakta nyata yang dipakai sudah dicek ke sumber resmi (transportasi membuat penonton percaya).
- [ ] Ending punya satu kalimat yang orang mau kirim ke seseorang.

---

## 5. Contoh (kalimat orisinal)

| Konsep | Kalimat | Kenapa bekerja |
|---|---|---|
| Celah informasi | "Semua jam di kota ini berhenti jam 4.12. Kecuali jam tanganmu." | penonton tahu cukup untuk menebak (kamu istimewa? kamu penyebab?) |
| Loop terbuka (adil) | "Ingat angka ini: tujuh. Nanti kamu butuh." | janji eksplisit yang wajib dibayar |
| Disonansi | "Kamu satu-satunya yang tahu jembatannya retak. Kamu diam." | bertabrakan dengan citra diri penonton → butuh alasan |
| Investasi | "Kamu cuma mau satu hal: pulang sebelum lampu jalan nyala." | keinginan kecil, bisa dimaklumi |
| Pola → patah | "Hari pertama, dia melambai. Hari kedua, dia melambai. Hari ketiga, kursinya kosong." | pola tiga, ketukan ketiga membelok |
| Kejutan adil | "Bunga yang kamu siram tiap pagi itu plastik. Yang tumbuh selama ini kamu." | membuat ulang arti adegan awal |
| Suspense (jam) | "Baterai senter: dua persen. Pintu keluar: tiga lorong lagi." | jam yang terlihat + jarak |
| Dramatic irony | "Kamu belum tahu, ini terakhir kalinya dia salah sebut namamu." | penonton tahu lebih dari "kamu" |
| Empati via situasi | "Piringnya masih dua. Kamu cuci dua-duanya." | emosi tidak disebut, situasi dinilai sendiri |
| "Kamu" generik | "Kamu tahu rasanya jadi orang yang selalu diingat paling akhir." | memaknai pengalaman negatif sebagai milik bersama |
| Relatability dalam mustahil | "Kamu satelit tua. Tugasmu cuma satu: jangan sampai dilupakan." | premis mustahil, rasa universal |
| Kalimat layak dikirim | "Ada orang yang nggak pernah ninggalin kamu. Dia cuma nggak pernah disebut." | social currency + hangat |

---

## 6. Kesalahan umum

| Kesalahan | Kenapa gagal | Perbaikan |
|---|---|---|
| Celah kabur ("Sesuatu yang aneh terjadi…") | tidak ada bahan menebak → tidak ada rasa ingin tahu | sebut benda, angka, atau waktu yang spesifik |
| Loop dibuka, lupa dibayar | janji palsu; merusak kepercayaan | buku besar loop; potong loop yang tidak dibayar |
| Mengandalkan "Zeigarnik" | ingatan untuk tugas tak selesai tidak terbukti | andalkan celah informasi + taruhan |
| "Kamu" pasif, cerita pindah ke tokoh lain | identifikasi runtuh (Gelas Tamu) | "kamu" memilih dan membayar harga |
| Narator menamai emosi | empati lahir dari situasi, bukan label | tunjukkan benda/aksi; hapus kata sifat emosi |
| Twist tanpa pola/tanam | prediction error tanpa model = bingung | ajari pola dulu, ≥ 2 tanam |
| Terlalu banyak momen | penonton berhenti memprediksi | 8–10 momen per 60–90 dtk |
| VO menangis/teatrikal | penularan lebih kuat bila halus; berlebihan terasa manipulatif | arahkan "sedikit sedih", tempo melambat |
| Lore tanpa penjelasan | memutus transportasi (Meteor v2) | aturan dunia satu kalimat |
| Mengutip "oksitosin" / "formula viral" | bukti lemah, bukan aturan platform | ukur perilaku di `performa.md` |
| Berharap sedih = dibagikan | sedih (arousal rendah) cenderung kurang dibagikan | tutup dengan kagum/hangat |

---

## 7. Teknik lanjutan

1. **Celah bertingkat:** satu celah besar (pertanyaan utama) + 2–3 celah kecil yang dibuka dan ditutup cepat (setiap
   ±10–15 dtk). Celah kecil memberi rasa kemajuan; celah besar menahan sampai akhir. [INTERPRETASI]
2. **Ajari aturan, lalu langgar dengan harga:** umumkan satu aturan dunia di dtk ≤ 10 ("Setiap bohong, kamu tambah
   tinggi satu senti."). Puncak = momen aturan itu berbalik pada "kamu". [INTERPRETASI dari 3.5]
3. **Pergeseran mode "kamu":** aktor (aksi) → generik (makna) di 1–2 kalimat terakhir. Fiksi berubah menjadi cermin.
   [INTERPRETASI dari S21]
4. **Dramatic irony orang kedua:** narator tahu masa depan, "kamu" tidak. Murah dan kuat untuk suspense dan poignancy
   ("terakhir kali"). [INTERPRETASI]
5. **Kejutan yang dibaca ulang:** desain tanam yang **terlihat di layar** (benda, warna, angka) agar penonton yang
   menonton ulang menemukannya. Menonton ulang adalah perilaku yang bisa diamati di Analytics (rewatch) [HIPOTESIS:
   twist dengan tanam visual menaikkan rewatch].
6. **Arsitektur emosi untuk berbagi:** sedih/rindu di tengah, kagum/hangat di akhir. Kalimat ending dirancang sebagai
   "kalimat kiriman" (≤ 12 kata, bisa dipahami tanpa video). [HIPOTESIS dari S28, S31]
7. **Disonansi yang ditebus:** beri "kamu" tindakan yang terasa salah di awal, lalu ungkap alasannya di twist. Penonton
   yang menolak di dtk 10 merasa "kena" di dtk 50. Risiko: penonton menggeser sebelum tebusan; pakai hanya bila
   alasannya bisa diisyaratkan ≤ 10 dtk. [INTERPRETASI]

---

## 8. Kapan dipakai
- Saat menilai premis (story-ideation): apakah ada celah yang bisa ditebak, situasi universal, dan taruhan untuk
  "kamu"?
- Saat menulis dan mengedit naskah (short-story-writer): peta detik di bagian 4 + checklist.
- Saat mengarahkan VO dan storyboard: penularan lewat suara, hening di puncak, tanam visual.
- Saat membaca data performa: menyusun hipotesis kenapa video bertahan atau digeser.

## 9. Kapan JANGAN dipakai
- **Bukan pengganti selera user.** Data kita menunjukkan video dengan campur tangan user tinggi yang naik
  [TERVERIFIKASI, `performa.md`]; konsep di sini adalah alat cek, bukan formula (D-081).
- Jangan menumpuk semua konsep dalam satu Short. Pilih 3–4 yang paling melayani pertanyaan utama.
- Jangan memakai temuan lemah atau diperdebatkan (Zeigarnik-ingatan, oksitosin, arousal-fisik → berbagi) sebagai
  alasan keputusan.
- Jangan memakai celah informasi untuk menipu (judul/cover yang tidak dibayar). Melanggar D-062 dan merusak
  kepercayaan.
- Jangan memakai teknik penularan emosi untuk topik yang dilarang policy (bunuh diri, penderitaan detail, gore) atau
  untuk tema agama.
- Jangan menyimpulkan sebab dari n = 3 video naik. Catat sebagai hipotesis, uji dengan data berikutnya.

---

## 10. Sumber

Dicek 2026-11-26. Keterangan "dibaca" = apa yang benar-benar saya akses (abstrak, ringkasan, atau teks penuh).

| # | Sumber | URL | Dibaca |
|---|---|---|---|
| S1 | Loewenstein, G. (1994). The psychology of curiosity: A review and reinterpretation. *Psychological Bulletin*, 116(1), 75–98. | https://stafforini.com/works/loewenstein-1994-psychology-curiosity-review/ | catatan bibliografi; isi dari ringkasan sekunder |
| S2 | Kang, M. J., dkk. (2009). The wick in the candle of learning. *Psychological Science*, 20(8), 963–974. doi:10.1111/j.1467-9280.2009.02402.x | https://www.cmu.edu/dietrich/sds/docs/loewenstein/WickCandleLearning.pdf | abstrak + ringkasan sekunder |
| S3 | Kidd, C., & Hayden, B. Y. (2015). The psychology and neuroscience of curiosity. *Neuron*, 88(3), 449–460. | https://pmc.ncbi.nlm.nih.gov/articles/PMC4635443 | abstrak + ringkasan |
| S4 | Ghibellini, R., & Meier, B. (2025). Interruption, recall and resumption: a meta-analysis of the Zeigarnik and Ovsiankina effects. *Humanities and Social Sciences Communications*, 12. doi:10.1057/s41599-025-05000-w | https://ideas.repec.org/a/pal/palcom/v12y2025i1d10.1057_s41599-025-05000-w.html | abstrak |
| S5 | Harmon-Jones, E., & Mills, J. (2019). An introduction to cognitive dissonance theory… Dalam *Cognitive Dissonance* (ed. 2). APA. | https://www.apa.org/pubs/books/4318158 | halaman buku; isi teori dari pengetahuan umum |
| S6 | Comisky, P., & Bryant, J. (1982). Factors involved in generating suspense. *Human Communication Research*, 9(1), 49–58. | https://scite.ai/authors/paul-comisky-KW2XKd | kutipan abstrak saja; hasil rinci **belum diverifikasi** |
| S7 | Clark, A. (2013). Whatever next? Predictive brains, situated agents, and the future of cognitive science. *BBS*, 36(3), 181–204. doi:10.1017/S0140525X12000477 | https://pubmed.ncbi.nlm.nih.gov/23663408/ | catatan PubMed |
| S8 | Huron, D. (2006). *Sweet Anticipation: Music and the Psychology of Expectation*. MIT Press. | https://mitpressbookstore.mit.edu/book/9780262582780 | halaman buku + ulasan sekunder |
| S9 | Lehne, M., & Koelsch, S. (2015). Toward a general psychological model of tension and suspense. *Frontiers in Psychology*, 6:79. | https://www.frontiersin.org/articles/10.3389/fpsyg.2015.00079 | abstrak + ringkasan |
| S10 | Brewer, W. F., & Lichtenstein, E. H. (1982). Stories are to entertain: A structural-affect theory of stories. *Journal of Pragmatics*, 6, 473–486 (versi laporan teknis). | https://www.ideals.illinois.edu/items/17648 | ringkasan sekunder |
| S11 | Hoeken, H., & van Vliet, M. (2000). Suspense, curiosity, and surprise… *Poetics*, 27(4), 277–286. | https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_miscellaneous_85525221 | catatan katalog; hasil **belum diverifikasi** |
| S12 | Itti, L., & Baldi, P. (2009). Bayesian surprise attracts human attention. *Vision Research*, 49(10), 1295–1306. | https://pmc.ncbi.nlm.nih.gov/articles/PMC2860069 | abstrak |
| S13 | Leavitt, J. D., & Christenfeld, N. J. S. (2011). Story spoilers don't spoil stories. *Psychological Science*. + ringkasan replikasi lab Levine (menyebut Johnson & Rosenbaum, 2015) | https://www.psychologicalscience.org/journals/psychological-science/0956797611417007/ · https://wordpressua.uark.edu/whlevine/?p=122 | abstrak + ringkasan replikasi |
| S14 | Cohen, J. (2001). Defining identification. *Mass Communication & Society*, 4(3), 245–264. doi:10.1207/S15327825MCS0403_01 | https://informahealthcare.com/doi/full/10.1207/S15327825MCS0403_01 | ringkasan sekunder |
| S15 | Wondra, J. D., & Ellsworth, P. C. (2015). An appraisal theory of empathy and other vicarious emotional experiences. *Psychological Review*, 122(3), 411–428. | https://pubmed.ncbi.nlm.nih.gov/25961468/ | abstrak |
| S16 | de Graaf, Hoeken, Sanders, & Beentjes (2012). Identification as a mechanism of narrative persuasion. *Communication Research*, 39(6). doi:10.1177/0093650211408594 | https://dare.uva.nl/id/0120bd02-1b30-4c0b-9a47-1d8a832dccd9 | abstrak |
| S17 | Hoeken, Kolthoff, & Sanders (2016). Story perspective and character similarity as drivers of identification and narrative persuasion. *Human Communication Research*, 42(2), 292–311. | https://research-portal.uu.nl/en/publications/story-perspective-and-character-similarity-as-drivers-of-identifi/ | abstrak + ringkasan |
| S18 | Brunyé, T. T., dkk. (2009). When you and I share perspectives: Pronouns modulate perspective taking during narrative comprehension. *Psychological Science*, 20(1), 27–32. | https://www.psychologicalscience.org/journals/psychological-science/j.1467-9280.2008.02249.x/ | abstrak + rilis pers |
| S19 | Macrae, A. (2016). Eksperimen orang & kala narasi, jurnal *DIEGESIS* 5(1). (Judul persis belum saya cek.) | https://www.diegesis.uni-wuppertal.de/index.php/diegesis/article/download/214/305 | ringkasan hasil pencarian |
| S20 | Hartung, F., Burke, M., Hagoort, P., & Willems, R. M. (2016). Taking perspective: Personal pronouns affect experiential aspects of literary reading. *PLOS ONE*, 11(5), e0154732. | https://pmc.ncbi.nlm.nih.gov/articles/PMC4883771 | abstrak |
| S21 | Orvell, A., Kross, E., & Gelman, S. A. (2017). How "you" makes meaning. *Science*, 355(6331). doi:10.1126/science.aaj2014 | https://www.pubmed.gov/28336666/ | abstrak + rilis pers |
| S22 | Meyers-Levy, J., & Peracchio, L. A. (1996). Moderators of the impact of self-reference on persuasion. *Journal of Consumer Research*, 22(4), 408–423. | https://ideas.repec.org/a/oup/jconrs/v22y1996i4p408-23.html | abstrak |
| S23 | Hatfield, E., Cacioppo, J. T., & Rapson, R. L. (1993). Emotional contagion. *Current Directions in Psychological Science*, 2(3). doi:10.1111/1467-8721.ep10770953 | https://www.psychologicalscience.org/journals/current-directions/1467-8721.ep10770953/ | catatan bibliografi |
| S24 | Neumann, R., & Strack, F. (2000). "Mood contagion": The automatic transfer of mood between persons. *JPSP*, 79(2), 211–223. | https://swov.nl/en/publicatie/mood-contagion-automatic-transfer-mood-between-persons | abstrak sekunder |
| S25 | Kramer, A. D. I., Guillory, J. E., & Hancock, J. T. (2014). Experimental evidence of massive-scale emotional contagion through social networks. *PNAS*, 111(24). | https://pmc.ncbi.nlm.nih.gov/articles/PMC4066473 | abstrak + catatan koreksi/concern |
| S26 | Green, M. C., & Brock, T. C. (2000). The role of transportation in the persuasiveness of public narratives. *JPSP*, 79(5), 701–721. doi:10.1037/0022-3514.79.5.701 | https://gwern.net/docs/www/pdfs.semanticscholar.org/39691cee32e52fbfc33f1a0316aa0d008cb699a4.pdf | abstrak |
| S27 | van Laer, T., de Ruyter, K., Visconti, L. M., & Wetzels, M. (2014). The extended transportation-imagery model. *Journal of Consumer Research*, 40(5), 797–817. doi:10.1086/673383 | https://openaccess.city.ac.uk/id/eprint/6755/ | abstrak |
| S28 | Berger, J., & Milkman, K. L. (2012). What makes online content viral? *Journal of Marketing Research*, 49(2), 192–205. doi:10.1509/jmr.10.0353 | https://faculty.wharton.upenn.edu/wp-content/uploads/2011/11/Virality.pdf | abstrak + ringkasan |
| S29 | Berger, J. (2011). Arousal increases social transmission of information. *Psychological Science*, 22(7). + "Does physiological arousal increase social transmission of information? Two replications of Berger (2011)", *Psychological Science* (2024) | https://www.psychologicalscience.org/journals/psychological-science/0956797611413294/ · https://www.psychologicalscience.org/journals/psychological-science/09567976241257255/ | abstrak keduanya |
| S30 | Berger, J. (2013). *Contagious: Why Things Catch On* (kerangka STEPPS), wawancara Knowledge at Wharton | https://knowledge.wharton.upenn.edu/article/contagious-jonah-berger-on-why-things-catch-on/ | ringkasan sekunder |
| S31 | Tellis, G. J., MacInnis, D. J., Tirunillai, S., & Zhang, Y. (2019). What drives virality (sharing) of online digital content? *Journal of Marketing*, 83(4), 1–20. doi:10.1177/0022242919841034 | https://www.ama.org/2020/06/11/what-drives-virality-sharing-of-online-digital-content-the-critical-role-of-information-emotion-and-brand-prominence | ringkasan AMA |
| S32 | Robertson, C. E., dkk. (2023). Negativity drives online news consumption. *Nature Human Behaviour*, 7, 812–822. + ringkasan NiemanLab (koefisien per emosi) | https://www.nature.com/articles/s41562-023-01538-4 · https://www.niemanlab.org/2023/03/negative-words-in-news-headlines-generate-more-clicks-but-sad-words-are-more-effective-than-angry-or-scary-ones/ | abstrak + ringkasan |
| S33 | Zak, P. J. (2015). Why inspiring stories make us react: The neuroscience of narrative. *Cerebrum*. | https://pmc.ncbi.nlm.nih.gov/articles/PMC4445577 | ringkasan |
| S34 | Nave, G., Camerer, C., & McCullough, M. (2015). Does oxytocin increase trust in humans? A critical review of research. *Perspectives on Psychological Science*. | https://pubmed.ncbi.nlm.nih.gov/26581735/ | abstrak |
| S35 | Walum, H., Waldman, I. D., & Young, L. J. (2016). Statistical and methodological considerations for the interpretation of intranasal oxytocin studies. *Biological Psychiatry*, 79, 251–257. | https://pmc.ncbi.nlm.nih.gov/articles/PMC4690817 | abstrak |
| S36 | Declerck, C. H., dkk. (2020). A registered replication study on oxytocin and trust. *Nature Human Behaviour*, 4(6), 646–655. | https://ideas.repec.org/a/nat/nathum/v4y2020i6d10.1038_s41562-020-0878-x.html | abstrak |
| S37 | Baumeister, R. F., & Leary, M. R. (1995). The need to belong. *Psychological Bulletin*, 117(3), 497–529. doi:10.1037/0033-2909.117.3.497 | https://pubmed.ncbi.nlm.nih.gov/7777651/ | abstrak |

**Data internal:** `docs/publish/performa.md` (cek 2026-11-26), `.claude/skills/story-research/references/lessons-from-our-episodes.md`,
`docs/research/storytelling-gold-standard.md`.

**Celah yang diketahui:** tidak ada studi tentang Shorts animasi berbahasa Indonesia; riset orang kedua masih tipis;
hasil rinci S6 dan S11 belum diverifikasi; kita belum punya data share, rewatch, dan "stayed to watch" per video.
