# Resep 63 gaya MotionStyle (urut per kategori: Explainer 01–13 · Cerita 14–31 · Jualan 32–40 · 3D 41–51 · Sinematik 52–60 · tambahan: 61 Kartu UI (jualan), 62 Obby Plastik (3D), 63 3D Toon A/B (sinematik, template))

Tiap resep disarikan dari pembedahan frame per frame 46 video contoh (9:16, 18–35 dtk, tanpa audio di file). Yang diambil hanya **teknik visual** (palet, tata letak, gerak, aturan gambar); cerita, tokoh, merek, dan teks contoh kita tulis sendiri. Kit kode tiap gaya ada di `engine/gaya/<slug>.js` (primitif + adegan contoh + `contoh` naskah).

Format resep: **Medium** · **Palet** · **Font** · **Tata letak** · **Tokoh/objek** · **Gerak & transisi** · **Ciri wajib** · **Hindari**. Semua frame 1080×1920, 30 fps, teks utama dalam kotak aman 80% (x 108–972).

Pola bersama yang muncul di hampir semua contoh:
- Satu kalimat naskah = satu adegan 2–3,5 dtk; kata muncul satu-satu (tinta abu → hitam, atau pop) pas dengan VO.
- Kata kunci 1–2 per kalimat diberi warna aksen (`*kata*` di naskah).
- Label merek kecil di atas tengah atau pojok atas (`N.merek`).
- Akhir: kartu "Mau bikin video kayak gini?" + tombol aksen "Komen MAU …" dalam bahasa gaya itu (bukan kartu generik).
- Tiap adegan punya satu gerak utama + 1–2 gerak hidup (napas, kedip, melayang), tidak ada layar diam >1 dtk.

---

## A. Explainer (01–13)

_sains, cara kerja, data, sejarah, tutorial_


> **Aturan tokoh (wajib, semua gaya 2D):** tokoh manusia digambar BADAN PENUH dan detail — kepala, leher, bahu, lengan bersiku, tangan berjari, badan berbaju (kerah, kancing, saku), pinggul, kaki berlutut, sepatu, bayangan. Pakai `lib/insan.js` (`insan()`, pose sendi, `bendaK/bendaN`, `bicaraI/kedipI/jalanI/ayunI`) dan sesuaikan garis/warna/mata dengan gaya. Tokoh setengah badan / kepala+badan saja DITOLAK pengguna (26 Nov 2026).


> **Aturan orisinalitas (wajib, 26 Nov 2026):** amati-tiru-modifikasi. Kualitas (detail, kepadatan, cahaya, gerak) harus setara referensi, tapi merek, nama tokoh, produk, cerita, dan kalimat contoh WAJIB karangan sendiri — jangan pernah menyalin isi referensi.

### 01 · Explainer Datar Kosmik — `01-explainer-kosmik`
- **Medium:** SVG flat vector.
- **Palet:** langit gradasi `#1D0D51 → #3A1F7A → #7A2C86`, bintang putih, aksen kuning `#FFD84D`, laut `#3F8FD6`, darat `#5BC26A`, blob pink `#FF7FA8` / hijau `#62E0A8`, matahari `#FFF4B0→#FFC93C→#FF8A2A`.
- **Font:** Fredoka 700 judul 72–80px, Fredoka 500 label.
- **Tata letak:** judul 2–3 baris di atas (y 200), objek utama di tengah-bawah (y 1000–1500), pill merek di y 118.
- **Tokoh:** makhluk blob bulat dengan antena bola kuning, mata besar ber-highlight, pipi merah; Bumi kartun dengan sisi gelap (terminator) dan kadang wajah.
- **Gerak:** pop elastis, objek melayang, Bumi berputar pelan, komet melintas, garis kecepatan saat terlempar; transisi zoom-out 1.08→1 + pudar 0,35 dtk. Ikon jam/rewind sebagai sisipan.
- **Ciri wajib:** gradasi ungu + bintang, karakter imut ekspresif, angka besar kuning untuk data.
- **Hindari:** foto, tekstur kasar, warna gelap kusam.

- **Bumi:** `bumi()` memakai `bolaBumi()` (benua asli Natural Earth) + `putarBumi()` untuk rotasi.
- **Versi baru (wajib):** penutup `cta` tidak boleh sepi: Bumi berwajah besar (r 310) berputar, dua alien duduk di atasnya, matahari pojok kanan atas, orbit putus-putus, bintang kilau berkedip, tombol kuning.
### 02 · Matematika Gelap — `02-matematika-gelap`
- **Medium:** SVG/HTML, gaya animasi matematika (garis tipis bersinar).
- **Palet:** latar `#0D1015`, teks `#F3EFE6`, aksen jingga `#F2A65A`, ungu `#9B8CFF`, magenta `#E64C8C`, persegi `#4A2A3A`/kayu `#C99A5B`.
- **Font:** EB Garamond (angka & rumus, 96–120px), Inter 600 untuk keterangan bawah 44px; kata kabur abu `#5B5560` lalu jadi putih.
- **Tata letak:** rumus besar di y 880–950, garis bilangan horizontal y 1060 dengan tick, keterangan 2 baris di y 1250, merek kecil y 120.
- **Objek:** garis bilangan dengan titik bersinar + label kecil, lingkaran zoom (kaca pembesar tipis), persegi yang diiris jadi pita 1/10.
- **Gerak:** angka berganti dengan geser vertikal, zoom ke garis bilangan (skala 1→8), titik meluncur, irisan persegi muncul berurutan; transisi pudar cepat.
- **Ciri wajib:** latar nyaris hitam, rumus serif, glow halus pada titik.
- **Hindari:** ilustrasi lucu, warna jenuh menyeluruh.
- **Versi baru (wajib, ditulis ulang 27 Nov 2026 karena mirip referensi):** contoh sendiri = lipat kertas 42 kali: `lipat` (rumus "0,1 mm × 2⁴²", tumpukan lapisan 1→16 + label lipatan), `tumbuh` (batang ke-10/20/30/42 = 10 cm / 105 m / 107 km / 439.804 km), `bulan` (menara kertas dari Bumi melewati garis bulan 384.400 km). JANGAN 0,999… = 1, deret ½+¼+…, garis bilangan bercelah, persegi diisi "sampai penuh" (referensi).

### 03 · Papan Tulis Tangan — `03-papan-tulis-tangan`
- **Medium:** SVG garis + tangan 3D-semu (SVG gradien) memegang spidol.
- **Palet:** papan putih `#FCFEF9`, tinta `#1E1E1E`, aksen jingga `#F28C3A`, biru `#5C7FD6`, merah coret `#E04848`, kulit `#F2C9A0`, lengan baju navy `#2C3E66`.
- **Font:** Rubik 700/Patrick Hand untuk judul atas kiri (56px); kata sorot jingga bergaris bawah.
- **Tata letak:** judul kiri atas y 200; gambar tengah y 600–1300; tangan masuk dari kanan bawah dan mengikuti ujung garis yang sedang digambar.
- **Tokoh:** orang lidi kepala bulat, celengan babi, rumah, uang; diwarnai blok warna setelah garis jadi (isi "spidol").
- **Gerak:** `gambar()` stroke-dash untuk setiap garis, tangan mengikuti titik akhir garis; warna mengisi dengan pudar; coret merah.
- **Ciri wajib:** tangan selalu sedang menggambar, garis hitam 6–8px ujung bulat.
- **Hindari:** objek muncul tanpa digambar.
- **Versi baru (wajib):** tokoh `orangDoodle()` BADAN PENUH (rambut coret / jilbab berkrayon, mata titik, senyum/ngantuk, kaos berisi arsir krayon, lengan + tangan bulat, kaki + sepatu; pose biasa/angkat/tunjuk), bukan stickman kepala bulat; tiap adegan 2–3 benda digambar tangan (kasur + HP bersinar + jendela bulan, jam beker berdering, grafik batang berkrayon, matahari); contoh sendiri: susah bangun pagi (bukan gaji/celengan).

### 04 · Kapur Papan Tulis — `04-kapur-papan-tulis`
- **Medium:** SVG + filter `kapur` (bolong-bolong serbuk) + tangan memegang kapur & penghapus.
- **Palet:** papan `#2F4339`→`#25372E` dengan noda hapusan, bingkai kayu `#6B4A2B`, kapur putih `#F1EEE2`, kuning `#F4D35E`, biru `#8EC9F0`, merah muda `#F29BA8`, pelangi untuk prisma.
- **Font:** Gochi Hand/Patrick Hand 64px judul, kata sorot kapur warna.
- **Tata letak:** judul atas tengah y 240; diagram tengah; orang lidi kecil di bawah; rak kapur di dasar.
- **Gerak:** garis tergambar dengan filter kapur, tangan menggambar, penghapus menyapu transisi antar adegan (blok papan menghapus).
- **Ciri wajib:** tekstur kapur di semua garis & teks, debu hapusan, bingkai kayu.
- **Hindari:** garis tajam bersih, warna neon.
- **Versi baru (wajib):** papan hitam-hijau dengan bekas usapan; gambar kapur BESAR di koordinat layar (bukan ikon kecil) dengan arsiran warna `ks-*` yang memudar masuk; tangan = `tanganKapur()` semi-3D; teks pakai filter `kapur-teks` (tetap terang), label 58px.

### 05 · Cetak Biru — `05-cetak-biru`
- **Medium:** SVG garis teknik.
- **Palet:** biru `#143B5E`→`#1A4C77` dengan grid `#9FC7FF` 18%, garis putih-kebiruan `#E6F1FF`, aksen cyan `#7FE0FF`, sorot kuning `#FFE07A`, merah `#FF6B6B` untuk kata kunci masalah (panas bocor, gagal).
- **Font:** JetBrains Mono 600 label kecil kapital 22px (CATATAN 01 · TAMPAK URAI), IBM Plex Mono/Inter 600 kalimat 40px.
- **Tata letak:** kotak catatan berbingkai di y 280 (header mono kecil + kalimat), gambar teknik di y 600–1400, label "TAMPAK … / SKALA" di bawah gambar, garis ukur dimensi.
- **Objek:** gambar urai bernomor (lingkaran nomor + garis penunjuk), potongan A-A, panah rotasi.
- **Gerak:** garis tergambar, bagian meluncur keluar (exploded view), nomor pop; kertas sedikit berkerut (lipatan).
- **Ciri wajib:** grid, garis dimensi dengan angka, callout bernomor.
- **Versi baru (wajib):** garis berpendar (`garis-nyala`); contoh sendiri = termos: tampak depan + tampak atas berdimensi, tampak urai (tutup terangkat, sumbat, tabung kaca dua lapis berlapis perak cyan, wadah bersabuk + pegangan), potongan A-A berarsir dengan ruang hampa dan tiga panah panas merah yang dihadang (hantaran ✗ di hampa, pantulan di lapisan perak, uap ✗ di sumbat), CTA tutup terlempar + uap tergambar (bukan gembok).

