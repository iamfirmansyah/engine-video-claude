# Ep 50 "Satu Miliar, Tujuh Hari" — paket cerita v1 (dikunci)

Sumber: premis nomor 3 dari user (2026-12-10), "Kamu Ditawari Rp1 Miliar untuk Tidak Keluar Rumah", dipilih user
("Gas nomor 3"). Format **D interaktif** (Template C benchmark, D-110/D-111), `/motionstyle` gaya **60 Horor 3D cel**.
Ini uji pertama **H-20 (B-6)**: ending pilihan A/B diucapkan narator.
Status: **DIKUNCI USER 2026-12-10 ("Kunci apa adanya", D-119).** Default yang ikut terkunci: suara Ibu = Bunaya,
pengirim tanpa nama, durasi ±53 dtk. VO via web ElevenLabs: `vo-web.md`.
Produksi 2026-12-10: VO dari user (Janu s54/sim80, Bunaya s45/sim80) → `vo/rakit.mjs` (timeline 58,6 dtk, jeda hening
1,35 dtk + tiga ketukan setelah "diketuk"); SFX tanpa musik `audio/buat_sfx.py`; kit `video/gaya/60-satu-miliar.js`.
Render v1: `renders/ep50_v1.mp4` (1080×1920, 30 fps, 58,6 dtk, −13,7 LUFS) + `renders/ep50_v1_hp.mp4`. Disetujui user
2026-12-11 ("Lanjut kemas"). Kemasan: cover `renders/ep50_thumbnail.png` (+ `_ab`), metadata `renders/upload-metadata.md`,
log `docs/publish/youtube-metadata.md` §47. **Belum diunggah**; judul menunggu pilihan user.

## A. Konsep
- **Judul sementara:** Satu Miliar, Tujuh Hari
- **Premis:** seseorang mentransfer satu miliar ke rekeningmu. Syaratnya, tujuh hari kamu tidak boleh keluar rumah.
  Hari ketiga jam dua pagi, ibumu mengetuk pintu: ayahmu jatuh dan dia butuh kamu keluar.
- **Format:** D interaktif. Cerita berhenti tepat di titik keputusan, lalu narator menyerahkan pilihannya ke penonton.
- **Konflik utama:** uang yang akan melunasi utang Ayah lawan Ayah yang butuh pertolongan sekarang.
- **Unique selling point:** dilemanya dua arah sama-sama "demi Ayah". Keluar = menolong Ayah sekarang. Bertahan =
  utang Ayah lunas dan biaya rumah sakit aman. Tidak ada pilihan yang jelas jahat, jadi penonton membela pilihannya.
- **Target durasi:** ±53 dtk, 113 kata VO. Lebih panjang dari batas motionstyle untuk video lepas (25–45 dtk), tapi
  sesuai Template C (±55 dtk). Eps 1 ojek yang viral 71 dtk.
- **Kenapa menarik:** semua orang pernah membayangkan "dibayar buat rebahan". Taruhannya naik dari enak (rebahan) ke
  ongkos kecil (bolos nikahan) ke ongkos besar (Ayah). Ketukan pintu jam dua pagi adalah puncak yang langsung terasa.
- **Latar:** unit rusun malam (set bawaan kit 60). Orang tuamu tinggal di rusun yang sama, beda lantai. Ini menjelaskan
  kenapa Ibu bisa datang jalan kaki tanpa sandal jam dua pagi.
- **Sudut alternatif (tidak dipakai):**
  1. *Cold open* dari ketukan, lalu mundur ke hari pertama. Emosinya paling kuat di detik 0, tapi dilema sudah
     terbuka di detik 3 dan sisanya jadi kilas balik.
  2. Yang mengetuk orang berseragam (fiktif): ada kebocoran gas, semua penghuni harus keluar. Taruhannya keselamatanmu
     sendiri lawan uang, tanpa melibatkan keluarga. Lebih dingin, kurang personal.
  3. Pengirim uang = Panitia Hari Kiamat (surat bercap "Bagian Distribusi Takdir"). Menyambung ke brand, tapi menambah
     lore. Default: pengirim tanpa nama.

