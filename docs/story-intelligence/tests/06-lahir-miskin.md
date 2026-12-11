# Uji sistem 06 · "Lahir miskin bukan berarti harus mati miskin"

> Uji akhir Story Intelligence System (D-082) · 2026-11-26 · konsep F
> **Status:** draf terbaik untuk G4. Belum dikunci user. Tidak ada VO, audio, atau render. Tidak ada file lain yang
> diubah.
> **Modul yang dibaca:** 02 · 04 · 05 · 07 · 08 · 09 (§1–4) · 11 · 13 · 14; sekilas 10 (§A, §D) dan 06 (§A–C). Ditambah
> `engine/story-director.md`, `engine/scoring.md`, `learning/hypotheses.md`, dan `CLAUDE.md` root (policy).
> **Bahan versi lama:** `episodes/10-salah-alamat/episode.json` dan `words.json`, `docs/fase2/ide/2026-11-25-batch-02.md`,
> `docs/publish/performa.md`, `docs/publish/youtube-metadata.md`, `lessons-from-our-episodes.md`.
> **Fakta nyata di naskah:** tidak ada. Satu fakta konteks dipakai di analisis (§2), dengan sumber resmi + tanggal cek.

## 0. Ringkasan
- **Pendekatan terpilih:** F2 *"Tujuh Nada Hujan"*.
  - Mesin: **Existential** (pertanyaan besar lewat satu bunyi kecil), dengan bumbu Underdog.
  - Struktur: **kishōtenketsu + satu "jam"** (hitung mundur nada).
  - Struktur ini sengaja berbeda dari konsep E (three-act ironi + bookend kalimat hook).
- **Naskah final v2:** 139 kata, estimasi ±76–86 dtk. Versi lama: 325 kata, 175 dtk.
- **Skor:** v1 7,3 → v2 **8,0**. Nilai terendah 7 (konflik, twist).
- **Kelemahan terbesar:** usaha "kamu" terjadi di luar layar ("tiap gajian, kamu kirim uang"). Puncaknya terjadi di
  rumah Ibu dan bertumpu pada bunyi.

---

## 1. Analisis versi lama (Ep10 "Anak yang Salah Alamat")

**Data [TERVERIFIKASI]:**
- 325 kata, durasi nyata **175,5 dtk** (`words.json`). Rencana di `episode.json` 134,7 dtk.
- 21 potongan narasi, 1 hening.
- 4 view; termasuk 7 video yang diturunkan user (`performa.md`).
- Judul di YouTube diganti user menjadi kalimat pertama ("Kamu lahir di rumah kecil. Atapnya bocor, …"). Judul di
  metadata: "Hidupmu Sudah Dicap 'Akan Sulit' Sejak Lahir".

**Catatan jujur:**
- `episode.json` mencatat sumbernya "naskah user (Surat Tugas #041) + modifikasi D-057".
- `performa.md` mencatat campur tangan "rendah?" (belum dikonfirmasi).
- Jadi Ep10 bukan contoh bersih "full AI". Data ini justru **memperumit H-01** dan perlu dikonfirmasi user.

### 1.1 Yang dipertahankan (semangatnya, bukan kalimatnya)
| Unsur lama | Segmen | Kenapa | Jadi apa di versi baru |
|---|---|---|---|
| "Bukan karena kamu lebih rajin. Tapi karena keadaan nggak kasih banyak pilihan." | S06 | Satu-satunya kalimat yang jujur soal struktur, tidak meromantisasi kerja keras | "Kamu belum kaya." Ditambah kemajuan yang lambat dan sempat mundur. |
| Takut "orang seperti kita" memang tidak bisa jauh | S08–S09 | Taruhan internal yang nyata | Malu (tidak pernah mengajak teman) + rasa bersalah (tidur kering, Ibu tidak) |
| "Nggak perlu menghitung uang makan sebelum tidur" | S15 | Keberhasilan diukur lewat **ketiadaan** hal kecil, bukan lewat kemewahan | Inti payoff: hujan tanpa bunyi tetes, dan bisa tidur |
| Atap bocor | S03 | Detail paling konkret di naskah lama | Dari satu butir dalam daftar penderitaan jadi **satu motif** sepanjang cerita |

### 1.2 Kenapa gagal
| # | Masalah | Bukti | Pelajaran |
|---|---|---|---|
| L1 | Hook orang ketiga dan diumumkan; "kamu" baru masuk di dtk 6–10 | S01 "Ada anak yang…", S02 "Karena anak itu… kamu." | lessons #7: hook ditunjukkan, bukan diumumkan |
| L2 | Tragedi ditumpuk dan pola "Saat anak lain…, kamu…" ×3 | S03, S05 | modul 08: satu kehilangan digarap dalam; modul 11: relatable bukan berarti mengeluh |
| L3 | Montase motivasi generik | S10–S13: "Coba lagi… coba lagi", "kamu memilih lanjut", "Nggak ada keajaiban…" | Inilah bahaya utama konsep ini |
| L4 | Belokan tanpa sebab | S14 "Sampai suatu hari, hidupmu mulai berubah." | Uji Story Spine: "karena itu", bukan "lalu" |
| L5 | Sukses fantasi tanpa harga | S15 rumah tidak bocor + sekolah adik | Tersirat: yang tetap miskin berarti kurang usaha. Ini **menyalahkan orang miskin** secara halus. |
| L6 | Moral diucapkan tiga kali + CTA dibacakan | S17, S20–S21, S22 | Pelajaran Janji Jam Enam; modul 14 T7 |
| L7 | Lore Panitia tidak mengubah nasib (T3) | S04, S16–S18 | H-04 |
| L8 | 175 dtk, 21 momen, tanpa pertanyaan utama, tanpa tanam | seluruh naskah | lessons #1, #4 |

