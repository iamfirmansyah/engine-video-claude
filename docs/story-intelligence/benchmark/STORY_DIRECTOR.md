# STORY_DIRECTOR — sistem cerita dari benchmark viral-01

> **Status: referensi resmi `/story` (D-109, 2026-12-07).** Angka = acuan, bukan aturan. Konflik ⚠ sudah diputuskan di D-110 (catatan ada
> di tiap bagian). Format paket cerita = brief user D-111 (`../engine/brief-story-director.md`). n = 3 (V1 hazard, V2 garam kelapa, V3 rumah dua miliar; ±1 jt view
> menurut user). Bukti per detik ada di `../analyses/2026-12-07-*.md`.
>
> **Hubungan dengan sistem yang ada:**
> - Mesin utama tetap `../engine/story-director.md` (D-082, Langkah 0–10) dan alur D-081 yang diubah D-111: ide dari user (G1),
>   paket lengkap A–F termasuk sudut alternatif (G2+G3), user mengunci (G4).
> - Dokumen ini adalah **perpustakaan template + cek** yang dipakai di Langkah 2–6 mesin itu. Dokumen ini tidak
>   menggantikannya dan tidak membuat premis sendiri.
> - Pasangan: `VIDEO_STYLE_GUIDE.md` (visual/audio) dan `VIRAL_VIDEO_PLAYBOOK.md` (pola, workflow, checklist).
>
> **Garis merah:** prinsipnya boleh diambil, isinya tidak. Jangan meniru premis, tokoh, urutan adegan, atau kalimat
> ketiga video.
>
> ⚠ menandai bagian yang bertabrakan dengan keputusan kita. Statusnya diputuskan di D-110.

---

## 1. Sepuluh prinsip cerita yang terlihat di ketiga video

1. **Judul = pertanyaan, frame 0 = pertanyaan itu sedang terjadi.**
   - V1 & V2 berjudul "Kenapa …?" (sejalan dengan D-065). Videonya langsung memperlihatkan perilaku yang
     dipertanyakan.
   - V3 berjudul pernyataan "kamu" + tenggat (sejalan dengan H-12/H-15 di `../learning/hypotheses.md`).
   - Tidak ada video yang membuka dengan pertanyaan retoris ke penonton [TERVERIFIKASI].
2. **Hook adalah adegan nyata dari cerita**, bukan ringkasan:
   - V1 kilas maju ke konflik di menit ke-2;
   - V2 aksi aneh yang sedang berlangsung;
   - V3 kedatangan janggal.

   Premis terbaca dalam 3,6–6,8 dtk [TERVERIFIKASI].
3. **Satu pertanyaan besar ditahan lama; pertanyaan kecil dibayar cepat.**
   - Pertanyaan besar: V1 "kenapa dimatikan?" didemonstrasikan di 61% durasi. V2 "kenapa garam?" dibalik di 59% dan
     dijelaskan di 71–94%.
   - Pertanyaan kecil dibayar dalam 1–15 dtk (V2: "apa yang ditemukan?" dijawab 9 dtk kemudian).
4. **Belokan besar di ±60% durasi.** V1 61% (truk mogok berkedip sama), V2 59% (dua kebun beda warna), V3 59–62%
   (HP-mu mati sejak hari kedua). Ini konsisten di tiga video dengan durasi berbeda [TERVERIFIKASI: detik].
5. **Keraguan penonton diucapkan tokoh.** Contohnya Tia bertanya ke bapaknya (V1 39%), si tetangga akhirnya bertanya
   (V2 70%), dan "ada apa tengah malam?" (V3 85%). Jawabannya ditolak atau ditunda.
6. **Tebakan salah yang wajar dibangun berlapis sebelum dibalik:**
   - V2: internet, lalu gosip, lalu pelepah rontok;
   - V1: takut ditabrak dari belakang → bahaya justru di depan → lalu benar-benar dari belakang;
   - V3: tawaran naik terus sampai polisi pun ikut.
7. **Show sebelum tell.** Jawaban diperlihatkan dulu (V1 74–80 dtk; V2 belah dua 66 dtk), baru diucapkan. Kelemahan
   V1: tell 14 dtk setelah show yang sudah jelas.
