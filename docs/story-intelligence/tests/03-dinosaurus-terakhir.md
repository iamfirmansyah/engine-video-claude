# Uji sistem 03 · "Dinosaurus Terakhir" (membangun ulang Meteor v4)

> **Tanggal:** 2026-11-26 · **Status:** draf terbaik untuk **G4**. Belum dikunci user, VO belum dibuat.
> **Konsep dari brief:** "What if you were the last dinosaur?" (membangun ulang hit kedua kita, 1,1 rb view).
> **Bahan lama:** `docs/fase2/riset-narasi-2026-11-25.md` §4, `episodes/02-meteor-v4/episode.json` (teks VO final),
> `.claude/skills/story-research/references/lessons-from-our-episodes.md`, `docs/publish/performa.md`.
>
> **Modul yang dibaca (Langkah 0):** 05 hook · 08 emosi · 09 twist · 11 audiens Indonesia · 13 narasi & tempo ·
> 14 QC (penuh) · 04 struktur (penuh) · 02 psikologi audiens (§2, §4) · 07 konflik (TL;DR–§4.5) · 06 karakter (§F
> protagonis non-manusia) · 10 komedi (§A–F) · `engine/story-director.md` · `engine/scoring.md` ·
> `learning/hypotheses.md`.
> **Hipotesis yang dipakai (bukan aturan):** H-01 (polesan user di G4 penting), H-03 (POV ditinggal/sendirian),
> H-04 (lore tipis), H-05 (ending fakta nyata yang mengubah arti).

---

## 0. Ringkasan
- **Pendekatan terpilih:** A-2 "Bukan yang terakhir". Mesin **Existential** + bumbu **Dark Comedy**. Struktur: **misteri
  tertutup dengan petunjuk di tempat terang** + bookend gambar (frame 0 ↔ akhir). Busur emosi: *Man in a hole*.
- **Premis 1 kalimat:** T-rex terakhir di Bumi berkeliling mencari sesamanya, lalu memberi makan burung-burung kecil
  yang hampir dia makan, tanpa tahu mereka juga dinosaurus.
- **Skor final (v2):** **8,0** · terendah 7 (orisinalitas, twist). Kelemahan terbesar: penonton yang sudah tahu
  "burung = dinosaurus" bisa menebak twist lebih awal.

---

## 1. Analisis versi lama (Meteor v4, teks VO di `episode.json`)

**Data:** 1,1 rb view, judul "Kamu Jadi Dinosaurus di Hari Terakhir Dinosaurus". Campur tangan user tinggi, 4 revisi.
User: "dino tadi keren", lalu dijadikan acuan [TERVERIFIKASI: performa.md, lessons].

