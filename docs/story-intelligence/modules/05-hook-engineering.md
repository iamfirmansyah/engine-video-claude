# Modul 05 — Hook Engineering

> Bagian dari Story Intelligence System (D-082). Ini **masukan riset, bukan keputusan**. Keputusan yang berlaku tetap
> di `docs/decisions.md` (terutama D-002, D-011, D-019, D-062, D-065 → D-082). Riset web dicek 2026-11-26.

**Label klaim**
- [RESMI]: dokumen resmi platform, dengan tanggal cek.
- [TERVERIFIKASI]: data channel kita, penilaian user, atau detail bibliografi yang dicek.
- [RISET]: temuan studi yang dikutip, dengan nomor sumber [Sx].
- [INTERPRETASI]: penerapan kita ke Shorts 60–120 dtk.
- [HIPOTESIS]: dugaan yang harus diuji (lihat `learning/hypotheses.md`, terutama H-01, H-02).

**Peringatan jujur:** riset judul dan perhatian kebanyakan memakai judul berita, iklan TV/online, atau gambar diam. Tidak
ada studi yang menguji hook Shorts animasi berbahasa Indonesia. Semua "aturan hook" dari blog kreator = rule of thumb,
bukan aturan platform.

---

## 1. Definisi

**Hook** adalah sistem yang membuat orang berhenti menggeser dan memberi video kesempatan 10 detik berikutnya. Untuk
Shorts kita, sistem ini punya empat lapis:

| Lapis | Kapan dilihat | Tugas |
|---|---|---|
| **Frame pertama** (dtk 0) | di feed Shorts, sebelum sempat berpikir | menangkap mata: satu kejanggalan yang terbaca sekilas |
| **Kalimat pertama** (VO + teks layar, dtk 0–3) | detik yang sama | menambah informasi yang tidak bisa diberikan gambar: siapa, kapan, harga |
| **Judul** | halaman channel, pencarian, rak, tautan yang dibagikan | menyatakan situasi dan taruhan |
| **Cover** | halaman channel, pencarian, tautan yang dibagikan | gambar + judul besar yang jujur (D-062) |

Fakta platform yang relevan:
- [RESMI] Analytics Shorts YouTube punya metrik persentase penonton yang bertahan, yaitu yang "stayed to watch past the
  initial seconds of a Short" (YouTube Help, dicek 2026-11-26) [S1]. Nama lamanya "Viewed (vs. swiped away)", yang
  kita catat di `performa.md` sebagai "ditonton vs. digeser". YouTube tidak menyebut berapa detik persisnya dan tidak
  menerbitkan angka patokan.
- [RESMI] Sejak 31 Maret 2025, view Shorts dihitung setiap kali video mulai diputar atau diulang, tanpa durasi minimum.
  Metrik lama menjadi **engaged views**, dan monetisasi memakai engaged views. Shorts bisa sampai 3 menit [S2].
  **Konsekuensi:** angka view saja makin kurang menggambarkan kekuatan hook. Yang perlu dicatat adalah "stayed to
  watch" dan engaged views.
- [RISET-sekunder] Pimpinan produk Shorts (Todd Sherman, 2023, dilaporkan TechCrunch) mengatakan feed Shorts
  mengutamakan keberagaman, tidak ada durasi ideal, dan cover kustom jarang dilihat di feed [S3]. Ini laporan
  media tahun 2023, sebelum batas 3 menit; anggap sebagian mungkin sudah berubah.

[INTERPRETASI] Karena di feed orang melihat video yang **sudah berjalan**, **frame pertama adalah cover yang
sebenarnya di feed**. Cover dan judul bekerja di jalur lain (channel, pencarian, berbagi). Keempatnya harus memberi
janji yang sama.

---

## 2. Prinsip inti

