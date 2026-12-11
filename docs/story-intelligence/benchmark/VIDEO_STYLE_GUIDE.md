# VIDEO_STYLE_GUIDE — visual, editing, animasi, suara (benchmark viral-01)

> **Status: referensi resmi produksi (D-109, 2026-12-07).** Angka = acuan, bukan aturan. Kalau bertabrakan dengan
> `docs/production/rules-produksi.md` (D-079), D-079 yang berlaku. Status konflik ⚠ (§0.2) diputuskan di D-110. Sampel n = 3 Shorts Indonesia ±1 jt view (angka dari
> user, tidak terlihat di file). Angka bertanda [TERVERIFIKASI] diukur langsung dari file video; rekomendasi untuk
> channel kita = [HIPOTESIS] sampai terbukti di `docs/publish/performa.md`. Bagian yang bertabrakan dengan keputusan
> kita ditandai ⚠ dan dirangkum di §0.2 beserta statusnya.
>
> **Bukti lengkap per scene:**
> - **V1** = "Kenapa Bapaknya Nggak Bolehin Dia Nyalain Hazard Pas Hujan?" (120,8 dtk) → `../analyses/2026-12-07-hazard-hujan.md`
> - **V2** = "Kenapa Petani Ini Nabur Garam Dapur di Kebun Kelapanya?" (111,2 dtk) → `../analyses/2026-12-07-garam-kelapa.md`
> - **V3** = "Rumahmu Mendadak Ditawar Dua Miliar… Sebelum Tengah Malam" (55,0 dtk) → `../analyses/2026-12-07-rumah-dua-miliar.md`
>
> Data mentah (frame, transkrip, potongan): `references/viral-01/v1..v3/` (gitignored, jangan diunggah/dibagikan).
> Pasangan dokumen: `STORY_DIRECTOR.md` (cerita) · `VIRAL_VIDEO_PLAYBOOK.md` (pola, workflow, checklist).
>
> **Garis merah:** prinsipnya boleh diambil, isinya tidak. Jangan meniru premis, tokoh, desain HUD, adegan, atau
> kalimat ketiga video ini.

---

## 0. Ringkasan

### 0.1 Sepuluh hal yang sama di ketiga video [TERVERIFIKASI]
1. **Frame 0 sudah berisi aksi**, tanpa logo, intro, atau layar diam. Caption muncul ≤ 0,1–0,2 dtk.
2. **Tokoh sederhana, dunia kaya.** Wajah datar dengan ganti ekspresi; detail ditaruh di lingkungan, cahaya, cuaca,
   dan prop lokal Indonesia.
3. **Satu benda/elemen persisten menjadi "meteran" konflik**:
   - V1: tombol hazard + jam dashboard;
   - V2: lingkaran garam + warna kebun;
   - V3: papan tawaran + jam hitung mundur.
4. **Penanda waktu diegetik** (jam, "hari ketiga", musim, hitung mundur). Waktu cerita terbaca tanpa kartu teks.
5. **Caption terbakar, putih + sorot kuning, outline gelap tebal**, pusat di 65–72% tinggi layar.
6. **Potongan cepat:** median shot 1,5–3,0 dtk; potongan jatuh 2–5 frame (30 fps) **sebelum** kata yang
   digambarnya.
7. **Kamera hampir selalu bergerak** (56% / 88% / 78% durasi). Gerak besar disimpan untuk reveal.
8. **Satu warna identitas** untuk "kita" di shot lebar: roof box biru (V1), kemeja hijau + caping (V2), kupluk biru +
   ransel oranye (V3).
9. **Mix padat & rata:** −15,0 sampai −16,1 LUFS, LRA 2,9–3,8 LU, tanpa hentakan keras.
10. **Belokan besar di ±60% durasi** (V1 61%, V2 59%, V3 ±60%). Lihat `STORY_DIRECTOR.md`.

