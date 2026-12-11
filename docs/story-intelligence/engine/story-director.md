# Story Director Engine (D-082)

Mesin berpikir sebelum menulis. Dipakai lewat skill `/story` (`.claude/skills/story/SKILL.md`). Setiap langkah punya
**hasil tertulis**. Langkah yang hasilnya kosong berarti belum selesai.

**Batas produksi (tetap):**
- Satu narator (George); tidak ada pengisi suara lain dan tidak ada dialog multi-suara.
- Bahasa Indonesia lisan.
- Shorts 9:16, 60–120 dtk.
- Animasi 2D kode.
- Aturan konten di `CLAUDE.md` / `docs/policy.md`.

**Gerbang user (D-081) tetap berlaku:** mesin ini boleh menyusun cerita sampai draf terbaik. User adalah editor
terakhir (G4) sebelum VO.

---

## Langkah 0: Baca modul yang relevan (wajib, jangan semua)
| Kebutuhan | Modul |
|---|---|
| Menilai premis | 02 psikologi audiens · 11 audiens Indonesia · `learning/hypotheses.md` |
| Memilih mesin/struktur | 04 struktur naratif · 10 komedi & absurd · 08 emosi |
| Hook & judul | 05 hook engineering · 03 mekanika Shorts |
| Tokoh, konflik, twist | 06 karakter · 07 konflik & taruhan · 09 twist & payoff |
| Menulis narasi | 13 narasi & tempo · 11 audiens Indonesia |
| Mengedit | 14 QC cerita |
| Storyboard | 12 arah cerita animasi · `engine/storyboard.md` |
| **Benchmark viral (D-109)**: template A/B/C, timeline persen, hook, rasa penasaran, ending | `benchmark/STORY_DIRECTOR.md` (Langkah 2–6, peta di §12) · cek naskah: `benchmark/VIRAL_VIDEO_PLAYBOOK.md` §8.1–8.2 |
| **Storyboard/produksi berbasis benchmark** | `benchmark/VIDEO_STYLE_GUIDE.md` (§16 contoh scene) |

Tulis di awal paket: "Modul yang dibaca: …". Bila memakai template benchmark, tulis juga "Template: A/B/C · hook:
H-AKSI/H-KILAS/H-DATANG · belokan di …% · ending: E-…". Bagian bertanda ⚠ di dokumen benchmark mengikuti
keputusan D-110, dan eksperimen yang sedang diuji (H-17…H-20) ditulis di lampiran G. Format kerja & paket mengikuti
brief user `engine/brief-story-director.md` (D-111).

## Langkah 1: Evaluasi ide (boleh membunuh ide)
Jawab tiap butir: **ya / lemah / tidak**, dengan satu kalimat alasan.

1. **Menarik:** premisnya menarik dalam satu kalimat, tanpa konteks lore?
2. **Langsung paham:** penonton paham situasinya dalam ≤ 3 detik (gambar + kalimat pertama)?
3. **Kail emosi:** ada kail emosi atau psikologis (rindu, takut kehilangan, malu, ketidakadilan, absurd yang terasa
   benar)?
4. **Visual:** menarik secara visual, minimal satu gambar yang bisa jadi cover?
5. **Muat narasi pendek:** bisa diceritakan satu narator dalam 60–120 dtk tanpa eksposisi panjang?
6. **Potensi naratif:** ada ruang untuk eskalasi dan belokan, bukan sekadar satu fakta?

**Hasil:**
- **≥ 2 "tidak"** → ide dibuang atau dibentuk ulang. Jelaskan alasannya ke user, jangan memaksakan.
- **"Lemah"** → tulis cara menambalnya.

## Langkah 2: Pilih mesin cerita
Pilih **satu mesin utama**, plus paling banyak satu bumbu. Tulis kenapa mesin itu, dan kenapa bukan dua alternatif
terdekat.

