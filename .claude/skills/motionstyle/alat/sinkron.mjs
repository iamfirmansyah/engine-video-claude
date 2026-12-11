// Samakan data-duration root (dan <audio> VO) di index.html dengan total durasi naskah,
// lalu cetak jadwal adegan + titik snapshot (tengah & akhir tiap adegan) untuk dicek.
//   node sinkron.mjs <folder video>              -> pakai naskah.js proyek
//   node sinkron.mjs <folder video> --uji <slug> -> tulis naskah.js = contoh bawaan kit <slug>
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const dir = path.resolve(process.argv[2] || ".");
const iu = process.argv.indexOf("--uji");
globalThis.window = globalThis;
if (iu > 0) fs.writeFileSync(path.join(dir, "naskah.js"), `window.NASKAH = { gaya: "${process.argv[iu + 1]}", contoh: true };\n`);
new Function(fs.readFileSync(path.join(dir, "naskah.js"), "utf8"))();
const { rencana } = await import(pathToFileURL(path.join(dir, "lib/core.js")).href);
const kit = await import(pathToFileURL(path.join(dir, "gaya", window.NASKAH.gaya + ".js")).href);
const N = window.NASKAH.contoh ? kit.contoh : window.NASKAH;
const A = rencana(N);
const total = +A.reduce((s, a) => s + a.dur, 0).toFixed(3);
const f = path.join(dir, "index.html");
let html = fs.readFileSync(f, "utf8");
html = html.replace(/(id="root"[^>]*data-duration=")[\d.]+"/, `$1${total}"`).replace(/(<audio id="vo"[^>]*data-duration=")[\d.]+"/, `$1${total}"`);
fs.writeFileSync(f, html);
const at = [];
for (const a of A) {
  console.log(`${String(a.i).padStart(2)} ${a.t0.toFixed(2)}-${a.t1.toFixed(2)}  ${a.pakai || "default"}  ${a.teks || ""}`);
  at.push((a.t0 + a.dur * 0.45).toFixed(2), (a.t1 - 0.12).toFixed(2));
}
console.log(`TOTAL ${total}`);
console.log(`AT ${at.join(",")}`);