8. **Informasi = jawaban atas pertanyaan tokoh**, bukan kuliah. V2 baru menjelaskan sains setelah tokoh skeptis
   bertanya. Penjelasannya dibuka dengan tanya balik dari pengamatan sehari-hari.
9. **Penanda waktu diegetik** menjaga orientasi tanpa kartu: jam dashboard (V1), "hari pertama/ketiga/ketujuh" lalu
   musim (V2), hitung mundur (V3).
10. **Kata terakhir yang diucapkan = kuncinya.** V1 mengucapkan paradoks, V2 sebuah nama, V3 pilihan "A atau B?".
    Tidak ada penutup "jadi pelajarannya…" sesudahnya.

## 2. Hook

### 2.1 Tiga bentuk hook yang terbukti
| Kode | Bentuk | Bukti | Dipakai di |
|---|---|---|---|
| **H-AKSI** | Perilaku janggal sedang terjadi di frame 0, kalimat pertama = pernyataan, lalu satu penguat skala ("bukan sedikit, tapi …") sinkron dengan kamera mundur | V2 0–6,2 dtk | Template A |
| **H-KILAS** | Kilas maju ke momen konflik dari tengah cerita (aturan sosial + satu pengecualian dari tokoh berotoritas), lalu mundur waktu dengan perubahan warna/cahaya | V1 0–7,2; kembali ke momen itu di 35,2 | Template B (= Cold Open → Backtrack, `../engine/hook-cold-open.md`) |
| **H-DATANG** | Sesuatu datang ke "kamu" menuntut sesuatu, dengan angka konkret dalam ≤ 5 dtk; kejanggalan naik tiap kalimat | V3 0–8,1 | Template C |

### 2.2 Syarat hook (diukur dari benchmark)
- Frame 0 sudah bergerak; caption ≤ 0,2 dtk.
- Premis terbaca ≤ 4 dtk (V2/V3) — paling lambat 7 dtk (V1).
- ≥ 15 kata dalam 8 dtk pertama (V1 15 · V2 17 · V3 ±26).
- Kalimat pertama berupa **pernyataan konkret** (siapa + melakukan apa + kapan/di mana), bukan pertanyaan ke penonton.
- Judul mengajukan pertanyaan yang sama dengan frame 0 (kontrak judul–video).
- Dilarang: "Pernahkah kamu…", "Bayangkan jika…", "Coba bayangin…", "Apakah kamu pernah…". D-065 mengizinkan pola
  "Kalo/Kenapa" di judul, cover, dan kalimat pembuka, asalkan langsung konkret.
- **Hook = potongan paling menarik dari isi.** Pakai workflow 3 momen → 5 alternatif → skor di `hook-cold-open.md`.

## 3. Arsitektur rasa penasaran

Pakai tabel ini di Langkah 4 mesin (desain retensi). Satu baris per pertanyaan.

| Pertanyaan | Dibuka (dtk / %) | Ditegaskan (tokoh mengucapkan) | Dibayar sebagian | Dibayar penuh |
|---|---|---|---|---|

**Pola dari benchmark:**
- **1 pertanyaan besar** dibuka ≤ 7 dtk. Dibayar sebagian di **55–65%**, penuh di **70–95%**.
- **3–6 pertanyaan kecil**, masing-masing dibayar dalam 1–15 dtk. Hadiah kecil datang tiap ±10 dtk.
- **Pertanyaan baru dibuka tepat sebelum yang lama dibayar.** Penonton tidak pernah tanpa pertanyaan terbuka. Contoh
  V2: "siapa pemborong garam?" dibuka di 107,5 dan dijawab 1,2 dtk kemudian, sekaligus menutup busur tokoh kedua.
- **Info yang ditahan harus adil:** sudah ditanam ≥ 2 kali. Contoh: foto bus (V1 16,2 → 82,6), lingkaran garam (V2
  sejak 5,6), semua penawar bolak-balik cek HP & jam (V3 22,7, sebelum pivot "HP-mu mati" di 32,5).
