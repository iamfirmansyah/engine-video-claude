# Audio: SFX & ambience (tanpa musik)

## Aturan
- **Tanpa musik latar** secara bawaan (lagu, backsound, bed, tema). Audio = VO + SFX (+ ambience sebagai efek: rumble, sirene, drone). Musik hanya kalau pengguna memintanya untuk video itu.
- **SFX hanya untuk benda/aksi yang terlihat di layar** (pintu, langkah, ketikan, whoosh transisi pelan), sedikit, volume di bawah VO kecuali hantaman. Kalau ragu, lebih baik hening.
- **Tanpa SFX komedi paksa**: tawa kalengan, ba-dum-tss, record scratch. Humor datang dari naskah.
- **"Tambah SFX" ≠ suara tokoh.** Jangan menambah jeritan/dialog tokoh kecuali diminta eksplisit.
- Maks 1 efek per aksi di layar; satu detik hening sebelum momen terbesar (horor/intens).

## Sumber
- **Horor/intens (kalau ElevenLabs tersambung):** SFX ElevenLabs lewat konektor (`creative_generate_in_flow`, node "sfx", model `eleven_text_to_sound_v3`, `generations_count: 1`, ±17 kredit/bunyi). Prompt = benda di layar + "no music". Nada sintetis (bel, bip) terdengar kurang menegangkan. Tanpa ElevenLabs: pakai sumber gratis di bawah (Freesound/Openverse CC0).
- **Showreel/promo lembut:** sintesis Python `templates/showreel/build_sfx_soft.py` (gratis). Whoosh = noise cokelat lowpass ≤1,8–2,6 kHz, attack ≥30% durasi, tanpa white noise, tanpa ambience bed; volume SFX ±0,3 di bawah VO.
- **Gratis umum:** SFX bawaan HyperFrames (`whoosh`, `impact-bass-1`, `riser`, `glitch-1`), Openverse/Freesound CC0 (CC BY wajib dikredit di deskripsi), sintesis ffmpeg untuk pop/tick/thud:
  `ffmpeg -f lavfi -i "sine=f=880:d=0.08" -af "afade=out:st=0.02:d=0.06,volume=0.5" pop.wav`

## Mix & cek
- Target −14 s/d −16 LUFS, tanpa clipping (`loudnorm=I=-14:TP=-1.5`). Cek: `npx hyperframes audio ../renders/final.mp4 --json`.
- Claude tidak bisa mendengar, jadi **ukur**: onset/puncak tiap file SFX dan level SFX vs VO per detik (`ffmpeg -af astats` / `ebur128`).
- Grid waktu = VO: awal kalimat = ganti adegan/morph besar, kata yang ditekankan = pop/SFX.
