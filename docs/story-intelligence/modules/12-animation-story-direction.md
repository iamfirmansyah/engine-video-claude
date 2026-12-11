# Modul 12: Arah Cerita Animasi (Animation Story Direction)

> Dipakai di Langkah 9 `engine/story-director.md` (storyboard), setelah naskah **dikunci user (G4)** dan VO jadi.
> Aturan teknis shot (≤ 90 frame, sudut tidak berulang, kamera merayap, dll.) tetap milik
> `docs/production/rules-produksi.md`. Modul ini mengatur **apa yang harus dikomunikasikan gambar**, bukan cara
> menulis kodenya.
>
> Label: [TERVERIFIKASI] = dicek langsung (file proyek / halaman yang dibuka, 2026-11-26) · [RISET] = dari sumber
> luar yang dicantumkan · [INTERPRETASI] = tafsiran kita · [HIPOTESIS] = dugaan yang perlu diuji di data channel.

---

## Definisi

**Arah cerita animasi** adalah keputusan visual yang membuat cerita bisa dipahami dan dirasakan lewat gambar:
- apa yang terlihat di tiap shot;
- dari mana kamera melihat;
- bagaimana tokoh berpose dan bereaksi;
- kapan teks muncul di layar;
- bagaimana satu shot menyambung ke shot berikutnya.

Di channel ini kondisinya khusus:
- hanya **satu narator** yang bicara (CLAUDE.md `docs/story-intelligence/`, aturan 3) [TERVERIFIKASI];
- tokoh lain, termasuk Pak Darto, **tidak bersuara**: Darto "visual saja, tanpa dialog" (D-053, `assets.md`)
  [TERVERIFIKASI].

Akibatnya, **semua yang tidak diucapkan narator harus ditanggung gambar**: akting, metafora visual, insert benda,
dan teks layar yang hemat.

---

## Prinsip inti

1. **Narator membawa makna, gambar membawa bukti.**
   - Narator mengucapkan hal yang tidak bisa dilihat: waktu, pikiran, sebab, ironi.
   - Gambar menunjukkan hal yang tidak perlu diucapkan: siapa, di mana, reaksi, benda kunci.
   - Kalau keduanya mengatakan hal yang sama, salah satunya mubazir. Aturan proyek: "Jangan mendeskripsikan apa yang
     sudah terlihat di layar" (`rules-produksi.md` §1) [TERVERIFIKASI].
2. **Satu ide per shot (staging).**
   - Thomas & Johnston mendefinisikan staging sebagai penyajian ide yang "completely and unmistakably clear"
     [RISET: Twelve basic principles of animation].
   - Satu shot = satu hal yang harus ditangkap mata dalam < 1 detik.
3. **Tunjukkan lewat aksi, bukan kata sifat.** "Kamu gugup" adalah *tell*. Tangan yang meremas syal merah sampai
   kusut adalah *show*. Narator tidak perlu menyebut "gugup".
4. **Siluet harus terbaca di layar HP.** Pose yang tidak jelas sebagai bentuk hitam biasanya juga tidak jelas saat
   bergerak [RISET: panduan silhouette test, lihat Sumber]. Tangan dan benda kunci jangan menempel ke badan atau
   bertumpuk dengan latar ramai.
5. **Satu metafora visual yang bisa diingat per video.**
   - Bentuknya gambar yang merangkum isi cerita dan sekaligus jadi kandidat cover (`engine/storyboard.md` aturan 4)
     [TERVERIFIKASI].
   - Contoh riset: di *If Anything Happens I Love You*, bayangan orang tua mewakili emosi yang tidak mereka ucapkan
     [RISET: Wikipedia film tersebut].
6. **Variasi shot dengan kontinuitas.**
   - Ukuran dan sudut berganti (aturan proyek: tidak sama dua kali berturut-turut) [TERVERIFIKASI].
   - Arah layar tetap konsisten: tokoh yang keluar di kanan masuk dari kiri, dan garis 180° tidak dilompati tanpa
     alasan [RISET: 180-degree rule].
7. **Konsistensi karakter = kepercayaan penonton.**
   - Pakai satu model sheet per tokoh. "Off-model" membuat penonton ragu apakah ini tokoh yang sama [RISET: Model
     sheet].
   - "Kamu" selalu punya **mata besar + syal merah** apa pun wujudnya (D-018) [TERVERIFIKASI].