## 2. Aturan kejujuran untuk konsep ini
1. **Kemiskinan = kondisi, bukan sifat.**
   - Yang miskin adalah atapnya, bukan orangnya.
   - Satu-satunya yang "ditertawakan" adalah kesialan kecil "kamu" sendiri (tetes di bantal). Modul 10 §D:
     kemiskinan sebagai lelucon dilarang.
2. **Jalan keluar ditunjukkan apa adanya:**
   - lambat (tujuh tahun untuk satu atap);
   - tidak lurus (genteng pecah lagi);
   - ada harganya (pergi, Ibu sendirian);
   - sederhana ("Kamu belum kaya").
3. **Nol kalimat motivasi, nol nada nasihat keuangan.**
   - Tidak ada nominal, "nabung", "investasi", atau "kerja keras pasti…".
   - "Tiap gajian, kamu kirim uang" hanya kejadian, bukan saran.
4. **Tidak ada klaim umum.** Naskah hanya menceritakan satu rumah, bukan janji bahwa semua orang bisa keluar.
5. **Konteks nyata (tidak masuk naskah):**
   - [RESMI] BPS: rumah tangga dengan akses rumah layak huni **70,30 % (2026)**, naik dari 68,40 % (2025).
   - Komponen ketahanan bangunan: 87,10 % (2025) dan **87,52 % (2026)**.
   - Rilis "BPS Rilis Perdana Statistik Perumahan 2026", https://www.bps.go.id/id/news/2026/08/22/937/bps-rilis-perdana-statistik-perumahan-2026--akses-rumah-layak-huni-meningkat.html,
     dicek 2026-11-26.
   - Halaman bertanggal 22 Agustus 2026, tapi teks rilis menyebut konferensi hari Kamis (13/8).
   - [INTERPRETASI, hitungan kita] ±1 dari 8 rumah tangga masih tinggal di bangunan yang belum memenuhi syarat
     ketahanan.
   - Rilis itu **tidak merinci** atap, dinding, atau lantai. Jadi angka ini **tidak boleh** dipakai sebagai "sekian
     persen rumah bocor".
   - Kesimpulan: rumah yang bocor adalah realitas sebagian penonton, bukan eksotisme.

---

## 3. Langkah 1 · Evaluasi ide (premis apa adanya)
| # | Pertanyaan | Jawaban | Alasan · tambalan |
|---|---|---|---|
| 1 | Menarik tanpa lore? | **lemah** | Sebagai kalimat, ini slogan motivasi. Tambalan: jangan pernah diucapkan; ganti dengan satu situasi. |
| 2 | Paham ≤ 3 dtk? | **lemah** | Slogan tidak bisa digambar (Ep10 butuh 10 dtk). Tambalan: satu gambar kondisi lahir. |
| 3 | Kail emosi? | **ya** | Ketidakadilan, malu, rasa bersalah perantau, rindu rumah. |
| 4 | Visual/cover? | **lemah** | "Rumah reyot" = poverty porn generik. Tambalan: satu benda/bunyi yang punya arti ganda. |
| 5 | Muat 60–120 dtk? | **lemah** | Keluar dari kemiskinan butuh bertahun-tahun. Tambalan: lompatan waktu + satu "jam" yang terukur. |
| 6 | Potensi naratif? | **ya** | Tapi bahaya bawaannya montase rags-to-riches. |

**Hasil:** 0 "tidak", 4 "lemah". Premis **dibentuk ulang**, bukan dibuang. Premis tidak boleh muncul sebagai kalimat di
naskah; maknanya harus terasa dari cerita.

---

## 4. Tiga pendekatan berbeda

