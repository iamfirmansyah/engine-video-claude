# Catatan teknis produksi

> Turunan dari `docs/brand-brief.md` §10, §13, §15 + hasil pemeriksaan mesin Fase 0 (2026-11-25) + catatan dari
> eksperimen teknis sebelum brief ini (sesi yang sama, ditandai **[pra-brief]**).

## 1. Hardware & mesin (pemeriksaan Fase 0, 2026-11-25, hanya perintah inspeksi)
| Item | Hasil |
|---|---|
| Mesin | MacBook Pro, **Apple M1 Pro** (8 core CPU, 14 core GPU, Metal 4) |
| RAM | 16 GB |
| macOS | 26.5.2 |
| Disk | SSD internal 460 GB, sisa ±110 GB (tidak ada drive eksternal ter-mount) |
| Node / npm | v22.17.1 / 10.9.2 |
| Python | 3.12.2 |
| FFmpeg | 7.1.1 (ffprobe ada) |
| Git | 2.50.1 (Apple Git-155) |
User: backend developer, nyaman dengan pemrograman [§15].

## 2. Tools & lisensi [§15]
- Tools potensial: Claude, Claude Code, Remotion, Three.js, FFmpeg, AI voice, animasi programatik, image generation,
  audio generation, skrip automasi.
- Remotion: gratis untuk individu (termasuk komersial) dan organisasi sampai 3 orang — **klaim brief, belum dicek
  di halaman lisensi resmi** (`docs/policy.md` P8).

## 3. Repo referensi: mromidev/claude-animated-shorts [§15]
Instruksi brief: evaluasi arsitekturnya (pakai ulang / adaptasi / ganti). **Jangan** ikuti format konten dan
look-nya begitu saja. Perhatikan beban render three.js di RAM 16 GB. Atur `REMOTION_TMP` (setiap bundle menyalin
`public/` ±1,3 GB ke temp). Evaluasi resmi dijadwalkan di **Fase 3**.

### Data dari uji teknis sebelumnya [pra-brief]
Sebelum brief ini, repo sudah di-clone ke `~/.claude/skills/cartoon-3d-short/` dan template "bridge" sudah
dirender di mesin ini. Fakta terukur (bahan Fase 3, **bukan keputusan**):
- Repo **tidak** menyertakan `public/` (aset Kenney 1,3 GB), `package.json`, atau audio. Render tetap jalan tanpa
  aset (props hilang).
- Render penuh 2K (1440×2560, 2025 frame, h264 CRF 16): **3 m 43 d, ±9,1 fps**, file 176 MB. Bundle tanpa aset
  ±52 MB; temp naik ±200 MB saat render.
- WebGL headless: ANGLE → Metal (Apple M1 Pro), WebGL2 aktif.
- Masalah ditemukan:
  1. `@react-three/postprocessing` 3.2.x → frame kosong (composer dibuat async; Remotion `frameloop: never`).
     Workaround: pin **3.0.4** (efek samping: 6 error tipe di `Bridge.tsx`).
  2. `npx remotion render` (CLI) crash `icudtl.dat not found`; render lewat API jalan. Dugaan (belum terbukti):
     karakter `|` di path folder proyek.
  3. Script bawaan di-hardcode untuk Windows (path Chrome, `TEMP`); di macOS perlu `TMPDIR`.
  4. Warning three r187: `THREE.Clock` deprecated, `PCFSoftShadowMap` → `PCFShadowMap`.
- `REMOTION_TMP="$HOME/remotion-tmp"` sudah ditambahkan ke `~/.zshrc` (atas persetujuan user di sesi itu). Isi temp
  saat ini ±1,1 GB; belum dibersihkan.
- Kode eksperimen yang ada di workspace: `src/videos/bridge/` (template), `src/videos/bridge_char/` (sandbox
  karakter), `src/sandboxes/char/`, `scripts/` (`render-video.mjs`, `_debug-still.mjs`, script repo).
  **Status: eksperimen, bukan kode produksi.**

## 4. Arah engine [§15]
- Satu engine reusable: cerita, aksi karakter, lingkungan, dialog, gerakan kamera, cue suara sebagai **data
  terstruktur (JSON)**.
- Fleksibel untuk banyak gaya cerita; jangan korbankan kemungkinan kreatif demi template.
- **Bangun sistem paling kecil** yang mampu menghasilkan pilot berkualitas dulu; jangan over-engineering.
- Kompromi teknis awal [§10]: dokumen/birokrasi 2D; adegan cerita 2D/2.5D ringan; 3D hanya bila sepadan dengan
  beban render.
- Petugas Panitia: rig cutout 2D (kepala, mata, kelopak, mulut, lengan, badan) [§6.1].

## 5. Pipeline target [§15]
```
IDE → PENGEMBANGAN CERITA → REVIEW NASKAH (manusia) → GENERATE SUARA → PEMILIHAN ASET → ANIMASI →
SUBTITLE → RENDER → QUALITY CONTROL (manusia) → PUBLIKASI (manusia)
```

## 6. Audio [§13]
- Dua suara (sementara, konfirmasi Fase 1): narator pendongeng (lebay/lucu → melambat → nyaris berbisik) dan
  Petugas deadpan (saat dokumen/birokrasi muncul).
- Sumber suara belum diputuskan (sendiri / voice actor / AI voice; lisensi komersial wajib; clone suara sendiri
  boleh; dilarang meniru orang terkenal).
- Sound design: ambience konstan, low drone menjelang klimaks, hening sesaat sebelum twist, SFX pas di kata
  relevan, ducking musik saat narasi, **efek stempel sebagai signature audio**.
- **Timestamp per kata** (mis. via Whisper) untuk sinkron animasi, SFX, subtitle.

## 7. Rencana skill proyek `.claude/skills/` (dibuat bertahap setelah arah kreatif kuat) [§15]
| Skill | Isi |
|---|---|
| `brand-bible/` | identitas, tone, aturan bahasa & konten (dibaca skill lain) |
| `surat-tugas/` | generator dokumen surat tugas (nomor, masa tugas, risiko, stempel) |
| `hook-writer/` | teknik hook + aturan 3 detik pertama + rotasi |
| `script-narasi/` | naskah dengan timing, `[jeda 1s]`, `[sfx: ...]`, penanda suara (narator/petugas) |
| `judul-deskripsi/` | judul, deskripsi, hashtag, pinned comment CTA |
| `thumbnail/` | aturan visual + generate dari Remotion still |
Versi lama (pra-brief) `channel-bible`/`hook-writer` diarsipkan di `docs/archive/skills-v0-si-kamu/` — referensi
saja.

## 8. Spesifikasi output & safe zone [§12 + aturan E]
- Shorts 1080×1920; panjang 1920×1080.
- Teks penting di tengah; hindari bawah & pinggir kanan.
- Konstanta safe zone **per platform**, bisa disesuaikan setelah uji upload.
- Subtitle burned-in.
- Satu clean master tanpa watermark.

## 9. Aturan kerja teknis (Fase 0)
- Tidak menginstall dependency/package/software atau mengubah konfigurasi sistem tanpa izin.
- Tidak menulis kode produksi atau render di Fase 0.
- Tunjukkan diff sebelum perubahan besar.
