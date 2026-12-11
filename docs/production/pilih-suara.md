# Memilih suara: narator & Pak Darto

> 2026-11-25. Keputusan akhir ada di telinga user. Dokumen ini berisi kriteria, cara audisi, dan jalur cadangan.

## Batasan paket Free (dokumen resmi ElevenLabs, dicek 2026-11-25)
- Suara dari **Voice Library tidak bisa dipakai lewat API** di paket Free. Beberapa suara library juga terkunci
  untuk pengguna Free.
- Suara yang bisa lewat API: **suara bawaan (premade)** dan **suara buatanmu sendiri** (Voice Design). Paket Free
  punya **3 slot** suara custom.
- Hasil tetap **non-komersial + wajib atribusi** (D-027).

## Kriteria
| | Narator | Pak Darto |
|---|---|---|
| Peran | pendongeng dramatis yang bicara ke "kamu" | birokrat abadi, deadpan |
| Rentang | **lebar**: lebay/cepat → melambat → nyaris berbisik | **sempit**: datar, dingin, lambat |
| Logat | Indonesia natural: "r", "ng", "e" pepet tidak kebarat-baratan; jeda koma terasa Indonesia | sama, plus konsonan tegas ("Komplain Anda…") |
| Usia kesan | netral, 25–40 | 40–an (kontras lucu dengan wajah chibi yang muda) |
| Uji kunci | apakah *"Sampai… dipakai?"* terdengar panik **lucu**, dan bisikan tetap jelas? | apakah *"Hm."* terdengar bosan, bukan ragu? |
| Tanda gagal | logat bule, intonasi naik di akhir kalimat berita, napas aneh di "…" | terlalu "robot" (datar tapi tidak berkarakter), atau malah ramah |
| Larangan | tidak boleh mirip/meniru suara orang terkenal (policy A8) | sama |

Gender narator **belum diputuskan** di brief. Saran saya: audisikan laki-laki **dan** perempuan, lalu putuskan
dari hasil dengar. Kontras dua suara (narator vs Darto) akan lebih jelas bila gendernya berbeda, tapi itu hanya
pertimbangan, bukan aturan.

## Menyimpan API key (sekali saja)
Buat file `.env` di folder proyek berisi satu baris `ELEVENLABS_API_KEY=key_kamu`. File ini masuk `.gitignore` dan
dibaca otomatis oleh `audition.mjs` serta `generate-vo.mjs`, jadi perintah bisa dijalankan dari terminal mana pun,
termasuk lewat `!` di chat. Jangan menempel key ke chat; tulis langsung di editor.

## Jalur A: audisi suara bawaan (paling cepat)
```bash
node scripts/vo/audition.mjs --list           # daftar suara yang bisa dipakai, gratis
node scripts/vo/audition.mjs --role narrator --voices ID1,ID2,ID3
node scripts/vo/audition.mjs --role darto --voices ID4,ID5,ID6
```
Hasil: `out/audition/narrator/narrator_SEMUA.mp3` dan `out/audition/darto/darto_SEMUA.mp3`; urutan suara dicetak
di terminal. Biaya ±122 karakter per kandidat narator dan ±76 per kandidat Darto. Enam kandidat ≈ 600 kredit.

Memilih kandidat dari `--list`:
- narator: label *narrative / storytelling / expressive*, kesan muda-dewasa;
- Darto: label *calm / deep / news / authoritative*, kesan lebih tua.

## Jalur B: Voice Design (paling menjanjikan untuk logat Indonesia)
Di ElevenLabs: Voices → *Create a Voice* → **Voice Design**. Prompt bahasa Inggris biasanya lebih dipahami model;
logat Indonesia diminta secara eksplisit. Membuat preview mungkin memakai kredit (cek di layar).

**Prompt narator (laki-laki):**
> A native Indonesian man in his early 30s, warm and highly expressive storyteller, natural Jakarta Indonesian
> accent, clear diction, playful and theatrical but never cartoonish, can drop to an intimate near-whisper. Studio
> quality, close microphone.

**Prompt narator (perempuan):**
> A native Indonesian woman in her late 20s, warm and highly expressive storyteller, natural Jakarta Indonesian
> accent, clear diction, playful and theatrical, able to slow down and whisper softly. Studio quality, close
> microphone.

**Prompt Pak Darto:**
> A native Indonesian man in his mid-40s, a tired government-style clerk who has done the same job for centuries.
> Flat, dry, monotone and slow, low-medium pitch, crisp consonants, deadpan and unimpressed, never emotional. Natural
> Indonesian accent. Studio quality, close microphone.

**Teks preview** (isi kolom teks contoh dengan bahasa Indonesia supaya logat terdengar):
- Narator: "Hari pertama kamu jadi gelas… semuanya baik-baik aja. Tamu datang! Ini dia! …atau bukan."
- Darto: "Komplain Anda telah kami terima, dan tidak akan kami proses. Sudah sesuai prosedur."

Simpan suara yang cocok (memakai slot), salin voice ID-nya, lalu uji lewat `audition.mjs` seperti di jalur A.

## Jalur C: tanpa API (suara Library via web, atau rekam sendiri)
Pipeline tetap jalan tanpa data timing. File `.mp3` tanpa `.json` dipakai apa adanya; timing kata diestimasi lalu
disesuaikan ke durasi file.
1. Lihat daftar potongan:
   ```bash
   node scripts/vo/generate-vo.mjs 01-gelas-tamu --dry-run
   ```
   Contoh output: `S03-0-0 … Hari pertama kamu jadi gelas…`.
2. Generate atau rekam **setiap potongan sebagai file terpisah**, potong hening di awal dan akhir.
3. Simpan sebagai `public/episodes/01-gelas-tamu/vo/<KODE>.mp3` (mis. `S03-0-0.mp3`).
4. Bilang "VO sudah", atau jalankan sendiri:
   ```bash
   node scripts/vo/build-timeline.mjs 01-gelas-tamu
   ```
Catatan: subtitle per kata di jalur ini kurang presisi dibanding jalur A/B (estimasi, bukan timing asli).

## Lembar penilaian (isi sambil mendengar)
| Kandidat | Peran | Logat Indonesia (1–5) | Rentang/ketepatan gaya (1–5) | Karakter (1–5) | Catatan |
|---|---|---|---|---|---|
| | narator | | | | |
| | narator | | | | |
| | darto | | | | |
| | darto | | | | |