- Cliffhanger palsu dilarang (`../engine/story-director.md` Langkah 4).

---

## 4. Template A — Information-driven ("Kenapa X?" dijawab fakta)
**Dasar:** V2 (paling dekat), V1 untuk "show before tell".
**Kapan dipakai:** fakta sains, fenomena, kebiasaan aneh yang ternyata masuk akal, dan "kenapa orang melakukan X".
**Kapan JANGAN:** faktanya bisa dijelaskan tuntas dalam 1 kalimat tanpa cerita (jadikan Template B/what-if), atau
faktanya belum punya sumber resmi (policy: wajib sumber + tanggal cek).

### Timeline (persen durasi; contoh 80 dtk)
| % | dtk (80) | Beat | Isi | Visual |
|---|---|---|---|---|
| 0–6 | 0–5 | **Hook H-AKSI** | perilaku janggal sudah terjadi + penguat skala | pull-back sinkron dengan takaran |
| 6–11 | 5–9 | Situasi | kenapa ini penting (ada yang rusak, sakit, rugi) | warna "status buruk" |
| 11–16 | 9–13 | **Pengamat** | "kamu" (atau tokoh skeptis) mulai mengamati | OTS / two-shot |
| 16–25 | 13–20 | **Tangga penyelidikan ×3** | tiap anak tangga makin intim (lihat → hitung → cicipi), ditutup tombol komedi indrawi | penanda waktu diegetik |
| 25–46 | 20–37 | **Tebakan salah berlapis ×3** | otoritas luar, lalu riak sosial, lalu "bukti" yang tampak mengonfirmasi | malam/HP, kerumunan, benda jatuh |
| 46–55 | 37–44 | Jembatan waktu | waktu berlalu dalam satu shot (cuaca/musim berganti) | kamera merayap + cuaca |
| **55–65** | 44–52 | **Pembalikan visual** | hasilnya terbalik, ditunjukkan tanpa kata | komposisi belah dua warna |
| 65–72 | 52–58 | Pertanyaan eksplisit | tokoh skeptis akhirnya bertanya | jeda 0,5–0,7 dtk sebelum bertanya |
| 72–92 | 58–74 | **Penjelasan** | dibuka tanya balik dari pengamatan sehari-hari; 4–7 langkah sebab-akibat × 2–4 dtk | ruang diagram, ganti dunia tiap 3–7 dtk |
| 92–100 | 74–80 | **Punchline callback** | konsekuensi yang ditanam di 25–46% terulang dengan pelaku berbeda; kata terakhir = jawaban | bookend dengan frame 0 |

### Aturan
- **Penjelasan:** 1 istilah · 1 angka · 1 otoritas · 1 peringatan. Tanpa rumus dan nama ilmiah. Maksimal ±25%
  durasi.
- **Penjelasan diucapkan narator, bukan tokoh yang menceramahi tokoh lain.** Pelaku cukup bertanya balik.
- **Rantai sebab-akibat harus tergambar.** Kelemahan V2: laut dan percikan garam, inti argumennya, tidak terlihat.
- **Kembali ke tokoh ≤ 20 dtk** sejak tokoh terakhir tampil. V2 hilang 19,5 dtk = titik rawan terbesar.
- **Untuk "kamu" (diizinkan sebagai uji B-3, D-110):** taruh "kamu" sebagai pengamat skeptis. Narasi tidak masuk ke kepala pelaku, jadi misteri tetap
  hidup.
  - Pelaku deadpan yang membaca, mengangguk, lalu lanjut cocok dengan watak Pak Darto [HIPOTESIS].
  - Tetap patuh D-046: Panitia hanya bingkai tipis.
- **Fakta:** sumber resmi + tanggal cek di catatan naskah (`docs/policy.md`). Klaim kesehatan, pertanian, dan
  keselamatan wajib menyertakan peringatan dosis/batas di layar, bukan hanya diucapkan 1 dtk seperti V2.

---

