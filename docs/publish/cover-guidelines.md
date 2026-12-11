# Panduan cover / thumbnail (D-062)

Setiap video baru wajib punya cover 9:16 (1080×1920) untuk YouTube Shorts, TikTok, Reels, dan FB Reels.

## Cara membuat
1. Pilih **satu shot** yang paling ikonik dan paling memancing tanya. Biasanya ini momen twist atau wajah dengan emosi
   kuat, bukan adegan pembuka.
2. Tulis `episodes/<ep>/cover.json`:
   ```json
   {"ep":"13-pasukan-hantu","shot":"G16","lt":30,"zoom":1.05,"cy":1000,
    "lines":["PASUKAN HANTUKU","MINTA *UPAH*…"],"titleY":470,
    "badge":"JANGAN TERIMA KONTRAKNYA!","badgeY":1440}
   ```
   - `lines`: 2–3 baris, maks. ±6 kata total; kata kunci dibungkus `*…*` supaya berwarna emas.
   - `badge`: stiker merah opsional, maks. ±4 kata.
   - `circle`: `{x,y,r}` opsional, lingkaran kuning untuk menyorot satu detail (mis. jam 07.00).
   - `zoom`/`cx`/`cy`/`lt`: membingkai ulang shot (geser `cy` + naikkan `zoom` supaya tidak ada celah kosong).
   - `chipY`: pindahkan chip brand bila menutupi wajah (default 250).
3. `scripts/episode/build.sh` merender cover otomatis ke `out/<ep>/<ep>-cover.jpg`. Untuk cover saja:
   `COMP=Cover SCALE=1 node scripts/_debug-still.mjs out/<ep>/<ep>-cover.jpg 0 "$(cat episodes/<ep>/cover.json)"`.
4. Episode baru harus mengekspor `export const <Nama>Still = ep.Still;` dan didaftarkan di `src/cover/Cover.tsx`.

## "Clickbait dikit" yang aman
**Boleh:**
- **Celah rasa ingin tahu:** pertanyaan atau kalimat menggantung ("MINTA *UPAH*…", "COBA LIHAT *JAMNYA*").
- **Emosi besar:** wajah kaget atau senyum seram.
- **Taruhan konkret:** angka ("5 MILIAR", "2 MINGGU").
- **Lingkaran sorot** pada detail yang benar-benar ada di video.

**Tidak boleh** (melanggar kebijakan thumbnail menyesatkan dan merusak kepercayaan penonton):
- menjanjikan hal yang tidak ada di video;
- label palsu seperti "18+", "VIRAL", atau "BERITA";
- wajah atau tokoh nyata, logo instansi, atau simbol agama;
- gore atau darah;
- panah yang menunjuk ke hal yang tidak ada.

## Tata letak
- **Zona aman:**
  - atas ±12% (y < 230) dan bawah ±20% (y > 1536) dibiarkan bebas, karena tertutup UI platform;
  - judul di y ±450–900, stiker di y ±1150–1450.
- Teks putih dengan outline tinta tebal; kata kunci emas `#FFC83D`; stiker merah `#E2482D`.
- Chip "PANITIA HARI KIAMAT" kecil di atas sebagai identitas brand.
- Jangan menutup wajah tokoh dengan teks.

## Checklist sebelum unggah
- [ ] Teks cover benar-benar terjawab di dalam video.
- [ ] Terbaca di layar HP (cek di skala 25%).
- [ ] Tidak ada elemen yang dilarang policy.
- [ ] Path cover dicatat di `docs/publish/youtube-metadata.md`.
