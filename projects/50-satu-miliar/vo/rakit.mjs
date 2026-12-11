// Rakit VO Ep 50 jadi satu timeline + tulis dur & waktu per kata ke video/naskah.js.
//   node rakit.mjs            (dari folder vo/)
// Sumber: janu/vo.wav dan ibu/vo.wav (hasil alat/vo.mjs, tempo 1). Klip dipotong di titik hening, disusun dengan jeda.
// Waktu kata: transkrip whisper dicocokkan ke token naskah (angka → kata, kata gabungan dibelah per suku kata),
// lalu awal kata yang jatuh tepat setelah jeda ditarik ke titik mulai suara (whisper sering telat/awal setelah hening).
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

const SR = 44100;
const LEAD = 0.35; // hening sebelum kata pertama (notif dulu)
const MAJU = 0.15; // adegan mulai sedikit sebelum kata pertamanya

// klip: [suara, awal, akhir] detik di file sumber (dipotong di dalam hening)
const KLIP = {
  J1: ["janu", 0.0, 2.45], J2: ["janu", 2.78, 6.78], J3: ["janu", 7.12, 12.02], J4: ["janu", 12.58, 16.32],
  J5: ["janu", 16.55, 21.26], J6: ["janu", 21.7, 25.8], J7: ["janu", 26.15, 29.65], J9: ["janu", 29.93, 34.5],
  J11: ["janu", 34.7, 38.52], J12: ["janu", 38.92, 42.03], J13: ["janu", 42.25, 44.434],
  I1: ["ibu", 0.0, 4.95], I2: ["ibu", 5.05, 10.684],
};
// urutan klip + jeda sesudahnya (detik); klip -> indeks adegan di naskah.js
const URUTAN = [
  ["J1", 0.2, 0], ["J2", 0.35, 1], ["J3", 0.4, 2], ["J4", 0.25, 3], ["J5", 0.35, 4], ["J6", 0.45, 5], ["J7", 1.35, 6],
  ["I1", 0.3, 8], ["J9", 0.3, 9], ["I2", 0.45, 10], ["J11", 0.4, 11], ["J12", 0.35, 12], ["J13", 1.4, 13],
];
const HENING = 7; // adegan tanpa suara (ketukan) setelah J7

const heningDari = (wav) => {
  const r = spawnSync("ffmpeg", ["-hide_banner", "-i", wav, "-af", "silencedetect=n=-42dB:d=0.08", "-f", "null", "-"], { encoding: "utf8" });
  return [...r.stderr.matchAll(/silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
};
const HN = { janu: heningDari("janu/vo.wav"), ibu: heningDari("ibu/vo.wav") };
const TR = {};
for (const v of ["janu", "ibu"]) {
  const d = JSON.parse(fs.readFileSync(path.join(v, "transkrip.json"), "utf8"));
  const ws = Array.isArray(d) ? d : d.words || d.kata;
  TR[v] = ws.map((w) => ({ w: w.text ?? w.word ?? w.w, s: w.start ?? w.t0, e: w.end ?? w.t1 }));
}

// 1. potong & susun
fs.mkdirSync("potong", { recursive: true });
const daftar = [];
let t = 0;
const POS = {};
const sunyi = (d, nama) => {
  const f = path.join("potong", nama + ".wav");
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "lavfi", "-i", `anullsrc=r=${SR}:cl=mono`, "-t", d.toFixed(4), "-c:a", "pcm_s16le", f]);
  daftar.push(f);
  t += d;
};
sunyi(LEAD, "_lead");
for (const [id, jeda] of URUTAN) {
  const [v, a, b] = KLIP[id];
  const f = path.join("potong", id + ".wav");
  const d = b - a;
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", path.join(v, "vo.wav"), "-af", `atrim=start=${a.toFixed(4)}:end=${b.toFixed(4)},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st=${(d - 0.03).toFixed(4)}:d=0.03`, "-ar", SR, "-ac", "1", "-c:a", "pcm_s16le", f]);
  POS[id] = t;
  daftar.push(f);
  t += d;
  sunyi(jeda, "_j_" + id);
}
const TOTAL = t;
fs.writeFileSync("potong/daftar.txt", daftar.map((f) => `file '${path.resolve(f)}'`).join("\n"));
const keluar = path.resolve("../video/assets/vo.wav");
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", "potong/daftar.txt", "-c:a", "pcm_s16le", keluar]);
console.log(`vo: ${keluar} (${TOTAL.toFixed(2)} dtk)`);

