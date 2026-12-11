# Setup & cek kesiapan

Claude: baca file ini di sesi pertama, atau kalau alat suara/render gagal. **Suara bebas pilih** (`produksi/VO.md` → "Pilih sumber suara"): ElevenLabs lewat konektor, rekaman sendiri, TTS/MCP suara lain, atau tanpa suara. Jangan minta API key, dan jangan menyuruh pengguna memasang apa pun selain yang ada di bagian "Pasang".

## Cek cepat (Claude jalankan sendiri, tanpa bertanya)
1. **ElevenLabs tersambung? (hanya kalau pengguna memilih mode ElevenLabs)** Cari alatnya dengan ToolSearch (kata kunci `elevenlabs generate speech`). Alat yang dibutuhkan:
   - `creative_generate_speech`
   - `creative_get_flow_run_status`
   - `creative_list_voices`
   - `creative_generate_in_flow` (untuk SFX)

   Prefix server berbeda tiap perangkat/sesi; cari berdasarkan nama alat.
   - **Tidak ketemu** → tawarkan dua jalan: sambungkan ElevenLabs ("Claude → Settings → Connectors → tambahkan ElevenLabs, login, lalu mulai ulang sesi") atau pakai suara lain (rekam sendiri / TTS lain / tanpa suara). Pekerjaan visual boleh jalan dulu.
   - Konektor ada tapi gagal → minta pengguna menyambung ulang konektornya.
2. **Suara tersedia?** Panggil `creative_list_voices` dengan `search: "Cahaya"` / `"Bowo"` + `languages: ["id"]`. ID yang diharapkan ada di tabel `produksi/VO.md`. Keduanya suara library publik, jadi biasanya langsung ketemu.
   - Tidak ada → minta pengguna membuka elevenlabs.io → Voice Library → cari nama suaranya → "Add to my voices". Alternatifnya, pilih suara Indonesia lain dari daftar dan sebutkan pilihannya.
3. **Alat lokal ada?** Cek `node -v` (≥20), `ffmpeg -version`, `python --version` (+ `python -c "import PIL"`), dan `bash` (Git Bash di Windows). Yang belum ada → **tawarkan memasangnya sendiri** (pembeli kebanyakan awam: jangan menyuruh mereka membuka terminal). Sebut apa yang akan dipasang dalam satu kalimat, tunggu "ya", lalu jalankan:
   - Windows: `winget install -e --id OpenJS.NodeJS.LTS`, `winget install -e --id Gyan.FFmpeg`, `winget install -e --id Python.Python.3.12`, `winget install -e --id Git.Git` (hanya yang kurang; jendela izin Windows → minta pengguna klik Yes). Lalu `python -m pip install pillow numpy`.
   - Mac: `brew install node ffmpeg python git` (belum ada Homebrew → minta izin memasangnya dari brew.sh), lalu `python3 -m pip install pillow numpy`.
   - Setelah memasang, alat baru kadang belum terbaca di sesi yang sama: cek ulang; kalau masih belum, minta pengguna menutup dan membuka lagi aplikasi Claude.
   HyperFrames dijalankan lewat `npx --yes hyperframes@0.8.203` (terunduh otomatis saat pertama, butuh internet).
4. **Pengguna mengetik "cek kesiapan motionstyle"** (alur `PANDUAN.md`): jalankan langkah 1–3, lalu tes render kecil (`bash <skill>/alat/uji.sh 13-bikin-dari-nol hasil-uji`) dan kirim `hasil-uji/lembar.jpg`. Laporkan hasilnya dalam bahasa awam (✓ siap / apa yang kurang), tanpa istilah teknis.

Kalau semua beres dan pengguna tidak meminta cek, jangan laporkan apa-apa; langsung kerja.

## Pasang (sekali, oleh pengguna)
1. **Claude Code**: aplikasi desktop (tab Code) atau CLI. Render butuh komputer lokal; chat web biasa tidak bisa menjalankan render.
2. Opsional: Claude → Settings → Connectors → sambungkan **ElevenLabs** kalau mau suara & SFX dibuat otomatis (butuh akun ElevenLabs dengan kredit). Tanpa ini tetap bisa: rekam suara sendiri, pakai TTS/MCP lain, atau video tanpa suara.
3. Node.js 20+, Python 3 + Pillow (`pip install pillow`), ffmpeg, dan Git. Di Windows, Git sudah termasuk Git Bash, dan ffmpeg bisa dipasang dengan `winget install ffmpeg`.
4. Pasang lewat aplikasi Claude desktop: menu **Plugins → Upload a plugin** → pilih `motionstyle.zip` (jangan diekstrak) → **Upload**, lalu mulai sesi baru di tab Code. Cadangan: ekstrak/salin folder `motionstyle` ke `~/.claude/skills/` (Claude bisa melakukannya kalau diminta).
5. Tes: `bash .claude/skills/motionstyle/alat/uji.sh 13-bikin-dari-nol hasil-uji`. Hasilnya muncul di `hasil-uji/lembar.jpg`.

Setelah itu cukup ketik `/motionstyle` (menu) atau `/motionstyle <topik>`.

## Format toon3d (cerita 3D toon A/B): syarat tambahan
Format ini merender shader di GPU lewat Chrome, di luar mesin HyperFrames. Cek sebelum langkah render `naskah/series/toon3d.md`:
1. **GPU** dengan driver terbaru (Windows/Linux: Vulkan; Mac: Metal, belum diuji). Tanpa GPU, kompilasi shader bisa sangat lambat atau gagal.
2. **Chrome & puppeteer dari HyperFrames**: jalankan tes "Pasang" langkah 5 sekali (render HyperFrames apa saja) supaya `chrome-headless-shell` dan cache npx terisi; `render.cjs` dan `atlas/gambar.cjs` mengambilnya dari sana.
3. **Python + numpy**: `pip install numpy` (dipakai `uji_gerak.py`, `tembus.py`, `naskah.py`, `hud/mix.py`).
4. Tes: `python <skill>/alat/buka_paket.py <skill>/templates/toon3d.paket.json uji-toon3d`, lalu di `lokal/`: `python uji_gerak.py && python tembus.py && node render.cjs lembar uji.jpg` → `uji.jpg` berisi satu frame tiap bidikan contoh (kompilasi shader pertama ±1–2 menit).
