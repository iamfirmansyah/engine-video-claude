# Riset skill storytelling — kandidat, perbandingan, keputusan (2026-11-25)

Metode:
- File dibaca langsung lewat GitHub API publik dan raw URL. `gh` tidak terpasang, dan code-search butuh login.
- Tidak ada yang di-clone, dijalankan, atau diinstal.
- Grep di file yang diunduh tidak menemukan `curl | bash`, pengambilan instruksi jarak jauh, atau teks semacam prompt-injection.
- Bintang dan tanggal di bawah = data API saat dicek. Tanda **✔** = dibaca penuh; **~** = dibaca sebagian.

| # | Repo / skill | Lisensi | Bintang · push terakhir | Dibaca | Praktis? | Risiko | Keputusan |
|---|---|---|---|---|---|---|---|
| 1 | xcrrr/claude-skills → `writing/storyteller` | MIT © 2026 Adam Parszewski | 7 · 3 commit di satu hari (2026-03-19) | ✔ | generik, prosa fiksi | membawa `scripts/validate_skills.py` (tidak dibaca/dijalankan) | **ide diadaptasi** (pertanyaan emosional inti, Want/Need/Wound, Ki-Shō-Ten-Ketsu, aturan potong adegan) |
| 2 | advisorita/storytelling-frameworks | **tanpa lisensi** | 9 · 2026-07 | ✔ | untuk personal brand/testimoni, berujung CTA | — | **ditolak**; hanya ide bentuk "lubang" (Man in a Hole) |
| 3 | xnomad-dev/claude-skills → `video-script-writer` | **tanpa lisensi** | 1 · 2026-04 | ✔ | untuk talking-head/tutorial | `Bash` hanya untuk hitung kata | **ide saja** (tag naskah, "tiap detik membayar detik berikut", cek durasi) |
| 4 | yaxeen/storytelling-skills → `storytelling-hooks`, `retention-audit` | MIT © Muhammad Yasin | 31 · 2026-07 | ✔ | praktis, berbau marketing | — | **ide diadaptasi** (6 tuas hook, hook 3 lapis, bookend, audit retensi per zona) |
| 5 | artemnovitckii/content-skills → `storytelling`, `viral-hooks` | MIT © Artem Novitckii | 151 · 2026-06 | ✔ | praktis untuk mekanik naskah | — | **ide diadaptasi** (penghubung TAPI/MAKA, tulis ending dulu, 4 pembunuh hook, lensa tak terduga) |
| 6 | danjdewhurst/story-skills → `genre-craft`, `plot-structure`, `premise-workshop` | MIT | 451 · 2026-11 | ~ SKILL, ✔ 5 referensi | kuat untuk kerajinan genre | skill terikat CLI `bin/story.js` | **isi referensi diadaptasi**, CLI ditolak |
| 7 | wuwangzhang1216/DirectorSKILL → `genre-playbooks` | MIT © wangzhang-wu | 412 · 2026-08 | ~ SKILL, ✔ playbook | konkret untuk arahan visual (live-action/AI video) | lensa sutradara pakai nama orang nyata → hanya referensi gaya | **sebagian diadaptasi** (playbook genre → kamera/ritme) |
| 8 | SyedBahjat/claude-stickman-shorts → `STORY.md` | MIT | 21 · 2026-11 | ✔ STORY | format paling mirip (orang kedua, Remotion) | skill meng-clone repo + menjalankan npm/pip | **skill ditolak**; hook-nya "Imagine you wake up…" bertentangan dengan aturan kita |
| 9 | leapwithluvi/storycraft-skills → `novel-premise-hook` | MIT | 4 · 2026-11 | ✔ | generik, skala novel | — | ditolak |
| 10 | e06084/claude-screenwriting → `screenwriting-beats` | MIT | 10 · 2026-10 | ✔ | Save the Cat 15 beat, terlalu berat untuk 60 dtk | terikat Obsidian | ditolak |
| 11 | yfge/salt-story | **tanpa lisensi** | 101 · 2026-03 | ~ | ide "twist berlapis" bagus, untuk fiksi berbayar Tiongkok | — | ditolak (tanpa lisensi) |
| 12 | eternityspring/shuohao-skills, zenstory-ai/drama-skills | Apache-2.0 / MIT | 7119 / 4993 · 2026-11 | struktur saja | pipeline short-drama AI Tiongkok | install.sh + banyak skrip | ditolak (pipeline lain, berat) |

## Kenapa tidak ada yang diinstal utuh
- Tidak ada yang mendukung narasi orang kedua berbahasa Indonesia, satu narator, animasi 2D murah, larangan hook
  generik kita, dan pagar policy (tanpa agama/gore).
- Beberapa membawa skrip/CLI/instalasi yang tidak kita perlukan.
- Tiga repo tanpa lisensi tidak boleh disalin teksnya.
- Karena itu dibuat **4 skill proyek sendiri**. Ide dari repo MIT ditulis ulang dengan kata-kata kita, dengan atribusi
  di `ATTRIBUTION.md`.

## Riset naratif lain (dipakai sebelumnya)
- Film pendek: *Father and Daughter* (pengulangan), *Windup* (puncak tanpa kata), *Bao* (payoff mengubah arti),
  *Tend* (anak tersisih oleh kesibukan).
- PsyPost: seni sedih lebih disukai bila terasa nyata.
- Riset hook/open-loop Shorts dari blog praktisi: rule of thumb, bukan fakta.
  Detail di `docs/fase2/riset-narasi-2026-11-25.md` dan `docs/fase2/naskah/06b-janji-jam-enam.md`.
