# Handoff Claude: status kerja & pengetahuan sesi

Diperbarui: 2026-12-11. Tujuan: Claude di sesi atau mesin lain bisa melanjutkan tanpa riwayat chat. Baca setelah
`CLAUDE.md`. Kalau isi di sini bertentangan dengan `docs/decisions.md`, yang menang `decisions.md`. Perbarui file ini
setiap kali satu episode selesai atau ada aturan baru dari user.

## 1. Status produksi terbaru
| Proyek | Status | Langkah berikutnya |
|---|---|---|
| `projects/49-penumpang-terakhir` — serial "Penumpang Terakhir Ojek Malam" | Eps 1 "Penumpang Jam Dua Belas" (D-117) dan Eps 2 "Jangan Lewat Jembatan" (D-118) selesai dirender & dikemas; judul dipilih user (`docs/publish/youtube-metadata.md` §45, §46). | Status upload & angka belum tercatat di `docs/publish/performa.md`: minta angka ke user (G8). Eps 2 diunggah **setelah** Eps 1 tayang. Eps 3–5 belum ditulis (twist serial masih open question). |
| `projects/50-satu-miliar` — Ep 50 "Satu Miliar, Tujuh Hari" (D-119, format D pilihan A/B, uji pertama H-20/B-6) | Render v1 disetujui user 2026-12-11 ("Lanjut kemas"); cover + metadata selesai (`renders/upload-metadata.md`, `youtube-metadata.md` §47). **Belum diunggah.** | Judul menunggu pilihan user (rekomendasi: "Dibayar 1 Miliar Asal 7 Hari Nggak Keluar Rumah. Kamu Sanggup?"). User perlu mendengar 3 titik audio (lihat metadata). Setelah ±48 jam tayang: catat views, stay rate, rata-rata ditonton, komentar per 1.000 views, like/view. |

Catatan data: ep 33 "Kalau Suara Ibu Manggil dari Luar, Kamu Buka?" datar di 3,6 rb views, jadi hindari judul yang
terasa mengulang premis itu. Angka lengkap tiap video di `docs/publish/performa.md`.

## 2. Aturan tetap dari user (berlaku selain yang ada di CLAUDE.md)
- **Jangan install paket sistem, dependency, atau ubah konfigurasi tanpa tanya dulu.** HyperFrames dipakai lewat
  `npx --yes hyperframes@0.8.203` (izin sudah diberikan, D-115).
- Jangan pakai API key yang ditempel di chat; jangan membaca atau mencetak `.env` (kunci ElevenLabs ada di
  `~/.config/elevenlabs/.env`, di luar repo).
- Kredit & pembelian ElevenLabs milik user. Default: **user generate VO sendiri di web ElevenLabs** dari panduan
  `artifacts/vo-web.md`, lalu mengirim path file mp3-nya.
- Tidak ada VO sebelum naskah berstatus "dikunci user" (G4). Upload hanya atas izin eksplisit user; jangan menyarankan
  mengunggah beberapa video sekaligus.
- Commit/push hanya kalau diminta. Jangan menimpa atau menghapus file tanpa izin. Tunjukkan diff sebelum mengubah
  dokumen besar.
- Video referensi dari channel lain = studi pribadi: jangan pernah diunggah, dikirim, atau dipublikasikan
  (`/references/`, `assets/brand/reference/` sengaja di-ignore).
- Jangan menyebut One Piece.
- Keputusan kreatif yang belum ditentukan: tanya, jangan putuskan sendiri. Bahasa kerja: Indonesia santai.
- File Eps 1 (`projects/49-penumpang-terakhir/video/`) tidak diubah lagi; Eps 2 memakai salinan `video-eps2/`.

## 3. Pipeline produksi motionstyle (cara Eps 1–2 ojek & Ep 50 dibuat)
Mesin: skill proyek `.claude/skills/motionstyle/` (HyperFrames + GSAP + Three.js, D-115). Remotion sudah tidak dipakai.
Struktur satu proyek: `video/` (salinan engine + kit `gaya/<slug>.js` + `naskah.js` + `index.html`), `vo/`
(`rakit.mjs`, `waktu.json`, potongan), `audio/` (`buat_sfx.py`), `artifacts/` (naskah, `vo-web.md`, skrip cover),
`renders/` (mp4, cover, `upload-metadata.md`). `<skill>` = `.claude/skills/motionstyle`.

1. **Naskah:** paket A–F (`/story`, D-111) → user memoles & mengunci (G4). Tanpa digit di teks VO.
2. **VO:** salin mp3 dari user ke `vo/`, lalu
   `node <skill>/alat/vo.mjs <outdir> <file.mp3> --naskah <teks.txt> --tempo 1` → `vo.wav` (loudnorm I=−15),
   `transkrip.json`, `cek_ucapan.json` (laporkan kata yang meleset ke user; Claude tidak bisa mendengar audio).
3. **Timeline:** `node vo/rakit.mjs` memotong VO per baris (tabel klip), menyusun jeda, memetakan kata transkrip ke
   token naskah, lalu menulis `video/assets/vo.wav`, `vo/waktu.json`, dan `dur`/`waktu` tiap adegan di `naskah.js`
   (backup `naskah_sebelum.js.bak`).
4. **Sudut:** tabel SHOT di kit; tiap sudut ≤ 3 dtk (90 frame, D-079), potongan jatuh di waktu kata (`kKata`). Kamera
   selalu merayap.