## 5. Template B — Story-driven (POV, survival, what-if, mystery)
**Dasar:** V1 (struktur & reversal), V3 (eskalasi & meteran).
**Kapan dipakai:** situasi hipotetis atau kejadian dengan taruhan fisik/emosional, di mana jawabannya paling kuat
kalau diperlihatkan lewat kejadian.
**Kapan JANGAN:** tidak ada aksi yang bisa diperlihatkan (cuma konsep), atau jawabannya hanya bisa diucapkan.

### Timeline (persen durasi; contoh 75 dtk)
| % | dtk (75) | Beat | Isi | Visual |
|---|---|---|---|---|
| 0–6 | 0–4,5 | **Hook H-KILAS** | momen konflik dari tengah cerita: semua orang melakukan X, "kamu"/tokoh dilarang tanpa alasan | 5–6 shot cepat, prop kunci tampil |
| 6–15 | 4,5–11 | **Mundur waktu** + taruhan | siapa, sedang apa, kenapa rentan (pemula, keluarga tidur). **Eksposisi ≤ 8 dtk** | warna/cahaya berubah (siang terang) sebagai tanda kilas balik |
| 15–22 | 11–16,5 | **Kredensial + tanam ×2** | kenapa si pelarang layak dipercaya (benda di layar, bukan kalimat panjang) | whip pan ke prop tanaman |
| 22–30 | 16,5–22,5 | Eskalasi lingkungan | cuaca/waktu memburuk; penanda waktu diegetik | match cut keadaan |
| 30–40 | 22,5–30 | **Menyusul hook** + tekanan sosial | kembali ke momen pembuka (pakai ulang shot hook) | penonton sadar "sudah nyambung" |
| 40–50 | 30–37,5 | **Keraguan diucapkan** | "kamu" menyuarakan ketakutan penonton; jawabannya ditolak | push-in ke wajah takut |
| 50–58 | 37,5–43,5 | Tekanan naik | satu siklus lagi, harus beda dari siklus pertama (jangan ulang 3×) | — |
| **58–66** | 43,5–49,5 | **Reveal/demonstrasi** | bahaya nyata muncul dan menjawab "kenapa" tanpa kata | reveal kamera + kilat/cahaya |
| 66–72 | 49,5–54 | **Reversal** | si pelarang sendiri memakai alat itu, dengan cara yang benar | prop tanaman muncul lagi |
| 72–84 | 54–63 | **Klimaks aksi** | perintah, aksi berulang, selamat sejengkal | shot 0,8–2,9 dtk, shake hanya di sini |
| 84–88 | 63–66 | **Hening 1–1,3 dtk** | tak ada yang bicara | musik berhenti |
| 88–100 | 66–75 | **Ending paradoks** | ≤ 2 kalimat yang membalik intuisi pembuka; kata terakhir = kunci | motif bunyi penutup, ekor 1,6–2,2 dtk |

### Aturan
- **Ancaman simetris.** Ketakutan awal tokoh dibalik menjadi bahaya nyata yang datang karena alasan lain (V1:
  belakang → depan → belakang).
- **Tiga sumbu eskalasi berjalan bersama:** lingkungan (cuaca/waktu), sosial (1 → semua), ancaman (jauh → dekat).
- **Tell maksimal 2 kalimat** setelah show. Kelemahan terbesar V1: 14 dtk pelajaran eksplisit setelah demonstrasi.
- **Satu prop = meteran konflik.** Statusnya (menyala/padam, penuh/kosong) bisa dibaca tanpa narasi.
- Sejalan dengan `../engine/hook-cold-open.md` (Cold Open → Backtrack → Escalation → Climax → Payoff) dan
  `../engine/immersive-pov.md`.

---

## 6. Template C — Interactive ending (penonton memilih)
**Dasar:** V3.
**Kapan dipakai:** dilema yang dua sisinya sama-sama masuk akal, di mana komentar justru melanjutkan cerita (teori,
prediksi, pilihan).
**Kapan JANGAN:**
- ceritanya punya jawaban yang memuaskan;
- pilihannya timpang;
- dipakai di video berturut-turut, karena akan terbaca sebagai umpan komentar.

⚠ **Konflik aturan:**
- D-046: pertanyaan utama dijawab di akhir.
- D-079: twist = kata terakhir; ajakan komentar di teks layar.

