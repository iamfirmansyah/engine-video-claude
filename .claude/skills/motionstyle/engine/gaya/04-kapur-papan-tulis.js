// 04 · Kapur Papan Tulis — papan hitam-hijau berbingkai kayu dengan bekas hapusan, gambar kapur BESAR berarsir warna,
// tangan semi-3D memegang kapur yang selalu sedang menggambar, judul tulisan tangan kapur terang, penghapus sebagai transisi.
import { h, kanvas, kata, masuk, rng } from "../lib/core.js";
import { pasangDefs, defs, butir, vinyet } from "../lib/tekstur.js";
import { gambarDenganTangan } from "../lib/gambar.js";

export const info = {
  nama: "Kapur Papan Tulis",
  palet: { papan: "#26332D", papanGelap: "#1B2521", kayu: "#6B4A2B", kapur: "#F1EEE2", kuning: "#F4D35E", biru: "#8EC9F0", pink: "#F29BA8", hijau: "#A8E6A1", jingga: "#F2A65A", kulit: "#E9B98F", lengan: "#2C3E66" },
  font: ["Gochi Hand (judul 88px)", "Patrick Hand (label 46px)"],
  catatan: "Adegan digambar di koordinat layar (papan(g, isi) tanpa skala). Path .gr digambar tangan; .isi (arsiran) memudar masuk setelahnya.",
};
const P = info.palet;

