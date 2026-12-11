# VIRAL_VIDEO_PLAYBOOK — pola, workflow, checklist, standar kualitas (benchmark viral-01)

> **Status: referensi resmi `/story` dan produksi (D-109, 2026-12-07).** Checklist §8 dan standar §9 dipakai di tiap
> episode baru. Konflik ⚠ diputuskan di D-110; format paket cerita = brief D-111. Ringkasan pola dari 3 analisis mendalam + cara memakainya di produksi.
> Aturan baru hanya lahir lewat `../learning/performance-kb.md`: pola awal butuh ≥ 3 video kita, aturan butuh ≥ 5 video
> dan persetujuan user.
>
> | Kode | Video | Durasi | Analisis |
> |---|---|---|---|
> | V1 | "Kenapa Bapaknya Nggak Bolehin Dia Nyalain Hazard Pas Hujan?" | 120,8 dtk | `../analyses/2026-12-07-hazard-hujan.md` |
> | V2 | "Kenapa Petani Ini Nabur Garam Dapur di Kebun Kelapanya?" | 111,2 dtk | `../analyses/2026-12-07-garam-kelapa.md` |
> | V3 | "Rumahmu Mendadak Ditawar Dua Miliar… Sebelum Tengah Malam" | 55,0 dtk | `../analyses/2026-12-07-rumah-dua-miliar.md` |
>
> Pasangan: `VIDEO_STYLE_GUIDE.md` (visual/editing/suara) · `STORY_DIRECTOR.md` (template cerita).

---

## 1. Sampel & batas metode
- **Bahan:** 3 Shorts 720×1280 dari user (V1/V2 30 fps, V3 60 fps). Disimpan di `references/viral-01/` (gitignored).
- **Pengukuran:**
  - transkrip Whisper, dengan ejaan dikoreksi dari caption di layar;
  - deteksi potongan (scdet) yang diverifikasi frame per frame;
  - estimasi gerak kamera (block matching / phase correlation);
  - loudness EBU R128;
  - analisis spektrum untuk audio.
- **Tidak bisa dipastikan:**
  - angka view: dari user, tidak terlihat di file;
  - kreator dan platform asli;
  - grafik retensi: tidak ada, jadi semua "titik rawan skip" adalah [INTERPRETASI];
  - audio, karena tidak didengar langsung: jenis musik, instrumen, apakah suara AI, gender narator;
  - nama font;
  - cara animasi dibuat.
- **1 juta view ≠ sempurna.** Tiap analisis punya daftar kelemahan, dan kelemahan itu dipakai sebagai cek
  (`STORY_DIRECTOR.md` §11).
- **n = 3.** Pola di bawah adalah pola sampel, belum hukum.

