# Pertanyaan terbuka & temuan

> Daftar keputusan yang **belum disetujui**. Jangan diselesaikan sepihak. Kalau sudah diputuskan user: pindahkan
> ke `docs/decisions.md` (entri baru bertanggal) dan tandai di sini "→ D-xxx".

## A. Dari MASTER BRIEF §19 (2026-11-25)
| ID | Pertanyaan | Konteks | Rencana dibahas |
|---|---|---|---|
| Q-001 | Ketersediaan handle "Panitia Hari Kiamat" di YouTube/TikTok/Instagram/Facebook | sedang dicek manual oleh user | sebelum publikasi |
| Q-002 | Pakai atau hindari humor singkatan **"PHK"** | PHK umum = pemutusan hubungan kerja | Fase 1 |
| Q-003 | **Nama pribadi** Petugas Panitia | kandidat diusulkan di Fase 1-B | Fase 1 |
| Q-004 | Konfirmasi skema **dua suara** (narator pendongeng + petugas deadpan) | status "sementara" di brief §13 | Fase 1 |
| Q-005 | **Ciri khas visual "kamu"** | Kandidat A/B/C/A+B. Eksperimen pra-brief: user memilih **A+B** (`docs/keputusan-karakter.md`, `out/fase2/model_AB.jpg`) — tapi dengan gaya template mromidev, bukan gaya yang serasi dengan Petugas chibi. Perlu konfirmasi: tetap A+B? | Fase 1 |
| Q-006 | **Sumber suara** (sendiri / voice actor / AI voice) | AI voice wajib lisensi komersial | Fase 1–3 |
| Q-007 | **Gaya thumbnail** | | Fase 1–3 |
| Q-008 | **Desain master** Petugas: digambar ulang sendiri, ilustrator, atau AI + vektorisasi | terkait hak cipta gambar AI (bukan nasihat hukum) | Fase 1–3 |
| Q-009 | Seberapa jauh memakai **repo mromidev** | data uji teknis ada di `docs/production/tech-notes.md` §3 | Fase 3 |

## B. Belum tersedia / belum bisa dipastikan (Fase 0)
| ID | Item | Status |
|---|---|---|
| Q-T01 | Gambar referensi logo & banner di `assets/brand/reference/` | **folder kosong** — deskripsi karakter belum bisa dicocokkan dengan gambar |
| Q-T02 | Sumber resmi + tanggal cek untuk klaim kebijakan P1–P8 (`docs/policy.md` §C) | belum diverifikasi |
| Q-T03 | Apakah aturan brief di luar daftar §18 (subtitle burned-in, avatar sederhana, dua tingkat detail karakter, durasi video panjang 8–12 mnt, safe zone, dll.) juga berstatus **final**? | ambigu; saat ini dicatat sebagai ketentuan brief, bukan entri decisions.md. **Durasi video panjang dijawab user: 8–20 mnt (D-107, 2026-12-04)**; butir lain masih terbuka |
| Q-T04 | Kode warna palet, font/tipografi, desain stempel, tekstur kertas | tidak ada di brief |
| Q-T05 | Jadwal upload & rasio Shorts : video panjang | tidak ada di brief (Fase 4) |

## C. Temuan konflik / ambiguitas (butuh persetujuan user)
| ID | Temuan | Opsi |
|---|---|---|
| F-01 | **Hook surat tugas vs pola pilar.** Aturan hook (D-002) mengisi detik 0–3 dengan teks tugas + stempel + kamera mundur, header tidak dibacakan. Pola Timeline/Taruhan/Twist berupa kalimat narasi. Belum jelas urutannya: kalimat pilar dibacakan setelah detik 3, atau menggantikan teks tugas? | putuskan di Fase 1-C |
| F-02 | **Audiens berubah.** Instruksi pra-brief (Fase 1 lama): "semua umur, bukan konten anak". Brief: "15–35, bukan konten anak". decisions.md mengikuti brief (D-007). | konfirmasi bahwa brief menggantikan instruksi lama |
| F-03 | **Caption.** Skill referensi `cartoon-3d-short` mengatur "No captions". Brief mewajibkan **subtitle burned-in**. Brief yang diikuti; skill referensi perlu di-override bila dipakai. | konfirmasi |
| F-04 | **"Tanpa edit ulang" vs packaging per platform.** Brief §12: satu file master diupload tanpa edit ulang. Aturan E: audio/cover/caption/CTA boleh berbeda per platform. Tafsiran sementara: video master identik, packaging beda. Kalau audio berbeda per platform (mis. musik trending), berarti ada render audio terpisah. | konfirmasi tafsiran |
| F-05 | **Klaim "sudah diverifikasi"** di brief §16 bersumber pemberitaan, bukan sumber resmi (aturan D). Dicatat sebagai "belum diverifikasi resmi". | user/riset Fase 4 |
| F-06 | **Disclosure AI.** Brief §14 "umumnya tidak wajib" vs aturan D "jangan anggap otomatis bebas". Dicatat: evaluasi per video. | tidak perlu keputusan sekarang |
| F-07 | **Pekerjaan sebelum brief (pra-brief) di workspace yang sama** — berpotensi bentrok dengan aturan Fase 0: (a) repo mromidev sudah di-clone ke `~/.claude/skills/cartoon-3d-short/` (skill itu aktif global & aturannya — English only, no captions, satu nada suara — bertentangan dengan brief); (b) `npm install` dependency Remotion/three di proyek; (c) `REMOTION_TMP` ditambahkan ke `~/.zshrc`; (d) render percobaan; (e) kode eksperimen di `src/`, `scripts/`, `out/`; (f) di Fase 0 ini, skill `channel-bible` & `hook-writer` (pra-brief) **dipindahkan** ke `docs/archive/skills-v0-si-kamu/` supaya tidak termuat otomatis — dipindah, tidak dihapus. | Putuskan: biarkan / kembalikan skill ke `.claude/skills/` / nonaktifkan skill global `cartoon-3d-short` / bersihkan `~/remotion-tmp` (1,1 GB) |
| F-08 | **Penomoran fase bertabrakan.** "Fase 1–3" lama (setup pipeline, eksperimen karakter, skill channel) ≠ Fase 0–4 brief. Dokumen baru memakai penomoran brief; hasil lama ditandai "pra-brief". | konfirmasi |
| F-09 | **"Kamu" harus serasi dengan Petugas** (chibi, kepala besar), sementara eksperimen A+B memakai proporsi template (±3,5 kepala). | terkait Q-005 |
| F-10 | Nama kerja **"Si Kamu"** dari eksperimen pra-brief — bukan nama resmi; tidak dipakai di dokumen baru. | info |