8. **Akting lewat pose, bukan lewat gerak rumit.**
   - Urutannya: antisipasi → aksi → diam (pose-to-pose).
   - Ekspresi berubah di awal atau akhir gerak besar. Di tengah gerak, perubahan ekspresi tidak terlihat [RISET:
     prinsip secondary action & timing].
9. **Setiap scene harus mengomunikasikan sesuatu.** Info baru, perubahan emosi, tanam, atau tuai. Scene tanpa fungsi
   dibuang (`engine/storyboard.md` aturan 2) [TERVERIFIKASI].
10. **Teks layar adalah bumbu, bukan kuah.**
    - Pakai untuk: angka, label benda, nama/waktu, ucapan tokoh bisu, punchline visual.
    - Teks yang mengulang narasi kata demi kata cenderung merusak pemahaman [RISET: Mayer & Moreno; Yue, Bjork &
      Bjork 2013].
11. **Animasi murah tapi ekspresif.**
    - Limited animation sengaja menahan sebagian besar gambar dan hanya menggerakkan bagian yang bercerita: mulut,
      mata, tangan [RISET: Limited animation].
    - Hanna-Barbera memilihnya antara lain karena layar TV kecil cocok untuk close-up dan humor berbasis dialog.
      Layar HP kita juga kecil [RISET + INTERPRETASI].
12. **Gambar dulu, kode belakangan.**
    - Urutannya: thumbnail → beat board → storyboard → still/animatic → baru animasi.
    - Thumbnail dibuat untuk dibuang [RISET: Liz Blazer, *Animated Storytelling*; Gnomon beatboards].

---

## Penjelasan psikologis

**Dua saluran, satu otak.**
- Riset multimedia Mayer: animasi + narasi lebih efektif daripada animasi + narasi + teks yang sama persis. Narasi dan
  teks tertulis berebut saluran verbal di memori kerja [RISET: Mayer & Moreno 2002].
- Pengecualian yang penting buat kita: teks layar yang **pendek**, menyorot aksi kunci, dan diletakkan dekat gambarnya
  boleh, bahkan bisa membantu [RISET: idem; Yue, Bjork & Bjork 2013, *J. Educ. Psych.* 105(2)].
- Studi Yue dkk. juga mencatat bahwa penonton **lebih suka** teks yang identik dengan narasi, padahal hasil belajarnya
  lebih buruk. Preferensi penonton ≠ efektivitas [RISET].
- Konteks kita adalah hiburan, bukan pelajaran. Jadi ini analogi, bukan bukti langsung [INTERPRETASI].

**Caption terbakar (burned-in) tetap berguna.**
- Tinjauan >100 studi: caption meningkatkan pemahaman, perhatian, dan ingatan, juga untuk penonton yang mendengar
  normal [RISET: Gernsbacher 2015].
- Survei Verizon Media × Publicis (2019) melaporkan banyak orang menonton video di HP tanpa suara [RISET: dikutip
  Broadcasting+Cable / Next TV]. Angkanya survei AS dan bukan data Shorts Indonesia, jadi jangan dipakai sebagai angka
  pasti.
- Konsekuensinya, setiap momen kunci harus lolos **uji bisu**: paham tanpa suara (sudah jadi langkah 1
  `storyboard-director`) [TERVERIFIKASI].

**Makna lahir dari sambungan shot (efek Kuleshov).**
- Wajah netral dibaca sedih, lapar, atau rindu tergantung shot sebelahnya.
- Replikasi modern mendukung efek ini (Mobbs dkk. 2006; Barratt dkk. 2016), walau satu replikasi 1992 gagal [RISET:
  Kuleshov effect].
- Untuk rig kita yang ekspresinya terbatas, ini kabar baik: **insert benda + wajah netral** sering cukup untuk emosi
  yang kompleks [INTERPRETASI].
- Versi audionya: musik latar ikut mengubah penilaian ekspresi wajah (Baranowski & Hecht 2017) [RISET].

**Layar kecil menurunkan keterlibatan, bukan selalu pemahaman.**
- Menonton di layar lebih kecil cenderung menurunkan keterlibatan fisiologis [RISET: Dunaway & Soroka, ringkasan
  TAMU; tidak dibaca penuh].
- Studi lama mobile TV: shot yang objek utamanya **memenuhi layar** dinilai lebih cocok. Extreme long shot baru
  dinilai buruk di resolusi sangat rendah (≤ 240×180), yang tidak relevan untuk HP modern [RISET: Knoche, McCarthy &
  Sasse 2008].
