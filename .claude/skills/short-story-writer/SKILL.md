---
name: short-story-writer
description: Mengubah konsep cerita yang SUDAH DISETUJUI menjadi naskah narasi lengkap 60–120 dtk untuk Panitia Hari Kiamat (bahasa Indonesia lisan, orang kedua "kamu", satu narator) — hook, konflik, eskalasi, reveal, ending; lalu mengkritik, menulis ulang bagian lemah, memvalidasi logika & retensi, dan menghasilkan naskah siap rekam. Pakai setelah user memilih premis dari story-ideation.
---

# short-story-writer

> **D-082:** pintu masuk cerita sekarang skill **`/story`** (`docs/story-intelligence/`). Skill ini alat bantu saja. Satu narator saja.
> **WAJIB (D-081): `docs/production/alur-cerita.md`.** Premis & inti rasa dari user (G1). Claude menawarkan 2 sudut (G2), lalu menulis draf (G3). **User memoles & mengunci naskah (G4) sebelum VO.** Formula/rubrik hanya alat cek. Ritme 2–3 video/minggu. Catat angka di `docs/publish/performa.md`.
> **Di skill ini (D-081):** prasyarat = premis dari user (G1) + sudut pilihan user (G2). Hasil = draf (G3) dengan maksimal 3 titik yang diragukan, **bukan** naskah final. Kritik diri dan rubrik dipakai diam-diam sebagai alat cek, tidak dipamerkan sebagai skor. Berhenti di G4: user memoles, lalu tandai status "dikunci user" + catat apa yang user ubah.

Prasyarat: konsep sudah dipilih/disetujui. Kalau user baru minta ide → pakai `story-ideation`, bukan skill ini.

## Baca dulu
`references/craft.md` (fondasi, bentuk cerita, hook, ending, narasi Indonesia, pola AI yang dilarang),
`references/rubric.md`, `../story-research/references/lessons-from-our-episodes.md`, `CLAUDE.md` (policy).


> **WAJIB (D-078/D-079):** baca `docs/production/rules-produksi.md` sebelum mulai. Ringkas: narasi Indonesia dengan formula hook → setting → eskalasi → pivot → twist (twist = kata terakhir yang diucapkan; ajakan komentar hanya teks layar); shot ≤ 90 frame dan sudut tidak berulang; karakter selalu idle/berkedip dan menghadap arah jalan; selalu ada gerak sekunder; kamera selalu merayap; hard cut hanya untuk lompatan tempat/waktu; white flash 6 frame untuk lompatan waktu; twist = musik berhenti + low hit + push-in + roll; upload: judul < 70 karakter + 3 alternatif + 15–20 tag + 3 hashtag; maksimal 2 suara (George + Lily); engine 2D default, 3D hanya bila sepadan.

## Langkah
1. **Fondasi** (isi semua, satu baris tiap butir): pertanyaan utama · keinginan/kebutuhan/luka "kamu" · taruhan ·
   reveal + tempat tanam (≥ 2) · rasa akhir · bentuk cerita (craft §2).
2. **Kerangka ketukan** 8–14 baris: tiap baris = fungsi (Tanya/Taruhan/Belok/Pilihan/Jawab) + apa yang terlihat.
3. **Draf naskah** dalam tabel (kolom: # · narasi · fungsi · visual · tag). Bahasa lisan, kalimat pendek, angka ditulis
   kata, `[jeda Xs]` seperlunya, `[HENING: Xs]` di puncak emosi, `[TEKS LAYAR: …]` untuk ucapan tokoh lain.
4. **Kritik diri (wajib, tertulis):** nilai dengan rubrik; daftar 3 kelemahan terbesar dengan bukti baris.
   Cek khusus:
   - Bisakah penonton menceritakan ulang dalam satu kalimat setelah sekali tonton?
   - Apakah ada baris yang bisa dihapus tanpa mengubah cerita? → hapus.
   - Apakah twist bisa ditunjuk tanamnya (2 baris)? Apakah "kamu" memilih sesuatu?
   - Apakah ada lelucon/lore di puncak emosi? Nasihat di akhir? Pola AI (craft §7)?
5. **Tulis ulang** bagian lemah. Ulangi kritik sekali lagi bila skor Hook/Clarity < 7.
6. **Validasi akhir:** logika & kontinuitas (siapa tahu apa, kapan), durasi (±2,2–2,6 kata/dtk; hitung kata),
   fakta (sumber + tanggal), policy.
7. **Output** → `docs/fase2/naskah/<NN>-<judul>.md`: fondasi, tabel naskah final, skor rubrik akhir (dengan bukti),
   catatan fakta & kepatuhan, daftar aset (pakai ulang vs baru).
8. **Berhenti** dan minta persetujuan naskah sebelum storyboard/VO (kecuali user sudah mendelegasikan).

## Aturan narator
**Satu narator saja (D-082):** George. Ucapan tokoh lain → kalimat tidak langsung atau `[TEKS LAYAR]`. Petugas Darto visual saja. Tandai kolom suara (G/L). CTA opsional (D-052): default tanpa CTA.