### 06 · Infografis Gerak — `06-infografis-gerak`
- **Medium:** HTML/SVG gaya editorial Swiss.
- **Palet:** kertas `#E9E7DB`, tinta `#141414`, aksen biru `#1F6FD1`, abu `#9A968C`.
- **Font:** Inter 900 angka raksasa 150px (prefix "Rp" kecil), Inter 700 kalimat 44px, EB Garamond italic catatan 30px, JetBrains Mono 18px label kapital.
- **Tata letak:** header mono (judul seri kiri, `01/06` kanan + bar progres segmen), ikon + label mono, angka besar y 360, kalimat y 520, grafik y 900–1400, penggaris hari di bawah y 1700.
- **Objek:** keran + tetes + ember yang terisi, grafik batang tipis berlabel, kisi ikon (galon), penggaris skala.
- **Gerak:** angka bergulir (odometer per digit), batang tumbuh, garis tergambar, penanda bergerak di penggaris.
- **Ciri wajib:** grid ketat, satu warna aksen, kemasan data rapi.
- **Versi baru (wajib, ditulis ulang 26 Nov 2026 karena menyalin referensi):** contoh sendiri = keran bocor setetes per detik: `keran` (tetes jatuh berulang, air ember naik), `batang` liter sehari/sebulan/setahun (4,3 / 130 / 1.577 L), `galon` 83 ikon terisi, penutup kisi 365 titik "365 HARI × 4,3 LITER". JANGAN toples koin + kalender + batang 70.000/300.000/3.650.000 + "+Rp10.000/hari" (referensi tabungan harian).

### 07 · Balapan Grafik — `07-balapan-grafik`
- **Medium:** HTML/SVG bar-chart race.
- **Palet:** latar `#0F1525`→`#1B101E`, batang gradien per negara (merah `#E5484D`, ungu `#8B7CF6`, pink `#E85D9C`, hijau `#3CCB8F`, biru `#5B8DEF`, kuning `#F6C744`), teks putih, tahun raksasa abu `#2A2F45`.
- **Font:** Inter 800 judul 48px dengan kata sorot kuning/merah, Inter 700 label, Inter 900 tahun 160px.
- **Tata letak:** header kecil kiri atas (judul + satuan) & merek kanan; kalimat tengah atas y 300; batang y 600–1400; tahun pojok kanan bawah batang; garis waktu dengan titik krisis di y 1520; sumber kecil di bawah.
- **Gerak:** batang memanjang & bertukar urutan (interpolasi ranking), nilai bergulir, bendera bulat di ujung batang, sorot lingkaran "NO. 2".

### 08 · Peta Kuno Perkamen — `08-peta-kuno`
- **Medium:** SVG + filter `robek` + tekstur kertas.
- **Palet:** perkamen `#D1BD90`/`#E9DBB5`, tinta coklat `#3B2A17`, garis kontur `#8A6A44`, rute merah `#B3322A`, tepi hangus `#1D1409`.
- **Font:** IM Fell (judul label & teks italic), Cinzel untuk nama wilayah kapital.
- **Tata letak:** pita judul berbingkai ganda di y 1000 ("A *vs* B"), kotak teks bawah y 1150, merek di pita bawah; peta penuh layar.
- **Objek:** pulau dengan garis kontur berlapis (offset stroke 3–4×), mawar angin, kapal kecil, garis rute putus-putus, kartu catatan sobek.
- **Gerak:** kamera geser/zoom di atas peta, rute tergambar, label pita membuka, kartu kertas meluncur; vinyet tebal.

- **Peta asli (wajib):** garis pantai dari `lib/bumi.js` (`MALUKU` + `titik`), bukan pulau karangan; kontur berlapis memakai garis non-scaling; label peta lebar disembunyikan saat kamera zoom ≥2.
- **Versi baru (wajib, ditulis ulang 27 Nov 2026 karena mirip referensi):** kisah sendiri = Rumphius di Ambon: lingkar di Ambon + pita "AMBON · 1670" (buta) → rute kapal naskah ke barat bertanda X "karam, 1692" → kartu sobek "Didikte, bukan ditulis · 1.200 tumbuhan, 6 jilid" + pita "TULIS · ULANG"; lencana daun "herbarium". Pita memakai pemisah "·", bukan "vs". JANGAN pala vs emas, Pulau Run vs Manhattan, Banda pusat dunia (referensi).


### 09 · Explainer Dokumen — `09-explainer-dokumen`
- **Medium:** HTML/SVG papan bukti di meja kayu.
- **Palet:** meja `#2C1E15`→`#644C38` (serat), kertas `#F6F3E1`, label hitam `#111` teks putih, sorot kuning `#FFE14D`, sticky pink `#F7A1C4`/biru `#8FD3F4`/kuning `#FFE66D`, lingkar merah `#D93A2F`.
- **Font:** Special Elite (mesin tik) untuk label & kalimat, Permanent Marker untuk tulisan tangan di sticky.
- **Tata letak:** dua-tiga kertas miring bertumpuk tengah, label tag "MEREK" pojok kanan atas, kalimat di strip hitam/kertas yang menempel di bawah gambar.
- **Objek:** sketsa arsiran di kertas, kaca pembesar, selotip, pin, cap "KASUS DITUTUP".
- **Gerak:** kertas dijatuhkan miring, kaca pembesar menyapu, lingkar merah tergambar, coretan teks, cap stempel di akhir.
- **Versi baru (wajib, ditulis ulang 26 Nov 2026 karena menyalin referensi):** satu dokumen, bukan dua versi: `denahKebun()` di buku tulis Kakek → kartu petunjuk "dari sumur tua, tiga langkah ke timur" (stabilo) → kaca pembesar menemukan inisial S+R & 1974 → papan gabus: denah + `potret()` Nenek muda berkebaya + kartu "S = Siti, R = Rahmat" + benang merah → kaleng biskuit berisi surat lamaran + cap DITEMUKAN → map "ARSIP KELUARGA" cap TERJAWAB. JANGAN satu kejadian digambar dua versi, kaca pembesar "PASRAH/TEGAS", kepala tokoh "dibuat kebesaran", pelukis ikut tergambar/jadi saksi, cap DISITA (referensi).
### 10 · Desktop Jadul — `10-desktop-jadul`
- **Medium:** HTML (jendela gaya Windows 98) dalam bingkai monitor CRT.
- **Palet:** desktop ungu `#3B2A45`, jendela `#C0C0C0` dengan bevel putih/abu, title bar biru tua, teks hijau terminal `#7CFC9A`, kuning catatan `#F2F0C8`, merah `#E2453C`.
- **Font:** VT323 (teks layar 40–48px), Silkscreen label, Space Mono.
- **Tata letak:** kotak catatan kuning bergaya pixel di atas (y 230), jendela di tengah, kursor panah putih bergerak, layar berlengkung + scanline + vinyet CRT.
- **Gerak:** kursor bergerak & klik, jendela pop dengan bevel, progress bar blok, teks mengetik, glitch kecil.
- **Versi baru (wajib, ditulis ulang 26 Nov 2026 karena menyalin referensi):** cerita sendiri: komputer lama Bapak di gudang → ikon Disket (A:) dibuka berisi `foto()` keluarga piksel (rumah, pantai, ultah, sepeda, mudik, motor) + berkas `UNTUK_NAK.TXT` → jendela Catatan mengetik surat → penampil gambar foto ultah bercap tanggal oranye. JANGAN CCTV bilik/warnet, chat "siapa itu di…", `cctv_03.jpg 48 KB`, jam 02:13 (referensi).

### 11 · Tutorial Layar — `11-tutorial-layar`
- **Medium:** HTML mockup aplikasi + kursor.
- **Palet:** latar `#0D1114`, kartu UI putih `#F9FCFC`, aksen oranye `#FF9F43`, tombol ungu `#6C4CF1`, merah REC `#FF4D4D`.
- **Font:** Inter 800 judul langkah 44px, Inter 500 UI, JetBrains Mono timer REC.
- **Tata letak:** bar atas (● REC 00:01:26 kiri, nama app kanan), stepper 4 langkah, judul langkah bernomor di y 300, layar aplikasi besar y 440–1320, chip tombol keyboard + mini "Posisi layar" di bawah, toast sukses di akhir.
- **Gerak:** kursor meluncur ease-in-out lalu klik (cincin), zoom ke area yang diklik, teks diketik di input, dropdown muncul, centang stepper.
- **Versi baru (wajib, ditulis ulang 26 Nov 2026 karena menyalin referensi):** contoh sendiri = aplikasi kas arisan fiktif "Kumpulin": stepper Grup · Anggota · Iuran · Bagikan; daftar grup arisan + "Grup Baru", tambah anggota (ketik "sit" → Siti Aminah), iuran Rp100.000 × 12 anggota + "Bagikan link", toast "Link terbagi!". JANGAN tutorial invoice (Rp129.500, "Ketik 3 huruf, klik namanya", "PDF jadi, langsung terkirim") dari referensi.


### 12 · Peta Rute — `12-peta-rute`
- **Medium:** SVG peta kota isometrik-semu.
- **Palet:** dasar `#E7E8DC`, jalan putih, blok bangunan pastel (`#BAD7C5`, `#F2D3A9`, `#C9C3E6`, `#F4B6A6`), sungai `#9CCFE8`, hijau merek `#1F7A55`, merah rute `#E5484D`.
- **Font:** Rubik 800 judul kartu 52px, Inter label jalan.
- **Tata letak:** kartu judul putih berbingkai di y 250, peta penuh, pin bertanda, legenda di kiri bawah, kartu info + tombol merah di akhir.
- **Gerak:** kamera geser/zoom peta, rute tergambar dengan kurir bergerak, radius lingkaran membesar, pin jatuh.
- **Versi baru (wajib, ditulis ulang 27 Nov 2026 karena mirip referensi):** contoh sendiri = rute aman jalan kaki ke "SD Melati": pin sekolah + guru berjilbab, pin "Rumah Bima" + anak berseragam, notifikasi "Bima mulai jalan · 07.05", rute lewat gang & taman dengan `pejalan()` + label "900 m · ± 12 menit jalan kaki", penyeberangan berzebra + relawan rompi oranye + legenda (Sekolah/Rumah/Rute aman/Penyeberangan dijaga/Taman), kartu "Rute Aman RT 04" + "Daftarkan anakmu". JANGAN toko/cabang baru buka → pesanan → menit antar → radius gratis antar → kartu toko (referensi).
### 13 · Bikin dari Nol — `13-bikin-dari-nol` (format explainer rekayasa yang terbukti jutaan views)
- **Formula:** judul "<benda raksasa sehari-hari>, kok (nggak) <gagal>?"; seri "BIKIN <X> DARI NOL": versi kecil bikinan sendiri (bambu, lorong di bukit) → ● MASALAH gagal + kata komik → ● SOLUSI elemen teknik bernama → skala naik ke infrastruktur nyata (kota, sungai lebar) → ● MAKANYA KALAU… (pengamatan nyata) → ● SELESAI. Infrastruktur raksasa meledak; gadget kecil kurang menarik.
- **Medium:** Three.js "render halus": AO (`panggung({ao})`), bayangan lembut, tanah potongan berlapis bertekstur, bidang potong `POTONG` (z≤0) supaya isi tabung/bukit kelihatan, rumput & padi rapat, air beriak, boneka kotak "kamu" `bonekaKotak()`.
- **Set siap pakai (`a.versi`):** jembatan → `cover`, `patah`, `bambu`, `gelagar`, `pilar`, `selesai` (contoh `contohJembatan`); terowongan kota → `coverKota`, `runtuh`, `penyangga`, `kota` (gedung kaca + jalan + terowongan + kereta), `bor` (kepala bor berputar), `cincin` (cincin beton terpasang), `mrt` (interior bergaris) (contoh bawaan `contoh`). Topik lain = tambah set + versi.
- **Teks:** header kiri atas (label abu "● MASALAH: …" + judul dengan SATU kata kotak biru `#1f5eff`), caption tengah dengan kotak biru, kata komik biru miring bertepi putih, callout pil putih terproyeksi, `pakai:"cover"` = thumbnail frame 0.
- **Aturan kita:** buka di kegagalan pertama (Modern Story Arc), bukan pembuka tenang.
- **Versi baru (wajib):** set lorong bukit (`runtuh`/`penyangga`) memakai kamera dekat (jarak 2,3) supaya boneka "kamu" besar; gerak tokoh dibatasi ±0,8 unit agar tetap di frame; caption turun ke tanah (capY 1560).


