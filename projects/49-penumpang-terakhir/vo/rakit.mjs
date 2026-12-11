// Rakit VO Eps 1 jadi satu timeline + tulis dur & waktu per kata ke video/naskah.js.
//   node rakit.mjs            (dari folder vo/)
// Sumber: <suara>/vo.wav (hasil alat/vo.mjs). Klip dipotong di titik hening, disusun dengan jeda di URUTAN.
// Waktu per kata: suku kata naskah disebar di bagian bersuara klip (bahasa Indonesia ±isokron per suku kata);
// kalau jumlah hening panjang di dalam klip = jumlah jeda tanda baca, tiap frasa dipasang ke potongan suaranya sendiri.
// (Waktu kata whisper tidak dipakai: sering meleset ±0,3 dtk setelah jeda.)
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

const SR = 44100;
const LEAD = 0.35; // hening sebelum kata pertama (hook visual dulu)
const EKOR = 1.1; // tahan setelah "Jam dua belas."
const MAJU = 0.15; // shot mulai sedikit sebelum kata pertamanya
const MAJU_KHUSUS = { 16: 0.0 }; // shot yang dimulai tepat di kata pertama (menjaga ≤ 90 frame)

// klip: [suara, awal, akhir] dalam detik file sumber (dipotong di dalam hening)
const KLIP = {
  J1: ["janu", 0.05, 1.6], J2: ["janu", 1.78, 3.78], J3: ["janu", 4.46, 6.16], J4: ["janu", 6.4, 7.95],
  J5: ["janu", 8.85, 11.65], J6: ["janu", 12.18, 13.94], J7: ["janu", 14.44, 17.45], J8: ["janu", 18.33, 21.48],
  J9: ["janu", 22.07, 25.1], J10: ["janu", 25.76, 28.25], J11: ["janu", 28.77, 30.6], J12: ["janu", 31.21, 33.22],
  J13: ["janu", 33.69, 34.91], J14: ["janu", 35.41, 36.88], J15: ["janu", 37.55, 40.58], J16: ["janu", 40.96, 42.01],
  J17: ["janu", 42.58, 45.79],
  Sa: ["sari", 0.0, 2.43], Sb: ["sari", 2.47, 4.55], Sc: ["sari", 5.03, 9.6], Sd: ["sari", 10.11, 11.65],
  E1: ["eyang", 0.0, 2.79], E2: ["eyang", 2.87, 3.9], E3: ["eyang", 4.1, 5.88], E4: ["eyang", 6.26, 7.55],
  B: ["bunaya", 0.0, 4.28],
};
// urutan klip + jeda sesudahnya (detik)
const URUTAN = [
  ["J1", 0.15], ["J2", 0.35], ["J3", 0.2], ["J4", 0.55], ["J5", 0.3], ["J6", 0.3], ["J7", 0.5], ["J8", 0.35],
  ["Sa", 0.25], ["Sb", 0.6], ["J9", 0.25], ["Sc", 0.45], ["E1", 0.3], ["J10", 0.3], ["Sd", 0.6], ["J11", 0.45],
  ["J12", 1.35], ["J13", 0.35], ["J14", 0.55], ["J15", 0.35], ["B", 0.5], ["E2", 0.6], ["J16", 0.6], ["J17", 0.5],
  ["E3", 0.45], ["E4", EKOR],
];
// klip -> shot yang diisinya, berurutan; angka kedua = jumlah token naskah shot itu yang masuk klip ini (default semua)
const ISI = {
  J1: [[1]], J2: [[2]], J3: [[3]], J4: [[4]], J5: [[5], [6]], J6: [[7]], J7: [[8]], J8: [[9]], Sa: [[10]], Sb: [[11]],
  J9: [[12], [13]], Sc: [[14], [15]], E1: [[16]], J10: [[17]], Sd: [[18]], J11: [[19]], J12: [[20]],
  J13: [[22, 0, 3]], J14: [[22, 3, 6]], J15: [[23], [24]], B: [[25], [26]], E2: [[27]], J16: [[28]], J17: [[29]],
  E3: [[30]], E4: [[31]],
};

// waktu kata manual (detik sumber) untuk klip yang jedanya tidak di tanda baca: "Pak… rumah — itu kosong"
const MANUAL = { B: [0.12, 0.52, 1.33, 1.55, 1.96, 2.41, 2.6, 3.01] };