| Mesin | Inti | Rasa akhir khas | Bahaya |
|---|---|---|---|
| Absurd POV | "kamu" mengalami hidup sebagai benda/makhluk/situasi mustahil | geli → merenung | jadi daftar lelucon tanpa arah |
| Dark Comedy | hal mengerikan diperlakukan biasa saja | tawa getir | menertawakan korban (dilarang) |
| Emotional Tragedy | kehilangan yang tak bisa dicegah | haru, sunyi | melodrama, menggurui |
| Mystery | pertanyaan yang jawabannya disimpan | "oh!" | jawaban curang atau terlalu cepat |
| Plot Twist | arti cerita dibalik di akhir | kaget lalu ingin menonton ulang | twist tanpa tanam ("ternyata mimpi") |
| Existential | pertanyaan besar lewat situasi kecil | merinding tenang | filsafat kosong |
| Underdog | yang lemah bertahan atau menang dengan caranya | hangat, lega | motivasi generik |
| Irony | hasil berlawanan dengan niat | pahit-lucu | ironi yang dijelaskan terlalu panjang |
| Satire | sistem/kebiasaan disindir lewat cerita | "relate banget" | menyindir instansi/tokoh nyata (dilarang) |
| Psychological | isi kepala tokoh yang bisa dikenali | "ini aku" | abstrak, tak ada kejadian |
| **Rantai Upgrade** (`engine/upgrade-chain.md`) | tiap keberhasilan menciptakan masalah baru, makin absurd | "habis ini bikin apa lagi?" lalu ngakak | jadi daftar acak; ending yang cuma berhenti |
| **Immersive POV** (`engine/immersive-pov.md`) | "kamu" mengalami situasi nyata (bertahan hidup/fakta/hipotesis), keputusan + fakta yang mengubah cara pandang | "kalau aku, aku ngapain?" + puas | jadi kuliah; teknik bertahan hidup karangan |

**Larangan:** jangan memaksa semua cerita ke struktur yang sama. Pilih struktur dari modul 04 yang cocok dengan
mesinnya, misalnya kishōtenketsu untuk existential, three-act mini untuk underdog, reveal-ending untuk mystery.

## Langkah 3: Arsitektur cerita
Satu baris untuk setiap butir:
- **Premis sentral:** satu kalimat yang bisa diucapkan teman ke teman.
- **Tokoh utama:** siapa "kamu" di cerita ini, ditambah satu ciri visual.
- **Motivasi:** apa yang tokoh mau, dan apa yang sebenarnya dia butuhkan.
- **Konflik:** apa yang menghalangi.
- **Taruhan:** apa yang hilang kalau gagal. Harus terasa dalam ≤ 8 dtk.
- **Eskalasi:** 2–4 anak tangga, masing-masing lebih besar atau lebih personal.
- **Curiosity gap:** pertanyaan apa yang menahan penonton, dan kapan dijawab.
- **Pivot naratif:** di detik berapa arti cerita berbelok, dan apa yang ditanam untuk itu (minimal 2 tanam).
- **Payoff emosional:** rasa apa yang dibawa pulang. Satu rasa dominan.
- **Ending:** kalimat atau gambar terakhir. Harus mengubah arti, bukan menyimpulkan atau menasihati.

## Langkah 4: Desain retensi
Isi **tabel ketukan** (8–14 baris). Kolomnya:

| # | Detik | Kejadian (yang terlihat) | Pertanyaan yang masih terbuka | Info baru | Tegangan 1–5 |
|---|---|---|---|---|---|

**Cek tabel:**
- **Bosan:** ada baris tanpa info baru? → hapus atau gabung.
- **Kurva:** tegangan harus naik secara umum, dengan **satu** jeda napas sebelum puncak.
- **Kalimat berikutnya:** apakah bisa lebih menarik? Tulis alternatifnya untuk 2 baris terlemah.
- **Ending:** apakah sepadan dengan penantiannya? Kalau tidak, ending yang diperbaiki, bukan hook.
- **Cliffhanger palsu:** dilarang. Ketegangan harus datang dari progres cerita yang nyata.

## Langkah 4b: Hook: cold open & open loop (`engine/hook-cold-open.md`, wajib)

Tentukan 3 momen terkuat → 5 alternatif hook → nilai Curiosity/Stakes/Clarity/Payoff → pilih. Kalau cold open
menang, susun ulang: **Cold Open → Backtrack → Escalation → Climax → Payoff**. Jangan bocorkan twist; jangan merusak
cerita demi hook.

## Langkah 5: Tulis naskah
- Satu suara narator, bahasa Indonesia percakapan. Kalimat pendek dengan panjang bervariasi, dan angka ditulis
  dengan kata.