## B. Cerita (14–31)

_komedi, dongeng, drama, kuis, kutipan_

### 14 · Kartun Sejarah Sederhana — `14-kartun-sejarah`
- **Medium:** SVG flat dengan outline tipis coklat tua.
- **Palet:** dinding `#DACDAA`, lantai kayu `#8B553C`/`#B38159`, outline `#3A2A22`, kartu teks `#FDFBF2`, merah sorot `#D63A2E`, kuning akhir `#F2C230`.
- **Font:** Rubik 700 dalam kartu putih miring sedikit (52px), kata sorot merah.
- **Tata letak:** kartu teks di y 250–330 (miring -2°, bayangan), tanda merek kecil pojok kiri atas, adegan ruangan di bawah.
- **Tokoh:** kepala bulat besar, mata titik, kumis/kacamata sebagai pembeda, peci, badan kotak sederhana; properti: kertas naskah, keranjang sampah, mesin tik, peta rute, kalender tahun.
- **Gerak:** properti jatuh/pop, kertas dilempar ke keranjang, kalender sobek, cap merah, tokoh bergoyang saat bicara.
- **Versi baru (wajib):** tokoh BADAN PENUH `orang()` (= `lib/insan.js`, mata titik, kepala kartun 1.32): peci/kacamata/kumis, jas + kemeja + dasi, celana, sepatu, tangan berjari; pose sendi (bawa, silang, lambai, tunjuk, kaget) + benda di tangan (biola di bahu, kertas); berdiri di depan meja papan nama, kaki terlihat. JANGAN tokoh setengah badan.

### 15 · Kartun Datar 2D — `15-kartun-datar`
- **Medium:** SVG flat dengan outline hitam tebal (gaya kartun Indonesia).
- **Palet:** langit `#9ED8E3`, rumah pastel, jalan `#69607D` dengan marka putih, tokoh: helm biru `#3E6FD8`, motor merah `#E5484D`, kulit `#F2B48C`.
- **Font:** Bangers/Titan One untuk teriakan, Rubik 700 balon kata.
- **Tata letak:** latar jalan horizontal di 40% bawah, tokoh tengah, balon kata putih ber-ekor di atas kepala, kartu notifikasi pojok kiri atas.
- **Gerak:** latar menggulir (parallax 2 lapis), tokoh mantul saat bicara, mulut buka-tutup, teks teriak besar dengan goyang.
- **Versi baru (wajib):** dua tokoh besar berdialog, badan rapi: `pelanggan()` (kacamata, jambul, tas selempang, HP, dua kaki celana terpisah ber-outline) dan `ojolMotor()` = skuter matik tampak samping yang jelas (roda + velg, spakbor, pelindung kaki, dek kaki, bodi belakang, jok, setang + lampu + spion, kotak antar di rak) dengan pengendara DUDUK benar: paha di jok, lutut menekuk, telapak di dek, lengan ke setang, kepala diperbesar 1,28×; anggota = garis tebal ber-outline (`anggota()`), bukan bentuk bebas.

### 16 · Kartun Retro 50an — `16-kartun-retro-50an`
- **Medium:** SVG gaya kartun modern pertengahan abad (proporsi kurus panjang, latar blok).
- **Palet:** langit `#4A7C9A`, tanah `#C7B88D`, dinding krem `#E7E0C3`, bata `#B4573A`, navy `#1D2431`, toska `#6F9393`.
- **Font:** Alfa Slab One / Titan One di kotak label hitam berbingkai krem.
- **Tata letak:** label kalimat kotak hitam di y 260, tokoh tinggi kurus di tengah, toko-toko di latar.
- **Gerak:** gerak "on twos" (12 fps, `snap`), pose ekstrem, kucing lewat, iris lingkaran (iris-out) di akhir.
- **Versi baru (wajib):** tokoh `orangRetro()` tampak samping gaya UPA (hidung lancip, badan jangkung, sendi on twos lewat `jalanRetro`/pose ekstrem); latar sapuan kuas kering, `warung` beratap belang, `jemuran` bambu, `tiang` listrik, `kelapa`, `becak`, kucing belang; label pil gelap berbingkai krem.

### 17 · Lukisan Bak Truk — `17-lukisan-bak-truk`
- **Medium:** SVG; bak belakang truk sayur sebagai bingkai lukisan cat (garis tinta 6px, warna jenuh).
- **Palet:** subuh `#1F4E79`→`#5FA8A0`→`#F4B183`, kayu bak hijau `#1F6B4A`, bingkai biru `#1D3F8C`, kuning `#F6C744`, merah `#C8322B`, krem `#FFF1D0`.
- **Font:** Titan One (papan kayu tergantung & judul cat di kayu bak), Caveat untuk slogan miring di bawah panel.
- **Tata letak:** papan kayu krem/merah tergantung tali y 100–200, panel lukisan y 270–1250 (judul cat di kayu, bingkai biru bersulur + titik putih), papan nama toko, plat, bemper belang hitam-kuning, karet lumpur bergambar cabai di bawah.
- **Gerak:** tokoh lukisan "hidup" (kokok mendongak, kepak panik, tidur + Z melayang), papan berayun, truk bergetar/miring di tanjakan, benda lukisan jatuh keluar panel (salinan di luar panel), kios pasar di sisi.
- **Versi baru (wajib, ditulis ulang 26 Nov 2026 karena terlalu mirip referensi):** `jago()` ayam jago berekor pelangi, jengger + pial, paruh buka/tutup (eks kokok|senyum|kaget|tidur) di atas `sayur()` (kol, wortel, tomat, terong, cabai); lukisan subuh bersinar + sawah terasering + pohon pisang (siang di adegan pulang); `bakBawah()` truk sayur fiktif "SAYUR SEGAR · BU DARMI"; cerita sendiri: berangkat subuh → nanjak, cabai jatuh → berkokok di pasar subuh → pulang bak kosong, jago tidur. JANGAN macan berkacamata/syal, senja gunung ungu, papan hitam-kuning, pemotor helm biru + skuter hijau + kotak "PERMISI BOS", "EH, EH, EH!", "MACEEET" (semua dari referensi).

### 18 · Kertas Potong Berlapis — `18-kertas-potong`
- **Medium:** SVG berlapis dengan drop shadow per lapis (diorama kertas).
- **Palet:** laut `#1C3942`→`#ABC9C6`, krem `#F4EBDC`, hijau-abu `#4B6B72`, aksen jingga ubur-ubur `#E88A5A`.
- **Font:** Caveat 700 / Patrick Hand italic dalam kartu kertas sobek.
- **Tata letak:** kartu teks tempel di y 230, lapisan ombak bertingkat, tokoh kecil.
- **Gerak:** lapisan bergerak parallax berbeda kecepatan, ombak naik-turun, cahaya senter, transisi kertas tersibak.
- **Ciri wajib:** setiap lapis punya bayangan lembut ke bawah (`filter=url(#bayang)`), tepi sedikit tak rata.
- **Versi baru (wajib):** subjek BESAR (≥40% frame) dan selalu dibungkus `<g transform>` luar sebelum dianimasikan; primitif `penyu()` (tempurung bersisik, sirip .sd/.sb mengayuh), `kepiting()` (capit menjepit), bulan berkawah + bintang, bukit pasir berlapis + rumput pantai, laut berlapis, karang bercabang / otak / kipas laut, kawanan ikan, ubur-ubur; contoh sendiri: tukik menetas di pantai malam → kepiting → ombak → terumbu karang → pulang dewasa (bukan nelayan & paus).

### 19 · Cat Air Dongeng — `19-cat-air-dongeng`
- **Medium:** SVG + filter `catair` + kertas bertekstur, bingkai tepi sobek.
- **Palet:** kertas `#F7F5E4`, abu hujan `#8C8C97`, merah seragam `#C8453B`, kuning payung `#F2C230`, rumah pastel.
- **Font:** EB Garamond italic 48px dalam kotak kertas putih.
- **Tata letak:** panel ilustrasi bertepi sobek memenuhi frame dengan margin krem, kotak teks y 230.
- **Gerak:** hujan garis diagonal, genangan memantulkan (flip + opacity), kamera dorong pelan, tokoh berjalan; transisi luntur warna.
- **Versi baru (wajib):** `anakSD()` (kemeja, dasi, rok merah, kuncir, kaus kaki, sepatu) + `nenek()` berkerudung & kain batik; gedung sekolah bernama, banyak murid, tas di atas kepala, genangan berpantulan, daun pisang sebagai payung. Kartu teks: tepi sobek (`robek`) HANYA di kertas latar (`kartuKertas()`), teks EB Garamond 600 54px tetap tajam; lengan nenek terbuka lebar memegang daun (tidak menyatu dengan kerudung); murid kecil tambahan di gerbang.

