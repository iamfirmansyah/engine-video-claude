# Naskah Fase 2: konvensi

> 2026-11-25. Empat naskah lengkap sesuai D-021. Status semua naskah: **DRAF v1, menunggu review manusia**
> (pipeline brief: "REVIEW NASKAH (manusia)").

| # | File | Format | Durasi target | Rasio |
|---|---|---|---|---|
| 01 | `01-gelas-tamu.md` | Surat Tugas | 60 dtk | 9:16 |
| 02 | `02-meteor.md` | Salah Kirim | 60 dtk | 9:16 |
| 03 | `03-kiamat-ditunda.md` | Memo Panitia | 26 dtk | 9:16 |
| 04 | `04-hari-pertamamu-bekerja-v2.md` (v1 disimpan) | Orientasi (video panjang) | ±10:35 | 16:9 |

## Struktur setiap naskah
1. **Kartu episode**: metadata, kurva nada, kepatuhan.
2. **Segmen ber-ID** (`S01`, `S02`, …): ID dipakai untuk sinkron, subtitle, dan lokalisasi 1:1 ke Inggris. Setiap
   segmen berisi:
   - `Waktu`: perkiraan; dikunci ulang setelah suara direkam (timestamp per kata, mis. Whisper).
   - `Visual`: apa yang terlihat + aksi karakter.
   - `Kamera`: framing & gerak.
   - `Audio`: suara (lihat penanda), `[sfx: …]`, `[musik: …]`, `[ambience: …]`.
   - `Teks layar`: teks diegetik (dokumen, papan). Subtitle **tidak** ditulis terpisah karena semua dialog dan
     narasi di-subtitle (burned-in).
   - `Transisi`: cara pindah ke segmen berikutnya.
3. **Catatan produksi**: aset, risiko, dan fakta yang wajib dicek.

## Penanda suara (D-022)
- `NARATOR:` pendongeng dramatis. Arah ucap ditulis dalam kurung: *(lebay)*, *(melambat)*, *(berbisik)*.
- `DARTO:` Pak Darto, deadpan, datar, lambat.
- `[jeda 1s]`: hening dalam ucapan. `…` di dalam kalimat = tarikan napas singkat (±0,3 dtk).
- Suara non-verbal karakter (dinosaurus, kerumunan) ditulis `[vokal: …]`; tidak di-subtitle kecuali ditandai.

## Aturan yang berlaku untuk semua naskah
- Hook (D-002 + D-019): dtk 0–1 teks besar + stempel → dtk 1–3 kamera mundur ke dokumen → kalimat pilar ±2,5–6 dtk.
  Header dokumen **tidak dibacakan**.
- Safe zone 9:16: teks penting di tengah; hindari ±20% bawah dan ±12% kanan (nilai sementara; dikonfigurasi per
  platform, D-015).
- Tidak ada lonjakan suara keras; klimaks memakai **hening**, bukan ledakan bunyi.
- Pagar religius (eksplorasi B.6): tidak ada istilah/simbol religius. Hari raya keagamaan, termasuk tradisi
  Lebaran, juga tidak dipakai sebagai latar montase.
- Running gag D-020 (penghitung penundaan kiamat) muncul di setiap naskah. Angkanya **naik sesuai urutan rilis**;
  di draf ini nilainya dummy (1.204 / 1.205).
- Kontinuitas karakter:
  - Pak Darto: chibi, topi pet hitam emblem globe bersayap (fiktif), seragam krem, dasi hitam, mata setengah tertutup,
    mug "TAKDIR DULU".
  - "Kamu": mata besar + syal merah `#d8363a` di wujud apa pun (D-018).

## Status review (2026-11-25)
| # | Kata ucapan | Status | Catatan |
|---|---|---|---|
| 01 | 99 | draf v1 siap review | ralat diubah ke "SAMPAI DIPAKAI" (butuh persetujuan) |
| 02 | 91 | draf v1 siap review | episode paling berat; fakta wajib dicek; opsi burung pipit |
| 03 | 34 | draf v1 siap review | format termurah |
| 04 | 377 | ~~draf v1~~ digantikan v2 | ±5–6 mnt bila apa adanya; usulan v2 (+3 adegan) di catatan produksi |
| 04 v2 | 646 | **draf v2 siap review** | `04-hari-pertamamu-bekerja-v2.md`: +kantin, +set-piece salah cap → Senin DITUNDA, +arsip/#0001 diperpanjang; ±10:35, bicara ±45% |

Cek kepatuhan otomatis (grep istilah religius/kekerasan) sudah dijalankan. Satu temuan ("VIA AKHIR ZAMAN" di 04
S04) sudah diganti menjadi "VIA UJUNG SEMESTA".