### 0.2 ⚠ Bertabrakan dengan aturan produksi kita (diputuskan D-110, 2026-12-07)
| Aturan kita | Yang terlihat di benchmark | Status |
|---|---|---|
| D-079: **hard cut hanya untuk lompatan tempat/waktu**; utamakan gerak kontinu | Ketiganya memakai hard cut di dalam satu adegan: V1 63 cut, V3 22 cut di lokasi yang sama. V2 justru kebalikan aturan kita: hard cut di dalam adegan, dip-to-black untuk lompatan | **uji B-5 (D-110):** di 2 episode baru, hard cut boleh di dalam adegan saat ada ketukan/info baru; tiap shot tetap merayap dan ≤ 90 frame. Di luar episode uji, D-079 berlaku |
| D-079: **shot ≤ 90 frame** | V1 & V3 patuh secara median (1,5 / 1,7 dtk). V2 rata-rata 3,4 dtk, 17/33 shot > 90 frame, tetap ±1 jt view | konsisten untuk V1/V3; V2 menunjukkan shot panjang + kamera merayap juga bisa |
| D-079: **setiap hold merayap** | Sejalan: V2 88% frame bergerak (57% merayap 1–2%/shot). V3 sengaja punya satu shot diam 5,6 dtk sebagai kontras | konsisten; ada pengecualian "satu shot diam sebagai jeda" |
| D-079: **kalimat twist = kata terakhir** | V1 (paradoks) dan V2 (nama) patuh. V3 kata terakhir = ajakan komentar A/B | **D-110:** pengecualian hanya Format D (ending pilihan lisan, uji B-6); format lain tetap D-079 |
| CLAUDE.md: **narasi orang kedua "kamu"** | V1 & V2 orang ketiga dengan tokoh bernama dan pengamat. V3 orang kedua | **D-110:** "kamu" sebagai pengamat boleh diuji (B-3); orang ketiga penuh tidak |
| "kamu" = mata besar + **syal merah** | Protagonis V3 memakai syal kotak merah | hindari desain yang mirip V3 |

---

## 1. Estetika visual

Ada dua "look" yang sama-sama terbukti. Keduanya punya prinsip yang sama: **tokoh murah, dunia mahal.**

| | Look 3D-kartu (V1, V2) | Look 2D-komik (V3) |
|---|---|---|
| Dunia | 3D low-poly berwarna jenuh, kabut atmosfer, cahaya volumetrik, cuaca berlapis | ilustrasi 2D datar, garis tegas, gradasi langit senja, bayangan sel sederhana |
| Tokoh | kepala bulat/chibi wajah datar (V1 3D, V2 kartu 2D), kaki lidi, tangan bola | figur kartun proporsi agak realistis, cutout, mulut buka-tutup |
| Kekuatan | kedalaman, cuaca, cahaya malam/hujan | warna kostum = peran, HUD grafis menyatu dengan ilustrasi |
| Padanan kita | skill `cartoon-3d-short` (dunia 3D + kartu tokoh 2D) | engine 2D look C (default kita) |

**Aturan estetika** [HIPOTESIS untuk kita]:
1. Satu **gradasi waktu/cuaca per bagian cerita** (color script), bukan acak per shot.
2. Detail menumpuk di **latar dan prop**, bukan di animasi tubuh.
3. **Lokal Indonesia di setiap frame lebar.** Contoh yang terlihat [TERVERIFIKASI]:
   - V1: pelat nomor putih-hitam, setir kanan, tulisan di bak truk, konteks mudik;
   - V2: caping, sarung kotak, warung, motor, tengkulak bertopi;
   - V3: tandon air oranye di menara, tiang & kabel listrik, batik, hijab, sarung, safari khaki, pikap bak terbuka.
4. Tidak ada efek "mewah" (glow berlebihan, partikel dekoratif). Efek hanya yang **diegetik**: hujan, kilat,
   cahaya HP di wajah, pantulan lampu di aspal.

## 2. Desain karakter
- **Siluet + satu warna identitas** yang terbaca di shot lebar 10% tinggi layar [TERVERIFIKASI V1–V3]. Untuk kita:
  syal merah "kamu" (`docs/characters/kamu.md`). Jangan tambah syal/ransel yang mirip V3.
