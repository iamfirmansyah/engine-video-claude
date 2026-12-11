// 22 · Cukil Kayu — cetakan linocut 3 warna (biru tinta, merah, hitam) di kertas krem, garis cukilan,
// sinar radial, margin krem bertanda tangan pensil, kotak judul slab hitam/merah. Gerak bertahap on twos.
import { h, kanvas, kata, masuk, rng } from "../lib/core.js";
// garis cukilan: putus-putus acak deterministik (pisau cukil tak pernah rata)
function putus(r) { return [...Array(6)].map(() => Math.round(20 + r() * 90) + " " + Math.round(4 + r() * 14)).join(" "); }
import { pasangDefs, defs, butir, kertas } from "../lib/tekstur.js";

export const info = {
  nama: "Cukil Kayu",
  palet: { krem: "#ECE5CD", biru: "#343D62", hitam: "#1A1A1A", merah: "#A7403A", garis: "#F1EBD4" },
  font: ["Alfa Slab One (kotak judul 54px)", "Caveat (tanda tangan)"],
};
const P = info.palet;
const ST = (d) => `steps(${Math.max(2, Math.round(d * 8))})`;

export function setup(ctx) {
  pasangDefs(ctx);
  defs(ctx, `<pattern id="ombak-cukil" width="60" height="26" patternUnits="userSpaceOnUse"><path d="M0 13 Q15 2 30 13 T60 13" stroke="${P.garis}" stroke-width="3.2" fill="none"/></pattern>
  <pattern id="garis-langit" width="1080" height="16" patternUnits="userSpaceOnUse"><path d="M0 8 H1080" stroke="${P.garis}" stroke-width="2" stroke-dasharray="40 14 90 20"/></pattern>`);
  kertas(ctx, { warna: P.krem, serat: 0.2, tepi: 0.25 });
  const M = ctx.lapis("margin", 45, "pointer-events:none");
  kanvas(M).innerHTML = `<text x="80" y="1850" font-family="Caveat" font-size="34" fill="#6b6455">1/12</text><text x="540" y="1850" font-family="Caveat" font-size="34" fill="#6b6455" text-anchor="middle">"${ctx.N.judulKarya || "Pagi"}"</text><text x="1000" y="1850" font-family="Caveat" font-size="34" fill="#6b6455" text-anchor="end">${ctx.N.merek || "MotionStyle"}</text>`;
  ctx.teksL = ctx.lapis("teks", 50);
  butir(ctx, { opacity: 0.14 });
}
export function teks(ctx, a) {
  const merah = a.kotak === "merah";
  const b = h("div", { style: `position:absolute;top:150px;left:${a.kiri ?? 90}px;max-width:880px;background:${merah ? P.merah : P.hitam};color:${P.krem};padding:14px 26px;font:400 54px/1.15 'Alfa Slab One';filter:url(#cukil)` }, ctx.teksL);
  ctx.tl.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "steps(2)", immediateRender: false }, a.t0);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "muncul" });
}

