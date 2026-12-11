# Panduan voice over: ElevenLabs Free → animatic

> 2026-11-25. Untuk **uji internal saja** (D-027: Free = non-komersial + wajib atribusi). Sebelum publikasi:
> upgrade ke Starter (lisensi komersial) atau rekam suara sendiri.

## Biaya kredit
Satu putaran penuh Gelas Tamu ≈ **576 karakter** (21 potongan). Kuota Free 10.000 kredit/bulan, jadi cukup untuk
±15 putaran plus take ulang per segmen.

## Langkah
1. **API key.** Di ElevenLabs: profil → *API Keys* → buat key (izin minimal: Text to Speech). **Jangan tempel key ke
   chat atau ke file proyek.**
2. **Pilih dua suara.** Uji di halaman Text to Speech dengan kalimat contoh:
   - *Narator* (pendongeng dramatis, hangat, ekspresif): "Hari pertama kamu jadi gelas… semuanya baik-baik aja."
   - *Pak Darto* (datar, dingin, lambat, birokratis): "Hm. Salah ketik."
   Pilih model **Multilingual v2**. **Penting:** di paket Free, suara Voice Library tidak bisa dipakai lewat API.
   Pakai suara bawaan atau buat sendiri dengan Voice Design. Cara audisi lengkap ada di `docs/production/pilih-suara.md`.
3. **Ambil voice ID.** Suara → ⋯ → *Copy voice ID*.
4. **Isi konfigurasi.**
   ```bash
   cp episodes/voices.example.json episodes/voices.json
   ```
   Lalu isi `voice_id` narator & darto di `episodes/voices.json` (file ini masuk `.gitignore`, tapi isinya bukan rahasia).
5. **Set key di terminal sendiri**, hanya berlaku untuk sesi terminal itu:
   ```bash
   export ELEVENLABS_API_KEY=isi_key_kamu
   ```
6. **Cek tanpa biaya:**
   ```bash
   node scripts/vo/generate-vo.mjs 01-gelas-tamu --dry-run
   ```
7. **Generate VO:**
   ```bash
   node scripts/vo/generate-vo.mjs 01-gelas-tamu
   ```
8. **Susun timing dari VO asli:**
   ```bash
   node scripts/vo/build-timeline.mjs 01-gelas-tamu
   ```
9. **Render animatic:**
   ```bash
   REMOTION_TMP=$HOME/remotion-tmp COMP=GelasAnimatic node scripts/render-video.mjs out/animatic/gelas-tamu_animatic_vo.mp4 1 20
   ```
   Atau cukup bilang "VO sudah" ke Claude; langkah 8–9 dan review dikerjakan Claude.

## Take ulang satu segmen
```bash
node scripts/vo/generate-vo.mjs 01-gelas-tamu --force --only S12
```

## Mengatur gaya ucap
Gaya per baris di `episodes/01-gelas-tamu/episode.json` (`delivery`). Nilai suaranya di `episodes/voices.json` →
`deliveries` (stability, style, speed).
- **Terlalu datar:** turunkan `stability`, naikkan `style`.
- **Terlalu cepat:** turunkan `speed` (rentang ±0,7–1,2).
- **Bagian berbisik (S12):** memakai `eleven_v3` + tag `[whispers]`. Dukungan bahasa Indonesia belum terverifikasi.
  Kalau hasilnya aneh, hapus `model_id` & `prefix` di `deliveries.berbisik`.

## Cara kerja (ringkas)
- `episode.json`: sumber data (segmen, baris, gaya, panel, SFX).
- `generate-vo.mjs`: satu request per potongan (dipisah di `[jeda Xs]`), simpan `.mp3` + timing per karakter.
- `build-timeline.mjs`: menyusun timing nyata. Segmen yang ucapannya kepanjangan memanjang otomatis dan dilaporkan
  (⚠).
- `src/animatic/GelasAnimatic.tsx`: komposisi Remotion (surat tugas + stempel, panel, subtitle per kata, overlay
  review).