- Kesimpulan kita: wide boleh, asal **subjeknya tetap punya siluet besar dan kontras** [INTERPRETASI].

**Otak suka menyimpulkan sendiri.**
- Penonton yang menyambungkan dua gambar sendiri ("dus kecil" + "label nama Nenek") merasa menemukan, bukan diberi
  tahu.
- Ini dasar show-don't-tell. Belum ada data channel kita yang mengujinya [HIPOTESIS].

---

## Penerapan praktis

### A. Alur kerja (setelah G4, sebelum `PLAN.md`)

| # | Langkah | Hasil | Waktu wajar |
|---|---|---|---|
| 1 | **Beat board**: 6–10 panel, satu per ketukan cerita (hook, tanam, eskalasi, pivot, twist, gambar akhir) | 1 halaman, gambar kasar atau deskripsi 1 baris + komposisi | 15–30 mnt |
| 2 | **Uji beat board bisu**: baca panel berurutan tanpa narasi. Ceritanya kebaca? | catatan panel yang gagal | 5 mnt |
| 3 | **Thumbnail per shot**: 2–3 opsi komposisi untuk shot penting (hook, pivot, twist, cover) | pilih 1, buang sisanya | 20 mnt |
| 4 | **Tabel storyboard** (format di bawah), durasi dari timeline VO nyata | `episodes/<ep>/storyboard.md` | 30–60 mnt |
| 5 | **Animatic murah**: still per shot (`scripts/_debug-still.mjs`, SCALE 0.25, contact sheet) diputar di atas VO | daftar shot yang terbaca salah | 20 mnt |
| 6 | **Pecah ke `PLAN.md`**: setiap scene → shot ≤ 90 frame, cahaya per ketukan, SFX | `PLAN.md` + `shots.json` | sesuai skill `panitia-episode` |

Pitch storyboard ke diri sendiri: putar berurutan, bacakan narasinya, dan cari celah logika, bagian yang lambat, atau
transisi yang kaku. Panel lemah langsung diganti [RISET: Blazer, Peachpit].

Di studio besar, sebagian besar papan memang dibongkar. Produser Disney Roy Conli menyebut sering 75% materi kembali
ke pengembangan di tiap pemutaran 12-mingguan [RISET: BU "From sketch to screen"]. Membuang panel itu normal.

### B. Pembagian kerja narasi ↔ gambar (isi untuk setiap baris naskah)

| Narasi mengurus… | Gambar mengurus… | Teks layar mengurus… |
|---|---|---|
| waktu ("empat tahun lalu"), sebab, pikiran "kamu", ironi, kalimat twist | siapa, di mana, reaksi, skala, benda yang ditanam | angka/label/nama yang harus dibaca persis; ucapan tokoh bisu; ajakan komentar di kartu penutup (`rules-produksi.md` §1) |

**Uji cepat per baris:**
- Coret kata-kata narasi yang menyebut hal yang sudah terlihat. Kalau barisnya tinggal separuh, tulis ulang barisnya
  (kembalikan ke penulis/user, karena naskah sudah dikunci) **atau** ubah gambarnya supaya menambah informasi.

### C. Komposisi 9:16 untuk HP
- **Zona aman:** atas ±12% dan bawah ±20% bersih dari info penting. Pita caption y ≈ 1250–1420: jangan taruh mata atau
  mulut di sana (`pattern-library.md`, `shot-grammar.md`) [TERVERIFIKASI].
- **Titik fokus** di sepertiga tengah-atas (y ≈ 450–1100).
- Satu subjek kontras per frame. Latar diredam: blur DOF look C 14–16 px di close-up (`look-c.md`) [TERVERIFIKASI].
- **Ukuran subjek:**
  - di wide, tokoh minimal ±25% tinggi frame;
  - di close-up, wajah ±40–60% lebar frame;
  - di insert, benda memenuhi ≥ 50% frame [HIPOTESIS: patokan kerja, belum diuji].
- **Kontras siluet:** tokoh gelap di latar terang atau sebaliknya. Outline tinta 5–9 px look C membantu, tapi jangan
  andalkan outline saja [TERVERIFIKASI nilai; INTERPRETASI pemakaian].

