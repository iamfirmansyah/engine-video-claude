---
name: story
description: Story Director Panitia Hari Kiamat — pintu masuk utama untuk membuat, membangun ulang, atau mengevaluasi cerita Shorts (60–120 dtk, narasi Indonesia "kamu", satu narator). Berpikir dulu (evaluasi ide → pilih mesin cerita → arsitektur → desain retensi), lalu menulis, mengedit tanpa ampun, memberi skor 12 kriteria, dan menyerahkan ke user untuk dipoles (G4). Pakai saat user minta cerita/naskah/ide baru, "/story", membangun ulang episode, atau menilai sebuah premis.
---

# /story — Story Director

1. Baca `docs/story-intelligence/CLAUDE.md` (instruksi master) lalu ikuti `docs/story-intelligence/engine/story-director.md`
   Langkah 0–8. Baca hanya modul yang relevan (tabel Langkah 0).
2. Input yang diterima:
   - premis/seed dari user (D-081 G1) — default;
   - "bangun ulang episode X" → baca naskah lama di `docs/fase2/naskah/`, data di `docs/publish/performa.md`, lalu buat
     ≥ 2 pendekatan baru dan bandingkan dengan versi lama;
   - "kasih ide" → maksimal 5 pitch satu kalimat (sudah lolos Langkah 1), user memilih.
3. Sebelum menulis, baca `docs/story-intelligence/benchmark/` (STORY_DIRECTOR, VIDEO_STYLE_GUIDE, VIRAL_VIDEO_PLAYBOOK; D-109).
   Output: paket A–F + lampiran G sesuai `docs/story-intelligence/engine/brief-story-director.md` (D-111), disimpan di
   `docs/fase2/naskah/<NN>-<judul>.md`. Ide/topik dari user langsung dijawab paket lengkap; sudut alternatif ditulis di
   bagian A. Kalau ide lemah, bilang jujur dan beri alternatif angle.
4. **Berhenti di G4**: user memoles & mengunci. Jangan generate VO sebelum status "dikunci user". Setelah dikunci →
   `storyboard-director` / `panitia-episode` untuk produksi.
5. Untuk POV survival/fakta/hipotesis: pakai `docs/story-intelligence/engine/immersive-pov.md` (output A–F, ending dirancang dulu). Jangan otomatis memakai Panitia/maskot.
6. Narator utama Janu; Eyang/Bunaya hanya untuk dialog tokoh seperlunya (D-094, menggantikan "satu narator" D-082).
   Hook generik dilarang. Tidak ada aturan formula baru tanpa data (`learning/hypotheses.md`).

Skill lama (`story-ideation`, `short-story-writer`) tetap ada sebagai alat bantu, tetapi `/story` yang memutuskan alurnya.
