// 14 · Kartun Sejarah Sederhana — ruangan kayu hangat, tokoh kepala bulat bergaris coklat, kartu teks putih miring.
import { h, kanvas, kata, masuk, hidup, goyang } from "../lib/core.js";
import { pasangDefs, butir, vinyet } from "../lib/tekstur.js";
import { insan, bicaraI, kedipI, jalanI, ayunI } from "../lib/insan.js";

export const info = {
  nama: "Kartun Sejarah Sederhana",
  palet: { dinding: "#DACDAA", dindingGelap: "#C3B690", lantai: "#8B553C", papan: "#B38159", garis: "#3A2A22", kartu: "#FDFBF2", merah: "#D63A2E", kuning: "#F2C230" },
  font: ["Rubik 700 (kartu teks 50px)"],
};
const P = info.palet;
const GR = `stroke="${P.garis}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;

export function setup(ctx) {
  pasangDefs(ctx);
  ctx.lapis("ruang", 0, `background:${P.dinding}`);
  h("div", { style: `position:absolute;top:110px;left:70px;font:700 20px Rubik;color:#fff;background:#3A2A22;padding:4px 12px;border-radius:6px`, text: ctx.N.merek || "MotionStyle" }, ctx.lapis("merek", 60));
  ctx.kartu = ctx.lapis("kartu", 50);
  vinyet(ctx, { kuat: 0.25, warna: "60,30,10" });
  butir(ctx, { opacity: 0.1 });
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:${a.kartuY || 230}px;left:110px;right:110px;background:${P.kartu};border:4px solid ${P.garis};border-radius:14px;padding:22px 28px;text-align:center;font:700 50px/1.2 Rubik;color:${P.garis};box-shadow:8px 10px 0 rgba(58,42,34,.25);transform:rotate(${a.miring ?? -1.5}deg)` }, ctx.kartu);
  ctx.tl.fromTo(b, { opacity: 0, y: -30 }, { opacity: 1, y: 0, duration: 0.3, ease: "back.out(2)", immediateRender: false }, a.t0);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "tinta", redup: "rgba(58,42,34,.2)", tinta: P.garis, sorot: P.merah });
}
export function transisi(ctx, prev, a) {
  ctx.tl.fromTo(a.g, { x: 80, opacity: 0 }, { x: 0, opacity: 1, duration: 0.28, ease: "power3.out", immediateRender: false }, a.t0);
}

// ---------- primitif ----------
// Dinding papan vertikal + lampu gantung + jendela + lantai papan.
export function ruangan({ jendela = true, malam = false } = {}) {
  let papanD = ""; for (let i = 0; i < 12; i++) papanD += `<path d="M${i * 92 + 40} 0 V1380" stroke="${P.dindingGelap}" stroke-width="4"/>`;
  let lantai = ""; for (let i = 0; i < 9; i++) lantai += `<path d="M0 ${1520 + i * 48} H1080" stroke="#6E4030" stroke-width="3"/>`;
  return `<rect width="1080" height="1500" fill="${P.dinding}"/>${papanD}<rect y="1380" width="1080" height="120" fill="${P.dindingGelap}"/><path d="M0 1380 H1080" ${GR}/>
  ${jendela ? `<g transform="translate(800 520)"><rect x="-150" y="-180" width="300" height="360" fill="${malam ? "#24305A" : "#BFE3F0"}" ${GR}/><path d="M0 -180 V180 M-150 0 H150" ${GR}/><rect x="-170" y="180" width="340" height="24" fill="${P.papan}" ${GR}/>${malam ? `<path d="M80 -130 a34 34 0 1 0 22 56 a26 26 0 1 1 -22 -56z" fill="#F7E9B0"/><circle cx="-70" cy="-120" r="4" fill="#F7E9B0"/><circle cx="-30" cy="60" r="3" fill="#F7E9B0"/><circle cx="90" cy="90" r="3" fill="#F7E9B0"/>` : ""}</g>` : ""}
  <path d="M260 0 V360" stroke="${P.garis}" stroke-width="4"/><path d="M180 410 Q260 340 340 410Z" fill="#6E9A6A" ${GR}/><ellipse cx="260" cy="414" rx="26" ry="12" fill="#FFF1B8" ${GR} stroke-width="3"/>
  <rect y="1500" width="1080" height="420" fill="${P.lantai}"/>${lantai}<path d="M0 1500 H1080" ${GR}/>`;
}
export function meja(x, y, w = 900, papanNama = []) {
  return `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="-20" width="${w}" height="40" fill="${P.papan}" ${GR}/><rect x="${-w / 2 + 10}" y="20" width="${w - 20}" height="220" fill="#A6714C" ${GR}/><path d="M${-w / 2 + 40} 240 V420 M${w / 2 - 40} 240 V420" ${GR} stroke-width="16"/>
  ${papanNama.map(([dx, t]) => `<g transform="translate(${dx} 60)"><rect x="-${t.length * 9 + 16}" y="-20" width="${t.length * 18 + 32}" height="40" rx="4" fill="${P.kuning}" ${GR} stroke-width="3"/><text y="9" font-family="Rubik" font-weight="700" font-size="24" text-anchor="middle" fill="${P.garis}">${t}</text></g>`).join("")}</g>`;
}
export function kalender(x, y, tahun) {
  return `<g transform="translate(${x} ${y})"><rect x="-100" y="-90" width="200" height="190" rx="10" fill="#fff" ${GR}/><rect x="-100" y="-90" width="200" height="48" rx="8" fill="${P.merah}" ${GR}/><circle cx="-50" cy="-90" r="8" fill="${P.garis}"/><circle cx="50" cy="-90" r="8" fill="${P.garis}"/><text y="-56" font-family="Rubik" font-weight="800" font-size="24" text-anchor="middle" fill="#fff">TAHUN</text><text y="60" font-family="Rubik" font-weight="800" font-size="72" text-anchor="middle" fill="${P.garis}">${tahun}</text></g>`;
}
export function biola() {
  return `<g class="biola"><path d="M-34 -80 C-68 -80 -72 -34 -46 -12 C-80 12 -74 80 -22 84 C12 86 46 86 62 68 C84 46 80 12 52 -8 C74 -34 64 -80 30 -80 Z" fill="#B5532B" ${GR}/><path d="M-12 -30 q-6 10 0 20 M20 -30 q6 10 0 20" ${GR} stroke-width="4" fill="none"/><path d="M-4 -80 L-8 -230" ${GR} stroke-width="14"/><rect x="-22" y="-256" width="28" height="32" rx="6" fill="#7A3A1E" ${GR}/><path d="M-8 -80 V60 M2 -80 V60" stroke="#F2E6C8" stroke-width="2"/><rect x="-20" y="40" width="40" height="12" fill="#3A2A22"/></g>`;
}
// Tokoh BADAN PENUH (lib/insan.js) dengan gaya kit: garis coklat tebal, kepala kartun, mata titik, kulit sawo.
// o = opsi insan(); titik kaki (0,0), tinggi ±720 pada skala 1.
export function orang(o = {}) {
  return insan({ garis: P.garis, tebal: 5, kulit: "#E0A066", mata: "titik", kepala: 1.32, opBayang: 0.12, ...o });
}
function kertas(x, y, judul = "", rot = 0) { return `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-90" y="-110" width="180" height="220" fill="#fff" ${GR}/><text y="-66" font-family="Rubik" font-weight="700" font-size="24" text-anchor="middle" fill="${P.garis}">${judul}</text>${[0, 1, 2, 3, 4].map((i) => `<path d="M-64 ${-34 + i * 28} q32 -8 64 0 t64 0" stroke="#5B7FB0" stroke-width="4" fill="none"/>`).join("")}</g>`; }

