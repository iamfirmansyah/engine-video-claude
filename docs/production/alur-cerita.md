# Alur cerita v2: premis & punch-up oleh user (D-081, 2026-11-26)

## Kenapa berubah
Data channel per 2026-11-26 (`docs/publish/performa.md`):
- Tiga video yang naik (Dino 1,1 rb, Pengganti 1,3 rb, Voyager 409) adalah episode dengan **campur tangan user paling
  banyak**. Dino, misalnya, direvisi empat kali dengan kritik langsung dari user.
- Tujuh video yang lebih baru dan lebih "full AI" mendapat 2–5 view.
- Sebagian bisa jadi faktor distribusi atau umur video (belum dicek di Studio, Q-012). Tetapi kesimpulan user masuk
  akal: **selera user adalah filter utama**, dan formula/rubrik tidak bisa menggantikannya.

## Prinsip
1. **Premis & inti rasa milik user.** Claude tidak mengusulkan premis atas inisiatif sendiri. Kalau user minta ide,
   Claude menawarkan maksimal 5 pitch, masing-masing satu kalimat.
2. **Formula, rubrik, dan `rules-produksi.md` bagian SCRIPT hanya alat cek**, bukan mesin pembuat cerita. Skor rubrik
   tidak lagi dipakai untuk "meyakinkan" user.
3. **Tidak ada aturan formula baru** kecuali didukung data `performa.md`.
4. **Kualitas di atas kuantitas.** Ritme 2–3 video per minggu, diunggah berjarak, bukan beberapa sekaligus.

## Gerbang (✋ = wajib persetujuan user; tidak boleh dilewati)
| # | Gerbang | Siapa | Hasil |
|---|---|---|---|
| G1 ✋ | **Premis** | user memberi seed (situasi/ide/rasa), atau memilih/mengubah salah satu pitch | premis 1 kalimat + "rasa yang dicari" (kata user sendiri) |
| G2 | **Sudut** (digabung ke G3 sejak D-111) | Claude riset fakta bila perlu, memilih sudut terbaik, dan menulis 1 sudut alternatif singkat di bagian A paket. Kalau ide lemah, Claude bilang jujur dan berhenti di alternatif angle | user boleh minta ganti sudut saat G4 |
| G3 | **Paket A–F** (D-111) | Claude menulis paket sesuai `docs/story-intelligence/engine/brief-story-director.md`: konsep, 3 hook, storyline, script bertimestamp, arahan visual, audit retensi, ditambah lampiran (fakta & policy, skor singkat, 3 judul, cover, maksimal 3 titik yang Claude ragukan) | paket di `docs/fase2/naskah/<NN>-<judul>.md` |
| G4 ✋ | **Punch-up user** | user mengubah kalimat langsung, minimal membaca ulang hook, punchline, dan ending. Claude boleh menawarkan alternatif per baris, tapi keputusan ada di user | status naskah **"dikunci user"** + catatan apa yang user ubah |
| G5 | **VO** | dibuat hanya setelah G4 (hemat kuota) | mp3 + timeline |
| G6 | **Produksi** | Claude, mengikuti `rules-produksi.md` bagian gerak, kamera, dan shot | mp4 + cover + upload details |
| G7 ✋ | **Review sebelum upload** | user menonton video, memilih judul dari 3 alternatif, dan menyetujui cover | siap unggah |
| G8 | **Data** | user/Claude mencatat angka di `performa.md` pada hari ke-2 dan ke-7 | bahan pelajaran |

**Catatan G4:** kolom "apa yang user ubah" adalah data paling berharga. Dari situ aturan cerita berikutnya disusun
(bukan dari formula umum).

## Backlog yang belum diunggah
Ada 14 video jadi yang belum diunggah:
- **"Full AI" (tanpa G1/G4):** episode 11, 16–26.
- **06b:** dinilai kurang oleh user, tidak di-render ulang (D-052).
- **27-bayangan:** naskah dari user.

**Aturannya:**
- Tidak diunggah sekaligus.
- User menyaring dulu mana yang layak.
- Yang terpilih boleh dipoles naskahnya (G4). VO ulang hanya bila sepadan dengan kuota.
