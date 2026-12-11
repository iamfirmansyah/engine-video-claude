---
name: hook-writer
description: Menulis dan memilih hook pembuka (1–3 detik pertama) untuk episode channel Si Kamu dengan 3 pilar (Timeline, Taruhan, Twist) dan aturan rotasi antar-episode. Pakai saat user minta ide episode, hook, kalimat pembuka, "bikin hook untuk ...", atau sebelum menulis naskah dengan skill script-narasi.
---

# Hook writer

Baca dulu `.claude/skills/channel-bible/SKILL.md` dan `docs/episodes.csv`.

## Tiga pilar (urutan prioritas)
| Pilar | Rumus | Contoh dari user |
|---|---|---|
| **Timeline** | "Hari pertama kamu jadi X… [keadaan normal yang terlalu tenang]." | "Hari pertama kamu jadi gelas… semuanya baik-baik aja." |
| **Taruhan** | "Kamu punya/bisa X, tapi [batasan tegas]." | "Kamu punya mesin waktu, tapi cuma bisa dipakai sekali." |
| **Twist** | "Kamu bisa X… dan ternyata [kebalikan yang diharapkan]." | "Kamu bisa lihat hantu… dan ternyata mereka yang takut sama kamu." |

Pola lain (sesekali, untuk variasi): **Pilihan** ("Kamu harus pilih: …"), **Hitung mundur** ("Kamu punya 24 jam
sebelum …"), **Aturan** ("Di dunia ini cuma ada satu aturan: …"), **Kalau** ("Kalau kamu jadi X selama sehari, …").

## Aturan hook
1. Kalimat pertama naskah, **tanpa pembukaan** (tanpa "halo", tanpa logo). Selesai dalam **≤ 3 detik**
   (± 6–10 kata sebelum jeda).
2. Selalu orang kedua: **"kamu"**. Wujud/situasi disebut **konkret** di kalimat itu.
3. Tanda `…` = jeda dramatis (di naskah jadi `[jeda 0.5s]`–`[jeda 1s]`). Maksimal satu per hook.
4. Hook adalah **janji**: twist gelap di akhir harus menjawab atau membalik janji itu. Jangan clickbait yang
   tidak ditepati.
5. Nada hook = nada awal episode (lucu/lebay). Gelapnya **jangan bocor** di hook — paling jauh hanya rasa janggal
   ("terlalu baik-baik aja").
6. Tidak memakai frasa pembuka yang sama persis dengan episode mana pun di `docs/episodes.csv`.
7. Harus tetap bermakna kalau diterjemahkan ke Inggris (lihat bible §9).

## Rotasi antar-episode
Baca kolom `pilar_hook` di `docs/episodes.csv` (episode berstatus apa pun selain `batal`).
- **Kuota per 10 episode** (jendela bergeser): Timeline ±4, Taruhan ±3, Twist ±2, Lain ±1.
- **Larangan:** pilar yang sama **3 kali berturut-turut**.
- Pilar yang paling jauh di bawah kuotanya diberi prioritas. Kalau seri, ikuti urutan prioritas pilar.
- Wujud tidak boleh sama dengan episode sebelumnya mana pun (bible §8.1).
- Kalau user meminta pilar tertentu, ikuti user, lalu sebutkan dampaknya ke kuota.

## Alur kerja
1. Ambil masukan: wujud/ide (kalau ada), format (Shorts / panjang), pilar yang diminta (opsional).
2. Hitung status rotasi dari `docs/episodes.csv`, lalu tampilkan ringkas: 10 terakhir per pilar + pilar yang
   disarankan.
3. Tulis **6 kandidat**: 3 dari pilar yang disarankan, 2 dari pilar lain, 1 pola lain. Untuk setiap kandidat:
   - kalimat hook;
   - **janji** (apa yang penonton harapkan);
   - **benih twist** (satu kalimat, dengan mekanisme twist yang belum dipakai di 5 episode terakhir);
   - skor 1–5: *kejelasan dalam 3 detik*, *rasa penasaran*, *potensi visual*, *aman (bible §4)*.
4. Beri satu rekomendasi + alasan singkat. **User yang memilih.** Jangan lanjut ke naskah sebelum dipilih.
5. Setelah dipilih, serahkan ke skill `script-narasi` (hook, pilar, wujud, benih twist).

## Contoh benih twist (mekanisme berbeda, jangan diulang terus)
pembalikan peran (yang ditakuti ternyata takut) · skala (masalah kecil ternyata bagian dari sesuatu yang sangat
besar) · waktu (ternyata sudah berulang berkali-kali) · sudut pandang (narator ternyata bukan "kamu") · harga
(keinginan terkabul, tapi harganya sunyi) · ingatan (kamu yang lupa, bukan dunia).