### Uji keseimbangan pilihan (syarat Template C)
| | Alasan yang masuk akal | Risiko |
|---|---|---|
| **A. Keluar** | Ayah butuh tangan sekarang; uang bisa dicari, Ayah tidak; Ibu sudah memohon | satu miliar dan lunasnya utang Ayah hilang; mungkin Ayah cuma memar |
| **B. Tetap di dalam** | telepon ambulans atau tetangga juga bisa mengangkat Ayah; empat hari lagi utang Ayah lunas dan biaya rumah sakit aman | kalau pertolongan terlambat, menyesal seumur hidup; Ibu kecewa |

Semua sel terisi, jadi pilihannya seimbang. Kubu ketiga yang diharapkan muncul di komentar: "buka pintu, suruh Ibu
telepon ambulans, tapi kamu tetap di dalam".

### Jawaban penulis (tidak ditampilkan di video; untuk komentar tersemat atau part lanjutan)
- Ibu sungguhan. Ayah terpeleset, kakinya retak, tidak mengancam nyawa. Dua pilihan sama-sama tidak berakhir tragis.
- **Kalau keluar:** gelang berbunyi, saldo jadi nol, Ayah tertolong lebih cepat.
- **Kalau tetap:** tetangga dan ambulans datang ±30 menit kemudian, Ayah tertolong. Hari ketujuh utang lunas, tapi
  Ibu tidak bicara padamu selama sebulan.
- Pengirim uang tidak pernah diungkap. Video tidak mengangkat pertanyaan itu (satu misteri inti saja: kamu keluar
  atau tidak).

## B. Hook (5 dinilai, 3 terkuat ditampilkan)
| # | Hook | Kelebihan | Kelemahan |
|---|---|---|---|
| **1 (dipilih)** | "Ada yang transfer satu miliar ke rekeningmu. Syaratnya cuma satu: tujuh hari, jangan keluar rumah." | H-DATANG: angka konkret + syarat dalam ±7 dtk, 15 kata; lolos 4S dan tes 1 detik; penonton langsung menjawab dalam hati "gampang, gue sanggup" lalu menonton untuk membuktikannya | belum ada ancaman di detik 0; ditambal gelang di kalimat 3 |
| 2 | "Jam dua pagi, ibumu menangis di depan pintu. Kalau kamu buka, satu miliar hilang." | emosi tertinggi di detik 0 | dilema terbuka terlalu cepat; 20 dtk berikutnya jadi eksposisi mundur (kelemahan benchmark §11.1) |
| 3 | "Kalo dibayar satu miliar buat nggak keluar rumah seminggu, kamu sanggup?" | pola "Kalo" (D-065), langsung memancing "gue sanggup" | kalimat pertama berupa pertanyaan, bukan pernyataan; lebih cocok jadi judul/cover |

## C. Storyline
1. **Tawaran (0–12 dtk):** notifikasi transfer satu miliar. Kotak kecil berisi kartu aturan dan gelang kaki. Aturannya:
   satu langkah lewat pintu, gelang melapor, uang ditarik. Di layar ada label "= gaji 20 tahun" sebagai jangkar nilai.
2. **Enak dulu (12–21 dtk):** hari pertama rebahan, makanan datang sendiri. Kamu pamer di grup keluarga: utang Ayah
   akan lunas. *Tanam 1:* keluarga tahu soal uangnya.
3. **Ongkos kecil (21–26 dtk):** hari kedua sepupumu menikah; kamu cuma ikut lewat video call. Kamu memilih uang
   daripada keluarga, sekali. *Tanam 2:* wajah Ibu terlihat di video call, sedikit kecewa.
4. **Ongkos besar (26–46 dtk):** hari ketiga jam dua pagi, pintu diketuk. Ibu: Ayah jatuh, dia tidak kuat mengangkat.
   Kamu mengintip: benar Ibu, tanpa sandal, gemetar (menutup teori "itu jebakan"). Ibu tahu soal uangnya, tapi tetap
   minta tolong. Tanganmu di gagang; gelang berkedip merah.
5. **Keputusan (46–53 dtk):** "Empat hari lagi, satu miliar itu punyamu." Lalu pertanyaan, dan layar terbelah A/B.
   Berhenti di kata terakhir.

Eskalasi = harga keluarga yang naik: kenyamanan → nikahan sepupu → Ayah. Tiap anak tangga lebih personal.