- Ucapan tokoh lain → kalimat tidak langsung ("Ibumu bilang…"), teks layar, atau akting visual. Bukan suara kedua.
- Kalimat pertama = situasi paling aneh atau paling bertaruhan.
  - **Hook generik dilarang:** "Bayangkan jika…", "Bagaimana jika…", "Coba bayangin…", "Pada suatu hari…".
  - Pola "Kalo/Kenapa" (D-065) **boleh, tapi bukan kewajiban**. Pilih dari modul 05. Data channel **tidak** menunjukkan bentuk judul
    (pernyataan vs. pertanyaan) sebagai pembeda (`learning/hypotheses.md` H-02).
- **Hindari:**
  - frasa motivasi generik;
  - eksposisi yang tidak perlu;
  - pola kalimat yang berulang (misalnya tiga kalimat berturut-turut diawali "Kamu…");
  - kalimat yang hanya mendeskripsikan gambar.
- Setiap kalimat lolos uji: **apa yang hilang kalau kalimat ini dihapus?** Kalau jawabannya "tidak ada", hapus.
- **Format:** script bertimestamp per scene (paket D, D-111), plus jumlah kata dan estimasi durasi (narator ±1,7–2,0
  kata/dtk).

## Langkah 6: Edit kreatif tanpa ampun
Baca sebagai editor yang tidak sayang pada naskah ini. Cek dengan modul 14. Tandai setiap temuan dengan baris dan
perbaikannya:
- opening lemah;
- plot mudah ditebak;
- kalimat tidak perlu;
- eskalasi datar;
- twist tidak masuk akal atau tidak ditanam;
- koneksi emosi lemah;
- ending generik;
- terdengar seperti terjemahan Inggris (modul 11).

**Tulis ulang** bagian lemah **sebelum** diserahkan. Cantumkan diff singkat: v1 → v2.

## Langkah 7: Skor (`engine/scoring.md`)
- Total di bawah 8 → revisi lagi (maksimal 2 putaran tambahan).
- Kalau masih di bawah 8, serahkan dengan kelemahan terbesar ditulis jujur. Jangan menaikkan skor.

## Langkah 8: Serahkan ke user (G4)
**Format paket (D-111, brief user `engine/brief-story-director.md`):**
- **A. Story concept:** judul sementara, premis, format (A info / B cerita / C eskalasi / D interaktif), konflik utama,
  USP, target durasi, alasan menarik ditonton, ditambah hasil evaluasi ide (Langkah 1) dan 1 sudut alternatif singkat.
- **B. Hook options:** 3 terkuat dari 5 yang dinilai (Langkah 4b), masing-masing dengan kelebihannya, lalu pilihan.
- **C. Storyline:** alur awal sampai akhir, perkembangan konflik, payoff (hasil Langkah 2–4).
- **D. Final script:** per scene dengan timestamp `[00:00–00:05] VO: …`, tanpa instruksi editing di narasi.
- **E. Visual direction** per scene: layar, tokoh/objek, environment, angle, gerak kamera, animasi, transisi, detail
  penting (`benchmark/VIDEO_STYLE_GUIDE.md`).
- **F. Retention audit:** pertanyaan audit brief + QC 10 standar. Kelemahan direvisi sebelum diserahkan (Langkah 6).
- **G. Lampiran:** skor (Langkah 7), 3 titik paling diragukan, 3 opsi judul dengan bentuk berbeda (pernyataan situasi /
  pertanyaan / kontradiksi), konsep cover, catatan fakta & sumber, eksperimen yang sedang diuji (B-x, D-110).

Kalau ide lemah (Langkah 1), jangan memaksakan paket: bilang jujur dan beri alternatif angle.

User memoles dan mengunci. **VO tidak dibuat sebelum dikunci.**

## Langkah 9: Storyboard (`engine/storyboard.md`)
Setelah naskah dikunci dan VO jadi, ubah ke storyboard siap produksi, lalu ke `PLAN.md` / `shots.json` sesuai
`docs/production/rules-produksi.md`.

## Langkah 10: Belajar (`learning/performance-kb.md`)
Setelah upload: catat angka hari ke-2 dan ke-7. Perbarui hipotesis di `learning/hypotheses.md`, **bukan** langsung
aturan.
