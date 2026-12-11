---
name: channel-bible
description: Identitas channel animasi "Si Kamu" (nama channel belum final) — format, nada, batas twist gelap, karakter, gaya narasi, aturan kebijakan YouTube. WAJIB dibaca dulu oleh skill hook-writer, script-narasi, judul-deskripsi, thumbnail, dan setiap kali membuat/menilai episode, ide, naskah, judul, atau visual untuk channel ini. Juga dipakai saat user bertanya "sesuai channel nggak?".
---

# Channel bible

Sumber kebenaran untuk semua keputusan channel. Kalau skill lain (termasuk `cartoon-3d-short`) bertentangan dengan
dokumen ini, **dokumen ini menang**. Kalau sesuatu belum diputuskan di sini, **tanya user** — jangan mengarang
keputusan kreatif.

## 1. Konsep
- **Skenario hipotetis dari sudut pandang penonton.** Penonton adalah tokohnya: "kamu".
- Satu karakter tetap, **"Si Kamu"**, yang **berubah wujud tiap episode** (gelas, dinosaurus, hantu, …).
- Format: **Shorts 45–60 detik** (utama) + **video panjang** di channel yang sama. Cross-post ke TikTok/Reels.
- Satu channel saja. Tidak membuat channel kembaran dengan konten serupa.

## 2. Penonton
- Semua umur, tapi **bukan konten anak** → saat upload pilih **"No, it's not made for kids"**.
- Bahasa Indonesia sehari-hari, santai, mudah dipahami remaja sampai dewasa.

## 3. Hook (detail di skill `hook-writer`)
Tiga pilar, urutan prioritas:
1. **Timeline** — "Hari pertama kamu jadi gelas… semuanya baik-baik aja."
2. **Taruhan** — "Kamu punya mesin waktu, tapi cuma bisa dipakai sekali."
3. **Twist** — "Kamu bisa lihat hantu… dan ternyata mereka yang takut sama kamu."
Pola hook lain dipakai sesekali untuk variasi.

## 4. Nada & struktur emosi
- **Lucu di awal → twist gelap di akhir.** Titik belok di **detik 40–50** (Shorts).
- Boleh: ironi pahit, kesepian, misteri, ending merinding, pertanyaan yang menggantung.
- **Dilarang:** gore, kekerasan eksplisit, bunuh diri (termasuk isyarat/metafora yang jelas), penderitaan detail,
  jumpscare / lonjakan suara keras. Tujuannya aman dari kategori "off-putting content" YouTube dan tetap layak
  untuk semua umur.
- Gelapnya dari **ide**, bukan dari gambar: kesadaran mendadak, kesunyian, hal kecil yang ternyata besar.
- Cek cepat: kalau adegan twist dideskripsikan ke anak 10 tahun, apakah yang muncul "merinding & mikir" (OK) atau
  "takut / jijik / sedih berat" (ubah)?

## 5. Narasi
- Bicara langsung ke penonton: **"kamu"** (bukan "lo/gue", bukan "Anda").
- Gaya **pendongeng dramatis** dengan rentang:
  - awal: **lebay & lucu**, cepat, banyak penekanan;
  - titik belok: **melambat**, jeda mulai panjang;
  - twist: **nyaris berbisik**, kalimat pendek, jeda sebelum kata terakhir.
- Ini **mengganti** aturan "one steady tone" dari skill `cartoon-3d-short`.
- Sumber suara (rekam sendiri / TTS): **belum diputuskan** → tanya user sebelum produksi suara.

## 6. Karakter "Si Kamu"
Spesifikasi lengkap: `docs/keputusan-karakter.md`, model sheet `out/fase2/model_AB.jpg`.
- **Ciri khas (final): mata besar + syal merah `#d8363a`.** Keduanya wajib ada di **setiap wujud**.
  - Wujud tanpa leher: syal melilit bagian atas tubuh, ekornya jangan menutupi mata.
  - Mata besar = sklera putih + pupil tinta; ekspresi mata tertutup tetap gaya garis.
- Default yang belum final: rambut `#3a2a22`, baju `#6f88a8` (penampilan dasar manusia), desain wujud gelas.
- Kode: `Sig` di `src/videos/bridge_char/toon.ts` (`{ eyes: "big", scarf: "#d8363a" }`), re-export di
  `src/character/index.ts`.
- Merah syal adalah **satu-satunya merah jenuh yang menempel di karakter**. Hindari properti merah besar di dekat
  karakter supaya syal tetap jadi titik fokus.

## 7. Visual (dasar dari `cartoon-3d-short`, dengan override)
- Pipeline & look: ikuti `~/.claude/skills/cartoon-3d-short/SKILL.md` (dunia 3D low-poly, ink outline, DOF, grade).
- **Override:**
  - Bahasa **Indonesia** (bukan "English only").
  - Fakta: konten ini **hipotetis**, jadi aturan "jokes are researched real facts" tidak wajib. Tapi kalau
    naskah menyebut fakta nyata (sains, sejarah), fakta itu harus benar dan sumbernya dicatat di naskah.
  - Formula beat bridge (hook-setting-escalation-snap-…) **diganti** struktur di skill `script-narasi`.
  - Teks di layar: tetap **tanpa caption** di video kecuali user minta. Thumbnail boleh pakai teks (lihat skill
    `thumbnail`).
- Jangan pernah menyalin naskah, karakter, atau shot dari channel referensi pribadi di `references/` skill bridge.

## 8. Kebijakan YouTube: hindari "inauthentic / mass-produced content"
Setiap episode harus punya **variasi nyata**, bukan template dengan kata yang ditukar. Checklist per episode
(dipakai `hook-writer` dan `script-narasi`):
1. Wujud baru yang belum pernah dipakai (cek `docs/episodes.csv`).
2. Pilar hook tidak sama dengan **2 episode terakhir berturut-turut**.
3. Twist punya **mekanisme berbeda** dari 5 episode terakhir (mis. bukan "ternyata kamu sudah mati" lagi).
4. Minimal **satu lokasi/dunia 3D baru** atau penataan ulang yang jelas berbeda.
5. Kalimat pembuka dan penutup tidak memakai template kata yang sama dengan episode lain.
6. Suara & musik: SFX dan musik disusun per episode (bukan satu bed musik yang sama terus).
Catat setiap episode di `docs/episodes.csv` (diisi oleh `judul-deskripsi` saat finalisasi).

## 9. Lokalisasi (Inggris nanti)
- Naskah ditulis per **segmen ber-ID** (`S01`, `S02`, …) supaya versi Inggris bisa dipetakan 1:1 (lihat
  `script-narasi`).
- Hindari lelucon yang hanya jalan karena permainan kata bahasa Indonesia, **kecuali** ditandai `[lokal]` +
  alternatif ide untuk versi Inggris.
- Visual tidak bergantung pada teks berbahasa Indonesia di dalam adegan (papan, label) — atau taruh teks itu di
  satu konstanta supaya mudah diganti.

## 10. Belum diputuskan (tanya user, jangan diasumsikan)
- Nama channel & handle.
- Sumber suara narasi (rekam sendiri / TTS — kalau TTS, layanan mana).
- Penampilan dasar Si Kamu (rambut/baju) dan desain final tiap wujud.
- Jadwal upload & rasio Shorts : video panjang.
- Gaya teks thumbnail (font, warna) — saat ini masih default skill `thumbnail`.
