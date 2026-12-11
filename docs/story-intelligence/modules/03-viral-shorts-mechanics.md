# 03 — Mekanika Viral Shorts: metrik, distribusi, dan apa yang benar-benar resmi

> Modul Story Intelligence System · ditulis 2026-11-26 · semua sumber dicek **2026-11-26** kecuali disebut lain.
> Status: **masukan riset, bukan keputusan** (CLAUDE.md). Keputusan hanya lewat `docs/decisions.md`.

**Label klaim:** [RESMI] dokumen/pernyataan resmi platform · [RESMI-via-media] pernyataan resmi yang saya baca lewat
liputan media, bukan halaman aslinya · [TERVERIFIKASI] dicek langsung (data kita sendiri) · [RISET] penelitian ·
[BENCHMARK] angka industri/kreator, bukan aturan · [INTERPRETASI] tafsiran kita · [HIPOTESIS] belum diuji.

---

## Definisi

**Mekanika viral Shorts** = tiga hal yang harus dipisahkan:
1. **Cara platform menghitung** (apa itu "view", "engaged view", "stayed to watch").
2. **Cara platform mendistribusikan** (feed yang dipersonalisasi; apa yang dinyatakan resmi vs. yang cuma dugaan).
3. **Cara kita membaca angka** itu sebagai **diagnosis cerita** (hook, beat tengah, payoff, ending).

Glosarium metrik YouTube Studio untuk Shorts (definisi diparafrasekan dari Help Center):

| Metrik | Arti resmi (parafrase) | Label |
|---|---|---|
| **Views** | Dihitung setiap kali Short **mulai diputar atau diputar ulang**, tanpa batas minimal durasi tonton (berlaku 31-03-2025). | [RESMI] |
| **Engaged views** | Berapa kali penonton **tetap menonton melewati detik-detik awal**, **tanpa menghitung loop**, tanpa co-view. Ini metrik "view" lama sebelum 31-03-2025. | [RESMI] |
| **Stayed to watch** | **Persentase** kali penonton tetap menonton melewati detik-detik awal sebuah Short (kartu "How viewers engaged" di tab Shorts). | [RESMI] |
| **Viewed (vs. swiped away)** | Label lama/alternatif untuk konsep yang sama: % ditonton vs. digeser. Di proyek kita dicatat sebagai "ditonton vs. digeser" (`docs/publish/performa.md`). | lihat catatan |
| **Average view duration (AVD)** | Rata-rata menit ditonton **di antara yang tetap menonton**. | [RESMI] |
| **Average percentage viewed (APV)** | Rata-rata % durasi video yang ditonton **di antara yang tetap menonton**. | [RESMI] |
| **Unique viewers** | Perkiraan jumlah penonton, **berbasis engaged views**. | [RESMI] |
| **Traffic source "Shorts"** | Trafik dari pengalaman tonton vertikal Shorts (feed). Ada juga "Sound pages" (halaman audio). | [RESMI] |
| **Views (Co-viewed) / Co-view rate** | Perkiraan beberapa orang menonton bersama (TV). Sejak **November 2026** co-view masuk ke view **publik** di halaman tonton. | [RESMI] |
| **Shown in feed** | Berapa kali Short ditampilkan di feed Shorts. | definisi hanya dari sumber pihak ketiga — **belum terverifikasi resmi** |

**Catatan label "swiped":** pada pengecekan 2026-11-26, halaman Help `answer/12220281` memakai istilah **"Stayed to
watch"**; kata "swiped" tidak ditemukan di halaman itu. Cuplikan mesin pencari (kemungkinan versi lama halaman)
masih memuat "Viewed (vs. swiped away)". Studio bisa menampilkan label berbeda per versi/bahasa. **Aturan kita:
catat persis label yang tampil di Studio** dan anggap keduanya mengukur hal yang sama sampai terbukti lain.
[TERVERIFIKASI: isi halaman per tanggal cek] [INTERPRETASI: kesetaraan kedua label]

---

## Prinsip inti

1. **Di feed Shorts penonton tidak memilih; video "datang", lalu penonton memutuskan tinggal atau geser.**
   Pimpinan produk Shorts (Todd Sherman, 2023) membedakan ini dari video panjang yang diklik penonton.
   [RESMI-via-media: TechCrunch 2023-08-25] → Keputusan pertama terjadi di **frame & suara pertama**, bukan di judul.
   [INTERPRETASI]
2. **"Views" ≠ "ditonton".** Sejak 31-03-2025 view publik menghitung setiap mulai-putar dan putar-ulang. Yang
   mencerminkan penonton yang benar-benar tinggal adalah **engaged views** dan **stayed to watch**. Pendapatan &
   kelayakan YPP tetap berbasis engaged/qualified Shorts views. [RESMI]
