# Analisis video: indeks & mekanisme berulang

> Isi folder ini adalah **masukan riset, bukan keputusan** (CLAUDE.md root). Setiap analisis memakai format 12 poin:
> header (VIDEO / CREATOR / PLATFORM / SOURCE URL / OBSERVED PERFORMANCE) lalu hook → premis → struktur → konflik →
> eskalasi → rasa ingin tahu → emosi → twist → ending → kenapa lanjut menonton → kenapa dibagikan → pelajaran tanpa
> menyalin.
>
> **Batas metode:**
> - Tidak ada video yang saya tonton. Isi adegan hanya dari write-up kredibel (Wikipedia, Know Your Meme, media) atau
>   metadata halaman publik; sisanya diberi label [INTERPRETASI].
> - Pengambilan transkrip otomatis ditolak sistem izin, jadi tidak dipakai.
> - Angka "terverifikasi" = angka yang saya lihat sendiri di halaman platform pada 2026-11-26. Angka lain ditulis
>   sebagai laporan sumber sekunder, lengkap dengan tanggalnya.
>
> Tujuh file ini dibuat sebelum `_TEMPLATE.md` tersedia. Isinya memenuhi 12 poin, tapi nama file belum memakai
> awalan tanggal dan header belum berbentuk tabel template. Analisis baru mengikuti `_TEMPLATE.md`.

## Indeks (dicek 2026-11-26)

| File | Genre | Platform · durasi | Bahasa | Performa terverifikasi di platform? | Mekanisme kunci |
|---|---|---|---|---|---|
| [skibidi-toilet-season-1.md](skibidi-toilet-season-1.md) | absurd, horror-lite, tanpa kata | YouTube Shorts · 66 dtk (kompilasi ep. 1–4) | tanpa kata | **ya**: 70.315.188 view | gambar mustahil di dtk 0–1; eskalasi skala satu → banyak → raksasa |
| [grimace-shake-thefrazmaz.md](grimace-shake-thefrazmaz.md) | dark humor, parodi horor | TikTok · pendek (durasi tak terverifikasi) | Inggris | tidak (KYM: >1,7 jt dalam 2 minggu) | elipsis: A → potong → B sebagai punchline; templat yang bisa ditiru |
| [tung-tung-tung-sahur-noxaasht.md](tung-tung-tung-sahur-noxaasht.md) | absurd, legenda urban mini | TikTok · pendek | **Indonesia** | tidak (Daily Dot: >49,2 jt per 8 Apr 2025) | aturan angka + ancaman; sapaan langsung; CTA di dalam dunia cerita |
| [tekotok-petak-umpet-sama-tetangga.md](tekotok-petak-umpet-sama-tetangga.md) | komedi sehari-hari (dugaan) | YouTube Shorts · 127 dtk | **Indonesia** | **ya**: 13.948.919 view, 256.834 like | judul = situasi sosial 2–4 kata; Short > 60 dtk tetap jutaan view (isi video tak terverifikasi) |
| [reesa-teesa-who-tf-did-i-marry.md](reesa-teesa-who-tf-did-i-marry.md) | misteri kisah nyata, serial | TikTok · ±10 mnt per bagian | Inggris | tidak (Time: Part 1 >22,8 jt) | dokumen sebagai alat reveal; menjawab pertanyaan yang sudah beredar |
| [kurzgesagt-the-egg.md](kurzgesagt-the-egg.md) | eksistensial, twist identitas | YouTube (bukan Shorts) · 8:06 | Inggris | **ya**: 36.575.374 view, 2.051.767 like | orang kedua sebagai alat twist; eskalasi personal → kosmis |
| [if-anything-happens-i-love-you.md](if-anything-happens-i-love-you.md) | tragedi emosional, tanpa kata | Netflix 12 mnt → tren reaksi TikTok | tanpa kata | sebagian: trailer 1.479.501 view; tagar >31,3 jt (AFP) | bayangan sebagai emosi; benda pemicu kilas balik; judul berubah arti |
| [2026-12-07-hazard-hujan.md](2026-12-07-hazard-hujan.md) | drama keselamatan, "kenapa" + demonstrasi | Shorts 9:16 · 2:01 (file dari user) | **Indonesia** | tidak (±1 jt menurut user) | kilas maju → mundur → menyusul; tombol = meteran konflik; jam dashboard = bab; ending paradoks |
| [2026-12-07-garam-kelapa.md](2026-12-07-garam-kelapa.md) | misteri sehari-hari + sains + punchline | Shorts 9:16 · 1:51 (file dari user) | **Indonesia** | tidak (±1 jt menurut user) | pengamat skeptis; bukti salah berlapis; pembalikan belah dua warna; sains setelah ditanya; callback nama |
| [2026-12-07-rumah-dua-miliar.md](2026-12-07-rumah-dua-miliar.md) | eskalasi absurd + dilema, orang kedua | Shorts 9:16 · 0:55 (file dari user) | **Indonesia** | tidak (±1 jt menurut user) | jangkar nilai; HUD tawaran + jam real-time; asimetri info "cuma kamu yang tidak tahu"; ending pilihan A/B |

