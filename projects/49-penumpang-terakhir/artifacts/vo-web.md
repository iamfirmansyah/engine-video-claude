# VO manual via web ElevenLabs — ep 49 "Penumpang Terakhir Ojek Malam"

> **USANG (2026-12-09):** konsep diganti user (serial Pak Rahmat). Jangan direkam. Naskah baru: `eps1_naskah_v1.md`.

Naskah dikunci user 2026-12-09 (Pola A ±39 dtk). Kata-kata **sama persis**; yang boleh diubah hanya tanda baca.

**Satu file:** `eyang.mp3` (11 baris, urut). Kirim saja path hasil download di chat; Claude yang memindahkan dan memotong.

**Setelan:** Eleven v4 · Indonesian · suara **Eyang**. Stability ±50% (lebih ekspresif dari biasanya) · Similarity ±80%.
- Nada: pelan, berat, seperti cerita pangkalan tengah malam. **Bukan teriak.**
- Baris 6: kalimat dalam kutip dibaca **berbisik**. Kalau Eyang tidak bisa berbisik, generate baris itu terpisah
  (`eyang-bisik.mp3`) dengan Stability lebih rendah.
- Baris 7 ("Kamu melirik spion.") pelan, lalu baris 8 datar dan dingin.
- Baris terakhir ("kamu") jatuh, bukan naik. Video selesai tepat di kata itu.
- Jeda antarbaris tidak masalah; Claude memangkas jeda panjang dan mempercepat sedikit (`alat/vo.mjs --pangkas`).

Beri satu baris kosong di antara baris. Nomor baris jangan ikut dibacakan.

```
Jam dua pagi, kamu dapat orderan ke alamat rumahmu sendiri.

Jangan diambil. Itu Penumpang Terakhir.

Kata Bang Jali, aturannya cuma satu: jangan lihat spion.

Kamu ambil juga.

Jok belakang memberat. Tangan dingin memeluk pinggangmu.

Di lampu merah, dia berbisik: "Jangan lihat spion."

Kamu melirik spion.

Jok belakang kosong.

Tapi tangannya masih di pinggangmu.

Besok jam dua pagi, Bang Jali dapat orderan ke alamat rumahnya sendiri.

Nama penumpangnya: kamu.
```

Perkiraan biaya: 68 kata ≈ 450 kredit (±6–7 kredit/kata) di akun ElevenLabs kamu.
