# Format WHAT-IF ("Bagaimana jika…?", "Kalo lo jadi…", perandaian)

Berlaku bersama `naskah/ATURAN.md`.

## Gaya visual (pilih sendiri per video; jangan dua video berturut-turut sama kecuali yang sebelumnya meledak)

| Kit | Gaya | Cocok untuk |
| --- | --- | --- |
| `52-kartun-outline` | outline tinta tebal, tokoh full body | cerita "kamu" di kota malam, survival, emosi wajah |
| `53-stickman-sinematik` | stickman + UI diegetik | aturan bertahan hidup, ruang tertutup, banyak HP/pesan |
| `54-boneka-hangat` | 2D boneka, kerumunan | sejarah/religi/perjalanan, skala kota |
| `50-lowpoly-senja` | 3D low-poly sore | emosional/keluarga, angka melayang |
| `55-flat-vector` | flat cerah tanpa outline | sains/alam skala besar (pakai framing dekat) |
| `56-vector-sinematik` | vector bergradasi + HUD timer | survival di satu tempat, tugas berhitung, denah |
| `57-kepala-bulat` | kepala bulat hangat-dingin | horor rumah/kos, pilihan A/B |
| `58-kusam-bawah-laut` | 2D kusam + diagram | dunia alternatif tenang-misterius |
| `13-bikin-dari-nol` | 3D cutaway rekayasa | "kok bisa?" infrastruktur |

Sebutkan gaya saat menunjukkan naskah; tunjukkan 1–2 frame uji gaya sebelum membangun semua adegan. Kualitas: shading berlapis, tekstur, detail, secondary motion (napas, kain, parallax 3 lapis); siluet geometris polos terlihat murahan.

## Aturan cerita

- **Perandaian bebas** (tidak wajib "vs Indonesia" atau makhluk). Syarat topik: perandaiannya bisa DIGAMBAR terjadi di frame 0 dan langsung mengubah hidup "kamu". Perandaian yang akibatnya jauh/abstrak (internet mati, hidup di Mars, sejarah alternatif) cenderung flop.
- **Frame 0**: perandaian sudah terjadi dan terlihat besar (T-Rex di jalan kota, megalodon di bawah kapal feri) + judul tanya besar "BAGAIMANA JIKA / <SUBJEK> / <KONDISI>?" atau kartu pertanyaan + panah ke objek. Dalam 5 dtk ada taruhan pribadi untuk "kamu". Fakta penyebab baru masuk sesudahnya sebagai jembatan (maks 1 kalimat).
- **Rantai sebab-akibat natural**: penyebab → alam → manusia → kota → rutinitas → kebutuhan dasar → infrastruktur → sentuhan lokal → belokan → satu kesadaran penutup. Tiap kalimat menambah dunia.
- **Tanpa punchline gimmick**: hindari twist dari luar dunia cerita, lelucon tempelan, twist trivia. Penutup = kesadaran yang merinding/membalik posisi ("Kita yang diburu.").
- **Power fantasy** dipuaskan (ATURAN §6): hindari "bisa terbang tapi harus sembunyi".
- **Plot dari riset referensi** sebelum menulis: cari recap film/series/anime populer bertema sama (YouTube "alur cerita"/"rangkum"), bangun dari trope yang dikenal.
- **Fakta benar, perandaian diakui**: tanggal/peristiwa nyata harus benar; spekulasi ditulis sebagai spekulasi. Tanpa sumber di layar.

### Teknik survival
1. Hook pertanyaan + jam spesifik ("Jam sepuluh lewat lima puluh dua. Delapan menit sebelum tutup.").
2. Koreksi insting penonton: "Insting pertamamu? Pulang. **Jangan.**" + alasan logis.
3. Balik posisi: tempatmu ternyata keuntungan; tunjukkan inventaris dengan angka.
4. Satu masalah + timer di layar.
5. Tugas fisik dengan hitungan dan detail teknis nyata ("empat puluh tarikan", hitung 38, 39… sesuatu menarik ujung bawah… 40).
6. Kartu aturan lahir dari kejadian barusan.
7. Jeda lega satu kalimat ("Untuk pertama kalinya malam ini, kamu bernapas.").
8. Cliffhanger dari benda yang ditanam di awal. Kalimat ≤ 8 kata.

## Durasi & suara

- Formula A (kocak): 25–45 dtk, bahasa gaul + satu meme, tes 1 detik.
- Versi cerita: VO ~120–140 kata ≈ 55–60 dtk (~2,3 kata/dtk); adegan ≤ ~4 dtk.
- Suara: **Cahaya** (ringan) atau **Bowo** (zombie/horor/survival seram). Lihat `produksi/VO.md`.

## Alur produksi

1. Proyek: `node <skill>/alat/buat.mjs projects/<id> <kit>`.
2. Riset referensi plot → naskah `artifacts/script_v1.md` + `vo.txt` (label P/L, tabel `adegan | detik | potongan VO | visual | transisi`, satu dunia per adegan).
3. Gerbang: VO lengkap + adegan + biaya (~6,5 kredit ElevenLabs per kata). Ditolak? tanya apa yang meleset (lebih serius/horor/lucu/informatif) sebelum menulis ulang.
4. VO → `produksi/VO.md`. SFX → `produksi/AUDIO.md` (tanpa musik).
5. Adegan dari kit + `adegan.js`; frame uji; loop kritik → `produksi/STUDIO.md`.
6. Render & kemas → `produksi/KEMAS.md`.

## Contoh premis
Manusia punya sayap · gravitasi hilang lima detik · semua orang jadi miliarder · kamu satu-satunya manusia · manusia bisa fotosintesis · bumi punya dua bulan · komodo raksasa · gunung purba meletus lagi · matahari padam · bulan hilang · lift kamu jatuh bebas · KRL kerendem banjir.
