// Rakit VO Eps 2 "Jangan Lewat Jembatan" jadi satu timeline + tulis dur & waktu per kata ke video-eps2/naskah.js.
//   node rakit.mjs            (dari folder vo-eps2/)
// Sama dengan vo/rakit.mjs (Eps 1): klip dipotong di titik hening, disusun dengan jeda di URUTAN; waktu kata dari
// suku kata yang disebar di bagian bersuara klip (frasa dipasang ke potongan suaranya sendiri bila jumlah hening cocok).
// Isak Sari (isak/vo.wav) TIDAK masuk trek ini: ditaruh sebagai lapisan di audio/buat_sfx_eps2.py.
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";

const SR = 44100;
const LEAD = 0.35; // hening sebelum kata pertama
const EKOR = 1.4; // tahan setelah "kosong." (mesin sudah putus)
const MAJU = 0.15; // shot mulai sedikit sebelum kata pertamanya

// klip: [suara, awal, akhir] dalam detik file sumber (awal & akhir di dalam hening)
const KLIP = {
  J1a: ["janu", 0.0, 2.6], J1b: ["janu", 3.1, 5.95], J2: ["janu", 6.45, 8.88], J3: ["janu", 9.52, 13.78],
  J4: ["janu", 14.27, 17.3], J5: ["janu", 17.86, 21.58], J6: ["janu", 22.08, 24.12], J7: ["janu", 24.6, 28.62],
  J8: ["janu", 29.2, 32.03], J9: ["janu", 32.5, 33.92], J10: ["janu", 34.3, 38.56], J11: ["janu", 39.05, 42.6],
  J12: ["janu", 43.09, 44.5], J13: ["janu", 44.93, 47.6], J14: ["janu", 48.1, 50.99],
  // ElevenLabs menyambung "Pak," ke baris pertama: "Bapak lupa lagi, ya, Pak?" / "Malam ini, jangan lewat jembatan."
  Sa: ["sari", 0.0, 2.5], Sb: ["sari", 2.6, 4.97], Sc: ["sari", 5.2, 8.28],
  E1: ["eyang", 0.0, 3.95], E2: ["eyang", 4.42, 5.88],
};
// urutan klip + jeda sesudahnya (detik)
const URUTAN = [
  ["J1a", 0.45], ["J1b", 0.5], ["J2", 0.45], ["J3", 0.4], ["J4", 1.15], ["J5", 0.45], ["E1", 0.5], ["Sa", 0.5],
  ["J6", 0.35], ["J7", 0.45], ["Sb", 0.35], ["E2", 0.45], ["Sc", 1.1], ["J8", 0.2], ["J9", 0.35], ["J10", 0.45],
  ["J11", 2.0], ["J12", 1.0], ["J13", 0.33], ["J14", EKOR],
];
// klip -> shot yang diisinya; angka kedua/ketiga = potongan token naskah shot itu (default semua)
const ISI = {
  J1a: [[1]], J1b: [[2]], J2: [[3]], J3: [[4], [5]], J4: [[6]], J5: [[8]], E1: [[9]], Sa: [[10]], J6: [[11]],
  J7: [[12], [13]], Sb: [[14]], E2: [[15]], Sc: [[16]], J8: [[18]], J9: [[19]], J10: [[22]], J11: [[23]],
  J12: [[25]], J13: [[27]], J14: [[28]],
};
// shot tanpa kata (dan shot 2, yang mulai di jeda setelah "hal:"): mulai sekian detik setelah klip tertentu selesai
const SUNYI = { 2: ["J1a", -0.05], 7: ["J4", 0.1], 17: ["Sc", 0.15], 24: ["J11", 0.1], 26: ["J12", 0.1] };
// waktu kata manual (detik sumber) bila jeda tidak jatuh di tanda baca
const MANUAL = {
  Sa: [0.07, 0.65, 1.17, 2.02, 2.2],
  E2: [4.47, 5.05, 5.38],
  Sc: [5.27, 5.69, 6.29, 6.54, 7.39, 7.58],
};
// ambang hening "panjang" per klip (default 0,2 dtk)
const AMBANG = { E1: 0.15 };

