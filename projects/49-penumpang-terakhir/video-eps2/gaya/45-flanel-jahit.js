// 45 · Flanel (contoh: onde-onde) Jahit — semua benda dari kain flanel: tepi berbulu (filter flanel), jahitan putus-putus putih,
// taplak kotak-kotak hijau, label kain berjahit bernomor, makanan berwajah lucu, stop-motion 12 fps.
import { h, kanvas, kata, masuk, rng } from "../lib/core.js";
import { pasangDefs, defs, butir, vinyet } from "../lib/tekstur.js";

export const info = {
  nama: "Flanel Jahit",
  palet: { taplak: "#BFE0CC", taplak2: "#E9F3EC", krem: "#F1E6CC", coklat: "#97674B", merah: "#C8453B", kuning: "#F2D35E", jingga: "#E8A33A", hijauDaun: "#5F9E4E", wajan: "#2F2B33", minyak: "#E8A33A", kulit: "#E9C8A4" },
  font: ["Fredoka 700 (label kain 48px, coklat)", "Caveat (catatan)"],
  catatan: "Gerak pakai ease steps() 12 fps supaya terasa stop-motion. Jahitan = stroke-dasharray putih.",
};
const P = info.palet;
const ST = (d) => `steps(${Math.max(2, Math.round(d * 12))})`;
const JAHIT = `stroke="#fff" stroke-width="4" stroke-dasharray="12 10" fill="none" stroke-linecap="round"`;

export function setup(ctx) {
  pasangDefs(ctx);
  defs(ctx, `<filter id="empuk" x="-15%" y="-15%" width="130%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5" result="src"/><feGaussianBlur in="SourceAlpha" stdDeviation="16" result="b"/><feDiffuseLighting in="b" surfaceScale="10" diffuseConstant="1.05" lighting-color="#fff" result="lit"><feDistantLight azimuth="235" elevation="50"/></feDiffuseLighting><feComposite in="src" in2="lit" operator="arithmetic" k1="1.25" result="sh"/><feComposite in="sh" in2="src" operator="in" result="obj"/><feDropShadow in="obj" dx="0" dy="16" stdDeviation="12" flood-color="#2a3a30" flood-opacity=".33"/></filter>
  <pattern id="taplak" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="${P.taplak2}"/><rect width="60" height="120" fill="${P.taplak}" opacity=".6"/><rect width="120" height="60" fill="${P.taplak}" opacity=".6"/></pattern>`);
  const L = ctx.lapis("meja", 0);
  kanvas(L).innerHTML = `<rect width="1080" height="1920" fill="url(#taplak)" filter="url(#flanel)"/>`;
  kanvas(ctx.lapis("properti", 1)).innerHTML = `<g filter="url(#empuk)"><g transform="translate(940 150)"><rect x="-80" y="-40" width="160" height="200" rx="60" fill="#F4F1EA"/><rect x="-70" y="-90" width="140" height="70" rx="24" fill="#3E5BA8"/>${[-30, 0, 30].map((x) => `<circle cx="${x}" cy="-58" r="7" fill="#F4F1EA"/>`).join("")}<path d="M-60 40 h120" stroke="#fff" stroke-width="5" stroke-dasharray="12 9"/></g><g transform="translate(110 160)"><rect x="-100" y="-30" width="200" height="220" rx="70" fill="#E9E6DF"/><rect x="-70" y="-80" width="140" height="60" rx="20" fill="#D9534F"/><path d="M-70 -50 h140" stroke="#fff" stroke-width="5" stroke-dasharray="12 9"/></g><g transform="translate(980 1830)"><ellipse rx="140" ry="70" fill="#E8C66A"/><path d="M-110 0 C-60 -40 60 -40 110 0" stroke="#fff" stroke-width="5" stroke-dasharray="12 9" fill="none"/></g></g>`;
  ctx.label = ctx.lapis("label", 50);
  vinyet(ctx, { kuat: 0.32, warna: "40,60,50" });
  butir(ctx, { opacity: 0.1 });
}
// Label kain berjahit: nomor lingkaran merah + judul + sub kecil.
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:300px;left:70px;right:70px;background:${P.krem};border-radius:26px;padding:30px 36px;display:flex;gap:18px;align-items:center;box-shadow:0 8px 0 rgba(0,0,0,.12);outline:5px dashed ${P.merah};outline-offset:-14px;filter:url(#flanel)` }, ctx.label);
  if (a.langkah) h("div", { style: `flex:none;width:104px;height:104px;border-radius:50%;background:${P.merah};color:#fff;display:grid;place-items:center;font:700 52px Fredoka;box-shadow:inset 0 0 0 8px ${P.merah},inset 0 0 0 12px #fff`, text: a.langkah }, b);
  const k = h("div", {}, b);
  const j = h("div", { style: `font:700 70px/1.05 Fredoka;color:${P.merah}` }, k);
  if (a.sub) h("div", { style: `font:500 34px Fredoka;color:#6a5a48`, text: a.sub }, k);
  ctx.tl.fromTo(b, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.25, ease: "steps(3)", immediateRender: false }, a.t0);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(j, a, ctx.tl, { mode: "muncul", sorot: P.merah });
}