// 2. waktu kata: cocokkan transkrip ke token naskah
global.window = {};
const naskahPath = path.resolve("../video/naskah.js");
const src = fs.readFileSync(naskahPath, "utf8");
eval(src);
const N = window.NASKAH;
const AD = N.adegan;
const ANGKA = { 1: "satu", 2: "dua", 3: "tiga", 4: "empat", 7: "tujuh" };
const norm = (w) => w.toLowerCase().replace(/\d+/g, (x) => ANGKA[x] || x).replace(/[^a-z]/g, "");
const suku = (w) => Math.max(1, (norm(w).match(/[aiueo]+/g) || []).length);
const lev = (x, y) => {
  const d = Array.from({ length: x.length + 1 }, (_, i) => [i, ...Array(y.length).fill(0)]);
  for (let j = 1; j <= y.length; j++) d[0][j] = j;
  for (let i = 1; i <= x.length; i++) for (let j = 1; j <= y.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1));
  return d[x.length][y.length];
};
const tokens = (teks) => teks.split(/\s+/).filter(Boolean);
const WAKTU = {};
for (const [id, , ai] of URUTAN) {
  const [v, a, b] = KLIP[id];
  const tk = tokens(AD[ai].teks);
  const tr = TR[v].filter((w) => w.s >= a - 0.05 && w.s < b - 0.05);
  const out = [];
  let i = 0;
  for (const w of tr) {
    if (i >= tk.length) break;
    const nw = norm(w.w);
    // satu kata transkrip = dua token naskah ("kerkeningmu" = "ke rekeningmu", "digagang" = "di gagang")
    const sisaTr = tr.length - tr.indexOf(w), sisaTk = tk.length - i;
    const gabung = i + 1 < tk.length ? norm(tk[i]) + norm(tk[i + 1]) : null;
    if (gabung && sisaTr < sisaTk && lev(nw, gabung) < lev(nw, norm(tk[i]))) {
      const s1 = suku(tk[i]), s2 = suku(tk[i + 1]);
      out.push(w.s, w.s + ((w.e - w.s) * s1) / (s1 + s2));
      i += 2;
    } else {
      out.push(w.s);
      i += 1;
    }
  }
  if (out.length !== tk.length) throw new Error(`${id}: ${out.length} waktu untuk ${tk.length} token (${tk.join(" ")})`);
  // tarik awal kata setelah jeda ke titik mulai suara
  const sil = HN[v].filter(([x, y]) => y > a && x < b);
  const snap = out.map((s, k) => {
    const lanjut = k + 1 < out.length ? out[k + 1] - 0.08 : b;
    for (const [x, y] of sil) if (s >= x + 0.02 && s <= y + 0.3 && (k === 0 || out[k - 1] < x - 0.05)) return Math.max(a, Math.min(y, lanjut));
    return s;
  });
  WAKTU[ai] = snap.map((s) => POS[id] + (s - a));
}

// 3. batas adegan + tulis naskah.js
const mulai = AD.map(() => null);
mulai[0] = 0;
for (const [, , ai] of URUTAN) if (ai > 0) mulai[ai] = WAKTU[ai][0] - MAJU;
mulai[HENING] = POS.J7 + (KLIP.J7[2] - KLIP.J7[1]) + 0.12;
const baris = [];
AD.forEach((a, i) => {
  const t0 = mulai[i], t1 = i + 1 < AD.length ? mulai[i + 1] : TOTAL;
  a.dur = +(t1 - t0).toFixed(3);
  if (WAKTU[i]) a.waktu = WAKTU[i].map((x) => +(x - t0).toFixed(3));
  else delete a.waktu;
  baris.push({ i, t0, dur: a.dur, waktu: a.waktu || [] });
});
const kepala = src.slice(0, src.indexOf("window.NASKAH"));
const isi = AD.map((a) => "    " + JSON.stringify(a)).join(",\n");
fs.writeFileSync(naskahPath, `${kepala}window.NASKAH = {\n  gaya: ${JSON.stringify(N.gaya)},\n  adegan: [\n${isi},\n  ],\n};\n`);
fs.writeFileSync("waktu.json", JSON.stringify({ total: TOTAL, pos: POS, adegan: baris }, null, 1));
for (const b of baris) console.log(`A${String(b.i).padStart(2)} ${b.t0.toFixed(2).padStart(6)}  ${b.dur.toFixed(2)}s  [${b.waktu.join(" ")}]`);
console.log("TOTAL", TOTAL.toFixed(2));
