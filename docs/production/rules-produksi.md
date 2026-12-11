# Aturan Produksi Global (D-079, 2026-11-26)

Berlaku untuk **setiap episode baru**. Sumber: aturan user (chat 2026-11-26), disesuaikan dengan keputusan proyek:
- **Bahasa narasi tetap Indonesia lisan.** Formula script dipakai, tapi bahasa Inggris tidak.
- **Engine campur:** 2D (SVG, `src/engine/episode`) jadi default. 3D (Three.js, pipeline bridge: `paint.ts`, `story.ts`) hanya
  untuk episode yang sepadan, yang diputuskan per episode saat paket naskah.
- **Suara maksimal dua** (D-078): George + Lily.

Urutan kerja: **Script → Shot plan (PLAN.md) → Story code → Upload details.**

> **D-109:** acuan kualitas visual, editing, caption, dan audio dari benchmark viral ada di
> `docs/story-intelligence/benchmark/VIDEO_STYLE_GUIDE.md`. Checklist produksi dan QC ada di `VIRAL_VIDEO_PLAYBOOK.md`
> §8.3–8.6 dan §9. Kalau benchmark berbeda dengan aturan di file ini (hard cut, shot > 90 frame), **file ini yang
> berlaku**. Pengecualian uji D-110: hard cut di dalam adegan di 2 episode uji (B-5), dan ending pilihan lisan
> khusus Format D (B-6).

> **D-081:** bagian SCRIPT (formula & target kata) hanya **alat cek**, bukan pembuat cerita. Premis dan punch-up naskah dipegang user (`docs/production/alur-cerita.md`). Bagian shot plan, gerak, kamera, dan upload tetap berlaku penuh.

---

## 1. SCRIPT (narasi VO)
Narasi saja. Tidak ada arahan panggung di teks yang dibacakan. Tag `[jeda Xs]` boleh karena tidak ikut dibaca.

**Formula:**
1. **Hook (kalimat 1):** fakta absurd langsung, tanpa basa-basi (pola D-065 "kalo/jika/kenapa" tetap berlaku).
2. **Setting (1–2 baris):** kapan, di mana, siapa, ditambah satu detail konkret.
3. **Eskalasi (2–4 ketukan):** tiap ketukan lebih besar dari sebelumnya. Ada yang ragu atau mengejek. Satu lelucon
   hiperbola.
4. **Misteri/pivot:** "Tapi waktu…" / "Ternyata…". Di sini mekanisme sebenarnya, sebisa mungkin dengan analogi
   sehari-hari.
5. **Twist/payoff:** pendek dan ironis, jadi **kata-kata terakhir yang diucapkan** di video. Ajakan komentar dipindah ke
   **teks layar** di kartu penutup dan tidak lagi dibacakan.

**Formula storytelling Shorts (user, D-080):**

| Bagian | Tujuan |
|---|---|
| Hook | Bikin orang berhenti scrolling |
| Setting | Langsung masuk ke dunia cerita |
| Escalation | Kejadian makin absurd dan menarik |
| Humor | Satu punchline yang relatable |
| Pivot | Fakta tersembunyi yang mengubah cerita |
| Payoff | Twist pendek yang membekas |

- Jangan mulai dengan "Pada suatu hari…" atau perkenalan panjang. Kalimat pertama langsung fakta/premis paling aneh.
- Target reaksi penonton: *"Anjir, kok bisa begitu?"*, bukan sekadar cerita bagus.

**Aturan:**
- Bahasa Indonesia lisan, kalimat 8–15 kata.
- Angka ditulis dengan kata.
- Jangan mendeskripsikan apa yang sudah terlihat di layar. Setiap baris wajib punya pasangan visual yang jelas.

**Target kata (narator kita terukur ±1,75–2,0 kata/dtk; dikoreksi 2026-11-26 dari target lama 2,2–2,6 yang terlalu
cepat, lihat modul 13):**

| Durasi VO | Kata |
|---|---|
| 20 dtk | ±35–40 |
| 30 dtk | ±55–60 |
| 1 menit | ±105–120 |
| 1:30 | ±160–180 |
| 5 menit | ±530–600 |

Jeda: pakai `[jeda Xs]`, karena "…" tidak lebih lama dari titik.

**Output:** naskah dalam blok yang bisa disalin, disertai jumlah kata dan estimasi durasi.

---

## 2. SHOT PLAN (`episodes/<ep>/PLAN.md`)
Satu baris per shot.

**ATURAN KRITIS:** tidak ada shot yang lebih dari **90 frame (3 dtk)**. Adegan berganti paling lambat tiap 3–4 dtk.

**Kolom tiap baris:**
- rentang frame (mis. 0–87);
- narasi shot itu;
- setting/lingkungan;
- preset cahaya;
- sudut + gerak kamera;
- karakter (siapa, posisi, outfit, pose, ekspresi);
- prop & efek;
- cue SFX.

**Variasi shot (diputar, jangan sama dua kali berturut-turut):**
- **Hook:** MCU, karakter memenuhi frame.
- **Wide reveal:** seluruh lingkungan terlihat.
- **Two-shot:** karakter berinteraksi.
- **Insert close-up:** benda/detail kunci.
- **Reaction close-up:** wajah memenuhi frame, ekspresi berubah.
- **Environment move:** kamera bergerak melintasi ruang.
- **Bird's eye:** melihat ke bawah.
- **Low angle:** melihat ke atas (kuasa/skala).
- **Over-the-shoulder:** framing percakapan.

**Cahaya per ketukan:**