## D. Script final (N = narator Janu, I = Ibu). Waktu = perkiraan sebelum VO (±2,4 kata/dtk + jeda)
| # | dtk | Suara | Teks VO | Arahan nada | P/L · level |
|---|---|---|---|---|---|
| 1 | 0,3–3,2 | N | Ada yang transfer satu miliar ke rekeningmu. | tenang, seperti kabar biasa | P · 70 |
| 2 | 3,6–6,9 | N | Syaratnya cuma satu: tujuh hari, jangan keluar rumah. | pelan di "jangan keluar rumah" | **P · 90** |
| 3 | 7,3–12,3 | N | Gelang di kakimu bakal tahu. Satu langkah lewat pintu, uangnya ditarik lagi. | datar, aturan | **P · 90** |
| 4 | 12,7–16,1 | N | Hari pertama, kamu cuma rebahan. Makanan datang sendiri. | santai, sedikit senyum | L |
| 5 | 16,5–21,1 | N | Kamu pamer di grup keluarga: tujuh hari lagi, utang Ayah lunas. | bangga | P · 80 |
| 6 | 21,5–25,7 | N | Hari kedua, sepupumu nikah. Kamu cuma nonton lewat video call. | sedikit bersalah | L · 70 |
| 7 | 26,1–29,1 | N | Hari ketiga, jam dua pagi, pintumu diketuk. | turun, pelan | **P · 90** |
| – | 29,1–30,1 | – | *(hening 1 dtk: tok tok tok, sedang, bukan keras)* | | – |
| 8 | 30,1–33,7 | I | Nak! Ayahmu jatuh di kamar mandi. Ibu nggak kuat ngangkat! | panik, napas pendek, dari balik pintu | **P · 95** |
| 9 | 34,1–37,6 | N | Kamu intip. Itu benar ibumu. Tanpa sandal, gemetar. | pelan, tiap kalimat berhenti | P · 85 |
| 10 | 38,0–41,8 | I | Ibu tahu soal uangnya, Nak. Tapi Ayah nggak bisa bangun. | memohon, menahan tangis | **P · 95** |
| 11 | 42,2–46,0 | N | Tanganmu sudah di gagang pintu. Gelangnya mulai berkedip merah. | tegang, rendah | **P · 90** |
| 12 | 46,4–49,3 | N | Empat hari lagi, satu miliar itu punyamu. | berbisik, menggoda | P · 90 |
| 13 | 49,7–52,2 | N | Kamu keluar, atau tetap di dalam? | datar, berhenti di "dalam" | **P · 100** |

Puncak: ±6 · 11 · 19 · 28 · 32 · 40 · 44 · 52 dtk. Maksimal 1 L beruntun. Kata terakhir yang diucapkan = pertanyaan
pilihan (pengecualian Format D, D-110). Ekor ±1,5 dtk untuk layar belah A/B, lalu selesai.

**Teks VO bersih (untuk ElevenLabs, 0 digit):**
- Janu: kalimat 1–7, 9, 11, 12, 13 (93 kata).
- Ibu: kalimat 8 dan 10 (20 kata).

