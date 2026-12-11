// Buat proyek video baru dari satu gaya.
//   node buat.mjs <folder proyek> <slug-gaya>
// Hasil: <folder>/video/ (mesin + semua kit + font) dan naskah.js berisi naskah contoh gaya itu (siap diedit),
// plus adegan.js kosong untuk adegan khusus video ini. Lalu jalankan sinkron.mjs untuk durasi.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SKILL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [, , tujuan, slug] = process.argv;
if (!tujuan || !slug) { console.error("pakai: node buat.mjs <folder proyek> <slug-gaya>"); process.exit(1); }
const ENG = path.join(SKILL, "engine");
if (!fs.existsSync(path.join(ENG, "gaya", slug + ".js"))) { console.error(`gaya "${slug}" tidak ada. Lihat ${path.join(SKILL, "GAYA.md")}`); process.exit(1); }
const V = path.resolve(tujuan, "video");
if (fs.existsSync(path.join(V, "index.html"))) { console.error(`${V} sudah berisi proyek; tidak ditimpa.`); process.exit(1); }
fs.mkdirSync(V, { recursive: true });
for (const n of ["index.html", "lib", "assets", "gaya"]) fs.cpSync(path.join(ENG, n), path.join(V, n), { recursive: true });
globalThis.window = globalThis;
const kit = await import(pathToFileURL(path.join(V, "gaya", slug + ".js")).href);
const N = { gaya: slug, ...JSON.parse(JSON.stringify(kit.contoh)) };
fs.writeFileSync(path.join(V, "naskah.js"), `// Naskah video. Satu objek adegan = satu kalimat/ketukan. *kata* = kata sorot.
// pakai: nama fungsi adegan (dari kit gaya atau adegan.js). dur: detik (opsional; tanpa dur dihitung dari jumlah kata).
// waktu: [detik tiap kata relatif adegan] dari transkrip VO (opsional). Kolom lain = parameter khusus gaya (lihat GAYA.md).
window.NASKAH = ${JSON.stringify(N, null, 2)};
`);
fs.writeFileSync(path.join(V, "adegan.js"), `// Adegan khusus video ini. Nama fungsi dipakai di naskah lewat "pakai".
// Pola: export function namaAdegan(ctx, a, g) { ... } — g = lapisan adegan (div), a.t0/a.t1 = waktu adegan,
// ctx.tl = timeline GSAP. Impor primitif gaya dari "./gaya/${slug}.js" dan helper dari "./lib/*.js".
// import { masuk, kanvas } from "./lib/core.js";
// import * as G from "./gaya/${slug}.js";
`);
console.log(`Proyek dibuat: ${V}\nGaya: ${slug} (${kit.info?.nama || ""})\nLangkah berikut: edit naskah.js, lalu node "${path.join(SKILL, "alat", "sinkron.mjs")}" "${V}"`);