// ---------- primitif ----------
// Cetakan: area x60..1020, y110..1780, semua isi pakai filter cukil (tepi tak rata, tinta bolong).
export function cetak(g, isi) {
  const s = kanvas(g);
  s.innerHTML = `<svg x="60" y="110" width="960" height="1670" viewBox="0 0 960 1670" overflow="hidden"><g filter="url(#cukil)">${isi}</g></svg>`;
  return s;
}
export function laut(y = 1050) {
  const r = rng(Math.round(y));
  let g = `<rect y="${y}" width="960" height="${1670 - y}" fill="${P.biru}"/>`;
  for (let j = 0, yy = y + 10; yy < 1670; j++, yy += 14 + j * 0.8) {
    const amp = 6 + (j % 3) * 3, per = 70 + (j % 4) * 18, off = r() * per;
    let d = `M${-off} ${yy}`;
    for (let x = -off; x < 1000; x += per) d += ` q${per / 4} ${-amp} ${per / 2} 0 t${per / 2} 0`;
    g += `<path d="${d}" stroke="${P.krem}" stroke-width="${j % 3 === 0 ? 4.5 : 2.5}" fill="none" stroke-dasharray="${putus(r)}" opacity="${0.75 + r() * 0.25}"/>`;
  }
  return g;
}
// Langit cukil: lingkaran konsentris putus-putus mengelilingi bulan/matahari + bintang.
export function langit(warna = P.biru, cx = 700, cy = 300) {
  const r = rng(7);
  let g = `<rect width="960" height="1670" fill="${warna}"/>`;
  const garis = warna === P.biru ? P.krem : P.biru;
  for (let i = 0; i < 90; i++) g += `<circle cx="${cx}" cy="${cy}" r="${70 + i * 17}" fill="none" stroke="${garis}" stroke-width="${i % 3 ? 2.6 : 4}" stroke-dasharray="${putus(r)}" opacity="${warna === P.biru ? 0.85 : 0.55}"/>`;
  if (warna === P.biru) for (let i = 0; i < 14; i++) { const x = r() * 960, y = r() * 700, k = 4 + r() * 6; g += `<path d="M${x} ${y - k} L${x + k / 3} ${y} L${x} ${y + k} L${x - k / 3} ${y}Z M${x - k} ${y} L${x} ${y + k / 3} L${x + k} ${y} L${x} ${y - k / 3}Z" fill="${P.krem}"/>`; }
  return g;
}
export function matahari(cx, cy, r = 130) {
  let s = "";
  for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI; s += `<path d="M${cx + Math.cos(Math.PI + a) * (r + 30)} ${cy + Math.sin(Math.PI + a) * (r + 30)} L${cx + Math.cos(Math.PI + a) * (r + 260)} ${cy + Math.sin(Math.PI + a) * (r + 260)}" stroke="${P.merah}" stroke-width="${i % 2 ? 6 : 12}"/>`; }
  for (let i = 0; i < 7; i++) s += `<path d="M${cx - r} ${cy - r + 30 + i * 32} H${cx + r}" stroke="${P.krem}" stroke-width="5" opacity=".6"/>`;
  return `<g class="mth">${s}<circle cx="${cx}" cy="${cy}" r="${r}" fill="${P.merah}"/>${[...Array(5)].map((_, i) => `<path d="M${cx - r + 20} ${cy - 60 + i * 30} H${cx + r - 20}" stroke="${P.krem}" stroke-width="5"/>`).join("")}</g>`;
}
// Siluet cukil: tubuh hitam organik + torehan krem (garis cukilan) + kain merah. Kaki di (0,0), tinggi ±560.
const TR = `stroke="${P.krem}" fill="none" stroke-linecap="round"`;
const kepala = (x, y, ikat = P.merah) => `<g transform="translate(${x} ${y})"><path d="M-46 30 Q-50 90 0 104 Q50 90 46 30 Q50 -24 0 -30 Q-50 -24 -46 30Z" fill="${P.hitam}"/><path d="M-50 4 Q0 -22 50 4 L46 22 Q0 0 -46 22Z" fill="${ikat}"/><path d="M44 10 l40 -10 l-8 26z" fill="${ikat}"/><path d="M-22 40 q10 -8 20 0 M10 40 q10 -8 20 0 M-14 70 q14 10 28 0" ${TR} stroke-width="3.5"/></g>`;
// Penderes aren: pose "panjat" (memeluk batang, satu tangan ke atas) atau "pikul" (memikul pikulan).
export function penderes(pose = "panjat") {
  const badan = `<path d="M-60 0 Q-70 -120 -50 -230 L-10 -230 L-16 0Z M10 0 L20 -230 L60 -230 Q74 -120 64 0Z" fill="${P.hitam}"/><path d="M-50 -200 q-6 80 4 180 M44 -200 q8 80 0 180" ${TR} stroke-width="3"/>
  <path d="M-70 -250 L-60 -170 H70 L74 -250Z" fill="${P.merah}"/>${[...Array(5)].map((_, i) => `<path d="M${-56 + i * 28} -244 l4 70" stroke="${P.hitam}" stroke-width="3"/>`).join("")}
  <path d="M-80 -420 Q-90 -330 -70 -250 H74 Q90 -330 78 -420 Q0 -450 -80 -420Z" fill="${P.hitam}"/>${[...Array(6)].map((_, i) => `<path d="M${-60 + i * 22} -410 q${i % 2 ? 6 : -6} 70 0 140" ${TR} stroke-width="2.6" stroke-dasharray="16 6"/>`).join("")}`;
  const lengan = pose === "panjat"
    ? `<path d="M40 -410 Q90 -520 100 -640" stroke="${P.hitam}" stroke-width="42" stroke-linecap="round" fill="none"/><path d="M-30 -400 Q60 -380 100 -360" stroke="${P.hitam}" stroke-width="42" stroke-linecap="round" fill="none"/><path d="M60 -470 q20 -60 26 -120" ${TR} stroke-width="3"/>`
    : `<path d="M-40 -410 Q-80 -470 -40 -520" stroke="${P.hitam}" stroke-width="40" stroke-linecap="round" fill="none"/><path d="M40 -410 Q80 -470 40 -520" stroke="${P.hitam}" stroke-width="40" stroke-linecap="round" fill="none"/><path d="M-320 -520 H320" stroke="${P.hitam}" stroke-width="18" stroke-linecap="round"/>${[-1, 1].map((k) => `<path d="M${k * 290} -520 L${k * 250} -330 M${k * 290} -520 L${k * 330} -330" stroke="${P.hitam}" stroke-width="5"/><path d="M${k * 290 - 70} -330 H${k * 290 + 70} L${k * 290 + 54} -240 H${k * 290 - 54}Z" fill="${P.krem}" stroke="${P.hitam}" stroke-width="6"/>${[0, 1, 2].map((j) => `<circle cx="${k * 290 - 34 + j * 34}" cy="-350" r="26" fill="${P.merah}"/><path d="M${k * 290 - 50 + j * 34} -352 h32" stroke="${P.krem}" stroke-width="3"/>`).join("")}`).join("")}`;
  return `<g class="pd">${badan}${lengan}<path d="M-20 -440 h40 v-30 h-40z" fill="${P.hitam}"/>${kepala(0, -560)}</g>`;
}
// Nenek berkebaya hitam bertitik + jarik merah, mengaduk dengan sutil kayu panjang. Kaki di (0,0).
export function nenek() {
  return `<g class="nn"><path d="M-70 0 L-60 -300 H64 L76 0Z" fill="${P.merah}"/>${[...Array(5)].map((_, i) => `<path d="M${-56 + i * 28} -290 q10 140 0 280" stroke="${P.hitam}" stroke-width="4" fill="none" stroke-dasharray="18 10"/>`).join("")}
  <path d="M-76 -470 Q-84 -380 -64 -300 H66 Q84 -380 76 -470 Q0 -490 -76 -470Z" fill="${P.hitam}"/>${[...Array(24)].map((_, i) => `<circle cx="${-56 + (i % 6) * 22}" cy="${-450 + Math.floor(i / 6) * 34}" r="4" fill="${P.krem}"/>`).join("")}
  <g class="lg"><path d="M50 -440 Q150 -420 200 -330" stroke="${P.hitam}" stroke-width="38" stroke-linecap="round" fill="none"/><path d="M196 -330 L340 -60" stroke="${P.hitam}" stroke-width="16" stroke-linecap="round"/><path d="M330 -80 l26 40 l-30 10z" fill="${P.hitam}"/></g>
  <path d="M-50 -450 Q-90 -380 -40 -340" stroke="${P.hitam}" stroke-width="36" stroke-linecap="round" fill="none"/>
  <path d="M-46 -540 Q-52 -480 0 -474 Q52 -480 46 -540 Q50 -590 0 -596 Q-50 -590 -46 -540Z" fill="${P.hitam}"/><path d="M-40 -572 Q0 -620 40 -572 Q20 -600 0 -598 Q-20 -600 -40 -572Z" fill="${P.krem}" opacity=".85"/><circle cx="0" cy="-616" r="24" fill="${P.hitam}"/><path d="M-22 -546 q8 -6 16 0 M8 -546 q8 -6 16 0 M-14 -514 q14 10 28 0" ${TR} stroke-width="3.5"/></g>`;
}
// Pohon aren: batang tinggi berserabut ijuk, pelepah lebar, tandan dengan bumbung bambu. Pangkal di (0,0).
export function aren(tinggi = 1300) {
  let ijuk = "";
  for (let y = -60; y > -tinggi + 160; y -= 46) ijuk += `<path d="M-40 ${y} q40 -16 80 0" ${TR} stroke-width="3" stroke-dasharray="14 6"/><path d="M-46 ${y - 20} l-18 30 M46 ${y - 20} l18 30" stroke="${P.hitam}" stroke-width="5"/>`;
  const pel = [-170, -130, -95, -60, -25, 10].map((d) => { const t = (d * Math.PI) / 180; return `<path d="M0 ${-tinggi} Q${Math.cos(t) * 200} ${-tinggi - 120 + Math.sin(t) * 60} ${Math.cos(t) * 420} ${-tinggi + 60 + Math.sin(t) * 200}" stroke="${P.hitam}" stroke-width="30" fill="none" stroke-linecap="round"/>${[...Array(8)].map((_, i) => `<path d="M${Math.cos(t) * (80 + i * 40)} ${-tinggi - 60 + Math.sin(t) * (20 + i * 22) + i * 6} l${Math.cos(t + 0.8) * 60} ${50}" stroke="${P.hitam}" stroke-width="8" stroke-linecap="round"/>`).join("")}`; }).join("");
  return `<g class="ar"><path d="M-50 0 Q-60 ${-tinggi / 2} -40 ${-tinggi} H40 Q60 ${-tinggi / 2} 50 0Z" fill="${P.hitam}"/>${ijuk}${pel}<path d="M40 ${-tinggi + 120} Q120 ${-tinggi + 160} 140 ${-tinggi + 260}" stroke="${P.hitam}" stroke-width="16" fill="none"/><g transform="translate(140 ${-tinggi + 330})"><rect x="-26" y="-70" width="52" height="140" rx="10" fill="${P.merah}"/><path d="M-26 -30 H26 M-26 30 H26" stroke="${P.hitam}" stroke-width="5"/></g></g>`;
}
// Sigai: tangga bambu sebatang dengan tonjolan pijakan, bersandar di batang aren.
const sigai = (x, y0, y1) => `<path d="M${x} ${y0} L${x + 30} ${y1}" stroke="${P.hitam}" stroke-width="18"/>${[...Array(Math.floor((y0 - y1) / 90))].map((_, i) => `<path d="M${x + (i * 90 * 30) / (y0 - y1) - 26} ${y0 - i * 90} h52" stroke="${P.hitam}" stroke-width="10" stroke-linecap="round"/>`).join("")}`;
function gunung(y = 1000, warna = P.hitam) { return `<path d="M0 ${y} L180 ${y - 260} L300 ${y - 160} L470 ${y - 380} L640 ${y - 170} L780 ${y - 290} L960 ${y - 120} V${y + 40} H0Z" fill="${warna}"/>${[...Array(10)].map((_, i) => `<path d="M${430 + i * 8} ${y - 360 + i * 30} l${-30 - i * 6} ${40}" ${TR} stroke-width="3" opacity=".7"/>`).join("")}`; }
function tanah(y = 1300) { const r = rng(y); let g = `<rect y="${y}" width="960" height="${1670 - y}" fill="${P.hitam}"/>`; for (let yy = y + 20; yy < 1670; yy += 22) g += `<path d="M0 ${yy} Q240 ${yy - 8} 480 ${yy} T960 ${yy}" stroke="${P.krem}" stroke-width="2.5" fill="none" stroke-dasharray="${putus(r)}" opacity=".7"/>`; return g; }

