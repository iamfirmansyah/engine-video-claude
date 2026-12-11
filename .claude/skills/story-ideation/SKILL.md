---
name: story-ideation
description: Menghasilkan premis cerita orisinal untuk Panitia Hari Kiamat (Shorts 60–120 dtk, narasi orang kedua "kamu") — minimal 10 premis lintas genre & mesin premis, dinilai dengan rubrik 10 kriteria, lalu 3–5 terkuat dipresentasikan dengan alasan. Pakai saat user minta ide/konsep/story baru. JANGAN menulis naskah lengkap di skill ini.
---

# story-ideation

> **D-082:** pintu masuk cerita sekarang skill **`/story`** (`docs/story-intelligence/`). Skill ini alat bantu saja. Satu narator saja.
> **WAJIB (D-081): `docs/production/alur-cerita.md`.** Premis & inti rasa dari user (G1). Claude menawarkan 2 sudut (G2), lalu menulis draf (G3). **User memoles & mengunci naskah (G4) sebelum VO.** Formula/rubrik hanya alat cek. Ritme 2–3 video/minggu. Catat angka di `docs/publish/performa.md`.
> **Di skill ini (D-081):** jangan buat premis atas inisiatif sendiri. Kalau user minta ide: **maksimal 5 pitch, masing-masing satu kalimat**, tanpa tabel skor panjang. User memilih atau mengubah. Langkah di bawah (≥10 premis + rubrik) hanya dipakai bila user minta eksplorasi besar.

## Input yang dibaca dulu
- `../story-research/references/lessons-from-our-episodes.md` (apa yang disukai/ditolak user)
- `references/premise-engines.md` (12 mesin premis + palet genre + pagar policy)
- `../short-story-writer/references/rubric.md` (rubrik 1–10)
- `docs/decisions.md` (keputusan final terbaru; D-044…D-053) dan daftar episode yang sudah dibuat
  (`docs/fase2/naskah/`) supaya tidak mengulang.

## Langkah
1. **Batasan sesi:** durasi, genre yang diminta (atau "bebas"), aset yang ingin dipakai ulang, tema/momen
   (mis. fakta yang sedang ramai).
2. **Tulis ≥ 10 premis**, masing-masing 3 baris:
   - *Logline* (1 kalimat, "kamu" sebagai protagonis aktif)
   - *Hook dtk 0–3* (apa yang **terlihat** + kalimat pertama ≤ 8 kata)
   - *Payoff* (reveal/ending + di mana ditanam)
   Label: mesin premis #, genre dominan + bumbu, rasa akhir.
   Variasi wajib: ≥ 6 mesin berbeda, ≤ 2 ide "jadi sesuatu", ≥ 3 genre berbeda, minimal 1 tanpa twist gelap.
3. **Saring cepat:** buang ide yang melanggar policy, butuh lore untuk dipahami, atau payoff-nya nasihat.
4. **Nilai** semua yang tersisa dengan rubrik (10 kriteria). Skor ≥ 7 wajib bukti. Jujur: jangan inflasi.
5. **Presentasikan 3–5 terkuat**: tabel skor + 2–3 kalimat kenapa kuat + kelemahan terbesar + cara menambalnya.
   Sebut juga 1 ide liar yang skornya lebih rendah tapi berpotensi (tandai sebagai taruhan).
6. **Berhenti.** Tunggu user memilih (atau, bila user sudah mendelegasikan, pilih yang tertinggi dan
   nyatakan alasannya) sebelum memanggil `short-story-writer`.

## Format output
```
### Batch premis — <tema/genre> (n=10)
| # | Judul kerja | Mesin | Genre | Logline | Hook dtk 0–3 | Payoff | Total |
### Top 3
1. <Judul> — 78/100
   Hook 8 (bukti …) · Original 8 (…) · Clarity 7 (…) · … 
   Kenapa kuat: … · Kelemahan: … · Tambalan: …
```

## Larangan
Premis "kamu menjadi X" beruntun; hook "Bayangkan jika…"; twist tanpa tanam; cerita deretan kejadian aneh;
moral yang diucapkan; referensi agama; gore/bunuh diri/jumpscare.