| | **F1 · Fotokopi Takdir** | **F2 · Tujuh Nada Hujan** | **F3 · Celengan** |
|---|---|---|---|
| Mesin | Dark comedy/satire birokrasi → reveal ikatan | **Existential** (situasi kecil, pertanyaan besar) + bumbu Underdog | Absurd POV ("kamu" jadi celengan ayam) |
| Struktur | eskalasi aturan + lompatan generasi | **kishōtenketsu + satu jam** (hitung mundur nada) | Icarus/Freytag: terisi → dipecah |
| Frame pertama | Pak Darto (visual) memasukkan berkas lusuh Bapak ke mesin fotokopi; salinan keluar dengan cap MISKIN dan noda kopi yang sama | anak bersyal merah memimpin tujuh ember/panci di bawah tetes bocor dengan sendok, seperti dirigen | celengan ayam kosong di lapak pasar |
| Kalimat pertama | "Takdirmu nggak ditulis. Takdirmu difotokopi." | "Hujan di rumahmu punya tujuh nada." | "Kamu lahir kosong." |
| Mekanisme emosi | tawa getir (inkongruitas birokrasi) → tulisan tangan orang tua yang ikut tersalin di pinggir kertas (terharu) | detail indrawi + malu + rasa bersalah → kemajuan yang bisa didengar → **ketiadaan bunyi** sebagai bukti (lega, pahit-manis) | antropomorfisme + pengorbanan (dipecah untuk biaya sekolah) |
| Risiko utama | ujungnya tergelincir ke "tulis takdirmu sendiri" (klise motivasi); cap MISKIN ditempel di bayi; dua aturan dunia | konflik lunak (vs keadaan); payoff bertumpu audio; bisa meromantisasi kemiskinan | "kamu jadi X" (lessons #8); tema menabung = nada nasihat keuangan; tokoh "mati" sebagai pengorbanan |

**Dipilih: F2.** Alasannya:
- Satu benda/bunyi menampung seluruh perjalanan, dari kondisi lahir sampai kondisi akhir.
- Keberhasilan diukur lewat **ketiadaan** (bunyi tetes hilang, bisa tidur). Ini pelajaran terbaik dari Ep10 S15.
- Kemajuan bisa *didengar dan dihitung*, jadi tidak perlu montase "coba lagi".
- Puncaknya berupa hening. Hening adalah alat paling kuat kita (modul 08 §4.5), dan di sini hening *adalah* jawabannya.
- Paling aman dari dua bahaya konsep ini: motivasi generik dan nada nasihat keuangan.
- Strukturnya paling jauh dari E.

**Kenapa F1 kalah, padahal hook-nya terkuat dari ketiganya:**
- Payoff-nya hampir pasti tergelincir ke "kamu bisa menulis takdirmu sendiri", klise yang harus dihindari.
- Butuh dua aturan dunia (salinan memudar + tulisan tangan ikut tersalin).
- Cap MISKIN di bayi tampil berulang dan akan ikut ke cover. Sebagai satire pun, rasanya menempelkan stigma.
- Mekanisme emosinya ("jejak orang tua di kertas lama") sama dengan foto di konsep E. Dua video berturut-turut akan
  terasa satu mesin.
- Hook-nya disimpan untuk bank ide.

**Kenapa F3 kalah:**
- Format "kamu jadi X" sudah terlalu sering (lessons #8).
- Celengan = menabung, jadi paling dekat ke nada nasihat keuangan.
- "Lahir kosong, mati penuh" berubah jadi permainan kata, bukan rasa.
- Tokoh yang dipecah demi orang lain terlalu gelap untuk premis yang ingin memberi ruang.

---

## 5. Langkah 2 · Mesin cerita
- **Mesin utama: Existential.** Pertanyaan besarnya: "apakah kondisi lahir menentukan akhir?". Pertanyaan itu
  diajukan lewat satu situasi kecil: bunyi tetes di tujuh wadah. Rasa akhirnya merinding-tenang dan lega.
- **Bumbu: Underdog.** Kemenangan kecil yang diraih dengan caranya sendiri, tanpa montase perjuangan.
- **Kenapa bukan Underdog sebagai mesin utama:** struktur bawaannya (perjuangan → rintangan → menang) persis Ep10 yang
  gagal. Bahayanya juga persis yang dilarang brief: motivasi generik.
- **Kenapa bukan Emotional Tragedy:** kemiskinan sebagai tragedi berarti poverty porn. Lagi pula tidak ada kehilangan
  yang tak bisa dicegah di sini.
- **Struktur: kishōtenketsu** (modul 04 §4.1) **+ satu jam** (modul 07 P7, §4.3: maksimal satu jam per episode):
  - ki: rumah bernada + keinginan;
  - shō: tumbuh, pergi, ritual pesan suara, hitung mundur nada;
  - ten: pesan suara yang tidak ada nadanya;
  - ketsu: kamu bisa tidur.
- **Busur emosi:** *Lubang* (Man in a hole). Turun (malu, Ibu sendirian, rasa bersalah), lalu naik (nada berkurang,
  sunyi, tidur). Pahit-manis.
- **Beda dari konsep E:**
  - E memakai bookend kalimat hook. F ditutup dengan **menuai tanam tengah** (b7 tidak bisa tidur), bukan dengan
    mengulang hook.
  - E bergerak lewat usaha → keinginan terkabul. F bergerak lewat waktu dan kontras.

## 6. Langkah 3 · Arsitektur
- **Premis sentral:** Kamu besar di rumah yang hujannya punya tujuh nada. Tujuh tahun kamu kerja jauh, sampai suatu
  malam rekaman hujan dari Ibu nggak ada nadanya lagi.
- **Tokoh utama:** "kamu", dari umur 8 → 15 → 25. Syal merah. Ciri: sendok yang dipakai jadi tongkat dirigen. Sendok itu
  muncul lagi di meja kos sebagai detail tonton ulang.
- **Motivasi:**
  - want: satu malam hujan tanpa lagu (atap Ibu beres);
  - need: berhenti memikul rasa bersalah, dan boleh istirahat.
- **Konflik:**
  - keadaan: atap tua, uang terbatas, jarak;
  - diri sendiri: kamu tidur kering, Ibu tidak.
- **Taruhan:**
  - eksternal: atap rumah;
  - relasional: Ibu sendirian dengan sembilan nada;
  - internal: tidurmu.
  - Terasa ≤ 8 dtk lewat gambar: anak di satu-satunya sudut kering.
- **Eskalasi:**
  1. tujuh jadi sembilan nada, tetes jatuh di bantal (personal);
  2. **TAPI** kamu pergi, Ibu pulang sendirian (relasional);
  3. **MAKA** kamu tidak bisa tidur, karena di rumah sedang hujan (internal);
  4. hitung mundur dengan kemunduran (genteng pecah lagi);
  5. tinggal gelas cempreng, dan pesan suara Ibu telat datang (puncak).
- **Curiosity gap:**
  - utama: "akan ada malam hujan tanpa lagu?" Dibuka ±dtk 9, dijawab ±dtk 74.
  - kecil: gelas cempreng (dibuka dtk 4 → dtk 56 → dtk 74); pesan suara telat (dtk 61 → dtk 77).
- **Pivot (ten):** ±dtk 61–76. Tanamnya:
  - ritual pesan suara tiap hujan (b8);
  - Ibu sendirian bersama nada (b6);
  - gelas cempreng (b2, b10);
  - tidak bisa tidur karena di rumah hujan (b7).
- **Payoff emosional:** lega, pahit-manis. Kamu tetap jauh dan kemenangannya kecil.
- **Ending:** "Kos-kosanmu masih sepi. Bedanya… malam ini kamu juga bisa tidur."

**Lembar fondasi konflik (modul 07 §4.1):**
| Kolom | Isi | Uji |
|---|---|---|
| Want | satu malam hujan tanpa lagu | bisa digambar dan didengar ✔ |
| Need | boleh istirahat, lepas dari rasa bersalah | belum disadari di awal ✔ (kamu kira masalahnya sepi) |
| Luka | malu sejak kecil (b4) | membuat pergi jadi mahal ✔ |
| Hambatan | atap tua, uang, jarak, kemunduran | konkret ✔ (genteng pecah) |
| Taruhan relasional | Ibu sendirian | punya wajah ✔ |
| Jam | jumlah nada (9 → 1) | terbaca tanpa suara (angka di layar + jumlah wadah) ✔ |

**Lembar fakta dunia (T5):**
- umur 8: tujuh bocor; umur 15: sembilan;
- ember = nada paling rendah; gelas di atas lemari = paling cempreng;
- merantau setelah lulus SMA (±18);
- tiap hujan, Ibu kirim pesan suara berisi suara hujan saja;
- hitungan: 9 → 7 → 8 (genteng pecah) → 4 → 1 (gelas), dalam tujuh tahun (kamu ±25);
- malam puncak: pesan suara jam satu, dua belas detik, tanpa "ting"; Ibu: "maaf, ketiduran".

Semua angka ditulis dengan kata di naskah.

---

## 7. Langkah 4 · Desain retensi

Detik dihitung dari naskah v2 pada ±1,75 kata/dtk ditambah tag jeda.

| # | Detik | Kejadian (terlihat) | Pertanyaan terbuka | Info baru | Tegangan |
|---|---|---|---|---|---|
| 1 | 0–3,5 | anak bersyal merah memimpin tetes ke tujuh wadah dengan sendok | kenapa hujan bernada? | rumah bocor = kondisi lahir | 3 |
| 2 | 3,5–8,6 | ember "dung"; gelas di atas lemari "ting" | — | detail + tanam gelas | 2 |
| 3 | 8,6–14,3 | kamu berbaring di sudut kering, menghitung tetes | akan ada malam hujan tanpa lagu? | keinginan | 3 |
| 4 | 14,3–19,4 | gerbang sekolah; kamu menggeleng pada ajakan teman | — | malu (harga sosial) | 3 |
| 5 | 19,4–25,7 | sembilan wadah; tetes baru di bantal | makin parah? | eskalasi | 3 |
| 6 | 25,7–32,6 | terminal; Ibu pulang sendirian ke sembilan wadah | Ibu gimana? | pilihan + harga relasional | 4 |
| 7 | 32,6–41,8 | kos kering; kamu menatap plafon; layar terbelah kos/rumah | — | alasan sebenarnya: rasa bersalah | 4 |
| 8 | 41,8–49,2 | notifikasi transfer; pesan suara hujan dari Ibu | kapan lagunya habis? | ritual pesan suara (tanam) | 3 (napas) |
| 9 | 49,2–55,7 | angka 9 → 7 → 8 → 4; tukang genteng | — | kemajuan + kemunduran | 4 |
| 10 | 55,7–61,4 | tinggal satu wadah: gelas cempreng; "tahun ketujuh" | gelasnya masih bunyi? | jam: satu nada | 4 |
| 11 | 61,4–70,5 | hujan deras; pesan suara tidak datang; jam satu, masuk | kenapa telat? isinya? | ketegangan | 5 |
| 12 | 70,5–75,7 | pesan suara: hujan tanpa "ting"; gelas terbalik, kering | — | **jawaban utama** | 5 |
| 13 | 75,7–78,6 | chat "maaf, ketiduran" | — | Ibu tidur waktu hujan | 4 |
| 14 | 78,6–86 | kamu tertidur di kos | — | tuai b7 | 3 |

**Cek tabel:**
- **Bosan:** baris 2 tegangannya rendah, tapi menanam gelas (loop kecil). Baris 8 adalah satu-satunya jeda napas.
- **Kurva:** naik umum, dengan napas di baris 8. Puncak di 11–12.
- **Dua baris terlemah dan alternatifnya (untuk G4):**
  - Baris 2. Alternatif yang menambah taruhan: "Kalau gelas di atas lemari udah bunyi, artinya hujannya bakal
    semalaman." (+3 kata)
  - Baris 8. Alternatif yang menanam durasi: "Tiap hujan, Ibu kirim laporan: VN dua belas detik." Ini membuat "dua
    belas detik" di puncak jadi gema.
- **Ending:** sepadan. Kalimat terakhir menuai b7 ("nggak bisa tidur… di rumah lagi hujan"). Kata "juga" menyambung ke
  Ibu yang ketiduran (b15).
- **Cliffhanger palsu:**
  - v1 punya "Kamu nelpon. Nggak diangkat." Kalimat itu mengarahkan penonton ke bahaya pada Ibu, padahal cerita tidak
    pernah punya bahaya itu. **Dipotong** di v2.
  - Ketegangan v2 ("VN nggak datang-datang") lahir dari progres nyata: Ibu tertidur karena tidak ada lagi yang perlu
    dikosongkan.

**Buku besar loop:**
| Loop | Dibuka | Kalimat/visual | Dibayar | Pembayaran |
|---|---|---|---|---|
| utama | 8,6–14,3 | "Satu malam aja… hujan yang nggak ada lagunya" | 70,5–75,7 | pesan suara tanpa nada; "Gelasnya nggak bunyi." |
| kecil 1 | 3,5–8,6 | gelas paling cempreng | 55,7–61,4, lalu 74–75,7 | tinggal gelas → tidak bunyi |
| kecil 2 | 32,6–41,8 | nggak bisa tidur ("terlalu sepi") | langsung (dtk ±41: "Di rumah, lagi hujan"), lalu 78,6–86 | malam ini bisa tidur |
| kecil 3 | 61,4–66,5 | pesan suara telat | 75,7–78,6 | "maaf, ketiduran" |

**T6 · Siapa tahu apa, kapan:**
| Detik | Penonton tahu | "Kamu" tahu | Tokoh lain tahu | Narator |
|---|---|---|---|---|
| 0–49 | sama dengan kamu | — | Ibu tahu kondisi rumah | kala kini dengan lompatan waktu |
| 61–70 | tidak tahu kenapa pesan suara telat | sama | Ibu (tertidur) | menahan, tidak berbohong |
| 70–79 | rumah sunyi, Ibu tidur | sama | — | bunyi (dan gambar) lebih dulu, kata menyusul |

---

## 8. Langkah 5 · Naskah v1 (draf pertama, 157 kata)
| # | Narasi v1 | Kata |
|---|---|---|
| 1 | Hujan di rumahmu punya tujuh nada. | 6 |
| 2 | Ember di depan TV: nada paling rendah. Gelas di atas lemari: paling cempreng. | 13 |
| 3 | Kamu hafal semuanya. Tapi musim hujan, kamu nggak pernah ngajak teman ke rumah. | 13 |
| 4 | Kamu cuma pengen satu malam hujan… yang nggak ada lagunya. | 10 |
| 5 | Umur lima belas, nadanya jadi sembilan. Yang baru jatuh pas di bantalmu. | 12 |
| 6 | Lulus SMA, kamu kerja ke kota. Ibu nganter sampai terminal. [jeda 0.4s] Pulangnya, Ibu sendirian sama sembilan nada. | 16 |
| 7 | Kos-kosanmu nggak bocor. Malam pertama, kamu nggak bisa tidur. Terlalu sepi. | 11 |
| 8 | Tiap gajian, kamu kirim uang. Tiap hujan, Ibu kirim VN. Nggak ada kata-katanya. Cuma hujan. | 15 |
| 9 | Kamu yang ngitung nadanya. Sembilan. Tujuh. Delapan, gentengnya pecah lagi. Lima. | 11 |
| 10 | Kamu belum kaya. Gajimu masih segitu-segitu aja. Tapi nadanya pelan-pelan hilang. | 11 |
| 11 | Tahun ketujuh, hujan deres semalaman. VN dari Ibu nggak datang. Kamu nelpon. Nggak diangkat. | 14 |
| 12 | Jam satu, masuk satu VN. Dua belas detik. | 8 |
| 13 | [VN diputar · HENING 3s] | – |
| 14 | Nggak ada nadanya. | 3 |
| 15 | Habis itu, Ibu ngetik: maaf, ketiduran. | 6 |
| 16 | Kamu putar VN itu berulang-ulang. Sampai kamu ketiduran. | 8 |

## 9. Langkah 6 · Edit tanpa ampun (modul 14)
| Uji | Baris v1 | Temuan | Perbaikan di v2 |
|---|---|---|---|
| Penasaran | b4 | Pertanyaan utama baru muncul ±dtk 19 (> dtk 8, lessons #1) | Dipindah ke b3 (±dtk 9). Malu (b4) jadi alasannya. |
| T2 | b3 | "Kamu hafal semuanya." menarasikan gambar (anak memimpin wadah) | **dipotong** |
| T8 · uji tukar | b4 | "Kamu cuma pengen…" sama persis dengan kalimat keinginan di konsep E | "Satu malam aja, kamu pengen hujan yang nggak ada lagunya." |
| T4 · payoff | b16 | Ending tidak menuai apa pun yang ditanam; "ketiduran" diulang | b7 ditambah "[jeda] Di rumah, lagi hujan." (alasan sebenarnya), lalu b16: "Kos-kosanmu masih sepi. Bedanya… malam ini kamu juga bisa tidur." |
| Tanam baru | b2 → b10 → b14 | Gelas cempreng disebut di awal tapi tidak pernah dituai | b10 "tinggal si gelas cempreng"; b14 "Gelasnya nggak bunyi." Penonton sekarang **menunggu bunyi "ting"** di pesan suara. |
| Policy · kejujuran | b10 | "Gajimu masih segitu-segitu aja" menggeser fokus ke uang (nada keuangan) | **dipotong**. Tetap "Kamu belum kaya." |
| Cliffhanger palsu | b11 | "Kamu nelpon. Nggak diangkat." mengarah ke bahaya pada Ibu yang tidak pernah ada | **dipotong** |
| T2 | b6 | "Ibu nganter sampai terminal" sudah terlihat di gambar | "Ibu pulang sendirian… sama sembilan nada." |
| T2 | b8 | "Nggak ada kata-katanya" mengulang "Cuma hujan" | "Isinya cuma hujan." |
| T9 · TTS | b8, b11–b12 | "VN" berisiko dibaca sebagai huruf Inggris | Uji render. Cadangan ejaan fonetis "vi-en". |
| Terjemahan? | semua | Tidak ditemukan *adalah/di mana/sebuah/telah*. Partikel nol (aman untuk TTS). | — |
| T11 policy | semua | Bersih. Satu-satunya yang "lucu" adalah kesialan kecil kamu (bantal). Kemiskinan tidak dijadikan lelucon. | — |

**Diff v1 → v2:** 157 → 139 kata (**−11,5 %**).
- Dipotong: "Kamu hafal semuanya", "Ibu nganter sampai terminal", "Nggak ada kata-katanya", "Gajimu masih
  segitu-segitu aja", "Kamu nelpon. Nggak diangkat."
- Ditambah: "Di rumah, lagi hujan." (alasan sebenarnya) dan rantai gelas cempreng (b10, b14).
- Diubah: urutan keinginan dan malu, kalimat keinginan (beda dari E), kalimat akhir.

**Log darling:** "Kamu putar VN itu berulang-ulang." Gambarnya indah, tapi kalimatnya tidak menuai apa-apa. Bisa
dipakai sebagai visual saja di b16 (pesan suara masih diputar di HP saat kamu tertidur).

---

## 10. Naskah final v2

Satu narator (George). Ucapan Ibu hanya lewat teks layar dan pesan suara yang berisi bunyi (SFX), bukan suara kedua.
Tanpa CTA dibacakan. Panitia tidak muncul (H-04: opsional).

| # | Narasi | Fungsi | Visual |
|---|---|---|---|
| 1 | Hujan di rumahmu punya tujuh nada. | HOOK (gambar ganjil + kalimat yang menambah) | Frame 0 sudah bergerak. Rumah petak, malam. Tujuh tetes dari plafon jatuh ke wadah yang berjajar seperti xilofon: ember merah, panci, baskom, kaleng biskuit, mangkok, toples, dan gelas di atas lemari. Kamu (±8 thn, syal merah) bersila memimpin dengan sendok; tiap tetes = satu nada (melodi pendek). Narasi mulai ≤ 0,3 dtk. |
| 2 | Ember paling rendah. Gelas di atas lemari, paling cempreng. | DETAIL · TANAM (gelas) | Insert ember merah, "dung". Push ke gelas di atas lemari, "ting". |
| 3 | Satu malam aja, kamu pengen hujan yang nggak ada lagunya. | KEINGINAN · PERTANYAAN UTAMA | Kamu berbaring di satu-satunya sudut kering, menghitung tetes dengan jari. |
| 4 | Musim hujan, kamu nggak pernah ngajak teman ke rumah. | MALU (harga sosial) | Gerbang sekolah, langit mendung. Teman menunjuk awan lalu menunjuk arah rumahmu; kamu menggeleng sambil senyum. |
| 5 | Umur lima belas, nadanya jadi sembilan. Yang baru, pas di bantalmu. | ESKALASI (personal; lucu kecil) | White flash. Kamu remaja; sembilan wadah. Tetes baru jatuh tepat di bantal; kamu menggeser kepala tanpa bangun. |
| 6 | Lulus SMA, kamu kerja ke kota. Ibu pulang sendirian… sama sembilan nada. | PILIHAN + HARGA relasional | Terminal bus subuh, Ibu melambai. Cut: Ibu berdiri sendirian di tengah sembilan wadah. Melodi terdengar lebih pelan. |
| 7 | Kos-kosanmu nggak bocor. Malam pertama, kamu nggak bisa tidur. Terlalu sepi. [jeda 0.6s] Di rumah, lagi hujan. | TANAM (dituai di #16) · rasa bersalah | Kamar kos: plafon putih bersih, lantai kering; kamu menatap plafon. Pada "Di rumah": layar terbelah. Kiri kos sunyi; kanan rumah dengan sembilan wadah dan Ibu menggeser ember. |
| 8 | Tiap gajian, kamu kirim uang. Tiap hujan, Ibu kirim VN. Isinya cuma hujan. | RITUAL · JAM mulai (tanam) | Layar HP: "Transfer berhasil" (tanpa angka). Bubble pesan suara dari "Ibu · 0:14". Kamu mendengarkan dengan earphone; jari ikut menghitung. |
| 9 | Kamu yang ngitung. Sembilan. Tujuh. [jeda 0.4s] Delapan, gentengnya pecah lagi. [jeda 0.4s] Empat. | KEMAJUAN + KEMUNDURAN | Angka besar di teks layar mengikuti narasi. Di rumah: tukang memasang genteng, Ibu memegangi tangga; angin, satu genteng pecah, satu wadah kembali; lalu wadah berkurang. |
| 10 | Kamu belum kaya. Tapi tahun ketujuh, tinggal si gelas cempreng. | JUJUR + JAM: tinggal satu | Kos yang sama, tujuh tahun kemudian (kamu ±25, sendok di meja). Di rumah: hanya gelas di atas lemari yang tersisa. |
| 11 | Malam itu hujan deres. VN dari Ibu nggak datang-datang. | KETEGANGAN | Jendela kos, hujan deras. Kamu memegang HP; jam di layar 23.10 → 00.30, chat Ibu kosong. |
| 12 | Jam satu, akhirnya masuk. Dua belas detik. | AMBANG | Bubble pesan suara "Ibu · 0:12" masuk. Jarimu menekan play. |
| 13 | [MUSIK BERHENTI · pesan suara diputar: hujan di genteng · HENING NARASI 3s] | **TEN** (jawaban lewat bunyi) | Audio: hujan merata di genteng. Tanpa tetes, tanpa "ting". Visual rumah Ibu, biru gelap: lantai kering, wadah tertumpuk di pojok, gelas terbalik di atas lemari, Ibu tidur berselimut. Detail tonton ulang: ember merah di teras kini berisi tanaman cabai. Caption: "[suara hujan]". |
| 14 | Gelasnya nggak bunyi. | JAWAB (menuai #2 dan #10) | Close-up gelas terbalik, kering. |
| 15 | Terus Ibu ngetik: maaf, ketiduran. | REVEAL kecil (Ibu tidur saat hujan) | Teks chat dari Ibu: "maaf, ketiduran". Ditahan ≥ 1,5 dtk. |
| 16 | Kos-kosanmu masih sepi. Bedanya… malam ini kamu juga bisa tidur. | PAYOFF (menuai #7, "juga" ↔ #15) | Kamu berbaring, HP di dada; pesan suara masih berputar pelan; hujan di jendela; sendok di meja. Mata terpejam. Tahan 1,5 dtk. Fade. |

**Jumlah kata:** 139.

**Estimasi durasi:**
- pada 1,75 kata/dtk: 79,4 dtk;
- tambah tag jeda 1,4 dtk + pesan suara/hening ±3,5 dtk + tahan akhir 1,5 dtk;
- total **±86 dtk**. Pada 2,0 kata/dtk: ±76 dtk.
- **Rentang: ±76–86 dtk.** Versi lama: 175 dtk.

**Catatan suara:**
- Melodi tujuh nada di dtk 0–3 adalah **hook audio** sekaligus tanam.
- Pesan suara di #13 harus memakai suasana hujan yang sama dengan #1, minus semua tetes. Penonton yang ingat melodinya
  akan "mendengar" ketiadaannya.
- Tanpa jumpscare. Musik berhenti diganti suara hujan saja; tidak ada low hit keras.

## 11. QC ringkas (modul 14)
| Uji | Hasil |
|---|---|
| T1 cerita ulang | "Kamu besar di rumah yang hujannya bernada, kerja jauh tujuh tahun, sampai pesan suara hujan dari Ibu nggak ada nadanya lagi, dan kamu akhirnya bisa tidur." Lulus. |
| T2 | −11,5 %. Setiap baris v2 punya fungsi. |
| T3 | Setiap ketukan tersambung ke taruhan (atap → Ibu → tidurmu). |
| T4 | Twist ringan ("maaf, ketiduran") punya ≥ 2 tanam (b6 Ibu sendirian bersama nada; b8 ritual pesan suara tiap hujan) ✔ · tidak ada aturan baru ✔ · tidak ada kebetulan penyelamat (atap beres karena tujuh tahun usaha) ✔ · tidak dijelaskan ulang ✔ |
| T5 | Lembar fakta §6 konsisten; angka ditulis kata. |
| T6 | Tabel §7. Cliffhanger palsu v1 dibuang. |
| T7 | Nol moral, nol motivasi, nol nasihat keuangan, nol CTA dibacakan. Lelucon terakhir (bantal, ±dtk 25) jauh dari puncak (≥ 35 dtk). |
| T8 | Tidak ada pola generik yang ditemukan. Anafora "Tiap…, tiap…" di b8 sengaja dan hanya dua item. |
| T9 | Rawan TTS: "VN" (uji), "SMA". Tidak ada kalimat dua napas. |
| T10 | Hook, ten, dan payoff lolos uji bisu **dengan syarat** caption "[suara hujan]" dan close-up gelas kering terbaca. |
| T11 | Bersih. Tidak menertawakan orang miskin, tanpa agama, tanpa instansi nyata. |

---

## 12. Langkah 7 · Skor (`engine/scoring.md`)

**v1 (157 kata)**
```
| Hook | Orig | Penasaran | Jelas | Konflik | Eskalasi | Emosi | Twist | Payoff | Ulang | Visual | Indonesia | Overall |
| 7 | 8 (b1, b13) | 7 | 8 (b1, b4, b14) | 6 | 7 | 8 (b6, b13, b15) | 6 | 6 | 7 | 9 (b1, b13) | 9 (b6, b8, b15) | 7,3 · terendah 6 |
```
Kelemahan terbesar v1:
- pertanyaan utama terlambat (±dtk 19);
- ending tidak menuai tanam;
- cliffhanger palsu (telepon tidak diangkat).

**Overall < 8 → revisi.**

**v2 (139 kata)**
```
| Hook | Orig | Penasaran | Jelas | Konflik | Eskalasi | Emosi | Twist | Payoff | Ulang | Visual | Indonesia | Overall |
| 8 (b1 + melodi frame 0) | 8 (b1, b13) | 8 (b3→b14; b2→b10→b14; b11→b15) | 8 (b1, b3, b14) | 7 | 8 (b5→b6→b7→b9→b10–b11) | 8 (b4, b6, b13–b15) | 7 | 8 (b16 ↔ b7; "juga" ↔ b15) | 8 (b2, b13) | 9 (b1, b13–b14) | 9 (b6–b8, b15) | 8,0 · terendah 7 |
```
Bukti singkat untuk nilai ≥ 8:
- **Hook:** gambar ganjil yang bersuara (melodi tetes) + kalimat 6 kata yang menambah "rumahmu".
- **Orisinalitas:** bocor sebagai musik, dan keberhasilan sebagai bunyi yang hilang. Belum pernah ada di channel; jauh
  dari pola "rags to riches".
- **Penasaran:** tiga loop, semuanya dibayar.
- **Jelas:** satu keinginan (b3), jawaban satu kalimat (b14).
- **Eskalasi:** bantal → Ibu sendirian → rasa bersalah → kemunduran → nada terakhir dan pesan suara telat.
- **Emosi:** malu (b4), Ibu sendirian (b6), hening (b13), "maaf, ketiduran" (b15).
- **Payoff:** kalimat terakhir menuai b7 dan menyambung ke Ibu.
- **Ulang:** melodi awal vs pesan suara sunyi; gelas; ember jadi pot cabai; sendok.
- **Visual:** orkestra wadah, layar terbelah, gelas terbalik.
- **Indonesia:** kos-kosan, terminal, gajian, pesan suara, genteng pecah, "maaf, ketiduran".

**Konflik tetap 7:** lawannya keadaan, dan usaha "kamu" terjadi di luar layar.
**Twist tetap 7:** "maaf, ketiduran" adalah tafsir ulang yang adil tapi kecil. Ini kishōtenketsu, bukan cerita twist.

**Kelemahan terbesar:**
- "Kamu" tidak bertindak di layar saat puncak; kemenangannya terjadi di rumah Ibu dan diterima lewat HP.
- Penonton tanpa suara kehilangan setengah dari payoff.

**Perbaikan yang disarankan:**
- Uji bisu wajib setelah render (gelas kering + caption harus cukup).
- Kalau user ingin konflik lebih aktif, satu opsi: di b10, kamu pulang sekali dan naik ke genteng memasang genteng
  terakhir, lalu kembali ke kota. Harganya: ketegangan "pesan suara jarak jauh" melemah. Jangan diubah tanpa keputusan
  user.

---

## 13. Langkah 8 · Paket untuk user (G4)

### Naskah final (salin)
```
N1  (pelan, hangat)   Hujan di rumahmu punya tujuh nada.
N2  (ringan)          Ember paling rendah. Gelas di atas lemari, paling cempreng.
N3  (pelan)           Satu malam aja, kamu pengen hujan yang nggak ada lagunya.
N4  (datar)           Musim hujan, kamu nggak pernah ngajak teman ke rumah.
N5  (ringan→datar)    Umur lima belas, nadanya jadi sembilan. Yang baru, pas di bantalmu.
N6  (pelan)           Lulus SMA, kamu kerja ke kota. Ibu pulang sendirian… sama sembilan nada.
N7  (pelan)           Kos-kosanmu nggak bocor. Malam pertama, kamu nggak bisa tidur. Terlalu sepi. [jeda 0.6s] Di rumah, lagi hujan.
N8  (hangat)          Tiap gajian, kamu kirim uang. Tiap hujan, Ibu kirim VN. Isinya cuma hujan.
N9  (menghitung)      Kamu yang ngitung. Sembilan. Tujuh. [jeda 0.4s] Delapan, gentengnya pecah lagi. [jeda 0.4s] Empat.
N10 (datar)           Kamu belum kaya. Tapi tahun ketujuh, tinggal si gelas cempreng.
N11 (melambat)        Malam itu hujan deres. VN dari Ibu nggak datang-datang.
N12 (pelan)           Jam satu, akhirnya masuk. Dua belas detik.
--  [MUSIK BERHENTI · pesan suara diputar: hujan di genteng, tanpa tetes · HENING NARASI 3s]
N13 (pelan)           Gelasnya nggak bunyi.
N14 (hangat)          Terus Ibu ngetik: maaf, ketiduran.
N15 (melambat)        Kos-kosanmu masih sepi. Bedanya… malam ini kamu juga bisa tidur.
```
139 kata · estimasi ±76–86 dtk · tanpa CTA dibacakan. Teks layar "maaf, ketiduran" ditahan ≥ 1,5 dtk.

### Tiga titik yang paling diragukan
1. **Payoff bertumpu pada bunyi.**
   - Penonton yang menggulir tanpa suara hanya mendapat caption "[suara hujan]" dan gelas kering.
   - Perlu uji bisu di render. Kalau gagal, gelas terbalik harus jadi shot penuh, bukan detail latar.
2. **"Maaf, ketiduran" bisa terlewat maknanya** (Ibu tidur nyenyak waktu hujan untuk pertama kali).
   - Menambah "Pertama kalinya, pas hujan." membuat semua orang paham, tapi itu menjelaskan twist dua kali (T4.6).
   - Pilihan selera di G4.
3. **Uang dan agensi.**
   - "Tiap gajian, kamu kirim uang" jujur (atap butuh uang), tapi apakah terasa seperti "sukses = transfer"?
   - Sebaliknya, kalau dihapus, ceritanya jadi bohong.
   - Terkait: "kamu" tidak bertindak di layar saat puncak, dan Panitia tidak muncul sama sekali. Apakah itu masih
     "rasa channel"?

### Tiga opsi judul (bentuk berbeda)
1. **Pernyataan situasi:** "Kamu Lahir di Rumah yang Hujannya Punya Tujuh Nada"
2. **Pertanyaan** (jawabannya ada di cerita): "Kenapa Kamu Nggak Pernah Ngajak Teman ke Rumah Pas Musim Hujan?"
3. **Kontradiksi:** "Kos-kosanmu Nggak Bocor. Kamu Malah Nggak Bisa Tidur."

Tidak ada judul yang memuat kata "miskin" atau slogan premis. Maknanya harus terasa dari cerita (brief). Twist
(pesan suara sunyi, "ketiduran") tidak bocor.

### Konsep cover (D-062)
- **Shot:** frame #1. Kamu kecil memimpin tujuh wadah dengan sendok; tetes berkilau; gelas di atas lemari dilingkari
  kuning (`circle`).
- **Teks:** `HUJAN DI RUMAHMU` / `PUNYA *7 NADA*`.
- **Stiker:** `TEMAN NGGAK PERNAH DIAJAK`.
- **Jujur:** semua ada di video. Puncaknya (rumah sunyi, Ibu tidur) tidak ditampilkan. Tidak ada kata "miskin" di cover
  supaya tidak menempelkan stigma.

### Dibanding versi lama (Ep10)
| Aspek | Ep10 | F2 v2 |
|---|---|---|
| Kata / durasi | 325 kata / 175 dtk (nyata) | 139 kata / ±76–86 dtk (estimasi) |
| Hook | orang ketiga, diumumkan; "kamu" di dtk 6–10 | gambar + bunyi ganjil; "rumahmu" di kata ketiga |
| Kemiskinan | daftar penderitaan (atap, dinding, uang belanja, mainan…) | satu detail (bocor), digarap jadi motif |
| Perjalanan | montase "gagal… coba lagi" | hitung mundur nada yang lambat dan sempat mundur |
| Harga | tidak ada | pergi; Ibu sendirian; rasa bersalah |
| Hasil | rumah untuk Ibu + sekolah adik (fantasi) | "Kamu belum kaya." Atapnya beres. Ibu dan kamu bisa tidur. |
| Moral / CTA | 3× + CTA dibacakan | nol |
| Panitia | surat takdir + petugas mencap | nol (H-04) |
| Struktur | daftar kronologis tanpa pertanyaan | kishōtenketsu + satu jam; 3 loop dibayar |

### Catatan untuk `learning/` (setelah terbit; bukan aturan)
- Uji apakah cerita emosional **tanpa** "tergantikan/ditinggal" dan **tanpa** fakta nyata bisa bertahan (H-03, H-05
  sebagai pembanding).
- Catat tingkat campur tangan user. Konfirmasi juga status Ep10 ("naskah user" vs. "rendah?") supaya H-01 tidak dibaca
  keliru.
- Kalau ada data "stayed to watch": bandingkan hook audio (melodi tetes) dengan hook kalimat.