### D. Pustaka akting murah (pakai ulang rig yang ada)
| Emosi | "Kamu" (Expr toon) | Pak Darto (`Darto.tsx`) | Gerak pendukung |
|---|---|---|---|
| kaget | `shock` + antisipasi turun 3 frame, lalu naik dengan overshoot | `kaget` (reaksi terbesarnya, `look-c.md`) | kamera punch kecil |
| malu / canggung | `nervous`, kepala miring, tangan ke syal | `hm` | kamera menjauh pelan (memberi jarak) |
| sedih tenang | `smile_closed` / `neutral` + kepala turun 3–5° | `datar`, kedip lambat | hening musik, push-in sangat lambat |
| tekad | `stern`, badan condong ke depan | `sinis` | low angle |
| absurd biasa saja | `neutral` di situasi gila | `ngantuk` sambil mengecap | wide terkunci, tahan sedikit melewati nyaman |

Hindari `dazed` (mata spiral) dan `pained` (terbaca mengedip) (`assets.md`) [TERVERIFIKASI].

### E. Aturan teks layar
1. Maksimal **5 kata** per kemunculan, di luar pita caption (`engine/storyboard.md`) [TERVERIFIKASI].
2. Teks layar **melengkapi** narasi, bukan mengulang (hook 3 lapis: gambar + kalimat + teks pelengkap)
   [TERVERIFIKASI: `pattern-library.md`].
3. Teks muncul **0–3 frame sebelum** kata narasi yang berkaitan (`storyboard-director` langkah 4) [TERVERIFIKASI].
4. Teks di dalam dunia cerita (label dus, surat tugas, layar HP) lebih kuat daripada teks melayang, karena sekaligus
   jadi benda yang bisa ditanam [INTERPRETASI].
5. Jangan menumpuk teks layar + caption + logo. Riset iklan Verizon/Publicis mencatat caption + elemen branding
   berlebihan malah menurunkan ingatan [RISET: Next TV 2019].

### F. Kontinuitas (cek sebelum render)
- Arah hadap dan arah jalan konsisten. Karakter selalu menghadap arah geraknya (`rules-produksi.md` §3) [TERVERIFIKASI].
- Benda yang ditanam terlihat **sama** setiap kali muncul: warna, label, ukuran.
- Cahaya mengikuti ketukan (siang / sore / malam). Perubahan cahaya = perubahan emosi, jadi jangan berubah tanpa
  alasan [TERVERIFIKASI: tabel cahaya rules-produksi].
- Syal merah terlihat di shot pertama "kamu" muncul (`shot-grammar.md`) [TERVERIFIKASI].

---

## Contoh

### Format storyboard siap produksi (wajib)
| Scene | Narasi | Deskripsi visual | Aksi karakter | Arah kamera | Emosi | Transisi | Estimasi durasi |
|---|---|---|---|---|---|---|---|

Setiap scene dipecah lagi menjadi shot ≤ 90 frame di `PLAN.md`. Durasi final mengikuti timeline VO (George ±1,7–2,0
kata/dtk, `engine/story-director.md`) [TERVERIFIKASI].

### Contoh lengkap (ORISINAL, ilustrasi format; bukan premis yang diajukan, karena premis milik user, D-081)

**Judul kerja:** "Tumpukan Nanti". Mini-cerita ±41 dtk dalam 6 scene. Episode nyata 60–120 dtk punya lebih banyak anak
tangga eskalasi.

**Premis 1 kalimat:** Panitia mengembalikan semua "nanti aja" yang pernah kamu ucapkan dalam bentuk dus, dan dus
terkecil ternyata paling berat.

