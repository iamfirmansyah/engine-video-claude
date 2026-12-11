---
name: story-research
description: Riset pola cerita & contoh narasi pendek untuk Panitia Hari Kiamat — menganalisis KENAPA sebuah cerita/short menarik perhatian (pola, bukan menyalin), memisahkan observasi terverifikasi dari asumsi, dan memperbarui perpustakaan referensi. Pakai saat butuh referensi sebelum ideation, saat user menyebut video/film/kreator sebagai acuan, atau saat mengevaluasi kenapa episode kita berhasil/gagal.
---

# story-research

Tugas: menghasilkan **pola yang bisa dipakai ulang**, bukan ringkasan konten orang lain.

## Kapan dipakai
- Sebelum `story-ideation` bila genre/tema belum pernah kita kerjakan.
- Saat user memberi acuan (video, film, kreator) → analisis polanya.
- Setelah user menilai episode → perbarui `references/lessons-from-our-episodes.md`.

## Langkah
1. **Baca dulu** `references/lessons-from-our-episodes.md` (data paling valid) dan `references/pattern-library.md`.
2. Tentukan pertanyaan riset sempit (mis. "bagaimana horror-lite 60 dtk membangun ketegangan tanpa jumpscare?").
3. Cari 3–6 contoh (WebSearch; film pendek, Shorts, cerpen, mitos/fakta). Simpan URL + tanggal akses.
4. Untuk tiap contoh catat: **hook (dtk 0–3)**, pertanyaan utama, mesin premis, titik belok, payoff, rasa akhir,
   kenapa berhasil.
5. Tandai tiap klaim: **[terverifikasi]** (dilihat/dibaca langsung) · **[sumber sekunder]** · **[asumsi]**.
   Angka retensi dari blog = rule of thumb, bukan fakta.
6. Ekstrak **pola** (1 kalimat + kapan dipakai + risikonya) → tambahkan ke `references/pattern-library.md`.
7. Daftar sumber → `references/sources.md`.

## Aturan
- Jangan menyalin naskah, karakter, adegan, atau kalimat kreator lain; jangan menyebut nama kanal referensi di
  konten kita. Referensi gaya user di `references/style-shorts-*` = studi pribadi, jangan diunggah.
- Hasil riset = **masukan, bukan keputusan** (CLAUDE.md). Keputusan masuk `docs/decisions.md` hanya lewat user.
- Fakta nyata yang akan dipakai di cerita wajib punya sumber + tanggal cek.

## Output
```
## Riset: <pertanyaan>
| Contoh | Hook | Pertanyaan | Mesin | Payoff | Kenapa berhasil | Status |
Pola baru: …
Implikasi untuk ideation: …
```