### 20 · Komik Halftone — `20-komik-halftone`
- **Medium:** SVG panel komik + pola `titik`.
- **Palet:** kuning `#F2C230`, merah `#D63A2E`, biru `#2B5BA8`, krem kertas `#FBFAED`, tinta `#111`.
- **Font:** Bangers untuk SFX (BRAK! GLEK!), Comic Neue Bold kapital dalam balon.
- **Tata letak:** 2–3 panel per layar dengan gutter putih tebal; balon kata bulat; kamera berpindah antar panel.
- **Gerak:** panel muncul bergantian, kamera pan/zoom ke panel aktif, SFX cap dengan goyang, garis kecepatan radial, latar sinar merah-kuning untuk momen besar.
- **Versi baru (wajib):** tokoh BADAN PENUH (`lib/insan.js` bergaya komik: garis 7px, kulit halftone, mata bulat, hidung besar): contoh Bu RT (jilbab halftone, kacamata, kebaya, kain batik) vs Bang Udin penjual martabak (topi, kumis, kaos bergaris, celemek); gerobak `warung()`, lantai berperspektif, `mejaKecil()` di belakang tokoh, `piringMartabak()`, loyang, piagam; SFX BRAK!/CESSS!/NYAM.../LANGGANAN!. Cerita sendiri (bukan juri lomba).

### 21 · Sketsa Pensil — `21-sketsa-pensil`
- **Medium:** SVG + pola `arsir`/`arsir-silang` + filter `pensil`, grayscale.
- **Palet:** kertas `#E5E2D9`, grafit `#3A3A38`→`#9F9D97`.
- **Font:** Patrick Hand 44px dalam balon awan putih.
- **Tata letak:** gambar penuh, balon awan atas, teks bunyi (TOK) tulisan tangan di dalam gambar.
- **Gerak:** line boil (`boil()` 8 fps), kamera dorong lambat, mata tokoh bergerak, pintu terbuka sedikit-sedikit; cocok horor.
- **Versi baru (wajib, ditulis ulang 26 Nov 2026 karena menyalin referensi):** latar sendiri `stasiun()` "KEDUNG RINGIN" (kanopi, jam gantung, papan nama, bangku, rel ke cakrawala) + `kakek()` BADAN PENUH berpeci membawa rantang; bidikan: peron → jam (jarum berputar, "tik… tik…") → ujung rel (lampu kereta membesar, "teeet…"); cerita hangat: Kakek menunggu kereta tiap Kamis sore. JANGAN kamar gadis jam 03:00, ketukan/telapak di jendela, pintu lemari terbuka sendiri (referensi).

### 22 · Cukil Kayu — `22-cukil-kayu`
- **Medium:** SVG blok warna + filter `cukil` + garis cukilan.
- **Palet:** krem `#ECE5CD`, biru tinta `#343D62`, hitam `#1A1A1A`, merah `#A7403A`.
- **Font:** Alfa Slab One 56px di kotak hitam (teks putih) atau merah.
- **Tata letak:** gambar seperti cetakan dengan margin krem dan tanda tangan pensil kecil di bawah, kotak judul kiri atas.
- **Gerak:** gerak terbatas & bertahap (on twos), sinar matahari berupa garis radial, tetes/api/langkah berganti frame.
- **Versi baru (wajib, ditulis ulang 26 Nov 2026 karena menyalin referensi):** cerita sendiri "Manis dari Lereng": Kakek memanjat `aren()` dengan sigai bambu sebelum subuh → close-up bumbung bambu meneteskan nira → Nenek (`nenek()`, kebaya bertitik + jarik) mengaduk wajan di tungku menyala → `penderes("pikul")` memikul gula aren ke pasar saat matahari terbit di balik gunung. Tokoh berikat kepala merah, bukan caping. JANGAN nelayan + perahu + jala + close-up wajah bercaping & lentera + ibu-anak di pantai (referensi).

### 23 · Neon Retro — `23-neon-retro`
- **Medium:** SVG garis + filter `nyala`, grid sintwave.
- **Palet:** `#090318`→`#2A0C35`, cyan `#3DF5FF`, magenta `#FF3DCB`, kuning `#FFE45E`, jingga `#FF8A3D`.
- **Font:** JetBrains Mono di kotak terminal (header kecil + teks mengetik + kursor), League Gothic untuk judul penutup ("SELESAI SHIFT").
- **Tata letak:** kotak terminal atas y 240, tokoh garis neon tengah, kota & grid bawah.
- **Gerak:** teks diketik, neon berkedip, bokeh lingkaran, hujan; tokoh outline isi gelap.
- **Versi baru (wajib, ditulis ulang 26 Nov 2026 karena menyalin referensi):** cerita sendiri: `gerobak()` nasi goreng neon "NASGOR JUNA" + `penjual()` (bandana, celemek, sutil) di gang basah 23.40 → close-up wajan, nasi melompat & api → `perawat()` berjilbab berseragam "JAGA MALAM" menerima bungkusan → penutup dua tokoh di bawah lampu jalan + "SELESAI SHIFT". Papan: WARKOP, 24 JAM, PANGKAS, LAUNDRY. JANGAN kurir paket tanpa nama, paket bernapas/berdetak, nama RAKA, sosok berpayung mengawasi, "BERSAMBUNG", papan MIE/HOTEL/APOTEK/MELATI (referensi).

### 24 · Piksel 16-bit — `24-piksel-16bit`
- **Medium:** Canvas resolusi 270×480 diperbesar 4× `image-rendering: pixelated`.
- **Palet:** maks 24 warna; gua `#120C1B`/`#42434A`, kristal toska `#3FD1C6`, ungu `#9B7BFF`, api `#FF8A3D`, kulit `#F2B48C`.
- **Font:** Press Start 2P / Silkscreen di kotak dialog RPG berbingkai (bawah y 1240).
- **Tata letak:** dialog box bawah, adegan atas, pilihan A/B kartu di akhir (ajakan komen).
- **Gerak:** sprite 2–4 frame, guncangan, teks per huruf dengan segitiga ▼, potret close-up, efek "?!" di atas kepala.
- **Versi baru (wajib, ditulis ulang 27 Nov 2026 karena mirip referensi):** akhir = layar "ISI TAS (3/3)" tiga slot barang piksel bernomor (tali, papan, toples kunang-kunang), kursor tangan melompat, "Cuma satu yang muat…"; kalimat sendiri ("Jembatan talinya putus di tengah", "Minyak lenteranya tinggal sedikit", "Bawa barang nomor berapa?"). JANGAN kartu A/B "Pilih mana?", "… ragu. Dia butuh bantuan", "Tulis A atau B di komentar!" (referensi).

### 25 · Wayang Kelir — `25-wayang-kelir`
- **Medium:** SVG siluet ukir (pola lubang) di kelir bercahaya.
- **Palet:** kelir `#D6B77E`→`#72532C` (cahaya blencong di tengah), siluet `#1B1B0F` dengan aksen emas `#BF9D66`, hijau sungai `#303C1F`, bingkai merah tua `#311008`.
- **Font:** EB Garamond italic 34px di pita subtitle bawah, emas.
- **Tata letak:** bingkai panggung (atas: pelita, bawah: gamelan), kelir di tengah, subtitle di bawah.
- **Gerak:** wayang bergerak pada tongkat (rotasi kecil sendi lengan), bayangan blur sesuai jarak ke kelir, lompat busur.

- **Versi wayang kulit (wajib):** tokoh = `wayangKulit(bentuk)` (KANCIL, BUAYA, PETANI, GUNUNGAN): siluet profil khas wayang, sunggingan emas/merah/hitam, tatahan = baris lubang kecil mengikuti kontur (bukan pola titik seragam), gapit berlilit emas + tuding ke tangan, bayangan kabur di kelir, tongkat menancap di gedebog. Pembuka = gunungan bergoyang lalu disapu.
- **Versi baru (wajib):** latar kelir kaya: pohon wayang bertatah kiri-kanan, awan wayang berceplok yang melayang, tepian tanah berumput; tokoh fabel baru `MONYET` (ekor melingkar, lengan bersendi), `KURA` (tempurung segi enam), `pisang(buah)` yang tumbuh & berbuah; contoh cerita Monyet dan Kura-kura (bukan kancil-buaya referensi).
### 26 · Kolase Zine — `26-kolase-zine`
- **Medium:** HTML/SVG potongan kertas + selotip.
- **Palet:** karton kraft `#8A6A48`, kertas `#E9E6DA`, pink `#E9468B`, kuning `#F7D23E`, biru `#3E6FD8`, hijau `#3DBE7A`.
- **Font:** huruf tebusan acak per huruf (campur Alfa Slab, Bangers, Cinzel, Special Elite; kotak latar warna acak, rotasi acak), Permanent Marker coretan.
- **Tata letak:** halaman kertas di atas papan hijau, judul kolase atas, tokoh potongan kertas tengah, angka besar biru.
- **Gerak:** potongan ditempel (scale 1.1→1 + rotasi), halaman sobek ke samping sebagai transisi, centang ditulis.
- **Versi baru (wajib, ditulis ulang 26 Nov 2026 karena menyalin referensi):** zine kebun: tokoh kertas BADAN PENUH berjilbab kuning, kemeja hijau + celemek denim, bot merah, memegang kaleng/sekop; `jendela()` kosong → "1 KALENG BEKAS JADI POT" → "2 TANAM BIJI CABAI" (`pot(t)`) → strip polaroid "minggu 1–3" tunas tumbuh sampai berbuah + kartu ajakan + stiker "panen sendiri!"; latar `sobek()` kertas berwarna. JANGAN anak berpiyama garis biru + jepit pink, jam weker, blob warna, format "3 kebiasaan" + daftar centang (referensi).

### 27 · Drama Chat — `27-drama-chat`
- **Medium:** HTML mockup aplikasi pesan.
- **Palet:** latar ungu gelap `#18101F`, header oranye `#E9572B`, gelembung putih, bubble kirim navy `#2C2140`, keyboard `#EDE9E4`.
- **Font:** Inter/Rubik 600.
- **Tata letak:** avatar emoji "KAMU" + teks narasi atas (y 60–200), ponsel penuh di bawah, keyboard nyata.
- **Gerak:** pesan masuk naik, mengetik, menu tarik pesan, pesan suara dengan gelombang, stiker, nama grup berubah.
- **Versi baru (wajib):** teks chat BESAR (Inter 600 48px, nama 28px) + avatar wajah SVG `muka()` di tiap pesan (bukan emoji), ponsel 1010px penuh riwayat; narasi Rubik 58px + avatar KAMU 150px; status header "sedang mengetik/merekam", pesan suara bergelombang yang terisi, reaksi, pil sistem, pita "pesan disematkan" (`sematkan`); contoh cerita sendiri: Mama gabung grup kelas 8B lalu kirim pesan suara soal bekal & sendok bebek, Bu Guru menyematkannya (bukan salah kirim curhat/ganti nama grup).

