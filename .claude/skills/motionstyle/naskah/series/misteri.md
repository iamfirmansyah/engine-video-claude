# Format MISTERI / HOROR / URBAN LEGEND

Berlaku bersama `naskah/ATURAN.md`; aturan di sini menang untuk horor.

## Aturan inti

- **Mode CERITA, bukan fakta.** Pengguna memberi nama legenda; Claude jadi pengarang. Tanpa sumber, "fakta vs legenda", debunk, edukasi. Kalimat sendiri, jangan menyalin naskah kanal lain.
- **Pola A, maksimal 40 dtk** (termasuk cerita bertokoh: padatkan jadi satu korban). Pola B (~60 dtk) hanya kalau pengguna minta. Horor 31–40 dtk ditonton jauh lebih tuntas daripada versi 55–70 dtk (yang bocor di dtk 5–20).
- **Kalimat pertama = "kamu" + aturan/bahaya** ("Kalau malam kamu dengar bunyi 'téké… téké…', jangan menoleh."), bukan suasana orang ketiga ("Gelap. Nadia berdiri…").
- **Frame 0**: hantu/ancaman sudah terlihat besar dan jelas. Tidak ada momen statis > 1,5 dtk di 5 dtk pertama.
- **Penutup = twist yang menyambung ke awal** (bikin ditonton ulang), akibat konkret & ironis tanpa penjelasan. Berakhir di kata terakhir (ekor ≤ 0,5 dtk), tanpa end card/blackout/ajakan komen.
- Judul pola kuat: `NAMA | Urban Legend <negara>` atau "[PROFESI] + KEJADIAN GANJIL‼️".
- Tanpa darah/gore, korban anak gamblang, kelompok nyata, desain berhak cipta. Disclaimer kecil "Cerita fiksi." (y ~1590).

### Pola A "kisah pendek" (30–40 dtk)
| dtk | Bagian | Isi |
| --- | --- | --- |
| 0–5 | Hook + nama (level 70) | bahaya/aturan untuk "kamu", nama sosok di kalimat 1–2 |
| 5–13 | Aturan/pemicu | ritual, syarat, pilihan maut ("kalau kamu jawab merah…, kalau biru…"), larangan |
| 13–23 | Satu korban | satu orang melanggar; dialog pendek (suara sosok serak, suara korban) |
| 23–33 | Penutup | akibat konkret & ironis tanpa penjelasan ("ditemukan pagi harinya… satu kata di dinding: Pintar") |

### Pola B "cerita tokoh" (~60 dtk, hanya atas permintaan)
Hook (tahun/tokoh/tempat + kejadian ganjil) 0–8 · latar satu tokoh beremosi 8–25 · eskalasi tiga langkah dengan detail sensorik 25–45 · puncak + twist kedua menghantui 45–60.

### Yang berulang di kanal horor populer
Video terpendek paling meledak · kalimat pendek, narator pria berat · caption satu kata besar per kemunculan · potong tiap ~2 dtk, ruang tertutup · drone + bass drop 0–2 dtk, stinger di akhir.

## Visual & suara

- **Gaya:** `60-horor-cel` (3D cel-shaded + garis tinta) default; alternatif `57-kepala-bulat`, `53-stickman-sinematik`, `21-sketsa-pensil`. Ciri wajib: toon 4 tingkat, garis tinta, warna pudar, kontras & bayangan keras, gelap tapi terbaca, grain. **Hindari** gaya kartun 3D anak (plastik halus cerah, mata bola mengkilap, warna jenuh); tokoh tidak perlu berwajah seram, yang seram render & kameranya. Cek mesh tembus & kepala tersambung.
- Kamera: POV "kamu" (tangan + HP/senter) atau medium-wide dua tokoh berhadapan. Ancaman muncul bertahap, jangan tiba-tiba muncul utuh.
- **Caption dua lapis:** subtitle kalimat kecil putih di atas (~y 15–20%) + SATU kata besar miring tebal di tengah (~y 50–55%, putih kontur hitam; kata kunci merah). Balon kata komik untuk dialog. Glitch RGB-split ~0,4 dtk di momen kematian/cermin. Kata besar jangan menutup wajah.
- **Suara: Bowo** (eleven_v3), ~1,8 kata/dtk setelah dipercepat: Pola A 54–70 kata (30–40 dtk), Pola B ~110 kata.
- **SFX:** ElevenLabs Sound Effects kalau tersambung, atau SFX gratis CC0 (bukan synth nada), hanya bunyi benda di layar, sunyi 1 dtk sebelum momen besar, jam pasir hitung mundur. Lihat `produksi/AUDIO.md`.

## Alur produksi

1. Proyek: `node <skill>/alat/buat.mjs projects/<id> 60-horor-cel`.
2. Naskah (tanpa riset fakta): `artifacts/script_v1.md` + `vo.txt`: VO berlabel P/L, bible tokoh (bentuk, warna, pakaian) + lokasi, tabel shot `no | detik | potongan VO | kata besar | kamera | aksi`, rencana audio.
3. Gerbang: VO + shot list + biaya (Pola A ±400 kredit ElevenLabs).
4. VO → `produksi/VO.md` (Bowo: buang jeda panjang dulu).
5. Adegan (stasiun kit `60-horor-cel`), overlay HUD; loop kritik (+ sumbu "suasana horor, bukan kartun anak") → `produksi/STUDIO.md`.
6. Render, thumbnail (frame terkuat, judul besar merah kontur hitam + sub putih), metadata tanpa bagian sumber → `produksi/KEMAS.md`.

## Contoh legenda
Jepang: Aka Manto, Kuchisake-Onna, Teke Teke, Kunekune, Yuki-Onna, Kisaragi Station, Hanako-san, Hitobashira, Jinmenken, Kashima Reiko, Okiku, Kiyotaki Tunnel. Lain: Bunny Man, Mothman, Candyman. Indonesia: Kuyang, Kuntilanak, Wewe Gombel, Palasik.