- **Kostum = peran sosial**: safari, seragam polisi, jas + kacamata hitam, daster, koko/sarung (V3). Penonton tahu
  "siapa dia" sebelum narasi menyebutnya.
- **Perpustakaan ekspresi kecil yang di-swap tepat di ketukan**:
  - V1: empat ekspresi dalam ±1 dtk di puncak panik (89,9–90,9); mata terpejam ±54,0;
  - V2: mata bulat, "><" + lidah saat "asin" (26,4–27,2), gigi bergerigi, alis sedih → datar.

  Minimal untuk kita: datar · kaget · takut · bingung · senyum tipis · mata terpejam · teriak.
- **Reaksi mendahului kata kunci** 15–37 frame (V2). Wajah berubah dulu, lalu narasi menyebut alasannya.
- **Hemat yang sah:** tangan bola untuk menekan tombol (V1), mulut buka-tutup sederhana (V2/V3). Aksi tetap
  terbaca. Kelemahan yang tercatat: tubuh hampir statis dan lip-sync longgar. Aturan D-079 kita (idle napas + kedip,
  tidak beku > 4 frame) **lebih tinggi** dari benchmark; pertahankan.

## 3. Desain lingkungan
- **Satu lokasi utama + "ruang" pendukung.** V1: satu ruas tol dengan dua ruang (kabin & jalan) dan 5 keadaan cuaca.
  V3: satu rumah dengan dua waktu. V2 paling banyak: 7 lokasi + 1 insert. Lokasi sedikit = dunia bisa didetailkan
  [INTERPRETASI].
- **Ruang diagram** untuk logika yang tak terlihat:
  - top-down mobil beriringan + angka hitungan (V1, 6 shot);
  - potongan tanah dengan partikel biru mengalir ke akar (V2, 94,4–101,9).

  Gaya visualnya tetap sama dengan dunia cerita, jadi tidak terasa keluar ke "slide".
- **Prop = tanaman cerita** yang muncul ≥ 2 kali:
  - foto bus di dashboard: 16,2 → 82,6 (V1);
  - lingkaran garam di pangkal pohon: muncul sejak 5,6, dijelaskan di 95 (V2);
  - ikon baterai 0% di 33,0 sebagai bukti satu kalimat (V3).
- **Cuaca/waktu sebagai eskalasi:** kering 15.00 → gerimis 16.00 → deras → magrib 17.45 (V1); senja → malam di opsi
  B (V3).

## 4. Palet warna
| Peran | Nilai terukur | Catatan |
|---|---|---|
| Sorot caption | V1 **#FED135** · V2 **#FACC27** · V3 ≈ **#F8C81E** | kuning-emas hangat, bukan kuning lemon |
| Teks caption | putih ±#FEFDFD | outline gelap + bayangan |
| Color script V1 | abu-biru hujan → siang hijau-biru → abu mendung → abu-biru deras → biru tua malam dengan titik amber/merah | warna mengikuti eskalasi |
| Status V2 | kebun kuning (G−R −16) → hijau (G−R +6); belah dua kiri/kanan G−R −17,6 vs +20,2 di 67,5 | **warna = status cerita** |
| V3 | gradasi langit ungu-pink senja konsisten 0–50 dtk → malam biru + jendela kuning hangat | kontinuitas waktu |

**Aturan warna** [HIPOTESIS]:
1. **Warna = keadaan.** Tentukan "warna sakit/aman/bahaya" di awal dan ubah hanya saat keadaan cerita berubah.
2. **Pembalikan = komposisi belah dua berwarna kontras** (V2 66–68): satu gambar menggantikan satu paragraf.
3. **Malam = relight, bukan menggelapkan.** Tint biru di tokoh + sumber hangat kecil (jendela, lampu hazard, layar
   HP).
4. Untuk kita, preset cahaya per ketukan di `rules-produksi.md` §2 tetap berlaku; benchmark menambahkan "warna
   status" untuk objek kunci.