// ---------- primitif (SVG flanel: isi + jahitan) ----------
export const wajah = (s = 1, eks = "senyum") => `<g transform="scale(${s})"><circle cx="-18" cy="-6" r="6" fill="#3a2a20"/><circle cx="18" cy="-6" r="6" fill="#3a2a20"/>${eks === "kaget" ? `<ellipse cx="0" cy="14" rx="7" ry="9" fill="#3a2a20"/>` : `<path d="M-10 10 q10 10 20 0" stroke="#3a2a20" stroke-width="4" fill="none"/>`}<ellipse cx="-30" cy="6" rx="8" ry="5" fill="#E88A8A" opacity=".7"/><ellipse cx="30" cy="6" rx="8" ry="5" fill="#E88A8A" opacity=".7"/></g>`;
export function piring(isi = "") {
  return `<g filter="url(#empuk)"><circle r="300" fill="#fff"/><circle r="250" ${JAHIT} stroke="#9CC4D8"/><circle r="230" fill="#F7F4EC"/>${isi}</g>`;
}
export function pisang(eks = "senyum") {
  return `<g filter="url(#empuk)"><path d="M-170 40 C-120 -80 120 -80 170 40 C120 -20 -120 -20 -170 40Z" fill="${P.kuning}"/><path d="M-150 30 C-100 -50 100 -50 150 30" ${JAHIT}/><path d="M160 30 l30 -10 l-6 20z" fill="#6B4A2B"/></g><g transform="translate(0 -10)">${wajah(1, eks)}</g>`;
}
export function gorengan(eks = "senyum") {
  return `<g filter="url(#empuk)"><path d="M-130 20 C-130 -70 130 -80 130 10 C130 60 -130 70 -130 20Z" fill="${P.jingga}"/><path d="M-110 10 C-100 -50 100 -60 110 0" ${JAHIT}/>${[...Array(8)].map((_, i) => `<circle cx="${-90 + i * 26}" cy="${-20 + (i % 3) * 14}" r="6" fill="#C9822A"/>`).join("")}</g><g transform="translate(0 4)">${wajah(1, eks)}</g>`;
}
// Onde-onde flanel: bola keemasan bertabur wijen (jahitan melingkar) + wajah.
export function onde(eks = "senyum", sk = 1) {
  const wijen = [...Array(22)].map((_, i) => { const a = i * 2.4, rr = 30 + (i % 5) * 16; return `<ellipse cx="${(Math.cos(a) * rr).toFixed(1)}" cy="${(Math.sin(a) * rr * 0.9 - 10).toFixed(1)}" rx="7" ry="4" transform="rotate(${(a * 57) % 180} ${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr * 0.9 - 10).toFixed(1)})" fill="#FFF6DE"/>`; }).join("");
  return `<g transform="scale(${sk})"><g filter="url(#empuk)"><circle r="120" fill="#E3A24A"/><circle r="104" ${JAHIT} stroke="#F6C97A"/><path d="M-80 -60 q40 -40 90 -30" stroke="#FFE2A8" stroke-width="14" fill="none" stroke-linecap="round" opacity=".7"/>${wijen}</g><g transform="translate(0 14)">${wajah(1, eks)}</g></g>`;
}
// Adonan ketan (belum digoreng): bola krem pucat + lekuk jari + wajah.
export function adonan(eks = "senyum") {
  return `<g filter="url(#empuk)"><ellipse rx="140" ry="118" fill="#F3E6CC"/><ellipse rx="120" ry="98" ${JAHIT} stroke="#E0CDA6"/><path d="M-60 -40 q20 18 0 36 M40 -50 q20 18 0 36" stroke="#E0CDA6" stroke-width="6" fill="none"/></g><g transform="translate(0 6)">${wajah(1, eks)}</g><g filter="url(#empuk)"><circle cx="150" cy="70" r="46" fill="#A8C94A"/><circle cx="150" cy="70" r="34" ${JAHIT} stroke="#D3E88A"/></g>`;
}
// Tangan flanel (sarung jari): ujung jari di (0,0), lengan berbaju merah ke kanan bawah.
export function tanganFlanel() {
  return `<g filter="url(#empuk)"><g transform="rotate(35)"><rect x="150" y="-70" width="420" height="150" rx="60" fill="${P.merah}"/><path d="M168 -60 v130" stroke="#fff" stroke-width="5" stroke-dasharray="12 9"/>
  <rect x="20" y="-62" width="160" height="130" rx="58" fill="${P.kulit}"/>${[-48, -16, 16, 48].map((y, i) => `<rect x="${-14 + (i % 3) * 6}" y="${y - 16}" width="90" height="34" rx="17" fill="${P.kulit}"/>`).join("")}<rect x="80" y="-92" width="90" height="40" rx="20" transform="rotate(-25 110 -72)" fill="${P.kulit}"/>
  <path d="M40 -40 C80 -54 140 -50 160 -30" stroke="#fff" stroke-width="4" stroke-dasharray="10 8" fill="none"/></g></g>`;
}