### 28 · Kuis Interaktif — `28-kuis-interaktif`
- **Medium:** HTML/SVG panggung kuis.
- **Palet:** panggung toska `#06292C`→`#0F5257`, papan judul koral `#FF6B4A`, kuning jawaban `#FFD23F`, hijau benar `#3CCB8F`, kartu soal krem `#F6F0DC`.
- **Font:** Titan One judul, Rubik 800 soal.
- **Tata letak:** judul kuis atas, nomor soal + bintang, kartu soal, maskot + timer lingkaran, grid 2×2 opsi A–D.
- **Gerak:** timer berkurang, opsi menyala, sinar kemenangan, maskot berekspresi, skor akhir mengajak komen.
- **Versi baru (wajib, ditulis ulang 26 Nov 2026 karena menyalin referensi):** maskot sendiri "Pak Nyala" = bohlam kaca berpendar, badan fitting sekrup bergaris, headset mikrofon, lengan + sepatu, di podium bundar; judul "TEBAK NALAR"; lencana "YANG BENAR"; layar akhir "Kamu benar berapa?" (0 · 1 · 2) + "Adu sama temanmu!". JANGAN maskot jeruk bermikrofon & dasi kupu-kupu, "KUIS KILAT", "Berapa skor kamu? 0/3–3/3" (referensi).

### 29 · Survival Kotak — `29-survival-kotak`
- **Medium:** Three.js kubus bersudut tajam 1 m bertekstur piksel 16×16 yang digambar kode (NearestFilter, tanpa aset luar); InstancedMesh per jenis blok (rumput, tanah, pasir, air beriak, bambu, kayu, daun, papan, atap sirap). Langit = bola gradien mengikuti kamera; senja memudar di atasnya.
- **Palet:** rumput `#5FAE3E`, tanah `#8A5A34`, pasir `#E6D28C`, air `#3C8FD8`, bambu `#7DBA45`, papan `#B98A52`, atap `#8E3B2A`, kaos `#E2722E`, sorot kuning `#FFD84A`, bayang HUD `#1B1F26`.
- **Teks:** Silkscreen 62px putih berbayang piksel keras, kata sorot kuning; HUD hotbar 6 slot (bingkai gelap, slot terpilih kuning, ikon piksel + angka).
- **Tokoh:** `tokohKotak()` kepala kubus berwajah piksel, caping anyaman berundak, kaos oranye bergaris kuning, celana biru; lengan & kaki berengsel (kaki tidak menyilang).
- **Gerak:** orang pertama: lengan kotak memukul berulang, blok retak 5 tahap → pecah jadi 4 item kecil berputar yang terbang ke hotbar (angka naik); item terbang melengkung menyusun rakit; tokoh melompat ke rakit, rakit menyeberang dengan kamera ikut menggeser, langit memudar ke senja, lampu jendela menyala.
- **Adegan (`a.stasiun`):** `luas` (dari belakang tokoh ke seberang sungai) · `tambang` · `rakit` · `seberang` · `tiba`; `cta` = pil kuning bergaris gelap.
- **Versi baru (wajib, dibuat 27 Nov 2026 menggantikan Teks Kinetik):** gaya game sandbox blok dengan desain sendiri: alam sungai Indonesia, rumpun bambu, rumah panggung, tokoh bercaping. JANGAN nama/logo game mana pun, tokoh/makhluk khas game lain, tekstur blok yang ditiru, hati/bar lapar, kisi kerajinan 3×3.

### 30 · Poster Sinematik — `30-poster-sinematik`
- **Medium:** SVG lapisan siluet kota + bulan besar, berkas cahaya.
- **Palet:** ungu senja `#11041D`→`#784168`, bulan `#E0C7C0`, emas `#F2C879`, lampu jendela kuning.
- **Teks:** Cinzel 700 kapital 90px emas berlapis (gradien emas, bayangan), label kecil spasi lebar.
- **Gerak:** cincin raksasa muncul melebar di langit, kamera dorong, malam terang berbayang, angka besar, mistar ukur.
- **Versi baru (wajib):** poster sinematik berlapis (sinar, kota dua lapis berjendela, taman, tugu) dengan contoh topik sendiri "Bumi punya cincin?": `cincin()` pita elips raksasa melintang di langit, malam terang dengan bayangan memanjang, fakta `saturnus()` + penggaris + angka emas bergulir (bukan jarak bulan).

### 31 · Batik Gerak — `31-batik-gerak`
- **Medium:** SVG; kain dengan motif + border motif coklat.
- **Palet:** coklat sogan `#553018`/`#7B5A42`, krem `#DAD0B8`, indigo `#1F2E6B`, emas `#D9A441`.
- **Font:** Cinzel/IM Fell kapital untuk judul langkah bernomor, EB Garamond kalimat.
- **Tata letak:** border motif di atas, judul langkah kiri y 300, kain di tengah, tangan memegang canting/kain.
- **Gerak:** canting menggambar garis lilin, kain dicelup (air naik), motif muncul putih setelah dilorod.
- **Versi baru (wajib):** motif = `motif()` parang-kawung diagonal (bukan oval acak); nyanting = pola pensil lalu torehan lilin mengikuti `tanganCanting()` (tangan + canting tembaga + lengan indigo bertitik); celup = kain turun ke bak kayu indigo lalu naik meneteskan air; lorod = dandang beruap, serpih lilin rontok, motif putih muncul per baris.


## C. Jualan (32–40)

_promo, produk, undangan, brand_

### 32 · Demo Aplikasi — `32-demo-aplikasi`
- **Medium:** HTML ponsel (bingkai, notch) dengan sedikit rotasi 3D CSS.
- **Palet:** latar ungu `#27102F`, garis gelombang halus, tombol kuning `#F2C230`, UI putih.
- **Teks:** judul langkah bernomor bulat kuning (EB Garamond/Inter 700 48px).
- **Gerak:** layar berganti (geser), jari/kursor mengetuk, popup varian warna, centang sukses dengan konfeti.
- **Versi baru (wajib, ditulis ulang 26 Nov 2026 karena menyalin referensi):** aplikasi fiktif "Kebun Kecil" sebagai pengingat rawat tanaman (bukan toko): notif "Monstera Mini haus 💧" → beranda "Kebunku · 4 tanaman" dengan status siram → detail tanaman + pemilih "Siram setiap 3/5/7 hari" + "Simpan jadwal" → "Catatan rawat" (siram/pupuk, kelembaban 38% → 71%, rajin 12 hari) → capaian "Daun baru muncul!" + konfeti + tombol "Coba gratis 14 hari →". JANGAN "Ting! Pesanan baru masuk", pilih → pilih → "Bayar, beres" → "langsung dikirim!", "Belanja di … →" (referensi).
### 33 · Testimoni Chat — `33-testimoni-chat`
- **Medium:** HTML kartu ulasan.
- **Palet:** krem-pink `#F6EDE2`, ungu merek `#4B2C8C`, bintang kuning, coret merah.
- **Teks:** judul serif ungu dengan coretan sorot, kartu ulasan (nama, bintang, teks), angka rating besar.
- **Gerak:** avatar mengetik (titik tiga), kartu naik, kata sorot digaris bawahi tangan, rating bergulir 2,9→4,9.
- **Versi baru (wajib, ditulis ulang 26 Nov 2026 karena menyalin referensi):** katering fiktif "Dapur Bu Sri" (hijau-krem); pembuka "Bukan kata kami, kata piring kosong" + avatar + chip grup WA pelanggan (bukan "4 pelanggan lagi ngetik"); penanda "cerita n/4"; ulasan berilustrasi: nasi kotak rapat guru, `ILUS.rantang` menu harian, rendang, sambal + balasan admin "dibalas 5 menit kemudian"; angka "9/10 pesan lagi"; penutup "Langganan mingguan, hemat 15%" + "Coba seminggu →". JANGAN kartu rumah malam berjam, "kritik pun dibalas", rating 4,9/5 "dari … ulasan" (referensi).

### 34 · Promo Kilat — `34-promo-kilat`
- **Medium:** HTML/SVG.
- **Palet:** oranye bata `#E2561F`/`#F07A3A` sinar radial, kuning `#FFD23F`, biru tua `#1E2240`, krem `#FBF4E5`.
- **Teks:** marquee pita miring atas & bawah, judul raksasa Titan One stroke gelap, label harga coret.
- **Gerak:** marquee bergulir terus, produk masuk polaroid, cap promo berputar, hitung mundur flip, voucher, tombol checkout diklik.
- **Versi baru (wajib, ditulis ulang 26 Nov 2026 karena menyalin referensi):** contoh sendiri = lapak buku bekas "Lapak Halaman": "BELI 3, BAYAR 2!", produk `bukuTumpuk()` (SVG, bukan emoji) Rp135.000 → Rp90.000, cap "3=2", hitung mundur "CUMA SAMPAI MINGGU SORE" 47:59:59, voucher "ONGKIR NOL" kode BACA3, tombol "Borong sekarang →". JANGAN magenta-lemon, Maxi Dress Rp139.500, "JAM 12 MALAM", voucher KILAT12 Rp20rb, "Checkout sekarang" (referensi).


### 35 · Profil Perusahaan — `35-profil-perusahaan`
- **Medium:** HTML kartu bersih.
- **Palet:** krem `#F6F1EA`, oranye karat `#C4572A`, oranye muda `#F7E3D6`, teks `#1B1F1D`.
- **Teks:** Inter 800 judul + EB Garamond italic hijau untuk kata kedua ("Kami studio *desain*"), label mono bernomor (00 · SIAPA KAMI).
- **Gerak:** ilustrasi orang flat, kartu angka bergulir, linimasa tergambar, grid ikon orang bertambah, form email diketik.
- **Versi baru (wajib, ditulis ulang 26 Nov 2026 karena menyalin referensi):** contoh sendiri = bengkel sepeda fiktif "Roda Kayu" (label pojok "PROFIL USAHA"): 4 kru BADAN PENUH (Pak Darto, Ujang, Laras, Mei) tanpa kotak "?"; statistik 2011 · 12.400 sepeda diservis · 3 cabang, linimasa 2011–2025, kisi ikon roda; "Foto kerusakan → Kirim lewat WA → Sepeda dijemput", nomor booking diketik + jam buka. JANGAN lowongan kerja, nama Rani/Bima/Sekar + kotak "?", "Batas akhir 15 Desember 2026", hijau-putih (referensi).
### 36 · Undangan Elegan — `36-undangan-elegan`
- **Medium:** HTML/SVG.
- **Palet:** biru malam `#161E31`→`#34425F`, kertas krem `#F3EEE4`, emas `#C9A24B`/`#E8CF8A`, melati putih `#FBF8EE`, daun `#7E9A82`.
- **Teks:** Great Vibes nama, Cinzel kapital spasi lebar untuk label, EB Garamond italic isi.
- **Gerak:** amplop dengan segel lilin terbuka, kartu keluar, daun bunga tumbuh di sudut, tanggal emas, peta lokasi, kelopak jatuh.
- **Versi baru (wajib, ditulis ulang 27 Nov 2026 karena mirip referensi):** pembuka "KABAR BAHAGIA / dari kami berdua", amplop biru keabuan bersegel emas, kartu nama dengan kalimat sendiri ("Dua keluarga akan duduk di satu meja makan…"), kalender bulan "MARET 2027" dengan tanggal dilingkari emas + jam, tempat = gambar garis pendopo (atap bertingkat, tiang, lampion) + tombol "BUKA PETA"; bunga melati putih. JANGAN "Sebuah undangan untuk kamu", amplop sage + segel lilin merah, susunan HARI | tanggal | TAHUN, peta berute (referensi).