## 5. Pencahayaan
- **Sumber cahaya diegetik di momen emosi:**
  - cahaya HP biru dari bawah ke wajah (V2 30,8–33,2);
  - kedip hazard menyinari kabin ±2,5%, sinkron dengan klik (V1 117–120);
  - lampu jalan & bokeh malam (V1 98–100).
- **Cahaya volumetrik/kabut** memberi kedalaman tanpa detail tambahan (V2 14,5; 28–30,8).
- **Satu kondisi cahaya per bagian**, berganti hanya di lompatan waktu. Pergantian cahaya bisa menggantikan kartu
  "kilas balik": abu hujan → siang terang di V1 7,2.

## 6. Sudut kamera
Komposisi jenis shot V1 [TERVERIFIKASI]: eksterior 17 · insert prop 15 · CU tokoh 10 · two-shot 8 · POV 6 ·
top-down 6 · spion 2 · swoop 1.

| Sudut | Fungsi yang terbukti | Contoh |
|---|---|---|
| **Insert prop kunci** | memperlihatkan status meteran konflik | tombol hazard 13× (V1) |
| **Top-down / bird's eye** | logika ruang & hitungan | mobil beriringan + angka (V1 37,9–41,9) |
| **OTS dari belakang protagonis** | penonton "berdiri" di posisi "kamu" | ≥ 6 shot dengan kepala/ransel di tepi (V3) |
| **Low angle** | otoritas/jawaban | CU Darman low angle saat menjawab (V2 80,07) |
| **POV kaca/spion** | ancaman yang mendekat | lampu di spion (V1 42–45; 85–87) |
| **Wide belah dua** | pembalikan | dua kebun (V2 67,5) |
| **Wide dengan kerumunan masuk dari tepi** | eskalasi jumlah | V3 20,1–22,5 |

**Untuk "kamu" (orang kedua):** OTS adalah sudut utama di beat keputusan; CU wajah "kamu" hanya di reaksi.
Pakai variasi D-079 (jangan sudut sama berturut-turut). Catatan: V1 mengulang two-shot depan 7× dan insert tombol 13×.
Itu efisien, tapi melanggar aturan variasi kita.

## 7. Gerak kamera
| Jenis | Besaran terukur | Kapan |
|---|---|---|
| **Merayap** | 1–2% skala per shot (V2: zoom +1,2%, geser 3–4,6% lebar) | default setiap hold |
| **Push-in pelan** | 5–10% per shot, ±15–20 px/dtk (V3) | dialog, penjelasan, ketegangan naik |
| **Push-in cepat** | 15–31% dalam ±1 dtk, ease-out, ±100–150 px/dtk (V3 2,15; 11,18; 50,1) | kata kunci, orang baru muncul, titik keputusan |
| **Pull-back reveal** | dari CU ke seluruh badan/kerumunan (V3 0,0; 20,1; 32,5) | membuka konteks; skala takaran naik (V2 2,4–5,8) |
| **Whip pan dalam shot** | motion blur, mendarat ±6 frame setelah kata (V1 15,1–16,2) | reveal prop tanpa potongan |
| **Swoop kontinu** | udara → masuk jendela → CU, ±3 dtk (V1 7,2–10,4) | kilas balik/pindah waktu tanpa kartu |
| **Tilt reveal** | dari jam ke kaca/jalan (V1 22,2; 62,8) | perubahan cuaca/waktu |
| **Shake** | hanya di klimaks (V1 89,9–92,0) | benturan, panik |
| **Diam total** | satu shot 5,6 dtk (V3 37,5–43,0) | kontras: tokoh berjalan ke kamera |

**Aturan gerak** [HIPOTESIS]:
1. **Ease-out di hampir semua gerak** (cepat di awal, mendarat pelan) [TERVERIFIKASI V3].
2. **Intensitas kamera naik di titik keputusan:** tiga shot terakhir sebelum CTA V3 punya push-in tercepat (47–53,5).
3. **Push-in hanya pada CU emosi; shake hanya di klimaks** (V1). Jangan boros gerak besar.
4. Gerak besar = informasi baru masuk. Kalau tidak ada info baru, kamera hanya merayap.