## E. Arahan visual (kit 60 Horor 3D cel, POV "kamu"; tiap sudut ≤ 3 dtk, kamera selalu merayap)
| Scene | dtk | Yang terlihat | Kamera | Detail penting |
|---|---|---|---|---|
| 1 | 0–3,2 | **Frame 0:** POV tangan memegang HP di sofa; notifikasi "Dana masuk +Rp1.000.000.000" sudah meluncur | stasiun `hp`, push-in pelan | caption "SATU MILIAR" emas; HUD jam "00.00" |
| 2a | 3,2–5,2 | kotak kecil di meja, kartu bertulisan "7 HARI. JANGAN KELUAR RUMAH." | push-in ke kartu | tanpa logo/nama pengirim |
| 2b | 5,2–6,9 | pintu depan unit, gelap | stasiun `dorong` | pintu = benda terlarang |
| 3a | 6,9–9,6 | POV menunduk ke kaki: gelang hitam dengan lampu hijau kecil | dorong pelan ke gelang | **aset baru: gelang kaki** |
| 3b | 9,6–12,3 | ambang pintu, garis lantai | stasiun `gagang`, merayap | label HUD "SALDO Rp1.000.000.000"; caption "DITARIK" merah |
| 4 | 12,3–16,1 | POV rebahan di sofa, kaki bergelang di atas bantal; kotak makanan didorong lewat celah pintu | stasiun `pintu` miring rendah | label "= gaji 20 tahun" dengan panah ke saldo; HUD "HARI 1/7" |
| 5 | 16,1–21,1 | HP: grup "KELUARGA": kamu "7 hari lagi utang Ayah lunas 🙏", Ibu "Ya ampun Nak 😭", Ayah "👍" | stasiun `hp` | chat hidup bawaan kit; tanpa ungkapan religius |
| 6 | 21,1–25,7 | HP video call: pesta nikahan, sepupu, **Ibu melambai tapi wajahnya kecewa**; kamu kotak kecil di pojok | stasiun `hp`, push-in ke wajah Ibu | HUD "HARI 2/7"; tanam wajah Ibu |
| 7a | 25,7–27,7 | unit gelap, jam dinding 02.00 | stasiun `pintu` | HUD "HARI 3/7" |
| 7b | 27,7–30,1 | pintu; teks "TOK TOK" | dorong sangat pelan ke pintu | hening 1 dtk; ketukan sedang |
| 8 | 30,1–33,7 | pintu dari dekat, label penutur "IBU" | stasiun `berdiri` → maju ke pintu | suara dari balik pintu |
| 9 | 34,1–37,6 | **lubang intip (fisheye):** Ibu berdaster di lorong rusun, tanpa sandal, gemetar | stasiun `intip` | wajah sama dengan video call; tokoh baru = varian rig perempuan dari proyek ojek |
| 10a | 38,0–40,0 | Ibu menempel ke pintu, tangan di daun pintu | `intip` lebih rapat | |
| 10b | 40,0–41,8 | HP tergeletak di lantai, saldo menyala | dorong ke layar | "uangnya" = saldo terlihat |
| 11 | 42,2–46,0 | tangan di gagang; turun ke gelang: lampu **berkedip merah**, bunyi bip pelan | stasiun `gagang` lalu tilt ke kaki | 2 sudut, potong di "gelangnya" |
| 12 | 46,4–49,3 | gelang merah close, HUD hitung mundur "4 HARI LAGI" | push-in tercepat | caption "SATU MILIAR" emas |
| 13 | 49,7–53,7 | **layar belah:** A "KELUAR" (pintu terbuka, lorong, Ibu, saldo Rp0) · B "TETAP DI DALAM" (POV duduk bersandar ke pintu, ketukan berlanjut, saldo Rp1.000.000.000) | dua sisi merayap pelan | kartu pilihan kit (BUKA/DIAM) diganti label A/B; pita komentar |

**Suara (tanpa musik):** notifikasi transfer, kotak dibuka, bip gelang (pelan, makin cepat di scene 11–12), kemasan
makanan, notifikasi chat, keramaian pesta tipis dari HP, jam dinding, tok tok (sedang, **bukan jumpscare**), napas Ibu.
Ambience unit sangat tipis. Mix −14 s/d −16 LUFS.

**Aset baru:** gelang kaki + lampu, kotak + kartu aturan, varian rig Ibu (daster, tanpa sandal), layar HP video call
nikahan, layar belah A/B. Sisanya bawaan kit 60 (unit rusun, pintu, lubang intip, gagang, HP chat, TOK TOK).

## F. Audit retensi
- **Hook kuat?** Ya. Angka + syarat dalam ±7 dtk, frame 0 sudah menampilkan notifikasi satu miliar.
- **Bagian membosankan?** Risiko di 12–21 dtk (rebahan, grup keluarga). Ditambal: tiap kalimat mengubah layar, HUD hari
  berjalan, dan kalimat 5 menanam "utang Ayah" yang nanti dibayar.
- **Info terlalu lambat?** Tidak. Aturan lengkap selesai di 12 dtk.
- **Scene tidak perlu?** Kalimat jangkar "Gajimu empat juta sebulan. Ini gaji dua puluh tahun." sudah **dibuang dari
  VO** dan dipindah jadi label layar (hemat ±4 dtk). Kalimat "Satu langkah keluar, semuanya hilang" di penutup juga
  dibuang karena mengulang kalimat 3.
- **Eskalasi logis?** Ya. Harga keluarga naik tiga anak tangga, dan "kamu" sudah memilih uang sekali (hari kedua), jadi
  protagonis aktif (cek benchmark §11.6).
