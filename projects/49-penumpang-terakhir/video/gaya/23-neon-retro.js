// 23 · Neon Retro — malam sintwave: grid magenta, gedung siluet dengan papan neon, tokoh garis neon (isi gelap),
// kotak terminal yang mengetik di atas, bokeh warna, hujan; penutup judul neon berkedip (contoh: "SELESAI SHIFT").
import { h, kanvas, ketik, masuk, hidup, rng } from "../lib/core.js";
import { pasangDefs, butir, vinyet } from "../lib/tekstur.js";
import { insan, bicaraI, kedipI, jalanI } from "../lib/insan.js";

export const info = {
  nama: "Neon Retro",
  palet: { langit1: "#090318", langit2: "#2A0C35", cyan: "#3DF5FF", magenta: "#FF3DCB", kuning: "#FFE45E", jingga: "#FF8A3D", isi: "#15102A" },
  font: ["JetBrains Mono 600 (terminal 38px)", "League Gothic (judul penutup)"],
};
const P = info.palet;

export function setup(ctx) {
  pasangDefs(ctx);
  const L = ctx.lapis("kota", 0, `background:linear-gradient(180deg,${P.langit1},${P.langit2} 60%,#3B0E46)`);
  const s = kanvas(L), r = rng(6);
  let gd = "";
  for (let i = 0; i < 9; i++) { const x = i * 130 - 40, w = 110 + r() * 60, hh = 500 + r() * 500; gd += `<rect x="${x}" y="${1300 - hh}" width="${w}" height="${hh}" fill="#120A24"/>`; for (let k = 0; k < 14; k++) gd += `<rect x="${x + 14 + (k % 3) * 30}" y="${1300 - hh + 30 + Math.floor(k / 3) * 60}" width="16" height="24" fill="${r() > 0.6 ? P.kuning : "#2A1E48"}" opacity=".7"/>`; }
  let grid = "";
  for (let i = -14; i <= 14; i++) grid += `<path d="M540 1300 L${540 + i * 160} 1920" stroke="${P.magenta}" stroke-width="2" opacity=".55"/>`;
  s.innerHTML = `${gd}
    <rect y="1300" width="1080" height="620" fill="#1A0628"/>${grid}<g class="hz">${[...Array(10)].map((_, i) => `<path d="M0 ${1300 + i * i * 7} H1080" stroke="${P.magenta}" stroke-width="2" opacity=".5"/>`).join("")}</g>`;
  // bokeh
  const B = ctx.lapis("bokeh", 60, "pointer-events:none;mix-blend-mode:screen");
  const sb = kanvas(B);
  sb.innerHTML = [...Array(14)].map(() => `<circle cx="${r() * 1080}" cy="${r() * 1600}" r="${20 + r() * 60}" fill="${[P.magenta, P.cyan, P.kuning, P.jingga][Math.floor(r() * 4)]}" opacity=".18" filter="blur(6px)"/>`).join("");
  hidup(ctx.tl, sb, 0, ctx.total, "melayang", { per: 3, amp: 3 });
  const H = kanvas(ctx.lapis("hujan", 58, "pointer-events:none"));
  H.innerHTML = `<g class="hj">${[...Array(70)].map(() => `<path d="M${r() * 1200} ${r() * 1920} l-10 60" stroke="${P.cyan}" stroke-width="2" opacity=".25"/>`).join("")}</g>`;
  for (let t = 0; t < ctx.total; t += 0.5) ctx.tl.fromTo(H.querySelector(".hj"), { y: -200, x: 0 }, { y: 200, x: -30, duration: 0.5, ease: "none", immediateRender: false }, t);
  ctx.terminal = ctx.lapis("terminal", 55);
  vinyet(ctx, { kuat: 0.5 });
  butir(ctx, { opacity: 0.08, blend: "screen", bergerak: true });
}
// Kotak terminal: header kecil (jam/lokasi) + teks diketik + kursor.
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:200px;left:70px;right:70px;border:3px solid ${P.cyan};background:rgba(9,3,24,.8);box-shadow:0 0 18px ${P.cyan}88, inset 0 0 18px ${P.cyan}33;padding:16px 26px;font:600 40px/1.3 'JetBrains Mono';color:#fff` }, ctx.terminal);
  h("div", { style: `font:600 18px 'JetBrains Mono';color:${P.cyan};opacity:.8;margin-bottom:6px`, text: a.header || "// 23.40 — GANG KENANGA" }, b);
  const k = h("div", {}, b);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  ketik(k, a, ctx.tl, { cps: 30, sorot: P.magenta, kursor: "█" });
  k.querySelector(".kursor").style.color = P.magenta;
}
// Tokoh neon BADAN PENUH (lib/insan.js): isi gelap bertepi garis neon bercahaya. Titik kaki (0,0), tinggi ±760.
const NY = (c) => `stroke="${c}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
const KUL = "#8E4A86";
const NEON = { tebal: 5, bayang: false, kulit: KUL, celana: "#120C24", warnaSepatu: "#0E0A1C", mata: "hidup", kepala: 1.2, pipi: false };
export const tokohNeon = (o = {}) => `<g filter="url(#nyala)">${insan({ ...NEON, garis: o.garis || P.cyan, warnaBaju: P.isi, warnaRambut: "#2A2048", ...o })}</g>`;
// Penjual nasi goreng: bandana magenta, kaos + celemek, sutil di tangan.
const SUTIL = `<g><path d="M0 0 L0 -150" ${NY(P.jingga)}/><path d="M-26 -150 h52 l-6 -60 h-40z" fill="#2A0C20" ${NY(P.jingga)}/></g>`;
export function penjual(o = {}) { return tokohNeon({ garis: P.jingga, rambut: "pendek", topi: "bandana", warnaTopi: P.magenta, baju: "kaos", warnaBaju: P.isi, celemek: "#2A0C20", sepatu: "sandal", eks: "senyum", pose: "pegang", bendaN: SUTIL, ...o }); }
// Pelanggan: perawat berjilbab, seragam, kartu nama di leher, membawa bungkusan.
const BUNGKUS = `<g><path d="M-60 -50 H60 L50 40 H-50Z" fill="#3A1A2A" ${NY(P.kuning)}/><path d="M-30 -50 q30 -40 60 0" fill="none" ${NY(P.kuning)}/></g>`;
export function perawat(o = {}) { return tokohNeon({ garis: P.cyan, rambut: "jilbab", warnaRambut: "#1E2A52", baju: "seragam", warnaBaju: "#1E2A52", warnaBaju2: "#2A4A7A", papanNama: "JAGA MALAM", sepatu: "sneaker", eks: "senyum", pose: "bawa", bendaK: BUNGKUS, ...o }); }
// Gerobak nasi goreng neon: kaca etalase, papan nama, kompor + wajan berapi, bohlam gantung, roda.
export function gerobak(nama = "NASGOR JUNA") {
  return `<g class="grb" filter="url(#nyala)"><path d="M-300 -40 H300 V-360 H-300Z" fill="#170C28" ${NY(P.cyan)}/><path d="M-280 -340 H280 V-200 H-280Z" fill="#1E2A52" ${NY(P.cyan)}/>${[-160, 0, 160].map((x) => `<path d="M${x} -340 V-200" stroke="${P.cyan}" stroke-width="3"/>`).join("")}
  <rect x="-260" y="-470" width="520" height="90" fill="#120A24" ${NY(P.magenta)}/><text x="0" y="-408" font-family="League Gothic" font-size="74" text-anchor="middle" fill="none" stroke="${P.magenta}" stroke-width="3">${nama}</text>
  <path d="M-300 -380 H300" ${NY(P.cyan)}/><path d="M220 -380 V-560 M220 -560 Q260 -600 300 -560" fill="none" ${NY(P.cyan)}/><circle class="bh" cx="300" cy="-536" r="22" fill="${P.kuning}"/>
  <g transform="translate(-170 -60)"><path d="M-80 0 H80 L70 -50 H-70Z" fill="#2A0C20" ${NY(P.jingga)}/><path class="api" d="M-50 -50 q10 -40 20 0 q10 -50 20 0 q10 -44 20 0 q10 -38 20 0" fill="${P.jingga}" opacity=".9"/><path d="M-110 -90 Q0 -40 110 -90" fill="#0E0A1C" ${NY(P.jingga)}/></g>
  <circle cx="-200" cy="30" r="62" fill="#0E0A1C" ${NY(P.magenta)}/><circle cx="200" cy="30" r="62" fill="#0E0A1C" ${NY(P.magenta)}/><path d="M-300 -40 H-380" ${NY(P.cyan)}/></g>`;
}
// Close-up wajan: api bergoyang, butir nasi melompat (kelas .nasi).
function wajanDekat() {
  const r = rng(23);
  const nasi = [...Array(26)].map(() => `<ellipse class="nasi" cx="${-180 + r() * 360}" cy="${-60 - r() * 60}" rx="10" ry="6" fill="${P.kuning}" transform="rotate(${Math.round(r() * 180)} 0 0)"/>`).join("");
  return `<g filter="url(#nyala)"><g class="apiB">${[...Array(9)].map((_, i) => `<path d="M${-240 + i * 60} 120 q-20 -110 30 -200 q20 100 50 60 q20 120 -40 140z" fill="${i % 2 ? P.jingga : P.magenta}" opacity=".85"/>`).join("")}</g>
  <path d="M-360 -40 Q0 220 360 -40 Z" fill="#0E0A1C" ${NY(P.cyan)}/><path d="M360 -40 L560 -120" ${NY(P.cyan)}/><path d="M-250 -30 Q0 120 250 -30" fill="${P.kuning}" opacity=".35"/><g class="loncat">${nasi}</g>
  <g transform="translate(120 -40) rotate(-30)"><path d="M0 0 L0 -320" ${NY(P.jingga)}/><path d="M-50 0 h100 l-10 60 h-80z" fill="#2A0C20" ${NY(P.jingga)}/></g></g>`;
}
function papanNeon(x, y, teks, c, uk = 90) { return `<g filter="url(#nyala)"><rect x="${x - 20}" y="${y - uk}" width="${teks.length * uk * 0.5 + 40}" height="${uk + 30}" fill="#120A24" stroke="${c}" stroke-width="4"/><text x="${x}" y="${y}" font-family="League Gothic" font-size="${uk}" fill="none" stroke="${c}" stroke-width="3">${teks}</text></g>`; }
const papan = () => papanNeon(100, 720, "WARKOP", P.kuning, 90) + papanNeon(760, 600, "24 JAM", P.cyan, 80) + papanNeon(60, 1000, "PANGKAS", P.magenta, 64) + papanNeon(790, 960, "LAUNDRY", P.kuning, 56);

export const adegan = {
  // Gerobak di tepi jalan basah, penjual mengaduk; bohlam berkedip, api bergoyang.
  gerobak(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `${papan()}<g transform="translate(400 1700) scale(1.05)">${gerobak(a.nama)}</g><g transform="translate(830 1800) scale(1.3)"><g class="pj">${penjual()}</g></g>`;
    const tl = ctx.tl;
    for (let t = a.t0, n = 0; t < a.t1; t += 0.15, n++) { tl.set(s.querySelector(".api"), { opacity: n % 3 ? 0.9 : 0.5 }, t); tl.set(s.querySelector(".bh"), { opacity: [1, 1, 0.5, 1, 1, 1, 0.8][n % 7] }, t); }
    kedipI(tl, s.querySelector(".pj"), [a.t0 + 1.0, a.t0 + 2.3], NEON);
    tl.fromTo(g, { scale: 1.06 }, { scale: 1, transformOrigin: "50% 70%", duration: a.dur, ease: "sine.out", immediateRender: false }, a.t0);
  },
  // Close-up wajan: nasi dilempar naik-turun tiap 0,5 dtk, api menyala.
  wajan(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g transform="translate(520 1250) scale(1.35)">${wajanDekat()}</g>`;
    const tl = ctx.tl, lc = s.querySelector(".loncat"), api = s.querySelector(".apiB");
    for (let t = a.t0 + 0.2; t < a.t1 - 0.3; t += 0.5) { tl.to(lc, { y: -220, duration: 0.25, ease: "power2.out" }, t); tl.to(lc, { y: 0, duration: 0.25, ease: "power2.in" }, t + 0.25); }
    for (let t = a.t0, n = 0; t < a.t1; t += 0.12, n++) tl.set(api, { scaleY: n % 2 ? 0.85 : 1.1, transformOrigin: "50% 100%" }, t);
  },
  // Pelanggan datang: perawat berseragam menerima bungkusan; penjual melambai.
  pelanggan(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `${papan()}<g transform="translate(330 1800) scale(1.3)"><g class="pr">${perawat()}</g></g><g transform="translate(790 1800) scale(1.25)"><g class="pj">${penjual({ pose: "lambai", bendaN: "" })}</g></g>`;
    const tl = ctx.tl;
    kedipI(tl, s.querySelector(".pr"), [a.t0 + 0.8, a.t0 + 2.0], NEON);
    tl.fromTo(s.querySelector(".pr"), { x: -260 }, { x: 0, duration: 0.8, ease: "power2.out", immediateRender: false }, a.t0 + 0.1);
  },
  // Penutup: dua tokoh kecil di bawah lampu jalan, judul neon berkedip.
  selesai(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g transform="translate(380 1820) scale(.6)">${perawat({ pose: "lambai", bendaK: "" })}</g><g transform="translate(700 1820) scale(.6)">${penjual({ pose: "lambai", bendaN: "" })}</g><path d="M540 1820 V1300 Q540 1240 600 1240 H660" fill="none" ${NY(P.kuning)} filter="url(#nyala)"/><path d="M640 1250 L540 1600 H760Z" fill="${P.kuning}" opacity=".08"/>`;
    const t = h("div", { style: `position:absolute;top:760px;left:0;right:0;text-align:center`, html: `<div style="font:600 40px 'JetBrains Mono';color:${P.cyan};text-shadow:0 0 12px ${P.cyan}">${a.judul || "PESANAN TERAKHIR MALAM INI"}</div><div class="bs" style="font:400 170px 'League Gothic';color:#fff;letter-spacing:.06em;text-shadow:0 0 10px ${P.jingga},0 0 30px ${P.jingga},0 0 60px ${P.magenta}">${a.besar || "SELESAI SHIFT"}</div>` }, g);
    const bs = t.querySelector(".bs");
    [0, 0.1, 0.18, 0.35, 0.42].forEach((d, i) => ctx.tl.set(bs, { opacity: i % 2 ? 0.15 : 1 }, a.t0 + 0.2 + d));
  },
};
adegan.default = adegan.gerobak;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "gerobak", header: "// 23.40 — GANG KENANGA", teks: "Jalanan sepi. Wajan Mas Juna *masih panas*.", dur: 3.0 },
    { pakai: "wajan", header: "// 23.46", teks: "Pesanan terakhir: *pedas, tanpa kecap*.", dur: 3.0 },
    { pakai: "pelanggan", header: "// 23.52 — DEPAN KLINIK", teks: "Pembelinya perawat yang *baru pulang jaga*.", dur: 3.0 },
    { pakai: "selesai", tanpaTeks: true, teks: "", dur: 2.4 },
  ],
};