## 8. Komposisi scene (kanvas 1080×1920)
```
y 0–110      zona aman atas (UI platform)
y 110–300    HUD / meteran / penanda waktu (V3: papan kiri atas; kita: sisi kanan atas di L01)
y 300–1150   SUBJEK: wajah/aksi utama, mata tokoh di ±y 600–900
y 1150–1400  pita caption (pusat ±y 1250–1290 = 65–67%)      ← jangan taruh wajah/info di sini
y 1400–1920  latar/kaki/tanah; hindari teks (judul & tombol UI Shorts/TikTok)
x 0–60: hindari teks · x 940–1080 di y > 1000: tombol kanan (like/komen/share) — jangan taruh teks/HUD
```
- Wajah tokoh **hampir selalu di atas pita caption** (V2 14,5; 30,8; 80,1) [TERVERIFIKASI].
- **Tiga lapis kedalaman:** latar depan (pelepah jatuh dengan motion blur V2 52,5; kepala OTS V3), subjek, latar
  berkabut.
- **Satu subjek per frame** di detik-detik hook. Kerumunan dibangun bertahap dalam satu shot (V3 20,1–22,5).
- Catatan: posisi caption V3 (±72%, blok sampai 78%) berisiko tertutup judul/kanal UI. Kita ambil 65–67%.

## 9. Penempatan objek & informasi
1. **Informasi kunci tidak boleh tertutup caption.** V1 memindahkan caption 4× (ke ±25% saat jam tampil 16,6–17,5 &
   62,5–63,7; ke ±25% di celah bumper 98,2–99,9; ke ±80% saat tulisan bak truk 72,0–73,7) [TERVERIFIKASI].
   → Engine kita perlu `captionPos` per shot (atas/tengah/bawah).
2. **Angka abstrak dijadikan objek di layar:** label harga + panah ke rumah (V3 10,1–11,1); angka kuning di atas tiap
   mobil saat dihitung (V1 37,9–39,9).
3. **HUD persisten di satu sudut**, berubah tepat di kata angka:
   - count-up ±0,8–1 dtk, mulai di kata, selesai ±0,2 dtk setelahnya (V3 5,2 · 14,1 · 28,6);
   - berganti tipe data saat cerita naik kelas, dari angka ke daftar barang (V3 39,6–42,2);
   - jam pindah ke tengah & membesar di klimaks (V3 47,0).
4. **Satu ikon membuktikan satu klaim** (baterai 0%). Jangan pakai teks penjelas panjang.
5. **Insert layar HP generik tanpa logo merek** (V2 33,2–35,5).

## 10. Prinsip animasi
- **Antisipasi sebelum punch-in:** wajah sedikit menjauh 3 frame sebelum lompatan skala (V2 32,30–32,43).
- **Overshoot kecil di UI:** caption pop-in melewati ukuran akhir lalu turun dalam ±4 frame (V2); papan HUD masuk
  berayun dan tag berayun (V3 5,3; 15,8).
- **Swap tekstur/ekspresi di ketukan**, bukan interpolasi panjang.
- **Gerak sekunder diegetik:** hujan, semprotan ban, wiper, pelepah jatuh, kerumunan berdatangan.
- **Frame berulang yang hemat:** V1 memakai ulang footage hook di 35,2–36,9 (selisih piksel 2,2). Ini sah sebagai
  penanda "kita sudah sampai di momen pembuka".
- Aturan D-079 kita (idle, kedip, menghadap arah jalan, antisipasi → overshoot → settle) tetap berlaku dan lebih
  ketat dari benchmark.