function heningDari(wav) {
  const r = spawnSync("ffmpeg", ["-hide_banner", "-i", wav, "-af", "silencedetect=n=-45dB:d=0.08", "-f", "null", "-"], { encoding: "utf8" });
  return [...r.stderr.matchAll(/silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
}
const HN = {};
for (const v of ["janu", "sari", "eyang"]) HN[v] = heningDari(path.join(v, "vo.wav"));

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
fs.mkdirSync("../video-eps2/assets", { recursive: true });
const keluar = path.resolve("../video-eps2/assets/vo.wav");
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", "potong/daftar.txt", "-c:a", "pcm_s16le", keluar]);
console.log(`vo: ${keluar} (${TOTAL.toFixed(2)} dtk)`);

// 2. waktu kata dari suku kata
global.window = {};
const naskahPath = path.resolve("../video-eps2/naskah.js");
let src = fs.readFileSync(naskahPath, "utf8");
eval(src);
const AD = window.NASKAH.adegan;
const tokens = (teks) => teks.split(/\s+/).filter(Boolean).map((x) => x.replace(/\*/g, ""));
const suku = (w) => Math.max(1, (w.toLowerCase().replace(/[^a-z]/g, "").match(/[aiueo]+/g) || []).length);
const WAKTU = {};
const AWAL = {};
for (const [id, isi] of Object.entries(ISI)) {
  const [v, a, b] = KLIP[id];
  const tk = [];
  for (const [s, i0 = 0, i1] of isi) {
    const semua = tokens(AD.find((x) => x.s === s).teks);
    semua.slice(i0, i1 ?? semua.length).forEach((w, j) => tk.push({ w, s, j: i0 + j }));
  }
  if (MANUAL[id]) {
    if (MANUAL[id].length !== tk.length) throw new Error(`MANUAL ${id}: ${MANUAL[id].length} waktu untuk ${tk.length} kata`);
    tk.forEach((k, i) => { const abs = POS[id] + (MANUAL[id][i] - a); (WAKTU[k.s] ||= [])[k.j] = abs; if (k.j === 0) AWAL[k.s] = abs; });
    continue;
  }
  const sil = HN[v].filter(([x, y]) => y > a + 0.02 && x < b - 0.02).map(([x, y]) => [Math.max(a, x), Math.min(b, y)]);
  const suara = [];
  let p = a;
  for (const [x, y] of sil) { if (x > p + 0.01) suara.push([p, x]); p = Math.max(p, y); }
  if (b > p + 0.01) suara.push([p, b]);
  const frasa = [[]];
  tk.forEach((k, i) => { frasa[frasa.length - 1].push(k); if (/[,.?!…:]$/.test(k.w) && i < tk.length - 1) frasa.push([]); });
  const panjang = sil.filter(([x, y]) => y - x >= (AMBANG[id] ?? 0.2) && x > a + 0.05 && y < b - 0.05);
  let bagian;
  if (panjang.length && panjang.length === frasa.length - 1) {
    const batas = [a, ...panjang.flatMap(([x, y]) => [x, y]), b];
    bagian = frasa.map((f, i) => [f, suara.filter(([x, y]) => x >= batas[2 * i] - 0.01 && y <= batas[2 * i + 1] + 0.01)]);
  } else bagian = [[tk, suara]];
  for (const [ft, seg] of bagian) {
    const totS = ft.reduce((s, k) => s + suku(k.w), 0);
    const totT = seg.reduce((s, [x, y]) => s + (y - x), 0);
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
const ss = AD.map((x) => x.s);
const mulai = { [ss[0]]: 0 };
for (let i = 1; i < ss.length; i++) {
  const s = ss[i];
  if (SUNYI[s]) { const [id, d] = SUNYI[s]; mulai[s] = POS[id] + (KLIP[id][2] - KLIP[id][1]) + d; }
  else mulai[s] = AWAL[s] - MAJU;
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
fs.writeFileSync("waktu.json", JSON.stringify({ total: TOTAL, pos: POS, klip: KLIP, shot: baris }, null, 1));
for (const b of baris) console.log(`S${String(b.s).padStart(2)} ${b.t0.toFixed(2).padStart(6)}  ${b.dur.toFixed(2)}s ${b.dur > 3.02 ? "⚠>90f" : "     "} [${b.waktu.join(" ")}]`);
console.log("TOTAL", TOTAL.toFixed(2));