3. **AVD dan APV dihitung hanya dari yang tetap menonton.** Jadi keduanya mengukur **cerita setelah hook**, bukan
   hook. Hook diukur oleh stayed-to-watch. [RESMI: definisi] [INTERPRETASI: pemisahan diagnosis]
4. **YouTube tidak mempublikasikan bobot, ambang, atau ukuran "seed audience".** Yang resmi: feed Shorts
   dipersonalisasi; sistem memakai riwayat tonton, riwayat pencarian, langganan, like, dislike, "Not interested",
   "Don't recommend channel", dan **survei kepuasan** (supaya tidak hanya mengejar watch time). [RESMI]
5. **Distribusi bertahap:** Shorts dicoba ke kelompok penonton yang kemungkinan suka ("seed audience"); tergantung
   responsnya, view naik atau melandai — itulah kenapa Short bisa melonjak lalu berhenti. [RESMI-via-media:
   Sherman, TechCrunch 2023] Ukuran kelompok & ambangnya **tidak diketahui**.
6. **Orisinalitas sekarang eksplisit di keempat platform** (YouTube Okt 2026, Instagram Apr 2026, Facebook Jul 2025,
   TikTok Creator Rewards). Re-upload/aggregasi dipotong jangkauannya. [RESMI] Ini menguntungkan IP orisinal kita
   — selama tiap episode berbeda nyata (lihat `docs/policy.md` A.4). [INTERPRETASI]
7. **Data kita masih kecil (n = 10 video publik).** Tidak boleh lahir aturan cerita dari 10 titik data yang
   belum memisahkan distribusi vs. konten (D-081, Q-012). [INTERPRETASI]

---

## Penjelasan psikologis

- **Keputusan geser itu cepat dan murah.** Di feed, biaya menggeser hampir nol, jadi penonton menilai "layak
  waktuku?" dari sinyal pertama: gerak, wajah, teks besar, suara pertama. YouTube tidak menyebut berapa detik
  "initial seconds" itu. [INTERPRETASI] Instagram mendefinisikan *skip rate* pada **3 detik pertama**; TikTok (panduan
  iklan) menyebut proposisi di 3 detik pertama dan hook di 6 detik pertama. [RESMI, konteks masing-masing]
- **Rasa ingin tahu menahan; kebingungan mengusir.** Pertanyaan yang jelas ("kenapa gantungan namamu kosong?")
  membuat orang tinggal; premis yang butuh lore membuat orang pergi. Ini cocok dengan penilaian user atas Meteor
  v2 ("tugas panitia gak jelas"). [TERVERIFIKASI: catatan user] [INTERPRETASI: mekanismenya]
- **Kepuasan ≠ durasi.** YouTube menyatakan memakai survei agar sistem memahami kepuasan, bukan hanya watch time.
  [RESMI] Artinya ending yang membuat orang merasa "ditipu" berisiko walau retensinya tinggi. [INTERPRETASI]
- **Berbagi digerakkan emosi ber-arousal tinggi.** Konten yang memicu kagum (awe), marah, atau cemas lebih sering
  dibagikan; sedih (arousal rendah) lebih jarang. [RISET: Berger & Milkman 2012, artikel berita NYT — bukan
  video pendek] → twist gelap kita sebaiknya berakhir di **merinding/kagum**, bukan sekadar sedih. [HIPOTESIS]
- **Putar ulang (loop).** Penonton memutar ulang bila ada detail yang terlewat, ending yang menyambung ke awal,
  atau gag visual cepat. Replay menaikkan "views" publik, **tapi engaged views tidak menghitung loop**. [RESMI:
  definisi] [INTERPRETASI: penyebab replay]

---

## Penerapan praktis

### A. Kebijakan & fitur resmi (dicek 2026-11-26)

**YouTube**