export const adegan = {
  hidang(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g transform="translate(540 1180) scale(1.45)">${piring(`<g transform="translate(-80 -40)"><g class="g1">${onde("senyum", 0.9)}</g></g><g transform="translate(90 10)"><g class="g2">${onde("kaget", 0.85)}</g></g><g transform="translate(-10 120)">${onde("senyum", 0.7)}</g><path d="M-210 140 q60 -40 120 0 q-60 30 -120 0z" fill="${P.hijauDaun}"/>`)}</g>`;
    const tl = ctx.tl;
    for (let t = a.t0, n = 0; t < a.t1; t += 1 / 6, n++) tl.set(s.querySelector(".g1"), { y: n % 2 ? -4 : 0 }, t);
    const k = h("div", { style: `position:absolute;left:640px;top:830px;font:700 60px Caveat;color:${P.coklat};transform:rotate(-8deg)`, text: "kres!" }, g);
    masuk(tl, k, a.t0 + 0.6, "cap", { rot: -8 });
  },
  potong(ctx, a, g) {
    const tag = h("div", { style: `position:absolute;left:600px;top:980px;background:#5FA89A;color:#fff;border-radius:14px;padding:10px 22px;font:700 38px Fredoka;transform:rotate(-6deg);outline:3px dashed #fff;outline-offset:-8px;z-index:5`, text: "isi kacang hijau" }, g);
    masuk(ctx.tl, tag, a.t0 + 0.6, "pop");
    const s = kanvas(g);
    s.innerHTML = `<g transform="translate(540 1230) scale(1.35)"><g filter="url(#empuk)"><rect x="-380" y="-160" width="760" height="320" rx="30" fill="#D9B07A"/><rect x="-350" y="-130" width="700" height="260" rx="20" ${JAHIT} stroke="#F0D5AA"/></g><g class="ps">${adonan()}</g></g><g transform="translate(720 1000)"><g class="tg">${tanganFlanel()}</g></g><g transform="translate(330 1170) scale(-1 1) rotate(-20)">${tanganFlanel()}</g>`;
    const tl = ctx.tl;
    for (let t = a.t0 + 0.3, n = 0; t < a.t1 - 0.2; t += 0.25, n++) tl.set(s.querySelector(".tg"), { y: n % 2 ? 0 : 40, rotation: n % 2 ? 0 : 6, svgOrigin: "300 300" }, t);
  },
  goreng(ctx, a, g) {
    const s = kanvas(g), r = rng(3);
    s.innerHTML = `<g transform="translate(540 1230) scale(1.35)"><g filter="url(#empuk)"><rect x="330" y="-40" width="360" height="80" rx="40" fill="#5A4636"/><path d="M360 -20 h300" stroke="#fff" stroke-width="4" stroke-dasharray="12 10"/><circle r="360" fill="${P.wajan}"/><circle r="320" fill="${P.minyak}"/><circle r="300" ${JAHIT} stroke="#F4C774"/></g><g class="gl">${[...Array(16)].map(() => `<circle cx="${(r() - 0.5) * 520}" cy="${(r() - 0.5) * 520}" r="${8 + r() * 12}" fill="#FFF3C4" opacity=".8"/>`).join("")}</g><g transform="translate(-110 -60)">${onde("senyum", 0.9)}</g><g transform="translate(120 70)">${onde("kaget", 0.9)}</g><g transform="translate(-30 150)">${onde("senyum", 0.7)}</g></g>`;
    const tl = ctx.tl, gl = s.querySelectorAll(".gl circle");
    for (let t = a.t0, n = 0; t < a.t1; t += 1 / 8, n++) gl.forEach((c, i) => tl.set(c, { scale: (n + i) % 3 === 0 ? 1.4 : 1, opacity: (n + i) % 4 === 0 ? 0 : 0.8, transformOrigin: "50% 50%" }, t));
    const w = h("div", { style: `position:absolute;left:640px;top:1560px;background:#fff;border-radius:12px;padding:10px 20px;font:700 40px Fredoka;color:${P.merah};transform:rotate(6deg);outline:3px dashed ${P.merah};outline-offset:-8px`, text: "awas, panas!" }, g);
    // uap flanel naik dari wajan
    const up = kanvas(g);
    up.innerHTML = [0, 1, 2].map((i) => `<g class="uap"><path d="M${430 + i * 110} 760 q-30 -60 0 -120 q30 -60 0 -120" stroke="#fff" stroke-width="22" fill="none" stroke-linecap="round" opacity=".7" filter="url(#flanel)"/></g>`).join("");
    up.querySelectorAll(".uap").forEach((u, i) => { for (let t = a.t0, n = 0; t < a.t1; t += 1 / 6, n++) tl.set(u, { y: -((n * 14 + i * 30) % 90), opacity: 1 - ((n * 14 + i * 30) % 90) / 110 }, t); });
    masuk(tl, w, a.t0 + 0.8, "pop");
  },
};
adegan.default = adegan.hidang;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "hidang", teks: "Cara *bikinnya?*", sub: "onde-onde isi kacang hijau, versi flanel", dur: 2.8 },
    { pakai: "potong", langkah: 1, teks: "Bulatkan adonan", sub: "isi kacang hijau, lalu gulingkan di wijen", dur: 2.8 },
    { pakai: "goreng", langkah: 2, teks: "Goreng", sub: "api kecil, sampai mengembang keemasan", dur: 3.0 },
  ],
};