function heningDari(wav) {
  const r = spawnSync("ffmpeg", ["-hide_banner", "-i", wav, "-af", "silencedetect=n=-45dB:d=0.08", "-f", "null", "-"], { encoding: "utf8" });
  return [...r.stderr.matchAll(/silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
}
const HN = {};
for (const v of ["janu", "sari", "eyang", "bunaya"]) HN[v] = heningDari(path.join(v, "vo.wav"));

// 1. potong & susun
fs.mkdirSync("potong", { recursive: true });
const daftar = [];
let t = 0;
const POS = {}; // klip -> awal di timeline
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

// 2. waktu kata dari suku kata
global.window = {};
const naskahPath = path.resolve("../video/naskah.js");
let src = fs.readFileSync(naskahPath, "utf8");
eval(src);
const AD = window.NASKAH.adegan;
const tokens = (teks) => teks.split(/\s+/).filter(Boolean).map((x) => x.replace(/\*/g, ""));
const suku = (w) => Math.max(1, (w.toLowerCase().replace(/[^a-z]/g, "").match(/[aiueo]+/g) || []).length);
const WAKTU = {}; // shot -> waktu absolut per token
const AWAL = {}; // shot -> awal kata pertama (absolut)
for (const [id, isi] of Object.entries(ISI)) {
  const [v, a, b] = KLIP[id];
  // token klip berurutan + asal shot
  const tk = [];
  for (const [s, i0 = 0, i1] of isi) {
    const semua = tokens(AD.find((x) => x.s === s).teks);
    semua.slice(i0, i1 ?? semua.length).forEach((w, j) => tk.push({ w, s, j: i0 + j }));
  }
  // bagian bersuara (dalam waktu sumber)
  const sil = HN[v].filter(([x, y]) => y > a + 0.02 && x < b - 0.02).map(([x, y]) => [Math.max(a, x), Math.min(b, y)]);
  const suara = [];
  let p = a;
  for (const [x, y] of sil) { if (x > p + 0.01) suara.push([p, x]); p = Math.max(p, y); }
  if (b > p + 0.01) suara.push([p, b]);
  // frasa = pecah token di tanda baca
  const frasa = [[]];
  tk.forEach((k, i) => { frasa[frasa.length - 1].push(k); if (/[,.?!…]$/.test(k.w) && i < tk.length - 1) frasa.push([]); });
  const panjang = sil.filter(([x, y]) => y - x >= 0.2 && x > a + 0.05 && y < b - 0.05);
  let bagian; // [[tokenList, [[s0,s1],...]]]
  if (MANUAL[id]) {
    tk.forEach((k, i) => { const abs = POS[id] + (MANUAL[id][i] - a); (WAKTU[k.s] ||= [])[k.j] = abs; if (k.j === 0) AWAL[k.s] = abs; });
    continue;
  }
  if (panjang.length && panjang.length === frasa.length - 1) {
    const batas = [a, ...panjang.flatMap(([x, y]) => [x, y]), b];
    bagian = frasa.map((f, i) => [f, suara.filter(([x, y]) => x >= batas[2 * i] - 0.01 && y <= batas[2 * i + 1] + 0.01)]);
  } else bagian = [[tk, suara]];
  for (const [ft, seg] of bagian) {
    const totS = ft.reduce((s, k) => s + suku(k.w), 0);
    const totT = seg.reduce((s, [x, y]) => s + (y - x), 0);
    // waktu bersuara -> waktu sumber
    const keSumber = (u) => { for (const [x, y] of seg) { if (u <= y - x) return x + u; u -= y - x; } return seg.length ? seg[seg.length - 1][1] : a; };
    let acc = 0;
    for (const k of ft) {
      const src0 = keSumber((acc / totS) * totT);
      acc += suku(k.w);
      const abs = POS[id] + (src0 - a);
      (WAKTU[k.s] ||= [])[k.j] = abs;
      if (k.j === 0) AWAL[k.s] = abs;
    }
  }
}
// 3. batas shot + tulis naskah.js
const ss = AD.map((a) => a.s);
const mulai = { [ss[0]]: 0 };
for (let i = 1; i < ss.length; i++) {
  const s = ss[i];
  mulai[s] = s === 21 ? POS.J12 + (KLIP.J12[2] - KLIP.J12[1]) + 0.25 : AWAL[s] - (MAJU_KHUSUS[s] ?? MAJU);
}
const baris = [];
for (let i = 0; i < ss.length; i++) {
  const s = ss[i], t0 = mulai[s], t1 = i + 1 < ss.length ? mulai[ss[i + 1]] : TOTAL;
  const dur = +(t1 - t0).toFixed(3);
  const waktu = (WAKTU[s] || []).map((x) => +(x - t0).toFixed(3));
  baris.push({ s, t0, dur, waktu });
  const re = new RegExp(`\\{ s: ${s}, dur: [\\d.]+,(?: waktu: \\[[^\\]]*\\],)?`);
  if (!re.test(src)) throw new Error("baris shot tidak ketemu: " + s);
  src = src.replace(re, `{ s: ${s}, dur: ${dur}, waktu: [${waktu.join(", ")}],`);
}
fs.writeFileSync(naskahPath, src);
fs.writeFileSync("waktu.json", JSON.stringify({ total: TOTAL, pos: POS, shot: baris }, null, 1));
for (const b of baris) console.log(`S${String(b.s).padStart(2)} ${b.t0.toFixed(2).padStart(6)}  ${b.dur.toFixed(2)}s ${b.dur > 3.02 ? "⚠>90f" : "     "} [${b.waktu.join(" ")}]`);
console.log("TOTAL", TOTAL.toFixed(2));