## 2. Tabel perbandingan
| Aspek | V1 hazard | V2 garam kelapa | V3 rumah dua miliar |
|---|---|---|---|
| **Hook** | H-KILAS: kilas maju ke konflik (semua menyalakan hazard, bapak mematikan milik anaknya); premis terbaca 6,8 dtk | H-AKSI: perilaku janggal sudah terjadi di frame 0 + penguat takaran + kamera mundur; premis 3,7 dtk | H-DATANG: orang asing menunggu "kamu" dengan tawaran tunai; premis 3,6 dtk |
| **Struktur** | "kenapa" + demonstrasi: kilas maju → mundur → menyusul → siklus ×3 → reveal 61% → reversal → klimaks → hening → paradoks | misteri tertutup: pengamat skeptis → penyelidikan ×3 → bukti salah ×3 → pembalikan 59% → tanya → sains → punchline callback | eskalasi aturan: jangkar nilai → tawaran ×5 → tenggat → pivot 59–62% → penentang 78% → pilihan |
| **Gaya visual** | 3D low-poly + tokoh chibi wajah datar; hujan berlapis; color script cuaca | 3D low-poly + tokoh kartu 2D kaki lidi; kabut, cahaya volumetrik | ilustrasi 2D komik; HUD papan + jam; senja → malam |
| **Ritme editing** | 65 shot · median 1,50 dtk · kamera bergerak 56% · hard cut 63 | 33 shot · median 3,03 dtk · kamera bergerak 88% (merayap) · 14 dip-to-black | 24 shot · median 1,72 dtk · kamera bergerak 78% · hard cut 22 + split |
| **Narasi** | orang ketiga, tokoh bernama; 1,95 kata/dtk; 25 jeda > 0,5 dtk | orang ketiga, tokoh bernama; 2,12 kata/dtk (2,82 bersih) | **orang kedua "kamu"**; 2,74 kata/dtk; 0 jeda > 0,5 dtk; kemungkinan ada suara tokoh berbeda |
| **Kepadatan info** | rendah–sedang: 1 aturan keselamatan + kredensial; sisanya kejadian | sedang–tinggi: 7 langkah sebab-akibat, 1 istilah, 1 angka, 1 otoritas | tinggi secara visual: caption 3,6 kata + HUD + jam + 5 warna dialog → ±1 kebaruan / 0,7 dtk |
| **Teknik retensi** | jam dashboard sebagai bab; tombol = meteran konflik; pertanyaan penonton diucapkan tokoh; ancaman simetris; pakai ulang shot hook | tangga penyelidikan; bukti salah berlapis; belah dua warna; hadiah kecil cepat + hadiah besar lambat | jangkar nilai; meteran naik di kata angka; jam real-time; asimetri informasi; suara penentang |
| **Ending** | E-PARADOKS (lampu untuk terlihat justru menyembunyikan); hening 1,3 dtk sebelumnya | E-CALLBACK + E-BOOKEND (nama sebagai kata terakhir) | E-PILIHAN (dua masa depan) |
| **CTA** | tidak ada | tidak ada | "komen A atau B" (lisan + banner + split-screen) |
| Caption | Spek S: 1,74 kata, karaoke kuning, ±65% | Spek S: 1,83 kata, karaoke kuning, pop overshoot, ±67% | Spek D: KAPITAL 3,6 kata, sorot info baru 33%, warna per penutur, ±72% |
| Audio | bed + ambience hujan per sudut pandang; motif tik hazard di akhir; −16,1 LUFS | bed kontinu dengan cue malam; SFX diegetik; −15,5 LUFS | tanpa bed kontinu terbukti; SFX per segmen; −15,0 LUFS |
| Belokan besar | 61% | 59% | 59–62% |

## 3. Jawaban tujuh pertanyaan

1. **Apa yang selalu sama?**
   - Frame 0 langsung aksi.
   - Satu pertanyaan besar yang ditahan, dengan belokan di ±60%.
   - Satu meteran/prop persisten.
   - Penanda waktu diegetik.
   - Setting sehari-hari Indonesia yang sangat spesifik.
   - Tokoh sederhana di dunia yang detail.
   - Caption putih + kuning dengan outline tebal di ±2/3 tinggi layar.
   - Potongan mendahului kata 2–5 frame.
   - Kamera hampir selalu bergerak.
   - Mix −15/−16 LUFS yang rata, tanpa hentakan.
   - Kata terakhir yang diucapkan = kunci.
2. **Apa yang berbeda?**
   - Sudut pandang (orang ketiga vs "kamu").
   - Durasi (±2 mnt vs 55 dtk) dan kecepatan bicara (1,95–2,12 vs 2,74 kata/dtk).
   - Look (3D low-poly vs 2D komik).
   - Gaya caption (karaoke vs sorot info baru).
   - Audio (bed kontinu vs tersegmen).
   - Bahasa transisi (hard cut vs dip-to-black).
   - Ending (dijawab vs terbuka).
3. **Pola visual konsisten?** Ya: §0.1 `VIDEO_STYLE_GUIDE.md`. Yang paling kuat adalah **"meteran persisten + penanda
   waktu"**, **"warna = status"**, dan **"informasi kunci tidak pernah tertutup caption"**.
4. **Pola storytelling konsisten?** Ya: misteri "kenapa" yang adil (ditanam ≥ 2×), keraguan penonton diucapkan
   tokoh, show sebelum tell, belokan di ±60%, dan pertanyaan kecil dibayar cepat (`STORY_DIRECTOR.md` §1).