export function setup(ctx) {
  pasangDefs(ctx);
  defs(ctx, `<filter id="hapusan"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.02" numOctaves="3" seed="21"/><feColorMatrix type="matrix" values="0 0 0 0 .9  0 0 0 0 .95  0 0 0 0 .9  0 0 0 .22 -.03"/></filter>
  <filter id="kapur-teks" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="8" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.5" result="l"/><feComposite in="SourceGraphic" in2="l" operator="in"/></filter>
  <radialGradient id="kp-kulit" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#FFE3C8"/><stop offset=".55" stop-color="#EDBB90"/><stop offset="1" stop-color="#C98A5E"/></radialGradient>
  <linearGradient id="kp-lengan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E558A"/><stop offset=".5" stop-color="${P.lengan}"/><stop offset="1" stop-color="#1C2846"/></linearGradient>`);
  const pola = (id, w) => `<pattern id="${id}" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 6 H40 M0 18 H40 M0 30 H40" stroke="${w}" stroke-width="5" stroke-opacity=".6" stroke-dasharray="26 6"/></pattern>`;
  defs(ctx, pola("ks-putih", P.kapur) + pola("ks-kuning", P.kuning) + pola("ks-biru", P.biru) + pola("ks-pink", P.pink) + pola("ks-jingga", P.jingga) + pola("ks-hijau", P.hijau));
  const L = ctx.lapis("papan", 0, `background:radial-gradient(ellipse at 50% 42%,#2E3E36 0%,${P.papan} 55%,${P.papanGelap} 100%)`);
  const s = kanvas(L), r = rng(12);
  let lap = ""; for (let i = 0; i < 7; i++) lap += `<path d="M${r() * 900} ${200 + r() * 1500} q${120 + r() * 200} ${-40 + r() * 80} ${300 + r() * 300} 0" stroke="#fff" stroke-opacity=".035" stroke-width="${60 + r() * 60}" fill="none" stroke-linecap="round"/>`;
  s.innerHTML = `<rect width="1080" height="1920" filter="url(#hapusan)"/>${lap}`;
  const B = ctx.lapis("bingkai", 70, "pointer-events:none");
  kanvas(B).innerHTML = `<rect x="0" y="0" width="1080" height="1920" fill="none" stroke="${P.kayu}" stroke-width="40"/><rect x="20" y="20" width="1040" height="1880" fill="none" stroke="#3E2A16" stroke-width="5"/><rect x="0" y="1810" width="1080" height="110" fill="#5A3C21"/><rect x="0" y="1810" width="1080" height="12" fill="#7A5634"/>${[["#F1EEE2", 180], [P.kuning, 270], [P.biru, 350], [P.pink, 430]].map(([c, x]) => `<rect x="${x}" y="1832" width="64" height="18" rx="7" fill="${c}"/>`).join("")}<g transform="translate(820 1822)"><rect width="170" height="34" rx="6" fill="#8A5A35"/><rect y="24" width="170" height="16" rx="4" fill="#D8D2C4"/></g>`;
  ctx.judul = ctx.lapis("judul", 50, "filter:url(#kapur-teks)");
  vinyet(ctx, { kuat: 0.45 });
  butir(ctx, { opacity: 0.08, blend: "screen" });
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:${a.teksY || 230}px;left:80px;right:80px;text-align:center;font:400 ${a.ukuran || 88}px/1.1 'Gochi Hand';color:${P.kapur};text-shadow:0 0 1px ${P.kapur},0 0 2px rgba(241,238,226,.6)` }, ctx.judul);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "muncul", sorot: a.sorot || P.kuning });
}
// Transisi: penghapus menyapu cepat, meninggalkan bekas usapan.
export function transisi(ctx, prev, a) {
  const L = ctx.lapis("hapus a" + a.i, 65, "pointer-events:none");
  L.innerHTML = `<div class="sapu" style="position:absolute;left:0;top:560px;height:260px;width:1080px;background:linear-gradient(90deg,rgba(241,238,226,.0),rgba(241,238,226,.09));transform-origin:0 50%"></div><div class="ph" style="position:absolute;left:-380px;top:620px;width:340px;height:130px;border-radius:16px;background:linear-gradient(180deg,#9A6A3F 0 58%,#E2DCCD 58% 100%);box-shadow:0 14px 24px rgba(0,0,0,.45)"></div>`;
  const tl = ctx.tl;
  tl.set(L, { opacity: 0 }, 0);
  tl.set(L, { opacity: 1 }, a.t0 - 0.3);
  tl.fromTo(L.querySelector(".ph"), { x: 0, y: 0, rotation: -6 }, { x: 1520, y: 120, rotation: 4, duration: 0.42, ease: "power2.inOut", immediateRender: false }, a.t0 - 0.3);
  tl.fromTo(L.querySelector(".sapu"), { scaleX: 0 }, { scaleX: 1, duration: 0.42, ease: "power2.inOut", immediateRender: false }, a.t0 - 0.3);
  tl.to(L, { opacity: 0, duration: 0.3 }, a.t0 + 0.12);
}

// Tangan semi-3D memegang kapur; ujung kapur di (0,0), lengan ke kanan bawah.
export function tanganKapur(warna = P.kapur) {
  return `<g transform="rotate(54) scale(1.3)"><ellipse cx="330" cy="70" rx="300" ry="90" fill="#000" opacity=".2"/>
  <path d="M250 -70 L900 -110 L900 150 L250 110 Q216 20 250 -70Z" fill="url(#kp-lengan)"/><path d="M262 -66 Q232 20 262 106" stroke="#5A71A6" stroke-width="10" fill="none" opacity=".7"/>
  <path d="M190 -48 Q250 -60 266 -10 Q276 60 220 82 Q186 92 170 60Z" fill="url(#kp-kulit)"/>
  <rect x="0" y="-12" width="120" height="24" rx="10" fill="${warna}"/><rect x="0" y="-12" width="120" height="8" rx="4" fill="#fff" opacity=".5"/><path d="M0 -12 L0 12" stroke="#bbb" stroke-width="3"/>
  <path d="M120 -40 C150 -90 240 -92 262 -30 C280 20 262 70 214 84 C170 96 128 70 116 30 C110 6 112 -20 120 -40Z" fill="url(#kp-kulit)"/>
  <path d="M138 -44 c10 -18 34 -20 44 -4 M168 -58 c12 -14 34 -12 40 4 M204 -62 c12 -10 30 -6 34 10" stroke="#C98A5E" stroke-width="5" fill="none" opacity=".6"/>
  <path d="M150 -24 C120 -32 90 -28 66 -20 C50 -16 48 0 64 4 C94 8 122 4 152 2Z" fill="url(#kp-kulit)"/><path d="M146 30 C118 40 92 36 74 22 C62 14 70 2 84 6 C106 14 126 14 150 8Z" fill="url(#kp-kulit)"/>
  <ellipse cx="200" cy="-40" rx="34" ry="16" fill="#fff" opacity=".25"/></g>`;
}
// Panggung adegan (koordinat layar). Path .gr digambar tangan berurutan, .isi (arsiran) memudar masuk sesudahnya.
export function papan(g, isi) {
  const sv = kanvas(g);
  sv.innerHTML = `<g class="isi-papan" filter="url(#kapur)">${isi}</g><g class="tg">${tanganKapur()}</g>`;
  return { sv, isi: sv.querySelector(".isi-papan"), tg: sv.querySelector(".tg") };
}
function gambarSemua(ctx, a, g, isi, { dur = 0.2, jeda = 0.02, mulai = 0.35 } = {}) {
  const { isi: el, tg } = papan(g, isi);
  const akhir = gambarDenganTangan(ctx.tl, el.querySelectorAll(".gr"), tg, a.t0 + mulai, { dur, jeda, keluar: false });
  el.querySelectorAll(".isi").forEach((e, i) => { ctx.tl.set(e, { opacity: 0 }, 0); ctx.tl.to(e, { opacity: 1, duration: 0.35 }, Math.min(akhir - 0.4 + i * 0.08, a.t1 - 0.4)); });
  ctx.tl.to(tg, { x: 1150, y: 1700, duration: 0.45, ease: "power2.in" }, Math.min(akhir + 0.1, a.t1 - 0.45));
  return el;
}
const gr = (d, w = P.kapur, t = 8, ext = "") => `<path class="gr" d="${d}" stroke="${w}" stroke-width="${t}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${ext}/>`;
const label = (x, y, t, c = P.kapur, uk = 58, rot = 0) => `<text x="${x}" y="${y}" font-family="Patrick Hand" font-size="${uk}" fill="${c}" transform="rotate(${rot} ${x} ${y})">${t}</text>`;
const matahari = (x, y, r = 70) => `<circle class="isi" cx="${x}" cy="${y}" r="${r}" fill="url(#ks-kuning)"/>${gr(`M${x - r} ${y} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`, P.kuning, 8)}${[...Array(9)].map((_, i) => { const t = (i / 9) * Math.PI * 2; return gr(`M${x + Math.cos(t) * (r + 18)} ${y + Math.sin(t) * (r + 18)} L${x + Math.cos(t) * (r + 50)} ${y + Math.sin(t) * (r + 50)}`, P.kuning, 7, 'data-dur="0.05"'); }).join("")}`;
const awan = (x, y, s = 1, isi = "ks-putih") => { const d = `M${x - 150 * s} ${y + 40 * s} C${x - 200 * s} ${y + 40 * s} ${x - 200 * s} ${y - 40 * s} ${x - 140 * s} ${y - 44 * s} C${x - 140 * s} ${y - 110 * s} ${x - 40 * s} ${y - 124 * s} ${x - 10 * s} ${y - 74 * s} C${x + 30 * s} ${y - 140 * s} ${x + 150 * s} ${y - 120 * s} ${x + 140 * s} ${y - 44 * s} C${x + 210 * s} ${y - 44 * s} ${x + 210 * s} ${y + 40 * s} ${x + 140 * s} ${y + 40 * s} Z`; return `<path class="isi" d="${d}" fill="url(#${isi})"/>${gr(d)}`; };
const ombak = (y, x0 = 80, x1 = 1000, w = P.biru, t = 9) => { let d = `M${x0} ${y}`; for (let x = x0; x < x1; x += 120) d += ` q30 -36 60 0 t60 0`; return gr(d, w, t); };
const orang = (x, y, s = 1, ekst = "") => gr(`M${x} ${y - 160 * s} V${y - 70 * s} M${x} ${y - 70 * s} L${x - 30 * s} ${y} M${x} ${y - 70 * s} L${x + 30 * s} ${y} M${x} ${y - 140 * s} L${x - 46 * s} ${y - 96 * s} M${x} ${y - 140 * s} L${x + 50 * s} ${y - 170 * s}`, P.kapur, 7) + gr(`M${x - 36 * s} ${y - 200 * s} a${36 * s} ${36 * s} 0 1 0 ${72 * s} 0 a${36 * s} ${36 * s} 0 1 0 ${-72 * s} 0`, P.kapur, 7) + ekst;

export const adegan = {
  judul(ctx, a, g) {
    let garam = ""; for (let i = 0; i < 10; i++) garam += gr(`M${520 + (i % 5) * 12} ${1010 + Math.floor(i / 5) * 40 + i * 14} l2 2`, P.kapur, 9, 'data-dur="0.03"');
    gambarSemua(ctx, a, g, `${matahari(830, 640)}${awan(290, 660, 1.1)}
      <path class="isi" d="M80 1300 q30 -36 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 V1560 H80Z" fill="url(#ks-biru)"/>${ombak(1300)}${ombak(1380, 120, 960, P.biru, 7)}
      <path class="isi" d="M470 760 h140 l20 200 h-180z" fill="url(#ks-putih)"/>${gr("M470 760 h140 l20 200 h-180 z")}${gr("M460 700 q80 -50 160 0 v60 h-160z", P.kuning)}${gr("M500 718 h2 M540 712 h2 M580 718 h2", P.kapur, 10)}${label(478, 880, "GARAM", P.kapur, 40)}${garam}
      ${orang(250, 1730, 1.15, gr("M300 1490 q20 -10 30 6", P.pink, 7))}${label(330, 1500, "asin!", P.pink, 54, -8)}${gr("M720 1600 q40 -60 0 -100 q-30 -20 -40 10 M700 1650 v4", P.kuning, 9)}`, { dur: 0.13 });
  },
  hujan(ctx, a, g) {
    const r = rng(4);
    let tetes = ""; for (let i = 0; i < 12; i++) tetes += gr(`M${260 + r() * 520} ${760 + r() * 120} l-16 46`, P.biru, 7, 'data-dur="0.04"');
    let butir = ""; for (let i = 0; i < 12; i++) butir += `<circle class="isi" cx="${560 + i * 30 + r() * 10}" cy="${1420 + Math.sin(i) * 30 + i * 18}" r="7" fill="${P.kapur}"/>`;
    gambarSemua(ctx, a, g, `${awan(540, 620, 2.0)}${tetes}
      <path class="isi" d="M100 1500 L340 980 L520 1260 L700 1040 L980 1500Z" fill="url(#ks-pink)"/>${gr("M100 1500 L340 980 L520 1260 L700 1040 L980 1500", P.kapur, 9)}${gr("M340 980 l-30 120 l40 80 M700 1040 l20 110 l-40 70 M250 1300 l40 30 M760 1300 l-50 40", P.kapur, 5)}
      ${gr("M520 1260 C560 1360 520 1440 640 1520 S860 1620 980 1700", P.biru, 12)}${butir}
      ${label(130, 940, "batuan bergaram", P.jingga, 50, -4)}${gr("M260 960 q40 40 70 50", P.jingga, 6)}${label(700, 1500, "terbawa sungai", P.biru, 48, 6)}`, { dur: 0.2 });
  },
  laut(ctx, a, g) {
    const r = rng(9);
    let kristal = ""; for (let i = 0; i < 8; i++) { const x = 180 + i * 95 + r() * 20, y = 1620 + r() * 60; kristal += `<path class="isi" d="M${x} ${y - 22} l20 22 l-20 22 l-20 -22z" fill="url(#ks-putih)"/>` + gr(`M${x} ${y - 22} l20 22 l-20 22 l-20 -22z`, P.kapur, 6, 'data-dur="0.06"'); }
    gambarSemua(ctx, a, g, `${matahari(540, 600, 80)}
      ${[300, 540, 780].map((x) => gr(`M${x} 1140 q-30 -60 0 -120 q30 -60 0 -120 M${x - 22} 924 L${x} 890 L${x + 22} 924`, P.kuning, 7)).join("")}${label(620, 1020, "air menguap", P.kuning, 50, -6)}
      <path class="isi" d="M80 1200 q30 -36 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 V1520 H80Z" fill="url(#ks-biru)"/>${ombak(1200)}${ombak(1290, 120, 960, P.biru, 7)}
      ${kristal}${label(250, 1780, "garamnya tertinggal", P.kapur, 54)}${gr("M560 1730 q30 -40 10 -70", P.kapur, 6)}`, { dur: 0.16 });
  },
  cta(ctx, a, g) {
    const t = h("div", { style: `position:absolute;top:660px;left:80px;right:80px;text-align:center;font:400 92px/1.12 'Gochi Hand';color:${P.kapur};filter:url(#kapur-teks)`, html: `Mau bikin video<br>kayak gini?<div style="margin-top:40px;font-size:80px">Komen <span style="color:${P.kuning}">MAU</span></div><div style="font:400 54px 'Patrick Hand';color:${P.biru}">link-nya aku kirim</div>` }, g);
    masuk(ctx.tl, t, a.t0 + 0.1, "pudar", { dur: 0.5 });
    gambarSemua(ctx, a, g, `${gr("M590 920 C680 880 780 900 778 946 C776 996 640 1006 580 984 C530 964 540 924 620 910", P.kuning, 8)}${gr("M220 1320 q60 60 140 40 M330 1340 l30 22 l-36 10", P.pink, 7)}${gr("M820 560 l12 30 l32 2 l-26 20 l10 30 l-28 -18 l-28 18 l10 -30 l-26 -20 l32 -2z", P.kuning, 6)}`, { dur: 0.3, mulai: 0.7 });
  },
};
adegan.default = adegan.judul;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "judul", teks: "Kenapa laut *ASIN?*", ukuran: 120, dur: 3.0 },
    { pakai: "hujan", teks: "Hujan melarutkan *garam* dari batu", dur: 3.4 },
    { pakai: "laut", teks: "lalu sungai membawanya ke *laut*.", sorot: P.biru, dur: 3.4 },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.6 },
  ],
};