- **Ending memberi payoff?** Payoff-nya keputusan itu sendiri. Situasi sudah jelas sebelum pertanyaan (bukan cliffhanger
  palsu). Apakah ending lisan ini lebih baik dari ending teks = yang diuji H-20.
- **Alasan bertahan sampai akhir?** Pertanyaan "kuat nggak tujuh hari?" ditanam di detik 6 dan baru diuji di detik 26.
- **Lubang logika yang dijawab:** kenapa tidak buka pintu dan suruh Ibu masuk? Karena Ayah ada di unit orang tua, beda
  lantai; Ibu butuh kamu ikut mengangkat. Kenapa uang tidak dipakai sekarang? Kartu aturan bilang uangnya dikunci sampai
  hari ketujuh (tertulis kecil di kartu, scene 2a).

## G. Lampiran
**Skor 12 kriteria (`scoring.md`):**
| Kriteria | Skor | Bukti |
|---|---|---|
| Hook | 8 | kalimat 1–2: angka + syarat ≤ 7 dtk |
| Orisinalitas | 7 | "dibayar untuk tidak keluar" dikenal sebagai tantangan; sudut baru: gelang + Ibu di pintu |
| Rasa penasaran | 8 | kalimat 2 menanam "sanggup nggak?", diuji di kalimat 7 |
| Kejelasan | 9 | satu kalimat: dibayar satu miliar asal tidak keluar tujuh hari, hari ketiga Ibu minta tolong |
| Konflik | 9 | kalimat 8–11: uang lawan Ayah, sama-sama demi Ayah |
| Eskalasi | 8 | kalimat 4 → 6 → 8: rebahan → nikahan → Ayah |
| Emosi | 8 | kalimat 10 "Ibu tahu soal uangnya" + hening sebelum ketukan |
| Twist | 6 | bukan cerita twist; tanam (5, 6) dibayar di 9–10 |
| Payoff | 7 | payoff = keputusan; belum teruji (H-20) |
| Tonton ulang | 6 | wajah Ibu di video call, gelang sejak awal |
| Potensi visual | 9 | semua stasiun kit 60 terpakai; cover jelas |
| Rasa Indonesia | 9 | grup keluarga, utang Ayah, nikahan sepupu, video call, rusun |
| **Total** | **94/120** | |

**3 opsi judul (< 70 karakter):**
1. Dibayar 1 Miliar Asal 7 Hari Nggak Keluar Rumah. Kamu Sanggup? — 62 (rekomendasi)
2. Kalo Dibayar 1 Miliar buat Nggak Keluar Rumah Seminggu, Kamu Mau? — 65
3. Hari Ketiga, Ibumu Mengetuk Pintu. Kalau Keluar, 1 Miliar Hilang — 64

**Konsep cover:** POV dari dalam: tangan di gagang pintu, gelang merah berkedip di bawah. Teks "1 MILIAR" emas +
"ATAU BUKA PINTU?" putih; stiker merah "HARI 3 DARI 7". Semuanya ada di video.

**Komentar tersemat:** "Jujur aja: kamu keluar atau tetap di dalam? Kasih alasannya 👇"

**Fakta & sumber:** tidak ada klaim fakta (cerita fiksi). "Gaji empat juta" adalah detail tokoh, bukan klaim data.

**Eksperimen:** H-20 (B-6), ending pilihan A/B diucapkan narator, uji pertama. Catat komentar per 1.000 views dan
like/view setelah ±48 jam, bandingkan dengan Eps 1 ojek.

**Kepatuhan:** tanpa unsur agama (termasuk ungkapan di chat), tanpa gore, Ayah tidak diperlihatkan terluka, ketukan
tidak keras, bank dan pengirim tanpa nama, seragam/instansi tidak dipakai.

**Keputusan yang menunggu user:**
1. Suara Ibu: Bunaya (dengan arahan lebih muda dan panik) atau suara lain pilihanmu.
2. Pengirim uang: tanpa nama (default) atau versi Panitia Hari Kiamat.
3. Durasi ±53 dtk: oke, atau dipangkas ke ±45 (kandidat buang: kalimat 4).

**Perkiraan kredit ElevenLabs:** Janu ±585 karakter + Ibu ±115 karakter → ±700–1.400 kredit tergantung jumlah take.