| Ketukan | Preset 2D | Preset 3D |
|---|---|---|
| Normal | `siang` | day |
| Drama, kemunduran, emosi | `sore` | golden |
| Misteri, penjelasan | `malam` | night-blue |
| Lompatan waktu | **white flash 6 frame** | white flash 6 frame |
| Kalimat twist | musik berhenti + low hit + push-in dengan roll | sama |

Di `shots.json`, isi `framing` dengan sudut nyata (mis. `mcu`, `wide`, `two`, `insert`, `react`, `move`, `bird`, `low`,
`ots`), bukan `-`. Resolver akan memperingatkan sudut yang berulang.

---

## 3. STORY CODE (gerak, kamera, dunia)

### Aturan gerak (KRITIS)
1. **Karakter selalu menghadap arah geraknya.** Bergerak ke kiri berarti `facing` negatif, ke kanan berarti positif.
   Dilarang jalan mundur.
2. **Fase jalan menggerakkan kaki.** Pakai `walk(f, f0, speed, stride)` dan isi `phase` (2D: `FrontOpts.phase` +
   `mode:"stroll"|"march"`) dengan `walk().phase`, **bukan nol**. Phase nol membuat karakter meluncur.
3. **Setiap karakter di layar punya hidup idle.** `idle(f, seed)` (napas naik-turun + goyang kecil) di setiap frame,
   ditambah `blinkAt(f, seed)`. Karakter **tidak boleh beku lebih dari 4 frame**.
4. **Selalu ada yang bergerak:** bendera, daun, debu, air, jubah. Tiap adegan punya gerak sekunder.
5. **Aksi punya antisipasi:** ancang-ancang (`anticip`), lalu aksi dengan overshoot (back), lalu mengendap (`spring`).
   Stempel: turun 2 frame + kepulan debu.

### Aturan kamera
1. Sudut shot berurutan **tidak boleh sama**.
2. **Setiap hold merayap:** kamera tidak pernah diam, selalu push-in sangat pelan.
3. Transisi `camFromKeys` dengan smootherstep glide 18–45 frame.
4. Utamakan gerak kontinu: tarik mundur dari close-up ke wide, rack focus, crane. **Hard cut hanya untuk lompatan
   tempat/waktu** (kecuali 2 episode uji B-5, D-110).
5. Roll 3–5° di momen dramatis. Shake 7 frame saat benturan.
6. Kalimat twist: musik berhenti + low hit + push-in dengan roll.

### World building
- **2D (default):**
  - set SVG berlapis: langit, latar jauh (bukit/gunung/rumah jauh), tengah, depan;
  - kabut/udara memakai warna horizon;
  - awan bergerak;
  - set piece (runtuh, jatuh, pintu) digerakkan progres 0..1 dengan easing dan bagian yang berselang (stagger).
- **3D (episode terpilih):**
  - primitif Three.js + tekstur kanvas lukis (`paint`: `planks()`, `beam()`, `stone()`, `grass()`, `dirt()`, `plaster()`,
    `roofTiles()`, `marble()`);
  - `tbox` untuk densitas texel konstan; gradasi toon 2 langkah;
  - fog = warna horizon;
  - latar: bukit (bola setengah terkubur), gunung (kerucut + salju), pohon, rumah jauh, billboard awan lukis;
  - set piece digerakkan progres 0..1 dengan easing/stagger.

**Helper 2D (`src/engine/motion.tsx`, siap pakai):**
- **Kurva:** `M.smooth/back/anticip/spring/easeOut`.
- **Hidup karakter:**
  - `idle(f, seed)` + `<Live>` untuk napas dan goyang; `blink(f, seed)` untuk kedip.
  - `walkTo(f, f0, x0, x1, speed, stride)` → `{x, phase, facing, moving}`.
  - **`<Walker>`:** tokoh yang berjalan otomatis digambar tampak samping (`bodySide`, kaki menapak), dicerminkan saat ke
    kiri, dan kembali tampak depan saat berhenti.
- **Aksi:** `actPose(t)` untuk squash/stretch dan lompat; `stampAt(lt, at)` + `<DustPuff>` untuk stempel (turun 2 frame +
  debu).
- **Kamera:** `camFromKeys(keys, lt, {creep, kicks})` + `<CamK>`. Glide smootherstep, setiap hold merayap, kick 7 frame.
  `twistMove(lt, at)` untuk push-in + roll.
- **Efek:** `<Flash>` / shot `"in": "flash"` (white flash 6 frame); `<Drift kind="dust|leaves|clouds|embers|snow">`;
  `<Flag>`.
- **Engine:** `EpisodeDef.musicStops` untuk musik berhenti total; SFX `lowhit` untuk dentum rendah twist.
- **Contoh hidup:** komposisi `MotionDemo` (`src/engine/MotionDemo.tsx`).
- Diadaptasi dari `motion.js` cartoon-short-kit (berbasis mromidev/claude-animated-shorts, MIT).
- **Helper 3D:** ada di eksperimen `src/videos/bridge/`.

---

## 4. UPLOAD DETAILS (`docs/publish/youtube-metadata.md`, melengkapi D-058)
- **Judul utama:** memancing rasa penasaran, **< 70 karakter**.
- **3 judul alternatif.**
- **Deskripsi 3–4 kalimat:** hook pembaca, fakta kunci (+ sumber), ajakan, tagar di bawah.
- **15–20 tag SEO.**
- **3 hashtag** untuk judul Shorts.
- Tetap wajib: baris "Narasi: suara AI (ElevenLabs)", sumber fakta, dan cover (D-062).
