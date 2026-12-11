# 15 — Metodologi Riset Viral: belajar dari cerita orang tanpa menyalin

> Modul Story Intelligence System · ditulis 2026-11-26 · sumber web dicek **2026-11-26**.
> Status: **masukan riset, bukan keputusan.** Template analisis: `analyses/_TEMPLATE.md`. Loop data channel:
> `learning/performance-kb.md` + `learning/hypotheses.md`. Skill pelaksana: `story-research`.

**Label:** [RESMI] dokumen resmi platform · [RESMI-via-media] · [TERVERIFIKASI] dilihat/diukur langsung · [RISET]
penelitian · [BENCHMARK] angka industri · [INTERPRETASI] tafsiran · [HIPOTESIS] belum diuji.

---

## Definisi

**Riset viral** = proses sistematis untuk menjawab satu pertanyaan sempit ("bagaimana horror-lite 60 dtk menahan
penonton tanpa jumpscare?") dengan:
1. **sampel** video yang dipilih dengan aturan, termasuk yang **gagal**;
2. **analisis 12 titik** yang sama untuk setiap video;
3. **pencatatan performa yang jujur** (hanya angka yang terlihat, dengan tanggal dan sumber);
4. **pemisahan lapisan bukti**: fakta terverifikasi / riset / interpretasi / hipotesis;
5. **ekstraksi pola** (mekanisme), bukan konten;
6. **uji kecil di channel sendiri** sebelum pola jadi aturan.

Yang **bukan** riset viral: menonton video yang lagi ramai lalu menulis "kita bikin yang kayak gini".

---

## Prinsip inti

1. **Pertanyaan dulu, video kemudian.** Tanpa pertanyaan, kita hanya mengumpulkan yang kebetulan lewat di feed.
2. **Pola, bukan konten.** Yang diambil: mekanisme (cara membuka pertanyaan, cara menunda jawaban). Yang dilarang:
   naskah, karakter, adegan, kalimat, atau premis spesifik kreator lain (`story-research` SKILL; CLAUDE.md
   "orisinal"). Platform juga makin keras pada konten tidak orisinal (modul 03 §A). [RESMI]
3. **Sampel harus berisi kegagalan.** Video viral tanpa pembanding = survivorship bias.
4. **Angka publik itu sempit dan berubah definisi.** View publik YouTube menghitung putar ulang (sejak 31-03-2025)
   dan co-view TV (sejak Nov 2026); retensi dan stayed-to-watch orang lain **tidak terlihat**. [RESMI]
5. **Kesuksesan sebagian tidak bisa diprediksi.** Dalam eksperimen pasar musik buatan (14.341 peserta), pengaruh
   sosial membuat hasil makin timpang dan makin tak terduga; lagu terbaik jarang gagal total, yang terburuk jarang
   sukses, tapi **apa pun di antaranya mungkin**. [RISET: Salganik, Dodds & Watts 2006] → satu video viral bukan bukti
   formula.
6. **Korelasi ≠ sebab.** Ciri yang sering muncul di video viral bisa juga muncul di ribuan video yang tidak viral.
7. **Aturan lahir dari channel kita sendiri, bertahap:** hipotesis → pola awal (≥ 3 video konsisten) → aturan
   (≥ 5 video + disetujui user) (`learning/performance-kb.md`).

---

## Penjelasan psikologis — kenapa kita mudah tertipu

| Bias | Gejala di riset viral | Penangkal |
|---|---|---|
| **Survivorship bias** | "Semua video viral membuka dengan teks besar" — padahal yang gagal juga begitu, tapi tak terlihat | Ambil video gagal dari kreator yang sama |
| **Bias seleksi feed** | Feed menunjukkan yang dipersonalisasi untukmu, bukan populasi | Catat cara menemukan video; campur pencarian, halaman kreator, feed |
| **Narrative fallacy / hindsight** | Setelah tahu viral, semua detail terasa "jenius" | Tulis prediksi sebelum melihat angka (lihat §Teknik lanjutan) |
| **Confirmation bias** | Hanya mencatat yang mendukung ide kita | Kolom wajib "bukti yang membantah" |
| **Base rate neglect** | Lupa bahwa kebanyakan Shorts mendapat sedikit view | Bandingkan dengan median kreator, bukan dengan nol |
| **Regression to the mean** | Video setelah hit lebih rendah → dianggap "formula rusak" | Nilai terhadap median, bukan terhadap hit |
| **Halo kreator** | Kreator besar = view besar, apa pun ceritanya | Pakai **rasio outlier** (view ÷ median kreator) |
| **Efek perubahan metrik** | Membandingkan view 2024 dengan view 2026 | Bandingkan hanya dalam periode definisi yang sama |

[INTERPRETASI untuk tabel; dasar riset untuk unpredictability: Salganik dkk. 2006]

---

## Penerapan praktis

### A. Sampling

1. **Rumuskan pertanyaan sempit.** Contoh: "Bagaimana cerita orang kedua 60–120 dtk membuat twist gelap terasa
   adil?"
2. **Tentukan strata** (minimal tulis di catatan riset):
   - platform (YouTube Shorts / TikTok / Reels / Facebook Reels);
   - bahasa (Indonesia vs. global);
   - format (animasi vs. live action vs. narasi + gambar);
   - mesin cerita / genre (modul 04);
   - ukuran kreator (pita subscriber, kasar);
   - umur video (utamakan ≤ 12 bulan, karena definisi metrik & sistem rekomendasi berubah).
3. **Jumlah per pertanyaan:** 6–10 video "outlier" + **3–5 pembanding gagal**. Ini riset kualitatif; jumlahnya untuk
   melihat pola, bukan statistik. [INTERPRETASI]
4. **Pembanding gagal dari kreator yang sama** (desain berpasangan): untuk tiap video outlier, ambil 1 video kreator
   yang sama, periode berdekatan, durasi/format mirip, dengan view **di bawah median kreator**. Audiens kreator jadi
   konstan; yang berbeda lebih mungkin ceritanya. [INTERPRETASI]
5. **Rasio outlier:** view video ÷ median view ±10 video terakhir kreator (angka publik). Rasio ≥ 3 = outlier
   kandidat. Catat bahwa ini memakai view publik yang termasuk replay/co-view. [INTERPRETASI: ambang]
6. **Catat cara menemukan** (pencarian kata kunci X, halaman kreator, feed akun Y). Ini menjelaskan bias sampel.
7. **Jangan** mengumpulkan data pribadi penonton (nama komentator, profil) ke dokumen; kutip pola komentar secara
   anonim.

### B. Template analisis 12 titik

Salin `analyses/_TEMPLATE.md`. Ringkasan pertanyaan per titik:

| # | Titik | Pertanyaan kunci | Bukti yang dicatat |
|---|---|---|---|
| 1 | **Opening hook** | Apa yang terlihat & terdengar di dtk 0–1 dan 1–3? Kapan premis pertama terbaca? | timestamp, deskripsi visual/audio, kalimat pertama (parafrase) |
| 2 | **Premis** | Bisa diucapkan dalam satu kalimat? Apa yang aneh/berisiko? | satu kalimat |
| 3 | **Struktur** | Beat apa saja, di detik berapa? Mesin/struktur mana (modul 04)? | tabel beat + detik |
| 4 | **Konflik** | Siapa/apa melawan apa? Taruhannya apa bagi "aku/kamu"? | |
| 5 | **Eskalasi** | Apakah tiap ketukan lebih besar? Di mana datar? | |
| 6 | **Mekanisme penasaran** | Pertanyaan apa dibuka, kapan, kapan dijawab? Ada pertanyaan baru di tengah? | detik buka → detik jawab |
| 7 | **Mekanisme emosi** | Emosi apa, arousal tinggi/rendah? Momen emosi di detik berapa? | |
| 8 | **Twist/payoff** | Apa yang berubah artinya? Ditanam di mana? Adil? | detik tanam → detik tuai |
| 9 | **Ending** | Kalimat/gambar terakhir? Menyambung ke awal (loop)? CTA? | |
| 10 | **Kenapa terus menonton** | Alasan bertahan per bagian (bukan "karena bagus") | [INTERPRETASI] |
| 11 | **Kenapa layak dibagikan** | Identitas, emosi tinggi, kalimat yang ingin dikutip, "ini kamu banget" | [INTERPRETASI]; Berger & Milkman 2012 sebagai lensa |
| 12 | **Belajar tanpa menyalin** | Mekanisme → prinsip → versi di dunia Panitia; garis merah apa | lihat §G |

### C. Mencatat performa yang teramati — jujur

**Aturan emas:** catat **persis string yang tampil** ("1,3 rb", "12K"), **tanggal & jam dicek**, **dari mana** (web/
aplikasi, login/tidak), dan **biarkan kosong** yang tidak terlihat. Jangan pernah mengonversi "1,3 rb" menjadi
"1.300" seolah presisi, jangan menebak retensi orang lain, jangan menyalin angka dari blog sebagai angka video itu.

| Platform | Biasanya terlihat publik | TIDAK terlihat (jangan ditebak) |
|---|---|---|
| YouTube Shorts | view (termasuk replay sejak 31-03-2025; co-view TV sejak Nov 2026 [RESMI]); like (bila ditampilkan); jumlah komentar; tanggal unggah (di panel deskripsi); subscriber kreator — **disingkat** untuk channel besar [RESMI] | engaged views, stayed to watch, AVD, APV, retensi, sumber trafik, share, pendapatan |
| TikTok | view, like, komentar, simpan, share (umumnya tampil di video) | waktu tonton rata-rata, % tonton penuh, sumber trafik |
| Instagram Reels | view/plays (di grid/reel), like (bisa disembunyikan), komentar; share kadang tampil | skip rate, retensi, sumber |
| Facebook Reels | bervariasi per tampilan | hampir semua metrik internal |

Kolom "biasanya terlihat" adalah [INTERPRETASI] dari tampilan umum — **selalu cek ulang saat mencatat**; tampilan
bisa berbeda per negara, versi aplikasi, dan pengaturan kreator.

**Sumber angka yang sah (urut dari terbaik):**
1. dilihat langsung oleh kita, dengan tanggal-jam (dan screenshot pribadi bila perlu, tidak diunggah);
2. pernyataan kreator sendiri (tulis "klaim kreator");
3. liputan media/alat pihak ketiga (tulis nama alat + tanggal; [BENCHMARK]/sekunder).

Untuk channel **kita**: sumbernya YouTube Studio, format input `learning/performance-kb.md` §1.

### D. Memisahkan lapisan bukti

| Lapisan | Arti | Contoh kalimat di analisis |
|---|---|---|
| **Fakta terverifikasi** [TERVERIFIKASI] | Dilihat/diukur langsung, bisa dicek ulang orang lain | "Di dtk 0–1 tampil teks merah satu kata + bunyi stempel." |
| **Resmi** [RESMI] | Dokumen platform | "View Shorts dihitung saat mulai putar/putar ulang (Help 10059070)." |
| **Riset** [RISET] | Penelitian bersumber | "Emosi arousal tinggi lebih sering dibagikan (Berger & Milkman 2012)." |
| **Benchmark** [BENCHMARK] | Angka industri tanpa metodologi kuat | "Blog X menyebut 70–80% viewed-vs-swiped sebagai 'bagus'." |
| **Interpretasi** [INTERPRETASI] | Tafsiran kita atas fakta | "Satu kata merah kemungkinan terbaca < 1 dtk sehingga premis cepat ditangkap." |
| **Hipotesis** [HIPOTESIS] | Klaim yang bisa diuji di channel kita | "Jika episode dibuka satu kata + stempel, stayed to watch naik dibanding pembuka kalimat narasi." |

Aturan menulis: **satu kalimat = satu label**. Kalimat campuran ("teks merah, makanya viral") dipecah: fakta di satu
kalimat, tafsiran di kalimat lain. Niat kreator **tidak pernah** jadi fakta ("kreator sengaja…" → hanya bila
kreator menyatakannya; kalau tidak, [INTERPRETASI]).

### E. Korelasi vs. sebab — daftar pengganggu

Sebelum menulis "X membuat video viral", periksa:
- **Audiens kreator** (subscriber, konsistensi niche) — kontrol dengan rasio outlier dan pembanding kreator sama.
- **Waktu & tren** (topik musiman, audio tren, berita).
- **Distribusi lain** (dipromosikan berbayar, dibagikan akun besar, re-upload di platform lain).
- **Kausalitas terbalik** (komentar banyak karena view banyak, bukan sebaliknya).
- **Perubahan platform** (hitungan view Mar 2025; co-view Nov 2026; dorongan orisinalitas Okt 2026 di YouTube, Apr
  2026 di Instagram). [RESMI]
- **Variabel tersembunyi** (kualitas animasi, suara, musik) yang berubah bersamaan dengan variabel yang kita amati.

Kalau tidak bisa menyingkirkan pengganggu → tulis sebagai **[HIPOTESIS]** dan uji di channel kita (§F).

### F. Eksperimen kecil di channel kita

**Kendala nyata:**
- YouTube **tidak** menyediakan A/B test judul/thumbnail untuk Shorts. [RESMI]
- Mengunggah video yang sama dua kali **dilarang** di proyek ini (risiko spam/duplikat; modul 03). [RESMI-via-media +
  RESMI Meta]
- Setiap episode adalah cerita berbeda → kualitas cerita selalu ikut berubah.

**Desain yang mungkin: pasangan + replikasi.**
1. **Tulis hipotesis dulu** di `learning/hypotheses.md` (ID H-xx), lengkap dengan prediksi arah dan metrik yang
   akan menilainya (mis. "stayed to watch naik").
2. **Satu variabel per pasangan.** Dua episode dengan kualitas cerita setara (keduanya lolos G4 user), genre/mesin
   mirip, durasi ±15 dtk, **berbeda hanya pada satu hal** yang diuji.
3. **Variabel kandidat** (urut dari paling mudah dikontrol):
   - bentuk frame pertama (teks satu kata vs. aksi karakter);
   - bentuk kalimat pertama (pernyataan vs. pertanyaan; lihat H-02);
   - bentuk judul (pernyataan vs. pertanyaan);
   - kepadatan 8 dtk pertama (≤ 13 kata vs. ≥ 16 kata; hipotesis dari modul 13);
   - jenis ending (gema pembuka vs. fakta baru);
   - durasi (±70 dtk vs. ±110 dtk).
4. **Jarak unggah:** ikuti ritme D-081 (2–3 video/minggu, berjarak). Untuk pasangan eksperimen: jarak ≥ 48 jam,
   jam unggah sama, tanpa mengubah judul/cover setelah unggah. [HIPOTESIS: 48 jam cukup memisahkan data hari-2]
5. **Metrik:** hari-2 dan hari-7 (D-081) — shown in feed, stayed to watch, engaged views, AVD, APV, titik dip
   retensi, like/komentar/share, subscriber didapat. Format `learning/performance-kb.md` §1.
6. **Aturan keputusan (ditulis sebelum unggah):**
   - satu pasangan = **sinyal**, bukan kesimpulan;
   - ≥ 3 pasangan searah = **pola awal**;
   - ≥ 5 video + tidak ada bukti kuat yang membantah + **persetujuan user** = **aturan** (`decisions.md`).
7. **Kalau distribusi nol** (shown in feed sangat kecil di kedua video) → pasangan **batal**, bukan "seri".
8. **Eksperimen lintas platform gratis:** master yang sama di 4 platform. Gagal di semua → kemungkinan cerita/hook;
   gagal hanya di satu → kemungkinan distribusi/audiens platform itu. [INTERPRETASI] Instagram **Trial Reels** (diuji ke
   non-follower dulu) bisa dipakai untuk menguji hook tanpa mengganggu follower. [RESMI-via-media: fitur]

### G. Belajar tanpa menyalin — tangga abstraksi

| Tingkat | Contoh dari video referensi | Boleh diambil? |
|---|---|---|
| **Permukaan** | kalimat, lelucon, karakter, adegan, premis spesifik, desain visual | **Tidak** |
| **Perangkat (device)** | "pengecualian di kalimat pertama" (*semua orang X, kecuali kamu*) | Ya, sebagai bentuk umum |
| **Prinsip** | "aturan dunia + satu pengecualian personal = pertanyaan instan" | Ya |
| **Versi kita** | diturunkan ulang dari dunia Panitia, surat tugas, "kamu" | Wajib orisinal |

**Uji kedekatan:** kalau penonton yang pernah melihat video referensi akan berkata "ini video itu, cuma ada
Panitianya" → terlalu dekat, ulang dari tingkat prinsip. Jangan menyebut nama kanal referensi di konten kita.
Maksimal satu kutipan < 15 kata per analisis, dengan atribusi. **Jangan mengunduh** video orang lain untuk riset;
tonton dan catat. (Mengunduh file butuh izin eksplisit user per aturan sesi.)

---

## Contoh

**Contoh 1 — template diterapkan pada episode kita sendiri (07-belakangmu "Pengganti")**

- **OBSERVED PERFORMANCE:** "1,3 rb" view · tanggal dicek 2026-11-26 · sumber angka: screenshot channel dari user,
  dicatat di `docs/publish/performa.md` · metrik Studio: belum dicatat. [TERVERIFIKASI]
- **1 Hook:** dtk 0,1–3,6 "Semua orang punya pengganti. Kecuali kamu." (4 + 2 kata). [TERVERIFIKASI: `words.json`]
- **2 Premis:** setiap orang punya pengganti yang siap maju; cuma kamu yang tidak.
- **6 Penasaran:** pertanyaan "kenapa kamu tidak punya pengganti?" dibuka dtk 3, dijawab dtk 63–67 ("karena kamu
  sendiri pengganti"). [TERVERIFIKASI: timing] [INTERPRETASI: itu pertanyaan utamanya]
- **8 Twist:** foto lama (dtk 56–62) = tanam visual; tuai dtk 63–67; twist kedua (adik berdiri di belakangmu) dtk
  70–84.
- **9 Ending:** gema kalimat pembuka + "Dan kali ini… kamu yang memilih." [TERVERIFIKASI]
- **10 Kenapa terus:** [INTERPRETASI] pertanyaan dibuka di 3 dtk dan baru dijawab di menit pertama; tiap ±10 dtk ada
  detail beban anak sulung yang konkret (listrik, rapor).
- **11 Kenapa dibagikan:** [INTERPRETASI] identitas "anak sulung/tulang punggung" yang mudah ditandai ke orang lain.
- **12 Pelajaran:** [HIPOTESIS] "aturan dunia + pengecualian personal" sebagai mesin hook; ending gema. Status: n = 1,
  belum pola. Sejalan dengan H-03 (mesin emotional/existential POV) di `learning/hypotheses.md`.
- **Keterbatasan:** campur tangan user tinggi, video tertua, distribusi belum diukur (modul 03 §E).

**Contoh 2 — pencatatan performa video orang lain (format, angka sengaja kosong)**

```
OBSERVED PERFORMANCE: view "____" · like "____" · komentar "____"
tanggal dicek: 2026-__-__ __:__ WIB · dicek dari: aplikasi YouTube Android, login
sumber angka: dilihat langsung di halaman video
tidak terlihat: retensi, stayed to watch, share → tidak diisi
rasio outlier: view ÷ median 10 video terakhir kreator = ____ (view publik, termasuk replay)
```

**Contoh 3 — kalimat yang salah vs. benar**
- Salah: "Video ini viral karena hook-nya pakai teks besar." (campur fakta + sebab tanpa bukti)
- Benar: "Video membuka dengan teks besar satu kata di dtk 0–1. [TERVERIFIKASI] Teks besar mungkin membantu premis
  terbaca cepat. [INTERPRETASI] Dua pembanding gagal dari kreator yang sama juga memakai teks besar, jadi teks besar
  saja tidak menjelaskan perbedaannya. [TERVERIFIKASI]"

---

## Kesalahan umum

1. Hanya menganalisis video viral (tanpa pembanding gagal).
2. Mengambil premis/adegan/kalimat lalu "mengganti kostum" jadi Panitia.
3. Menulis angka yang tidak terlihat (retensi, "watch time 80%") untuk video orang lain.
4. Mengutip angka blog sebagai angka platform.
5. Mengklaim niat kreator ("dia sengaja…") tanpa pernyataan kreator.
6. Membandingkan view lintas periode perubahan definisi view.
7. Menyimpulkan dari satu video, termasuk video sendiri.
8. Mengubah dua variabel sekaligus di eksperimen (judul + hook + durasi) lalu menyimpulkan penyebabnya.
9. Menghapus & mengunggah ulang untuk "mengetes ulang".
10. Menganggap pola dari kreator besar berlaku untuk channel kecil yang belum punya distribusi.
11. Menyimpan rekaman/unduhan video orang lain di repo.
12. Membiarkan hasil riset langsung jadi aturan tanpa melewati user (hasil riset = masukan).

---

## Teknik lanjutan

- **Prediksi buta.** Tonton video tanpa melihat angkanya; tulis prediksi (outlier / biasa / gagal) dan alasannya;
  baru lihat angka. Persentase tebakan benar = kalibrasi intuisi kita. Kalau intuisi tidak lebih baik dari tebakan
  acak, jangan terlalu percaya analisis "kenapa viral". [INTERPRETASI]
- **Coding sheet.** Untuk ≥ 10 video, ubah 12 titik jadi kolom kategorik (jenis hook, detik pertanyaan dibuka, jenis
  ending, emosi utama). Bandingkan frekuensi di kelompok outlier vs. pembanding. Fitur yang sama seringnya di kedua
  kelompok **bukan** pembeda.
- **Dua penilai.** Minta user menilai 3–5 video dengan sheet yang sama tanpa melihat isian Claude; titik yang tidak
  disepakati = definisi kategorinya belum jelas.
- **Syarat masuk pattern-library:** pola terlihat di ≥ 3 video dari ≥ 2 kreator berbeda, **dan** sudah dicari contoh
  yang membantah. Tulis kapan dipakai + risikonya (format `story-research`).
- **Pra-registrasi ringan.** Sebelum unggah, tulis di `hypotheses.md`: hipotesis, metrik, ambang "berhasil", dan
  kapan dibaca (hari-2/hari-7). Ini mencegah kita memilih metrik setelah melihat hasil.
- **Kriteria hentikan.** Kalau 3 pasangan berturut-turut tidak menunjukkan arah yang konsisten, hipotesis
  diturunkan statusnya; jangan diuji terus sampai "berhasil".
- **Pisahkan kualitas eksekusi.** Catat skor `engine/scoring.md` episode saat eksperimen; pasangan dengan selisih
  skor besar tidak dibandingkan.

---

## Kapan dipakai

- Sebelum ideation untuk genre/mesin yang belum pernah kita kerjakan (`story-research`).
- Saat user memberi video/kreator acuan.
- Saat mengisi `analyses/` (selalu lewat `_TEMPLATE.md`).
- Saat merancang eksperimen channel dan menulis hipotesis baru di `learning/hypotheses.md`.
- Saat mengevaluasi klaim "algoritma suka X" dari internet.

## Kapan JANGAN dipakai

- Untuk menyalin atau "mengadaptasi dekat" video orang lain.
- Sebagai pengganti premis dari user (D-081 G1): riset memberi bahan, bukan menggantikan selera user.
- Untuk menjustifikasi keputusan yang sudah diambil (riset dicari setelah keputusan = confirmation bias).
- Saat pertanyaannya bukan soal cerita (mis. kebijakan monetisasi): itu butuh sumber resmi langsung (modul 03,
  `docs/policy.md`), bukan analisis video.
- Untuk menghasilkan "aturan" dari < 3 video.

---

## Sumber

Tanda **†** = hanya terbaca lewat cuplikan/ringkasan hasil pencarian, halaman tidak dibuka penuh.

| ID | Sumber | URL / lokasi | Tanggal cek | Label | Catatan |
|---|---|---|---|---|---|
| R1† | Salganik, M. J., Dodds, P. S., & Watts, D. J. (2006). Experimental Study of Inequality and Unpredictability in an Artificial Cultural Market. *Science* 311, 854–856 | https://pdodds.w3.uvm.edu/research/papers/years/2006/salganik2006a.pdf | 2026-11-26 | [RISET] | Dibaca via abstrak/ringkasan: 14.341 peserta; pengaruh sosial menaikkan ketimpangan & ketidakpastian. |
| R2† | Berger, J. & Milkman, K. L. (2012). What Makes Online Content Viral? *Journal of Marketing Research* 49(2), 192–205 | https://faculty.wharton.upenn.edu/wp-content/uploads/2011/11/Virality.pdf | 2026-11-26 | [RISET] | Artikel berita NYT + eksperimen; bukan video pendek. Dibaca via abstrak/ringkasan. |
| R3 | YouTube Help — Get started creating YouTube Shorts | https://support.google.com/youtube/answer/10059070 | 2026-11-26 | [RESMI] | View = mulai putar/putar ulang sejak 31-03-2025. |
| R4 | YouTube Help — Understand your YouTube content performance | https://support.google.com/youtube/answer/12220281 | 2026-11-26 | [RESMI] | Co-view di view publik sejak Nov 2026; definisi engaged views/stayed to watch. |
| R5† | YouTube Help — A/B test titles & thumbnails | https://support.google.com/youtube/answer/16391400 | 2026-11-26 | [RESMI] | Shorts tidak bisa di-A/B test (dari cuplikan halaman via pencarian). |
| R6† | YouTube Help — Check your YouTube subscriber count | https://support.google.com/youtube/answer/6051134 | 2026-11-26 | [RESMI] | Jumlah subscriber publik disingkat (dari cuplikan halaman via pencarian). |
| R7 | TechCrunch — YouTube demystifies the Shorts algorithm (25-08-2023) | https://techcrunch.com/2023/08/25/youtube-demystifies-the-shorts-algorithm-views-and-answers-other-creator-questions/ | 2026-11-26 | [RESMI-via-media] | Jangan hapus & unggah ulang Short. |
| R8 | Facebook Creators — Combating unoriginal content (14-07-2025) | https://creators.facebook.com/blog/combating-unoriginal-content | 2026-11-26 | [RESMI] | Duplikat dikurangi penyebarannya. |
| R9 | Instagram Creators — Rewarding original creators on Instagram (30-04-2026) | https://creators.instagram.com/blog/rewarding-original-creators-on-instagram | 2026-11-26 | [RESMI] | Definisi orisinal. |
| R10† | TechCrunch — Instagram rolls out Trial Reels (10-12-2024) | https://techcrunch.com/2024/12/10/instagram-rolls-out-trial-reels-that-arent-shown-to-a-creators-followers | 2026-11-26 | [RESMI-via-media] | Fitur uji ke non-follower. |
| R11 | Data internal: `docs/publish/performa.md`, `episodes/07-belakangmu/words.json`, `learning/performance-kb.md`, `learning/hypotheses.md` | lokal | 2026-11-26 | [TERVERIFIKASI] | Contoh 1; ambang pola/aturan. |
| R12 | `.claude/skills/story-research/SKILL.md` | lokal | 2026-11-26 | aturan proyek | Larangan menyalin, label klaim, format pola. |

### Celah yang diketahui
- Tampilan metrik publik per platform (tabel §C) berbasis pengamatan umum, belum diverifikasi ke dokumen resmi tiap
  platform — wajib dicek saat mencatat.
- Belum ada riset akademik tentang faktor viral **video pendek animasi berbahasa Indonesia**; R2 meneliti artikel
  berita.
- Ambang "rasio outlier ≥ 3" dan "jarak ≥ 48 jam" adalah heuristik kita, belum diuji.
- Ukuran sampel 6–10 + 3–5 pembanding adalah pragmatis, bukan hasil perhitungan statistik.
