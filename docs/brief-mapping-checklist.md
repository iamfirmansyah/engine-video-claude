# Checklist pemetaan MASTER BRIEF → dokumen turunan

> Fase 0, 2026-11-25. Tujuan: memastikan tidak ada informasi brief yang hilang di dokumen turunan.
> Salinan lengkap brief: `docs/brand-brief.md` (selalu ✅ untuk semua bagian).
> Status: ✅ dipetakan lengkap · ⚠️ dipetakan dengan catatan · ❌ belum.

| § | Bagian brief | Butir | Dokumen turunan | Status |
|---|---|---|---|---|
| 1 | Visi | semesta hiburan, IP, brand media; tantang & eksperimen | `CLAUDE.md`, `business.md` | ✅ |
| 2 | Brand & organisasi | nama + status handle | `organisasi.md`, `decisions.md` D-001, `open-questions.md` Q-001 | ✅ |
| 2 | | deskripsi organisasi, tugas, kesalahan, direktur tak dikenal | `organisasi.md` | ✅ |
| 2 | | administrasi biasa / kontras humor | `organisasi.md`, `CLAUDE.md` | ✅ |
| 2 | | organisasi = bingkai, lore pelan-pelan | `organisasi.md`, `CLAUDE.md` | ✅ |
| 2 | | 8 departemen awal + Departemen Akhirat dihapus | `organisasi.md`, `decisions.md` D-010 | ✅ |
| 2 | | singkatan "PHK" | `organisasi.md`, Q-002 | ✅ |
| 3 | Surat tugas | contoh dokumen #027 | `formats.md`, `organisasi.md` (istilah) | ✅ |
| 3 | | fungsi sebagai alat cerita | `formats.md` | ✅ |
| 3 | | contoh tugas (12) + wilayah eksplorasi (17) | `formats.md` | ✅ |
| 3 | | aturan hook Shorts 0–1 / 1–3 / header tidak dibacakan | `formats.md`, `decisions.md` D-002, `CLAUDE.md` | ✅ |
| 4 | Filosofi cerita | penonton protagonis, orang kedua | `kamu.md`, `formats.md`, D-003 | ✅ |
| 4 | | 4 contoh nada | `kamu.md` | ✅ |
| 4 | | mengalami, bukan mendengar | `kamu.md`, `formats.md` | ✅ |
| 4 | | 6 pertanyaan yang dipancing | `kamu.md`, `formats.md` | ✅ |
| 4 | | alat (penasaran, eskalasi, …) | `formats.md` | ✅ |
| 4 | | nada default + variasi + tidak bisa ditebak | `formats.md`, D-004 | ✅ |
| 4 | | struktur dasar fleksibel | `formats.md` | ✅ |
| 4 | | 3 pola hook disukai | `formats.md` | ⚠️ cara menggabung dengan hook surat tugas ambigu → F-01 |
| 5 | Budaya organisasi | 9 ciri budaya | `organisasi.md` | ✅ |
| 5 | | 7 contoh dialog + "kembangkan sendiri" | `organisasi.md` | ✅ |
| 6.1 | Petugas Panitia | status final, nama belum | `petugas-panitia.md`, D-005, Q-003 | ✅ |
| 6.1 | | visual (6 butir) | `petugas-panitia.md`, `visual-identity.md` | ⚠️ belum dicocokkan dengan gambar (folder referensi kosong) → Q-T01 |
| 6.1 | | kepribadian, peran, eksplorasi peran, suara | `petugas-panitia.md` | ✅ |
| 6.1 | | 5 aturan produksi (master, 2 tingkat detail, rig cutout, gambar ulang manusia, emblem fiktif) | `petugas-panitia.md`, `tech-notes.md`, `policy.md` A7 | ✅ |
| 6.2 | "Kamu" | konsep, berubah wujud, serasi dengan Petugas | `kamu.md`, D-006 | ✅ |
| 6.2 | | ciri khas belum diputuskan + kandidat + syarat | `kamu.md`, Q-005 | ⚠️ eksperimen pra-brief A+B dicatat terpisah → F-09 |
| 6.3 | Kandidat cast | 7 kandidat + aturan | `kandidat-cast.md` | ✅ |
| 7 | Kebebasan format | 4 "tidak wajib" + 13 format alternatif + boleh format baru | `formats.md` | ✅ |
| 8 | Pengembangan episode | 10 pertimbangan + 16 genre + hindari premis serupa | `formats.md` | ✅ |
| 9 | Hook & retensi | 9 teknik pembuka | `formats.md` | ✅ |
| 9 | | hindari hook generik + retensi dari cerita | `formats.md`, D-011 | ✅ |
| 10 | Arah animasi | teknik, prinsip, kompromi teknis | `visual-identity.md`, `tech-notes.md` | ✅ |
| 11 | Identitas visual | estetika, palet | `visual-identity.md` | ✅ (kode warna tidak ada di brief → Q-T04) |
| 11 | | surat tugas ikonik, logo, banner, avatar, ukuran banner | `visual-identity.md`, `policy.md` P5 | ✅ |
| 12 | Format & distribusi | spesifikasi Shorts, satu master, safe zone, subtitle burned-in | `formats.md`, `business.md`, `tech-notes.md`, D-008 | ✅ |
| 12 | | video panjang 8–12 mnt | `formats.md`, `business.md` | ✅ |
| 12 | | satu channel, handle seragam, channel lokalisasi | `business.md`, `policy.md` A10, D-009 | ✅ |
| 12 | | audiens, bahasa | `policy.md`, D-007 | ✅ |
| 13 | Audio & narasi | dua suara (sementara) | `tech-notes.md`, `petugas-panitia.md`, Q-004 | ✅ |
| 13 | | sumber suara + lisensi + larangan meniru | `tech-notes.md`, `policy.md` A8, Q-006 | ✅ |
| 13 | | sound design (6 butir) + timestamp per kata | `tech-notes.md` | ✅ |
| 14 | Aturan konten | 7 butir | `policy.md` A + B, `CLAUDE.md` | ✅ |
| 15 | Teknologi | hardware, tools, lisensi Remotion | `tech-notes.md`, `policy.md` P8 | ✅ (lisensi belum diverifikasi) |
| 15 | | repo referensi + instruksi evaluasi + REMOTION_TMP | `tech-notes.md`, Q-009 | ✅ |
| 15 | | arah engine JSON + sistem paling kecil | `tech-notes.md`, `CLAUDE.md` | ✅ |
| 15 | | pipeline target | `tech-notes.md` | ✅ |
| 15 | | rencana 6 skill | `tech-notes.md`, `CLAUDE.md` | ✅ |
| 16 | Bisnis | prinsip, IP jangka panjang | `business.md` | ✅ |
| 16 | | 3 fakta monetisasi | `business.md`, `policy.md` P1–P3 | ⚠️ belum diverifikasi ke sumber resmi → F-05, Q-T02 |
| 16 | | konsekuensi & fokus bisnis | `business.md` (ditandai asumsi strategi) | ✅ |
| 16 | | metrik validasi pilot | `business.md` | ✅ |
| 17 | Fase kerja | Fase 0–4 + sub-tugas | `CLAUDE.md` | ⚠️ ringkas di CLAUDE.md; rincian A–H lengkap hanya di brief |
| 18 | Keputusan final | 11 butir | `decisions.md` D-001…D-011 | ✅ |
| 19 | Keputusan terbuka | 9 butir | `open-questions.md` Q-001…Q-009 | ✅ |
| 20 | Cara kerja | 9 butir | `CLAUDE.md` | ✅ |
| — | Inti | paragraf penutup | `CLAUDE.md` (visi singkat) | ✅ |

## Aturan tambahan Fase 0 (A–F) → dokumen
| Aturan | Dokumen |
|---|---|
| A. Workspace & keamanan | `CLAUDE.md` (cara kerja), `tech-notes.md` §9 |
| B. Source of truth | `CLAUDE.md`, `decisions.md` D-012 |
| C. Integritas dokumen | file ini; `.gitkeep` di folder kosong |
| D. Kebijakan & data bisnis | `policy.md` §B–C, `business.md`, D-013, D-014 |
| E. Distribusi lintas platform | `policy.md` §D, `business.md`, `formats.md` §7, D-015 |
| F. Laporan penyelesaian | laporan di chat (Fase 0) |

## Yang belum bisa dipastikan
- Kecocokan deskripsi visual Petugas/logo/banner dengan gambar (folder referensi kosong).
- Sumber resmi semua klaim kebijakan & lisensi.
- Status "final" ketentuan brief di luar §18 (Q-T03).
