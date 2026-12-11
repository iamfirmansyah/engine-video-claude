# Uji sistem 01 · Kunang-kunang ("Kalo kamu lahir jadi kunang-kunang")

> Uji akhir Story Intelligence System (D-082) · 2026-11-26 · konsep C
> **Status:** draf terbaik untuk G4. Belum dikunci user. Tidak ada VO, audio, atau render. Tidak ada file lain yang
> diubah.
> **Modul yang dibaca:** 04 · 05 · 06 · 09 · 10 · 11 · 13 · 14 (penuh); 07 dan 08 (TL;DR + prinsip inti saja). Ditambah
> `engine/story-director.md`, `engine/scoring.md`, `learning/hypotheses.md`, `CLAUDE.md` sistem, dan `CLAUDE.md` root
> (policy).
> **Bahan versi lama:** `docs/fase2/naskah/08-tiga-kedip-jeda.md` (dirujuk sebagai **L##** = nomor baris file),
> `episodes/08-kunang/episode.json`, `words.json`, `cover.json`, `docs/publish/performa.md`,
> `.claude/skills/story-research/references/lessons-from-our-episodes.md`, `docs/decisions.md` (D-048, D-053, D-055).
> **Fakta nyata di naskah:** 4 klaim, semua bersumber dan dicek 2026-11-26 (§13).

## 0. Ringkasan
- **Pendekatan terpilih:** C1 *"Centang biru"*.
  - Mesin: **Ironi** (balasan yang paling pas dengan kodemu datang dari yang paling berbahaya; yang kamu tolak justru
    yang setia), dengan bumbu **Misteri** (pojok padang).
  - Struktur: **misteri tertutup** + salah tafsir yang disetir, ditutup **pilihan** "kamu". Busur emosi: dua kali
    turun-naik (*man in a hole* ×2).
- **Naskah final v3:** 151 kata, estimasi ±81–92 dtk. Versi lama: 177 kata, 106,2 dtk.
- **Skor:** v1 7,2 → v2 7,9 → v3 **8,0**. Nilai terendah 8. Lulus tipis, bukan prediksi viral.
- **Kelemahan terbesar:** fakta kuncinya (kunang-kunang betina peniru, *femme fatale*) milik genus Amerika Utara.
  Latarnya harus padang generik, jadi rasa lokal hanya datang dari bahasa ("centang biru", "pada laku", "si telat").

---

## 1. Diagnosis versi lama ("Tiga Kedip, Jeda")

**Data [TERVERIFIKASI]:**
- 4 view, di-takedown user 2026-11-26 (`performa.md` baris 22 dan 27).
- VO 177 kata, 106,2 dtk (`words.json`). Kata pertama baru terdengar di dtk 1,3. Ada 15 kata di 8 dtk pertama. Sebagai
  pembanding, tiga hit kita mengucapkan 12–13 kata di 8 dtk pertama. Pola ini masih **hipotesis** (modul 13).
- Judul unggahan: "Kamu Cuma Punya 2 Minggu Buat Nyala". Cover: "KALO KAMU JADI *KUNANG-KUNANG*… / CUMA NYALA 2 MINGGU"
  (`cover.json`).

Formatnya memang mirip Dino (POV "kamu jadi X" + fakta nyata). Tapi kemiripan itu hanya di permukaan. Mesin yang
membuat Dino bekerja tidak ada di sini: ironi dramatik ("cuma kamu yang tahu"), relasi sejak dtk ±12, pembalikan peran
"kamu" (ternyata kamu meteornya), dan fakta yang mengubah arti seluruh cerita.

| # | Lapis | Temuan | Bukti | Kenapa ini masalah | Label |
|---|---|---|---|---|---|
| 1 | Judul + cover | Menjanjikan **informasi**, bukan pengalaman. "2 minggu" diulang di judul, cover, dan kalimat pertama. Judulnya tidak menyebut kunang-kunang. | L38, `cover.json`, L61 | Modul 05 §4: janji fakta (umur kunang-kunang pendek) bisa di-Google dan bersaing dengan ribuan explainer. §6.2: tidak boleh ada dua lapis yang membawa kalimat sama. Angka "2 minggu" juga ujung bawah: *P. pyralis* dewasa hidup ±3 minggu–2 bulan (§13). | [INTERPRETASI] |
| 2 | Frame 0 + hook | Dtk 0–1,2 berupa kartu teks stempel. Sesudahnya "gelap total; satu titik kuning". Premis diucapkan, tidak diperlihatkan. | L60–61, `episode.json` S01–S02 | Lessons #7: hook ditunjukkan, bukan diumumkan. Di layar ponsel, frame yang hampir hitam dengan satu titik gagal uji bisu 1 detik (modul 05 §8). | [INTERPRETASI] |
| 3 | Keinginan | "Dibalas oleh sesamamu" tidak pernah dibuat terasa. Arti balasan itu (kawin) disamarkan, dan "dua minggu" jadi jam tanpa harga yang jelas. | L42–46 | Modul 07 P1–P2: taruhan abstrak tidak menahan. Penonton tidak tahu apa yang hilang kalau tidak dibalas. | [INTERPRETASI] |
| 4 | Tengah | Isinya daftar: "Hari pertama… Hari keempat… Hari ketujuh". Tiga lelucon setara (sein, menara, HP) disambung "lalu". | L64–66 | T3 modul 14 (sambungan TAPI/MAKA) dan modul 10 prinsip 7 (lelucon wajib bekerja untuk cerita). Tegangan datar di dtk 17–34. | [INTERPRETASI] |
| 5 | Kepemilikan cerita | Anak kecil masuk di dtk ±34, lewat batas ≤ dtk 20. Ia memegang dua payoff (mematikan senter, mematikan lampu teras). "Kamu" meninggal di luar layar. | L67, L74, L76 | Modul 06 P6–P7: cerita pindah tangan. Ini mode gagal yang **sama** dengan Gelas Tamu (lessons #3). | [TERVERIFIKASI pola; INTERPRETASI sebab] |
| 6 | Twist | Jawabannya sudah dibocorkan 20 dtk sebelum reveal ("terlalu banyak cahaya… cahayamu kalah"). Reveal-nya pesan lingkungan, dan penutupnya hampir nasihat. Tanam #3 hanya visual kecil di wide shot (K12). | L68, L73, L77, L104; kritik diri L144 | Modul 09 §6: tanam terlalu terang membuat twist tertebak. T7: moral yang diucapkan memicu reaktansi. | [INTERPRETASI] |
| 7 | Emosi | Tidak ada pembalikan peran "kamu". Reveal-nya tentang dunia ("mereka ada dari tadi"), bukan tentang kamu. Rasa haru-kagumnya lembut. | L52–53 | H-03: tema kehilangan saja tidak cukup. Kunang bertema kesepian dan tetap gagal, jadi eksekusinya yang perlu dicurigai. | [HIPOTESIS] |
| 8 | Kepadatan | 18 baris (±20 ketukan) dalam 106 dtk, dengan 3 hening ≥ 2 dtk. | L58–77 | Lessons aturan 4: ≤ 8–10 momen untuk 60–90 dtk. | [TERVERIFIKASI hitungan] |
| 9 | Pengganggu | Campur tangan user rendah (H-01). Tujuh video diunggah berdekatan. Data impresi dan "stayed to watch" tidak ada (Q-012). | `performa.md` baris 22 | Kita **tidak bisa** memisahkan "cerita lemah" dari "tidak didistribusikan". Semua temuan di atas adalah kandidat sebab, bukan bukti sebab. | [TERVERIFIKASI] |

### 1.1 Yang bisa diselamatkan
- **Bahasa cahaya: kode + balasan** (L31, L62). Ini ide terbaik versi lama dan dipertahankan sebagai mesin cerita.
- **"Nggak ada yang balas"** (L61). Diubah jadi hook "centang biru": luka yang sama, tapi dikenali penonton dalam 1 detik.
- **Fakta larva bertahun-tahun di tanah** (L63). Dipertahankan dengan angka yang lebih hati-hati ("hampir dua tahun",
  "beberapa minggu").
- **Produksi murah** (L118–131): latar gelap, titik cahaya prosedural, rig kunang (mata besar, syal merah, perut
  menyala) bisa dipakai ulang.
- **Gambar "memadamkan cahaya"** (L76). Dibalik: sekarang "kamu" sendiri yang padam, sebagai pilihan untuk bertahan.
- **Motif musik kedip** (L116). Dipakai ulang sebagai motif "kedip–satu–dua".

---

## 2. Tiga pendekatan berbeda

**C1 · "Centang biru"** (Ironi + Misteri; misteri tertutup)
Kamu kunang-kunang yang tiap malam nyala dan tidak pernah dibales "pas di detik kedua". Satu-satunya yang bales cuma
cahaya kecil yang selalu telat, dan kamu anggap bukan. Di malam kedua belas, balasan sempurna datang dari pojok padang,
tempat tak ada yang pernah kembali. Ternyata itu kunang-kunang jenis lain yang meniru balasan jenismu, karena lapar.
Kamu memilih padam, lalu mendatangi si telat.

**C2 · "Cahaya yang sama"** (Existential; kishōtenketsu)
- *Ki:* dua tahun di bawah tanah, nyalamu cuma berarti "jangan dekat-dekat".
- *Shō:* kamu jago bikin semua menjauh.
- *Ten:* begitu dewasa, cahaya yang sama harus bilang "sini".
- *Ketsu:* kamu belajar kedip pelan-pelan.

**C3 · "Telat sepersekian detik"** (Psychological; Story Circle + bookend)
Satu pohon bakau berisi ribuan kunang-kunang yang nyala serempak, dan kamu selalu telat. Kamu berlatih sampai pas. Begitu
pas, kamu hilang di dalam keserempakan itu: menyatu berarti tak terlihat.

| | **C1 Centang biru** | C2 Cahaya yang sama | C3 Telat sepersekian detik |
|---|---|---|---|
| Mesin + struktur | Ironi (+ Misteri) · misteri tertutup + pilihan | Existential · kishōtenketsu | Psychological · Story Circle + bookend |
| Frame pertama | close-up kunang menyala terang; dua centang biru kecil muncul di samping cahayanya | larva menyala di bawah tanah; cacing di sebelahnya kabur | pohon bakau berkedip serempak, satu titik telat |
| Kalimat pertama | "Kamu kunang-kunang. Nyalamu udah centang biru. Nggak ada yang bales." | "Dua tahun, nyalamu cuma punya satu arti: jangan dekat-dekat." | "Satu pohon, ribuan kunang-kunang, nyala barengan. Kamu telat." |
| Mekanisme emosi | dibaca doang (malu, ditolak) → harapan palsu → takut → lega-hangat; ironi "yang pas = yang lapar" | merinding tenang; "ini aku" bagi yang biasa menutup diri | malu → ingin diterima → pahit-tenang |
| Fakta jangkar | betina *Photuris* meniru balasan betina jenis lain untuk memangsa jantan (Lloyd 1965) | cahaya larva sebagai sinyal peringatan (belum diverifikasi; tidak dipakai) | kedip serempak *Pteroptyx* di bakau Asia Tenggara (sumber versi lama; tidak dipakai) |
| Peran "kamu" | aktif: memanjat, menolak, terbang, memperhatikan, padam, mendatangi | internal; kejadiannya sedikit | aktif, tapi pilihannya tertebak |
| Risiko utama | latar non-Indonesia; dua lapis kejutan | modul 04 §9: kontras tanpa taruhan terasa datar; filsafat kosong | pola "Semua X. Kecuali kamu." sudah dipakai hit *Pengganti*; fakta sinkron sudah sering viral |
| Uji generik (modul 05 §8) | lolos: hook hanya cocok untuk kunang-kunang | lolos | **gagal sebagian**: "satu pohon… kamu telat" bisa jadi video sekolah/kantor mana pun |

**Dipilih: C1.**
- Hook-nya paling cepat dibaca: luka "dibaca doang" dikenali dalam 1 detik.
- Faktanya paling jarang diketahui dan paling **mengubah arti**: aturan "pas di detik kedua" yang diajarkan di dtk 6
  ternyata adalah jebakannya.
- "Kamu" mengambil enam tindakan, dan ending dipegang "kamu", bukan tokoh lain.
- Beda nyata dari versi lama: tanpa anak, tanpa pesan lingkungan, tanpa kampung terang.

**Kenapa dua lainnya kalah:**
- **C2:** konfliknya internal dan nyaris tanpa kejadian (bahaya mesin Psychological: "abstrak, tak ada kejadian").
  *Ten*-nya butuh penjelasan biologi yang belum diverifikasi, dan hook-nya butuh dua kalimat sebelum terasa.
- **C3:** paling lokal (bakau Indonesia) dan visualnya paling indah. Tapi bentuk "semua… kecuali kamu" mengulang hit
  sendiri, ending "hilang di keramaian" tertebak sejak dtk 10, dan ada godaan memelintir sains ("satu pohon ikut
  ritmemu"). Lebih baik disimpan sebagai premis lain dengan sudut baru.

---

## 3. Langkah 1 · Evaluasi ide (C1)
| Butir | Nilai | Alasan |
|---|---|---|
| Menarik | ya | "Kamu kunang-kunang yang nggak pernah dibales, sampai datang balasan yang terlalu sempurna." |
| Langsung paham ≤ 3 dtk | **lemah** → ditambal | Kunang kecil di layar gelap sulit dibaca. Tambalan: frame 0 berupa close-up terang plus centang biru, metafora yang dikenal semua pengguna WhatsApp. |
| Kail emosi | ya | Dibaca doang, ditolak, dan takut ditipu oleh yang "terlalu pas". |
| Visual | ya | Centang biru di samping cahaya; cahaya-cahaya padam satu per satu di pojok; satu cahaya besar di tengah gelap. |
| Muat narasi pendek | ya | Cukup satu aturan dunia: yang suka bales pas di detik kedua. |
| Potensi naratif | ya | Tanya → harapan palsu → bahaya → pilihan → jawaban. |

Hasil: 0 "tidak", 1 "lemah" (sudah ditambal). Ide lanjut.

## 4. Langkah 2 · Mesin cerita
- **Mesin utama: Ironi.** Hasilnya berlawanan dengan harapan dua kali. Balasan paling sempurna datang dari pemangsa, dan
  balasan yang kamu anggap "bukan" justru yang setia tiap malam.
- **Bumbu: Misteri.** Kenapa tak ada yang kembali dari pojok padang?
- **Kenapa bukan Dark Comedy:** korban di cerita ini (jantan yang dimangsa) akan jadi punchline. Itu menertawakan
  korban (dilarang, modul 10 §D). Leluconnya cukup satu salah tafsir di babak awal ("pada laku, kayaknya").
- **Kenapa bukan Emotional Tragedy:** itu jalur versi lama (sepi → habis waktu → "kamu sudah nggak ada"). Hasilnya
  4 view, dan lessons mencatat sedih yang tidak jelas sebagai mode gagal.
- **Struktur: misteri tertutup** (bentuk in-house, modul 04 §4.1): kejanggalan → petunjuk → tebakan salah yang wajar
  ("pada laku") → jawaban adil.
  - Ditambah **salah tafsir yang disetir** (modul 09 teknik 7).
  - Ditutup **pilihan** "kamu" (modul 06 prinsip 2).
  - Ending sengaja **bukan twist kedua**: si telat terlihat sejak frame 0, jadi penonton yang jeli sudah menebaknya
    (ironi dramatik).
- **Beda dari konsep D (gelas):** konsep D memakai three-act dalam **waktu nyata** (0,4 dtk). Struktur keduanya tidak
  sama.

## 5. Langkah 3 · Arsitektur
- **Premis sentral:** Kamu kunang-kunang yang nggak pernah dibales, sampai ada balasan yang terlalu sempurna.
- **Tokoh utama:** "kamu", kunang-kunang kecil (jantan; tidak diucapkan). Mata besar, syal merah, perut menyala
  kuning-hijau.
- **Motivasi:**
  - *want:* dibales "pas di detik kedua" sebelum jatahmu habis;
  - *need:* berhenti menuntut balasan yang sempurna.
- **Konflik:**
  - eksternal: tidak ada yang bales tepat waktu, jatahmu habis, dan ada peniru pemangsa;
  - internal: aturanmu sendiri ("telat, berarti bukan").
- **Taruhan:**
  - dtk 0–6: ditolak ("centang biru");
  - dtk 12–20: seluruh masa dewasamu (beberapa minggu, tanpa makan) hanya untuk ini;
  - dtk 68–75: nyawamu.
- **Eskalasi (TAPI/MAKA):**
  1. Kamu nyala paling terang, TAPI tetap centang biru.
  2. Yang bales cuma si telat, MAKA kamu tolak.
  3. Malam kedua belas kamu mulai redup, MAKA balasan sempurna dari pojok langsung kamu kejar.
  4. TAPI pojok itu sepi, dan dia lapar.
- **Curiosity gap:**
  - utama: "siapa yang bakal bales pas di detik kedua?" (dibuka dtk 0–12, dibalik dtk 68–75, ditutup dtk 82–92);
  - kecil: "ada apa di pojok?" (dtk 35 → 75).
- **Pivot:** dtk ±68–75 (b10). Tanamnya:
  - b6, verbal: "nggak ada yang balik";
  - b8, verbal ironis: "kayak udah hafal kodemu";
  - b9, visual + verbal: rumput sepi.
- **Payoff emosional:** lega yang hangat. Yang selalu bales ternyata ada dari tadi.
- **Ending:** "Kali ini, kamu yang datang." Gambar terakhir: dua cahaya kecil bergantian, sementara cahaya besar masih
  kedip ke arah kosong.
- **Panitia:** tidak dipakai. Lore tidak dibutuhkan pertanyaan utama (H-04; preseden D-051). Lihat §14 untuk catatan
  soal D-019/D-045.

## 6. Langkah 4 · Desain retensi (detik = estimasi naskah v3)
| # | Detik | Kejadian (yang terlihat) | Pertanyaan yang masih terbuka | Info baru | Tegangan |
|---|---|---|---|---|---|
| 1 | 0–6 | close-up kamu menyala; dua centang biru muncul; si telat berkedip samar di latar | siapa yang bakal bales? | kamu kunang-kunang yang tidak dibales | 2 |
| 2 | 6–12 | hitungan "1… 2…" di layar, lalu kosong | akankah ada yang bales pas di detik kedua? | aturan dunia | 2 |
| 3 | 12–20 | larva menyala di tanah, kalender tanah sobek, kamu keluar dan melewati bunga | waktunya cukup? | jam alami: masa dewasa singkat, tanpa makan | 3 |
| 4 | 20–28 | kamu memanjat rumput tertinggi dan mengejan menyala; centang biru lagi | usahanya berhasil? | usaha gagal | 3 |
| 5 | 28–35 | si telat berkedip di hitungan "3"; kamu buang muka | siapa si telat? | ada yang bales, tapi kamu tolak | 3 |
| 6 | 35–46 | cahaya-cahaya terbang ke pojok gelap lalu padam satu per satu; kamu cemberut | ada apa di pojok? | tak ada yang kembali (disalahtafsirkan "laku") | 3 |
| 7 | 46–53 | angka "12"; nyalamu tersendat; si telat masih berkedip di "3" | jatahmu habis? | waktu hampir habis; si telat setia | 4 |
| 8 | 53–61 | dari pojok, cahaya besar membalas tepat di "2"; kamu berbinar dan terbang | ini dia? | harapan (napas palsu) | 3 |
| 9 | 61–68 | kamu melambat; rumput di sekitar kosong tanpa satu cahaya pun | kenapa sepi? | kejanggalan yang kamu sadari sendiri | 4 |
| 10 | 68–75 | musik berhenti, low hit; cahaya besar ternyata tubuh lain, lebih besar, matanya setengah terpejam | kamu selamat? | dia peniru, dan dia lapar | 5 |
| 11 | 75–80 | nyalamu mati; gelap total kecuali cahaya besar yang mencari "1… 2…" | apa harga padam? | pilihan: bertahan hidup vs tujuan hidup | 5 |
| 12 | 80–82 | hening 2,5 dtk; cahaya besar berkedip ke arah kosong | (napas) | bahaya lewat | 4 |
| 13 | 82–92 | di bawah daun, "1… 2… 3": si telat; kamu merayap, lalu menyala di sampingnya | — | jawaban: yang selalu bales ada dari tadi | 2 |

**Cek tabel:**
- **Bosan:** setiap baris punya info baru. Baris 3 paling dekat ke eksposisi, tapi memberi jam.
- **Kurva:** tegangan naik dari 2 ke 5. Ada satu jeda napas sebelum puncak, yaitu harapan palsu di baris 8.
- **Dua baris terlemah dan alternatifnya:**
  - **b3** (eksposisi siklus hidup). Alternatif: "Dua tahun jadi larva. Jatah dewasamu: beberapa minggu. Makan pun
    nggak." Lebih pendek, tapi "Makan pun nggak" lebih kaku di telinga. Draf v3 memakai "Makan aja nggak".
  - **b9** (kejanggalan). Alternatif: "Makin dekat, makin sepi. Yang tadi-tadi ke sini… nggak kelihatan satu pun."
    Lebih tegas, tapi tiga kata lebih panjang dan hampir menyebut jawabannya. Tetap memakai versi v3.
- **Ending:** sepadan. Ending menjawab pertanyaan utama dua kali: yang pas ternyata peniru, yang setia adalah si telat.
  Ending juga membalik b1 ("Nggak ada yang bales" ternyata tidak benar) dan b5 ("Telat, berarti bukan").
- **Cliffhanger palsu:** tidak ada. Semua tegangan datang dari waktu, jarak, dan bahaya yang nyata.

**Buku besar loop (modul 05 §6.3)**
| Loop | Dibuka | Kalimat/visual | Dibayar | Pembayaran |
|---|---|---|---|---|
| utama | 0–12 (b1–b2) | "siapa yang bales pas di detik kedua?" | 53–75 (b8, b10) dan 82–92 (b13) | yang pas = peniru; yang setia = si telat |
| pojok | 35–46 (b6) | "nggak ada yang balik… pada laku" | 68–75 (b10) | "Dia lapar." (loop menengah, sengaja > 15 dtk) |
| si telat | 0 (visual), 28–35 (b5) | "Telat, berarti bukan." | 82–92 (b13) | ia bales tiap malam |
| jam | 12–20 (b3), 46–53 (b7) | jatah beberapa minggu, mulai redup | 75–80 (b11) | kamu pilih padam: selamat malam ini, dengan harga |

---

## 7. Langkah 5 · Naskah v1 (draf pertama, 170 kata, ±88–100 dtk)
| # | Narasi v1 | Fungsi |
|---|---|---|
| 1 | Kamu kunang-kunang. Nyalamu udah centang biru. Nggak ada yang bales. | hook |
| 2 | Aturannya gampang. Kalau ada yang suka, dia bales tepat dua detik setelah kamu nyala. | aturan dunia |
| 3 | Hampir dua tahun kamu jadi larva di bawah tanah, cuma buat beberapa minggu ini. Kamu bahkan nggak makan. | taruhan waktu |
| 4 | Kamu pindah ke rumput paling tinggi. Nyala paling terang. Tetap centang biru. | usaha |
| 5 | Yang bales cuma satu cahaya kecil di bawah daun. Selalu telat. Telat, berarti bukan. | tanam ending |
| 6 | Yang rame cuma pojok padang. Tiap malam ada yang terbang ke sana, dan nggak ada yang balik. Pada laku, kayaknya. | tanam twist + lelucon |
| 7 | Malam kedua belas. Nyalamu mulai redup. | jam |
| 8 | Lalu dari pojok itu… ada yang bales. Tepat dua detik. Kayak udah hafal kodemu. | harapan |
| 9 | Makin dekat, rumputnya makin gelap. Padahal tiap malam ada yang ke sini. | kejanggalan |
| 10 | Dia kunang-kunang betina jenis lain. Dia niru balasan jenismu. [jeda 1s] Bukan buat pacaran. Dia lapar. Yang ke pojok itu… nggak ada yang laku. | twist |
| 11 | Kamu tinggal satu kedip lagi. Dan untuk pertama kalinya… kamu sengaja padam. | pilihan |
| 12 | [HENING 2s] | napas |
| 13 | Di bawah daun, cahaya kecil itu kedip lagi. Telat, kayak biasa. Kali ini, kamu yang datang. | jawab |

**Skor v1**
```
| Hook | Orig | Penasaran | Jelas | Konflik | Eskalasi | Emosi | Twist | Payoff | Ulang | Visual | Indonesia | Overall |
| 7 | 8 (b1,b10) | 8 (b1–b2, b6→b10) | 6 | 7 | 7 | 6 | 7 | 7 | 7 | 8 (b1,b6,b8) | 8 (b1,b6) | 7,2 · terendah 6 |
```
Kelemahan terbesar: ada dua kejutan beruntun (peniru, lalu "cahaya kecil itu ternyata…"). Kejutan kedua hanya punya
satu tanam (b5), jadi cerita sulit diceritakan ulang dalam satu kalimat.
Perbaikan: jadikan cahaya telat **tokoh yang terlihat** sejak frame 0 dan beri nama. Dengan begitu ending menjadi
pilihan, bukan kejutan kedua.

## 8. Langkah 6 · Edit tanpa ampun (modul 14) → v2
| Uji | Baris | Masalah | Perbaikan |
|---|---|---|---|
| T1 | b10, b13 | cerita ulang butuh dua kalimat (dua kejutan) | cahaya telat diberi nama **si telat**, dipasang di frame 0 dan b5; ending = pilihan |
| T2 | b2, b3, b10 | 170 kata | potong "Aturannya gampang." (berdeham), "di bawah tanah" (sudah terlihat), "Bukan buat pacaran." dan "nggak ada yang laku" (menjelaskan twist dua kali). Hasil 144 kata (−15%). |
| T4.6 | b10 | twist dijelaskan tiga kalimat | sisakan tiga kalimat pendek beranafora: "Dia bukan jenismu. Dia cuma niru balasan jenismu. Dia lapar." |
| T7 | b10 | callback lucu ("nggak ada yang laku") jatuh di zona hening | dibuang; ironinya dipindah ke gambar (rumput kosong) |
| T8 | b11 | "untuk pertama kalinya" klise (juga dipakai versi lama, L74) | "Kamu pilih… padam." |
| T8 | b3–b4 | kalimat beruntun dibuka "Kamu…" | b4 dibuka "Malam ketiga," |
| T9 | b2 | "tepat dua detik setelah kamu nyala" bertele-tele | "pas di detik kedua" (dipakai lagi di b8 sebagai gema) |
| T10 | b9 | "makin gelap" di atas latar gelap gagal uji bisu | "makin sepi" + rumput kosong tanpa satu cahaya pun |
| T10 | b1 | risiko frame gelap seperti versi lama | frame 0 close-up terang, latar biru-ungu (bukan hitam) |

**Diff v1 → v2 (ringkas)**
| # | v1 | v2 |
|---|---|---|
| 2 | Aturannya gampang. Kalau ada yang suka, dia bales tepat dua detik setelah kamu nyala. | Kalau ada yang suka, dia bales pas di detik kedua. |
| 3 | …larva di bawah tanah, cuma buat beberapa minggu ini. Kamu bahkan nggak makan. | Hampir dua tahun kamu jadi larva. Jatah dewasamu cuma beberapa minggu. Makan aja nggak. |
| 4 | Kamu pindah ke rumput paling tinggi… | Malam ketiga, kamu manjat rumput paling tinggi… |
| 5 | Yang bales cuma satu cahaya kecil di bawah daun. Selalu telat… | Yang bales cuma si telat, cahaya kecil di bawah daun. Telat, berarti bukan. |
| 9 | …rumputnya makin gelap… | …rumputnya makin sepi… |
| 10 | Dia kunang-kunang betina jenis lain… Bukan buat pacaran. Dia lapar. Yang ke pojok itu… nggak ada yang laku. | Dia bukan jenismu. Dia cuma niru balasan jenismu. [jeda 1s] Dia lapar. |
| 11 | Kamu tinggal satu kedip lagi. Dan untuk pertama kalinya… kamu sengaja padam. | Satu kedip lagi, kamu sampai. [jeda 0.5s] Kamu pilih… padam. |
| 12 | [HENING 2s] | [HENING 2.5s] |
| 13 | …cahaya kecil itu kedip lagi… | …si telat kedip lagi. Telat, kayak biasa… |

**Skor v2**
```
| Hook | Orig | Penasaran | Jelas | Konflik | Eskalasi | Emosi | Twist | Payoff | Ulang | Visual | Indonesia | Overall |
| 8 (b1) | 8 (b1,b10) | 8 (b2,b6→b10) | 8 (b2,b10,b13) | 8 (b4,b5,b11) | 8 (b7→b11) | 7 | 8 (b6,b8,b9→b10) | 8 (b5↔b13) | 8 (b1,b6,b8) | 8 (b1,b6,b11) | 8 (b1,b5,b6) | 7,9 · terendah 7 |
```
Kelemahan terbesar: penonton belum punya alasan untuk peduli pada si telat. Ia muncul di b5 lalu hilang sampai b13, jadi
lega di ending terasa kecil.
Perbaikan: perlihatkan kesetiaannya sekali di tengah, dan biarkan kalimat terakhir mengungkap bahwa ia bales **tiap
malam**.

## 9. Revisi v3 (satu putaran tambahan, menyasar Emosi)
| # | v2 | v3 | Alasan |
|---|---|---|---|
| 7 | Malam kedua belas. Nyalamu mulai redup. | Malam kedua belas. Nyalamu mulai redup. **Si telat masih bales. Masih telat.** | Investasi (modul 08 prinsip 2): penonton melihat kesetiaan yang kamu abaikan. Ini ironi dramatik kecil. |
| 13 | Telat, kayak biasa. | Telat, **kayak tiap malam**. | Membalik b1 ("Nggak ada yang bales") tanpa menjelaskan: ternyata dari awal ada yang bales. |

Kalimat v3 dicek ulang terhadap T7 dan T8: tidak ada moral, dan "Masih telat." berfungsi sebagai kalimat pukulan,
bukan lelucon.

## 10. Naskah final v3 (151 kata · ±81–92 dtk pada 1,75–2,0 kata/dtk + 5,4 dtk jeda tambahan)
Satu narator (George). Tanpa CTA yang dibacakan. Tanpa Panitia.

| # | Narasi | Fungsi | Visual |
|---|---|---|---|
| 1 | Kamu kunang-kunang. Nyalamu udah centang biru. Nggak ada yang bales. | HOOK (tipe A + C) | Frame 0 sudah bergerak: close-up kamu (mata besar, syal merah), perut menyala kuning-hijau menerangi wajah. Dua centang biru kecil muncul "ting" di samping cahayamu, generik tanpa logo. Latar padang rumput biru-ungu, puluhan titik cahaya. Pojok kiri bawah, di bawah daun: satu titik redup berkedip telat (tanam si telat, tidak disorot). |
| 2 | Kalau ada yang suka, dia bales pas di detik kedua. | aturan dunia + pertanyaan utama | Kamu kedip. Angka besar "1… 2…" di layar. Di "2": kosong. |
| 3 | Hampir dua tahun kamu jadi larva. Jatah dewasamu cuma beberapa minggu. Makan aja nggak. | taruhan waktu (fakta) | Potongan melintang tanah: larva menyala, "kalender tanah" sobek cepat. Kamu keluar dari tanah, lalu lewat di depan bunga tanpa berhenti. Jam pasir kecil muncul di pojok. |
| 4 | Malam ketiga, kamu manjat rumput paling tinggi. Nyala paling terang. [jeda 0.4s] Tetap centang biru. | usaha + lelucon 1 (callback) | Kamu memanjat batang rumput, mengejan sampai nyala menyilaukan. Dua centang biru muncul lagi. Titik-titik lain lewat, cuek. |
| 5 | Yang bales cuma si telat, cahaya kecil di bawah daun. Telat, berarti bukan. | tanam ending (verbal) + luka "kamu" | Di bawah daun, titik redup kedip saat angka kecil "3" (merah) muncul. Kamu memalingkan muka. |
| 6 | Yang rame cuma pojok padang. Tiap malam ada yang ke sana, nggak ada yang balik. [jeda 0.4s] Pada laku, kayaknya. | tanam twist (verbal) + lelucon 2 (salah tafsir) | Wide: titik-titik terbang ke pojok gelap, lalu padam satu per satu. Kamu cemberut, iri. |
| 7 | Malam kedua belas. Nyalamu mulai redup. Si telat masih bales. Masih telat. | jam + investasi | Angka "12". Nyalamu tersendat. Di belakangmu, si telat berkedip di "3". Kamu tidak menoleh. |
| 8 | Lalu dari pojok itu… ada yang bales. Pas di detik kedua. Kayak udah hafal kodemu. | harapan palsu + tanam verbal ironis | "1… 2": cahaya besar, bulat, sempurna menjawab. Kamu berbinar dan terbang ke sana. Musik naik. |
| 9 | Makin dekat, rumputnya makin sepi. Padahal tiap malam ada yang ke sini. | kejanggalan (tanam visual) | Kamu melambat. Rumput di sekitar pojok kosong, tanpa satu cahaya pun. Hanya cahaya besar itu, sabar menunggu. |
| 10 | Dia bukan jenismu. Dia cuma niru balasan jenismu. [jeda 1s] Dia lapar. | **TWIST** (fakta) | Musik berhenti, low hit lembut (tidak keras), push-in dengan roll. Cahaya besar ternyata tubuh lain: lebih besar, kaki panjang, tanpa syal, mata setengah terpejam. Tidak ada gambar memangsa. |
| 11 | Satu kedip lagi, kamu sampai. [jeda 0.5s] Kamu pilih… padam. | **PILIHAN** | Nyalamu mati. Layar gelap biru tua kecuali cahaya besar yang terus berkedip ke arah kosong: "1… 2… 1… 2…". |
| 12 | [HENING 2.5s] | napas | Siluetmu merayap mundur dalam gelap. Cahaya besar mencari. Ambience jangkrik saja. |
| 13 | Di bawah daun, si telat kedip lagi. Telat, kayak tiap malam. [jeda 0.6s] Kali ini, kamu yang datang. | **JAWAB** (membalik b1 dan b5) | "1… 2… 3" (angka merah dari b5). Kamu menyala pelan di samping si telat. Dua cahaya kecil bergantian. Jauh di belakang, cahaya besar masih berkedip ke arah kosong. Tahan 1,5 dtk, lalu potong. |

## 11. QC ringkas (modul 14)
- **T1 Cerita ulang:** lolos. "Kunang-kunang yang cuma mau dibales pas di detik kedua hampir dimakan peniru, lalu
  memilih si telat yang bales tiap malam." Satu kalimat, tanpa lore.
- **T2 Hapus baris:** lolos. Kata berkurang 170 → 151 (−11%), walau v3 menambah 7 kata.
- **T3 TAPI/MAKA:** lolos (lihat eskalasi §5). Taruhan pertama terasa di dtk 0–6. Taruhan waktu baru di dtk 12–20,
  lebih lambat dari target ≤ 8 dtk (lihat keraguan 2).
- **T4 Keadilan twist:** lolos.
  - Ada 3 tanam: b6 (verbal), b8 (verbal), b9 (visual + verbal).
  - Tidak ada aturan dunia baru setelah dtk 20: aturan "pas di detik kedua" sudah ada di b2, dan si telat sudah ada di
    frame 0.
  - Dijelaskan satu kali saja.
- **T5 Lembar fakta dunia:**
  - aturan pas di detik kedua;
  - malam 3 → 12, dan b8–b13 terjadi di malam yang sama (12);
  - si telat bales di "3", tiap malam;
  - tidak ada yang kembali dari pojok;
  - fakta biologi bersumber (§13).
  Semua konsisten.
- **T6 Horizon narator:** kala kini, dengan gaya tidak langsung bebas.
  - "Nggak ada yang bales" dan "Pada laku, kayaknya" adalah tafsiran "kamu", bukan kebohongan narator. b5 langsung
    mengoreksi yang pertama, dan kata "kayaknya" menandai yang kedua sebagai dugaan.
  - Penonton tahu kesetiaan si telat lebih dulu daripada "kamu" (b7). Ini ironi dramatik yang disengaja.
- **T7:** nol moral, nol CTA dibacakan. Ada 2 lelucon (b4, b6), keduanya di babak awal. Zona b10–b12 bersih.
- **T8:** pola generik ≤ 2. Anafora "Dia…" di b10 disengaja, sebagai pola tiga dengan pukulan di kalimat ketiga.
- **T9 Baca keras:** kalimat terpanjang 9 kata. Rawan TTS:
  - "centang biru" (uji tekanan);
  - "si telat" (jangan dibaca "sitelat");
  - angka "1… 2… 3" hanya muncul sebagai teks layar, tidak dibacakan.
- **T10:** setiap baris punya visual. Hook, twist, dan jawaban lolos uji bisu lewat angka layar dan cahaya.
- **T11 Policy:** tidak ada agama, gore, bunuh diri, atau jumpscare. Pemangsaan hanya tersirat ("Dia lapar"), tanpa
  gambar. Padam = bersembunyi untuk bertahan hidup, bukan mengakhiri diri.

**Skor v3 (final)**
```
| Hook | Orig | Penasaran | Jelas | Konflik | Eskalasi | Emosi | Twist | Payoff | Ulang | Visual | Indonesia | Overall |
| 8 (b1) | 8 (b1,b10) | 8 (b2,b6→b10,b13) | 8 (b2,b10,b13) | 8 (b4,b5,b11) | 8 (b7→b11) | 8 (b7,b11–b13) | 8 (b6,b8,b9→b10) | 8 (b5↔b13, b1↔b13) | 8 (b1 frame 0, b6, b8) | 8 (b1,b6,b11) | 8 (b1,b5,b6) | 8,0 · terendah 8 |
```
- **Bukti Hook 8, bukan 9:** b1 langsung ganjil dan relatable. Tapi tetap dibuka dengan template "Kamu X", dan harga
  terbesarnya baru datang di b3.
- **Bukti Indonesia 8, bukan 9:** bahasanya sangat lokal ("centang biru", "pada laku", "si telat", "makan aja nggak").
  Latarnya padang generik karena faktanya milik genus Amerika Utara.
- **Kelemahan terbesar:** fakta kunci memaksa latar non-Indonesia, dan cerita memuat dua lapis rasa (takut, lalu
  hangat) dalam ±25 dtk terakhir.
- **Perbaikan yang disarankan:** uji di G4 apakah b9 bisa dipotong bila VO > 95 dtk. Kalau user ingin latar Indonesia,
  ganti fakta jangkar, jangan memindahkan *Photuris* ke Indonesia.

---

## 12. Langkah 8 · Paket untuk user (G4)

### Naskah final (salin)
```text
Kamu kunang-kunang. Nyalamu udah centang biru. Nggak ada yang bales.
Kalau ada yang suka, dia bales pas di detik kedua.
Hampir dua tahun kamu jadi larva. Jatah dewasamu cuma beberapa minggu. Makan aja nggak.
Malam ketiga, kamu manjat rumput paling tinggi. Nyala paling terang. [jeda 0.4s] Tetap centang biru.
Yang bales cuma si telat, cahaya kecil di bawah daun. Telat, berarti bukan.
Yang rame cuma pojok padang. Tiap malam ada yang ke sana, nggak ada yang balik. [jeda 0.4s] Pada laku, kayaknya.
Malam kedua belas. Nyalamu mulai redup. Si telat masih bales. Masih telat.
Lalu dari pojok itu… ada yang bales. Pas di detik kedua. Kayak udah hafal kodemu.
Makin dekat, rumputnya makin sepi. Padahal tiap malam ada yang ke sini.
Dia bukan jenismu. Dia cuma niru balasan jenismu. [jeda 1s] Dia lapar.
Satu kedip lagi, kamu sampai. [jeda 0.5s] Kamu pilih… padam.
[HENING 2.5s]
Di bawah daun, si telat kedip lagi. Telat, kayak tiap malam. [jeda 0.6s] Kali ini, kamu yang datang.
```
Teks layar (tidak dibacakan): dua centang biru (b1, b4) · "1… 2…" (b2, b8, b11) · "3" merah (b5, b7, b13) · "12"
(b7).

### Tiga titik yang paling diragukan
1. **Fakta vs. lokal.**
   - *Femme fatale* (*Photuris* memangsa *Photinus*) didokumentasikan di Amerika Utara, bukan Indonesia. Visual
     **tidak boleh** memakai kampung, sawah, atau bakau.
   - "Pas di detik kedua" juga penyederhanaan. Jeda balasan berbeda per spesies (±1–2 dtk pada *P. pyralis*) dan
     dipengaruhi suhu.
   - Narator tidak pernah menyebut lokasi, jadi naskahnya tidak salah. Tapi user perlu memutuskan apakah kehilangan
     rasa "kampung kita" sepadan.
2. **Taruhan waktu baru di dtk 12–20.** Luka "dibaca doang" terasa di dtk 0–6, tapi alasan kenapa balasan ini begitu
   penting (seluruh masa dewasa, tanpa makan) baru datang di b3. Kalau uji baca terasa lambat, tukar b2 dan b3 atau
   pendekkan b3.
3. **Dua lapis rasa di akhir.** Takut (b10) lalu hangat (b13) dalam ±25 dtk bisa terasa terburu-buru, atau malah
   membuat twist pemangsanya terasa "dilunakkan". Alternatif yang lebih gelap untuk G4: berhenti di b11 ("Kamu pilih…
   padam."), lalu b13 hanya gambar tanpa narasi.

### Tiga opsi judul (bentuk berbeda; situasi di ±35 karakter pertama)
1. **Pernyataan situasi:** "Kamu Kunang-kunang. Kodemu Cuma Dibaca, Nggak Dibales" (52 karakter)
2. **Pertanyaan** (jawabannya hanya ada di cerita): "Kalo Kamu Lahir Jadi Kunang-kunang, Siapa yang Bales Kodemu?"
   (60 karakter)
3. **Kontradiksi:** "Semua yang ke Pojok Itu Laku. Nggak Ada yang Pulang." (52 karakter)

Semua opsi lolos uji spoiler: tidak ada yang menyebut peniru atau "lapar".

### Konsep cover (D-062)
- **Shot:** close-up "kamu" menyala terang (b1/b4). Perut kuning-hijau menerangi wajah, mata besar sedikit sedih, dua
  centang biru besar di samping cahaya. Latar biru-ungu, **bukan hitam**.
- **Teks:** "CENTANG *BIRU*." / "NGGAK DIBALES".
- **Stiker merah:** "KUNANG-KUNANG".
- **Dilarang di cover:** cahaya besar si peniru (spoiler) dan apa pun yang menyiratkan pemangsaan.
- **Jujur:** kalimat cover muncul persis di b1 dan b4.

### Dibanding versi lama
| | "Tiga Kedip, Jeda" (lama) | "Centang Biru" (v3) |
|---|---|---|
| Frame 0 | kartu teks stempel, lalu layar hampir hitam | close-up terang + centang biru |
| Janji | fakta umur ("2 minggu") | pengalaman ("dibaca doang") |
| Keinginan | "dibalas sesama" (kabur) | dibales pas di detik kedua, sebelum jatah habis |
| Tengah | daftar 3 lelucon dunia manusia | usaha → penolakan → salah tafsir (masing-masing menanam) |
| Pemilik ending | anak kecil (mematikan lampu) | "kamu" (memilih padam, lalu datang) |
| Twist | "mereka ada dari tadi" (dibocorkan di L68), pesan lingkungan | peniru pemangsa (3 tanam), mengubah arti aturan di b2 |
| Penutup | "Ternyata dua minggu cukup…" (hampir nasihat) | "Kali ini, kamu yang datang." (tindakan) |
| Panjang | 177 kata, 18 baris, 106 dtk | 151 kata, 13 baris, ±81–92 dtk |
| Yang hilang | latar kampung + bakau Indonesia | — (risiko lokal, keraguan 1) |

---

## 13. Fakta & sumber (dicek 2026-11-26)
| Klaim di naskah | Status | Sumber |
|---|---|---|
| Betina *Photuris* meniru balasan cahaya betina *Photinus* untuk memikat lalu memangsa jantan *Photinus* (b10: "Dia bukan jenismu. Dia cuma niru balasan jenismu. Dia lapar.") | [TERVERIFIKASI] abstrak + 2 sumber sekunder | Lloyd, J. E. (1965). Aggressive mimicry in *Photuris*: firefly femmes fatales. *Science* 149(3684), 653–654. https://doi.org/10.1126/science.149.3684.653 (abstrak via https://scilit.com/publications/61f21a004a240576c71b7d5a195c200a) · The Conversation, "Why some fireflies become femme fatales in their race for survival" https://theconversation.com/why-some-fireflies-become-femme-fatales-in-their-race-for-survival-91252 (dibuka: mimikri, jantan menilai minat dari lamanya jeda balasan, kedua genus asli Amerika Utara) |
| Alasan "lapar": betina *Photuris* memperoleh steroid pertahanan (lucibufagin) dari jantan *Photinus* yang dimangsa | [RISET] dibaca lewat ringkasan, tidak dibuka langsung | Eisner, T. dkk. (1997). Firefly "femmes fatales" acquire defensive steroids (lucibufagins) from their firefly prey. *PNAS* 94, 9723–9728. https://pmc.ncbi.nlm.nih.gov/articles/PMC23257 |
| Betina membalas kedipan jantan setelah jeda pendek khas spesies ("pas di detik kedua") | [TERVERIFIKASI] dengan catatan penyederhanaan | Wikipedia, *Photinus pyralis* (dibuka): balasan betina datang "after a 1 to 2 second delay" https://en.wikipedia.org/wiki/Photinus_pyralis · The Conversation (di atas). Jeda berbeda per spesies dan dipengaruhi suhu. |
| Larva hidup 1–2 tahun di tanah; dewasa beberapa minggu; banyak dewasa tidak makan (b3) | [TERVERIFIKASI] | CBS News, "fireflies… larvae life underground" (dibuka: larva 1–2 tahun tergantung spesies; sebagian dewasa tidak makan) https://www.cbsnews.com/news/fireflies-summer-adult-emergence-larvae-life-underground · Wikipedia *Photinus pyralis* (larva kadang sampai 2 tahun; dewasa ±3 minggu–2 bulan; "most *Photinus* fireflies do not eat") |

**Tidak dipakai (alternatif yang kalah), karena itu tidak diverifikasi:** cahaya larva sebagai sinyal peringatan (C2)
dan kedip serempak *Pteroptyx* (C3; sumbernya ada di versi lama L165–170).

## 14. Catatan untuk sistem (temuan uji, bukan keputusan)
1. **D-019/D-045/D-046 vs. naskah tanpa Panitia.** D-045 mewajibkan kalimat aturan setelah stempel, dan D-046 menyebut
   Panitia hadir di 3 titik. Sementara itu H-04 dan preseden D-051 mendorong lore tipis atau nol. Naskah ini tidak
   memakai surat tugas sama sekali, karena kartu teks di frame 0 adalah salah satu temuan diagnosis (#2). Ini **tidak
   diselesaikan sepihak**.
   - Opsi G4 yang paling tipis: stempel "TUGAS: NYALA." dipasang **setelah** frame 0 yang bergerak, tanpa kalimat
     aturan dibacakan.
   - Perlu dicatat di `open-questions.md` oleh user.
2. **Batas "taruhan ≤ 8 dtk"** (Langkah 3) sulit dipenuhi kalau taruhan terbesar butuh fakta pengantar. Usul: bedakan
   taruhan *rasa* (≤ 8 dtk) dari taruhan *harga* (≤ 20 dtk). Ini hipotesis, belum aturan.
3. **Rubrik membantu menemukan masalah, tapi tidak memisahkan 7,9 dari 8,0.** Selisihnya satu kriteria (Emosi). Hasil
   ini sebaiknya dibaca sebagai "siap dipoles di G4", bukan "lebih baik dari versi lama sebesar X".
