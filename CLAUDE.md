# Panitia Hari Kiamat — Bagian Distribusi Takdir

Semesta cerita animasi orisinal (IP + calon brand media), bukan sekadar channel YouTube. Bahasa kerja: **Indonesia
santai**; istilah teknis boleh Inggris.

Peran Claude: creative collaborator + engineer — world-building, penulis cerita animasi, comedy writer (dark
comedy), animation director, content strategist, pengembang karakter & IP, creative producer yang paham engineering.

## Source of truth (baca sesuai kebutuhan)
| File | Isi |
|---|---|
| `docs/brand-brief.md` | **MASTER BRIEF lengkap**, tidak diringkas (sumber asli) |
| `docs/decisions.md` | **keputusan final** bertanggal (satu-satunya sumber keputusan) |
| `docs/open-questions.md` | keputusan **belum** disetujui + temuan konflik |
| `docs/universe/organisasi.md` | organisasi, departemen, budaya kantor, istilah, contoh dialog |
| `docs/characters/petugas-panitia.md` | maskot & wajah brand |
| `docs/characters/kamu.md` | protagonis "kamu" |
| `docs/characters/kandidat-cast.md` | kandidat cast (belum final) |
| `docs/formats.md` | format konten, aturan hook, struktur cerita, spesifikasi video |
| `docs/visual-identity.md` | estetika, logo, banner, avatar, arah animasi |
| `docs/policy.md` | aturan konten wajib + status verifikasi fakta platform |
| `docs/business.md` | distribusi & monetisasi |
| `docs/production/tech-notes.md` | hardware, pipeline, engine, rencana skill, catatan uji teknis |
| `docs/production/workflow.md` | **workflow produksi Shorts (wajib diikuti, ada gerbang persetujuan)** |
| `docs/production/handoff-claude.md` | **status kerja terbaru, aturan tetap user, pipeline motionstyle, catatan teknis. Baca di awal sesi baru / di mesin lain** |
| `docs/story-intelligence/CLAUDE.md` | **Story Intelligence System D-082: mesin `/story`, 15 modul riset, skor, learning loop. Wajib sebelum membuat cerita** |
| `docs/story-intelligence/benchmark/` | **benchmark viral D-109: STORY_DIRECTOR (template A/B/C) · VIDEO_STYLE_GUIDE (visual/caption/audio) · VIRAL_VIDEO_PLAYBOOK (checklist & standar minimum). Acuan tiap episode baru; bagian ⚠ menunggu keputusan** |
| `docs/production/alur-cerita.md` | **alur cerita v2 D-081: premis & punch-up oleh user, gerbang G1–G8** |
| `docs/publish/performa.md` | angka tiap video + campur tangan user (dasar aturan cerita baru) |
| `docs/production/rules-produksi.md` | **aturan produksi global D-079: script, shot plan ≤90 frame, gerak/kamera, upload details** |
| `docs/brief-mapping-checklist.md` | pemetaan tiap bagian brief → dokumen turunan |
| `docs/research/` | hasil riset luar — **masukan, bukan keputusan** |
| `assets/brand/reference/` | gambar logo & banner referensi (diisi manual oleh user) |

Aturan: kalau dokumen turunan berbeda dengan brief, brief yang benar (kecuali ada entri lebih baru di
`decisions.md`). Konflik → catat di `open-questions.md`, minta persetujuan.

## Visi singkat
Organisasi fiktif **Panitia Hari Kiamat** mengurus hal mustahil (membagikan takdir, transformasi aneh, kejadian sial)
seperti urusan administrasi biasa. Institusinya serius total; situasinya sama sekali tidak serius — **kontras inilah
humornya**. Organisasi = **bingkai**, bukan plot utama; episode harus bisa dinikmati tanpa tahu lore.

## Keputusan final (ringkas — detail & ID di `docs/decisions.md`)
- Nama: Panitia Hari Kiamat — Bagian Distribusi Takdir.
- **Surat tugas** = signature. Hook Shorts bila dibuka surat tugas: dtk 0–1 tugas besar di layar + SFX stempel;
  dtk 1–3 kamera mundur memperlihatkan surat tugas resmi; header **tidak dibacakan**.