### Yang membuatnya bekerja (DIPERTAHANKAN)
| # | Unsur | Bukti di versi lama | Kenapa bekerja |
|---|---|---|---|
| K1 | Satu pertanyaan utama ≤ dtk 8 | S03: "ini hari terakhir dinosaurus… Dan cuma kamu yang tahu." | celah jelas, ironi dramatik (modul 05 tipe J) |
| K2 | Taruhan global dipaku ke satu wajah | S04: "Raksasa paling baik yang pernah ada." | kepunahan terasa lewat satu teman (modul 07 P2) |
| K3 | Lelucon ditanam lalu dituai | S04 "Padahal kamu karnivora." → S14 burung | pola tanam-tuai yang disukai user (lessons #2) |
| K4 | Ending = fakta nyata yang mengubah arti | S14: burung dari dinosaurus | H-05; fakta = twist yang adil otomatis (modul 09 §7.4) |
| K5 | Ending menunjuk ke dunia penonton | "kalau pagi ini ada burung di jendelamu… itu kamu." | "kamu" penonton = "kamu" cerita, rasa hangat |
| K6 | Hook visual signature (stempel) + judul pernyataan situasi | S01 + judul | sinyal brand, pernyataan situasi (H-02 tetap hipotesis) |

### Yang lemah (DIPERBAIKI)
| # | Masalah | Bukti | Aturan/riset yang dilanggar |
|---|---|---|---|
| W1 | dtk 1–6 habis untuk kalimat aturan Panitia; premis diumumkan | S02 "Setiap hari, Panitia Hari Kiamat membagikan satu takdir…" | lessons #7, H-04 |
| W2 | Twist datang dari luar: surat "tertukar" muncul di dtk 38 tanpa tanam | S07 Darto: "Surat tugasmu tertukar." | modul 09 P3 fair play, deus ex machina (P1) |
| W3 | Butuh suara kedua (Darto 3×) | S07, S13, S15 | aturan satu narator (D-082) |
| W4 | "Kamu" pasif sampai dtk ±47: tahu kiamat, tapi cuma ragu | S05 | lessons #3 |
| W5 | Logika kabur + fakta kurang tepat: kamu dino → meteor → "itu kamu" burung; "lahirlah burung" seolah burung baru muncul sesudah kepunahan | S08, S14 | modul 14 T5; burung sudah ada sebelum kepunahan, sebagian **selamat** (NHM) |
| W6 | Lelucon/lore tepat setelah puncak + CTA di akhir | S13 "Prosesnya… agak lama", S15 CTA | lessons #5–#6, modul 10 §F |
| W7 | Template "kamu jadi X" | S03 "Kamu jadi dinosaurus." | lessons #8, D-053 |

**Kesimpulan:** inti yang terbukti adalah **sendirian di ujung zaman + satu ikatan kecil + lelucon "karnivora" yang
dituai + fakta burung yang hangat dan menunjuk ke rumah penonton**. Yang dibuang: lore pembuka, twist administratif,
suara Darto, CTA.

---

## 2. Langkah 1 · Evaluasi ide ("kamu dinosaurus terakhir")
| # | Uji | Jawaban | Alasan / tambalan |
|---|---|---|---|
| 1 | Menarik tanpa lore | **ya** | "Kamu T-rex terakhir di Bumi" bisa diucapkan teman ke teman. |
| 2 | Paham ≤ 3 dtk | **ya** | T-rex sendirian di padang abu + "Kiamat dinosaurus udah lewat. Kamu ketinggalan rombongan." |
| 3 | Kail emosi | **ya** | ditinggal/sendirian (H-03) + "nyari satu lagi yang kayak kamu". |
| 4 | Visual / cover | **ya** | T-rex chibi bersyal merah di "salju" abu, burung bulat tidur di kepalanya. |
| 5 | Muat 60–120 dtk | **ya** | satu tokoh, satu tempat, satu pilihan. |
| 6 | Potensi naratif | **lemah** | "Yang terakhir" gampang jadi jalan-jalan sedih tanpa kejadian. **Tambalan:** harapan palsu (jejak), godaan lapar (karnivora), pilihan memberi makan, reveal kekerabatan. |

Hasil: 0 "tidak", 1 "lemah" (ditambal). Ide lanjut.

---

## 3. Tiga pendekatan yang benar-benar berbeda

**A-1 · "Saksi jadi pelaku" (Meteor v5).** Kamu dinosaurus kecil dengan satu teman raksasa. Tiap malam ada bintang baru
yang makin besar. Twist: kamu meteornya. Pilihan: menyala seterang-terangnya. Ending: burung.
Mesin Plot Twist + Emotional · struktur tanya → taruhan → belok → pilihan → jawab (sama dengan v4) · busur Cinderella.

**A-2 · "Bukan yang terakhir".** Sesudah tumbukan, kamu T-rex terakhir. Kamu mencari sesama, menemukan harapan palsu
(jejakmu sendiri), lalu memilih tidak memakan burung-burung kecil yang menempel padamu dan malah menggali biji untuk
mereka. Reveal: mereka dinosaurus, dan mereka yang selamat sampai jemuranmu.
Mesin Existential + Dark Comedy · struktur misteri tertutup (petunjuk di tempat terang) + bookend gambar · busur
*Man in a hole*.

**A-3 · "Dinosaurus di kandang belakang".** Kamu ayam kampung yang baru tahu kamu dinosaurus. Kamu mencoba merebut
kembali kejayaan (mengaum → "kukuruyuk", menantang kucing), lalu ending ironis yang gelap.
Mesin Absurd POV + Satire ringan · struktur eskalasi aturan (tiap usaha membuktikan diri gagal lebih besar) · busur
Icarus.

### Perbandingan hook & mekanisme
| | A-1 Saksi jadi pelaku | **A-2 Bukan yang terakhir** | A-3 Kandang belakang |
|---|---|---|---|
| Frame pertama | dua dinosaurus rebahan; satu "bintang" baru yang terlalu terang | stempel **SISA: 1** → kamera mundur: T-rex sendirian di abu, burung bulat tidur di kepalanya | ayam kampung bersyal merah menatap poster T-rex di dinding warung |
| Kalimat pertama | "Bintang baru itu makin gede tiap malam." | "Kiamat dinosaurus udah lewat. Kamu ketinggalan rombongan." | "Kamu dinosaurus. Tadi pagi kamu dikejar kucing." |
| Tipe hook (modul 05) | H gambar ganjil + J ironi | A premis absurd + C kontradiksi (SISA: 1 vs burung di kepala) | A premis absurd |
| Mekanisme emosi | ironi dramatik → rasa bersalah → pilihan lembut → fakta hangat | sepi → harapan palsu runtuh → belas kasih yang mahal → **ikatan terungkap** (kama muta) → hangat | benign violation, ego dikempiskan → tawa getir |
| Rasa akhir | haru-hangat | hangat (pahit-manis) | getir-lucu |
| Pakai inti lama | hampir semua | K1–K6 (dengan bentuk baru) | hanya fakta burung |
| Risiko utama | duplikat video yang masih tayang; twist butuh "surat tertukar" atau transformasi ajaib | twist bisa ditebak penonton yang tahu burung = dinosaurus | menertawakan korban (ayam disembelih) + kematian tokoh sebagai punchline; fakta "ayam = T-rex" sudah jadi meme |

### Putusan: **A-2**
- **Kenapa A-2 menang:** satu-satunya yang menjawab konsep "dinosaurus **terakhir**" secara harfiah. Ia mempertahankan
  semua inti lama (K1–K6) dalam bentuk baru, dan twist-nya lahir dari fakta yang ditanam **di tempat terang**: burung di
  kepala sejak frame 0. Tidak perlu aturan Panitia baru. "Kamu" membayar harga lewat pilihannya sendiri.
- **Kenapa A-1 kalah:** kerangka dan twist-nya sama dengan Meteor v4 yang masih tayang (risiko konten berulang dan
  saling makan penonton). Twist "kamu meteornya" hanya bisa terjadi lewat pertukaran surat (curang) atau transformasi
  yang tidak ditanam. Ia juga tidak menjawab "yang terakhir".
- **Kenapa A-3 kalah:** membuang inti emosional yang terbukti (H-03, H-05). Ending-nya bergantung pada ayam yang akan
  dimasak: menertawakan korban dan kematian tokoh sebagai punchline (policy: kematian hanya sebagai urusan abstrak).
  Fakta "ayam keturunan dinosaurus" juga sudah jenuh sebagai meme. Satu barisnya disimpan di log darling.

---

## 4. Langkah 2 · Mesin & struktur
- **Mesin utama: Existential.** Pertanyaan besar ("apa aku benar-benar yang terakhir?") dijawab lewat satu benda kecil:
  burung yang tidur di kepalamu.
- **Bumbu: Dark Comedy**, hanya di babak awal: "ketinggalan rombongan", rantai makanan "ya, tinggal kamu", "mereka
  kelihatan enak", jejakmu sendiri. Lelucon terakhir di dtk ±42, sekitar 16 dtk sebelum puncak (modul 08 §4.6).
- **Kenapa bukan Emotional Tragedy:** tragedi akan berpusat pada akhir hidup si T-rex. Itu berisiko melodrama dan
  melanggar policy (kematian harus abstrak). Rasa dominan yang kita mau adalah *ikatan yang terungkap*, bukan
  kehilangan.
- **Kenapa bukan Plot Twist (mesin v4):** twist-nya fakta yang banyak orang tahu. Nilainya ada pada **tafsir ulang**
  (modul 09 P5), bukan kejutan. Kalau dijual sebagai kejutan, cerita gagal bagi penonton yang sudah tahu.
- **Struktur:** misteri tertutup (kejanggalan → petunjuk → tebakan salah yang wajar → jawaban adil) dengan **petunjuk
  di tempat terang** (Tobin, modul 09 P2) dan bookend gambar (frame 0 diulang di akhir dengan arti baru).
  **Sengaja beda dari konsep B** (Voyager memakai eskalasi aturan + twist berantai).

---

## 5. Langkah 3 · Arsitektur
| Butir | Isi |
|---|---|
| Premis sentral | T-rex terakhir mencari sesamanya, tanpa sadar satu sesama tidur di kepalanya setiap malam. |
| Tokoh utama | "Kamu" = T-rex chibi, mata besar, syal merah, tangan pendek. |
| Motivasi | **Want:** ketemu satu lagi yang kayak kamu. **Need:** melihat bahwa keluarga tidak harus berwujud sama, lalu menjaga yang kecil. |
| Konflik | Dunia baru tidak muat untuk tubuhmu. Kamu lapar, dan satu-satunya makanan adalah yang menemanimu. |
| Taruhan (≤ 8 dtk) | "SISA: 1" + "Kamu ketinggalan rombongan" (dtk 0–4): kamu sendirian di ujung zaman. |
| Eskalasi | (1) rantai makanan: kamu urutan berikutnya → (2) harapan palsu: jejakmu sendiri → (3) kamu tidak muat dan lapar → (4) godaan: makan mereka atau tidak. |
| Curiosity gap | "Benar kamu yang terakhir? ('Katanya')". Dibuka dtk 4–13, dijawab dtk ±76 (b17) dan ditutup dtk ±90 (b19). |
| Pivot | dtk ±42–48 (b10): "dunia yang baru cuma muat buat yang kecil". **Tanam twist:** burung di kepala (frame 0, b7, b15), "makhluk kecil berbulu… doyannya biji" (b6), "kamu karnivora" (b7), "SISA: 1… Katanya" (b1, b3). |
| Payoff emosional | **hangat** (pahit-manis): kamu tidak selamat, tapi yang kamu jaga selamat dan ternyata keluargamu. |
| Ending | Gambar frame 0 diulang: "Kamu nyari keluargamu ke mana-mana. Padahal dari awal, dia tidur di kepalamu." |

**Kartu dunia (modul 10 §C, versi singkat):** aturan = setelah tumbukan, langit gelap dan hanya yang kecil yang muat;
penegak = alam (bukan Panitia); biaya = makanan habis; batas = tubuh besar tidak bisa bersembunyi atau makan biji.
Panitia hanya muncul sebagai **satu formulir di layar** (SISA: 1 → RALAT), tanpa kalimat lore (H-04).

---

## 6. Langkah 4 · Desain retensi (berdasarkan naskah v2)
| # | Detik | Kejadian (yang terlihat) | Pertanyaan terbuka | Info baru | Tegangan |
|---|---|---|---|---|---|
| 1 | 0–4,5 | stempel SISA: 1 → kamera mundur: T-rex sendirian di padang abu, burung bulat tidur di kepalanya | Rombongan apa? Kenapa sendirian? | kiamat dinosaurus sudah lewat; kamu tertinggal | 4 |
| 2 | 4,5–13 | close-up; burung di kepala menguap; kamu mulai berjalan | Benar kamu yang terakhir? ("Katanya") | T-rex, "terakhir" menurut laporan; keinginan: cari sesama | 4 |
| 3 | 13–21,5 | montase: matahari samar → tumbuhan layu → sarang kosong → kamu menunjuk dada sendiri | Berapa lama kamu bertahan? | kenapa tinggal kamu; kamu urutan berikutnya | 3 |
| 4 | 21,5–34 | kawanan burung kecil; kamu ngiler; satu tidur di kepalamu sambil menarik benang syal | Bakal kamu makan? | ada makhluk lain (kecil, pemakan biji); kamu lapar; ikatan mulai | 3 |
| 5 | 34–42 | jejak raksasa! kamu lari → kamera naik: jejak itu melingkar, jejakmu sendiri | Ada T-rex lain? → tidak | harapan palsu runtuh | 4 |
| 6 | 42–53 | ribuan jejak kecil, satu jejak besar; kamu terduduk; burung mematuk abu yang kosong | Terus kamu gimana? | dunia baru hanya untuk yang kecil; kamu tidak muat; lapar | 4 |
| 7 | 53–58 | mulutmu turun ke burung di kepala; burung menatap; **hening 2 dtk** | Dimakan? | pilihan dibuka (harga) | 5 |
| 8 | 58–65,5 | kaki raksasa mengorek abu; tanah; biji; kawanan menyerbu | Apa harganya buatmu? | pilihanmu: memberi makan | 4 |
| 9 | 65,5–75,5 | malam; kamu diam; burung tidur di kepala; **hening 3 dtk**; white flash | Apa yang tersisa? | kebaikan kecil (**jeda napas sebelum puncak**) | 3 |
| 10 | 75,5–83 | stempel RALAT: "TERSISA: 1" → "11.000+ JENIS"; montase burung modern | — (pertanyaan utama terjawab) | burung = dinosaurus yang selamat | 5 |
| 11 | 83–87,5 | jemuran pagi; burung kecil berleher merah mematuk biji | Siapa dia buatmu? | dinosaurus itu ada di rumahmu | 4 |
| 12 | 87,5–95 | potong balik ke frame 0: kamu + burung di kepala, cahaya hangat menyorot burung | — | arti baru frame 0: keluarga yang kamu cari sudah ada sejak awal | 5 |

**Cek tabel**
- **Bosan:** tiap baris punya info baru. Baris 3 paling "eksposisi", tapi dibayar dengan punchline gelap di akhir.
- **Kurva:** 4-4-3-3-4-4-5-4-**3**-5-4-5. Naik secara umum, dengan satu jeda napas (baris 9) sebelum puncak.
  Lembah 3-3 di baris 3–4 adalah setup komedi (energi berbeda, bukan kosong).
- **Kalimat berikutnya (2 baris terlemah):**
  - Baris 3, alternatif: "Langit gelap dua tahun. Rantai makanan putus dari bawah. Dan kamu… di paling atas." Ditolak:
    lebih abstrak dan kurang bisa digambar daripada "Yang makan pemakan tumbuhan… ya, tinggal kamu."
  - Baris 4, alternatif: "Yang tersisa cuma makhluk kecil berbulu, seukuran kepalan tanganmu. Yang pendek itu." Ditolak:
    lelucon tangan pendek mencuri fokus dari tanam "biji".
- **Ending sepadan?** Ya. Kalimat terakhir menjawab keinginan di b4 dan mengubah arti frame 0. Hook tidak perlu diubah.
- **Cliffhanger palsu:** tidak ada. Harapan palsu (jejak) adalah kejadian nyata di cerita dan langsung dibayar.

**Buku besar loop (modul 05 §6.3)**
| Loop | Dibuka | Kalimat/visual | Dibayar | Pembayaran |
|---|---|---|---|---|
| utama | dtk 4,5–13 | "Katanya." + "nyari satu lagi yang kayak kamu" | dtk 75–95 | b17 (burung = dinosaurus) + b19 (dia di kepalamu sejak awal) |
| kecil 1 | dtk ±27 | "Mereka kelihatan enak." | dtk 53–65 | b12–b14: bisa, tapi kamu menggali biji |
| kecil 2 | dtk ±34 | "jejak raksasa. Masih baru!" | dtk ±40 | b9: jejakmu sendiri |
| kecil 3 (visual) | dtk 0 | SISA: 1 | dtk ±76 | stempel RALAT 11.000+ |
| kecil 4 (visual) | dtk 1–4 | burung di kepala | dtk ±90 | b19 |

---

## 7. Langkah 5 · Naskah v1 (draf pertama, apa adanya)
```
1  (teks) SISA: 1 + stempel
2  Kiamat dinosaurus udah lewat. Kamu ketinggalan.
3  Kamu T-rex. Dinosaurus terakhir di Bumi. Katanya.
4  Kamu cuma mau satu hal: nemu satu lagi yang kayak kamu.
5  Matahari ketutup abu, hampir dua tahun.
6  Tumbuhan berhenti tumbuh. Yang makan tumbuhan, hilang. Yang makan pemakan tumbuhan… ya, tinggal kamu.
7  Yang tersisa cuma makhluk kecil berbulu. Berisik. Doyannya biji.
8  Kamu karnivora. Dan mereka kelihatan… enak.
9  Tapi tiap kamu dekati, satu malah tidur di kepalamu. Sambil nyolong benang syalmu.
10 Berbulan-bulan kamu jalan. Nggak ketemu siapa-siapa. Yang ngikut cuma mereka.
11 Lalu kamu sadar: dunia yang baru cuma muat buat yang kecil.
12 Badanmu kebesaran. Perutmu kosong. Dan biji di atas abu udah habis.
13 Kamu bisa makan mereka. Gampang.
14 [jeda 2s]
15 Tapi kamu malah ngorek abu pakai kaki besarmu. Sampai ketemu tanah. Sampai ketemu biji.
16 Malamnya, yang kecil tidur di kepalamu kayak biasa. Kamu nggak gerak. Biar dia nggak bangun.
17 [jeda 3s]
18 Kamu nyari dinosaurus lain ke mana-mana. Padahal satu… tidur di kepalamu.
19 Burung itu dinosaurus. Keturunan pemakan daging, kayak kamu. Yang lolos.
20 Enam puluh enam juta tahun kemudian, masih ada sebelas ribu jenis.
21 Pagi ini, satu mampir ke jendelamu. Masih nyari biji.
```
**179 kata** → ±90–102 dtk bicara + 5 dtk jeda + 1 dtk pembuka = **±96–108 dtk** (terlalu dekat batas atas).

---

## 8. Langkah 6 · Edit tanpa ampun (modul 14, T1–T11 pada v1)
- **T1 cerita ulang:** lolos. "T-rex terakhir nyari sesamanya, ternyata burung kecil yang dia kasih makan itu dinosaurus
  juga."
- **T2 hapus baris:**
  - b10 ("Berbulan-bulan kamu jalan…") tidak menambah info baru selain waktu → ganti dengan kejadian.
  - b16 "Biar dia nggak bangun" menjelaskan gambar → potong.
  - b12 "Dan biji di atas abu udah habis" lebih kuat sebagai visual → potong.
- **T3 terus kenapa?** b10 gagal (montase sedih tanpa taruhan baru). **Eskalasi datar** di dtk 37–44.
- **T4 keadilan twist:**
  - Tanam ≥ 2: lolos (frame 0, b7, b9, b16).
  - **Gagal butir 6:** twist dijelaskan dua kali (b18 lalu b19).
  - **Fakta kurang tepat di b19:** "keturunan pemakan daging, kayak kamu" menyiratkan T-rex leluhur burung. Burung
    berevolusi dari theropoda pemakan daging (kelompok yang sama dengan T-rex), bukan dari T-rex.
- **T5 logika/fakta:**
  - b5 "ketutup abu": yang menutup matahari dalam model Bardeen dkk. adalah **jelaga/asap** kebakaran → "asap".
  - b20 angka tanpa makna: bilangan muncul sebelum arti.
- **T6 siapa-tahu-apa:** narator berhorizon retrospektif ("Katanya", "masih ada sebelas ribu jenis"). Konsisten, tidak
  berbohong. b3 menisbatkan klaim "terakhir" ke laporan.
- **T7 cringe/menggurui:** bersih. "Mereka kelihatan enak" = humor gelap tentang diri sendiri, bukan korban.
- **T8 jejak generik:** b4 "Kamu cuma mau satu hal:" pembuka pengumuman. b3–b4 dua kalimat berawalan "Kamu" berurutan
  (dengan b8 jadi pola). b11 "Lalu kamu sadar" = sambungan episodik ("lalu", bukan TAPI/MAKA).
- **T9 baca keras:** "T-rex" rawan dibaca TTS sebagai "te-reks" atau "ti-reks". Uji render; cadangan: "Tirex". Durasi
  terlalu panjang.
- **T10 visual & uji bisu:** b9 "nyolong benang syalmu" adalah tanam yang tidak pernah dituai secara verbal → jadikan
  tanam **visual** saja (dituai di b18 lewat leher merah). b21 ending lemah: tidak mengubah arti hook, tidak lolos uji
  "kalimat terakhir menancap".
- **T11 policy:** bersih. Tidak ada agama (catatan: hindari nama "burung gereja" di VO/teks). Tidak ada gore (sarang
  kosong, tanpa bangkai). Akhir hidup T-rex tidak ditampilkan.
- **Opening lemah?** Hook kuat, tapi "Kamu ketinggalan" bisa lebih lokal: **"ketinggalan rombongan"** (idiom bus/
  rombongan, ironi gelap: rombongannya sudah "berangkat").

### Diff v1 → v2
| v1 | Masalah | v2 |
|---|---|---|
| b2 "Kamu ketinggalan." | kurang lokal | "Kamu ketinggalan **rombongan**." |
| b4 "Kamu cuma mau satu hal: nemu…" | pengumuman; pola "Kamu…" | "**Jadi kamu jalan,** nyari satu lagi yang kayak kamu." (aksi + keinginan) |
| b5–b6 (20 kata) | "abu" kurang tepat | "Matahari ketutup **asap**. Tumbuhan mati. Yang makan tumbuhan, hilang. Yang makan pemakan tumbuhan… ya, tinggal kamu." (16) |
| b8–b9 | dua lelucon terpisah; tanam verbal tak dituai | digabung jadi b7; benang syal jadi tanam visual |
| b10 montase "berbulan-bulan" | eskalasi datar | **harapan palsu:** "Suatu hari, kamu nemu jejak raksasa. Masih baru!" [jeda 1s] "Jejakmu sendiri. Kamu muter-muter." |
| b11 "Lalu kamu sadar" | episodik | "**Di situ** kamu sadar…" (akibat dari jejak) |
| b12 (3 info) | padat | "Kamu nggak muat. Perutmu juga udah lama kosong." (gema "muat") |
| b16 "…Biar dia nggak bangun." | menjelaskan | "Kamu nggak gerak **sampai pagi**." |
| b18–b19 | twist dua kali + fakta tidak tepat | satu kalimat polos: "Dinosaurus belum punah. Masih ada lebih dari sebelas ribu jenis. Kita nyebutnya… burung." |
| b20–b21 | ending lemah | "Pagi ini, satu nangkring di **jemuranmu**. Nyari biji." + **bookend**: "Kamu nyari keluargamu ke mana-mana. [jeda 1s] Padahal dari awal, dia tidur di kepalamu." |

**Kata:** 179 → **159** (−11%, memenuhi target potong ≥ 10%).

---

## 9. Naskah v2 (final kandidat untuk G4)
| # | Narasi | Fungsi | Visual |
|---|---|---|---|
| b1 | *(teks layar, tidak dibacakan)* LAPORAN KEPUNAHAN · DINOSAURUS TERSISA: **1** | hook visual (signature, variasi D-019) | 0,0–1,0: formulir memenuhi layar, stempel jatuh (SFX pelan) |
| b2 | Kiamat dinosaurus udah lewat. Kamu ketinggalan rombongan. | hook verbal: situasi + ironi gelap | kamera mundur: formulir tertancap di pohon hangus; kamu (T-rex chibi, syal merah) sendirian di padang abu, abu turun seperti salju; **burung bulat tidur di kepalamu** (TANAM 1, tidak disorot) |
| b3 | Kamu T-rex. Dinosaurus terakhir di Bumi. Katanya. | premis + celah ("katanya" = TANAM 2) | close-up wajahmu; burung di kepala menguap (lelucon visual) |
| b4 | Jadi kamu jalan, nyari satu lagi yang kayak kamu. | keinginan + **pertanyaan utama** | kamu melangkah; satu-satunya jejak besar di abu |
| b5 | Matahari ketutup asap. Tumbuhan mati. Yang makan tumbuhan, hilang. Yang makan pemakan tumbuhan… ya, tinggal kamu. | aturan dunia (fakta) + taruhan (kamu berikutnya) + dark comedy | montase 4 shot: matahari samar → tumbuhan layu → sarang telur kosong → kamu menunjuk dada sendiri pakai tangan pendek |
| b6 | Yang tersisa cuma makhluk kecil berbulu. Berisik. Doyannya biji. | TANAM 3 (kecil, berbulu, pemakan biji) | kawanan burung kecil mematuk-matuk abu |
| b7 | Kamu karnivora. Mereka kelihatan enak. Tapi tiap kamu dekati, satu malah tidur di kepalamu. | TANAM 4 (karnivora) + konflik (lapar) + ikatan | kamu ngiler; burung menatap polos; satu terbang ke kepalamu, sambil **menarik seutas benang syal merah** (tanam visual) |
| b8 | Suatu hari, kamu nemu jejak raksasa. Masih baru! | harapan (loop kecil) | jejak besar segar; matamu berbinar; kamu lari |
| b9 | [jeda 1s] Jejakmu sendiri. Kamu muter-muter. | harapan palsu runtuh (lelucon terakhir, dtk ±42) | kamera naik: jejak itu membentuk lingkaran besar; kamu di tengahnya |
| b10 | Di situ kamu sadar: dunia yang baru cuma muat buat yang kecil. | **PIVOT** (fakta) | musik berhenti + low hit; dari atas: ribuan jejak kecil, satu jejak besar |
| b11 | Kamu nggak muat. Perutmu juga udah lama kosong. | taruhan puncak | kamu terduduk berat; burung kurus mematuk abu, nggak ketemu apa-apa |
| b12 | Kamu bisa makan mereka. Gampang. | pilihan dibuka (harga) | mulutmu turun pelan ke arah burung di kepala; burung itu menatap matamu |
| b13 | [jeda 2s] | hening | kamu menutup mulut; berdiri |
| b14 | Tapi kamu malah ngorek abu pakai kaki besarmu. Sampai ketemu tanah. Sampai ketemu biji. | **PILIHAN** (aksi, Investasi) | kaki raksasa mengorek; abu tersibak; tanah gelap; biji-biji; kawanan menyerbu |
| b15 | Malamnya, yang kecil tidur di kepalamu kayak biasa. Kamu nggak gerak sampai pagi. | kebaikan kecil (Harga: tubuhmu jadi sarang) | malam; kamu diam, napas pelan; burung tidur di kepala |
| b16 | [jeda 3s] | hening puncak (satu-satunya ≥ 3 dtk) | kamera mundur pelan: kalian kecil di padang abu; white flash 6 frame |
| b17 | Dinosaurus belum punah. Masih ada lebih dari sebelas ribu jenis. Kita nyebutnya… burung. | **TWIST** (satu kalimat polos; kata kunci di akhir) | stempel **RALAT**: "TERSISA: 1" dicoret → "11.000+ JENIS"; montase cepat burung modern |
| b18 | Pagi ini, satu nangkring di jemuranmu. Nyari biji. | bookend dunia penonton (gema K5) | jemuran rumah/kos pagi; burung kecil **berleher merah** mematuk biji di jepitan jemuran |
| b19 | Kamu nyari keluargamu ke mana-mana. [jeda 1s] Padahal dari awal, dia tidur di kepalamu. | **PAYOFF** (arti baru frame 0) | potong balik ke frame 0: kamu + burung di kepala; cahaya hangat menyorot burung; hitam. CTA (opsional) hanya teks di kartu penutup |

**Jumlah kata:** 159 (dihitung otomatis; kata ulang bertanda hubung = 1).
**Estimasi durasi:** 159 ÷ 1,75–2,0 = 80–91 dtk bicara + 7 dtk jeda tertulis + 1 dtk pembuka = **±88–99 dtk**.
Pivot di dtk ±42–48 dan twist di dtk ±76 sesuai peta 90 dtk (modul 09 §4.3).

**Lembar fakta dunia (T5):** SISA: 1 (b1) → RALAT 11.000+ (b17) · "kamu" = T-rex karnivora, besar, bersyal merah ·
burung = kecil, berbulu, pemakan biji, tidur di kepalamu (b2, b7, b15, b19) · waktu: sesudah tumbukan, langit gelap
(b5) → pagi masa kini (b18) · benang merah: ditarik di b7, muncul sebagai leher merah di b18.

**T6 (siapa tahu apa):** penonton yang paham sains bisa tahu sejak frame 0 (burung = dinosaurus) bahwa "kamu" keliru.
Itu ironi dramatik (suspense ala Hitchcock), bukan kejutan. Penonton awam tahu bersamaan dengan narator di b17.
"Kamu" tidak pernah tahu. Narator tidak berbohong: klaim "terakhir" dinisbatkan ke laporan ("Katanya").

---

## 10. Langkah 7 · Skor (`engine/scoring.md`)

**v1**
| Hook | Orig | Penasaran | Jelas | Konflik | Eskalasi | Emosi | Twist | Payoff | Ulang | Visual | Indonesia | Overall |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 8 (b1–b2) | 6 | 7 | 8 (b2–b4, b18) | 7 | 6 | 7 | 6 | 6 | 7 | 8 (b2, b15) | 6 | **6,8** · terendah 6 |

Kelemahan terbesar v1: eskalasi tengah datar (b10) dan ending yang tidak mengubah arti (b21); twist dijelaskan dua kali.

**v2**
| Hook | Orig | Penasaran | Jelas | Konflik | Eskalasi | Emosi | Twist | Payoff | Ulang | Visual | Indonesia | Overall |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 8 (b1–b2) | 7 | 8 (b3, b4 → b17) | 9 (b2–b4, b17) | 8 (b7, b11–b14) | 8 (b5 → b8–b9 → b10–b11 → b12–b14) | 8 (b13–b16) | 7 | 8 (b19) | 8 (b1/b17, b2/b19, b3) | 9 (b2, b9, b14, b18) | 8 (b2, b5, b18) | **8,0** · terendah 7 |

Bukti nilai ≥ 8:
- **Hook (b1–b2):** stempel SISA: 1 + T-rex sendirian; kalimat 7 kata dengan ironi lokal "ketinggalan rombongan".
- **Penasaran (b3, b4 → b17):** "Katanya" membuka keraguan atas laporan; keinginan "nyari satu lagi" menahan sampai
  b17.
- **Jelas (b2–b4, b17):** situasi paham dalam 8 dtk tanpa lore; twist satu kalimat polos.
- **Konflik (b7, b11–b14):** lapar vs. yang menemanimu; "Kamu bisa makan mereka. Gampang." lalu pilihan.
- **Eskalasi (b5 → b14):** kamu urutan berikutnya → harapan palsu runtuh → tidak muat + lapar → godaan → pilihan.
  Tiap anak tangga lebih personal.
- **Emosi (b13–b16):** hening 2 dtk di depan mulut yang terbuka, kaki yang menggali, diam sampai pagi. Emosi tidak
  diumumkan.
- **Payoff (b19):** menjawab keinginan b4 dan mengubah arti frame 0.
- **Ulang (b1/b17, b2/b19, b3):** tontonan kedua melihat burung di kepala sejak detik 1, "Katanya", dan formulir yang
  salah.
- **Visual (b2, b9, b14, b18):** cover kuat; jejak melingkar; kaki penggali; jemuran.
- **Indonesia (b2, b5, b18):** "ketinggalan rombongan", "ya, tinggal kamu", "jemuranmu", "Kita nyebutnya… burung".
  Bahasa lisan tanpa slang tempelan.

Nilai 7 (tanpa bukti ≥ 8, jujur):
- **Orisinalitas 7:** "dinosaurus terakhir" + "burung = dinosaurus" adalah pasangan yang sudah sering dipakai video
  fakta. Sudut barunya (pemangsa yang memberi makan calon mangsanya, jejak sendiri) menolong, tapi premisnya tetap
  dikenal.
- **Twist 7:** adil (4 tanam, 3 lapis) dan mengubah arti hook, tapi **mudah ditebak** oleh penonton yang tahu faktanya.

Overall 8,0 ≥ 8 dan tidak ada kriteria ≤ 5 → **tidak perlu putaran tambahan**.
- **Kelemahan terbesar:** twist bisa ditebak oleh penonton yang sudah tahu "burung = dinosaurus". Kekuatannya bertumpu
  pada tafsir ulang, bukan kaget.
- **Perbaikan yang disarankan:** di G4, uji apakah burung di frame 0 perlu dikecilkan atau ditaruh di bayangan (lebih
  sulit ditebak, tapi tanam visual makin lemah). Pertimbangkan juga apakah b17 lebih kuat bila "burung" hanya terlihat
  di layar sebelum diucapkan (gambar dulu, narasi mengonfirmasi, modul 13).

---

## 11. Fakta & sumber (dicek 2026-11-26)
| Klaim (baris) | Status | Sumber |
|---|---|---|
| Kepunahan ±66 juta tahun lalu oleh tumbukan asteroid ±10–15 km (latar, deskripsi) | [TERVERIFIKASI] | NHM, "How an asteroid caused the extinction of the dinosaurs": https://www.nhm.ac.uk/discover/how-an-asteroid-caused-extinction-of-dinosaurs.html |
| T. rex hidup sampai akhir Kapur (±68–66 jtl), karnivora, ±5,5–10 ton (b3, b7) | [TERVERIFIKASI; angka berat beda antar sumber] | The Canadian Encyclopedia: https://thecanadianencyclopedia.ca/en/article/tyrannosaurus-rex · AMNH: https://www.amnh.org/explore/ology/ology-cards/003-tyrannosaurus-rex · Britannica (Hell Creek): https://www.britannica.com/animal/tyrannosaur/Hell-Creek-discoveries |
| "Matahari ketutup asap. Tumbuhan mati." Jelaga kebakaran global → gelap hampir 2 tahun, fotosintesis berhenti (b5) | [RISET: simulasi iklim] | Bardeen dkk. (2017), PNAS, doi:10.1073/pnas.1708980114 · CU Boulder: https://www.colorado.edu/today/2017/08/21/dinosaur-killing-asteroid-could-have-thrust-earth-2-years-darkness |
| Rantai makanan runtuh dari bawah (b5) | [INTERPRETASI dari Bardeen dkk.; disederhanakan] | idem |
| "Dunia yang baru cuma muat buat yang kecil": hewan darat besar tidak selamat; ambang ±5–25 kg **berbeda antar sumber** (b10) | [RISET] | Science News (kutipan S. Brusatte): https://www.sciencenews.org/article/dinosaurs-out-way-mammals-had-chance-thrive · The Conversation: https://theconversation.com/how-birds-survived-the-dinosaur-killing-asteroid-97021 |
| Burung paruh pemakan biji mungkin terbantu bertahan karena biji tahan lama (b6, b14) | [RISET: **hipotesis**, bukan satu-satunya faktor] | Larson dkk. (2016), *Current Biology*, doi:10.1016/j.cub.2016.03.039 · ScienceDaily: https://sciencedaily.com/releases/2016/04/160421133639.htm |
| Burung = satu-satunya dinosaurus yang selamat; berevolusi dari theropoda pemakan daging; ≥ 11.000 spesies (b17) | [TERVERIFIKASI] | NHM, "Why are birds the only surviving dinosaurs?": https://www.nhm.ac.uk/discover/why-are-birds-the-only-surviving-dinosaurs.html · Australian Museum: https://australianmuseum.net.au/The-living-dinosaurs |
| "Keluargamu" (b19): T. rex dan burung sama-sama theropoda, **kerabat**, bukan leluhur langsung | [INTERPRETASI istilah] | NHM (idem) |

**Dramatisasi yang wajib ditulis di deskripsi:** T-rex yang bertahan berbulan-bulan sesudah tumbukan dan menjadi
"yang terakhir" adalah fiksi; individu terakhir tidak diketahui. Abu yang turun seperti salju dan leher merah burung
adalah stilisasi visual, bukan biologi. "Cerita & tokoh fiktif."

---

## 12. Langkah 8 · Paket untuk G4

### Naskah final (v2), siap dipoles user
```
[TEKS LAYAR 0–1 dtk, tidak dibacakan: LAPORAN KEPUNAHAN · DINOSAURUS TERSISA: 1 + stempel]
Kiamat dinosaurus udah lewat. Kamu ketinggalan rombongan.
Kamu T-rex. Dinosaurus terakhir di Bumi. Katanya.
Jadi kamu jalan, nyari satu lagi yang kayak kamu.
Matahari ketutup asap. Tumbuhan mati. Yang makan tumbuhan, hilang. Yang makan pemakan tumbuhan… ya, tinggal kamu.
Yang tersisa cuma makhluk kecil berbulu. Berisik. Doyannya biji.
Kamu karnivora. Mereka kelihatan enak. Tapi tiap kamu dekati, satu malah tidur di kepalamu.
Suatu hari, kamu nemu jejak raksasa. Masih baru!
[jeda 1s] Jejakmu sendiri. Kamu muter-muter.
Di situ kamu sadar: dunia yang baru cuma muat buat yang kecil.
Kamu nggak muat. Perutmu juga udah lama kosong.
Kamu bisa makan mereka. Gampang.
[jeda 2s]
Tapi kamu malah ngorek abu pakai kaki besarmu. Sampai ketemu tanah. Sampai ketemu biji.
Malamnya, yang kecil tidur di kepalamu kayak biasa. Kamu nggak gerak sampai pagi.
[jeda 3s]
Dinosaurus belum punah. Masih ada lebih dari sebelas ribu jenis. Kita nyebutnya… burung.
Pagi ini, satu nangkring di jemuranmu. Nyari biji.
Kamu nyari keluargamu ke mana-mana. [jeda 1s] Padahal dari awal, dia tidur di kepalamu.
[TEKS LAYAR saat stempel RALAT: TERSISA: 11.000+ JENIS]
```
159 kata · ±88–99 dtk · satu narator · tanpa suara Darto.

### Tiga titik yang paling diragukan
1. **Twist bisa ditebak.** Burung di kepala sejak frame 0 + fakta populer "burung = dinosaurus". Kalau user menilai
   ini membuat tengah terasa "udah ketebak", opsinya: kecilkan burung di frame 0, atau tunda kemunculannya ke b7.
   Kata "burung" memang sengaja tidak diucapkan sebelum b17 (b6 memakai "makhluk kecil berbulu").
2. **Nada b12 "Kamu bisa makan mereka. Gampang."** Gelapnya pas untuk pilihan yang mahal, tapi bisa terasa kejam bagi
   sebagian penonton. Butuh telinga user untuk delivery George (datar, pelan, bukan mengancam).
3. **Stempel RALAT (Panitia) di detik twist.** Ini satu-satunya jejak lore di zona puncak. Saya menilainya aman karena
   visual saja, tanpa lelucon, dan membawa fakta (1 → 11.000+). Tapi modul 09 §7.8 menyarankan birokrasi diam di
   detik payoff. Alternatif: angka berubah tanpa stempel. Ditambah risiko TTS "T-rex" (uji ucap).

### Tiga opsi judul (bentuk berbeda)
1. **Pernyataan situasi:** "Kamu T-rex Terakhir di Bumi. Dan Kamu Lapar." (44 karakter)
2. **Pertanyaan (jawabannya hanya ada di cerita):** "Kamu Dinosaurus Terakhir. Kenapa Ada yang Tidur di
   Kepalamu?"
3. **Kontradiksi:** "Laporannya Bilang Kamu Dinosaurus Terakhir. Laporannya Salah."

Catatan: judul tidak memakai kalimat pertama naskah (modul 05 §6.2) dan tidak menyebut "burung" (uji spoiler).

### Konsep cover
T-rex chibi bersyal merah berdiri sendirian di padang abu, butiran abu turun seperti salju. Burung bulat kecil tidur di
kepalanya: terlihat, tapi tidak disorot. Stempel merah besar **"SISA: 1"** di sepertiga atas langit. Teks ≤ 5 kata:
**"DINOSAURUS TERAKHIR"**. Kontras: abu-abu dingin vs. merah syal dan stempel. Twist (burung = dinosaurus) tidak
dibocorkan.

### Dibanding versi lama (Meteor v4)
| | Meteor v4 | Versi baru | Kenapa |
|---|---|---|---|
| Premis | dinosaurus di **hari terakhir**, lalu jadi meteor | dinosaurus **terakhir**, sesudah tumbukan | jawab konsep baru; hindari duplikat video yang masih tayang |
| Pembuka | kalimat aturan Panitia 5 dtk | stempel 1 dtk + situasi langsung | lessons #7, H-04 |
| Twist | surat "tertukar" dari Darto (aturan baru dtk 38) | fakta yang ditanam di tempat terang sejak frame 0 | fair play (modul 09 P3) |
| Suara | narator + Darto 3× | satu narator | D-082 |
| "Kamu" | pasif sampai dtk ±47 | memilih tidak memakan, menggali biji, diam sampai pagi | lessons #3 |
| Fakta burung | "lahirlah burung" (kurang tepat) | burung = dinosaurus yang **selamat**, 11.000+ jenis | NHM |
| Akhir | lelucon Darto + CTA | bookend gambar, tanpa CTA lisan | lessons #5–#6 |
| **Dipertahankan** | | pertanyaan ≤ dtk 8–13; "kamu karnivora" (kini jadi godaan, bukan sekadar pun); ending fakta burung yang menunjuk ke rumah penonton (jendela → jemuran); syal merah; stempel sebagai signature; rasa akhir hangat | inti yang terbukti (K1–K6) |

### Log darling (dibuang, bisa dikembalikan di G4)
- "Sambil nyolong benang syalmu." (v1 b9): kini visual saja.
- "Burung itu dinosaurus. Keturunan pemakan daging, kayak kamu. Yang lolos." (v1 b19): kurang tepat secara fakta.
- Dari A-3: "Dinosaurus terakhir di dunia tinggal di kandang belakang warung." Cocok sebagai teks pin komentar, bukan
  VO.

**Gerbang:** naskah ini **belum dikunci**. VO tidak dibuat sebelum user memoles dan mengunci (G4).

---

## 13. Catatan uji sistem (temuan untuk perbaikan engine)
1. **"Pertanyaan utama ≤ dtk 8" vs. pembuka stempel 1 dtk.** Pertanyaan A baru utuh di dtk 8–13 (b3–b4). Engine
   belum menyebut apakah celah "Katanya" di dtk ±7 sudah dihitung sebagai pertanyaan utama. Perlu definisi.
2. **Twist berbasis fakta populer.** `scoring.md` kriteria 8 menghukum "mudah ditebak", sementara modul 09 P5
   menyatakan twist yang sudah diketahui tetap bekerja. Rubrik perlu catatan untuk "twist fakta" (nilai pada tafsir
   ulang).
3. **Rubrik bekerja sebagai rem.** Aturan "≥ 8 wajib bukti baris" memaksa nilai orisinalitas dan twist turun ke 7.
   Overall pas-pasan 8,0, jadi G4 tetap penentu.
