// 05 · Cetak Biru — kertas biru bergrid, garis teknik putih, callout bernomor, potongan A-A, kotak catatan mono.
// Contoh: kenapa termos bisa menjaga minuman tetap panas (tampak depan + atas, tampak urai, potongan aliran panas).
import { h, kanvas, kata, masuk, gambar } from "../lib/core.js";
import { pasangDefs, defs, butir, vinyet } from "../lib/tekstur.js";

export const info = {
  nama: "Cetak Biru",
  palet: { biru1: "#1A4C77", biru2: "#0F304E", garis: "#E6F1FF", grid: "#9FC7FF", cyan: "#7FE0FF", kuning: "#FFE07A", merah: "#FF6B6B" },
  font: ["JetBrains Mono 600 (label kapital 20px)", "Inter 600 (catatan 40px)"],
};
const P = info.palet;
const L = `stroke="${P.garis}" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"`;

export function setup(ctx) {
  pasangDefs(ctx);
  defs(ctx, `<pattern id="grid-besar" width="200" height="200" patternUnits="userSpaceOnUse"><path d="M200 0H0V200" fill="none" stroke="${P.grid}" stroke-opacity=".28" stroke-width="1.5"/></pattern>
  <pattern id="arsir-biru" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V14" stroke="${P.grid}" stroke-width="2" stroke-opacity=".55"/></pattern>
  <filter id="garis-nyala" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="lipatan"><feTurbulence type="fractalNoise" baseFrequency="0.003 0.002" numOctaves="2" seed="3"/><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .1 -.02"/></filter>`);
  const B = ctx.lapis("kertas", 0, `background:radial-gradient(ellipse at 50% 40%,${P.biru1},${P.biru2})`);
  kanvas(B).innerHTML = `<rect width="1080" height="1920" fill="url(#grid-biru)"/><rect width="1080" height="1920" fill="url(#grid-besar)"/><rect width="1080" height="1920" filter="url(#lipatan)"/><path d="M0 960H1080M540 0V1920" stroke="#000" stroke-opacity=".12" stroke-width="3"/>`;
  ctx.catatan = ctx.lapis("catatan", 50);
  vinyet(ctx, { kuat: 0.4, warna: "5,20,40" });
  butir(ctx, { opacity: 0.08, blend: "screen" });
}
// Kotak catatan atas: header mono "CATATAN 0n — LABEL" + kalimat.
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:250px;left:70px;right:70px;border:2px solid ${P.garis};padding:18px 24px;background:rgba(15,48,78,.55)` }, ctx.catatan);
  h("div", { style: `font:600 24px 'JetBrains Mono';color:${P.grid};letter-spacing:.08em;margin-bottom:10px`, text: `CATATAN ${String(a.i + 1).padStart(2, "0")} — ${(a.label || "").toUpperCase()}` }, b);
  const k = h("div", { style: `font:600 48px/1.2 Inter;color:${P.garis}` }, b);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(k, a, ctx.tl, { mode: "muncul", sorot: a.merah ? P.merah : P.cyan });
}
export function transisi(ctx, prev, a) {
  ctx.tl.fromTo(a.g, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, immediateRender: false }, a.t0);
}

// ---------- primitif ----------
export function callout(n, x, y, x2, y2, teks) {
  return `<g class="co"><path class="gr" d="M${x} ${y} L${x2} ${y2}" stroke="${P.garis}" stroke-width="2"/><circle cx="${x2}" cy="${y2}" r="30" fill="${P.biru2}" stroke="${P.garis}" stroke-width="3"/><text x="${x2}" y="${y2 + 11}" font-family="JetBrains Mono" font-size="32" text-anchor="middle" fill="${P.garis}">${n}</text><text x="${x2 + (x2 > x ? 30 : -30)}" y="${y2 + 8}" font-family="JetBrains Mono" font-weight="600" font-size="34" fill="${P.garis}" text-anchor="${x2 > x ? "start" : "end"}">${teks}</text></g>`;
}
export function dimensi(x1, y1, x2, y2, label) {
  const v = x1 === x2;
  return `<g class="dim"><path class="gr" d="M${x1} ${y1} L${x2} ${y2}" stroke="${P.grid}" stroke-width="2"/><path d="M${x1 - (v ? 12 : 0)} ${y1 - (v ? 0 : 12)} l${v ? 24 : 0} ${v ? 0 : 24} M${x2 - (v ? 12 : 0)} ${y2 - (v ? 0 : 12)} l${v ? 24 : 0} ${v ? 0 : 24}" stroke="${P.grid}" stroke-width="2"/><text x="${(x1 + x2) / 2 + (v ? 18 : 0)}" y="${(y1 + y2) / 2 - (v ? 0 : 12)}" font-family="JetBrains Mono" font-size="18" fill="${P.grid}" text-anchor="${v ? "start" : "middle"}">${label}</text></g>`;
}
export function judulTampak(x, y, a, b) {
  return `<text x="${x}" y="${y}" font-family="JetBrains Mono" font-weight="600" font-size="44" text-anchor="middle" fill="${P.garis}" letter-spacing="5">${a}</text><text x="${x}" y="${y + 40}" font-family="JetBrains Mono" font-size="26" text-anchor="middle" fill="${P.grid}">${b}</text>`;
}
const teksKecil = (x, y, t, warna = P.grid, anchor = "middle", uk = 22) => `<text x="${x}" y="${y}" font-family="JetBrains Mono" font-weight="600" font-size="${uk}" fill="${warna}" text-anchor="${anchor}">${t}</text>`;
// Termos detail: tutup-cangkir bergerigi (.tutup), bahu, badan bersabuk + pegangan, alas; sumbu titik-strip.
const tutup = `<g class="tutup"><path class="gr" d="M-95 -235 L-100 -330 Q-100 -345 -85 -345 H85 Q100 -345 100 -330 L95 -235 Z" ${L}/>${[-322, -306, -290].map((y) => `<path class="gr" d="M-96 ${y} H96" stroke="${P.grid}" stroke-width="2" opacity=".8"/>`).join("")}</g>`;
const wadah = `<g class="bd"><path class="gr" d="M-100 -235 H100 L130 -195 V-170 H-130 V-195 Z" ${L}/><rect class="gr" x="-130" y="-170" width="260" height="420" rx="30" ${L}/><path class="gr" d="M-130 -110 H130 M-130 190 H130" stroke="${P.grid}" stroke-width="2.5"/><path class="gr" d="M-112 -96 V176" stroke="${P.grid}" stroke-width="2" opacity=".6"/><path class="gr" d="M130 -100 h36 q22 0 22 22 v150 q0 22 -22 22 h-36" ${L}/><path class="gr" d="M-50 20 q12 -16 25 0 t25 0 t25 0 t25 0" stroke="${P.cyan}" stroke-width="3" fill="none"/><rect class="gr" x="-136" y="250" width="272" height="40" rx="12" ${L}/></g>`;
const termos = tutup + wadah;
const sumbat = `<g class="sb"><rect class="gr" x="-48" y="-300" width="96" height="70" rx="12" ${L}/><path class="gr" d="M-40 -280 H40 M-40 -262 H40 M-40 -244 H40" stroke="${P.grid}" stroke-width="2"/></g>`;
const tabung = `<g class="tb"><path class="gr" d="M-55 -250 V-215 Q-105 -200 -105 -150 V200 Q-105 235 -70 235 H70 Q105 235 105 200 V-150 Q105 -200 55 -215 V-250" ${L}/><path class="gr" d="M-40 -250 V-205 Q-88 -190 -88 -145 V190 Q-88 218 -60 218 H60 Q88 218 88 190 V-145 Q88 -190 40 -205 V-250" stroke="${P.cyan}" stroke-width="3.5" fill="none"/><circle class="gr" cx="0" cy="226" r="7" ${L} stroke-width="3"/></g>`;
const sumbu = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${P.cyan}" stroke-width="2" stroke-dasharray="22 8 4 8" opacity=".7"/>`;
const silang = (x, y, c = P.merah) => `<g class="x"><path d="M${x - 16} ${y - 16} L${x + 16} ${y + 16} M${x + 16} ${y - 16} L${x - 16} ${y + 16}" stroke="${c}" stroke-width="7" stroke-linecap="round"/></g>`;
const panah = (d, c = P.merah) => `<path class="pn" d="${d}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

export const adegan = {
  tampak(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g filter="url(#garis-nyala)"><g transform="translate(540 1130) scale(1.6)">${termos}${dimensi(-180, -345, -180, 290, "32")}${dimensi(-136, 330, 136, 330, "9")}</g>${judulTampak(540, 1700, "TAMPAK DEPAN", "SKALA 1:2")}
      <g transform="translate(900 620)"><circle class="gr" r="74" ${L}/><circle class="gr" r="60" stroke="${P.grid}" stroke-width="2" fill="none"/><circle class="gr" r="46" stroke="${P.cyan}" stroke-width="3" fill="none"/><circle class="gr" r="22" ${L} stroke-width="3"/>${dimensi(-74, 100, 74, 100, "9")}</g>${teksKecil(900, 765, "TAMPAK ATAS", P.grid, "middle", 26)}</g><path d="M540 520 V1680" stroke="${P.cyan}" stroke-width="2" stroke-dasharray="18 8 4 8" opacity=".6"/>`;
    gambar(ctx.tl, s.querySelectorAll(".gr"), a.t0 + 0.2, 0.5);
    s.querySelectorAll(".dim").forEach((d, i) => masuk(ctx.tl, d, a.t0 + 1.1 + i * 0.2, "pudar"));
  },
  urai(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g filter="url(#garis-nyala)"><g transform="translate(520 1180)">${sumbu(150, -560, 150, 320)}${sumbu(-200, -560, -200, 320)}
      <g transform="translate(150 0)"><g transform="translate(0 -150)">${tutup}</g>${wadah}</g>
      <g transform="translate(-200 0)">${tabung}<g transform="translate(0 -130)">${sumbat}</g></g>
      ${callout(1, 250, -430, 340, -540, "TUTUP")}${callout(2, -248, -400, -330, -520, "SUMBAT")}${callout(3, -200, 235, -140, 370, "TABUNG KACA")}${callout(4, 288, 110, 370, 250, "WADAH")}</g></g>${judulTampak(540, 1700, "TAMPAK URAI", "SKALA 1:2 · BAGIAN DIURAI")}`;
    const tl = ctx.tl;
    gambar(tl, s.querySelectorAll(".bd .gr, .tutup .gr, .tb .gr, .sb .gr"), a.t0, 0.3);
    tl.fromTo(s.querySelector(".tutup"), { y: 150 }, { y: 0, duration: 0.6, ease: "power3.out", immediateRender: false }, a.t0 + 0.4);
    tl.fromTo(s.querySelector(".tb"), { x: 350, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: "power3.out", immediateRender: false }, a.t0 + 0.5);
    tl.fromTo(s.querySelector(".sb"), { y: 130, x: 350, opacity: 0 }, { y: 0, x: 0, opacity: 1, duration: 0.7, ease: "power3.out", immediateRender: false }, a.t0 + 0.7);
    s.querySelectorAll(".co").forEach((c, i) => masuk(tl, c, a.t0 + 1.2 + i * 0.16, "pudar", { dur: 0.25 }));
  },
  // Potongan A-A: dinding luar berarsir, ruang hampa, kaca ganda berlapis perak, kopi panas; tiga jalan panas dihadang.
  potongan(ctx, a, g) {
    const s = kanvas(g);
    const ombak = "M-180 -120 q22 -14 45 0 t45 0 t45 0 t45 0 t45 0 t45 0 t45 0 t45 0";
    s.innerHTML = `<g filter="url(#garis-nyala)"><g transform="translate(540 1120) scale(1.45)">
      <path class="gr" d="M-262 -250 V300 H262 V-250 M-238 -250 V276 H238 V-250" ${L}/><path d="M-262 -250 V300 H262 V-250 H238 V276 H-238 V-250Z" fill="url(#arsir-biru)"/>
      <path class="gr" d="M-205 -250 V250 H205 V-250" ${L}/><path class="gr" d="M-190 -250 V235 H190 V-250" stroke="${P.cyan}" stroke-width="4" fill="none"/>
      <path d="M-188 -120 V233 H188 V-120 Z" fill="#FF9A5A" fill-opacity=".18"/><path class="gr" d="${ombak}" stroke="#FFB07A" stroke-width="3" fill="none"/>
      <rect class="gr" x="-205" y="-300" width="410" height="90" rx="14" stroke="${P.kuning}" stroke-width="4.5" fill="${P.biru2}" fill-opacity=".7"/>${teksKecil(0, -246, "SUMBAT", P.kuning)}
      ${teksKecil(-222, 40, "HAMPA", P.grid, "middle", 22).replace("<text", `<text transform="rotate(-90 -222 40)"`)}${teksKecil(222, 40, "HAMPA", P.grid, "middle", 22).replace("<text", `<text transform="rotate(90 222 40)"`)}
      ${teksKecil(0, 150, "KOPI 90°C", "#FFB07A", "middle", 28)}
      ${panah("M-60 60 q-12 -14 -24 0 t-24 0 t-24 0 t-24 0 t-24 0 t-20 0")}${silang(-222, 60)}${teksKecil(-100, 20, "HANTARAN", P.merah)}
      ${panah("M40 120 L186 30 L60 -50 M60 -50 l26 2 M60 -50 l12 22")}${teksKecil(130, -70, "PANTULAN", P.kuning)}
      ${panah("M0 -60 q-14 -20 0 -40 t0 -40 t0 -30")}${silang(0, -196)}${teksKecil(22, -150, "UAP", P.merah, "start")}</g></g>${judulTampak(540, 1700, "POTONGAN A-A", "SKALA 1:1 · DIBELAH TENGAH")}`;
    const tl = ctx.tl, T = a.t0;
    gambar(tl, s.querySelectorAll(".gr"), T + 0.05, 0.25);
    const pn = s.querySelectorAll(".pn"), xs = s.querySelectorAll(".x");
    pn.forEach((p, i) => gambar(tl, p, T + 1.0 + i * 0.5, 0.45));
    xs.forEach((x, i) => masuk(tl, x, T + 1.45 + i * 1.0, "cap"));
    const ok = h("div", { style: `position:absolute;left:0;right:0;top:1588px;text-align:center;font:600 40px 'JetBrains Mono';color:${P.kuning}`, text: "✓ PANAS TERKURUNG" }, g);
    masuk(tl, ok, T + 2.5, "pop");
  },
  cta(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g filter="url(#garis-nyala)"><g transform="translate(540 1230) rotate(-6) scale(1.3)">${termos}${[-40, 0, 40].map((x, i) => `<path class="uap" d="M${x} -250 q-26 -34 0 -68 t0 -68 t0 -60" stroke="${P.cyan}" stroke-width="4" fill="none" stroke-linecap="round" opacity="${0.9 - i * 0.15}"/>`).join("")}</g></g><text class="klik" x="540" y="1780" font-family="Bangers" font-size="130" text-anchor="middle" fill="${P.kuning}">MASIH PANAS!</text>`;
    gambar(ctx.tl, s.querySelectorAll(".gr"), a.t0, 0.25);
    ctx.tl.fromTo(s.querySelector(".tutup"), { x: 0, y: 0, rotation: 0 }, { x: 200, y: -150, rotation: 24, svgOrigin: "0 -290", duration: 0.4, ease: "back.out(2.5)", immediateRender: false }, a.t0 + 0.7);
    gambar(ctx.tl, s.querySelectorAll(".uap"), a.t0 + 0.95, 0.6);
    masuk(ctx.tl, s.querySelector(".klik"), a.t0 + 1.1, "cap");
  },
};
adegan.default = adegan.tampak;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "tampak", label: "Pertanyaan", teks: "Kopi pagi, dibuka sore: *kok masih panas?*", dur: 3.2 },
    { pakai: "urai", label: "Tampak urai", teks: "Isinya: *tabung kaca dua lapis* di dalam wadah.", dur: 3.6 },
    { pakai: "potongan", label: "Potongan A-A", teks: "Di antaranya *ruang hampa*. Panas *tak punya jalan* keluar.", merah: true, dur: 4.0 },
    { pakai: "cta", label: "Hasilnya", teks: "Mau bikin video *kayak gini?* Komen MAU.", dur: 2.8 },
  ],
};