- Narasi **orang kedua** ("kamu"); penonton = protagonis.
- Nada default lucu → twist gelap (titik belok ±dtk 40–50), **dengan variasi** — jangan paksa satu struktur.
- **Petugas Panitia = Pak Darto** — maskot & wajah brand, bukan protagonis, suara deadpan.
- **"Kamu"** = protagonis yang berubah wujud tiap episode; ciri khas mata besar + syal merah ("Pita Tanda Penerima
  Tugas"), proporsi chibi.
- Lore inti: kiamat **terus ditunda karena berkas belum lengkap** (running gag). Hook: premis (0–1) → bingkai (1–3)
  → kalimat pilar (±2,5–6); teks dtk 0–1 boleh bervariasi.
- **Suara (D-094, menggantikan D-082 untuk episode baru):** narator utama **Janu**; suara horor kakek/laki-laki **Eyang**;
  suara horor perempuan/nenek **Bunaya** (`episodes/voices.json`). Video lama (George) tidak diubah kecuali diminta.
  Serial "Kakek Hilang" memakai narator cucu orang pertama (`docs/fase2/serial-kakek-hilang.md`).
- **Aturan produksi global (D-079)** → `docs/production/rules-produksi.md`, wajib tiap episode baru:
  - formula script: hook absurd → setting → eskalasi → pivot → twist, dengan twist sebagai kata terakhir yang diucapkan;
  - shot ≤ 90 frame dan sudut tidak berulang;
  - karakter selalu hidup (idle, kedip, menghadap arah jalan) dan selalu ada gerak sekunder;
  - kamera selalu merayap; hard cut hanya untuk lompatan tempat/waktu (2 episode uji B-5, D-110);
  - upload: judul < 70 karakter + 3 alternatif + 15–20 tag + 3 hashtag;
  - narasi tetap Indonesia; engine 2D default, 3D hanya bila sepadan.
- Audiens **15–35**, bukan konten anak (tidak "made for kids"); bahasa Indonesia dulu, siap lokalisasi Inggris.
- **Shorts 9:16 1080×1920 ±60 dtk** utama (YT Shorts, TikTok, IG Reels, FB Reels); video panjang **16:9** sekunder,
  YouTube saja.
- **Satu channel YouTube**, tanpa channel duplikat.
- **Tanpa referensi teologis**; "Departemen Akhirat" dihapus.
- **Hindari hook generik** ("Bayangkan jika…", "Bagaimana jika…", "Coba bayangin…", "Apakah kamu pernah berpikir…").
- Satu **clean master tanpa watermark**; packaging/metadata/safe zone per platform boleh beda & dikonfigurasi
  terpisah.

## Aturan konten WAJIB (lengkap di `docs/policy.md`)
- Tidak ada malaikat, Tuhan, surga, neraka, nabi, kitab suci, tokoh agama. Kematian/akhir hanya sebagai urusan
  administrasi abstrak. Yang ditertawakan birokrasi, bukan agama.
- Boleh: ironi pahit, kesepian, kehilangan, misteri, ending merinding.
- **Dilarang:** gore, kekerasan eksplisit, bunuh diri, penderitaan detail, jumpscare suara keras.
- Hindari pola inauthentic/mass-produced content: setiap episode beda nyata (cerita, visual, struktur).
- Tidak menyindir instansi pemerintah / tokoh nyata. Seragam & emblem fiktif (bukan Garuda, Korpri, dll).
- Cerita, karakter, suara orisinal. AI voice wajib lisensi komersial; dilarang meniru suara orang terkenal.
- Disclosure AI: evaluasi per video & per platform — animasi **tidak otomatis** bebas disclosure.
- Fakta kebijakan/monetisasi: wajib sumber resmi + tanggal cek; pisahkan kebijakan resmi / benchmark / estimasi /
  asumsi; bukan angka permanen.

## Fase kerja (tunggu persetujuan eksplisit user di akhir SETIAP fase)
- **Fase 0** — dokumen, struktur proyek, cek prasyarat. *(disetujui)*
- **Fase 1** — eksplorasi kreatif → `docs/fase1/eksplorasi-kreatif.md`; keputusan D-016…D-024.
- **Fase 2** — beberapa naskah LENGKAP (bukan outline).
- **Fase 3** — blueprint & sistem produksi (sekuens animasi, evaluasi repo mromidev, skema JSON episode, character
  sheet vektor + rig cutout Petugas, template pilot 9:16 dimulai dari "Petugas mencap surat tugas").
- **Fase 4** — validasi bisnis (publikasi lintas platform, monetisasi per tahap, rencana 30 hari, analitik).

## Cara kerja
- **Cerita → skill `/story`** (`docs/story-intelligence/`): evaluasi ide → mesin cerita → arsitektur → retensi → naskah →
  edit → skor 12 kriteria → G4 user. Hook "Kalo/Kenapa" (D-065) boleh, bukan wajib.
- **Alur cerita v2 (D-081, `docs/production/alur-cerita.md`):** premis & inti rasa dari user. Claude langsung
  menulis paket A–F (D-111: konsep, 3 hook, storyline, script bertimestamp, arahan visual, audit retensi; sudut
  alternatif di bagian A). **User memoles & mengunci naskah sebelum VO.** Jangan membuat premis atas inisiatif sendiri dan jangan
  menambah aturan formula tanpa data `docs/publish/performa.md`. Ritme 2–3 video/minggu, upload berjarak.
- Kolaborator kreatif, bukan asisten pasif: kalau ide lemah, bilang; kalau ada arah lebih baik, usulkan + alasan.
- Jangan buru-buru coding sebelum arah kreatif kuat. Jangan sempitkan konsep jadi template terlalu dini. Jangan
  korbankan orisinalitas demi automasi.
- Ambisius, eksperimental, berpikir visual, naratif, dan komersial sekaligus.
- **Tunjukkan diff** sebelum perubahan besar pada dokumen atau kode.
- **Jangan menambah dependency / install paket / ubah konfigurasi sistem tanpa izin.**
- **Tanya** untuk keputusan kreatif yang belum ditentukan; jangan memutuskan sendiri; jangan menyelesaikan
  open question sepihak.
- Jangan menimpa atau menghapus file yang sudah ada tanpa izin.
- Hasil riset = masukan, bukan keputusan.

## Teknis singkat (detail di `docs/production/tech-notes.md`)
- **Sejak 2026-12-09 (D-115) mesin video = skill `motionstyle` (HyperFrames + GSAP + Three.js); Remotion dihapus.**
  Catatan Remotion di bawah tinggal sejarah. Pipeline aktif & status terbaru: `docs/production/handoff-claude.md`.
- MacBook Pro M1 Pro, 16 GB RAM. Node 22, Python 3.12, FFmpeg 7.1, Git 2.50.
- Arah engine: data terstruktur (JSON) untuk cerita/aksi/kamera/suara; sistem **paling kecil** yang bisa membuat
  pilot berkualitas. Birokrasi 2D; cerita 2D/2.5D ringan; 3D hanya bila sepadan.
- Remotion: set `REMOTION_TMP` (bundle menyalin `public/` ke temp). Catatan uji: pin
  `@react-three/postprocessing@3.0.4`; CLI `remotion render` crash di path proyek ini → pakai
  `scripts/render-video.mjs` (API).
- Kode di `src/`, `scripts/`, `out/` saat ini = **eksperimen pra-brief**, bukan kode produksi.
- Skill proyek direncanakan di `.claude/skills/` (brand-bible, surat-tugas, hook-writer, script-narasi,
  judul-deskripsi, thumbnail) — dibuat **setelah** arah kreatif kuat.
- Skill global `~/.claude/skills/cartoon-3d-short/` (repo mromidev) berisi aturan yang bertentangan dengan brief
  (English only, no captions). Jangan ikuti aturan kontennya untuk proyek ini.