> **Benchmark viral-01 (2026-12-07):** tiga analisis terakhir ditonton & diukur langsung dari file video (frame,
> transkrip, potongan, gerak kamera, loudness), berbeda dari 7 analisis lama. Sintesisnya ada di
> `../benchmark/` (VIDEO_STYLE_GUIDE · STORY_DIRECTOR · VIRAL_VIDEO_PLAYBOOK).

**Ringkasan:**
- 7 video, 2 di antaranya Indonesia.
- 5 berformat short-form asli. 2 tidak (The Egg, IAHILY); keduanya dimasukkan untuk mekanisme spesifik.
- Performa terverifikasi langsung di halaman platform: **3** (Skibidi, Tekotok, The Egg), ditambah satu sebagian
  (trailer IAHILY).

## Mekanisme berulang lintas video (semua [HIPOTESIS])

n = 7, dipilih karena sukses (bias penyintas), dan sebagian isinya tidak tertonton. Daftar ini **bukan aturan**. Uji di
channel sendiri lewat `learning/hypotheses.md` sebelum dipakai sebagai pedoman.

| ID | Hipotesis | Muncul di | Cara uji di channel kita |
|---|---|---|---|
| AH-1 | **Satu gambar ganjil yang terbaca tanpa bahasa di dtk 0–1** menahan scroll lebih baik daripada kalimat pembuka. | Skibidi, Tung Tung, IAHILY (bayangan) | Bandingkan rasio "ditonton vs digeser" episode dengan frame-0 ganjil vs. frame-0 biasa |
| AH-2 | **Elipsis / potongan sebagai punchline**: tunjukkan A dan B, biarkan penonton menyusun tengahnya. | Grimace, Skibidi (kejut di akhir), IAHILY (penyebab duka ditahan) | Pakai di 1 ketukan komedi. Cek komentar: apakah penonton "menjelaskan" lelucon ke orang lain? |
| AH-3 | **Aturan dunia sederhana dengan angka konkret** lebih mudah diceritakan ulang dan di-remix. | Tung Tung ("tiga kali"), Grimace (templat), Skibidi (toilet vs kamera) | Uji T1 modul 14 pada penonton nyata: berapa komentar yang mengulang aturannya? |
| AH-4 | **Benda/dokumen sebagai pengungkap** membuat twist terasa adil dan bisa ditunjukkan. | Reesa (cek latar belakang), IAHILY (pesan terakhir, bola), The Egg (tidak; verbal) | Surat tugas/formulir sebagai tanam + tuai. Cek retensi di detik reveal |
| AH-5 | **Sapaan langsung ke penonton** (orang kedua / peringatan) menambah keterlibatan. | The Egg, Tung Tung | Sudah default kita. Bandingkan episode "kamu" aktif vs. "kamu" pengamat (pelajaran Gelas Tamu) |
| AH-6 | **Minim kata = lintas bahasa.** Momen kunci yang lolos uji bisu memperluas jangkauan. | Skibidi, IAHILY | Relevan saat lokalisasi Inggris. Cek apakah episode dengan momen kunci bisu ditonton dari luar Indonesia |
| AH-7 | **Ritual/situasi sehari-hari yang dialami bersama** memicu "ini kita banget". | Tung Tung (ritual malam), Tekotok (tetangga, THR, kerja) | Kriteria 12 `scoring.md`. Bandingkan premis berbasis ritual lokal vs. premis umum |
| AH-8 | **Mekanisme berbagi yang menyatu dengan cerita** (kirim ke teman X, templat, tantangan reaksi) mendorong share lebih dari CTA umum. | Tung Tung, Grimace, IAHILY | Teks layar kartu penutup yang spesifik ("kirim ke teman yang…") vs. ajakan komentar umum; bandingkan share |
| AH-9 | **Serialisasi** menahan penonton lintas video, tapi berbenturan dengan aturan kita (episode utuh tanpa lore). | Skibidi, Reesa, Tekotok (Part 1/2) | Jangan diuji dulu. Kalau suatu saat diuji: bagian 2 harus utuh sendiri |
| AH-10 | **Moral sebagai akibat twist**, bukan nasihat yang diucapkan, membuat pesan diterima tanpa terasa menggurui. | The Egg; kebalikannya di pelajaran Janji Jam Enam | Sudah jadi uji T7 modul 14. Catat reaksi user di G4 |

