# Panduan MotionStyle (untuk pemula)

Kamu tidak perlu bisa coding atau animasi. Pasangnya cukup beberapa klik di menu Plugins; setelah itu semuanya cukup dengan **mengetik ke Claude**: Claude yang menjalankan perintah, memasang alat, menulis naskah, dan merender video.

## Yang kamu butuhkan
- Laptop/PC **Windows atau Mac** (render dilakukan di komputermu sendiri).
- Paket Claude yang ada **Claude Code** (Pro/Max). Pakai **aplikasi Claude desktop → tab "Code"**. Versi web claude.ai hanya bisa sampai naskah, tidak bisa render.
- Internet saat pertama kali (alat render diunduh otomatis).
- Suara: bebas. Rekam sendiri, TTS yang kamu punya, ElevenLabs, atau tanpa suara.

## Langkah 1 — Pasang lewat menu Plugins (sekali saja)
1. Unduh `motionstyle.zip` dari link pembelian (biasanya masuk ke folder **Downloads**). **Jangan diekstrak.**
2. Buka aplikasi Claude desktop → menu **Plugins** → **Upload a plugin**.
3. Pilih `motionstyle.zip` → tunggu muncul pratinjau "motionstyle" → klik **Upload**.
4. Buka tab **Code**, pilih/buat folder kerja (mis. `Dokumen/Video Saya`), lalu mulai **sesi baru**.

**Cadangan** (kalau menu Plugins tidak ada atau `/motionstyle` tidak muncul): di tab Code ketik
> Tolong pasang skill dari file motionstyle.zip di folder Downloads ke ~/.claude/skills, lalu cek apakah sudah terpasang.

lalu mulai sesi baru.

## Langkah 2 — Cek kesiapan (sekali saja)
Ketik:
> cek kesiapan motionstyle

Claude mengecek Node.js, ffmpeg, Python, dan Git. Kalau ada yang belum terpasang, Claude akan **menawarkan memasangnya sendiri**; jawab "ya". Kalau Windows meminta izin (jendela "Allow changes?"), klik **Yes**. Setelah selesai, Claude membuat render uji kecil supaya kamu tahu semuanya jalan.

## Langkah 3 — Bikin video
Ketik:
> /motionstyle

Muncul menu bergambar: **10 format** (what-if, horor, POV zaman, bikin dari nol, clay 3D, showreel/iklan, satire, explainer fakta, 3D toon A/B, bebas). Ketik nomor + topik, mis.:
> 2 hantu di parkiran mal

Atau ketik `gaya` untuk melihat **63 gaya visual**, lalu ketik nomornya.

Claude lalu:
1. Menunjukkan **naskah lengkap** → kamu setujui atau minta ubah ("kalimat ketiga kurang seram").
2. Menanyakan **sumber suara** dan perkiraan biaya kalau berbayar. Tidak ada kredit terpakai tanpa persetujuanmu.
3. Membuat animasi, mengecek hasilnya sendiri, lalu merender.
4. Memberi `final.mp4` (1080×1920), `thumbnail.png`, dan judul/deskripsi/tag di folder `projects/<nama-video>/renders/`.

## Kalau ada masalah, ketik saja
| Masalah | Ketik ke Claude |
| --- | --- |
| `/motionstyle` tidak muncul | pastikan plugin sudah di-Upload dan kamu membuka **sesi baru**; masih belum → pakai cara cadangan di Langkah 1 |
| Render gagal / error merah | "render gagal, tolong cek dan perbaiki" |
| Videonya kurang bagus | sebutkan bagian yang kurang, mis. "adegan kedua terlalu sepi, tokohnya kecil" |
| Mau ganti suara saja | "ganti suaranya pakai rekaman saya, filenya di Downloads/suara.mp3" |
| Lupa video tersimpan di mana | "buka folder hasil video terakhir" |

## Catatan format/gaya 63 "3D toon A/B"
Gaya ini paling berat: butuh laptop/PC dengan **kartu grafis (GPU)** yang lumayan (laptop gaming atau PC dengan GPU terpisah paling aman). Di laptop kantoran biasa render bisa sangat lambat atau gagal; Claude akan memberi tahu dan menyarankan gaya lain.

## Tips
- Satu video = satu sesi Claude. Untuk video baru, mulai sesi baru supaya hemat kuota.
- Bawaannya tanpa musik latar (aman dari klaim hak cipta). Musik bisa kamu tambahkan sendiri di aplikasi edit.
- Jangan pakai logo/merek/tokoh milik orang lain di video.