1. **Tunjukkan, jangan umumkan.** Kejadian atau gambar ganjil di dtk 0–2, bukan narator yang menjelaskan premis
   (pelajaran #7, Janji Jam Enam [TERVERIFIKASI]).
2. **Satu gambar + satu kalimat ≤ 8 kata, saling menambah.** Gambar memberi "apa", kalimat memberi "siapa/kapan/harga".
   Kalimat yang hanya mendeskripsikan gambar membuang satu lapis.
3. **Celah yang bisa ditebak.** Penonton harus punya bahan untuk menebak (keyakinan sedang), bukan nol (modul 02 §3.1).
4. **Spesifik mengalahkan umum.** Angka, benda, jam, dan tempat. "Baterai 13%" lebih kuat daripada "waktu hampir habis".
5. **"Kamu" ada di posisi taruhan** sejak kalimat pertama atau kedua. Penonton harus tahu apa yang bisa hilang dari
   "kamu".
6. **Hook adalah utang.** Setiap pertanyaan yang dibuka wajib dibayar di video yang sama. Janji palsu merusak
   kepercayaan (riset clickbait, §3.4).
7. **Empat lapis, satu janji.** Judul, cover, frame pertama, dan kalimat pertama masing-masing menambah informasi
   berbeda, tapi mengarah ke pertanyaan yang sama.
8. **Pattern interrupt itu hemat.** Satu kejutan struktural besar di pembuka dan satu di titik belok. Sisanya melayani
   cerita, bukan perhatian.
9. **Tanpa hook generik** (D-011: "Bayangkan jika…", "Bagaimana jika…", "Coba bayangin…", "Apakah kamu pernah
   berpikir…") dan **tanpa clickbait yang tidak jujur** (D-062).
10. **Pernyataan situasi vs. pertanyaan = hipotesis, bukan aturan** (H-02, §4). Pola "Kalo/Kenapa" boleh tapi tidak
    wajib (D-082).

---

## 3. Penjelasan psikologis

### 3.1 Gambar dibaca dalam sekejap
- [RISET] Potter dkk. (2014): orang bisa mendeteksi makna gambar yang belum pernah dilihat, walau tiap gambar hanya
  tampil 13 milidetik dalam rangkaian cepat. Performa naik bila durasinya lebih lama [S4]. *Kekuatan: sedang.*
- [INTERPRETASI] Frame pertama dinilai sebelum narator selesai mengucapkan satu kata. Frame itu harus terbaca
  sebagai **satu subjek + satu kejanggalan**, dengan kontras tinggi, pada ukuran layar ponsel. Komposisi yang ramai
  (banyak tokoh, banyak teks) gagal di detik ini.

### 3.2 Kejutan menarik mata; reaksi orientasi
- [RISET] Itti & Baldi (2009): saat menonton video, pandangan mata condong ke area yang paling "mengejutkan" (paling
  mengubah dugaan pengamat), bukan sekadar yang langka [S5].
- [RISET] Model LC4MP (Lang, 2000): perhatian pada media diatur oleh tujuan penonton **dan** oleh reaksi orientasi
  otomatis terhadap fitur struktural (potongan gambar, bunyi baru, gerak). Ringkasan sekunder menyebut potongan yang
  tidak berhubungan, terutama bila datang cepat, mengurangi apa yang masuk ke ingatan [S6]. *Kekuatan: sedang; saya
  membaca lewat ringkasan sekunder.*
- [INTERPRETASI] Stempel + SFX di dtk 0–1 (D-002) adalah pemicu orientasi yang sah. Potongan acak tiap detik
  "demi retensi" bisa menahan mata tapi membuat cerita tidak menempel. Pattern interrupt harus **terkait cerita**.

### 3.3 Emosi di detik awal & posisi "merek"
- [RISET] Teixeira, Wedel & Pieters (2012), iklan video online: kejutan lebih memusatkan perhatian, sedangkan rasa
  senang lebih menahan penonton agar tidak melewati iklan. Beberapa letupan senang berturut-turut lebih efektif daripada
  satu periode panjang [S16].
- [RISET] Teixeira, Wedel & Pieters (2010), iklan TV: merek yang terus berada di tengah layar menaikkan penghindaran
  (zapping). Memunculkan merek sebentar-sebentar (pulsing) dengan total paparan sama menurunkannya [S17]. Tellis dkk.
  (2019): penempatan merek yang menonjol (awal, lama, terus-menerus) menurunkan berbagi iklan video YouTube [S18].
- [INTERPRETASI] Untuk kita, "merek" = logo, Pak Darto, dan lore Panitia. Surat tugas (D-019) aman selama berfungsi
  sebagai **premis cerita** ("TUGAS: JATUH."), bukan sebagai kartu identitas. Itu sebabnya header tidak dibacakan
  (D-002). Darto/logo = kemunculan singkat, bukan latar terus-menerus. Ini interpretasi dari riset iklan, bukan alasan
  mengubah D-002/D-019.

### 3.4 Celah rasa ingin tahu dan biaya clickbait
- [RISET] Teori celah informasi (Loewenstein, 1994) [S7]; rasa ingin tahu paling tinggi saat keyakinan sedang (Kang
  dkk., 2009) [S8].
- [RISET] Blom & Hansen (2015) menganalisis ±100.000 judul berita Denmark. Mereka menemukan **forward-reference**
  ("Ini yang terjadi…", "Dia melakukan ini…") dipakai sebagai umpan, terutama di media komersial/tabloid [S10].
- [RISET] Scacco & Muddiman (2020): di eksperimen lab dan uji lapangan di 9 situs koran lokal, **judul ringkasan
  biasa** lebih dipilih daripada judul rasa ingin tahu/clickbait. Judul ringkasan membuat informasinya terasa lebih
  memadai [S11]. Molyneux & Coddington (2020): judul clickbait bisa menurunkan persepsi kredibilitas dan kualitas
  [S12].
- [INTERPRETASI] Celah yang baik **menyatakan situasi lengkap dan menyembunyikan konsekuensi**, bukan menyembunyikan
  subjek ("Kamu nggak akan percaya ini…"). Untuk channel yang ingin jadi IP, kepercayaan adalah aset jangka panjang.

### 3.5 Pertanyaan vs. pernyataan: buktinya bertentangan
- [RISET] Lai & Farbrot (2014), dua eksperimen lapangan (Twitter dan situs belanja Norwegia): judul pertanyaan
  menghasilkan klik lebih banyak daripada judul pernyataan, terutama pertanyaan yang merujuk ke pembaca. Namun selisih
  rujukan-diri vs. tanpa rujukan-diri tidak signifikan, dan untuk satu produk pertanyaan malah kalah [S13].
- [RISET] Fang & Wheeler (2026), *Journal of Consumer Psychology*: dari arsip Reddit (N = 53.030), artikel akademik
  (N ≈ 3 juta), 22.743 uji A/B judul berita online, dan studi lab terdaftar (N = 400), **judul berbentuk pertanyaan
  menurunkan keterlibatan**. Mekanismenya: judul pertanyaan dinilai kurang informatif [S14]. *Saya hanya membaca
  ringkasan halaman penerbit; besaran efek dan moderatornya belum saya cek.*
- [INTERPRETASI] Bukti terbaru dan terbesar condong ke **pernyataan**, tetapi hasilnya bergantung konteks (topik,
  platform, siapa yang bertanya). Ini mendukung H-02 sebagai hipotesis yang masuk akal, bukan sebagai aturan.

### 3.6 Kata emosi di judul
- [RISET] Robertson dkk. (2023), ±105.000 variasi judul Upworthy dalam uji acak: kata negatif menaikkan klik. Kata
  bernuansa **sedih** menaikkan klik, sedangkan kata senang dan takut menurunkannya. Efeknya kecil per kata [S15].
- [INTERPRETASI] Judul kita yang naik memuat kehilangan atau keterbatasan ("Kecuali Kamu", "Nggak Pernah Pulang", "Hari
  Terakhir"). Konsisten dengan temuan itu, tetapi korelasi n = 3 tidak membuktikan sebab.

### 3.7 Rujukan-diri ("kamu") di hook
- [RISET] Kata ganti "you" mendorong pembaca mengambil perspektif pelaku [S20]. Rujukan-diri sedang menaikkan persuasi;
  rujukan-diri ekstrem malah menurunkannya [S19].
- [INTERPRETASI] Satu "kamu" di kalimat hook sudah cukup. "Kamu, iya kamu, yang lagi nonton…" adalah rujukan-diri
  ekstrem dan terdengar seperti iklan.

### 3.8 Loop terbuka dan spoiler
- [RISET] Meta-analisis 2025 tidak menemukan keunggulan ingatan untuk tugas tak selesai (Zeigarnik), tetapi ada
  kecenderungan melanjutkan tugas yang terputus (Ovsiankina) [S9]. Studi spoiler bertentangan: satu studi menemukan
  spoiler menaikkan kenikmatan, replikasi lain menemukan sebaliknya [S21].
- [INTERPRETASI] Hook boleh membuka premis lengkap ("Kamu meteor yang mengakhiri dinosaurus") asal **makna** atau
  **harganya** masih tersembunyi. Twist tidak boleh ada di judul atau cover.

### 3.9 Premis absurd = pelanggaran yang aman
- [RISET] Teori benign violation (McGraw & Warren, 2010): humor muncul saat sesuatu terasa salah **dan** sekaligus aman
  (jarak psikologis, norma alternatif, komitmen lemah pada norma yang dilanggar) [S22].
- [INTERPRETASI] Hook absurd ("Hari ini kamu resmi jadi lampu merah") lucu bila sinyal "aman"-nya jelas: gaya chibi,
  nada narator deadpan, stempel birokrasi. Tanpa sinyal itu, premis gelap bisa terbaca sebagai konten yang menyakitkan.

---

## 4. Analisis data kita: judul pernyataan vs. pertanyaan [INTERPRETASI]

**Yang terverifikasi** (`performa.md`, `youtube-metadata.md`, cek 2026-11-26):
- Tiga video yang naik memakai judul **pernyataan situasi**: "Semua Orang Punya Pengganti. Kecuali Kamu." (1,3 rb),
  "Tugasmu: Pergi Sejauh Mungkin dan Nggak Pernah Pulang" (409), "Kamu Jadi Dinosaurus di Hari Terakhir…" (1,1 rb).
- Dari 7 video gagal yang tercatat di `performa.md`, **hanya 1 berjudul "Kalo…"** ("Kalo Dirimu 10 Tahun Lagi Chat
  Kamu, Isinya…", 4 view). **Enam lainnya juga berbentuk pernyataan** (mis. "Kamu Cuma Punya 2 Minggu Buat Nyala",
  4 view; "Kamu Nemu 5 Miliar di Depan Pintu…", 5 view).
- `youtube-metadata.md` memuat ±11 judul "Kenapa…?/Kalo…?" (#13–#23). Status unggah dan angkanya **tidak tercatat**
  di `performa.md`, sementara H-02 mencatat video "Kenapa…?" belum pernah diunggah. **Brief tugas ini menyebut banyak
  video gagal berjudul pertanyaan.** Selisih catatan ini perlu dikonfirmasi user sebelum dipakai sebagai bukti.

**Yang bisa disimpulkan dengan jujur:**
- Judul pernyataan **bukan jaminan**: 6 dari 9 judul pernyataan yang tercatat gagal. Paling jauh, pernyataan situasi
  adalah syarat yang *mungkin* membantu, bukan penyebab utama.
- **Pengganggu besar:** campur tangan user (H-01), umur video (3 hit = 3 tertua), tema (H-03: kehilangan/ditinggal),
  dan genre. Judul "Kenapa…?" datang bersama pergeseran ke **explainer/fun fact** (D-065, D-057), jadi yang diuji bukan
  bentuk judul saja tapi juga jenis janjinya.

**Mekanisme yang masuk akal (kenapa pernyataan situasi *mungkin* lebih kuat) [HIPOTESIS]:**
1. **Lebih informatif** (selaras Fang & Wheeler [S14]): penonton tahu persis situasinya sebelum menonton.
2. **Menempatkan penonton di dalam situasi** ("kamu" + taruhan), sedangkan "Kenapa X?" menempatkan penonton sebagai
   murid yang menunggu penjelasan.
3. **Celah tanpa tanda tanya:** struktur "Semua X. Kecuali kamu." membuka pertanyaan ("kenapa aku?") tanpa terdengar
   seperti kuis.
4. **Janji cerita vs. janji fakta:** "Kenapa…?" menjanjikan informasi yang bersaing dengan ribuan explainer; pernyataan
   situasi menjanjikan pengalaman yang hanya ada di video ini.

**Bukti yang membantah:** Lai & Farbrot (2014) menemukan pertanyaan menang di dua konteks lapangan [S13].

**Temuan sampingan:** judul di `performa.md` terpotong "…" di tampilan channel (mis. "Semua Orang Punya Pengganti.
Kecuali …"). [INTERPRETASI] Bagian judul yang terlihat di ponsel terbatas (panjang persisnya berbeda per perangkat dan
belum diverifikasi). Taruh situasi dan kontradiksi di **±35 karakter pertama**.

**Cara menguji (usulan, bukan keputusan):**
- Tambahkan kolom "tipe judul" (pernyataan situasi / pertanyaan / lainnya) dan "tipe hook dtk 0–3" di `performa.md`.
- Bandingkan **stayed to watch** dan **engaged views** di hari ke-2 dan ke-7, bukan view mentah (§1).
- Bandingkan hanya video dengan tingkat campur tangan user yang sama.
- Ikuti ambang `hypotheses.md`: ≥ 3 video konsisten untuk "pola awal", ≥ 5 + persetujuan user untuk "aturan".

---

## 5. Tipologi hook

| # | Tipe | Mekanisme | Paling cocok untuk | Risiko |
|---|---|---|---|---|
| A | **Premis absurd** | pelanggaran yang aman (§3.9) + celah | dark comedy, surreal | absurd tanpa taruhan = lucu sedetik, lalu digeser |
| B | **Pernyataan taruhan** | harga yang jelas → suspense | thriller ringan, emosional | taruhan terlalu besar (dunia kiamat) = abstrak; lebih baik kecil dan personal |
| C | **Kontradiksi / pengecualian** ("Semua X. Kecuali kamu.") | bertabrakan dengan keyakinan penonton → butuh penjelasan | emosional/eksistensial | jadi template bila dipakai terus |
| D | **In medias res** | penonton jatuh di tengah aksi dan menyusun konteks sendiri | aksi, misteri | bingung bila konteks tidak menyusul ≤ dtk 6 |
| E | **Situasi "kamu" langsung / tugas** ("Tugasmu: …") | posisi aktor + misi jelas; cocok dengan surat tugas | format signature | jadi "kamu jadi X" berulang (aturan #8: wajib variasi) |
| F | **Aturan dunia** | pola yang nanti dipatahkan (modul 02 §3.5) | eskalasi aturan, satir | aturan rumit = gagal; maksimal satu kalimat |
| G | **Angka/jam mustahil** | jam yang terlihat → suspense | countdown, "hari terakhir" | angka besar yang tak terbayang ("10 miliar tahun") lemah; angka kecil lebih tajam |
| H | **Gambar ganjil dulu** (visual-first) | kejutan Bayesian di frame 0 (§3.2) | misteri, surreal | gambar butuh kalimat yang menambah, bukan menjelaskan |
| I | **Pertanyaan konkret ber-"kamu"** | celah eksplisit | bila jawabannya pengalaman, bukan fakta | "Kenapa X?" bergaya explainer = janji informasi (§4) |
| J | **Ironi dramatik** ("Kamu belum tahu…") | narator tahu masa depan → suspense + poignancy | emosional, "terakhir kali" | memberi tahu terlalu banyak = spoiler |

**Pertanyaan vs. pernyataan, aturan praktis [INTERPRETASI]:** kalau pertanyaannya bisa dijawab dengan Google, jadikan
pernyataan situasi. Kalau jawabannya hanya ada di cerita ini, pertanyaan boleh.

---

## 6. Penerapan praktis

### 6.1 Anatomi dtk 0–3 (atau 0–6)

**Bila dibuka dengan surat tugas (D-002, D-019):**

| Waktu | Visual | Audio | Teks | Catatan |
|---|---|---|---|---|
| 0,0–1,0 | teks tugas besar + stempel | SFX stempel (tidak keras/mengagetkan) | 2–4 kata (TUGAS / DITOLAK / SALAH KIRIM…) | ini **premis**, bukan logo |
| 1,0–3,0 | kamera mundur memperlihatkan surat resmi | ambience | header **tidak dibacakan** | bingkai |
| ±2,5–6 | gambar dunia cerita mulai | narator: kalimat pilar | caption | kalimat ini menambah "kamu" + harga |

**Bila tidak dibuka dengan surat tugas:**
- Frame 0 sudah bergerak (tidak ada fade-in dari hitam, tidak ada logo).
- Kalimat VO mulai ≤ 0,3 dtk; caption muncul bersamaan.
- Kejanggalan terlihat dalam 1 dtk tanpa suara (uji bisu).
- Pertanyaan utama tertanam ≤ dtk 8.

### 6.2 Sistem judul–cover–frame pertama–kalimat pertama

| Lapis | Isi | Contoh (episode fiktif "lampu jalan terakhir") |
|---|---|---|
| Judul | situasi + taruhan, front-load ±35 karakter, < 70 karakter (D-079) | "Kamu Lampu Jalan Terakhir yang Masih Nyala di Kota Ini" |
| Cover | satu shot ganjil + ≤ 5 kata besar, jujur (D-062) | lampu kecil menyala di kota gelap · "SATU-SATUNYA YANG NYALA" |
| Frame 0 | kejanggalan yang sama, dalam gerak | kota padam, satu lampu berkedip |
| Kalimat 1 | menambah harga, bukan mengulang judul | "Malam ini, ada yang masih nunggu kamu padam." |

Aturan: **tidak ada dua lapis yang membawa kalimat sama persis.** Bila judul sudah menyebut situasi, kalimat pertama
memberi harga atau waktu.

### 6.3 Buku besar loop (wajib untuk setiap naskah)

| Loop | Dibuka (dtk) | Kalimat/visual | Dibayar (dtk) | Pembayaran |
|---|---|---|---|---|
| utama | 0–8 | … | akhir | … |
| kecil 1 | … | … | ≤ +15 dtk | … |
| kecil 2 | … | … | … | … |

Loop tanpa kolom "dibayar" → potong loopnya atau tulis pembayarannya.

### 6.4 Anggaran pattern interrupt
- **Interrupt besar:** maksimal 2. Satu di pembuka (stempel/gambar ganjil), satu di titik belok (D-079: musik berhenti
  + low hit + push-in).
- **Perubahan kecil** (shot ≤ 90 frame, D-079) = kesinambungan, bukan interrupt. Perubahan ini harus mengikuti makna
  kalimat.
- **Dilarang:** jumpscare suara keras (policy), potongan acak tanpa hubungan cerita, efek "glitch" tiap 2 detik.

### 6.5 Hook kedua
[INTERPRETASI] Setelah hook dtk 0–3, siapkan **re-hook di dtk 8–15**: pertanyaan utama yang tajam atau belokan kecil
pertama. Penonton yang bertahan melewati detik awal sedang memutuskan lagi apakah video ini layak.

---

## 7. Contoh

### 7.1 Lima belas kalimat hook orisinal (berbagai tipe)

| # | Tipe | Kalimat |
|---|---|---|
| 1 | A Premis absurd | "Hari ini kamu resmi jadi lampu merah. Semua orang benci kamu." |
| 2 | A Premis absurd | "Kamu kaus kaki yang hilang sebelah. Hari ini, pasanganmu mulai mencari." |
| 3 | B Pernyataan taruhan | "Sekali lagi kamu bersin, satu kota padam." |
| 4 | B Pernyataan taruhan | "Kalau kamu menoleh, kamu lupa jalan pulang." |
| 5 | C Kontradiksi | "Semua surat sampai tepat waktu. Kecuali yang kamu tulis." |
| 6 | C Kontradiksi | "Seluruh kota lupa namamu. Anjingmu belum." |
| 7 | D In medias res | "Tali terakhir putus. Kamu masih pegang kuenya." |
| 8 | D In medias res | "Pintu lift terbuka di lantai yang nggak ada." |
| 9 | E Situasi "kamu" / tugas | "Tugasmu: menemani lampu jalan terakhir yang masih nyala." |
| 10 | E Situasi "kamu" / tugas | "Tugasmu: mengembalikan payung yang dipinjam tahun 1998." |
| 11 | F Aturan dunia | "Setiap kamu bohong, satu orang lupa wajahmu." |
| 12 | G Jam/angka | "Kamu punya sembilan puluh detik. Habis itu, nggak ada yang ingat kamu." |
| 13 | H Gambar ganjil dulu | *(kursi sekolah di tengah gurun)* "Kursimu masih nunggu. Sudah dua puluh tahun." |
| 14 | I Pertanyaan konkret | "Siapa yang duduk di kursimu waktu makan malam?" |
| 15 | J Ironi dramatik | "Ini terakhir kalinya kamu dengar suara itu. Kamu belum tahu." |

Catatan: #4 diawali "Kalau", tetapi tetap pernyataan aturan, bukan pertanyaan "Kalo…?" bergaya what-if. #14 sengaja
satu-satunya pertanyaan: jawabannya hanya ada di cerita, tidak bisa di-Google.

### 7.2 Lemah → kuat

| Lemah | Masalah | Kuat |
|---|---|---|
| "Bagaimana jika kamu bisa lihat masa depan?" | hook generik (D-011), celah kabur | "Kamu bisa lihat lima detik ke depan. Barusan, kamu lihat dirimu menangis." |
| "Kenapa kucing suka kotak?" | janji fakta; bisa di-Google | "Kucingmu nggak suka kotak. Dia lagi jaga sesuatu di dalamnya." |
| "Ini cerita tentang kesepian." | mengumumkan tema | "Teleponmu bunyi tiap jam tujuh. Sudah setahun, nggak ada yang ngomong." |
| "Panitia Hari Kiamat menugaskan kamu jadi meteor." | mengumumkan premis + bergantung lore | teks "TUGAS: JATUH." + stempel → "Yang tahu cuma kamu." |
| "Kamu, iya kamu yang lagi nonton, dengerin baik-baik…" | rujukan-diri ekstrem, nada iklan | "Kamu tinggal satu-satunya yang belum dipanggil." |

---

## 8. Checklist uji hook

Jalankan sebelum G4 (user mengunci naskah) dan lagi setelah render.

**Uji frame & kalimat**
- [ ] **Uji 1 detik bisu:** tangkapan layar frame 0 di ukuran ponsel. Bisakah orang lain menyebut apa yang ganjil dalam
  1 detik?
- [ ] **Uji kalimat:** ≤ 8 kata, ada benda/angka/waktu konkret, tanpa pembuka generik (D-011).
- [ ] **Uji tambah:** kalimat menambah informasi yang tidak ada di gambar.
- [ ] **Uji "kamu":** taruhan "kamu" jelas di dtk ≤ 6.

**Uji janji**
- [ ] **Uji tebakan:** penonton bisa menyebut dua kemungkinan jawaban.
- [ ] **Uji utang:** semua loop di buku besar punya pembayaran.
- [ ] **Uji jujur:** janji judul dan cover benar-benar muncul di video (D-062).
- [ ] **Uji spoiler:** twist tidak bocor di judul, cover, atau frame pertama.

**Uji sistem**
- [ ] Empat lapis memberi janji yang sama tanpa kalimat yang sama persis.
- [ ] Judul masih jelas bila dipotong ±35 karakter.
- [ ] **Uji generik:** ganti topiknya. Kalau hook tetap cocok untuk video lain, hook-nya generik.
- [ ] **Uji tanpa lore:** bisa dipahami tanpa tahu Panitia (aturan dunia ≤ 1 kalimat).
- [ ] Bila memakai surat tugas: header tidak dibacakan; teks tugas = premis (D-002, D-019).

**Uji policy & suara**
- [ ] Tidak ada referensi agama, gore, bunuh diri, atau SFX keras yang mengagetkan.
- [ ] Hook tidak menyindir instansi atau tokoh nyata.

**Tanya dirimu**
- Kalau penonton menggeser di detik 2, apa yang belum sempat mereka lihat? Bisakah itu dipindah ke detik 0?
- Apa satu kata paling spesifik di kalimat pertama? Kalau tidak ada, cari.
- Apakah judul ini menjanjikan **pengalaman** atau **informasi**? Mana yang benar-benar diberikan video?
- Apakah hook ini masih jujur kalau penonton menonton sampai habis?

---

## 9. Kesalahan umum

| Kesalahan | Akibat | Perbaikan |
|---|---|---|
| Pembuka generik ("Bayangkan jika…") | terdengar seperti ribuan video lain; melanggar D-011 | mulai dari benda/kejadian konkret |
| Narator membacakan premis | penonton diberi tahu, bukan diajak | tunjukkan kejanggalan, VO menambah harga |
| Logo/intro/fade dari hitam | membuang dtk 0 | frame 0 sudah bergerak |
| Kalimat pertama mengulang judul | satu lapis terbuang | judul = situasi, kalimat 1 = harga/waktu |
| Celah kabur ("Sesuatu terjadi…") | tidak bisa ditebak, tidak memancing | sebut subjek dan situasinya; sembunyikan konsekuensinya |
| Twist di cover | kejutan hilang | cover = situasi, bukan jawaban |
| Clickbait yang tidak dibayar | kredibilitas turun [S12]; melanggar D-062 | isi buku besar loop |
| Potongan cepat tanpa makna | mata tertahan, cerita tidak menempel [S6] | anggaran interrupt (§6.4) |
| Hook tergantung lore Panitia | penonton baru bingung (Meteor v2) | aturan dunia satu kalimat |
| Satu template untuk semua (selalu "Kamu jadi X") | terasa produksi massal; risiko inauthentic content | rotasi tipe A–J |
| "Kenapa X?" untuk cerita emosional | janji fakta untuk konten rasa | pernyataan situasi |

---

## 10. Teknik lanjutan

1. **Hook berlapis bertahap:** gambar (0,0) → SFX (0,1) → teks (0,3) → VO (0,4). Setiap lapis datang sedikit setelah
   yang lain sehingga perhatian "ditarik" tiga kali dalam satu detik. [INTERPRETASI dari §3.2]
2. **Counterpoint:** gambar lucu atau imut + kalimat gelap ("Kamu balon paling bulat di pesta ulang tahun. Di pojok, ada anak
   pegang jarum."). Kontras = rasa khas brand. Uji dulu bahwa sinyal "aman"-nya cukup (§3.9).
3. **Hook = bookend:** kalimat pertama diucapkan ulang di akhir dengan arti baru. Penonton yang menonton ulang mendengar
   hook-nya sebagai payoff. [INTERPRETASI; lihat `craft.md` §5]
4. **Serah-terima loop:** tutup loop kecil dan buka loop berikutnya dalam satu kalimat ("Dia membalas. Tapi bukan
   dengan namamu.").
5. **Variasi teks stempel:** D-019 mengizinkan teks dtk 0–1 bervariasi (DITOLAK, RALAT, SALAH KIRIM…). Pilih kata yang
   sudah memuat kontradiksi (mis. "DITERIMA. TERLAMBAT 65 JUTA TAHUN.") supaya signature sekaligus menjadi celah.
6. **Judul pelengkap, bukan salinan:** judul menyebut **situasi**, cover menyebut **taruhan** dalam ≤ 5 kata, kalimat
   pertama menyebut **waktu/harga**. Penonton yang melihat ketiganya mendapat tiga potong informasi.
7. **Hook sunyi:** untuk cerita sedih, kadang 1 dtk tanpa VO (hanya gambar ganjil + ambience) lebih kuat daripada
   kalimat. Risiko: penonton tanpa suara/caption tidak dapat apa-apa, jadi teks layar wajib ada. [HIPOTESIS]

---

## 11. Kapan dipakai
- Saat menyusun hook di Langkah arsitektur/retensi `engine/story-director.md`.
- Saat menulis 3 opsi judul (minimal 1 pernyataan situasi) dan brief cover (`docs/publish/cover-guidelines.md`).
- Saat review render: uji 1 detik bisu di frame 0 hasil ekspor.
- Saat membaca data: hubungkan tipe hook dengan stayed to watch / engaged views.

## 12. Kapan JANGAN dipakai
- **Jangan memoles hook untuk menutupi cerita lemah.** Hook yang kuat + tengah/ending yang lemah = janji palsu. Perbaiki
  ending dulu (`story-director.md`: "ending yang diperbaiki, bukan hook").
- Jangan memperlakukan H-02 (pernyataan > pertanyaan) sebagai aturan. n = 3 dan datanya penuh pengganggu (§4).
- Jangan mengejar view mentah sejak perubahan cara hitung 2025; pakai stayed to watch dan engaged views.
- Jangan memakai pattern interrupt yang melanggar policy (jumpscare keras) atau yang tidak terkait cerita.
- Jangan memaksakan surat tugas atau "Kalo/Kenapa" bila tidak melayani premis. D-019 berlaku saat episode dibuka
  dengan surat tugas; D-082 menjadikan "Kalo/Kenapa" opsi.
- Jangan menyalin hook kreator lain kata per kata; ambil polanya saja.

---

## 13. Sumber

Dicek 2026-11-26. Kutipan langsung modul ini: satu (YouTube Help, §1).

| # | Sumber | URL | Dibaca |
|---|---|---|---|
| S1 | YouTube Help, "Understand your YouTube content performance" (metrik Shorts "Stayed to watch") [RESMI] | https://support.google.com/youtube/answer/12220281 | halaman langsung |
| S2 | YouTube Help, "Get started creating YouTube Shorts" (hingga 3 menit; cara hitung view sejak 31 Mar 2025; engaged views) [RESMI] | https://support.google.com/youtube/answer/10059070 | halaman langsung |
| S3 | Perez, S. (2023). "YouTube demystifies the Shorts algorithm…" TechCrunch (pernyataan Todd Sherman) | https://techcrunch.com/2023/08/25/youtube-demystifies-the-shorts-algorithm-views-and-answers-other-creator-questions/ | artikel langsung; laporan media 2023 |
| S4 | Potter, M. C., Wyble, B., Hagmann, C. E., & McCourt, E. S. (2014). Detecting meaning in RSVP at 13 ms per picture. *Attention, Perception, & Psychophysics*, 76(2), 270–279. | https://pubmed.ncbi.nlm.nih.gov/24374558/ | abstrak |
| S5 | Itti, L., & Baldi, P. (2009). Bayesian surprise attracts human attention. *Vision Research*, 49(10), 1295–1306. | https://pmc.ncbi.nlm.nih.gov/articles/PMC2860069 | abstrak |
| S6 | Lang, A. (2000). The limited capacity model of mediated message processing. *Journal of Communication*, 50(1), 46–70. (dibaca via ringkasan sekunder) | https://en.wikipedia.org/wiki/LC4MP · https://www.uky.edu/~ngrant/CJT780/readings/Day%2010/Niederdeppe2005.pdf | ringkasan sekunder |
| S7 | Loewenstein, G. (1994). The psychology of curiosity. *Psychological Bulletin*, 116(1), 75–98. | https://stafforini.com/works/loewenstein-1994-psychology-curiosity-review/ | catatan bibliografi |
| S8 | Kang, M. J., dkk. (2009). The wick in the candle of learning. *Psychological Science*, 20(8), 963–974. | https://www.cmu.edu/dietrich/sds/docs/loewenstein/WickCandleLearning.pdf | abstrak + ringkasan |
| S9 | Ghibellini, R., & Meier, B. (2025). Interruption, recall and resumption: a meta-analysis of the Zeigarnik and Ovsiankina effects. *Humanities and Social Sciences Communications*, 12. | https://ideas.repec.org/a/pal/palcom/v12y2025i1d10.1057_s41599-025-05000-w.html | abstrak |
| S10 | Blom, J. N., & Hansen, K. R. (2015). Click bait: Forward-reference as lure in online news headlines. *Journal of Pragmatics*, 76, 87–100. | https://www.ucviden.dk/da/publications/click-bait-forward-reference-as-lure-in-online-news-headlines/ | abstrak |
| S11 | Scacco, J. M., & Muddiman, A. (2020). The curiosity effect: Information seeking in the contemporary news environment. *New Media & Society*, 22(3), 429–448. | https://doi.org/10.1177/1461444819863408 | abstrak |
| S12 | Molyneux, L., & Coddington, M. (2020). Aggregation, clickbait and their effect on perceptions of journalistic credibility and quality. *Journalism Practice*, 14(4), 429–446. | https://doi.org/10.1080/17512786.2019.1628658 | abstrak |
| S13 | Lai, L., & Farbrot, A. (2014). What makes you click? The effect of question headlines on readership in computer-mediated communication. *Social Influence*, 9(4), 289–299. + ringkasan BPS Research Digest | https://www.bps.org.uk/research-digest/are-you-more-likely-click-headlines-are-phrased-question | ringkasan + abstrak |
| S14 | Fang, D., & Wheeler, S. C. (2026). Titles framed as questions reduce reader engagement. *Journal of Consumer Psychology*. doi:10.1002/jcpy.70031 | https://www.gsb.stanford.edu/faculty-research/publications/titles-framed-questions-reduce-reader-engagement | halaman publikasi (abstrak) |
| S15 | Robertson, C. E., dkk. (2023). Negativity drives online news consumption. *Nature Human Behaviour*, 7, 812–822. + ringkasan NiemanLab | https://www.nature.com/articles/s41562-023-01538-4 · https://www.niemanlab.org/2023/03/negative-words-in-news-headlines-generate-more-clicks-but-sad-words-are-more-effective-than-angry-or-scary-ones/ | abstrak + ringkasan |
| S16 | Teixeira, T., Wedel, M., & Pieters, R. (2012). Emotion-induced engagement in internet video advertisements. *Journal of Marketing Research*, 49(2), 144–159. | https://research.tilburguniversity.edu/en/publications/emotion-induced-engagement-in-internet-video-ads/ | ringkasan sekunder |
| S17 | Teixeira, T., Wedel, M., & Pieters, R. (2010). Moment-to-moment optimal branding in TV commercials: Preventing avoidance by pulsing. *Marketing Science*, 29(5), 783–804. | https://ideas.repec.org/a/inm/ormksc/v29y2010i5p783-804.html | abstrak |
| S18 | Tellis, G. J., dkk. (2019). What drives virality (sharing) of online digital content? *Journal of Marketing*, 83(4), 1–20. | https://www.ama.org/2020/06/11/what-drives-virality-sharing-of-online-digital-content-the-critical-role-of-information-emotion-and-brand-prominence | ringkasan AMA |
| S19 | Meyers-Levy, J., & Peracchio, L. A. (1996). Moderators of the impact of self-reference on persuasion. *Journal of Consumer Research*, 22(4), 408–423. | https://ideas.repec.org/a/oup/jconrs/v22y1996i4p408-23.html | abstrak |
| S20 | Brunyé, T. T., dkk. (2009). When you and I share perspectives. *Psychological Science*, 20(1), 27–32. | https://www.psychologicalscience.org/journals/psychological-science/j.1467-9280.2008.02249.x/ | abstrak + rilis pers |
| S21 | Leavitt, J. D., & Christenfeld, N. J. S. (2011). Story spoilers don't spoil stories. *Psychological Science*. + ringkasan replikasi lab Levine | https://www.psychologicalscience.org/journals/psychological-science/0956797611417007/ · https://wordpressua.uark.edu/whlevine/?p=122 | abstrak + ringkasan |
| S22 | McGraw, A. P., & Warren, C. (2010). Benign violations: Making immoral behavior funny. *Psychological Science*, 21(8), 1141–1149. | https://www.psychologicalscience.org/journals/psychological-science/0956797610376073/ | abstrak |

**Data internal:** `docs/publish/performa.md`, `docs/publish/youtube-metadata.md`, `learning/hypotheses.md` (H-01–H-03),
`.claude/skills/short-story-writer/references/craft.md` §4, `docs/decisions.md` (D-002, D-011, D-019, D-062, D-065,
D-079, D-082).

**Celah yang diketahui:** status unggah video "Kenapa/Kalo" (#13–#23) belum tercatat; belum ada angka stayed to watch per
video; besaran efek Fang & Wheeler (2026) belum dicek; tidak ada riset hook khusus Shorts vertikal yang peer-reviewed.