| Scene | Narasi | Deskripsi visual | Aksi karakter | Arah kamera | Emosi | Transisi | Estimasi durasi |
|---|---|---|---|---|---|---|---|
| 1 · Hook | "Pagi ini, empat ratus dua belas dus nutupin pintu kosanmu." | Lorong kos pagi, cahaya `siang`. Pintu terbuka ke dinding dus cokelat dari lantai sampai plafon. Tiap dus distempel merah **NANTI AJA**. "Kamu" (mata besar, syal merah terlihat jelas) di ambang pintu. | Membuka pintu sambil menguap → berhenti di tengah kuap (antisipasi kecil) → mata membesar (`shock`), mundur setengah langkah. | MCU "kamu" dari dalam kamar (punggung dinding dus di depan), lalu pull-back ke wide lorong memperlihatkan dus menumpuk sampai ujung lorong. | Bingung → geli | Masuk: cut dari hitam ke gambar pertama di frame 0 (tanpa fade) | 5,5 dtk (2 shot) |
| 2 · Bingkai | "Suratnya cuma satu baris: barang kembalian. Semua 'nanti aja' yang pernah kamu ucapin." | Insert surat tugas (kertas look C, kop emblem globe bersayap). Baris besar: **PENGEMBALIAN: 412 × "NANTI AJA"**. Tangan + lengan seragam Pak Darto mencap **DIKEMBALIKAN**. | Tangan Darto: angkat cap (antisipasi), turun 2 frame, debu tinta mengepul. "Kamu" tidak tampil; reaksinya ditunda ke scene 3. | Insert top-down (bird) di atas meja, push-in merayap; shake 7 frame saat cap mendarat; lalu kamera meluncur di atas rak arsip tak berujung berlabel "NANTI AJA" (lelucon skala, tanpa kata). | Resmi, deadpan | Wipe "map kantor" (masuk dunia Panitia) | 7 dtk (3 shot) |
| 3 · Eskalasi + tanam | "Ada yang lucu. Ada yang malu-maluin. Yang paling berat ternyata bukan yang paling besar." | Kamar kos penuh dus terbuka. Montase isi dus: gitar dengan senar melingkar karatan (label "NANTI AJA LATIHAN"), sepatu lari bertag harga, tumpukan bubble chat berdebu bertuliskan "otw". Di pojok frame, **satu dus kecil seukuran kotak sepatu** ditanam, tanpa disorot. | "Kamu" membuka dus satu per satu: pose `grin` → `nervous` (bubble chat) → menutup dus cepat-cepat. | Tiga shot montase 1,5–2,5 dtk, sudut berganti: OTS ke isi dus → insert gitar → medium dari samping. Dus kecil selalu ada di latar kiri bawah. | Geli → malu | Wipe keluar kantor ke kamar; antar-isi dus glide cepat 18 frame (montase) | 8 dtk (3 shot) |
| 4 · Pivot | "Dus paling kecil nggak mau diangkat. Labelnya tulisan tanganmu sendiri, empat tahun lalu." | Dus kecil di lantai, cahaya berubah ke `sore` (jendela jingga). Label tulisan tangan: **NANTI AJA: TELEPON NENEK**. | "Kamu" menarik dus kecil: badan condong, kaki menahan, dus tidak bergeser 1 piksel (komedi fisik singkat). Lalu melihat label → wajah melunak ke `neutral`, tangan lepas dari dus. | Low angle dari lantai (dus besar di depan, "kamu" di belakang), insert label (tulisan tangan terbaca), lalu reaction close-up. Kamera merayap sangat pelan. | Lucu → sunyi | Crossfade 8 frame (cahaya bergeser ke sore); musik turun ke satu nada panjang di kata "empat tahun lalu" | 7 dtk (3 shot) |
| 5 · Twist | "Di dalamnya ada satu dus lagi. Bukan atas namamu." | Dus kecil terbuka. Di dalamnya dus yang lebih kecil, kertasnya lebih tua, label tulisan tangan berbeda: **NANTI AJA, TAKUT NGGANGGU — NENEK**. | Tangan "kamu" mengangkat dus mungil itu, ditahan di telapak. Diam 1 dtk. Kedip lambat. | Insert dus terbuka dari atas → MCU dus di telapak (label terbaca): **musik berhenti + low hit + push-in dengan roll 3°** di kata "bukan atas namamu" (aturan twist) → reaction close-up hening. | Terkejut pelan → haru | Glide pelan 30 frame; tahan 2 dtk hening setelah kalimat | 7 dtk (3 shot) |
| 6 · Ending | "Kamu telepon. Diangkat di dering pertama." | Insert layar HP: kontak **Nenek** → durasi panggilan **00:01**. Lalu wide kamar: "kamu" duduk di lantai di antara dus, HP di telinga. Dus-dus di sekitarnya pelan-pelan memudar dari yang terjauh. | "Kamu" menekan tombol hijau (antisipasi jempol), menempelkan HP ke telinga, bahu turun (lega). Idle napas tetap jalan. | Insert HP (POV "kamu"), lalu pull-back pelan ke wide (bird ringan) memperlihatkan kamar yang makin lapang. | Lega, hangat-pahit | Glide dari reaction ke insert HP; keluar ke kartu penutup: teks layar ajakan komentar (tidak dibacakan) | 6,5 dtk (3 shot) |