## 11. Transisi
| Video | Hard cut | Lainnya | Catatan |
|---|---|---|---|
| V1 | 63 | match cut 1 (cuaca berubah di komposisi sama, 27,27, tepat di kata "hujan") · whip pan 1 · tilt reveal 2 · swoop 1 · crash zoom 1 · fade akhir 1 | tanpa dissolve |
| V2 | 17 | **dip-to-black 14** (±0,27 dtk: 3–6 frame hitam + 3–6 frame fade-in; caption tetap tampil di atas hitam) · punch-in 1 · fade akhir 1 | dip = tanda baca bab/waktu/tempat |
| V3 | 22 | split-screen 1 (pilihan A/B) | gerak dramatis ada di dalam shot, bukan di transisi |

**Aturan transisi** [HIPOTESIS]:
1. **Transisi tidak boleh mencolok.** Tidak ada whip/zoom-blur/glitch dekoratif di ketiga video.
2. **Potong 2–5 frame sebelum kata** yang digambar (V1 median 80 ms; V3 +0,09 dtk) → gambar "pre-lap".
3. **Lompatan waktu/tempat:** pilih satu bahasa dan konsisten: dip-to-black 0,27 dtk (V2), white flash 6 frame (aturan
   kita), atau perubahan warna/cahaya kontinu (V1). Jangan campur.
4. **Match cut** untuk perubahan keadaan di komposisi yang sama (gerimis → deras).
5. **Split-screen** hanya untuk pilihan/perbandingan.
6. **Fade-out akhir ≤ 1 dtk**, setelah ekor 1,6–2,2 dtk dari kata terakhir.
7. ⚠ Hard cut di dalam adegan: lihat §0.2.

## 12. Gaya subtitle
Dua spesifikasi yang terbukti. Pilih per format; jangan dicampur dalam satu video.

### Spesifikasi S — "karaoke cerita" (V1, V2)
| Parameter | Nilai (1080×1920) |
|---|---|
| Kata per potongan | **1–3** (rata-rata 1,74–1,83; maks 3) |
| Huruf | huruf besar-kecil kalimat; sans geometris sangat tebal & membulat (setara Poppins ExtraBold/Black; nama font asli tidak bisa dipastikan) |
| Ukuran | tinggi blok 1 baris 3,6–4,6% tinggi layar → **±70–88 px** |
| Warna | putih; **kata yang sedang diucapkan kuning** #FED135 (100% potongan); potongan 1 kata kuning penuh |
| Garis | outline gelap ±2–4 px + bayangan lembut ke kanan bawah |
| Masuk | pop-in dengan overshoot ±4 frame |
| Posisi | pusat **±65–67%** tinggi (y ±1250–1290); pindah ke ±25% bila menutup info kunci |
| Lebar | potongan 3 kata ±73% lebar layar |

### Spesifikasi D — "dialog cepat" (V3)
| Parameter | Nilai (1080×1920) |
|---|---|
| Kata per potongan | 2–6 (rata-rata 3,6), maks 4 per baris, 2 baris |
| Huruf | **KAPITAL**, sans condensed sangat tebal (setara Oswald Bold/Bebas) |
| Ukuran | tinggi huruf kapital **±56 px** |
| Sorot | kuning hanya pada **token info baru** (tokoh baru, angka, benda petunjuk, "kamu"): ±33% kata, ±1 potongan bersorot tiap 2,2 dtk |
| Dialog | dalam tanda kutip; **warna per penutur sesuai kostum** (pink, krem, putih, kuning muda, hijau muda) |
| Masuk | fade 0,1–0,2 dtk |
| Posisi | ±72% → untuk kita turunkan ke **±66%** (aman dari UI) |

**Aturan umum** [HIPOTESIS]:
- Caption tampil ±99% durasi (V2).
- Potong caption **sebelum** kata kunci supaya kata kunci mendapat potongan sendiri (V3).
- Jangan memecah nama/frasa di dua potongan. V1 punya cacat: nama terbelah, potongan menyeberang batas kalimat.
- Ejaan dari naskah, bukan dari transkripsi otomatis.