### 37 · Logo Reveal — `37-logo-reveal`
- **Medium:** SVG (garis bercahaya, kepingan menyatu) + filter `emboss` untuk versi timbul.
- **Palet:** mengikuti merek; contoh kopi: coklat `#5A3A26`, hijau daun `#3F8F4A`, krem `#F4EDDA`, gelap `#15191B`.
- **Teks:** nama merek serif (EB Garamond 700), tagline kecil dengan garis kiri-kanan.
- **Gerak:** 3 varian: garis tergambar bercahaya, kepingan berserakan menyatu, timbul 3D dengan pantulan; diakhiri kartu kontak.
- **Versi baru (wajib, ditulis ulang 27 Nov 2026 karena mirip referensi):** tiga varian sendiri + penutup: A `cap` Cap Stempel (kraft, logo satu warna menghentak, cipratan tinta), B `neon` Neon Berkedip (dinding bata, garis neon kuning tua kedip lalu menyala), C `madu` Madu Mengisi (cairan naik di dalam garis logo, tetes), penutup `toples` (label stiker bundar di toples bertutup kain, kontak teks biasa); penanda kecil "Varian A — nama" di pojok bawah. JANGAN pil "GAYA 1/3", Garis Bercahaya / Kepingan Menyatu / Timbul 3D, kartu penutup berpil handle (referensi).


### 38 · Sebelum–Sesudah — `38-sebelum-sesudah`
- **Medium:** SVG/HTML kartu foto ilustrasi dengan penggeser.
- **Palet:** biru muda `#F1F5FA`, biru `#3B7FC4`, aksen oranye sol, abu.
- **Teks:** judul Rubik 700 + kata sorot bergaris; chip SEBELUM/SESUDAH.
- **Gerak:** tangan menggeser garis pembagi (clip-path), busa/kilap, tab kategori bawah, harga + tombol pesan.
- **Versi baru (wajib, ditulis ulang 26 Nov 2026 karena menyalin referensi):** contoh sendiri = laundry sepatu "Kilap Sepatu": tab Sneaker · Kanvas · Kulit · Jemput, lengan biru menggeser pembagi, "Habis hujan-hujanan?" → "Dicuci, dijemur, wangi lagi." → harga "Rp35.000 per pasang" + ikon tiga jenis sepatu + tombol "Jadwalkan jemput". JANGAN tab Kamar/Sepatu/Sofa/Pesan, lengan mint, "mulai Rp75.000 jasa bersih-bersih rumah", "Pesan jadwal" (referensi).

### 39 · Showreel "Claude made this" — `39-showreel-claude` (format showreel)
- **Medium:** HTML stiker (garis 5 px + bayangan keras 9px), kertas krem + titik + grain, whip-pan expo 0,4 dtk + blur antar adegan, maskot Clawd piksel asli (`kita/clawd.js`) dengan mata N|H|W|C|X|S|L + gelembung bicara.
- **Teks:** judul kinetik Inter 800, kata kunci Fraunces italic oranye `#ff5a1f`; chip hitam pojok.
- **Adegan:** `judul`, `angka`, `fitur`, `hp`, `banding`, `cta`. Kejadian visual tiap 0,3–0,8 dtk.
- **Versi baru (wajib):** angka katalog = **63** gaya ("enam puluh tiga"); perbarui setiap kali jumlah gaya berubah.

### 40 · Bold Pop Kuning — `40-bold-pop` (explainer fakta cepat)
- **Medium:** HTML di atas foto/stok opsional (`a.foto`, Pixabay) dengan gradasi gelap; tanpa foto = latar garis grafis + subjek kode.
- **Palet:** kuning `#FFD60A`, tinta `#0D0B06`, kertas `#FFF7E0`. Font Archivo Black + JetBrains Mono.
- **Gerak:** kata display slam, stempel kuning pop miring, tag mono slide, coret kuning di mitos, angka slam + hitung, guncang mikro, kilat tiap potongan + rel progres, kartu poll akhir.
- **Adegan:** `hook`, `label`, `mitos`, `angka`, `banding`, `poll`. Catatan: varian "stiker foto + angka kuning" terasa murahan untuk explainer harga; pakai foto penuh atau gaya lain.
- **Versi baru (wajib):** subjek besar: `bendera()` = kain SVG bergelombang + lipatan cahaya bergeser (`kibar()`), rasio asli (Monaco 4:5, Indonesia 2:3); hook 510px, label 780px; mitos = dua bendera bertumpuk di balik stempel SALAH!; poll = dua bendera bertiang (`tiang()`) mengisi separuh bawah. Tanpa foto pun frame tidak boleh kosong. Adegan `angka`: bendera 450/420px berkibar dengan rasio asli.


## D. 3D (Three.js) (41–51)

_diorama, mainan, karakter 3D_

### 41 · Diorama Low-Poly — `41-diorama-lowpoly`
- **Medium:** Three.js `flatShading`, pulau melayang, kamera orbit lambat, DOF lembut.
- **Palet:** langit pastel `#D5E3D9`→`#86A9AC`, rumput `#9CC5AE`, tanah `#A96452`, buah merah `#C8322B`, kulit `#CF8C72`.
- **Teks:** pill putih di y 150 dengan nomor langkah bulat warna (1..5) + subjudul abu kecil (Rubik 700 36px).
- **Gerak:** tokoh blok kepala bulat beraktivitas (petik, jemur, sangrai), asap partikel, kamera berpindah antar pulau.
- **Versi baru (wajib):** langit gradasi pastel (biru → krem merah muda) + kabut hangat, kamera cukup jauh sehingga pulau melayang terlihat; tokoh `insan()` kepala besar (×1,22) bermata titik berkilau + alis + pipi merona + senyum (bukan mata kotak), caping tanpa rambut di bawahnya; set rinci: rumpun padi berhelai + bulir + pematang, terpal gabah, gubuk terbuka + mesin selep (corong, badan, cerobong beras jatuh, karung, roda gila), tungku + dandang kukus + meja nasi; kalimat pembuka sendiri.

### 42 · Dunia Kotak 3D — `42-dunia-kotak`
- **Medium:** Three.js voxel (kotak membulat), DOF, malam biru.
- **Palet:** rumput `#60B56F`/`#398647`, langit `#202E53`, kayu `#7A4A2C`, atap `#572129`, lampu `#FFD27A`.
- **Teks:** Fredoka 700 putih bayangan, kata sorot kuning; ajakan pill kuning di akhir.
- **Gerak:** kotak jatuh menyusun (stagger), kunang-kunang berkumpul, pohon voxel tumbuh dari benih, lampu rumah menyala.
- **Versi baru (wajib):** dunia voxel 3D bertekstur (teras berundak, bunga, pohon voxel, rumah bata berjendela menyala, bulan kubus, kunang-kunang); contoh cerita sendiri: anak menanam benih di bukit, kunang-kunang berkumpul, pohon ajaib berbuah menyala tumbuh semalam (bukan makhluk bukit).

### 43 · Potongan Tanah 3D — `43-potongan-tanah`
- **Medium:** Three.js diorama potongan tanah (lapisan tanah di sisi).
- **Palet:** tanah merah `#A8563A`, kerikil `#B8AE96`, batuan `#5E6066`, rumput `#6E8F4E` (kemarau `#B9A05E`), beton `#A9A9A2`, air tanah `#3FA2D6`.
- **Teks:** kata besar huruf kecil Fredoka 800 120px bawah y 1600 + label pita kecil kapital "LANGKAH 1/5" dengan titik progres.
- **Gerak:** pekerjaan bertahap per adegan (`a.tahap`), bagian baru tumbuh dari bawah, pekerja mengayun alat, blok berayun pelan.
- **Versi baru (wajib):** `pekerja()` berhelm proyek/caping dengan cangkul/palu/ember; lapisan tanah bertekstur (tanah merah, kerikil, batuan) + akar; contoh sendiri = sumur di musim kemarau: lubang di tepi depan terlihat terpotong di sisi blok, makin dalam per tahap (gali → buis beton bersambung → air tanah naik + pita biru berdenyut di lapisan kerikil → bibir bata + kerekan beratap seng → timba turun-naik berisi air); `a.kering` menguningkan rumput + retak tanah; rumah kampung genteng di latar (bukan rumah panggung/banjir).

### 44 · Mainan Kayu — `44-mainan-kayu`
- **Medium:** Three.js material kayu (canvas grain) + plastik mengkilap.
- **Palet:** kayu `#D6BD86`, cat merah/biru/hijau/ungu mainan, lantai `#E8E7D5`.
- **Teks:** papan kayu tanda dengan teks Fredoka 800 berwarna + angka bulat 1–5 di atas.
- **Gerak:** kereta mainan berjalan, buah kayu berwajah meloncat masuk gerbong, angka menyala satu per satu.
- **Versi baru (wajib):** roda kayu berkancing warna, `buahKayu()` (apel/jeruk/pir berwajah bertangkai daun) sebagai muatan gerbong berangka berserat kayu, `masinis()` boneka pasak bertopi di kereta tarik, gambang kayu warna-warni + pemukul, rumah mainan, balok & bola, karpet mint, dinding kayu; kamera cukup jauh (bukan bebek & menara cincin).

### 45 · Flanel Jahit — `45-flanel-jahit`
- **Medium:** SVG + filter `flanel` (atau Three.js dengan tekstur bulu) + jahitan putus-putus.
- **Palet:** taplak kotak hijau `#BFE0CC`, flanel krem `#E0DCC9`, coklat `#97674B`, pisang `#F2D35E`, merah wajan.
- **Teks:** label kain berjahit (Fredoka 800 coklat) + nomor lingkaran merah.
- **Gerak:** tangan flanel mengaduk, makanan berwajah lucu, minyak mendidih (gelembung), stop-motion 12 fps.
- **Versi baru (wajib):** contoh resep sendiri = onde-onde isi kacang hijau: `onde()` bola keemasan bertabur wijen berwajah, `adonan()` ketan + bola kacang hijau di talenan, wajan berminyak bergelembung + uap flanel, tangan sarung jari; semua bertekstur flanel + jahitan putus-putus (bukan pisang goreng).

