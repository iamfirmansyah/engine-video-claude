# Render, kemas, upload

## Render
- `npx hyperframes check --json` harus 0 error.
- `npx hyperframes render . -q high -o ../renders/final.mp4` di background (3D ±1–3 menit per 20 dtk).
- Cek `ffprobe` (durasi), loudness (`npx hyperframes audio … --json`), lalu lembar frame dari final dan lihat sendiri:
  `ffmpeg -i final.mp4 -vf "fps=1/1.7,scale=270:480,tile=6x3" sheet.png`
- `final_hp.mp4` (`ffmpeg -i final.mp4 -crf 26 -preset fast -c:a copy final_hp.mp4`) supaya mudah dikirim/dibuka di HP.

## Thumbnail / cover (`renders/thumbnail.png`, 1080×1920)
- Ambil **frame terkuat dari video sendiri** (gratis, konsisten dengan isi). Jaga kepala tokoh & teks tidak terpotong; teks di area aman tengah (feed memotong atas-bawah).
- Umum: subjek + konflik dalam teks besar. Horor: judul besar merah kontur hitam + sub putih. POV: panel putih + tulisan tangan 2–4 kata + panah coretan. Bikin dari nol: krem, "Subjek," hitam + pil biru "kok …?".
- YouTube Shorts: thumbnail lewat API tidak muncul di feed; pilih cover frame di aplikasi YouTube/Studio setelah upload.

## Metadata (`renders/upload-metadata.md`)
- Header (judul proyek, durasi, tanggal)
- 4 judul alternatif + rekomendasi
- Deskripsi:
  - hook 1–2 kalimat
  - 3–4 poin beremoji
  - CTA komentar + ajakan subscribe/follow
  - penegasan fiksi (kalau cerita karangan)
  - disclosure suara/visual sintetis
  - hashtag
- 20+ tag
- Komentar untuk disematkan, berupa pertanyaan ke penonton ("kamu bakal ngapain?")
- Checklist upload: label "altered or synthetic content" (suara sintetis), playlist, jadwal.

Konten fakta punya bagian Sumber; konten cerita tanpa Sumber. Kredit SFX CC BY ditulis di deskripsi. Jangan memakai blok kode di file metadata (mudah ikut tersalin).

## Upload
Skill ini tidak mengunggah otomatis. Serahkan `final.mp4`, `thumbnail.png`, dan `upload-metadata.md` ke pengguna. Kalau pengguna punya alat/konektor upload sendiri, unggah **hanya atas izin eksplisit di chat** (tunjukkan video, akun, judul, caption, dan label AI dulu) dan jangan ulangi otomatis kalau gagal.

Setelah ±48 jam: cek stay rate (≥50% ideal) dan rata-rata ditonton (≥80%) sebelum mengulang formatnya (`naskah/STRATEGI.md`).

## Laporan akhir ke pengguna
- Path `final.mp4`, `final_hp.mp4`, `thumbnail.png` dan `upload-metadata.md`
- Durasi
- Kredit suara terpakai (kalau memakai layanan berbayar)
- Skor ronde terakhir
- Hal yang belum dicek (mis. belum didengar langsung)
- Fakta yang masih lemah