| # | Fakta | Label | Sumber (lihat §Sumber) |
|---|---|---|---|
| Y1 | View Shorts = tiap mulai-putar/putar-ulang, tanpa minimal durasi, sejak 31-03-2025. Metrik lama → "Engaged views". | [RESMI] | S1, S2 |
| Y2 | Pendapatan YPP berbasis "engaged Shorts views"; kelayakan YPP berbasis "qualified Shorts views". | [RESMI] | S1, S2 |
| Y3 | AVD & APV dihitung di antara yang "stayed to watch". | [RESMI] | S1 |
| Y4 | Sejak November 2026, view publik di halaman tonton memasukkan co-view (perkiraan menonton bersama). Media: hanya TV, diumumkan 16-11-2026, tidak retroaktif, tidak memengaruhi pendapatan. | [RESMI] + [RESMI-via-media] | S1, S12 |
| Y5 | Unggahan **persegi atau vertikal ≤ 3 menit** sejak 15-10-2024 = Short. | [RESMI] | S3 |
| Y6 | Short **> 1 menit** dengan klaim Content ID aktif (jenis apa pun) **diblokir global**; musik Audio Library Shorts umumnya maks 90 dtk dalam Short 3 menit. | [RESMI] | S3 |
| Y7 | Sinyal rekomendasi yang disebut resmi: riwayat tonton & cari, langganan, like, dislike, Not interested, Don't recommend channel, survei kepuasan. Feed Shorts dipersonalisasi. Sinyal khusus Shorts **tidak dirinci**. | [RESMI] | S4 |
| Y8 | Video buatan AI **bisa** direkomendasikan seluas video tanpa AI (rekomendasi ≠ monetisasi). | [RESMI] | S4 |
| Y9 | Blog resmi 2021: klik, watch time, survei ("valued watchtime"), share, like, dislike dipakai sebagai sinyal (umum, bukan khusus Shorts). | [RESMI] | S5 |
| Y10 | Laporan retensi: kategori intro, top moments, spikes (ditonton ulang/dibagikan), dips (ditinggal/di-skip), gradual decline; bandingkan dengan **10 video terbaru dengan durasi serupa**. Halaman tidak menyebut Shorts secara khusus. | [RESMI] | S6 |
| Y11 | Tidak ada panjang ideal; jangan hapus & unggah ulang Short (berisiko dianggap spam); feed Shorts lebih mengutamakan variasi. | [RESMI-via-media] | S7, S8 |
| Y12 | Okt 2026: sistem rekomendasi Shorts **memprioritaskan konten orisinal** dan mengurangi jangkauan re-upload dari kreator lain. | [RESMI-via-media] (thread resmi tidak terbaca) | S9 |
| Y13 | A/B test judul & thumbnail **tidak tersedia untuk Shorts**. | [RESMI] (cuplikan halaman) | S10 |
| Y14 | Jul 2025: "repetitious content" di YPP diganti nama "inauthentic content" (definisi sama; menyasar konten massal/berulang). | [RESMI-via-media] | S11 |

**TikTok**

| # | Fakta | Label | Sumber |
|---|---|---|---|
| T1 | Faktor rekomendasi: interaksi pengguna, informasi video, pengaturan perangkat/akun (bobot lebih rendah). Sinyal kuat diberi bobot lebih, contoh: **menonton video yang lebih panjang sampai habis**. | [RESMI] (2020) | S13 |
| T2 | Jumlah follower dan riwayat video sukses **bukan faktor langsung**. Video yang baru diunggah/dalam peninjauan bisa sementara tidak masuk For You. | [RESMI] (2020) | S13 |
| T3 | Creator Rewards Program: ≥ 18 thn, ≥ 10 rb follower, ≥ 100 rb view/30 hari, video **lebih dari 1 menit**; formula: orisinalitas, durasi putar, nilai pencarian, engagement. **Ketersediaan di Indonesia belum dicek.** | [RESMI] (2024) | S14 |
| T4 | Panduan **iklan** (bukan organik): hook dalam 6 dtk pertama, proposisi dalam 3 dtk pertama, 9:16, jaga safe zone. | [RESMI, konteks iklan] | S15 |

**Instagram & Facebook (Meta)**

| # | Fakta | Label | Sumber |
|---|---|---|---|
| M1 | Prediksi terpenting Reels: kemungkinan **membagikan ulang**, **menonton sampai habis**, like, dan membuka halaman audio. | [RESMI] (2023) | S16 |
| M2 | Reels yang dikurangi visibilitasnya: resolusi rendah, ber-watermark, tanpa suara, berbingkai, mayoritas teks, atau sudah pernah diposting. | [RESMI] (2023) | S16 |
| M3 | **Skip rate** = % view yang di-skip dalam **3 detik pertama** (Insights & API, Des 2025). | [RESMI] | S17 |
| M4 | Apr 2026: akun yang sebagian besar memposting konten tidak orisinal tidak direkomendasikan ke non-follower; menambah border/watermark/subtitle/kredit **tidak** membuat konten orisinal. | [RESMI] | S18 |
| M5 | Facebook: duplikat dikurangi penyebarannya; hindari watermark pihak ketiga; cerita autentik lebih membekas; hindari video sangat pendek yang minim nilai. | [RESMI] (2025) | S19 |
| M6 | Reels maksimal **3 menit** (Jan 2025, pernyataan Mosseri). Trial Reels: diuji ke non-follower dulu (Des 2024). | [RESMI-via-media] | S20, S21 |

### B. Benchmark industri (BUKAN aturan platform)

| Angka | Sumber | Catatan |
|---|---|---|
| Viewed vs. swiped 70–79% "jalan", 80%+ "kuat"; APV video 60 dtk+ 60–75% "jalan", 75%+ "kuat" | 1of10, 12-09-2026 | [BENCHMARK] Situsnya sendiri menyatakan angka berasal dari laporan kreator, tanpa sampel/metodologi; berubah per niche. |
| RPM Shorts penonton Indonesia ±$0,012/1.000 | brief, data AIR Media-Tech | [BENCHMARK] belum dicek (`docs/policy.md` P3). |
| "View naik sampai ±30% karena loop dihitung" | vidIQ (dikutip hasil pencarian) | [BENCHMARK] tidak terverifikasi. |