5. **Ada yang lebih fokus informasi daripada cerita?** V2 paling informatif: ±22% durasi berisi penjelasan sains.
   Tapi informasinya tetap **dibungkus cerita**. **Tidak ada satu pun yang berupa explainer murni.** Format
   "Information-driven" yang berhasil di sampel ini = cerita misteri yang jawabannya fakta.
6. **Ada yang membangun cerita lalu meminta penonton menentukan kelanjutannya?** Ya, V3. Pertanyaan intinya tidak
   dijawab dan tidak ada "part 2" tertulis.
7. **Teknik yang paling berpotensi jadi ciri khas channel kita:** §5.

## 4. Format yang sebenarnya ditemukan
Format A/B/C dari brief hanya contoh. Yang benar-benar ada di sampel:

| Format nyata | Video | Inti | Padanan brief | Template |
|---|---|---|---|---|
| **F1 "Kenapa?" → demonstrasi** | V1 | larangan/aturan janggal dari tokoh berotoritas; jawabannya diperlihatkan lewat kejadian berbahaya, lalu dirumuskan sebagai paradoks | B (dengan muatan info) | Template B |
| **F2 "Kenapa?" → misteri tetangga → sains → punchline** | V2 | perilaku janggal diamati orang skeptis; bukti salah berlapis; hasil terbalik; sains sebagai jawaban yang diminta; tutup dengan komedi | A (dibungkus cerita) | Template A |
| **F3 eskalasi → dilema → pilihan penonton** | V3 | dunia memperlakukan milik "kamu" jauh di atas nilainya; satu misteri inti; penonton memilih | C | Template C |

**Benang merah ketiganya:** *anomali sehari-hari yang adil untuk ditebak.* Situasinya biasa (tol, kebun, rumah),
satu hal tidak wajar, dan jawabannya bisa ditebak dari petunjuk yang sudah diperlihatkan.

## 5. Calon ciri khas channel kita [HIPOTESIS]
| # | Teknik | Kenapa cocok untuk Panitia Hari Kiamat | Sudah ada di kita? |
|---|---|---|---|
| 1 | **Meteran persisten** yang naik/turun tepat di kata kuncinya | Birokrasi punya meteran alami: kelengkapan berkas, jumlah stempel, sisa hari penundaan kiamat. Ini kontras "institusi serius vs situasi absurd" | ya: meteran laut L01 (16:9) |
| 2 | **Penanda waktu diegetik** (jam, tanggal di surat tugas, hitung mundur) | surat tugas sudah jadi signature kita; tanggal/jam di surat bisa jadi kartu bab | sebagian (surat tugas) |
| 3 | **Pengamat skeptis = "kamu"**, pelaku deadpan menyimpan alasan | mempertahankan narasi orang kedua sambil memakai mesin misteri V1/V2; watak deadpan Pak Darto cocok sebagai "pelaku yang tidak menjelaskan" | belum |
| 4 | **Show → paradoks satu kalimat** sebagai ending | sejalan D-079 (twist = kata terakhir) dan H-05 (fakta yang mengubah arti) | sebagian |
| 5 | **Warna = status** + pembalikan belah dua | murah di engine 2D kita; sangat terbaca di HP | belum sistematis |

Rekomendasi: **uji #1 + #3 lebih dulu.** Keduanya paling khas, paling murah, dan bisa diuji dalam 2–3 video.