### 46 · Origami — `46-origami`
- **Medium:** Three.js geometri lipatan (flatShading, warna kertas), garis lipat.
- **Palet:** hijau pucat `#BAC9A4`, krem `#E1DBC9`, merah `#D84A3A`, biru `#6C8FBF`.
- **Teks:** label kecil putih berbingkai (Rubik 600 30px).
- **Gerak:** benda kertas (perahu/pesawat) bergerak melintasi desa lipat, kamera mengikuti, tokoh melambai.
- **Versi baru (wajib):** material `kertas()` berserat, latar gunung kertas berlapis bertepi putih, rumah atap pelana berjendela (`rumahLipat`), kios atap belang, cemara bertingkat & pohon kipas berlipat, sungai pita biru berkelok + riak + jembatan kayu; `orangKertas()` berlipat (kepala ikosahedron bersegi, rambut bob/sanggul, jas kerucut 8 sisi berkancing, lengan berpivot + tangan, kaki + sepatu, wajah) dan `perahu()` kertas; contoh sendiri: anak menghanyutkan perahu, kamera mengikuti perahu (cincin riak) sampai Nenek melambai (bukan pesawat kertas).

### 47 · Denah ke Ruang 3D — `47-denah-3d`
- **Medium:** Three.js: denah 2D → dinding naik → kamera masuk ruangan.
- **Palet:** putih `#F1F3ED`, kayu muda `#D9C3A0`, hijau tanaman, aksen merah label `#C8322B`.
- **Teks:** label kecil merah kapital di atas kartu putih (Inter 600), kartu harga serif (EB Garamond).
- **Gerak:** dinding tumbuh (scaleY), label ruangan pop, kamera terbang masuk, kartu ruangan bernomor.
- **Versi baru (wajib, ditulis ulang 27 Nov 2026 karena mirip referensi):** contoh sendiri = rencana renovasi rumah Nenek ramah lansia: label "Rencana renovasi" → "Satu lantai saja / Tanpa satu anak tangga pun" → kartu centang ruangan ("Pintu dilebarkan jadi 90 cm", "Pegangan kayu di dinding") → kartu rencana "Ramah lansia, satu lantai · Selesai 6 minggu"; label ruangan 3D = pil hijau nama saja. JANGAN "Dari selembar denah…/dinding naik jadi rumah/masuk ke dalam", kartu "01 Ruang Tamu 3×3 m · 9 m²", kartu harga "Rumah Tipe … Rp… juta" (referensi).

### 48 · Studio Produk HP 3D — `48-studio-produk`
- **Medium:** Three.js HP titanium 3D (`gaya/kita/hp3d.js`, dari project preview-showreel-hp) + layar = UI app DOM asli yang dipin ke layar HP tiap frame (homografi); ikon app 3D di kanvas kedua.
- **Palet:** latar gelap hangat `#0b0604` + cincin halus, espresso `#1E120C`, krem `#F4E7D3`, aksen tunggal kuning `#FFC81F`, hijau sukses `#1f9d55`, merah cap `#e0452b`.
- **Font:** Bricolage Grotesque 800 (judul 118px, angka 460px), DM Sans (UI app), Mono 700 (label kartu) — file `bric.woff2`, `dm.woff2`, `mono-normal-700.woff2`.
- **Gerak:** kamera spline Hermite dari titik kunci tiap adegan (masuk ke layar, orbit, mundur), whip putar HP 360° + flash, punch tiap ketukan, ikon 3D melompat keluar layar, jari mengetuk + kartu terbang ke keranjang, rute peta + cincin hitung mundur + notifikasi turun, 10 cap stempel + cap GRATIS dihentak, angka raksasa bergulir, penutup logo + tombol unduh + chip.
- **Teks:** judul kinetik bawah kata per kata (back.out), `*kata*` kuning, gradasi gelap di bawah; adegan pertama sudah tampil di frame 0.
- **Adegan:** `masalah`, `splash`, `menu`, `peta`, `stempel`, `angka`, `penutup` (urutan bebas, durasi menskalakan semua ketukan). Contoh sendiri: app laundry fiktif "Laundrin".

### 49 · Karakter 3D Game — `49-karakter-3d-game`
- **Medium:** Three.js tokoh game-avatar (kepala telur besar berwajah DILUKIS di tekstur), material matte + AO, warna sedikit pudar + butir + vinyet.
- **Palet:** beton kusam `#A9A6A0`, plester kuning `#D9CB8A`, kayu `#6E4A30`, singlet merah `#B8262E`, kulit `#A86E48`/`#C9906A`/`#7A4A30`.
- **Font:** Montserrat 800 kapital putih garis tipis 5px + bayang tebal (teks meme), Bangers merah muda miring kecil untuk bunyi.
- **Gerak:** kamera sangat dekat setinggi dada sedikit dari bawah + miring (`a.roll`), transisi sapuan blur tiap ganti adegan, guncang saat benturan, pose berlebihan, teman di bangku ngakak.
- **Versi baru (wajib):** `tokohGame()` = kepala telur besar + wajah lukis (`setWajah`: sombong merem / senyum / kaget / ngakak / pusing — kelopak, alis tebal, mulut kecil, garis rambut, cambang di depan telinga), hidung kecil runcing, rambut tebal; badan berotot (dada & bahu lebar) dengan singlet berlipat bertulisan + barbel, lubang lengan lebar; sendi siku & lutut bola kulit ala boneka kayu; tangan berjari (`setTangan`: buka/kepal/jempol); celana selutut bertali; teman berkemeja batik/kotak-kotak + jeans + peci. Set warung kusam: tembok beton retak bernoda, plafon kayu berbalok, papan nama, rak toples + kardus berlabel, etalase, bangku, unit AC, teralis, rumah plester di seberang; matahari samping berbayangan tegas. Contoh sendiri: jagoan sesumbar tendangan → bola memantul ke muka → telentang pusing (bukan takut kucing).
### 50 · 3D Low-Poly Senja — `50-lowpoly-senja` (what-if D)
- **Medium:** Three.js (`lib/tiga.js`), `insan()` tokoh kapsul, rumah/pohon low-poly, matahari sore rendah, DOF ringan, orbit pelan.
- **Teks:** subtitle Playfair italic 46px kecil di tengah; ANGKA besar melayang di atas kepala tokoh (`a.angka`, diproyeksi dari 3D).
- **Stasiun:** `jalan`, `teras`, `bangku`, `jauh` (+ `pakai:"cta"`).
- **Versi baru (wajib):** `insan()` bersegi: kaki + sepatu, badan meruncing berkerah, leher, lengan + tangan, kepala dengan hidung & telinga, rambut topi bersegi, kerudung terbuka di depan + menjuntai, opsi kumis & tongkat.

### 51 · Clay 3D — `51-clay-3d` (format clay 3D)
- **Medium:** Three.js clay bertekstur sidik jari, anak berkupluk mengetik (IK ke tombol), robot Claude oranye kubus (mata dot|happy|sad|wide|squint|line, lompat, keringat, uap), kamar malam, DOF + GTAO.
- **Teks:** subtitle pil krem Rubik 700, label penutur oranye; layar laptop menampilkan `a.layar`.
- **Kamera:** `anak`, `lebar`, `meja`, `robot`, `samping`.


## E. Sinematik (52–60)

_what-if, horor, survival, POV (rig tokoh & mesin 3D sendiri)_

Gaya dengan rig tokoh, set, dan mesin 3D sendiri. Aset bersama di `engine/gaya/kita/` (rig.js, hero.js, sets.js, pm.js, h.js, clawd.js, `pov/`, `toon/`, `clay/`). Aturan naskah tiap format ada di `naskah/series/`.

### 52 · Kartun Outline Bertekstur — `52-kartun-outline` (what-if A)
- **Medium:** SVG + rig tokoh full body `kita/rig.js` (`Rig.person`: face, armL/armR [atas,bawah], legL/legR, eyes normal|wide|tired|closed|glow, mouth flat|smile|o|scream|pressed, hijab, cap, phone, zombie).
- **Palet:** navy `#1d2438`/`#34405c`, tinta `#17131c`, merah HUD `#b8231f`, maroon `#7d3236`, lampu `#ffcf6b`.
- **Teks:** caption Montserrat 800 76px putih tepi gelap, kata kunci `#f2b84b`, bahaya `#ff5a4a`.
- **Ciri wajib:** outline 8–9 px + filter goyah, tekstur kanvas overlay, HUD merah "KOTA — JAM WIB", kartu inventori putih, tokoh FULL BODY (close-up hanya lewat push-in).
- **Adegan:** `kereta`, `jalan`, `kaget`, `cta`.

### 53 · Stickman Sinematik + UI — `53-stickman-sinematik` (what-if B)
- **Medium:** SVG; `stick({pose, glow, zombie})` stickman gading bersendi tanpa wajah, tokoh utama glow oranye, zombie hijau bermata nyala.
- **Palet:** gelap `#1a1d22`–`#3a4048`, gading `#ece4d8`, glow `#ff8a2a`, lime `#c8f04a`, merah `#e5322d`.
- **HUD:** mono kiri atas "● DAY 1", jam besar berjalan, "JALUR · GERBONG", peta titik jalur.
- **Adegan:** `gerbong`, `kunci` (layar kunci HP), `darurat` (merah layar penuh), `interkom`, `aturan` (kartu RULE), `cta`.
- **Versi baru (wajib):** `stick()` rapi: garis tebal 26px ujung bulat TANPA bola sendi, leher, kepala 54px + kilau, sudut anggota kiri negatif / kanan positif (kaki tidak menyilang), lengan diangkat menjauh dari kepala.
### 54 · 2D Boneka Hangat — `54-boneka-hangat` (what-if C)
- **Medium:** SVG; `boneka({ekspresi datar|senyum|sedih|kaget|gemetar, kerudung, peci, air})` kepala bulat wajah minimal, sendi boneka kayu.
- **Palet:** pasir `#e8c99a`, langit `#f3ead6`, dinding `#d9a86c`, malam `#2b2230`, lampu minyak `#ffcf73`, kunci hijau `#7cf07a`.
- **HUD:** panel gelap transparan "HARI KETIGA · 11:51 · EPISODE 10".
- **Adegan:** `jalan`, `kerumunan`, `lampu` (interior lampu minyak), `dekat` (air mata), `cta`.
- **Versi baru (wajib):** `boneka()` proporsi manusia (kepala ±74px, bukan chibi): anggota kertas meruncing + paku kancing logam, tangan sarung, sepatu, kerah; sudut + = ke kanan layar, jadi kaki/lengan kiri negatif dan kanan positif (kaki TIDAK menyilang, langkah membuka); duduk menghadap arah `arah`; bidikan dekat pun BADAN PENUH (tangan di kepala, gemetar), tidak pakai `dada:true`.

### 55 · Flat Vector Cerah — `55-flat-vector` (what-if E, contoh T-Rex)
- **Medium:** SVG tanpa outline, 2–3 tone datar, butir; subjek raksasa (T-Rex `rex()`) di kota frame 0 + judul "BAGAIMANA JIKA".
- **Catatan:** gaya paling sederhana; pakai untuk sains/alam skala besar dan selalu framing dekat.
- **Adegan:** `hook`, `bumi` (asteroid), `dekat`, `cta`.
- **Versi baru (wajib):** T-Rex `rex()` bertangan kecil bercakar, garis punggung, gigi atas-bawah, rongga mulut; `kota()` berlapis (gedung jauh berkabut, jendela menyala, tangki air, pohon, lampu jalan, papan iklan).