## 13. Efek suara (SFX)
Semua berbasis pengukuran sinyal; jenis bunyi = [INTERPRETASI]. Detail di §5/§E analisis.
1. **SFX hanya untuk aksi di dalam cerita**:
   - klik tombol (V1 4,73; 35,85);
   - hujan (V2 61–62,9);
   - air larut ke akar (V2 95–99,9);
   - langkah kaki berjarak 0,44 dtk (V2 109,6–110,9);
   - dering jam saat jam pop-in (V3 25,0);
   - mesin mobil, sirene mereda (V3 25,6; 36,2).

   Hanya 3 dari 32 cut V2 yang punya lonjakan "whoosh".
2. **Ambience dipotong per sudut pandang:** pita 4–16 kHz melompat ±10–22 dB tepat di potongan kabin ↔ jalan (V1).
   Masuk kabin = teredam; keluar = hujan penuh.
3. **Satu motif bunyi yang menutup cerita:** tik relay hazard tiap 0,35 dtk, sinkron dengan denyut cahaya kabin di
   117–120,8 (V1).
4. **Tanpa jumpscare:** momentary maks ±−10 LUFS. Sejalan dengan policy kita.
5. Untuk kita: tabel SFX per frame di `src/episodes/<ep>/sfx.ts` / `bab0.tsx` (pola L01) tetap dipakai. Tambahkan
   kolom "sumber diegetik" untuk tiap SFX.

## 14. Musik latar
| | V1 | V2 | V3 |
|---|---|---|---|
| Bed kontinu | ya (silencedetect kosong); indikasi pad bernada F mayor → D minor di akhir | ya, tanpa putus sampai fade; **ganti cue** di adegan malam (pad A minor/F, tanpa perkusi tinggi) | **tidak ada bukti**; audio per segmen, 12 potongan digital silence (6 di cut) |
| Level | celah antar-kata −22…−34 dB | bed ±8,5 dB di bawah suara | — |
| Momen hening | **1,1–1,3 dtk** setelah klimaks, sebelum pelajaran (99,4; 103,3) | tidak ada; punchline dibawa kata & gambar | — |

**Aturan musik** [HIPOTESIS]:
1. Bed lembut **tanpa perkusi menonjol**, ±8–10 dB di bawah VO, berganti cue saat suasana berganti (malam,
   penyelidikan, pembalikan).
2. **Satu hening 1–1,3 dtk** sesudah klimaks atau sebelum kalimat twist. Ini sejalan dengan D-079 "musik berhenti
   di twist".
3. **Ambience boleh menggantikan musik** di adegan cuaca (hujan V1). Jaga celah ambience ≥ 10 dB di bawah VO;
   V1 hanya 6–10 dB dan berisiko di speaker HP.
4. Target master: **−15 LUFS terintegrasi, LRA ≤ 4 LU, true peak ≤ −1,5 dBTP** (sesuai pipeline kita:
   `finalize-audio.sh`).

## 15. Ritme editing
| Metrik | V1 | V2 | V3 | Target kita [HIPOTESIS] |
|---|---|---|---|---|
| Kata/dtk | 1,95 | 2,12 (2,82 bersih) | 2,74 | cerita 2,0–2,3 · dialog cepat 2,6–2,8 |
| Kata di 8 dtk pertama | 15 | 17 | ±26 | ≥ 15 |
| Premis terbaca | 6,8 dtk | 3,7 dtk | 3,6 dtk | ≤ 4 dtk |
| Median shot | 1,50 dtk | 3,03 dtk | 1,72 dtk | 1,5–2,5 dtk (≤ 90 frame, D-079) |
| Jeda bicara > 0,5 dtk | 25 (maks 1,3) | 13 (maks 0,62) | 0 | ≤ 1 jeda panjang (sebelum twist) |
| Kebaruan visual | — | — | ±1 perubahan / 0,7 dtk (caption + cut + HUD) | perubahan visual ≤ tiap 1 dtk |

**Aturan ritme** [HIPOTESIS]:
1. **Melambat hanya di bagian penjelasan**, dan hanya jika dunia visual berganti tiap 3–7 dtk (V2 84–102). V1
   melambat ke 2,57 dtk/shot di pelajaran akhir dan dinilai titik rawan.