## 6. Kesenjangan: produksi kita vs benchmark
| Area | Benchmark | Kita sekarang (dicek 2026-12-07) | Aksi [HIPOTESIS] |
|---|---|---|---|
| Caption | Spek S: 1–3 kata, **karaoke** (kata aktif kuning), ±65–67% | engine Shorts `src/engine/episode.tsx`: 1–3 kata, Poppins 700/80 px, stroke 16, pop 0,9 → 1 dalam 4 frame, baseline y 1330 (±69%); sorot = **kata kunci** (#FFC83D), warna per suara | uji karaoke vs kata kunci (1 variabel); tambah `captionPos` per shot |
| Hard cut di dalam adegan | umum di ketiga video | D-079: hard cut hanya untuk lompatan | uji, jangan langsung ubah aturan (§9) |
| Sudut pandang | 2 dari 3 orang ketiga | "kamu" wajib | pakai varian "kamu = pengamat" dulu |
| Kepadatan lokal | sangat tinggi (pelat, warung, tandon, kabel listrik) | bervariasi per episode | masuk checklist visual |
| Belokan ±60% | 3/3 | tidak diukur | tambahkan ke tabel ketukan (Langkah 4) |
| Hening sebelum/sesudah puncak | V1 1,1–1,3 dtk | D-079: musik berhenti di twist | konsisten; ukur durasinya |
| Loudness | −15…−16 LUFS, LRA ≤ 4 | `finalize-audio.sh` −15 LUFS | sudah setara |
| Kamera merayap | 56–88% bergerak | D-079: setiap hold merayap | sudah setara |
| Shot ≤ 90 frame | V1/V3 median ≤ 1,7 dtk; V2 tidak | D-079 | sudah setara |

## 7. Workflow produksi (dipetakan ke alur D-081)
| Gerbang | Yang dilakukan dengan benchmark ini | Checklist |
|---|---|---|
| **G1 Premis** ✋ (user) | Claude hanya menilai premis: bisa jadi F1/F2/F3? Ada anomali sehari-hari yang adil? | §8.1 |
| **G2 Sudut** (digabung ke paket, D-111) | Sudut terpilih dan 1 sudut alternatif di bagian A paket menyebut template (A/B/C), bentuk hook (H-AKSI/KILAS/DATANG), belokan ±60%, dan ending (E-…) | §8.1 |
| **G3 Paket A–F** | Isi timeline persen template, tabel rasa penasaran, daftar tanam–bayar, dan kata/dtk | §8.2 |
| **G4 Punch-up** ✋ (user) | User mengunci. Hook, belokan, dan kata terakhir wajib dibaca ulang | §8.2 (subset) |
| **G5 VO** | Ukur kata/dtk dan jeda dari timeline nyata | §8.5 |
| **G6 Produksi** | Shot plan + visual + edit menurut `VIDEO_STYLE_GUIDE.md` | §8.3, §8.4, §8.5 |
| **G7 Review** ✋ | User menonton; QC final | §8.6 |
| **G8 Data** | Catat di `performa.md`; bandingkan dengan metrik benchmark; perbarui `hypotheses.md` | §10 |

## 8. Checklist

### 8.1 Sebelum menulis naskah
- [ ] Premis dari user (D-081), dalam satu kalimat yang bisa diucapkan teman ke teman.
- [ ] Ada **satu anomali** di situasi sehari-hari Indonesia yang spesifik (tempat, jam, benda).
- [ ] Pertanyaan besarnya bisa jadi judul "Kenapa…/Kalo…" (D-065) atau pernyataan "kamu" + taruhan/tenggat.
- [ ] Jawabannya **adil**: bisa ditanam ≥ 2× sebelum dibayar.
- [ ] Template dipilih (A/B/C) beserta alasan, dan kenapa bukan dua template lain.
- [ ] Fakta: sumber resmi + tanggal cek tersedia (policy). Kalau tidak ada → jangan Template A.
- [ ] Policy aman: tanpa agama, gore, bunuh diri, jumpscare, atau sindiran instansi/tokoh nyata.
- [ ] Tidak mengulang topik katalog kita.
- [ ] Tidak meniru premis ketiga video benchmark.

### 8.2 Pengembangan cerita
- [ ] Hook = adegan nyata dari cerita; premis terbaca ≤ 4 dtk; ≥ 15 kata di 8 dtk pertama; kalimat pertama pernyataan.
- [ ] Hook dipilih lewat 3 momen → 5 alternatif → skor (`hook-cold-open.md`).
- [ ] Eksposisi setelah hook ≤ 8 dtk.
- [ ] Tabel rasa penasaran:
  - 1 pertanyaan besar (dibayar sebagian 55–65%, penuh 70–95%);
  - 3–6 pertanyaan kecil (dibayar 1–15 dtk);
  - tidak ada saat tanpa pertanyaan terbuka.
- [ ] Belokan besar di 55–65% durasi.
- [ ] Keraguan penonton diucapkan tokoh/"kamu" minimal sekali.
- [ ] Tebakan salah yang wajar ≥ 2 lapis sebelum dibalik.
- [ ] Show sebelum tell; tell ≤ 2 kalimat.
- [ ] Tidak ada siklus yang diulang > 2×.
- [ ] Kata terakhir yang diucapkan = kunci (D-079). Kecuali Template C, yang butuh keputusan user.
- [ ] "Kamu" mengambil ≥ 1 keputusan.
- [ ] Lubang logika dicatat beserta jawabannya.
- [ ] CTA hanya bila Template C atau memperkuat cerita (D-052).

### 8.3 Pengembangan visual
- [ ] Look dipilih: 2D look C (default) atau 3D-kartu (bila sepadan).
- [ ] Color script per bagian; "warna status" untuk objek kunci.
- [ ] Satu **meteran/prop persisten** dengan status yang terbaca tanpa narasi.
- [ ] Penanda waktu diegetik (jam/tanggal/hitung mundur).
- [ ] Warna identitas "kamu" (syal merah) terbaca di setiap shot lebar.
- [ ] ≥ 3 detail lokal Indonesia per lokasi.
- [ ] Setiap klaim penting punya objek bukti (ikon/label/panah).
- [ ] Ruang diagram bila ada logika tak terlihat, dengan gaya yang sama dengan dunia cerita.
- [ ] Wajah/info kunci di atas pita caption (y < 1150) atau caption dipindah.
- [ ] Perpustakaan ekspresi: ≥ 7 ekspresi; swap di ketukan.

### 8.4 Editing
- [ ] Median shot 1,5–2,5 dtk; tidak ada shot > 90 frame tanpa gerak berarti (D-079).
- [ ] Potongan jatuh 2–5 frame sebelum kata yang digambar.
- [ ] Kamera: merayap default; push-in cepat 15–30% hanya di kata kunci; shake hanya di klimaks; ease-out.
- [ ] Sudut berurutan tidak sama (D-079).
- [ ] Satu bahasa transisi untuk lompatan waktu (flash 6 frame / dip 0,27 dtk / perubahan cahaya). Tanpa transisi
      dekoratif.
- [ ] Caption: Spek S (atau D untuk dialog cepat); tidak memecah nama/frasa; ejaan dari naskah.
- [ ] HUD berubah tepat di kata angka (count-up 24–30 frame).
- [ ] Ekor akhir 1,6–2,2 dtk lalu fade ≤ 1 dtk.

### 8.5 Retensi
- [ ] Frame 0 bergerak + caption ≤ 0,2 dtk.
- [ ] Perubahan visual (cut, caption baru, HUD, gerak besar) paling lambat tiap 1 dtk.
- [ ] Tidak ada blok > 20 dtk tanpa tokoh.
- [ ] Shot ≥ 5 dtk hanya bila ada aksi masuk-frame/kerumunan tumbuh.
- [ ] Hadiah kecil tiap ±10 dtk.
- [ ] Hening 1–1,3 dtk tepat sebelum/sesudah puncak (musik berhenti).
- [ ] Kata/dtk sesuai template: A/B 2,0–2,3; C 2,6–2,8.
- [ ] Tonton ulang 0–3 dtk tanpa suara: apakah pertanyaannya sudah terbaca?

### 8.6 QC final (sebelum G7)
- [ ] `verify-render`: frame = timeline, 30 fps, H.264/AAC, 1080×1920.
- [ ] Loudness −15 LUFS ±1, true peak ≤ −1,5 dBTP, LRA ≤ 4.
- [ ] Tanpa frame hitam/beku yang tidak disengaja.
- [ ] Ejaan caption benar.
- [ ] Caption tidak menutup info kunci.
- [ ] Tidak ada teks di zona UI (atas y < 110, bawah y > 1400, tombol kanan x > 940 di y > 1000).
- [ ] Fakta + sumber tercatat.
- [ ] Disclosure AI dievaluasi.
- [ ] Judul < 70 karakter + 3 alternatif, 15–20 tag, 3 hashtag (D-079).
- [ ] Judul dan cover mengajukan pertanyaan yang sama dengan frame 0 (kontrak judul–video), jujur sesuai isi (D-062).

## 9. Standar kualitas minimum (gagal satu = revisi sebelum G7)
| Area | Minimum |
|---|---|
| Hook | premis terbaca ≤ 5 dtk; frame 0 bergerak; tanpa hook generik |
| Struktur | 1 pertanyaan besar dibayar (kecuali Template C yang disetujui); belokan di 50–70%; ending = kata terakhir |
| Kejelasan | penonton bisa menceritakan ulang dalam 1 kalimat setelah 1× tonton |
| Visual | meteran/prop persisten; warna identitas; ≥ 3 detail lokal; info kunci tidak tertutup |
| Editing | median shot ≤ 2,5 dtk; kamera bergerak ≥ 60% durasi; potongan mendahului kata |
| Caption | ≤ 3 kata (Spek S) atau ≤ 6 kata/2 baris (Spek D); tanpa salah eja; di zona aman |
| Audio | −15 LUFS ±1; VO ≥ 10 dB di atas bed/ambience; tanpa hentakan > −9 LUFS momentary |
| Fakta & policy | sumber + tanggal untuk tiap klaim; lolos `docs/policy.md` |

## 10. Eksperimen yang diusulkan (catat di `../learning/hypotheses.md` setelah disetujui)
Satu variabel per pasangan video dengan kualitas cerita setara (`performance-kb.md` §3).

| ID usulan | Hipotesis | Cara uji | Ukuran |
|---|---|---|---|
| B-1 | Caption karaoke (kata aktif kuning) menaikkan % ditonton dibanding sorot kata kunci | 2 video setara, hanya gaya sorot yang beda | stayed-to-watch, % ditonton |
| B-2 | Belokan di 55–65% durasi menaikkan retensi paruh kedua | ukur posisi belokan di video lama vs baru | grafik retensi |
| B-3 | "Kamu" sebagai pengamat skeptis + pelaku deadpan (Template A) menembus lantai ±1,3–1,8 rb | 2–3 video | views hari ke-7 |
| B-4 | Meteran persisten menaikkan retensi pada cerita eskalasi | dengan vs tanpa HUD | grafik retensi di titik eskalasi |
| B-5 | Hard cut di dalam adegan (vs gerak kontinu D-079) tidak menurunkan retensi | 2 episode baru (D-110) | % ditonton, stayed-to-watch |
| B-6 | Ending pilihan A/B menaikkan komentar tanpa menurunkan like | 1 video Format D, ending lisan (D-110) | komentar/view, like/view |

**Status (D-110, 2026-12-07):** B-2, B-3, B-5, B-6 disetujui dan dicatat di `../learning/hypotheses.md` (H-17…H-20).
B-1 dan B-4 belum. Saran metode: maksimal 2 variabel uji per video supaya hasilnya terbaca.

## 11. Keputusan yang dibutuhkan dari user
1. ✅ **Dijawab user 2026-12-07 ("Ya, pasang") → D-109.** Dokumen ini jadi referensi resmi `/story` dan produksi;
   didaftarkan di Langkah 0 `../engine/story-director.md`, `../CLAUDE.md`, `docs/production/rules-produksi.md`, dan
   `CLAUDE.md` root.
2. Template C (ending pilihan A/B): diizinkan sebagai uji, dengan bentuk kompatibel D-079? → Q-020 ✅ **D-110:** bentuk aman; ending lisan khusus Format D
3. Varian narasi orang ketiga / pengamat: tetap "kamu" saja, atau boleh diuji? → Q-021 ✅ **D-110:** "kamu" pengamat boleh diuji (B-3)
4. Hard cut di dalam adegan: tetap D-079, atau diuji (B-5)? → Q-022 ✅ **D-110:** uji di 2 episode baru (B-5)
5. Eksperimen B-1…B-6: mana yang dicatat di `hypotheses.md`? → Q-023 ✅ **D-110:** B-2, B-3, B-5, B-6