**Cara pakai benchmark:** pembanding kasar saja. Pembanding utama kita = **median channel sendiri** (sama seperti
"typical retention" YouTube yang membandingkan 10 video terbaru berdurasi serupa). [RESMI: S6] [INTERPRETASI]

### C. Mitos & klaim tak terverifikasi

| Klaim yang beredar | Status | Sikap kita |
|---|---|---|
| "Kalau viewed-vs-swiped < 70%, YouTube berhenti push." | Tidak ada ambang resmi. [BENCHMARK/mitos] | Bandingkan dengan median channel sendiri. |
| "Loop = algoritma mendorong video." | Loop menaikkan view publik; engaged views **tidak** menghitung loop. Bobot loop di ranking tidak diumumkan. | Desain ending yang menyambung ke awal karena **cerita**, bukan demi trik view. |
| "Hapus lalu unggah ulang Short yang gagal." | YouTube menyarankan **jangan** (risiko spam). [RESMI-via-media] Meta mengurangi distribusi duplikat. [RESMI] | Dilarang di proyek ini. Perbaiki di episode berikutnya. |
| "Wajib pakai #shorts." | Klasifikasi Short ditentukan rasio aspek & durasi. [RESMI: S3] Peran hashtag: Sherman bilang sulit digeneralisasi. | Opsional. |
| "Upload jam X / hari Y paling viral." | Tidak ada pernyataan resmi. | Uji sendiri bila perlu; jangan jadikan aturan. |
| "Durasi 13 atau 60 detik paling bagus." | Analisis vidIQ (pihak ketiga). [BENCHMARK] YouTube: tidak ada panjang ideal. | Durasi mengikuti cerita (60–120 dtk, D-053). |
| "Channel kecil kena shadowban." | Tidak ada bukti resmi. TikTok: follower bukan faktor langsung. [RESMI] | Cek data distribusi (shown in feed) dulu, baru curiga. |
| "Konten AI tidak direkomendasikan." | YouTube: konten AI bisa direkomendasikan seluas konten lain. [RESMI] Monetisasi diatur terpisah (inauthentic/reused). | Fokus pada orisinalitas & variasi nyata. |
| "Aturan 3 detik YouTube." | YouTube tidak mendefinisikan "initial seconds". | Desain 0–3 dtk tetap krusial, sebagai praktik, bukan aturan YouTube. |

### D. Cara membaca metrik kita (metrik Studio → diagnosis cerita)

Urutan baca **wajib**: distribusi → hook → tengah → ending → perilaku setelah nonton. Jangan loncat ke "ceritanya
jelek" sebelum memastikan video memang ditampilkan.

| # | Metrik (YouTube Studio) | Pola | Diagnosis cerita | Tindakan |
|---|---|---|---|---|
| 1 | **Shown in feed / sumber trafik "Shorts"** | Sangat kecil (puluhan) | **Masalah distribusi**, belum bisa menilai cerita. Bisa karena umur video, video baru dalam tahap awal, atau sinyal tingkat channel. [INTERPRETASI] | Tunggu hari-7. Jangan ubah aturan cerita dari video ini. Isi Q-012. |
| 2 | **Stayed to watch / ditonton vs. digeser** | Rendah dibanding median channel | **Masalah hook**: frame pertama, kalimat pertama, suara pertama, premis tidak terbaca dalam 1–2 dtk, atau membuka dengan lore. | Perbaiki dtk 0–3 episode berikutnya; bandingkan versi hook (lihat modul 15). |
| 3 | Stayed tinggi, tapi **retensi anjlok di 0–10 dtk** | Penurunan curam awal | **Janji hook tidak ditepati** (bait mismatch) atau setup terlalu lambat/terlalu padat. | Cek kata yang terucap di detik itu (lihat skrip di bawah). |
| 4 | **Dip tajam di detik X** | Satu jurang | **Beat di detik X gagal**: kalimat membingungkan, lelucon di puncak emosi, pergantian ke tokoh lain, atau visual statis. | Petakan X → baris naskah via `words.json`. |
| 5 | **Penurunan bertahap di tengah** | Kurva miring terus | Eskalasi datar; tiap ketukan tidak lebih besar dari sebelumnya; tidak ada pertanyaan baru. | Tambah belokan/pertanyaan baru tiap ±15–20 dtk. [HIPOTESIS] |
| 6 | **Jatuh sebelum kalimat terakhir** | Tebing di 5–10 dtk akhir | Ending "terasa selesai" sebelum twist (musik outro, kartu penutup, kalimat nasihat). | Twist = kata terakhir yang diucapkan (D-079); jangan beri sinyal "selesai" lebih awal. |
| 7 | **Spike / retensi > 100%** | Bagian ditonton ulang | Ada detail padat, gag visual, atau reveal yang memancing cek ulang. Positif. | Catat momen itu → kandidat pola di `pattern-library`. |
| 8 | **APV tinggi tapi like/share/komentar rendah** | Ditonton, tak disebar | **Payoff lemah atau tertutup**: tidak ada "kalimat yang ingin dikutip", tak ada identitas/emosi kuat untuk dibagikan. | Perkuat ending (merinding/kagum), bukan tambah CTA. |
| 9 | **Share tinggi, view rendah** | Disukai yang menonton | Cerita bagus, distribusi belum jalan. | Pertahankan pola; uji hook/frame pertama. |
| 10 | **Komentar bernada bingung** | "Maksudnya apa?" | Masalah kejelasan (premis, siapa "kamu", tugas Panitia). | Satu pertanyaan utama yang bisa diucapkan dalam satu kalimat. |
| 11 | **Subscriber per 1.000 engaged views** | Rendah walau view tinggi | Video berhasil, tapi **janji channel** tidak terasa (penonton tak tahu apa yang akan datang). | Konsistensi bingkai Panitia/surat tugas. [HIPOTESIS] |
| 12 | **Views jauh > engaged views** | Banyak "putar sekilas" | Banyak yang melihat awal lalu pergi; atau banyak loop. | Lihat stayed-to-watch untuk memisahkan keduanya. |