5. **Audio:** `cd audio && python3 buat_sfx.py` → SFX sintetis (tanpa musik, tanpa unduhan), ambience di-duck −4 dB
   di bawah VO, puncak −1,5 dB, ×db(−0,9) → `video/assets/mix.wav`. Pasang di `index.html`:
   `<audio id="vo" class="clip" src="assets/mix.wav" data-start="0" data-duration="<total>" data-track-index="2" data-volume="1">`.
6. **Cek:** `node <skill>/alat/sinkron.mjs .` (menulis `data-duration`) → `npx --yes hyperframes@0.8.203 check --json`
   (harus 0 error; laporan di `.hyperframes/artifacts/checks/`) → snapshot
   `npx --yes hyperframes@0.8.203 snapshot --at "<t,…>" --no-end --timeout 300000 -o <dir> .` dan lihat lembar frame.
7. **Render:** `npx --yes hyperframes@0.8.203 render . -q high -w 3 -o ../renders/<nama>.mp4` di background
   (±2,5 menit untuk 60 dtk). QA: `ffprobe`, `ebur128` (target ±−14 LUFS di MP4), `blackdetect`/`freezedetect`,
   lembar frame dari MP4. Versi HP: `ffmpeg -i in.mp4 -c:v libx264 -crf 25 -preset medium -c:a aac -b:a 160k
   -movflags +faststart out_hp.mp4`.
8. **Kemas:** cover dari sudut khusus di **salinan** folder video (contoh: `projects/50-satu-miliar/artifacts/
   cover_sudut.patch` + `cover.py`; Eps 1–2: `projects/49-penumpang-terakhir/artifacts/cover_eps*.py`). Metadata:
   `renders/upload-metadata.md` (judul < 70 + 3 alternatif, deskripsi, 20 tag, 3 hashtag, komentar sematan,
   checklist) + entri baru di `docs/publish/youtube-metadata.md`.

## 4. Catatan teknis (jebakan yang sudah ketemu)
- **Toon library** (`video/gaya/kita/toon/`): `createStage` (1080×1920, pixelRatio 1); `toonMat(color, {raw})` memicu
  ±124 warning THREE yang tidak berbahaya. `buildPov` → `{body, grip, phone, screen, pose, torch}`. Kelopak `lid`:
  1 = terbuka, 0 = tertutup (0,5 terlihat mengantuk/tertutup; pakai ±0,92).
- `kid.js`: `handQuat(f, n)` dengan f = arah jari (−Y lokal tangan), n = arah telapak.
- **Rig berdiri** (`tokoh.js`, turunan ojek): `poseBerdiri(T, q, t)`; `yaw` 0 menghadap +z; callback
  `tanganR/tanganL` mengembalikan `{armR:{pos, quat, pole}, fingersR}`.
- **Kit Ep 50** (`60-satu-miliar.js`): `kakiPov` mode duduk/puf/berdiri; pinggul harus di belakang mata supaya kaki
  tidak tertutup; LED gelang merah berkedip `floor(t*4)%2`, PointLight merah lemah (hijau = 0) supaya kaki tidak
  bersinar; TOK TOK di layar hanya digerakkan `a.ketukan` (detik relatif awal adegan, sama dengan SFX).
- Caption: frasa ≤ 4 kata, ganti baris di akhir kalimat; teks jauh dari y > ±1500 dan tombol kanan (safe zone Shorts).
- Layout HUD: cek `check --json` untuk tumpang tindih teks; teks kecil ≥ 28 px; merah gelap di latar gelap gagal
  kontras (pakai `#ff8a8a`).
- Kamera: sudut lantai menghadap celah pintu terang membuat frame putih; tangan di gagang harus besar, telapak di atas
  tuas, lengan masuk dari kanan bawah.
- `rakit.mjs`: awal kata yang jatuh di dalam hening (−42 dB) digeser ke akhir hening, tapi tidak boleh melewati kata
  berikutnya (aturan ketat, kalau longgar waktu kata dobel).

## 5. Yang tidak ada di repo (dan di mana)
- Media hasil produksi (`*.mp4`, `*.wav`, `*.mp3`, `*.m4a`, log): hanya di laptop asal. Pindah mesin = salin manual
  `projects/*/renders`, `projects/*/vo`, `projects/*/video/assets/{vo,mix}.wav`, `public/episodes`. VO mentah dari
  ElevenLabs juga ada di `~/Downloads` laptop asal.
- `/references/` dan `assets/brand/reference/`: materi studi pribadi, tidak pernah diunggah.
- `.env`, `episodes/voices.json`: rahasia/konfigurasi lokal.
- Pipeline Remotion lama (`src/`, `scripts/`, `episodes/`, `data/`, skill `panitia-episode`, `storyboard-director`,
  `cartoon-3d-short` lokal) dihapus 2026-12-09 (D-115); arsipnya `~/Documents/backup-panitia-remotion-2026-12-09.tar.gz`
  di laptop asal. Dokumen lama yang menyebut `scripts/…`, `src/…`, `out/…`, atau Remotion merujuk ke pipeline itu.
- Skill plugin dari akun Claude (mis. `cartoon-3d-short`, `motion-graphics-by-nalarka`) ikut akun, bukan repo.
  Aturan konten `cartoon-3d-short` (English only, tanpa caption) tetap **tidak berlaku** untuk proyek ini.

## 6. Prasyarat mesin baru
Node 22, Python 3.12 + numpy, scipy, Pillow, FFmpeg 7, dan koneksi internet saat `npx hyperframes@0.8.203` pertama
kali dipakai. Font sudah ada di `video/assets/fonts` tiap proyek. Jangan memasang apa pun
tanpa izin user.
