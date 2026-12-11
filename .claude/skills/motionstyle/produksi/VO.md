# Suara (VO)

`<skill>` di bawah = folder skill ini (mis. `.claude/skills/motionstyle`).

## Pilih sumber suara (tanya sekali per proyek, sebelum gerbang naskah)
Tanya pengguna, satu pertanyaan, kecuali dia sudah menyebut pilihannya di sesi ini:
1. **ElevenLabs** (konektor di akun Claude): Claude generate suara otomatis. Butuh konektor ElevenLabs tersambung + kredit di akun pengguna. Ikuti bagian "Mode ElevenLabs" di bawah.
2. **Rekam sendiri**: kirim naskah VO bersih (`vo.txt`, per kalimat) ke pengguna, tunggu file rekamannya (mp3/wav/m4a), lalu proses dengan `alat/vo.mjs`.
3. **TTS / MCP suara lain**: pakai alat suara lain yang tersambung di sesi ini (MCP TTS apa pun) atau file hasil TTS yang diberikan pengguna, lalu proses dengan `alat/vo.mjs`. Ikuti aturan alat itu sendiri (biaya, retry); minta persetujuan sebelum memakai kredit.
4. **Tanpa suara**: video teks besar di layar; `dur` tiap adegan dihitung dari panjang kalimat (±0,45 dtk per kata, minimal 2 dtk).

Mode 2–4 tidak butuh ElevenLabs sama sekali. Nama suara (Cahaya/Bowo), `model_id`, tag emosi `[excited]`, dan angka kredit di file aturan format **hanya berlaku untuk mode ElevenLabs**; di mode lain pakai karakter suaranya sebagai arahan (mis. "berat & serak", "perempuan muda semangat").

## Mode ElevenLabs
- Provider: **ElevenLabs** lewat konektor di akun Claude (bukan API key). Alat: `creative_generate_speech(prompt, model_id, voice_id, generations_count)`; muat dengan ToolSearch (kata kunci "elevenlabs generate speech"), prefix server berbeda tiap perangkat. Konektor tidak ada → tawarkan: sambungkan ElevenLabs (`SETUP.md`) atau pindah ke mode 2–4. Jangan ganti sumber suara diam-diam; kalau gagal, lapor ke pengguna dengan opsi.
- `voice_id` hanya dari `creative_list_voices` atau dari pengguna, tidak pernah dari ingatan.
- **`generations_count: 1` WAJIB diisi** (bawaan alat lebih dari satu = bayar berkali-kali). Satu panggilan per naskah. Jangan memanggil lagi untuk retry (tiap panggilan = biaya). Status sering "pending" beberapa menit: tunggu/poll `creative_get_flow_run_status`, ambil `content_url`.
- Hanya setelah gerbang naskah + biaya disetujui pengguna. Biaya kira-kira 6–7 kredit/kata (Short 100 kata ≈ 650 kredit; eleven_v4 ±17 kredit per detik jadi).
- Teks VO harus lolos `naskah/ATURAN.md` bagian aturan VO (0 digit, "E Ay", é, singkatan dieja, tag emosi).
- Karakter banyak (clay/komedi): satu take per karakter berisi semua kalimatnya, lalu potong per kalimat.

## Memilih suara
Cari dengan `creative_list_voices` (`search` + `languages: ["id"]`). Suara library Indonesia yang sudah terbukti:

| Suara | voice_id | Model | Cocok untuk |
| --- | --- | --- | --- |
| Cahaya (perempuan muda) | `iWydkXKoiVtvdn4vLKp9` | `eleven_v4` | default semua non-horor; promo/tutorial dengan `[excited]` |
| Bowo (berat, serak) | `LxiqOV1uxBCgYTeitAHf` | `eleven_v3` | horor, survival, satire (`[laughs]`) |

Tetap cek dulu di `creative_list_voices` (`search: "Cahaya"` / `"Bowo"`) bahwa ID masih ada di akun. Tidak ada → minta pengguna "Add to my voices" di Voice Library ElevenLabs, atau pilih suara lain yang cocok dari daftar dan sebutkan pilihannya. Karakter lain (anak muda, robot, ibu-ibu): cari dengan kata kunci sifat suaranya.

Tag suara (v3/v4): `[excited]`, `[enthusiastic]`, `[whispers]`, `[laughs]`, `[sighs]`, `[scared]`; letakkan di awal kalimat yang emosinya berubah, maksimal tiap 2–3 kalimat.

## Proses audio (semua mode: hasil ElevenLabs, rekaman sendiri, atau TTS lain)
```
node <skill>/alat/vo.mjs projects/<id>/assets/audio "<content_url atau file>" --naskah projects/<id>/artifacts/vo.txt [--tempo 1.1] [--pangkas]
```
Hasil: `vo.wav` (tempo + loudness −15 LUFS), `transkrip.json` (waktu per kata, whisper `--language id`), `cek_ucapan.json` + daftar kata yang kemungkinan salah ucap di layar.
- `--pangkas` membuang jeda panjang (suara berat seperti Bowo sering lambat). `--tempo 1.2` untuk narasi POV yang cepat; `--tempo 1` kalau tidak mau dipercepat.
- Kalau URL ternyata halaman web (bukan file audio): alat berhenti; ambil `content_url` yang benar atau minta pengguna mengunduh lalu jalankan dengan path file.

## Cek salah ucap (wajib sebelum render)
VO panjang satu take bisa meleset untuk bahasa Indonesia ("sekali"→"kami", "ngejar"→"mejar"). Lihat daftar dari `vo.mjs`, dengarkan bagian itu, tunjukkan kata yang benar-benar salah ke pengguna. Nama asing/merek sering cuma salah dengar transkrip, bukan salah ucap.

Perbaikan murah: generate ulang **hanya kalimat yang salah** (±6–7 kredit/kata), proses dengan `vo.mjs --tanpa-transkrip`, lalu sambung ke slot waktu lama:
```
ffmpeg -i vo.wav -i patch.wav -filter_complex "[0]atrim=0:T0[a];[0]atrim=T1,asetpts=PTS-STARTPTS[c];[a][1][c]concat=n=3:v=0:a=1" vo_baru.wav
```
(T0/T1 = awal/akhir kalimat lama dari `transkrip.json`; cari titik hening dengan `silencedetect=n=-40dB:d=0.1`.) Durasi berubah → transkrip ulang lalu `alat/sinkron.mjs`.

## Ganti sebagian VO
Kalimat yang berubah saja di-generate, dipasang sebagai `<audio>` terpisah di `index.html` pada detiknya, lalu waktu adegan sesudahnya digeser sebesar selisih durasi.

## Di motionstyle
Isi `a.waktu` (detik tiap kata relatif awal adegan) dan `dur` tiap adegan dari `transkrip.json`, buka baris `<audio id="vo" …>` di `index.html`, lalu `node <skill>/alat/sinkron.mjs projects/<id>/video`.
