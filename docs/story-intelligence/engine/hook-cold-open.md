# Hook Engineering: Cold Open & Open Loop (D-087; spesifikasi dari user, 2026-11-27)

Dipakai `/story` di Langkah 4–5 (`story-director.md`) dan di `immersive-pov.md`. Jangan selalu memulai cerita dari
kronologi awal.

## Sebelum menulis naskah final, identifikasi
- adegan paling menegangkan;
- fakta paling mengejutkan;
- keputusan paling berisiko;
- konsekuensi paling tidak terduga;
- momen yang membuat penonton ingin tahu penyebabnya.

Pilih **satu** momen paling kuat sebagai hook pembuka.

## Teknik
1. **Cold Open:** mulai dari potongan adegan yang benar-benar terjadi di tengah atau akhir cerita.
2. **Open Loop:** beri informasi yang memunculkan pertanyaan, lalu tahan jawabannya.
3. **Curiosity Gap:** penonton tahu cukup banyak untuk penasaran, tapi belum cukup untuk paham keseluruhannya.
4. **Backtrack:** setelah hook, kembali ke awal kejadian secara natural, misalnya "Sepuluh menit sebelumnya…". Variasikan
   jembatannya, jangan selalu sama.
5. **Payoff:** pertanyaan dari hook **wajib** dijawab menjelang akhir.

## Aturan
- **Isi hook:**
  - hook berasal dari kejadian nyata di dalam cerita, bukan adegan baru yang tidak pernah terjadi;
  - jangan bocorkan penyelesaian atau twist utama;
  - jangan pakai clickbait yang tidak dibayar oleh isi cerita.
- **Bahasa:**
  - jangan selalu memakai "Tapi masalahnya…";
  - hook generik dilarang ("Bayangkan jika kamu…" dkk.);
  - bahasa Indonesia percakapan, dan bisa dipahami sekali dengar.
- **Tujuan:** maksimalkan rasa penasaran, bukan sekadar dramatisasi.
- **Jangan merusak cerita yang sudah bagus demi hook yang lebih dramatis.** Kalau hook lama sudah kuat, katakan itu.

## Workflow (wajib, tertulis di paket cerita)
1. Tulis storyline lengkap dulu.
2. Identifikasi **3 momen terkuat**.
3. Buat **5 alternatif hook** dari momen-momen itu.
4. Nilai tiap hook (1–10):
   - **Curiosity:** penonton ingin tahu jawabannya?
   - **Stakes:** seberapa besar risikonya?
   - **Clarity:** langsung dipahami?
   - **Payoff:** apakah cerita benar-benar menjawab hook?
   - Hook yang membocorkan twist otomatis mendapat Payoff ≤ 3.
5. Pilih hook terbaik.
6. Susun ulang: **Cold Open → Backtrack → Escalation → Climax → Payoff.**

## Re-cut hemat kuota (untuk video yang sudah jadi)
- Pakai ulang klip VO yang sudah ada (satu klip per segmen di `episode.json`).
- Ubah urutan segmen, lalu generate hanya **kalimat jembatan baru** (biasanya 20–60 karakter).
- Visual cold open memakai shot asli dari adegan itu.
- Shot plan dan musik dibangun ulang dari timeline baru.