export const adegan = {
  ruang(ctx, a, g) {
    const s = kanvas(g);
    const O = { baju: "kemeja", warnaBaju: "#F4F0E6", topi: "peci", eks: "senyum", pose: "bawa", celana: "#3A3A44", bendaK: `<g transform="translate(40 -10) rotate(-6)"><rect x="-70" y="-50" width="140" height="100" fill="#fff" ${GR}/><path d="M-50 -24 h100 M-50 -4 h100 M-50 16 h70" stroke="${P.garis}" stroke-width="3"/></g>` };
    s.innerHTML = `${ruangan()}${kalender(200, 540, "1928")}<g transform="translate(620 1420)">${meja(0, 0, 640)}</g><g transform="translate(700 1390)"><g class="kotak"><rect x="-150" y="-70" width="300" height="80" rx="34" fill="#5A3A28" ${GR}/><path d="M-60 -70 q60 -44 120 0" ${GR} fill="none"/><rect x="-20" y="-40" width="40" height="20" fill="${P.kuning}" ${GR} stroke-width="3"/></g></g>
      <g transform="translate(300 1800) scale(1.45)"><g class="o1">${orang(O)}</g></g>`;
    const o1 = s.querySelector(".o1");
    ctx.tl.fromTo(o1, { x: -260 }, { x: 0, duration: 1.1, ease: "power1.out", immediateRender: false }, a.t0);
    jalanI(ctx.tl, o1, a.t0, a.t0 + 1.1, O, { langkah: 0.28, sudut: 14 });
    masuk(ctx.tl, s.querySelector(".kotak"), a.t0 + 0.3, "jatuh", { dur: 0.6 });
    kedipI(ctx.tl, o1, [a.t0 + 1.6, a.t0 + 2.8], O);
    ctx.tl.fromTo(g, { scale: 1 }, { scale: 1.04, transformOrigin: "50% 80%", duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
  },
  biola(ctx, a, g) {
    const s = kanvas(g);
    const biolaW = `<g transform="rotate(-75) translate(7 216) scale(.88)">${biola()}</g>`;
    const busur = `<g transform="rotate(-24)"><path d="M0 0 L0 -330" stroke="${P.garis}" stroke-width="7" stroke-linecap="round"/><path d="M6 -10 L6 -290" stroke="#F2E6C8" stroke-width="3"/></g>`;
    const W = { baju: "jas", warnaBaju: "#F4F0E6", warnaBaju2: "#fff", dasi: "#3A3A44", topi: "peci", kumis: true, eks: "senyum", sudut: { lk: [100, 20], ln: [-30, 100], kk: [5, 0], kn: [-5, 0] }, tanganK: "kepal", tanganN: "pegang", bendaK: biolaW, bendaN: busur };
    const T1 = { baju: "jas", warnaBaju: "#8A6A4A", warnaBaju2: "#F4F0E6", dasi: P.merah, topi: "peci", eks: "senyum", pose: "berdiri", hadap: 0.4 };
    const T2 = { baju: "jas", warnaBaju: "#5B7FB0", warnaBaju2: "#F4F0E6", dasi: "#2A2A33", rambut: "rapi", kacamata: "bulat", eks: "senyum", pose: "silang", hadap: -0.4 };
    s.innerHTML = `${ruangan({ jendela: true })}<g transform="translate(150 1700) scale(1.0)"><g class="t1">${orang(T1)}</g></g><g transform="translate(930 1700) scale(1.0)"><g class="t2">${orang(T2)}</g></g>
      <g transform="translate(560 1820) scale(1.45)"><g class="wr">${orang(W)}</g></g>
      <g class="not" fill="${P.garis}"><text x="820" y="820" font-size="90">♪</text><text x="200" y="700" font-size="72">♫</text><text x="740" y="560" font-size="60">♪</text></g>`;
    const tl = ctx.tl, wr = s.querySelector(".wr");
    ayunI(tl, wr, "n", a.t0 + 0.2, a.t1, W, { amp: 16, per: 0.42, bagian: "hasta" });
    ayunI(tl, s.querySelector(".t1"), "k", a.t0 + 0.4, a.t1, T1, { amp: 4, per: 0.8, bagian: "lengan" });
    hidup(tl, s.querySelector(".not"), a.t0, a.t1, "melayang", { per: 0.8, amp: 2 });
  },
  polisi(ctx, a, g) {
    const s = kanvas(g);
    const POL = { baju: "seragam", warnaBaju: "#B7A57A", warnaBaju2: "#7A6A3A", celana: "#8E7E58", topi: "helm-proyek", warnaTopi: "#D8CBA0", kumis: true, eks: "marah", pose: "tunjukDepan", hadap: 0.6, sabuk: "#3A2A22", lencana: true, sepatu: "bot", kulit: "#F0C4A0" };
    const WR = { baju: "jas", warnaBaju: "#F4F0E6", warnaBaju2: "#fff", dasi: "#3A3A44", topi: "peci", kumis: true, eks: "kaget", pose: "kaget", hadap: -0.5 };
    s.innerHTML = `${ruangan({ malam: true })}<g transform="translate(300 1800) scale(1.3)"><g class="pol">${orang(POL)}</g></g>
      <g transform="translate(800 1800) scale(1.3)"><g class="wr">${orang(WR)}</g></g><text class="tanya" x="760" y="760" font-family="Rubik" font-weight="800" font-size="120" fill="${P.merah}" stroke="${P.garis}" stroke-width="4">?!</text>`;
    const tl = ctx.tl, pol = s.querySelector(".pol");
    tl.fromTo(pol, { x: -560 }, { x: 0, duration: 0.8, ease: "power2.out", immediateRender: false }, a.t0);
    jalanI(tl, pol, a.t0, a.t0 + 0.8, POL, { langkah: 0.2, sudut: 16 });
    bicaraI(tl, pol, a.t0 + 0.9, a.t1 - 0.2, POL);
    masuk(tl, s.querySelector(".tanya"), a.t0 + 0.9, "cap", { rot: 8 });
    goyang(tl, s.querySelector(".wr"), a.t0 + 0.9, 10);
  },
  rapat(ctx, a, g) {
    const s = kanvas(g);
    const A = { baju: "jas", warnaBaju: "#5B7FB0", dasi: P.merah, topi: "peci", kacamata: "bulat", eks: "serius", pose: "pegang", hadap: 0.3, bendaK: `<g transform="translate(36 -6)"><rect x="-46" y="-60" width="92" height="120" fill="#fff" ${GR}/><path d="M-30 -36 h60 M-30 -16 h60 M-30 4 h44" stroke="${P.garis}" stroke-width="3"/></g>` };
    const B = { baju: "jas", warnaBaju: "#F4F0E6", warnaBaju2: "#fff", dasi: "#3A3A44", topi: "peci", kumis: true, eks: "senyum", pose: "lambai" };
    const C = { baju: "jas", warnaBaju: "#8A5A3A", dasi: "#2A2A33", rambut: "rapi", kacamata: "kotak", eks: "serius", pose: "silang", hadap: -0.3 };
    s.innerHTML = `${ruangan({ malam: true })}<g transform="translate(540 1400)">${meja(0, 0, 1000, [[-330, "Hatta"], [0, "Supratman"], [330, "Yamin"]])}</g>
      <g transform="translate(210 1790) scale(1.12)"><g class="ta">${orang(A)}</g></g><g transform="translate(540 1830) scale(1.2)"><g class="tb">${orang(B)}</g></g><g transform="translate(870 1790) scale(1.12)"><g class="tc">${orang(C)}</g></g>`;
    ayunI(ctx.tl, s.querySelector(".tb"), "n", a.t0 + 0.3, a.t1, B, { amp: 14, per: 0.3 });
    bicaraI(ctx.tl, s.querySelector(".tb"), a.t0 + 0.3, a.t1 - 0.3, B);
    kedipI(ctx.tl, s.querySelector(".ta"), [a.t0 + 1.2], A); kedipI(ctx.tl, s.querySelector(".tc"), [a.t0 + 1.9], C);
    ctx.tl.fromTo(g, { scale: 1.06 }, { scale: 1, transformOrigin: "50% 60%", duration: a.dur, ease: "sine.out", immediateRender: false }, a.t0);
  },
  cta(ctx, a, g) {
    const b = h("div", { style: `position:absolute;inset:0;background:${P.kuning}` }, g);
    const k = h("div", { style: `position:absolute;top:620px;left:110px;right:110px;background:${P.kartu};border:5px solid ${P.garis};border-radius:18px;padding:40px;text-align:center;font:800 64px/1.15 Rubik;color:${P.garis};box-shadow:10px 12px 0 rgba(58,42,34,.3);transform:rotate(-2deg)`, html: `Mau bikin video<br><span style="color:${P.merah}">kayak gini</span><br>dari ketikan?` }, b);
    const t = h("div", { style: `position:absolute;top:1080px;left:50%;transform:translateX(-50%);white-space:nowrap;background:${P.merah};color:#fff;border:4px solid ${P.garis};font:800 38px Rubik;padding:16px 34px;border-radius:40px`, text: a.tombol || "Komen MAU, link aku kirim ke DM" }, b);
    const sv = kanvas(b); sv.innerHTML = `<g transform="translate(540 1930) scale(.95)">${orang({ baju: "jas", warnaBaju: "#F4F0E6", warnaBaju2: "#fff", dasi: "#3A3A44", topi: "peci", kumis: true, eks: "tawa", pose: "tunjuk" })}</g>`;
    masuk(ctx.tl, k, a.t0 + 0.1, "pop");
    masuk(ctx.tl, t, a.t0 + 0.5, "bawah");
  },
};
adegan.default = adegan.ruang;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "ruang", teks: "Lagu kebangsaan kita pertama kali *tanpa lirik*.", dur: 3.2 },
    { pakai: "rapat", teks: "Kongres Pemuda, *28 Oktober 1928*.", dur: 2.8 },
    { pakai: "biola", teks: "W.R. Supratman memainkannya pakai *biola*.", dur: 3.2 },
    { pakai: "polisi", teks: "Karena polisi Belanda *ikut mengawasi*.", dur: 3.0 },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.6 },
  ],
};