Kolom **Transisi** = transisi masuk ke scene itu (plus catatan audio penting).

**Pecahan ke `PLAN.md` (ringkas):**
Frame relatif per scene, 30 fps; setiap shot ≤ 90 frame.
- S1 (165 f): `mcu` 0–75 · `wide` 75–165.
- S2 (210 f): `bird` surat 0–70 · `insert` cap 70–150 (cap mendarat ±f110) · `move` rak arsip 150–210.
- S3 (240 f): `ots` 0–75 · `insert` gitar 75–150 · `mcu` samping 150–240.
- S4 (210 f): `low` 0–80 · `insert` label 80–140 · `react` 140–210.
- S5 (210 f): `insert` dus terbuka 0–75 · `mcu` dus di telapak + twist 75–160 · `react` hening 160–210.
- S6 (195 f): `insert` HP (POV) 0–60 · `mcu` HP di telinga 60–120 · `bird` pull-back 120–195.

Tidak ada sudut sama berturut-turut. Antar-shot di dalam scene memakai glide kamera 18–45 frame. Hard cut hanya di pembuka (dari hitam); pindah tempat kos ↔ kantor Panitia memakai wipe (`shot-grammar.md`) [TERVERIFIKASI aturan].

**Fungsi tiap scene (uji "setiap scene mengomunikasikan sesuatu"):**
- S1: premis terlihat.
- S2: aturan dunia ("ini kiriman Panitia").
- S3: eskalasi komedi + **tanam** dus kecil.
- S4: pivot emosi + **tanam kedua** (empat tahun).
- S5: twist yang membalik arti (bukan cuma kamu yang menunda).
- S6: **tuai** (dering pertama = Nenek juga menunggu) + gambar akhir.

**Uji bisu:**
- Tanpa suara, penonton masih menangkap: dus menumpuk, cap resmi, isi dus konyol, dus kecil berat, label Nenek, dus di
  dalam dus, telepon langsung diangkat.
- Yang hilang tanpa suara hanya "empat tahun lalu" dan nuansa "dering pertama". Durasi 00:01 di layar HP menolong yang
  kedua [INTERPRETASI].

**Anggaran aset:**
- `[pakai ulang]`: "kamu", kamar, layar HP, surat tugas + cap, tangan Darto.
- `[baru-sederhana]`: dus + label teks, gitar.
- Sesuai target ≤ 2 aset baru sederhana (`storyboard-director` langkah 5) [TERVERIFIKASI].

**Cover:** S5. Dus mungil di telapak tangan, label terbaca.

### Contoh "tell" → "show" (baris pendek)
| Tell (hindari) | Show (gambar) + narasi yang menambah |
|---|---|
| "Kamu sedih karena ditinggal." | Dua mug di meja; satu berdebu. Narasi: "Sudah tiga minggu kamu tetap nyuci dua." |
| "Pak Darto kesal." | Darto mencap tiga kali di tempat yang sama, ekspresi `datar` tidak berubah. Narasi diam. |
| "Kantor ini sangat birokratis." | Antrean loket, nomor antrean 9.999.998. Narasi: "Kamu nomor sembilan juta sembilan ratus… ah, sudahlah." |

---

## Kesalahan umum

1. **Narasi mendeskripsikan gambar.** Narasi bilang "kamu membuka pintu" sambil gambar memperlihatkan pintu dibuka.
   Satu detik terbuang dua kali.
2. **Gambar ilustrasi, bukan bercerita.** Shot yang hanya "menemani" narasi (latar indah, tokoh berdiri) tanpa info
   baru. Penonton menggeser.
3. **Dua titik fokus.** Tokoh bereaksi di kiri, benda kunci di kanan, teks di atas: mata bingung harus melihat ke mana.
4. **Ekspresi yang salah baca.** Pelajaran proyek: dahan daun terbaca "ulat", ekspresi `dazed`/`pained` salah baca
   (`storyboard-director` langkah 9) [TERVERIFIKASI]. Cek still di ukuran kecil, jangan di layar editor besar.
5. **Metafora terlalu abstrak.** Gambar simbolik yang butuh penjelasan narator. Kalau metafora harus dijelaskan, dia
   gagal.