**Diputuskan (D-110):**
- **Format D (interaktif, brief D-111):** narator boleh menutup dengan pertanyaan pilihan A/B, karena pilihan itulah
  payoff-nya. Situasinya harus sudah jelas sebelum pilihan. Diuji dulu di 1 video (B-6).
- **Format lain:** bentuk aman. Twist tetap diucapkan terakhir; pilihan A/B hanya teks di kartu penutup.

### Timeline (persen durasi; contoh 55 dtk)
| % | dtk (55) | Beat | Isi | Visual |
|---|---|---|---|---|
| 0–7 | 0–4 | **Hook H-DATANG** | sesuatu/seseorang menunggu "kamu" dengan tuntutan janggal | pull-back + push-in cepat |
| 7–15 | 4–8 | Tawaran/tuntutan dengan angka | angka konkret | **meteran HUD masuk** |
| 15–20 | 8–11 | **Jangkar nilai** | nilai wajar ditampilkan (label + panah), jadi tiap angka berikutnya terasa gila | label di objek |
| 20–55 | 11–30 | **Tangga eskalasi ×4–5** | variasi skala: uang → jumlah orang → otoritas → "seluruh hidup". Tiap anak tangga = tokoh baru + nilai baru | meteran naik tepat di kata angka |
| 50–58 | 27–32 | **Tenggat** | batas waktu diucapkan | jam berdetak real-time |
| **58–66** | 32–36 | **Pivot info** | kenapa cuma "kamu" yang tidak tahu, dalam 1 kalimat + 1 ikon bukti | pull-back dari CU |
| 66–78 | 36–43 | Puncak absurd | otoritas tertinggi ikut menawar | satu shot diam panjang sebagai kontras |
| **78–85** | 43–47 | **Suara penentang** | satu-satunya tokoh yang tidak menawar justru melarang | — |
| 85–91 | 47–50 | Pertanyaan dinyatakan | misteri inti diucapkan, lalu keputusan diserahkan ke "kamu" | jam ke tengah, membesar |
| 91–97 | 50–53,5 | **Dua masa depan divisualkan** | A (cahaya hangat) vs B (malam, cemas, jam 1 dtk sebelum tenggat) | push-in tercepat |
| 97–100 | 53,5–55 | CTA | split-screen + banner komentar | diam |

### Aturan
- **Uji keseimbangan pilihan** (tulis di paket cerita):

  | | Alasan tersembunyi yang masuk akal | Risiko |
  |---|---|---|
  | A | … | … |
  | B | … | … |

  Kalau satu sel kosong, pilihannya timpang → jangan pakai Template C.
- **Asimetri informasi harus dibenarkan di dunia cerita**: 1 kalimat + 1 bukti visual (HP mati 0%).
- **Penulis wajib tahu jawabannya** (apa yang terjadi di tenggat) sebelum produksi. Simpan di catatan naskah untuk
  part 2 / komentar tersemat. V3 tidak memperlihatkan jawaban dan tidak ada "part 2" yang tertulis [TERVERIFIKASI].
- **"Kamu" harus memilih sesuatu sebelum akhir.** Kelemahan V3: protagonis pasif, hanya ditawar dan ditarik.
- Jangan membuka misteri sampingan; V3 hanya menahan **satu** misteri inti.

---

## 7. Kapan CTA dibutuhkan
| Situasi | CTA? | Bukti |
|---|---|---|
| Cerita selesai dengan jawaban kuat (Template A/B) | **tidak** | V1 & V2 tanpa CTA, tetap ±1 jt view [TERVERIFIKASI tidak ada CTA] |
| Dilema seimbang, komentar = kelanjutan cerita | ya, bentuk pilihan A/B konkret | V3 |
| CTA generik ("like & subscribe") | **jangan** | tidak ada di ketiga video |
| CTA tambahan setelah twist/punchline | jangan diucapkan; teks layar saja (D-079, D-052) | — |