2. **Shot ≥ 5 dtk = titik rawan skip** di V2 (keempat titik rawannya adalah shot ≥ 5 dtk) kecuali ada aksi masuk-frame
   atau kerumunan yang tumbuh.
3. **Tempo potong naik menjelang belokan & klimaks** (V1 63,8–100,7: shot 0,8–2,9 dtk; V3 47–53,5: push-in
   tercepat).
4. **Ekor akhir 1,6–2,2 dtk** setelah kata terakhir, lalu fade.

---

## 16. Contoh konkret: cara membuat satu scene

Contoh di bawah memakai placeholder `<…>`. Premis tetap dari user (D-081).

### Contoh 1 — Hook 0–3 dtk, Template A/B (30 fps)
| Frame | Di layar | Kamera | Caption (Spek S) | Audio |
|---|---|---|---|---|
| 0 | `<tokoh>` sudah sedang melakukan `<aksi aneh>`; tokoh di y 500–1100, prop aksi di tangan kanan; latar 3 lapis dengan kabut | mulai dari MCU, **pull-back 12%** ease-out sampai f 60 | f 3: kata 1–2 pop-in, kata aktif kuning | bed masuk −30 dB; SFX aksi (mis. tabur/klik) di f 4 |
| 45–60 | narasi menaikkan takaran (`bukan sedikit — <takaran ekstrem>`) | pull-back mencapai wide: takaran terlihat penuh | potongan 1 kata kuning penuh untuk takaran | aksen kecil (puff) di kata takaran |
| 75 | **cut 3 frame sebelum** kalimat berikutnya → insert `<prop kunci>` | push-in 3% | — | — |

Cek: premis terbaca ≤ 4 dtk · frame 0 bergerak · prop kunci sudah tampil · tidak ada kalimat generik.

### Contoh 2 — Beat "meteran naik" (eskalasi, 2,5 dtk)
1. f 0: hard cut/OTS dari belakang "kamu" (syal merah di tepi kiri bawah, y 1300–1900). Penawar/ancaman baru masuk
   dari kanan.
2. f 0–30: push-in pelan 5%. Tokoh baru di y 400–1100, kostum = peran.
3. f di kata angka: HUD (pojok kanan atas, x 760–1020, y 120–300) count-up 24–30 frame, overshoot 3 frame; SFX
   tick/ting tipis.
4. Caption Spek S: angka sebagai potongan tersendiri, kuning penuh.
5. f 75: cut 3 frame sebelum kalimat berikutnya.

Untuk kita (contoh mekanisme, bukan premis): meteran kelengkapan berkas / jumlah stempel / sisa hari penundaan
kiamat; meteran laut L01 adalah versi 16:9 yang sudah jadi.

### Contoh 3 — Penjelasan di "ruang diagram" (6 dtk)
1. f 0: dip/flash ke ruang diagram dengan gaya yang sama dengan dunia (potongan tanah, peta, penampang). Tidak boleh
   berupa slide.
2. Satu langkah sebab-akibat per 2–4 dtk; tiap langkah punya visual gerak (partikel mengalir, garis tumbuh, warna
   berubah).
3. Kamera push-in 10–16% sambil bergerak mengikuti aliran.
4. Maksimal 1 istilah + 1 angka di layar. Angka sebagai objek (label + panah).
5. Kembali ke tokoh ≤ 20 dtk sejak tokoh terakhir terlihat. V2 hilang 19,5 dtk dan itu titik rawan terbesarnya.

### Contoh 4 — Kalimat twist/penutup (4 dtk)
1. f 0: musik berhenti (D-079); ambience tipis tetap.
2. f 0–10: push-in 6% + roll 3° ke wajah/benda kunci; tanpa caption tambahan selain kata yang diucapkan.
3. Kata terakhir = jawaban/kunci. Potongan caption 1 kata kuning penuh.
4. Gambar bukti masuk frame tepat saat kata diucapkan (V2: tokoh masuk dari kanan ±0,2 dtk setelah namanya).
5. Ekor 1,6–2,2 dtk dengan motif bunyi penutup, lalu fade ≤ 1 dtk.