**Memetakan detik drop ke baris naskah** (pakai data timing yang sudah ada di setiap episode):

```bash
# Ganti EP dan T (detik drop dari grafik retensi). Mencetak kata yang terucap ±2 dtk di sekitar T.
EP=07-belakangmu T=28 python3 -c "
import json,os; ep=os.environ['EP']; t=float(os.environ['T'])
w=json.load(open(f'episodes/{ep}/words.json'))['words']
print(' '.join(x['word'] for x in w if t-2<=x['start']<=t+2))"
```

### E. Data kita sekarang — distribusi vs. konten belum terpisah

Dari `docs/publish/performa.md` (screenshot user, dicek 2026-11-26) [TERVERIFIKASI]:
- 3 video tertua naik: Pengganti **1,3 rb**, Dino **1,1 rb**, Voyager **409** view.
- 7 video terbaru: **2–5 view**.
- Metrik Studio (shown in feed, stayed to watch, AVD, APV) **belum dicatat** untuk satu pun.

Penjelasan yang mungkin — semuanya [HIPOTESIS] (kode D = "dugaan", supaya tidak bentrok dengan ID H-xx di
`learning/hypotheses.md`), dan data pembeda yang dibutuhkan:

| Dugaan | Kalau benar, kita akan melihat… | Data pembeda |
|---|---|---|
| D1 Distribusi: 7 video terbaru hampir tidak ditampilkan | Shown in feed / trafik Shorts sangat kecil | Shown in feed per video |
| D2 Hook: ditampilkan tapi digeser | Shown in feed wajar, stayed to watch rendah | Stayed to watch vs. median |
| D3 Umur video: video lama sempat melewati "burst" | Grafik view harian video lama naik setelah beberapa hari | View per hari sejak unggah |
| D4 Campur tangan user (D-081; = H-01) | Video "tinggi" unggul di stayed **dan** APV, bukan cuma view | Metrik lengkap 10 video |
| D5 Jarak/ritme unggah (7 video berdekatan) | View rendah merata pada unggahan yang rapat | Tanggal & jam unggah |
| D6 Perubahan sistem (mis. dorongan orisinalitas Okt 2026, co-view Nov 2026) | Perubahan mendadak di semua video sekitar tanggal itu | Tanggal unggah vs. tanggal perubahan |

Catatan: D4 adalah alasan D-081, **tapi korelasinya belum memisahkan D1/D3/D5** — video "campur tangan tinggi"
juga yang tertua. [INTERPRETASI]

**Akibat takedown (D-082: video yang tidak naik sudah diturunkan, tersisa 3 hit):**
- Kalau video dihapus (bukan di-private), metrik per videonya kemungkinan tidak bisa dibuka lagi di Studio →
  Q-012 mungkin tidak terjawab untuk 7 video itu. [HIPOTESIS: cek di Studio; perilaku data video terhapus belum
  saya verifikasi ke dokumen resmi]
- Jadi pemisahan distribusi vs. konten harus dijawab dari **video berikutnya**: catat shown in feed + stayed to
  watch sejak hari-2.
- **Jangan unggah ulang** cerita yang sama dengan render yang sama/hampir sama: YouTube menyarankan tidak menghapus
  lalu mengunggah ulang Short (risiko spam) [RESMI-via-media: S7], dan Meta mengurangi distribusi duplikat
  [RESMI: S19]. Kalau cerita backlog ingin diangkat lagi, buat versi yang **berbeda nyata** (naskah, visual,
  struktur). [INTERPRETASI]