## D. Status per 2026-11-25 (setelah keputusan Fase 1)
| ID | Status |
|---|---|
| Q-002 | ✅ → D-017 |
| Q-003 | ✅ → D-016 (Pak Darto) |
| Q-004 | ✅ → D-022 |
| Q-005 | ✅ → D-018 |
| Q-T04 | ◐ sebagian → D-023 (palet); font, desain stempel, tekstur kertas masih terbuka |
| F-01 | ✅ → D-019 |
| F-09 | ✅ → D-018 (redesain chibi) |
| Masih terbuka | Q-001, Q-006, Q-007, Q-008, Q-009, Q-T01, Q-T02, Q-T03, Q-T05, F-02…F-08, F-10 |

## E. Baru (2026-11-25, setelah referensi visual user)
| ID | Pertanyaan | Konteks |
|---|---|---|
| Q-010 | **Look visual**: A (2,5D ala REF-A), B (2D datar ala REF-B), atau C (hibrida) | `docs/research/2026-11-25-referensi-visual.md`; menentukan tahap 2 workflow |
| Q-011 | Izin install pengenal suara multibahasa (Whisper) untuk timing kata asli bahasa Indonesia | workflow tahap 3; tanpa ini timing kata = estimasi |

## F. Baru (2026-11-26, data performa channel)
| ID | Pertanyaan | Konteks |
|---|---|---|
| Q-012 | ⚠ 7 video sudah di-takedown (2026-11-26); kalau datanya hilang, Q-012 dijawab lewat upload berikutnya. Untuk 1–2 video dengan 2–5 view (mis. Kunang): berapa **tayangan di feed** dan **"Stayed to watch"** (dulu "viewed vs. swiped away") di YouTube Studio? Hampir tak pernah tampil = masalah distribusi; tampil tapi digeser = masalah hook/cerita. | `docs/publish/performa.md`, D-081 |
| Q-013 | Di Dino, Pengganti, dan Voyager, bagian mana yang paling banyak diubah user: premis, hook, punchline, ending, atau cover/judul? Jawabannya jadi dasar aturan cerita berikutnya. | D-081, gerbang G4 |
| Q-014 | Backlog 14 video jadi yang belum diunggah (06b, 11, 16–27): mana yang layak diunggah, dipoles, atau disimpan? | `docs/production/alur-cerita.md` |
| Q-015 | Keenam naskah uji Story Intelligence tidak memakai bingkai Panitia, sesuai H-04 (lore menurunkan kejelasan). Tetapi D-045/D-046 masih mewajibkan "kalimat aturan" dan Panitia sebagai bingkai. Pensiunkan D-045 (Panitia jadi opsional per cerita), atau pertahankan? | `docs/story-intelligence/tests/README.md` |
| Q-016 | Skor uji menumpuk di 8,0. Perlu penilai buta (agen terpisah yang tidak menulis naskah) sebelum G4? | sama |
| Q-017 | Akun ElevenLabs masih **tier Free** (cek API 2026-11-29). Setahu Claude paket Free tidak memberi lisensi komersial (wajib atribusi), sementara `CLAUDE.md` mewajibkan lisensi komersial untuk suara AI. **Belum diverifikasi ke halaman harga resmi.** Perlu dicek sebelum monetisasi. **Terverifikasi 2026-11-29 (respons API 402 `paid_plan_required`):** akun Free tidak bisa memakai suara Voice Library lewat API, jadi casting D-094 (Janu/Eyang/Bunaya) baru bisa dipakai setelah upgrade. | `CLAUDE.md` aturan konten; `docs/policy.md` |
| Q-018 | Pola visual dari riset "Planet Menghilang" (`docs/research/2026-12-02-referensi-planet-menghilang.md`) dipakai di ep 39 v2. Jadikan aturan produksi global (masuk `docs/production/rules-produksi.md`)? Isinya: 3–5 lokasi tetap yang berubah keadaan, kejadian visual tiap ≤1,5 dtk, kartu bab (slip laporan) + kilat tiap 12–20 dtk, tanpa shot "latar polos + 1 objek kecil" >1 dtk, palet berganti per bab. Juga: apakah Pak Darto sebagai penjaga "Pos Pemantau Langit" boleh jadi pemeran tetap episode WHAT IF? | ep 39 v2, D-100 |
| Q-019 | ✅ **DIJAWAB user 2026-12-03 ("Apa adanya") → D-104: pengecualian khusus episode ini.** **Konflik aturan (2026-12-02):** user minta storyline "Gimana Kalau Matahari Terbit dari Barat?" dibuat **tanpa diubah**. Isinya bertentangan dengan aturan dasar proyek:<br>- menyebut ajaran Islam, hadis, taubat, dan sujud;<br>- visual masjid dan orang berdoa;<br>- hook "Bayangin…" (dilarang).<br>Aturan yang dilanggar: D-010 (tanpa referensi teologis), `docs/policy.md` §1, dan `CLAUDE.md` "Aturan konten WAJIB". Produksi menunggu keputusan user:<br>(a) pengecualian tertulis untuk episode ini, atau aturannya dicabut;<br>(b) versi tanpa referensi agama;<br>(c) batal. | `CLAUDE.md`; `docs/policy.md`; D-010 |