## 8. Pacing
| | Template A | Template B | Template C |
|---|---|---|---|
| Durasi | 75–110 dtk | 60–100 dtk | 45–60 dtk |
| Kata/dtk | 2,0–2,3 | 2,0–2,3 | 2,6–2,8 |
| Kata total (contoh) | 80 dtk ≈ 165–185 | 75 dtk ≈ 150–170 | 55 dtk ≈ 145–155 |
| Jeda panjang | 0,5–0,7 dtk sebelum pertanyaan eksplisit | 1–1,3 dtk setelah klimaks | tidak ada (> 0,5 dtk = 0 di V3) |
| Bagian lambat yang sah | penjelasan, dengan dunia visual berganti | hening setelah klimaks | — |

**Aturan umum:**
- Kalimat 3–9 kata.
- Satu informasi per kalimat.
- Penanda waktu di awal kalimat ("Jam empat, …", "Hari ketiga, …").

## 9. Visual storytelling (sisi cerita)
- Setiap klaim penting punya **objek bukti di layar**: ikon, prop, perubahan warna, angka sebagai objek.
- Setiap twist punya **≥ 2 tanaman visual** sebelum dibayar.
- **Warna = status.** Pembalikan = komposisi belah dua.
- **Meteran persisten** untuk eskalasi (V3 papan/jam, V1 tombol + jam, L01 meteran laut kita).
- Detail visual (posisi, kamera, caption) ada di `VIDEO_STYLE_GUIDE.md` §6–§12.

## 10. Perpustakaan ending
| Kode | Ending | Syarat | Contoh |
|---|---|---|---|
| E-PARADOKS | satu kalimat yang membalik intuisi pembuka | intuisi itu sudah diperlihatkan di hook | V1 |
| E-CALLBACK | konsekuensi yang ditanam terulang dengan pelaku tak terduga; kata terakhir = nama/jawaban | tanam di 25–46% durasi | V2 |
| E-BOOKEND | frame terakhir mencerminkan frame 0 | — | V2 (karung di frame pertama & terakhir) |
| E-PILIHAN | dua masa depan divisualkan + pilihan penonton | lolos uji keseimbangan §6 | V3; lisan hanya Format D (D-110) |
| E-FAKTA (milik kita) | fakta nyata yang mengubah arti cerita | H-05 di `hypotheses.md` | Dino, Voyager |

## 11. Kelemahan benchmark → cek wajib untuk naskah kita
1. Eksposisi > 8 dtk tepat setelah hook (V1: 18 dtk) → **pangkas**.
2. Siklus yang sama diulang 3× (V1 tekan–matikan) → maksimal 2×, yang kedua harus beda.
3. Tell panjang setelah show (V1 14 dtk) → maksimal 2 kalimat.
4. Lubang logika kecil yang dibiarkan (V2 pelepah rontok; V3 panik padahal tenggat masih 6 jam) → tulis jawabannya
   di catatan naskah.
5. Klaim fakta tanpa sumber (V1, V2) → sumber + tanggal cek wajib (policy).
6. Protagonis pasif (V3) → "kamu" harus mengambil ≥ 1 keputusan.
7. Ending terlalu cepat (V2 1,6 dtk) → ekor 1,6–2,2 dtk sudah cukup **bila** gambar bukti masuk tepat di kata
   terakhir.

## 12. Cara pakai bersama `/story`
| Langkah mesin (`../engine/story-director.md`) | Pakai bagian dokumen ini |
|---|---|
| 1 Evaluasi ide | §4–§6 "kapan JANGAN" |
| 2 Pilih mesin | Template A ≈ Mystery/Immersive POV-fakta; B ≈ Immersive POV/Plot Twist; C ≈ Rantai/eskalasi + pilihan |
| 3 Arsitektur | timeline persen template + §3 |
| 4 Retensi / 4b Hook | §2, §3, tabel rasa penasaran |
| 5 Naskah | §8 pacing |
| 6 Edit | §11 |
| 8 Serahkan | paket A–F + lampiran G (`../engine/brief-story-director.md`, D-111). Format brief A / B / C / D = Template A / Template B / Rantai Upgrade (D-090) / Template C |
| 9 Storyboard | `VIDEO_STYLE_GUIDE.md` §16 |