6. **Off-model.** Syal hilang di satu shot, warna mata berubah, proporsi kepala berbeda.
7. **Teks layar mengulang caption.** Caption otomatis sudah menampilkan kata narasi. Teks layar yang sama = gangguan
   ganda.
8. **Animasi rumit di tempat yang salah.** Pelukan, perkelahian, kerumunan, dan tampak belakang manusia ada di daftar
   "hindari" `assets.md` [TERVERIFIKASI]. Hasilnya mahal dan sering terlihat kaku.
9. **Tidak ada jeda.** Semua shot sibuk sampai puncak, sehingga momen penting tidak terasa. Puncak butuh 2–4 dtk hening
   dengan gambar bergerak pelan (`shot-grammar.md`) [TERVERIFIKASI].
10. **Lompatan arah layar.** Tokoh berjalan ke kanan, shot berikutnya tiba-tiba ke kiri tanpa shot penghubung.
11. **Pak Darto "bicara".** Membuat Darto seolah punya dialog lewat gerak mulut panjang tanpa suara. Ini melanggar
    D-053 dan membingungkan. Ucapan Darto disampaikan narator secara tidak langsung atau lewat dokumen.

---

## Teknik lanjutan

- **Reveal dengan menarik kamera.** Mulai sangat dekat (detail ganjil), lalu tarik ke wide yang mengubah arti.
  - Ini sudah pola pembuka surat tugas (D-002, D-019: dtk 1–3 kamera mundur) [TERVERIFIKASI].
  - Teknik yang sama bisa dipakai untuk twist.
- **Match cut / bookend visual.** Gambar penutup menggemakan komposisi pembuka dengan satu perubahan. Contoh: lorong
  penuh dus di S1 → kamar yang lapang di S6. Penonton merasakan busur cerita tanpa kata.
- **Color script per ketukan.** Palet tetap di satu sekuens, berubah hanya di belokan emosi. `siang` → `sore` →
  `malam` sudah jadi preset [TERVERIFIKASI: rules-produksi; pattern-library "Animasi"].
- **Framing berulang untuk paranoia atau waktu.** Ulang komposisi yang sama di tiga titik waktu, dan biarkan satu
  detail berubah (`pattern-library.md` "Psikologis") [RISET].
- **Ruang kosong = kesepian.** Tokoh kecil di sudut frame wide dengan 70% ruang kosong. Untuk 9:16, ruang kosong
  vertikal (langit, plafon) sangat efektif [INTERPRETASI].
- **POV shot memperkuat orang kedua.** Insert dari mata "kamu" (tangan sendiri, layar HP) membuat penonton masuk ke
  sepatu tokoh. Pakai di momen keputusan [INTERPRETASI; framing `pov` ada di `shot-grammar.md`].
- **Kuleshov hemat biaya.** Wajah netral + insert benda menggantikan ekspresi kompleks yang tidak dimiliki rig
  [RISET + INTERPRETASI].
- **Skala birokrasi vs kosmis.** Kontras ukuran (meja Darto yang kecil vs. papan "KIAMAT: DITUNDA" raksasa) adalah
  lelucon visual khas kita, tanpa satu kata pun [INTERPRETASI].
- **Uji freeze-frame.** Jeda video di frame acak. Apakah frame itu bisa jadi thumbnail yang dimengerti? Kalau 7 dari 10
  frame acak "kosong", visualnya terlalu ilustratif [HIPOTESIS: patokan kerja].
- **Satu gerakan besar per scene.** Sisanya idle + kedip + gerak sekunder (debu, daun, kertas). Mata mengikuti gerak
  terbesar, jadi pastikan gerak terbesar = hal terpenting [INTERPRETASI berbasis prinsip staging].

---

## Kapan dipakai

- Setiap kali naskah yang **sudah dikunci (G4)** diubah menjadi storyboard dan `PLAN.md`.
- Saat menilai kriteria 11 "Potensi visual" di `engine/scoring.md` sebelum G4. Pertanyaannya: apakah setiap baris punya
  pasangan visual yang jelas?
- Saat QC still (contact sheet) sebelum render penuh.
- Saat merevisi episode yang retensinya jatuh di titik tertentu: cek apakah shot di titik itu "ilustratif".

## Kapan JANGAN dipakai

- **Sebelum naskah dikunci.** Storyboard dini membuat kita jatuh cinta pada gambar dan enggan memotong naskah. Aturan
  proyek: storyboard setelah naskah final.