**Yang tidak muncul** (sama pentingnya):
- Tidak satu pun dari 7 video bergantung pada lore yang panjang. Ini selaras dengan H-04.
- Tidak ada yang dibuka dengan "Bayangkan jika…" [INTERPRETASI: berdasarkan deskripsi yang tersedia, bukan tontonan].

## Jangan diambil (bentrok dengan policy kita)

| Unsur | Video | Alasan |
|---|---|---|
| Jump scare | Skibidi | dilarang: jumpscare suara keras |
| Konteks ritual keagamaan | Tung Tung | dilarang: tanpa referensi teologis |
| Tema teologis/reinkarnasi | The Egg | dilarang |
| Pura-pura mati, kekerasan di sekolah | Grimace, IAHILY | kematian hanya urusan administrasi abstrak; tanpa kekerasan eksplisit |
| Kisah orang nyata yang bisa dikenali | Reesa | tidak menyasar individu nyata; risiko doxxing tercatat |
| Produksi massal / gambar AI generik | Skibidi (volume), Tung Tung (AI) | risiko inauthentic/mass-produced content |
| Merek/produk nyata | Grimace | tidak relevan dan berisiko |

## Pekerjaan lanjutan yang disarankan
1. **User menonton** Tekotok "Petak Umpet Sama Tetangga" (+2 Short teratasnya) dan mengisi poin 1–9 yang masih
   "tidak terverifikasi". Ini benchmark lokal yang paling dekat dengan format kita.
2. Tambah **2–3 animasi naratif Indonesia** dengan narasi satu suara, kalau ditemukan. Sampel ini belum punya contoh
   persis format kita.
3. Tambah **pasangan pembanding gagal** dari kreator yang sama (`_TEMPLATE.md`: peran di sampel) supaya bisa
   memisahkan mekanisme dari faktor kanal/distribusi.

## Sumber utama (rinci di tiap file)
- Halaman YouTube publik (metadata HTML, 2026-11-26):
  - https://www.youtube.com/watch?v=WePNs-G7puA
  - https://www.youtube.com/watch?v=0IdCV63yCRQ
  - https://www.youtube.com/watch?v=h6fcK_fRYaI
  - https://www.youtube.com/@tekotok/shorts
- Wikipedia:
  - Skibidi Toilet: https://en.wikipedia.org/wiki/Skibidi_Toilet
  - Grimace Shake: https://en.wikipedia.org/wiki/Grimace_Shake
  - The Egg (Weir short story): https://en.wikipedia.org/wiki/The_Egg_(Weir_short_story)
  - If Anything Happens I Love You: https://en.wikipedia.org/wiki/If_Anything_Happens_I_Love_You
- Know Your Meme:
  - Grimace Shake Trend: https://knowyourmeme.com/memes/grimace-shake-trend
  - Tung Tung Tung Sahur: https://knowyourmeme.com/memes/tung-tung-tung-sahur
  - skibidi toilet: https://knowyourmeme.com/memes/subcultures/skibidi-toilet
- Media:
  - A.V. Club (2023)
  - Daily Dot (2025)
  - Time (2024)
  - NBC News (2024)
  - Malay Mail/AFP (2020)