## G. Baru (2026-12-07, benchmark viral-01, D-109)
Bagian ⚠ di `docs/story-intelligence/benchmark/` (ringkasan di `VIRAL_VIDEO_PLAYBOOK.md` §11 dan `VIDEO_STYLE_GUIDE.md` §0.2) belum diadopsi.

| ID | Pertanyaan | Konteks |
|---|---|---|
| Q-020 | ✅ **DIJAWAB user 2026-12-07 → D-110:** diuji dalam bentuk aman (pilihan A/B hanya teks layar); khusus Format D, narator boleh bertanya pilihan di akhir (1 video uji, B-6). **Template C (ending pilihan A/B, dari V3):** boleh diuji? Ending yang menyerahkan pilihan ke penonton bertabrakan dengan D-046 (pertanyaan harus terjawab) dan D-079 (twist = kata terakhir yang diucapkan). Bentuk kompatibel yang diusulkan: twist tetap diucapkan, pilihan A/B hanya teks layar di kartu penutup. | `STORY_DIRECTOR.md` Template C; eksperimen B-6 |
| Q-021 | ✅ **DIJAWAB user 2026-12-07 → D-110:** varian "kamu" sebagai pengamat skeptis boleh diuji 2–3 video (B-3); orang ketiga penuh tidak. **Narasi orang ketiga / pengamat** (V1 dan V2 bercerita tentang orang lain): tetap "kamu" saja, atau boleh diuji sebagai varian? Usulan tengah dari benchmark: "kamu" sebagai pengamat skeptis + pelaku deadpan (B-3). | `STORY_DIRECTOR.md` §1; `CLAUDE.md` root (narasi orang kedua) |
| Q-022 | ✅ **DIJAWAB user 2026-12-07 → D-110:** diuji di 2 episode baru (B-5); kalau tidak lebih baik, kembali ke D-079. **Hard cut di dalam adegan:** ketiga referensi memotong keras tiap 1,5–3 dtk, termasuk di dalam satu adegan; D-079 hanya mengizinkan hard cut untuk lompatan tempat/waktu. Tetap D-079, atau uji 1 video re-cut (B-5)? Batas shot ≤ 90 frame sudah sejalan. | `VIDEO_STYLE_GUIDE.md` §0.2; `rules-produksi.md` §3 |
| Q-023 | ✅ **DIJAWAB user 2026-12-07 → D-110:** dicatat B-2, B-3, B-5, B-6; B-1 dan B-4 belum. **Eksperimen B-1…B-6** (caption karaoke, belokan di 55–65%, "kamu" pengamat, meteran persisten, hard cut, ending A/B): mana yang dicatat di `learning/hypotheses.md` dan diuji di episode berikutnya? Catatan lain: syal merah "kamu" mirip properti di V3 (tidak perlu diubah, hanya dicatat agar tidak meniru visualnya). | `VIRAL_VIDEO_PLAYBOOK.md` §10 |