export const adegan = {
  // Gelap sebelum subuh: bulan sabit, gunung, pohon aren tinggi, Kakek memanjat sigai (naik bertahap).
  subuh(ctx, a, g) {
    const s = cetak(g, `${langit()}<circle cx="260" cy="300" r="60" fill="${P.krem}"/><circle cx="284" cy="290" r="56" fill="${P.biru}"/>${gunung(1150)}${tanah(1300)}<g transform="translate(600 1420)">${aren(1020)}</g>${sigai(500, 1420, 500)}<g transform="translate(500 1080) scale(.85)"><g class="pd2">${penderes("panjat")}</g></g>`);
    ctx.tl.fromTo(s.querySelector(".pd2"), { y: 120 }, { y: -60, duration: a.dur, ease: ST(a.dur), immediateRender: false }, a.t0);
  },
  // Close-up: bumbung bambu di tandan, nira menetes (tetes jatuh bertahap), pelepah di belakang.
  nira(ctx, a, g) {
    const s = cetak(g, `${langit(P.krem, 480, 760)}<path d="M120 0 Q420 200 520 520" stroke="${P.hitam}" stroke-width="60" fill="none"/>${[...Array(9)].map((_, i) => `<path d="M${160 + i * 40} ${40 + i * 52} l${-120 + i * 6} 40" stroke="${P.hitam}" stroke-width="16" stroke-linecap="round"/>`).join("")}
      <path d="M520 520 Q540 600 520 660" stroke="${P.hitam}" stroke-width="40" fill="none"/><g transform="translate(500 1060)"><rect x="-120" y="-380" width="240" height="640" rx="30" fill="${P.merah}"/>${[...Array(10)].map((_, i) => `<path d="M-100 ${-340 + i * 60} q100 -14 200 0" ${TR} stroke-width="3" stroke-dasharray="24 8"/>`).join("")}<path d="M-120 -120 H120 M-120 120 H120" stroke="${P.hitam}" stroke-width="10"/><path d="M-130 -380 H130" stroke="${P.hitam}" stroke-width="18"/></g>
      ${[0, 1, 2].map((i) => `<path class="tts" d="M520 ${680} q-18 30 0 42 q18 -12 0 -42z" fill="${P.biru}"/>`).join("")}`);
    const tl = ctx.tl;
    // tiap tetes: muncul di ujung bumbung, jatuh bertahap (steps), lalu hilang; tiga tetes bergiliran
    s.querySelectorAll(".tts").forEach((t, i) => { t.style.opacity = 0; for (let k = a.t0 + 0.2 + i * 0.4; k < a.t1 - 0.5; k += 1.2) { tl.fromTo(t, { y: 0, opacity: 1 }, { y: 560, duration: 0.5, ease: "steps(5)", immediateRender: false }, k); tl.set(t, { opacity: 0 }, k + 0.5); } });
  },
  // Dapur: tungku tanah menyala, wajan besar mendidih, uap cukil, Nenek mengaduk (sutil bergerak on twos).
  masak(ctx, a, g) {
    const api = [...Array(7)].map((_, i) => `<path class="api" d="M${300 + i * 60} 1300 q-30 -80 10 -150 q20 60 40 20 q30 70 -10 130z" fill="${P.merah}"/>`).join("");
    const s = cetak(g, `<rect width="960" height="1670" fill="${P.biru}"/>${[...Array(40)].map((_, i) => `<path d="M0 ${40 + i * 40} H960" stroke="${P.krem}" stroke-width="2" stroke-dasharray="60 14 120 20" opacity=".35"/>`).join("")}${tanah(1420)}
      <path d="M220 1420 L260 1160 H700 L740 1420Z" fill="${P.hitam}"/>${[...Array(6)].map((_, i) => `<path d="M${250 + i * 80} 1170 l-10 240" ${TR} stroke-width="3" stroke-dasharray="20 8"/>`).join("")}<path d="M320 1420 Q480 1240 640 1420Z" fill="${P.krem}"/>${api}
      <path d="M150 1120 Q480 1260 810 1120 L790 1100 H170Z" fill="${P.hitam}"/><ellipse cx="480" cy="1105" rx="320" ry="40" fill="${P.merah}"/>${[...Array(9)].map((_, i) => `<circle class="gl" cx="${260 + i * 52}" cy="${1100 + (i % 2) * 10}" r="${8 + (i % 3) * 4}" fill="${P.krem}"/>`).join("")}
      ${[0, 1, 2, 3].map((i) => `<path d="M${330 + i * 100} 1040 q-30 -60 0 -120 q30 -60 0 -120" ${TR} stroke-width="6" stroke-dasharray="30 12"/>`).join("")}<g transform="translate(150 1420) scale(.95)">${nenek()}</g>`);
    const tl = ctx.tl;
    for (let t = a.t0, n = 0; t < a.t1; t += 0.25, n++) { tl.set(s.querySelectorAll(".api"), { scaleY: n % 2 ? 0.8 : 1.1, transformOrigin: "50% 100%" }, t); tl.set(s.querySelector(".lg"), { rotation: n % 2 ? -6 : 4, svgOrigin: "50 -440" }, t); }
  },
  // Pagi: matahari merah terbit di balik gunung, Kakek memikul gula aren ke pasar.
  pasar(ctx, a, g) {
    const s = cetak(g, `${langit(P.krem, 480, 900)}${matahari(480, 900, 130)}${gunung(1100)}${tanah(1250)}<path d="M380 1670 Q460 1450 480 1250 L520 1250 Q560 1450 700 1670Z" fill="${P.krem}"/><g transform="translate(480 1560) scale(.9)"><g class="pk">${penderes("pikul")}</g></g>`);
    const tl = ctx.tl;
    tl.fromTo(s.querySelector(".mth"), { y: 200 }, { y: 0, duration: a.dur, ease: ST(a.dur), immediateRender: false }, a.t0);
    for (let t = a.t0, n = 0; t < a.t1; t += 0.25, n++) tl.set(s.querySelector(".pk"), { y: n % 2 ? -14 : 0 }, t);
  },
  cta(ctx, a, g) {
    cetak(g, `${langit(P.krem)}${matahari(480, 1100, 150)}${gunung(1240)}${tanah(1300)}`);
    const k = h("div", { style: `position:absolute;top:560px;left:130px;right:130px;background:${P.hitam};color:${P.krem};padding:30px;text-align:center;font:400 56px/1.2 'Alfa Slab One';filter:url(#cukil)`, html: `Mau bikin video kayak gini?<div style="background:${P.merah};margin-top:16px;padding:8px;font-size:40px">Komen MAU</div>` }, g);
    ctx.tl.fromTo(k, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "steps(3)", immediateRender: false }, a.t0 + 0.2);
  },
};
adegan.default = adegan.subuh;

export const contoh = {
  merek: "MotionStyle",
  judulKarya: "Manis dari Lereng",
  adegan: [
    { pakai: "subuh", teks: "Sebelum subuh, Kakek memanjat aren.", dur: 3.2 },
    { pakai: "nira", teks: "Nira menetes, setetes demi setetes.", dur: 2.8 },
    { pakai: "masak", teks: "Nenek mengaduk sampai wangi karamel.", kotak: "merah", dur: 3.0 },
    { pakai: "pasar", teks: "Gula merah berangkat ke pasar pagi.", kotak: "merah", dur: 3.0 },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.4 },
  ],
};
