# Performance Knowledge Base (D-082): belajar dari video yang terbit

Data mentah: `docs/publish/performa.md` (satu baris per video). File ini menjelaskan **cara memasukkan dan
menganalisis**. Hasil analisis masuk ke `hypotheses.md`.

## 1. Input dari user (per video, hari ke-2 dan ke-7)
Salin dari YouTube Studio → video → Analytics. Kosongkan yang tidak ada, jangan ditebak.

```
Judul:
URL:
Tanggal upload / tanggal cek:
Views:
Engaged views (kalau masih ditampilkan):
Stayed to watch / ditonton vs. digeser (%):
Rata-rata durasi ditonton:
Rata-rata persentase ditonton (%):
Grafik retensi: screenshot, atau titik turun tajam (detik ke-…)
Likes / Komentar / Shares:
Campur tangan user: tinggi / sedang / rendah + apa yang diubah
Catatan distribusi: jarak dari upload sebelumnya, jam upload, perubahan judul/cover setelah upload
```

## 2. Analisis per video
Jawab dengan menunjuk detik dan baris naskah (`docs/fase2/naskah/…` dan `episodes/<ep>/PLAN.md`):
1. **Hook mana yang bekerja?** Ditonton vs. digeser tinggi berarti gambar pertama + kalimat pertama + cover/judul
   berhasil.
2. **Di mana penonton pergi?** Petakan titik turun di grafik retensi ke baris naskah/shot itu.
3. **Adegan mana yang memicu tonton ulang?** Retensi > 100% atau tonjolan di grafik.
4. **Momen emosi mana yang bekerja?** Komentar yang mengutip atau menyebut momen tertentu.
5. **Struktur/mesin apa yang dipakai?** Ambil dari paket cerita.
6. **Apa yang layak diulang?**
7. **Apa yang dihindari?**

Tulis hasilnya di `docs/publish/performa.md` (kolom catatan) dan perbarui `hypotheses.md`.

## 3. Aturan berpikir
- **Satu video sukses bukan aturan universal.** Cari pola lintas video.
- **Pisahkan** pengamatan (angka) / hipotesis kreatif / kesimpulan yang didukung banyak data.
- **Variabel pengganggu** yang wajib dicatat:
  - umur video;
  - jarak antarupload;
  - perubahan judul/cover;
  - topik musiman;
  - tingkat campur tangan user.
- **Eksperimen:** ubah satu variabel per pasangan video (mis. judul pernyataan vs. pertanyaan dengan kualitas cerita
  setara).
- **Ambang:**
  - **pola awal:** sebuah hipotesis boleh disebut "pola awal" setelah konsisten di ≥ 3 video;
  - **aturan:** "aturan" (masuk `decisions.md`) hanya setelah ≥ 5 video dan tidak ada bukti kuat yang membantah.
    Perubahan aturan tetap disetujui user.