### 56 · Vector Sinematik Survival — `56-vector-sinematik` (what-if F, survival sinematik)
- **Medium:** SVG bergradasi + bayangan jatuh; tokoh 3/4 bersendi `kita/hero.js` (walk/run/pose/reach, wajah worry|shock|grit|pain|turning) + set `kita/sets.js` (rak, rolling door, kota malam, atap).
- **HUD:** timer LED merah menghitung mundur sepanjang video (`N.timer`), penghitung tugas (hijau saat penuh).
- **Teks:** caption karaoke tengah Oswald kapital (abu → putih), info kuning, bahaya merah; transisi blur kedalaman.
- **Adegan:** `lorong`, `denah` (pil label + pin KAMU), `tarik` (hitungan tugas), `aturan` (senter + kartu aturan), `cta`.
- **Versi baru (wajib):** `Sets.shelf()` berisi belanjaan minimarket (kaleng berlabel, botol berleher, kotak berlogo, bungkus mi bergerigi) + label harga kuning di tepi rak — bukan batang tipis (terbaca buku); tokoh di adegan rolling door y 1790 supaya sepatu terlihat.

### 57 · Kartun Kepala-Bulat Hangat-Dingin — `57-kepala-bulat` (what-if G)
- **Medium:** SVG + rig `kita/pm.js` (`PM.build/blink/look/mouth/talk/idle/sweat`), ruang tengah malam (TV biru vs pintu dapur jingga, lantai tegel perspektif, DOF, debu).
- **Teks:** caption SATU kata per layar Baloo 2 800 stroke ungu `#2a2033`; pil HUD putih dengan hitung mundur; kartu pilihan A/B.
- **Adegan:** `duo`, `dekat`, `pilihan`, `cta`. Tidak ada frame beku: push-in terus, dissolve 0,35 dtk.
- **Versi baru (wajib):** `PM.build()` kaki bercelana (`pants`) + sneaker bersol putih bertali, bukan kaki lidi; adegan `pilihan`/`cta` menaruh tokoh y ±1790 supaya sepatu masuk frame.

### 58 · Kartun Kusam Bawah Laut — `58-kusam-bawah-laut` (what-if H)
- **Medium:** SVG `kita/h.js` (H.sea/surface/fog/hull/kid/grandpa/room/plaque/paper/gauge), grade desaturasi 28% + vinyet berat + butir.
- **Teks:** Oswald 600 krem bertepi gelap, kunci tembaga `#f4c46c`, bahaya bata `#ef7a62`; pil stensil.
- **Adegan:** `laut`, `kamar` (sepia), `diagram` (garis cokelat di kertas krem), `jam` (jam kedalaman), `cta` (papan ukir).

### 59 · POV Webcomic — `59-pov-webcomic` (format POV zaman)
- **Medium:** SVG lukisan digital kusam 1920×1080 di-crop kamera tegak (`bidik()` pan/zoom), pustaka `kita/pov/` (`kamu()` kepala telur + `POSES`, `sceneGate/sceneWall/sceneClose`, `soldier`, `phone`), garis tinta bergetar (filter wob/paint/grain).
- **Teks:** pil putih POV di atas, SLAM kata raksasa, caption Montserrat 900 per kata, kunci kuning.
- **Adegan:** `tembok`, `gerbang`, `dekat`, `hp`, `cta`. Latar baru = tambah fungsi scene di `kita/pov/bg.js`.

### 60 · Horor 3D Cel-Shaded — `60-horor-cel` (format misteri/horor)
- **Medium:** Three.js MeshToonMaterial 4 tingkat + pass garis tinta tepi + butir + fisheye lubang intip + bloom; unit rusun malam, POV tangan + HP (chat hidup), adik, siluet di lorong.
- **Teks:** caption 2 lapis: label penutur mono berwarna + kata komik Archivo Black miring bertepi tebal; kartu jam frame 0; notifikasi HP; TOK TOK di pintu; kartu pilihan BUKA/DIAM.
- **Stasiun:** `pintu`, `dorong`, `hp`, `adik`, `berdiri`, `intip`, `balik`, `gagang`. Ingat: horor ≤40 dtk, suara Bowo, jangan imut.
- **Versi baru (wajib):** kartu pilihan BUKA/DIAM di panel gelap transparan, pertanyaan mono 40px dua baris (tidak bertumpuk dengan latar); shot `adik` diberi lampu isi kebiruan (PointLight 1,2 m di depan wajah) supaya wajah terbaca tanpa silau.


---

**Nuansa Nusantara:** 25 Wayang Kelir, 22 Cukil Kayu, 31 Batik Gerak, 17 Lukisan Bak Truk, 08 Peta Kuno, 14 Kartun Sejarah, 44 Mainan Kayu (lihat resep masing-masing).

(Ringkasan ditulis per gaya; kit kode berisi nilai persis yang dipakai.)

### 61 · Kartu UI Morph — `61-kartu-ui` (jualan / SaaS)
- **Medium:** HTML/SVG; kartu 1080×1080 abu terang `#e8eaed` neumorfik di tengah (top 380), letterbox atas-bawah berwarna senada isi (abu `#7b8380` / warna foto / hitam) + teks atas berpil (`N.atas`, `[kata]` = pil) & teks bawah (`N.bawah`) tetap. Dari project claude-bikin-video.
- **Font:** Inter 500–700 (UI 18–56px, kalimat 56–98px), JetBrains Mono (label kartu).
- **Gerak:** satu morph tanpa potong, blur masuk/keluar di tiap ganti: titik → bar browser (kembali, kolom, menu) + garis loading gradasi → garis jadi kursor → caret → zoom → ketik; foto blur + pita teks kata per kata → foto menyusut jadi pil; pil gradasi emas berkilau → dikerat jadi titik; kalimat kinetik kata emas→hitam → zoom ke ekor → kalimat utuh + chip slot-machine berputar + seleksi biru; kotak biru "Menulis kode..." + pemutar; tumpukan kartu masuk dari kanan; gelap dari atas → hitam + kalimat diketik.
- **Adegan:** `bar` {ketik}, `foto` {pita[]}, `pil` {label}, `kalimat` {susun[], slot[[nama,warna]], pilih, ekor}, `cari` {chip, teks2}, `kartu` {kartu[{tag,nama,ket,warna,vis,gelap}]}, `hitam` {teks2}. Jangan pakai nama/ikon merek pihak lain di slot & kartu.

### 62 · Obby Plastik — `62-obby-plastik` (3D)
- **Medium:** Three.js; pijakan plastik mengilap (clearcoat) melayang di atas lantai lava emisif yang mengalir (bloom tipis), langit gradien biru → jingga cahaya lava, pulau plastik hias jauh, gerbang finis bertulisan.
- **Palet:** langit `#3FA9FF`, lava `#FF5A1A`, pijakan merah `#FF4D5E` / biru `#3D7BFF` / kuning `#FFC93C` / hijau `#2FD27A` / ungu menyala `#A65BFF`, kulit `#F2C39A`, garis gelap `#1A1F36`.
- **Teks:** Baloo 2 800 76px putih bergaris gelap + bayangan bawah, kata sorot kuning; HUD Rubik (pil "TAHAP 7", pil merah "JATUH 22"), nametag melayang di atas kepala, gelembung chat putih bergaris.
- **Tokoh:** `avatar()` boneka plastik kepala besar membulat, wajah dilukis di kanvas (mata lonjong berkilau, alis tebal, pipi merah; ekspresi senang|kaget), rambut topi plastik (opsi kuncir), hoodie berkantong, sepatu putih. Proporsi & wajah sendiri.
- **Gerak:** lompatan parabola beruntun antar pijakan (lengan naik, kaki menekuk), pijakan ungu berkedip lalu hilang, jatuh panik ke lava → "poof" kubus putih → muncul lagi di checkpoint dengan cincin percik + penghitung jatuh naik; teman muncul jatuh dari atas, chat; lompat beruntun berdua → mendarat, melambai, konfeti kubus, panji "TAHAP 8 TERBUKA!".
- **Adegan (`a.stasiun`):** `luas` (dari belakang bahu) · `lompat` (`a.jatuh` angka awal) · `teman` (`a.chat`, `a.balas`) · `finish` (`pakai: "finish"`) · `cta`.
- **Versi baru (wajib, dibuat 27 Nov 2026):** gaya game parkour avatar dengan desain sendiri. JANGAN nama/logo platform game mana pun, avatar kepala silinder kuning, wajah senyum garis bawaan game lain, mata uang/ikon/tombol khas platform tertentu; nama pemain fiktif.

### 63 · 3D Toon A/B — `63-toon3d` (sinematik; format cerita 3D toon)
- **Bukan kit engine.** Dunia shader GLSL dirender Chrome di GPU lokal; buka `templates/toon3d.paket.json` dengan `alat/buka_paket.py` dan ikuti `naskah/series/toon3d.md`. Contoh: `templates/toon3d/contoh/contoh_frame.jpg`.
- **Medium:** 3D toon bertinta: permukaan warna datar, bayangan satu tingkat + garis terang tepi, garis tinta cokelat-hitam `#221818` tebal (tokoh depan lebih tebal dari latar); pohon berupa lembar.
- **Palet:** senja ungu ke peach (`#7C73AD → #EDDAC1`), pohon hijau tiga tingkat (`#4E775B`, `#90AE5B`, `#A3B075`), rumah pastel; malam navy `#151832–#2F335F` dengan jendela kuning.
- **Tokoh:** badan penuh, kepala lonjong besar, mata putih besar berlingkar tinta, alis tebal, kulit dan baju khas Indonesia (sarung, peci, kupluk, daster); maks 12 tokoh per atlas. Setiap tokoh menatap objek ceritanya (`lihat()`), mulut ikut suara.
- **Teks:** caption Oswald kapital putih tepi hitam, 2 baris di y ±1390, kata kunci kuning, dialog berwarna baju tokoh; HUD papan gantung krem-merah (tawaran bergulir), jam mundur, label harga + panah kuning, tag A/B, thumbnail Titan One.
- **Gerak:** tiap bidikan 1,5–3 dtk dengan dorong/geser kamera pelan (tidak ada yang diam), jalan menapak (bukan meluncur), lari punya fase melayang, potong keras + 2–3 geser; penutup layar belah A/B.
- **Ciri wajib:** narator + kutipan dialog tokoh, ancaman/tawaran yang naik terus, pilihan A/B + satu kalimat ajakan komen.
- **Hindari:** tokoh beku, tatapan lurus ke kamera tanpa sebab, close-up rapat terus-menerus, bunyi latar terus-menerus, musik.
