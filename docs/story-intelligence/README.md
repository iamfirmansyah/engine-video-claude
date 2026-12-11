# Story Intelligence System: cara pakai

Sistem pengetahuan + mesin berpikir untuk membuat cerita Shorts Panitia Hari Kiamat. Instruksi untuk Claude ada di
`CLAUDE.md` (folder ini). File ini untuk kamu.

## Pemakaian sehari-hari
| Kamu mau | Ketik |
|---|---|
| Cerita baru dari ide kamu | `/story` + ide/situasi + rasa yang dicari, misalnya "/story kamu jadi lampu lalu lintas, rasa: kesepian lucu" |
| Ide (kalau lagi buntu) | `/story kasih 5 ide` → maksimal 5 pitch satu kalimat, kamu pilih |
| Bangun ulang episode lama | `/story bangun ulang <judul/episode>` |
| Menilai premis | `/story nilai premis: …` → evaluasi Langkah 1 + skor jujur |
| Masukkan data video | tempel angka dari Studio (format di `learning/performance-kb.md`) → Claude mencatat di `docs/publish/performa.md` dan memperbarui `learning/hypotheses.md` |

## Yang selalu terjadi di balik `/story`
1. **Evaluasi ide** (boleh membunuh ide lemah).
2. **Pilih mesin cerita:** 1 dari 10, misalnya Absurd POV, Dark Comedy, Emotional Tragedy, Mystery, atau Irony.
3. **Arsitektur dan tabel retensi:** pertanyaan apa yang terbuka di tiap detik.
4. **Naskah.** Satu narator, bahasa Indonesia percakapan.
5. **Edit tanpa ampun** (modul 14).
6. **Skor 12 kriteria.** Di bawah 8 = revisi. Skor ini penilaian editor, **bukan ramalan viral**.
7. **Berhenti di kamu (G4).** Kamu memoles dan mengunci naskah. VO baru dibuat setelah itu.

## Arsitektur
```
ide (kamu) ─► /story ─► engine/story-director.md ──baca──► modules/01–15 (riset bersumber)
                              │                               learning/hypotheses.md (data channel)
                              ▼
                     paket cerita + skor ─► kamu poles & kunci (G4) ─► VO ─► engine/storyboard.md
                                                                              ─► produksi (rules-produksi.md)
                     upload ─► performa.md ─► learning/performance-kb.md ─► hypotheses.md ─┘ (belajar)
```

## Aturan penting
- **Satu narator saja** (D-082).
- **Formula bukan aturan mati:** struktur dipilih per cerita.
- **Bukti dibedakan:** resmi / terverifikasi / riset / interpretasi / hipotesis. Tidak ada angka atau sumber
  karangan.
- **Satu video sukses bukan aturan.**
  - Hipotesis naik jadi "pola awal" setelah konsisten di ≥ 3 video.
  - Naik jadi aturan setelah ≥ 5 video, dan hanya dengan persetujuanmu.

## Isi
- **`modules/`:** 15 modul. Paling penting:
  - 11 (audiens Indonesia);
  - 05 (hook);
  - 08 (emosi);
  - 14 (QC).
- **`analyses/`:** 7 analisis video viral (format 12 poin) + `_TEMPLATE.md` untuk analisis baru.
- **`SOURCES.md`:** semua sumber.
- **`tests/`:** uji sistem pada 6 konsep (3 di antaranya membangun ulang video yang viral).

## Batas yang diketahui
Lihat bagian "Celah pengetahuan" di laporan akhir dan di tiap modul.
- Riset Indonesia tentang reaksi penonton terhadap gaya bahasa di video pendek hampir tidak ada.
- Agen riset tidak bisa menonton video, jadi analisis viral bersandar pada halaman/tulisan tentang video itu.
- Data channel kita masih kecil (3 video aktif).