---

## Contoh

**Contoh 1 — membaca "Pengganti" (07-belakangmu) [TERVERIFIKASI: timing dari `words.json`]**
Struktur waktu nyata: kalimat pembuka selesai di dtk 3,6; aturan dunia (pengganti maju) dtk 4–17; Panitia masuk dtk
17; "gantungan namamu selalu kosong" dtk 26; hening 2,0 dtk sebelum foto lama (54→56); hening 2,5 dtk sebelum
"Lalu suatu malam" (67→70); hening 3,5 dtk sebelum adegan pagi (88→91); kalimat terakhir **mengulang kalimat
pertama** lalu membaliknya. Kalau metrik Studio-nya nanti tersedia, yang perlu dicek: (a) stayed to watch →
apakah kalimat 4 kata + "Kecuali kamu." cukup menahan; (b) dip di sekitar dtk 17 (lore Panitia masuk) atau tidak;
(c) spike/replay di 60–67 (reveal "kamu sendiri pengganti"); (d) karena ending menggemakan pembuka, apakah ada loop.
Ini **cara membaca**, bukan klaim bahwa itu yang terjadi.

**Contoh 2 — ilustrasi fiktif (BUKAN data kita), dua video serupa:**
Video A: shown in feed tinggi, stayed rendah, APV tinggi → hook gagal, cerita bagus bagi yang bertahan → ganti
frame/kalimat pertama. Video B: shown in feed hampir nol → tidak ada yang bisa disimpulkan tentang cerita.

**Contoh 3 — lintas platform:** satu master yang sama bisa punya skip rate Instagram (3 dtk) tinggi tapi stayed to
watch YouTube wajar. Definisi berbeda (jendela 3 dtk vs. "initial seconds" yang tidak dirinci) → **jangan
membandingkan angka mentah lintas platform**; bandingkan tren di platform yang sama. [INTERPRETASI]

---

## Kesalahan umum

1. Menyimpulkan "cerita gagal" dari view publik 2–5, padahal shown in feed belum dicek.
2. Membandingkan view sebelum dan sesudah 31-03-2025 (atau sebelum/sesudah co-view Nov 2026) seolah satuannya sama.
   YouTube menyarankan engaged views untuk perbandingan lintas periode. [RESMI-via-media: Sprout Social]
3. Memakai APV untuk menilai hook (APV hanya menghitung yang sudah bertahan).
4. Menjadikan benchmark blog (70%/80%) sebagai target wajib.
5. Mengejar loop dengan trik (ending terpotong, teks menggantung tanpa makna) → berisiko kepuasan rendah.
6. Menilai di hari pertama. Shorts bisa naik bertahap; kita catat hari-2 dan hari-7 (D-081).
7. Mengubah banyak hal sekaligus lalu mengklaim tahu penyebabnya (lihat modul 15).
8. Menghapus/mengunggah ulang video yang lemah.
9. Menganggap klaim "algoritma suka X" dari kreator/alat pihak ketiga sebagai aturan YouTube.
10. Lupa bahwa Short > 1 menit dengan klaim Content ID **diblokir**: musik pihak ketiga di episode 60–120 dtk
    berisiko besar. [RESMI]

---

## Teknik lanjutan

- **Median channel sebagai garis dasar.** Hitung median stayed-to-watch, APV, dan engaged views dari 10 Short
  terakhir; nilai video baru sebagai "di atas/di bawah median", bukan angka absolut. [INTERPRETASI, meniru logika S6]
- **Rasio engaged/views.** Engaged views ÷ views memberi gambaran berapa banyak "putar sekilas" + loop. Turun tajam
  = banyak yang pergi di detik awal. [INTERPRETASI]
- **Peta retensi × peta naskah.** Tumpuk grafik retensi dengan timestamp `words.json` dan daftar shot (`PLAN.md`):
  setiap dip punya tiga tersangka — kalimat, visual, atau audio (musik/SFX). [INTERPRETASI]
- **Analisis sumber trafik.** Kalau mayoritas trafik dari channel page/subscriptions, video belum "lepas" ke feed.
  [INTERPRETASI]
- **Uji hook di Instagram Trial Reels** (ditampilkan ke non-follower dulu) sebelum memutuskan pola hook — tetap satu
  master, packaging boleh beda (`docs/policy.md` D). [RESMI-via-media: fitur] [HIPOTESIS: kegunaannya bagi kita]
- **Desain loop yang jujur:** kalimat terakhir menggemakan kalimat pertama dengan arti baru (contoh Pengganti).
  Replay datang dari makna, bukan potongan paksa. [INTERPRETASI]
- **Durasi & monetisasi lintas platform:** TikTok Creator Rewards mensyaratkan > 1 menit [RESMI]; YouTube Short > 1
  menit rawan blokir bila ada klaim musik [RESMI]. Durasi 60–120 dtk kita aman **asal audio orisinal/berlisensi**.

