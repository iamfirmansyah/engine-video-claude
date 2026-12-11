# Uji sistem 02 · Gelas ("Kalo kamu jadi gelas")

> Uji akhir Story Intelligence System (D-082) · 2026-11-26 · konsep D
> **Status:** draf terbaik untuk G4. Belum dikunci user. Tidak ada VO, audio, atau render. Tidak ada file lain yang
> diubah.
> **Modul yang dibaca:** 04 · 05 · 06 · 09 · 10 · 11 · 13 · 14 (penuh); 07 dan 08 (TL;DR + prinsip inti saja). Ditambah
> `engine/story-director.md`, `engine/scoring.md`, `learning/hypotheses.md`, `CLAUDE.md` sistem, dan `CLAUDE.md` root
> (policy).
> **Bahan versi lama:**
> - `docs/fase2/naskah/01-gelas-tamu.md` (**v1-L##**), `01-gelas-tamu-v2.md` (**v2-L##**), `01-gelas-tamu-v5.md`
>   (**v5-L##**); L## = nomor baris file;
> - `docs/fase2/review-naskah.md`;
> - `.claude/skills/story-research/references/lessons-from-our-episodes.md`;
> - `docs/decisions.md` (D-026, D-033, D-034, D-048).
> **Fakta nyata di naskah:** 2 klaim + 1 hitungan, semua bersumber dan dicek 2026-11-26 (§13).

## 0. Ringkasan
- **Pendekatan terpilih:** D1 *"Nol koma empat detik"*.
  - Mesin: **Absurd POV** ("kamu" mengalami jatuh dari meja sebagai gelas, dari dalam), dengan bumbu **Ironi** (selamat
    dari lantai, tapi pensiun karena goresan kecil, lalu serumah dengan sendok yang menggoresmu).
  - Struktur: **three-act dipadatkan dalam waktu nyata**. Ceritanya satu kali jatuh, 0,39 dtk, diregangkan; kilas
    balik terjadi di dalam momen jatuh itu. Struktur ini berbeda dari konsep C (misteri tertutup).
- **Naskah final v2:** 127 kata, estimasi ±68–77 dtk.
- **Skor:** v1 7,4 → v2 **8,3** (8,25). Nilai terendah 7 (Emosi).
- **Kelemahan terbesar:** emosinya lebih ringan (pahit-lucu) dibanding tiga hit kita yang bertema kehilangan, jadi ada
  risiko "lucu, lalu lupa".

---

## 1. Diagnosis versi lama ("Gelas Tamu" v1, v2, v5)

**Data [TERVERIFIKASI]:**
- Penilaian user: "gak menarik", "jelek banget". Yang diminta: **POV murni jadi gelas** seperti Meteor, bukan cerita
  keluarga (lessons; D-048).
- v3 sempat dikunci untuk rekaman (D-034), lalu seluruh versi v2–v5 ditunda (D-048). Tidak pernah diunggah, jadi tidak
  ada data performa.

**Inti masalahnya [INTERPRETASI]:** keinginan gelas di semua versi adalah **"dipakai"**. Keinginan itu hanya bisa
dipenuhi orang lain. Akibatnya protagonis pasif bukan karena eksekusi, tetapi karena **desain premis**. Semua revisi
memoles kalimat di atas premis yang tidak bisa diaktifkan.

| # | Masalah | Bukti (baris) | Kenapa ini masalah | Label |
|---|---|---|---|---|
| 1 | Keinginan pasif by design: "Tugasmu cuma satu: dipakai"; "Kapan kamu akhirnya dipakai?". Satu-satunya tindakan, "berkilau sekuat tenaga", diakui naskah sendiri sebagai "cuma itu yang bisa dilakukan gelas". | v5-L6, v5-L22, v5-L29 | Lessons #3 dan modul 06 prinsip 2: "kamu" harus mencoba, memilih, dan menanggung taruhan. | [TERVERIFIKASI user; INTERPRETASI sebab] |
| 2 | Bukan POV benda. Gelas menonton keluarga dari lemari, dan pengalaman fisik jadi gelas (panas, sendok, sabun, jatuh) hampir tidak ada. Montase bertahun-tahun memakai kamera terkunci. | v1-L65 (POV lemari), v1-L112–122, v2-L102–108 | Itulah yang ditolak D-048: yang diminta pengalaman jadi benda itu, bukan drama yang disaksikan benda itu. | [TERVERIFIKASI keputusan] |
| 3 | Cerita pindah tangan. Twist dan emosi puncak milik Ibu ("Orang itu… dia sendiri"; "Ibu juga menunggu"; video call anak-anak). | v1-L139–140, v2-L120, v5-L27–28, v5-L31 | Modul 06 prinsip 7 (*Gelas Tamu* adalah contoh negatifnya). | [TERVERIFIKASI pola] |
| 4 | Lore + suara kedua: salah ketik "24 jam", RALAT "SAMPAI DIPAKAI", Darto berdialog, kalimat aturan Panitia sebelum premis, CTA Darto. | v1-L13, v1-L19–21, v1-L92–108, v5-L20, v5-L26, v5-L34 | H-04 (lore tebal menurunkan kejelasan). Juga melanggar aturan satu narator (D-053/D-082) bila dibuat sekarang. | [TERVERIFIKASI] |
| 5 | Hook diumumkan dan tidak bertaruhan: "KAMU MENJADI GELAS" + "Hari pertama kamu jadi gelas… semuanya baik-baik aja". Di v5, premis baru datang setelah kalimat lore. | v1-L8–9, v1-L48, v5-L20–21 | Lessons #7 dan modul 05 prinsip 1. Taruhan tidak terasa di dtk 0–8. | [INTERPRETASI] |
| 6 | Taruhan tak dirasakan. "Risiko: Pecah" disebut di surat tapi tidak pernah jadi ancaman. "Tidak dipakai" bukan kehilangan yang terasa dalam 60 dtk. | v1-L36, v2-L98–99 | Modul 07 P2: taruhan harus konkret dan personal. | [INTERPRETASI] |
| 7 | Moral diucapkan + CTA ("Ternyata yang istimewa bukan tamunya…"; "Barang terbaik di rumahmu… lagi nunggu tamu siapa?"). | v5-L7, v5-L11, v5-L32, v5-L34 | T7 modul 14: reaktansi. Lessons: *Janji Jam Enam* gagal karena hal yang sama. | [TERVERIFIKASI pola] |
| 8 | Bacaan gelap yang tidak disengaja: Ibu tua minum sendirian lalu "SELESAI" ke arsip bisa terbaca "teh terakhir". | `review-naskah.md` baris 11; v1-L145–151 | Tambalan v2 (pagi berikutnya) menambah adegan, bukan memperbaiki premis. | [TERVERIFIKASI review] |

### 1.1 Yang bisa diselamatkan
- **"Kamu takut pecah"** (v2-L98). Ini ketakutan yang benar untuk sebuah gelas, dan sekarang jadi seluruh premis.
- **"Risiko: Pecah"** (v1-L36). Dulu hanya hiasan surat, sekarang jadi taruhan utama.
- **Rasa kelas sosial benda** ("Gelas biasa dipakai. Kamu… dipajang", "Kamu kan… buat tamu"; v2-L55–56, v2-L64). Ini
  pengamatan yang sangat Indonesia. Dibalik jadi identitas: kamu gelas **warung**, gelas pertama yang diisi teh tiap
  jam lima pagi.
- **Kehormatan "rak harian"** (v2-L124). Gagasan bahwa dipakai sehari-hari itu berharga dipertahankan lewat
  "gelas pertama".
- **Aset produksi:** rig gelas (mata di badan, syal merah) dan look C dari style frame Gelas Tamu (D-033). Perlu
  disesuaikan ke bentuk gelas belimbing yang bergaris. SFX "ting" (v1-L59) dipakai di titik puncak.

---

## 2. Tiga pendekatan berbeda

**D1 · "Nol koma empat detik"** (Absurd POV + Ironi; three-act dalam waktu nyata)
Kamu gelas belimbing warung yang baru lepas dari tangan. Dalam 0,39 dtk kamu mengingat rekormu (tiga tahun nol
retak), sendok yang tiap pagi menggoresmu, dan tukang kaca di seberang yang mematahkan kaca di garis goresnya. Kamu
memutar badan supaya goresan itu tidak kena lantai. Kamu selamat, tapi retak rambut, lalu pensiun jadi tempat sendok.

**D2 · "Kamu dulu pasir"** (Existential; kishōtenketsu melingkar)
- *Ki:* kamu butir pasir pantai.
- *Shō:* dibakar jadi gelas, dipakai bertahun-tahun.
- *Ten:* pecah.
- *Ketsu:* pecahanmu digulung ombak dan kembali jadi bagian pantai.

**D3 · "Dua ribu tahun lagi"** (Satire/Ironi; lompatan waktu)
Kamu gelas warung paling biasa. Semuanya pecah, warungnya tutup, orang-orangnya berganti, tapi kamu bertahan. Dua ribu
tahun kemudian kamu dipajang di museum dengan label yang salah besar.

| | **D1 Nol koma empat detik** | D2 Kamu dulu pasir | D3 Dua ribu tahun lagi |
|---|---|---|---|
| Mesin + struktur | Absurd POV (+ Ironi) · three-act waktu nyata + kilas balik di dalam momen | Existential · kishōtenketsu melingkar | Satire/Ironi · eskalasi waktu (lompatan tahun) |
| Frame pertama | gelas belimbing melayang miring, teh membeku jadi butiran di udara, mata melotot, timer "0,39" | butir pasir bermata besar dan bersyal merah di pantai, lalu masuk tungku | gelas belimbing di vitrin museum, label "PIALA BANGSAWAN ABAD 21" |
| Kalimat pertama | "Kamu gelas belimbing. Dan kamu baru lepas dari tangan." | "Sebelum jadi gelas, kamu pantai." | "Dua ribu tahun lagi, kamu masuk museum. Labelnya salah." |
| Mekanisme emosi | tegang-lucu (jam berjalan + waktu yang diregangkan) → "aha" (2+2 tukang kaca) → lega → pahit-lucu (pensiun, serumah dengan musuh) | kagum tenang; "pecah bukan akhir" | geli → getir: yang paling remeh justru yang paling awet |
| Fakta jangkar | kaca patah di garis/cacat permukaan (Griffith 1921; cara tukang kaca memotong); waktu jatuh dari meja | kaca dari pasir silika; terbentuknya kaca laut (belum diverifikasi; tidak dipakai) | daya tahan kaca kuno (belum diverifikasi; tidak dipakai) |
| Peran "kamu" | aktif: mengingat, merencanakan, menggeliat, memutar, memilih sisi | pasif: dibuat, dipakai, dipecah, digulung | pasif: bertahan karena kebetulan, jadi saksi |
| Risiko utama | fisika kartun; emosi lebih ringan | mengulang montase bertahun-tahun Gelas Tamu (v1-L112–122) + rawan jadi nasihat | mengulang lompatan tahun; "kamu" cuma saksi; lelucon akhir tanpa taruhan |
| Sesuai D-048 (POV murni)? | **ya**, seluruhnya dari dalam tubuh gelas | sebagian | tidak; cenderung kisah orang-orang di sekitarnya |

**Dipilih: D1.**
- Ini satu-satunya pendekatan di mana gelas **bertindak**, dan tindakannya menentukan hasil.
- Taruhannya terasa di frame 0, karena semua orang pernah melihat gelas jatuh.
- Pengalamannya murni pengalaman benda: gravitasi, goresan, sendok, ubin.
- Faktanya bukan hiasan, tapi kunci yang dipakai "kamu" untuk menyelamatkan diri.

**Kenapa dua lainnya kalah:**
- **D2:** indah tapi pasif. Kishōtenketsu tanpa "kamu" yang mengalami *ten* secara aktif adalah persis mode gagal yang
  diperingatkan modul 04 P4. Bentuk melingkarnya juga mendorong ke nasihat "pecah bukan akhir".
- **D3:** cover-nya paling lucu, tapi "kamu" bertahan karena nasib, bukan pilihan. Strukturnya (tahun berganti di
  sekitar benda yang diam) adalah mesin yang sama yang membuat Gelas Tamu ditolak.

---

## 3. Langkah 1 · Evaluasi ide (D1)
| Butir | Nilai | Alasan |
|---|---|---|
| Menarik | ya | "Kamu gelas yang lagi jatuh dari meja. Sisa nol koma empat detik." |
| Langsung paham ≤ 3 dtk | ya | Gelas melayang di atas ubin terbaca tanpa suara. |
| Kail emosi | **lemah** → ditambal | Jatuh saja hanya menegangkan. Tambalan: identitas (gelas pertama tiap jam lima pagi, rekor nol retak) + luka kecil harian (goresan) + harga akhir (pensiun). |
| Visual | ya | Slow-mo di udara, timer, tukang kaca, "TING", tempat sendok. |
| Muat narasi pendek | ya | Satu momen, satu tujuan. |
| Potensi naratif | **lemah** → ditambal | Satu momen 0,39 dtk rawan datar. Tambalan: kilas balik yang menanam (sendok, tukang kaca), lalu rencana → komplikasi → pilihan → coda ironis. |

Hasil: 0 "tidak", 2 "lemah" (ditambal). Ide lanjut.

## 4. Langkah 2 · Mesin cerita
- **Mesin utama: Absurd POV.** "Kamu" mengalami hidup sebagai benda, dengan rasa akhir geli → merenung. Aturan
  absurdnya satu: waktu jatuh 0,39 dtk diregangkan, dan timer di layar hampir tidak bergerak selama narator bicara.
  Logikanya tetap disiplin: timer turun **hanya** saat "kamu" bertindak, dan membeku di 0,31 selama kilas balik.
- **Bumbu: Ironi.** Kamu menang melawan lantai tapi kalah oleh goresan kecil. Musuhmu kini tinggal di dalammu.
- **Kenapa bukan Dark Comedy:** pecahnya "kamu" sebagai punchline adalah kesialan besar milik "kamu" pada jarak dekat.
  Itu tidak lucu (modul 10 prinsip 3). Ada juga bahaya tambahan: premis "pecah/jatuh" yang dibuat lucu bisa terbaca
  sebagai menyakiti diri. Karena itu ceritanya dibuat **berjuang supaya tidak pecah**.
- **Kenapa bukan Existential (D2):** pasif, dan bentuknya mendorong ke nasihat.
- **Struktur: three-act dipadatkan dalam waktu nyata** (modul 04 §4.1: tujuan + rintangan + satu pilihan mahal).
  - Setup: dtk 0–9 (jatuh + jam).
  - Kilas balik penanam: dtk 9–37 (timer membeku).
  - Konfrontasi: dtk 37–58 (rencana → aksi → komplikasi → pilihan).
  - Klimaks: dtk 58–60 (hening, "TING").
  - Resolusi: dtk 60–79 (retak, pensiun, tempat sendok).
- **Busur:** *Icarus* kecil (naik: selamat → turun: pensiun), ditutup pahit-lucu.
- **Beda dari konsep C (kunang):** di sana misteri tertutup lintas 12 malam; di sini satu momen waktu nyata.

## 5. Langkah 3 · Arsitektur
- **Premis sentral:** Kamu gelas belimbing yang baru lepas dari tangan, dan kamu punya nol koma empat detik buat nggak
  pecah.
- **Tokoh utama:** gelas belimbing warung (badan bergaris), mata besar di badan, syal merah di pinggang. Ada satu
  goresan tipis di badan: ciri visual sekaligus tanam.
- **Motivasi:**
  - *want:* mendarat tanpa pecah, menjaga rekor nol retak dan tempatmu sebagai gelas pertama tiap pagi;
  - *need:* berhenti mengabaikan luka kecil (goresan) yang ternyata menentukan nasibmu. Perubahannya diwujudkan oleh
    ending, bukan diucapkan.
- **Konflik:** gravitasi + waktu (0,39 dtk), lalu goresan lama yang menghadap lantai.
- **Taruhan:**
  - pecah: dtk 0–9;
  - rekor dan identitas: dtk 9–19.
- **Eskalasi:**
  1. jatuh, dengan jam berjalan;
  2. MAKA kamu berencana mendarat pakai bagian paling tebal;
  3. TAPI goresan menghadap lantai;
  4. MAKA kamu melakukan satu putaran terakhir di sisa 0,07 dtk.
- **Curiosity gap:**
  - utama: "pecah nggak?" (dtk 0 → 60–66);
  - kecil: "kenapa goresan diceritakan?" (dtk 19 → 47–53);
  - kecil: "apa akibat retak?" (dtk 60 → 66–79).
- **Pivot:** dtk ±47–53 (b8). Tanamnya: frame 0 (goresan berkilau di badan), b4 (verbal + close-up), b5 (verbal +
  visual tukang kaca).
- **Twist akhir (ironi):** b13. Tanamnya: b3 (identitas: gelas pertama) dan b4 ("musuhmu cuma satu: sendok").
- **Payoff emosional:** pahit-lucu. Kamu selamat, tapi pensiun, dan kini tinggal serumah dengan yang melukaimu.
- **Ending:** "Sekarang kamu tempat sendok. Termasuk… yang itu." Sendok tua masuk ke dalammu, dan kalian saling lirik.
- **Panitia:** tidak dipakai (H-04). Lihat §14.

## 6. Langkah 4 · Desain retensi (detik = estimasi naskah v2)
| # | Detik | Kejadian (yang terlihat) | Pertanyaan yang masih terbuka | Info baru | Tegangan |
|---|---|---|---|---|---|
| 1 | 0–5 | gelas melayang, teh beku di udara, tangan terbuka di atas | pecah nggak? | kamu gelas, sedang jatuh | 4 |
| 2 | 5–9 | garis ukur 75 cm; timer 0,39 → 0,38 | waktunya cukup? | jam: 0,4 dtk | 4 |
| 3 | 9–19 | kilas balik: papan "HARI TANPA RETAK: 1.095"; teh pertama jam lima pagi | apa yang dipertaruhkan? | rekor + identitas | 3 |
| 4 | 19–28 | sendok mengaduk brutal; satu garis tipis tertinggal | kenapa ini diceritakan? | musuh + goresan (tanam) | 3 |
| 5 | 28–37 | tukang kaca menggores lalu "krek"; kamu menutup mata pakai syal | — | kaca patah di garis gores (fakta, tanam) | 3 |
| 6 | 37–40 | kembali ke udara; panah ke dasar gelas | rencananya jalan? | rencana | 4 |
| 7 | 40–47 | kamu menggeliat; teh menyiram sarung pelanggan; timer 0,18 | berhasil berputar? | aksi | 4 |
| 8 | 47–53 | musik berhenti; garis tipis menghadap ubin; timer 0,07 | masih bisa diselamatkan? | komplikasi | 5 |
| 9 | 53–58 | putaran terakhir; garis ke atas; timer 0,01 | berhasil? | pilihan | 5 |
| 10 | 58–60 | hening; "TING"; goyang, lalu berdiri | pecah? | mendarat | 5 |
| 11 | 60–66 | retak rambut merambat dari garis, lalu berhenti | apa akibatnya? | selamat tapi luka | 3 |
| 12 | 66–73 | Bu Ning memutar-mutar kamu di bawah lampu; papan rekor jadi "0" | dibuang? | pensiun | 3 |
| 13 | 73–79 | kamu di meja kasir berisi sendok; sendok tua masuk | — | ironi akhir | 2 |

**Cek tabel:**
- **Bosan:** tidak ada baris tanpa info baru. b3–b5 (kilas balik) adalah zona paling rawan. Penyelamatnya: tiap baris
  menanam sesuatu yang dituai, dan timer yang membeku di pojok adalah lelucon visual yang menjaga tegangan.
- **Kurva:** kurvanya **tidak** naik dari bawah. Ia dimulai tinggi (in medias res, 4), turun ke 3 di kilas balik, lalu
  naik ke 5. Kilas balik itulah satu-satunya jeda napas sebelum puncak. Ini menyimpang dari pola "naik secara umum",
  dan disengaja: hook-nya justru bahayanya.
- **Dua baris terlemah dan alternatifnya:**
  - **b6** ("Oke. Fokus. Bagian paling tebalmu: pantat."). Alternatif: "Rencanamu satu: mendarat pakai bagian paling
    tebal. Pantat." Lebih jelas, tapi 3 kata lebih panjang dan kurang lucu. Tetap memakai v2.
  - **b12** ("Bu Ning muter-muter kamu di bawah lampu…"). Alternatif: "Bu Ning nerawang kamu di bawah lampu. Di warung,
    retak artinya pensiun." Kata "nerawang" lebih hidup dan sangat lokal, tapi rawan salah ucap TTS. Ditawarkan di
    G4.
- **Ending:** sepadan. Ending menjawab "pecah nggak?" (tidak), membayar goresan (retak di garis itu), dan membalik
  identitas (dari gelas pertama jadi tempat sendok). Kata terakhir ("yang itu") adalah callback ke b4.
- **Cliffhanger palsu:** tidak ada. Ketegangan datang dari waktu yang nyata menipis.

**Buku besar loop (modul 05 §6.3)**
| Loop | Dibuka | Kalimat/visual | Dibayar | Pembayaran |
|---|---|---|---|---|
| utama | 0–9 (b1–b2) | "baru lepas dari tangan… nol koma empat detik" | 58–66 (b10–b11) | nggak pecah, cuma retak rambut |
| goresan | 0 (visual), 19–28 (b4) | "Bekasnya: satu garis tipis." | 47–53 (b8) | garis itu menghadap lantai |
| tukang kaca | 28–37 (b5) | "patah sendiri… persis di garis goresnya" | 47–58 (b8–b9), 60–66 (b11) | 2+2 penonton; retak muncul di garis itu |
| identitas | 9–19 (b3) | "gelas pertama yang diisi teh" | 66–79 (b12–b13) | pensiun, jadi tempat sendok |
| musuh | 19–28 (b4) | "Musuhmu cuma satu: sendok Bu Ning." | 73–79 (b13) | "Termasuk… yang itu." |

---

## 7. Langkah 5 · Naskah v1 (draf pertama, 130 kata, ±68–77 dtk)
| # | Narasi v1 | Fungsi |
|---|---|---|
| 1 | Kamu gelas belimbing. Dan kamu baru lepas dari tangan. | hook |
| 2 | Dari meja ke lantai: nol koma empat detik. | jam |
| 3 | Kamu bukan gelas tamu. Kamu gelas warung. Tiga tahun, nol retak. | taruhan |
| 4 | Musuhmu cuma satu: sendok Bu Ning. Tiap pagi dia ngaduk kamu kayak lagi nagih utang. | tanam + lelucon |
| 5 | Di seberang warung ada tukang kaca. Kacanya cuma digores… terus patah sendiri. Persis di garis itu. | tanam (fakta) |
| 6 | Oke. Fokus. Bagian paling tebalmu: pantat. | rencana + lelucon |
| 7 | Kamu buang tehnya biar bisa muter. Maaf, Mas. | aksi + lelucon |
| 8 | Lalu kamu lihat garis itu. Goresan sendok. [jeda 1s] Menghadap… ke lantai. | belok |
| 9 | Kaca itu kuat. Yang bikin dia pecah biasanya goresan kecil. | fakta |
| 10 | Satu putaran lagi. Garis itu kamu lempar ke atas. | pilihan |
| 11 | [HENING 1.5s] | puncak |
| 12 | Kamu nggak pecah. Cuma retak rambut. Di garis itu. | jawab |
| 13 | Bu Ning muter-muter kamu di bawah lampu. Buat warung, retak artinya pensiun. | harga |
| 14 | Sekarang tugasmu nampung sendok. Termasuk… yang itu. | ironi akhir |

**Skor v1**
```
| Hook | Orig | Penasaran | Jelas | Konflik | Eskalasi | Emosi | Twist | Payoff | Ulang | Visual | Indonesia | Overall |
| 8 (b1–b2) | 8 (b1,b5) | 8 (b1→b12) | 8 (b1,b8,b14) | 7 | 7 | 6 | 6 | 7 | 7 | 9 (b1,b5,b11,b14) | 8 (b1,b4,b5) | 7,4 · terendah 6 |
```
**Kelemahan terbesar:**
- Taruhannya cuma statistik ("nol retak"), jadi pensiun di b13 tidak terasa sebagai kehilangan.
- Twist akhir hanya punya satu tanam (b4).
- b9 menjelaskan belokan yang sudah diperlihatkan b5.

**Perbaikan:**
- Beri gelas identitas yang bisa hilang (gelas pertama tiap pagi).
- Tanam "garis tipis" secara verbal di b4.
- Buang b9.

## 8. Langkah 6 · Edit tanpa ampun (modul 14) → v2
| Uji | Baris | Masalah | Perbaikan |
|---|---|---|---|
| T4.6 | b9 | twist dijelaskan dua kali (b5 sudah memperlihatkan tukang kaca) | b9 dihapus. Kata "dikit" dipindah ke b5 supaya faktanya utuh di sana: "digores dikit… patah sendiri". |
| T2 | b2, b8 | "Dari", "Goresan sendok." menarasikan gambar | dipotong |
| T8 | b1, b3 | b3 dibuka dengan dua kalimat "Kamu…" tepat setelah b1 | b3 dibuka "Tiga tahun di warung ini, nol retak." |
| T3 | b3 | "Kamu bukan gelas tamu" adalah lelucon dalam (rujukan ke episode gagal kita) yang tidak dimengerti penonton baru | diganti taruhan identitas: "Tiap jam lima pagi, kamu gelas pertama yang diisi teh." |
| T4.1 | b4, b13 | twist akhir hanya punya satu tanam | b4 ditambah "Bekasnya: satu garis tipis." Goresan juga tampak di frame 0. Kata "garis" kini jadi motif (b4 → b5 → b8 → b9 → b11). |
| T5 | b7 | "Kamu buang tehnya biar bisa muter" terdengar seperti penjelasan fisika (dan salah) | "Kamu goyang sekuat tenaga." Ini aksi kartun, bukan klaim. |
| T9/T7 | b11 | hening 1,5 dtk terlalu pendek untuk puncak | 2 dtk, diisi gerak (memantul, goyang, berdiri) |
| T2 | b14 | "tugasmu nampung sendok" berbelit | "Sekarang kamu tempat sendok." Identitas berubah dalam empat kata. |
| T11 | b3 (calon) | kata "subuh" sempat dipertimbangkan; asal katanya waktu ibadah | dipakai "jam lima pagi" (aturan tanpa referensi agama) |

Hasil potong: ±33 kata v1 (±25%) dibuang. Sebagian besar ruangnya diisi tanam dan taruhan, sesuai aturan modul 14
"setelah memotong, baru menambah". Bersihnya 130 → 127 kata.

**Diff v1 → v2 (ringkas)**
| # (v2) | v1 | v2 |
|---|---|---|
| 2 | Dari meja ke lantai: nol koma empat detik. | Meja ke lantai: nol koma empat detik. |
| 3 | Kamu bukan gelas tamu. Kamu gelas warung. Tiga tahun, nol retak. | Tiga tahun di warung ini, nol retak. Tiap jam lima pagi, kamu gelas pertama yang diisi teh. |
| 4 | …Tiap pagi dia ngaduk kamu kayak lagi nagih utang. | …Ngaduknya kayak lagi nagih utang. Bekasnya: satu garis tipis. |
| 5 | Di seberang warung… Kacanya cuma digores… Persis di garis itu. | Seberang warung… Kacanya cuma digores dikit… Persis di garis goresnya. |
| 7 | Kamu buang tehnya biar bisa muter. Maaf, Mas. | Kamu goyang sekuat tenaga. Tehnya tumpah ke sarung orang. Maaf, Mas. |
| 8 | Lalu kamu lihat garis itu. Goresan sendok. [jeda 1s] Menghadap… ke lantai. | Lalu kamu lihat garis tipis itu. [jeda 1s] Menghadap… ke lantai. |
| — | Kaca itu kuat. Yang bikin dia pecah biasanya goresan kecil. | (dihapus) |
| 10 | [HENING 1.5s] | [HENING 2s] |
| 11 | Kamu nggak pecah. Cuma retak rambut. Di garis itu. | Kamu nggak pecah. [jeda 0.6s] Cuma retak rambut. Di garis itu. |
| 13 | Sekarang tugasmu nampung sendok. Termasuk… yang itu. | Sekarang kamu tempat sendok. [jeda 0.6s] Termasuk… yang itu. |

## 9. Naskah final v2 (127 kata · ±68–77 dtk pada 1,75–2,0 kata/dtk + 4,2 dtk jeda tambahan)
Satu narator (George). Tanpa CTA yang dibacakan. Tanpa Panitia. Bu Ning hanya tampil sebagai tangan, tanpa suara.

| # | Narasi | Fungsi | Visual |
|---|---|---|---|
| 1 | Kamu gelas belimbing. Dan kamu baru lepas dari tangan. | **HOOK** (in medias res + taruhan) | Frame 0 sudah bergerak, slow-mo. Gelas belimbing (badan bergaris khas warung) miring di udara. Teh manis menyembur jadi butiran yang membeku. Mata besar melotot, syal merah berkibar. Tangan terbuka (blur) di atas, ubin teraso di bawah. Timer "0,39 dtk" kanan atas. Satu goresan tipis berkilau di badanmu (tanam, tidak disorot). |
| 2 | Meja ke lantai: nol koma empat detik. | jam (fakta/hitungan) | Garis ukur "75 cm" turun dari tepi meja ke ubin. Timer 0,39 → 0,38. |
| 3 | Tiga tahun di warung ini, nol retak. Tiap jam lima pagi, kamu gelas pertama yang diisi teh. | taruhan: rekor + identitas | Kilas balik (warna hangat; timer membeku di 0,31 di pojok, gag visual). Papan ala K3: "HARI TANPA RETAK: 1.095". Jam dinding 05.00, teko menuang teh pertama ke dalammu. Kamu membusung. |
| 4 | Musuhmu cuma satu: sendok Bu Ning. Ngaduknya kayak lagi nagih utang. Bekasnya: satu garis tipis. | tanam 1 (verbal + visual) + lelucon 1 | Sendok mengaduk brutal, SFX "kriiit" kecil. Close-up: satu garis tipis tertinggal di badanmu, berkilau. |
| 5 | Seberang warung ada tukang kaca. Kacanya cuma digores dikit… terus patah sendiri. Persis di garis goresnya. | tanam 2 (fakta) | Dari rak, kamu menonton ke seberang jalan: tukang kaca menggores lembaran kaca, mengetuk, "krek", patah rapi di garis. Kamu menutup mata pakai ujung syal. |
| 6 | Oke. Fokus. Bagian paling tebalmu: pantat. | rencana + lelucon 2 | Kembali ke udara; timer 0,26. Panah diagram kartun menunjuk dasar gelas. Kamu mengangguk serius. |
| 7 | Kamu goyang sekuat tenaga. Tehnya tumpah ke sarung orang. Maaf, Mas. | aksi + lelucon 3 | Kamu menggeliat. Teh menyiram sarung pelanggan yang melongo. Dasar mulai menghadap ubin. Timer 0,18. |
| 8 | Lalu kamu lihat garis tipis itu. [jeda 1s] Menghadap… ke lantai. | **BELOK** | Musik berhenti, low hit lembut, push-in dengan roll 3–5°. Close-up garis tipis berkilau, menghadap ubin yang makin dekat. Timer 0,07. |
| 9 | Satu putaran lagi. Garis itu kamu lempar ke atas. | **PILIHAN** | Putaran terakhir. Garis berpindah ke atas, dasar tepat ke bawah. Timer 0,01. |
| 10 | [HENING 2s] | puncak | Dasar menyentuh ubin: "TING" (kecil, jernih, tidak keras). Memantul sedikit, goyang… goyang… berdiri. Timer 0,00. |
| 11 | Kamu nggak pecah. [jeda 0.6s] Cuma retak rambut. Di garis itu. | jawab + bayar tanam | Close-up: retak halus merambat pendek dari garis tipis, lalu berhenti. Kamu menahan napas. |
| 12 | Bu Ning muter-muter kamu di bawah lampu. Buat warung, retak artinya pensiun. | harga (ironi) | Tangan Bu Ning mengangkatmu ke bawah lampu bohlam, memutar pelan, geleng kecil. Di dinding, angka 1.095 di papan diganti "0". |
| 13 | Sekarang kamu tempat sendok. [jeda 0.6s] Termasuk… yang itu. | **IRONI AKHIR** (callback b4) | Meja kasir: kamu berisi sendok-sendok. Tangan menjatuhkan satu sendok tua (yang dari b4) ke dalammu, "ting". Kalian saling lirik. Tahan 1,5 dtk, lalu potong. |

## 10. QC ringkas (modul 14)
- **T1 Cerita ulang:** lolos. "Gelas belimbing yang jatuh dari meja memutar badan supaya goresan lamanya nggak kena
  lantai; selamat, tapi retak, lalu pensiun jadi tempat sendok."
- **T2 Hapus baris:** lolos. Tiap baris sudah diuji. ±25% kata v1 dibuang dan diganti tanam (lihat §8).
- **T3 TAPI/MAKA:** lolos (eskalasi §5). Taruhan terasa di dtk 0–5.
- **T4 Keadilan twist:** lolos.
  - Belokan b8 punya 3 tanam: frame 0, b4, b5. Ironi akhir punya 2 tanam: b3, b4.
  - Tidak ada aturan baru setelah dtk 20.
  - Tidak ada kebetulan yang menyelamatkan: kamu selamat karena putaranmu sendiri.
  - Tidak dijelaskan dua kali.
- **T5 Lembar fakta dunia:**
  - timer turun hanya saat ada aksi, dan beku di 0,31 selama kilas balik;
  - rekor 1.095 hari = tiga tahun;
  - goresan ada di sisi yang sama sejak frame 0;
  - retak muncul di garis itu;
  - fakta + hitungan bersumber (§13).
  Konsisten.
- **T6 Horizon narator:** kala kini, dekat dengan pikiran "kamu" ("Oke. Fokus."). Narator tidak membuat klaim fisika
  palsu. Goyang dan putar adalah aksi kartun, bukan penjelasan.
- **T7:** nol moral, nol CTA. Ada 3 lelucon verbal (b4, b6, b7), semua sebelum belokan. Zona b8–b11 bersih. Callback
  kering di b13 diizinkan karena rasa akhirnya pahit-ironis (modul 10 §F).
- **T8:** tidak ada klise generik; tidak ada kalimat "Kamu…" yang beruntun lebih dari dua.
- **T9 Baca keras:** kalimat terpanjang 10 kata. Rawan TTS:
  - "gelas belimbing" (bukan buah; cek tekanan);
  - "nol koma empat";
  - "muter-muter";
  - angka timer hanya teks layar.
- **T10:** setiap baris punya visual yang berbeda. Hook, belokan, dan akhir lolos uji bisu (timer, garis menghadap
  ubin, sendok masuk ke gelas).
- **T11 Policy:**
  - Tidak ada agama ("jam lima pagi", bukan "subuh"), gore, atau jumpscare; "TING" dan low hit harus lembut.
  - Tidak ada sindiran ke instansi.
  - "Nagih utang" menyasar gaya sendok, bukan peminjam.
  - Ceritanya tentang **bertahan**, bukan pecah dengan sengaja.

## 11. Langkah 7 · Skor v2 (final)
```
| Hook | Orig | Penasaran | Jelas | Konflik | Eskalasi | Emosi | Twist | Payoff | Ulang | Visual | Indonesia | Overall |
| 9 (b1–b2) | 8 (b1,b5) | 8 (b1→b10–b11, b4→b8) | 9 (b1,b8,b13) | 8 (b6–b9) | 8 (b6→b9 + timer) | 7 | 8 (frame 0,b4,b5→b8; b3,b4→b13) | 8 (b13↔b4) | 8 (frame 0, timer, motif "garis") | 9 (b1,b3,b5,b10,b13) | 9 (b1,b4,b5,b7,b12–b13) | 8,3 (8,25) · terendah 7 |
```
- **Bukti Hook 9:** frame 0 menampilkan bahaya yang dikenali semua orang (gelas lepas dari tangan). b1 menambah
  identitas, b2 menambah jam. Taruhannya terlihat sebelum kata kedua.
- **Bukti Indonesia 9:** gelas belimbing, warung, teh pertama jam lima pagi, "kayak lagi nagih utang", tukang kaca,
  sarung, "Maaf, Mas", gelas retak yang dijadikan tempat sendok. Gelas retak yang "dipensiunkan" jadi tempat sendok
  atau sikat gigi adalah pemandangan rumah yang akrab [INTERPRETASI; belum ada data].
- **Kenapa Emosi 7, bukan 8:** penonton tegang dan geli, dan b12 memberi rasa pahit. Tapi tidak ada momen sunyi yang
  benar-benar menyentuh. Pensiunnya gelas lebih lucu daripada sedih.
- **Kelemahan terbesar:** rasa akhirnya pahit-lucu. Dibanding tiga hit (kehilangan, ditinggal, tergantikan; H-03),
  ini lebih mudah dilupakan.
- **Perbaikan yang disarankan (opsional, G4):** tambah satu gambar tanpa narasi setelah b13, 2 dtk. Jam lima pagi
  besoknya, gelas baru diisi teh pertama; dari meja kasir, kamu melihat sendok itu mulai mengaduk dia. Ini menyentuh
  tema "tergantikan" tanpa satu kata pun, tapi menambah durasi dan bisa menumpulkan punchline b13. Biarkan user
  memilih.

---

## 12. Langkah 8 · Paket untuk user (G4)

### Naskah final (salin)
```text
Kamu gelas belimbing. Dan kamu baru lepas dari tangan.
Meja ke lantai: nol koma empat detik.
Tiga tahun di warung ini, nol retak. Tiap jam lima pagi, kamu gelas pertama yang diisi teh.
Musuhmu cuma satu: sendok Bu Ning. Ngaduknya kayak lagi nagih utang. Bekasnya: satu garis tipis.
Seberang warung ada tukang kaca. Kacanya cuma digores dikit… terus patah sendiri. Persis di garis goresnya.
Oke. Fokus. Bagian paling tebalmu: pantat.
Kamu goyang sekuat tenaga. Tehnya tumpah ke sarung orang. Maaf, Mas.
Lalu kamu lihat garis tipis itu. [jeda 1s] Menghadap… ke lantai.
Satu putaran lagi. Garis itu kamu lempar ke atas.
[HENING 2s]
Kamu nggak pecah. [jeda 0.6s] Cuma retak rambut. Di garis itu.
Bu Ning muter-muter kamu di bawah lampu. Buat warung, retak artinya pensiun.
Sekarang kamu tempat sendok. [jeda 0.6s] Termasuk… yang itu.
```
Teks layar (tidak dibacakan): timer 0,39 → 0,00 (beku di 0,31 saat kilas balik) · "75 cm" (b2) · papan "HARI TANPA
RETAK: 1.095" → "0" (b3, b12).

### Tiga titik yang paling diragukan
1. **Bisakah sendok menggores gelas?**
   - Kekerasan sendok baja tahan karat dan kaca soda-kapur berdekatan. Goresan nyata di gelas lebih sering datang
     dari pasir, sabut kasar, atau gesekan kaca dengan kaca.
   - Narator tidak menyatakannya sebagai fakta. Tapi penonton yang kritis bisa berkomentar.
   - Opsi: "Bekasnya…" diganti goresan dari sabut kawat saat dicuci. Konsekuensinya, callback "yang itu" di akhir harus
     dipindah ke sabut, dan itu jauh kurang lucu.
2. **Emosi lebih ringan dari hit kita** (lihat kelemahan terbesar). Ini sengaja demi variasi mesin (lucu → pahit,
   bukan sedih). Tapi H-03 menduga audiens kita lebih menyambut kehilangan. Data episode ini akan menguji H-03.
3. **Logika kartun di titik kunci.**
   - "Pantat paling aman" dan menggeliat di udara bukan fisika nyata.
   - "Retak rambut di garis itu" padahal garisnya sudah dilempar ke atas bisa memancing "kok masih retak?" (jawaban
     cerita: retak memang mencari garis lemah, sesuai fakta b5; badannya tidak pecah karena benturannya kena dasar).
   - "Nol koma empat detik" mengasumsikan meja ±75 cm.
   - Kalau user ingin lebih ketat, b11 bisa diganti "Kamu nggak pecah. Nggak retak juga." Tapi itu menghilangkan
     alasan pensiun.

### Tiga opsi judul (bentuk berbeda; situasi di ±35 karakter pertama)
1. **Pernyataan situasi:** "Kamu Gelas. Sisa 0,4 Detik Sebelum Nyentuh Lantai" (49 karakter)
2. **Pertanyaan** (jawabannya hanya ada di cerita): "Kalo Kamu Gelas yang Jatuh dari Meja Warung, Bisa Selamat
   Nggak?" (64 karakter)
3. **Kontradiksi:** "Tiga Tahun Nol Retak. Sisa Waktumu Nol Koma Empat Detik." (56 karakter)

Semua opsi lolos uji spoiler: tidak ada yang menyebut goresan, retak, atau tempat sendok.

### Konsep cover (D-062)
- **Shot:** freeze frame b1. Gelas belimbing miring di udara, butiran teh membeku, mata melotot, syal merah berkibar,
  ubin teraso sudah dekat.
- **Teks:** "SISA *0,4* DETIK".
- **Stiker merah:** "GELAS WARUNG".
- **Opsional:** lingkaran kuning pada timer.
- **Dilarang:** retak, sendok di dalam gelas, atau papan "0" (spoiler).
- **Jujur:** situasi dan angkanya muncul persis di b1–b2.

### Dibanding versi lama
| | Gelas Tamu (v1–v5) | Nol Koma Empat Detik (v2) |
|---|---|---|
| Keinginan | dipakai (hanya bisa dipenuhi orang lain) | tidak pecah (dikejar sendiri) |
| POV | gelas menonton keluarga dari lemari | dari dalam tubuh gelas: jatuh, goresan, ubin |
| Hook | "KAMU MENJADI GELAS" + "semuanya baik-baik aja" | gelas melayang + "baru lepas dari tangan" |
| Tindakan "kamu" | berkilau sekuat tenaga | mengingat, merencanakan, menggeliat, memutar, memilih sisi |
| Pemilik emosi | Ibu | "kamu" |
| Lore / suara | RALAT, salah ketik, Darto berdialog, kalimat aturan, CTA Darto | tanpa Panitia; satu narator |
| Fakta | tidak ada | kaca patah di garis gores (Griffith; tukang kaca); waktu jatuh |
| Penutup | moral ("yang istimewa bukan tamunya…") + CTA | ironi tanpa kata-kata hikmah: "Termasuk… yang itu." |
| Durasi | ±58–90 dtk, 3–4 lokasi, 5+ tokoh | ±68–77 dtk, 1 lokasi (+ seberang jalan), tokoh lain hanya tangan |
| Risiko baru | — | emosi lebih ringan; logika kartun (keraguan 1–3) |

---

## 13. Fakta & sumber (dicek 2026-11-26)
| Klaim di naskah | Status | Sumber |
|---|---|---|
| Kaca yang digores sedikit akan patah mengikuti garis gores (b5) | [TERVERIFIKASI] halaman dibuka | WFIU/IPM, *A Moment of Science*, "Cutting Glass" (16 Sep 2019): tegangan terkumpul di dasar alur V hasil gores sehingga kaca patah di garis itu. https://www.ipm.org/show/amomentofscience/2019-09-16/cutting-glass |
| Kaca jauh lebih lemah dari kekuatan teorinya karena retak/cacat mikroskopis yang memusatkan tegangan (dasar fakta b5 → b8/b11) | [TERVERIFIKASI] konsep (2 ringkasan dibuka) · [RISET] bagian "cacat biasanya dari penanganan/abrasi" (ringkasan pencarian, PDF kuliah tidak terbaca) | Griffith, A. A. (1921). The phenomena of rupture and flow in solids. *Phil. Trans. R. Soc. A* 221, 163–198. Ringkasan: Royal Society blog https://royalsociety.org/blog/2015/04/phenomena-of-rupture-and-flow-in-solids · "The flaw's the limit" https://greatpapers.substack.com/p/the-flaws-the-limit |
| "Meja ke lantai: nol koma empat detik" (b2) | [TERVERIFIKASI: hitungan] + [ASUMSI] tinggi meja 0,75 m | Jatuh bebas tanpa hambatan udara: t = √(2h/g) = √(2 × 0,75 / 9,8) ≈ 0,39 dtk. Persamaan: OpenStax *College Physics* §2.7 "Falling Objects" https://openstax.org/books/college-physics/pages/2-7-falling-objects |

**Bukan klaim fakta (logika kartun, tidak boleh diucapkan sebagai sains):**
- mendarat pakai dasar lebih aman;
- gelas bisa menggeliat atau berputar sendiri di udara;
- sendok menggores gelas (keraguan 1).

**Tidak dipakai:** kaca dari pasir dan terbentuknya kaca laut (D2), serta daya tahan kaca kuno (D3). Karena tidak
dipakai, keduanya tidak diverifikasi.

## 14. Catatan untuk sistem (temuan uji, bukan keputusan)
1. **D-048 terpenuhi** (POV murni, pengalaman jadi benda). Tapi naskah ini, seperti konsep C, tidak memakai surat tugas
   atau kalimat aturan (D-019/D-045/D-046). Ini **tidak diselesaikan sepihak** (lihat `01-kunang-kunang.md` §14).
   Opsi paling tipis untuk G4: kertas surat "TUGAS: JANGAN PECAH." menempel di rak pada kilas balik b3, visual saja,
   tanpa narasi.
2. **Rata-rata bisa menutupi Emosi.** Naskah komedi seperti ini mendapat nilai tinggi di Jelas, Visual, dan Indonesia,
   jadi bisa lolos ≥ 8 dengan Emosi 7. Usul hipotesis untuk `learning/`: catat Emosi dan tipe rasa akhir per episode,
   lalu bandingkan dengan "stayed to watch" dan engaged views sebelum menyimpulkan apa pun soal H-03.
3. **T2 (≥ 10% terpotong) vs. "setelah memotong, baru menambah".** Di naskah ini, potongannya ±25% tapi jumlah kata
   bersihnya hanya −2%. Usul: T2 diukur dari kata yang **dibuang**, bukan selisih bersih. Perlu persetujuan user
   sebelum mengubah modul.