- **Untuk menambal cerita yang lemah.** Metafora visual yang indah tidak menyelamatkan premis tanpa konflik
  (`lessons-from-our-episodes.md`: Gelas Tamu) [TERVERIFIKASI].
- **Untuk menambah kerumitan animasi** di episode yang tidak membutuhkannya. Prinsip "sistem paling kecil" di CLAUDE.md
  root tetap berlaku.
- **Jangan menyalin komposisi** shot dari video/film acuan secara persis. Ambil prinsipnya saja.
- **Jangan memakai teknik 3D** hanya karena bisa. 3D hanya untuk episode yang diputuskan sepadan (D-079)
  [TERVERIFIKASI].

---

## Sumber

Semua dicek 2026-11-26. Kutipan ≤ 1 per file.

**Prinsip animasi & storyboard**
- Twelve basic principles of animation (ringkasan Thomas & Johnston, *The Illusion of Life*, 1981):
  https://en.wikipedia.org/wiki/Twelve_basic_principles_of_animation
- Limited animation: https://en.wikipedia.org/wiki/Limited_animation
- Model sheet: https://en.wikipedia.org/wiki/Model_sheet
- Liz Blazer, *Animated Storytelling* 2nd ed. (cuplikan bab, Peachpit):
  https://www.peachpit.com/articles/article.aspx?p=2979068
- Gnomon Workshop, "Creating Beatboards for Pre-Production" (Rembert Montald):
  https://www.thegnomonworkshop.com/blog/creating-beatboards-for-pre-production
- Boston University CFA, "From Sketch to Screen" (praktik story artist Disney/Pixar; kutipan Roy Conli, Christian
  Roman): https://www.bu.edu/cfa/news/articles/2017/from-sketch-to-screen/
- Silhouette test (panduan praktisi, bukan dokumen studio):
  - https://cursa.app/en/page/character-animation-starter-kit-readable-poses-silhouettes-and-line-of-action
  - https://www.oreilly.com/library/view/blender-25-character/9781849513203/ch06s05.html
    (hanya ringkasan hasil pencarian)

**Film grammar**
- 180-degree rule: https://en.wikipedia.org/wiki/180-degree_rule
- Kuleshov effect (Mobbs 2006; Barratt 2016; Prince & Hensley 1992; Baranowski & Hecht 2017):
  https://en.wikipedia.org/wiki/Kuleshov_effect
- *If Anything Happens I Love You* (bayangan sebagai emosi):
  https://en.wikipedia.org/wiki/If_Anything_Happens_I_Love_You

**Teks layar, caption, layar kecil**
- Mayer & Moreno (2002), prinsip redundansi (PDF): https://www.sfu.ca/~jcnesbit/EDUC220/ThinkPaper/MayerMoreno2002.pdf
  (isi via ringkasan pencarian)
- Yue, Bjork & Bjork (2013), *J. Educ. Psych.* 105(2), 266–277:
  https://sites.lifesci.ucla.edu/psych-bjorklab/wp-content/uploads/sites/13/2016/07/YueBjorkBjork2013_redundancy.pdf
  (isi via abstrak/ringkasan, PDF tidak terbaca)
- Gernsbacher (2015), "Video Captions Benefit Everyone": https://pmc.ncbi.nlm.nih.gov/articles/PMC5214590/
- Verizon Media × Publicis Media (2019), via Next TV/Broadcasting+Cable:
  https://www.nexttv.com/news/mobile-videos-often-watched-without-audio-study-finds
- Knoche, McCarthy & Sasse (2008), "How low can you go?", *Multimedia Tools & Applications* 36:
  https://vbn.aau.dk/da/publications/how-low-can-you-go-the-effect-of-low-resolutions-on-shot-types-in
- Dunaway & Soroka, layar HP & keterlibatan berita (ringkasan, tidak dibaca penuh):
  https://stories.tamu.edu/news/2019/07/18/smartphones-may-limit-understanding-of-news-content

**File proyek** (TERVERIFIKASI)
- `docs/production/rules-produksi.md`
- `docs/production/look-c.md`
- `.claude/skills/storyboard-director/SKILL.md` + `references/shot-grammar.md`, `assets.md`
- `.claude/skills/story-research/references/pattern-library.md`, `lessons-from-our-episodes.md`
- `docs/story-intelligence/engine/storyboard.md`