---

## Kapan dipakai

- Setiap kali mengisi `docs/publish/performa.md` (hari-2 dan hari-7) dan menganalisisnya menurut
  `learning/performance-kb.md` — tabel §D adalah kamus untuk langkah "Di mana penonton pergi?" di sana.
- Bersama modul 05 (hook) saat merancang dtk 0–3: modul ini memberi tahu metrik mana yang akan menilainya.
- Saat menjawab Q-012 (distribusi vs. konten).
- Saat user bertanya "kenapa video ini nggak naik?".
- Saat merancang hook/ending dan ingin tahu metrik mana yang akan menilainya.
- Sebelum menulis aturan cerita baru: aturan hanya boleh lahir dari metrik yang sudah dibaca dengan urutan §D.

## Kapan JANGAN dipakai

- Untuk **menulis** cerita. Modul ini alat diagnosis, bukan pembuat cerita (D-081).
- Untuk menyimpulkan dari < 3 video atau dari view publik saja.
- Untuk membuat "formula algoritma". Bobot ranking tidak dipublikasikan; jangan pura-pura tahu.
- Untuk membandingkan angka mentah lintas platform atau lintas periode perubahan hitungan view.
- Untuk keputusan bisnis besar (monetisasi) tanpa cek ulang sumber resmi — kebijakan berubah.

---

## Sumber

Semua dicek **2026-11-26**. Isi diparafrasekan; tidak ada kutipan langsung. Tanda **†** = hanya terbaca lewat
cuplikan/ringkasan hasil pencarian, halaman tidak dibuka penuh (verifikasi ulang sebelum dipakai untuk keputusan).

| ID | Sumber | URL | Label | Catatan |
|---|---|---|---|---|
| S1 | YouTube Help — Understand your YouTube content performance | https://support.google.com/youtube/answer/12220281 | [RESMI] | Definisi views, engaged views, stayed to watch, AVD, APV, co-view (Nov 2026), YPP. Kata "swiped" tidak ada di halaman saat dicek. |
| S2 | YouTube Help — Get started creating YouTube Shorts | https://support.google.com/youtube/answer/10059070 | [RESMI] | Perubahan hitungan view 31-03-2025; engaged views; Shorts hingga 3 menit; tempat Shorts ditemukan. |
| S3 | YouTube Help — Understand three-minute YouTube Shorts | https://support.google.com/youtube/answer/15424877 | [RESMI] | 15-10-2024; blokir Content ID > 1 menit; musik Audio Library ≤ 90 dtk. |
| S4 | YouTube Help — How YouTube recommendations work | https://support.google.com/youtube/answer/16089387 | [RESMI] | Sinyal rekomendasi; feed Shorts dipersonalisasi; konten AI bisa direkomendasikan. |
| S5 | YouTube Official Blog — On YouTube's recommendation system (C. Goodrow, 15-09-2021) | https://blog.youtube/inside-youtube/on-youtubes-recommendation-system/ | [RESMI] | Klik, watch time, survei, share, like/dislike. Tidak khusus Shorts. |
| S6 | YouTube Help — Measure key moments for audience retention | https://support.google.com/youtube/answer/9314415 | [RESMI] | Intro/top moments/spikes/dips; bandingkan 10 video terbaru berdurasi serupa. Tidak menyebut Shorts. |
| S7 | TechCrunch — YouTube demystifies the Shorts algorithm (25-08-2023) | https://techcrunch.com/2023/08/25/youtube-demystifies-the-shorts-algorithm-views-and-answers-other-creator-questions/ | [RESMI-via-media] | Jawaban Todd Sherman: seed audience, tanpa panjang ideal, jangan hapus-unggah ulang. Definisi "view" di artikel ini **sudah usang** (sebelum 2025). |
| S8 | YouTube Official Blog — Rene's Top Five, 24-08-2023 | https://blog.youtube/culture-and-trends/renes-top-five-august-24-2023-edition/ | [RESMI] | Mengonfirmasi video Q&A Sherman (youtu.be/n3jsYK_-aRU). **Video aslinya belum saya tonton.** |
| S9 | 9to5Google — YouTube won't recommend unoriginal Shorts (02-10-2026), merujuk thread resmi "Prioritizing original content on Shorts" | https://9to5google.com/2026/10/02/youtube-wont-recommend-unoriginal-shorts/ · thread: https://support.google.com/youtube/thread/470890423 | [RESMI-via-media] | Isi thread resmi **tidak berhasil dimuat**; isi dari liputan. |
| S10† | YouTube Help — A/B test titles & thumbnails | https://support.google.com/youtube/answer/16391400 | [RESMI] | Shorts tidak bisa di-A/B test (dari cuplikan halaman via pencarian; halaman tidak dibuka penuh). |
| S11† | Search Engine Journal / Social Media Today — pembaruan "inauthentic content" YPP (Jul 2025) | https://searchenginejournal.com/youtube-targets-mass-produced-content-in-monetization-update/550337/ | [RESMI-via-media] | Halaman kebijakan resmi tidak saya buka. |
| S12† | Android Authority / PPC Land — co-view masuk view publik (Nov 2026) | https://androidauthority.com/youtube-co-views-on-tv-3736335 · https://ppc.land/youtube-adds-estimated-tv-co-viewers-to-public-view-counts/ | [RESMI-via-media] | Detail "hanya TV", tanggal 16-11-2026. Pokoknya dikonfirmasi S1. |
| S13 | TikTok Newsroom — How TikTok recommends videos #ForYou (18-06-2020) | https://newsroom.tiktok.com/en-us/how-tiktok-recommends-videos-for-you | [RESMI] | Tua (2020) tapi masih halaman resmi. Halaman Support terbaru meredirect dan **tidak terbaca**. |
| S14 | TikTok Newsroom — Introducing the new Creator Rewards Program (18-03-2024) | https://newsroom.tiktok.com/introducing-the-new-creator-rewards-program | [RESMI] | Syarat > 1 menit; faktor orisinalitas & durasi putar. |
| S15 | TikTok Ads Help — Creative best practices for performance ads (update Jun 2025) | https://ads.tiktok.com/help/article/creative-best-practices | [RESMI, konteks iklan] | Bukan panduan distribusi organik. |
| S16 | Instagram — Instagram Ranking Explained (A. Mosseri, 31-05-2023) | https://about.instagram.com/blog/announcements/instagram-ranking-explained | [RESMI] | Prediksi Reels; hal yang mengurangi visibilitas. |
| S17 | Meta for Developers — Instagram API updates (03-12-2025) | https://developers.facebook.com/blog/post/2025/12/03/instragram-api-updates/ | [RESMI] | Definisi Reels skip rate (3 dtk). |
| S18 | Instagram Creators — Rewarding original creators on Instagram (30-04-2026) | https://creators.instagram.com/blog/rewarding-original-creators-on-instagram | [RESMI] | Definisi orisinal; aggregator tidak direkomendasikan. |
| S19 | Facebook Creators — Combating unoriginal content (14-07-2025) | https://creators.facebook.com/blog/combating-unoriginal-content | [RESMI] | Duplikat, watermark, storytelling, video sangat pendek. |
| S20† | Social Media Today — Instagram officially expands Reels length to 3 minutes (Jan 2025) | https://www.socialmediatoday.com/news/instagram-officially-expands-reels-length-3-minutes/737766/ | [RESMI-via-media] | Pernyataan Mosseri; posting aslinya tidak saya buka. |
| S21† | TechCrunch — Instagram rolls out Trial Reels (10-12-2024) | https://techcrunch.com/2024/12/10/instagram-rolls-out-trial-reels-that-arent-shown-to-a-creators-followers | [RESMI-via-media] | |
| S22 | 1of10 — YouTube Shorts Analytics: The Metrics That Matter (12-09-2026) | https://1of10.com/blog/youtube-shorts-analytics/ | [BENCHMARK] | Tanpa metodologi; laporan kreator. |
| S23 | Berger, J. & Milkman, K. (2012). What Makes Online Content Viral? *Journal of Marketing Research* 49(2) | https://faculty.wharton.upenn.edu/wp-content/uploads/2011/11/Virality.pdf | [RISET] | Konten berita NYT, bukan video pendek. Dibaca via abstrak/ringkasan. |
| S24 | Data internal: `docs/publish/performa.md`, `episodes/*/words.json` | lokal | [TERVERIFIKASI] | 10 video publik; timing narasi. |
| S25† | Sprout Social Help — YouTube Shorts View Count Update (Mar 2025) | https://support.sproutsocial.com/hc/en-us/articles/35874991211533-YouTube-Shorts-View-Count-Update-March-2025 | [RESMI-via-media] | Saran memakai engaged views untuk perbandingan sebelum 31-03-2025. |

### Celah yang diketahui
- Definisi resmi **"Shown in feed"** belum ditemukan di Help Center.
- Isi thread resmi orisinalitas Shorts (Okt 2026) dan posting asli Mosseri (Reels 3 menit) belum terbaca langsung.
- Halaman Support TikTok terbaru tentang rekomendasi meredirect dan tidak terbaca; sumber TikTok resmi yang dipakai
  bertanggal 2020.
- Tidak ada dokumen resmi YouTube yang menjelaskan grafik retensi **khusus Shorts** (mis. kenapa bisa > 100%).
- Ketersediaan TikTok Creator Rewards & Instagram Trial Reels untuk akun Indonesia belum dicek.
- Metrik Studio 10 video kita belum dicatat → diagnosis §E belum bisa dijalankan.
