// 16 · Kartun Retro 50an — gaya kartun pertengahan abad (UPA): tokoh tampak samping jangkung bersudut, hidung
// lancip, langit & tanah sapuan kuas kering, warung beratap belang, jemuran bambu, tiang listrik, kelapa runcing,
// kucing belang. Gerak patah "on twos" (ease steps), label pil gelap berbingkai krem, iris-out di akhir.
import { h, kanvas, kata, rng } from "../lib/core.js";
import { pasangDefs, butir, kertas } from "../lib/tekstur.js";

export const info = {
  nama: "Kartun Retro 50an",
  palet: { langit: "#4A7C9A", langit2: "#5D90AC", tanah: "#C9B486", krem: "#EFE6C8", bata: "#B4573A", navy: "#1D2431", jas: "#2B3A55", toska: "#8FB3AE", mustard: "#D9A441", kulit: "#E0A676", label: "#1A1F2A" },
  font: ["Alfa Slab One (label 54px)"],
  catatan: "Semua gerak pakai ease 'steps(n)' supaya patah seperti animasi 12 fps. Tokoh: orangRetro() tampak samping, kaki di (0,0).",
};
const P = info.palet;
const ON2 = (d) => `steps(${Math.max(2, Math.round(d * 12))})`;
const HZ = 1390; // garis tanah

export function setup(ctx) {
  pasangDefs(ctx);
  const L = ctx.lapis("dunia", 0, `background:${P.langit}`);
  const r = rng(16);
  let kuas = "";
  for (let i = 0; i < 70; i++) { const y = r() * HZ, x = -100 + r() * 900; kuas += `<path d="M${x} ${y} h${300 + r() * 700}" stroke="${r() < 0.5 ? P.langit2 : "#3F6E8A"}" stroke-width="${4 + r() * 12}" stroke-linecap="round" opacity="${0.25 + r() * 0.35}"/>`; }
  let tanah = "";
  for (let i = 0; i < 40; i++) { const y = HZ + 20 + r() * 520, x = -100 + r() * 900; tanah += `<path d="M${x} ${y} h${200 + r() * 600}" stroke="${r() < 0.5 ? "#D6C396" : "#B9A274"}" stroke-width="${4 + r() * 10}" stroke-linecap="round" opacity=".5"/>`; }
  kanvas(L).innerHTML = `${kuas}<rect y="${HZ}" width="1080" height="${1920 - HZ}" fill="${P.tanah}"/>${tanah}<path d="M0 ${HZ}H1080" stroke="#A88F5E" stroke-width="6"/>`;
  h("div", { style: `position:absolute;top:150px;left:56px;background:${P.label};color:${P.krem};border-radius:30px;padding:8px 20px;font:600 24px Inter;opacity:.92`, text: (ctx.N.merek || "MotionStyle") + " · kartun retro 50an" }, ctx.lapis("merek", 60));
  ctx.label = ctx.lapis("label", 50);
  const tek = kertas(ctx, { warna: "transparent", serat: 0.22, tepi: 0.35, z: 80 });
  tek.style.mixBlendMode = "multiply";
  butir(ctx, { opacity: 0.14, bergerak: true });
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:220px;left:50%;transform:translateX(-50%) rotate(${a.miring ?? -1.5}deg);white-space:nowrap;background:${P.label};color:${P.krem};border:5px solid ${P.krem};border-radius:22px;box-shadow:0 0 0 5px ${P.label},8px 10px 0 5px rgba(0,0,0,.3);padding:14px 36px;font:400 56px 'Alfa Slab One';letter-spacing:.03em` }, ctx.label);
  ctx.tl.fromTo(b, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.25, ease: "steps(3)", immediateRender: false }, a.t0);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "muncul", sorot: P.mustard });
}

// ---------- primitif latar ----------
export function warung(x, w = 420, t = 520, nama = "WARUNG", dinding = P.toska) {
  const y = HZ - t;
  let belang = ""; for (let i = 0; i < w / 40; i++) belang += `<path d="M${x + i * 40} ${y + 150} h40 v46 a20 14 0 0 1 -40 0z" fill="${i % 2 ? P.krem : "#C9573E"}"/>`;
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${t}" fill="${dinding}"/><rect x="${x - 14}" y="${y - 18}" width="${w + 28}" height="22" fill="${P.navy}"/>
  <text x="${x + w / 2}" y="${y + 110}" font-family="Alfa Slab One" font-size="66" fill="${P.krem}" stroke="${P.navy}" stroke-width="3" text-anchor="middle" letter-spacing="4">${nama}</text>${belang}
  <rect x="${x + 40}" y="${HZ - 250}" width="120" height="250" fill="${P.navy}"/><rect x="${x + 48}" y="${HZ - 240}" width="104" height="230" fill="#2E3D58"/><circle cx="${x + 140}" cy="${HZ - 120}" r="6" fill="${P.mustard}"/>
  <rect x="${x + w - 190}" y="${HZ - 260}" width="150" height="120" fill="${P.navy}"/><path d="M${x + w - 182} ${HZ - 252} h134 v104 h-134z" fill="#C8DCE0"/><path d="M${x + w - 115} ${HZ - 252} v104" stroke="${P.navy}" stroke-width="6"/></g>`;
}
export function rumahBata(x, w = 380, t = 600) {
  const y = HZ - t; let b = "";
  for (let rr = 0; rr < 6; rr++) for (let c = 0; c < 4; c++) b += `<rect x="${x + 40 + c * 54 + (rr % 2) * 27}" y="${y + 120 + rr * 28}" width="48" height="22" fill="#9C4630" opacity=".55"/>`;
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${t}" fill="#E4D7B4"/><path d="M${x - 20} ${y} L${x + w / 2} ${y - 120} L${x + w + 20} ${y}Z" fill="${P.bata}"/>${b}<rect x="${x + w - 150}" y="${HZ - 230}" width="100" height="230" fill="${P.jas}"/><rect x="${x + 50}" y="${HZ - 300}" width="120" height="110" fill="${P.navy}"/><rect x="${x + 58}" y="${HZ - 292}" width="104" height="94" fill="#C8DCE0"/></g>`;
}
export function kelapa(x, tinggi = 640, arah = 1) {
  const pucuk = [x + 40 * arah, HZ - tinggi];
  let daun = ""; [-160, -120, -70, -30, 10, 50].forEach((a, i) => { const rad = (a * Math.PI) / 180, L = 170 + (i % 2) * 40, ex = pucuk[0] + Math.cos(rad) * L, ey = pucuk[1] + Math.sin(rad) * L * 0.6 + 40; daun += `<path d="M${pucuk[0]} ${pucuk[1]} Q${(pucuk[0] + ex) / 2} ${Math.min(pucuk[1], ey) - 40} ${ex} ${ey}" stroke="#2F5E4A" stroke-width="16" fill="none" stroke-linecap="round" stroke-dasharray="4 10"/><path d="M${pucuk[0]} ${pucuk[1]} Q${(pucuk[0] + ex) / 2} ${Math.min(pucuk[1], ey) - 40} ${ex} ${ey}" stroke="#2F5E4A" stroke-width="5" fill="none"/>`; });
  return `<g><path d="M${x} ${HZ} Q${x - 30 * arah} ${HZ - tinggi / 2} ${pucuk[0]} ${pucuk[1]}" stroke="#C9A257" stroke-width="16" fill="none"/>${daun}</g>`;
}
export function tiang(x, ke = null) {
  return `<g stroke="${P.navy}"><path d="M${x} ${HZ} V${HZ - 900}" stroke-width="12"/><path d="M${x - 60} ${HZ - 860} h120" stroke-width="8"/>${ke !== null ? `<path d="M${x - 50} ${HZ - 860} Q${(x + ke) / 2} ${HZ - 780} ${ke - 50} ${HZ - 860} M${x + 50} ${HZ - 860} Q${(x + ke) / 2} ${HZ - 770} ${ke + 50} ${HZ - 860}" stroke-width="3" fill="none"/>` : ""}</g>`;
}
export function jemuran(x0, x1) {
  const bambu = (x) => `<path d="M${x} ${HZ + 10} V${HZ - 620}" stroke="#D9B25A" stroke-width="14"/>${[1, 2, 3, 4].map((i) => `<path d="M${x - 7} ${HZ - i * 150} h14" stroke="#9A7A32" stroke-width="4"/>`).join("")}`;
  const kain = [[0.12, "#D9822B", 1], [0.36, P.krem, 0], [0.62, "#6F9393", 1]].map(([u, c, bel]) => { const x = x0 + (x1 - x0) * u, y = HZ - 600 + Math.sin(u * Math.PI) * 50; return `<rect x="${x}" y="${y}" width="110" height="${bel ? 220 : 280}" fill="${c}"/>${[...Array(5)].map((_, i) => `<path d="M${x + 14 + i * 20} ${y} v${bel ? 220 : 280}" stroke="${bel ? "#7A3A20" : "#C9573E"}" stroke-width="${bel ? 6 : 4}" opacity=".7"/>`).join("")}`; }).join("");
  return `<g>${bambu(x0)}${bambu(x1)}<path d="M${x0} ${HZ - 600} Q${(x0 + x1) / 2} ${HZ - 540} ${x1} ${HZ - 600}" stroke="#333" stroke-width="3" fill="none"/>${kain}</g>`;
}
export function becak(x) {
  const roda = (cx, r) => `<circle cx="${cx}" cy="${HZ - r}" r="${r}" fill="none" stroke="${P.navy}" stroke-width="9"/>${[0, 45, 90, 135].map((a) => `<path d="M${cx - Math.cos((a * Math.PI) / 180) * r} ${HZ - r - Math.sin((a * Math.PI) / 180) * r} L${cx + Math.cos((a * Math.PI) / 180) * r} ${HZ - r + Math.sin((a * Math.PI) / 180) * r}" stroke="${P.navy}" stroke-width="3"/>`).join("")}`;
  return `<g>${roda(x - 120, 62)}${roda(x + 70, 62)}${roda(x + 260, 46)}<path d="M${x - 200} ${HZ - 150} h200 v-60 h-200z" fill="${P.bata}"/><path d="M${x - 210} ${HZ - 210} q100 -170 220 -20 z" fill="#C9573E"/><path d="M${x - 200} ${HZ - 260} q80 -80 170 0" stroke="${P.krem}" stroke-width="6" fill="none"/><path d="M${x} ${HZ - 140} L${x + 260} ${HZ - 60} M${x + 160} ${HZ - 100} V${HZ - 260} h50" stroke="${P.navy}" stroke-width="10" fill="none" stroke-linejoin="round"/><path d="M${x + 150} ${HZ - 270} h60" stroke="${P.navy}" stroke-width="14" stroke-linecap="round"/></g>`;
}

// ---------- kucing belang tampak samping (kaki di 0) ----------
export function kucing(warna = "#D9822B") {
  return `<g class="kucing"><path class="ekor" d="M-60 -70 q-50 -30 -40 -100" stroke="${warna}" stroke-width="12" fill="none" stroke-linecap="round"/>
  <g class="kk1"><path d="M-46 -40 l-8 40 M30 -40 l8 40" stroke="${warna}" stroke-width="10" stroke-linecap="round"/></g><g class="kk2"><path d="M-30 -40 l6 40 M46 -40 l-6 40" stroke="#B86A20" stroke-width="10" stroke-linecap="round"/></g>
  <path d="M-66 -82 L50 -86 L62 -40 L-60 -36Z" fill="${warna}"/>${[-40, -16, 8, 32].map((x) => `<path d="M${x} -86 l6 22" stroke="#9A4E16" stroke-width="7"/>`).join("")}
  <path d="M44 -84 L50 -128 L64 -108 L80 -130 L88 -90 L96 -74 L60 -62Z" fill="${warna}"/><circle cx="74" cy="-96" r="4" fill="#111"/><path d="M92 -76 l20 -4 M92 -72 l20 4" stroke="#111" stroke-width="2"/></g>`;
}
function kucingJalan(tl, el, t0, t1) {
  for (let t = t0, n = 0; t < t1; t += 1 / 6, n++) { tl.set(el.querySelector(".kk1"), { opacity: n % 2 ? 0 : 1 }, t); tl.set(el.querySelector(".kk2"), { opacity: n % 2 ? 1 : 0 }, t); tl.set(el.querySelector(".ekor"), { rotation: n % 2 ? 8 : -8, svgOrigin: "-60 -70" }, t); }
}

// ---------- tokoh retro tampak samping (menghadap kanan, kaki di 0,0, tinggi ±1000) ----------
// Bagian berengsel: .lengan-b .kaki-b (belakang) .kaki-d .lengan-d (depan) berputar di titik (0,0) lokalnya; .badan.
export function orangRetro({ jas = P.jas, celana = P.navy, kulit = P.kulit, topi = "peci", tas = true, eks = "senyum" } = {}) {
  const kaki = (cls, x, c) => `<g transform="translate(${x} -440)"><g class="${cls}"><path d="M-27 0 L27 0 L15 410 L-15 410Z" fill="${c}"/><path d="M-20 404 h48 q40 0 46 30 v8 h-94z" fill="#5A2A1E"/></g></g>`;
  const lengan = (cls, x, c) => `<g transform="translate(${x} -770)"><g class="${cls}"><path d="M-16 0 L16 0 L10 330 L-10 330Z" fill="${c}"/><path d="M-11 300 h22 v20 h-22z" fill="#F2EEE2"/><path d="M-12 318 q-6 30 10 40 q22 4 22 -18 l-4 -22z" fill="${kulit}"/></g></g>`;
  const mulut = { senyum: `<path d="M56 -862 q14 8 26 -2" stroke="#4A1E14" stroke-width="5" fill="none" stroke-linecap="round"/>`, kaget: `<ellipse cx="66" cy="-858" rx="10" ry="14" fill="#4A1E14"/>`, tawa: `<path d="M50 -868 q20 30 40 -4z" fill="#4A1E14"/>` }[eks];
  return `<g class="orang"><g class="badan">
  ${lengan("lengan-b", -6, "#22304A")}${kaki("kaki-b", -10, "#151B26")}
  ${tas ? `<path d="M-40 -770 L70 -470" stroke="#6B3A22" stroke-width="10"/>` : ""}
  <path d="M-52 -785 L72 -780 L54 -430 L-40 -430Z" fill="${jas}"/><path d="M8 -782 L34 -782 L20 -690Z" fill="#F2EEE2"/><path d="M17 -770 l6 0 l-2 60z" fill="#C9573E"/><path d="M-40 -460 h94" stroke="#151B26" stroke-width="10"/>
  ${tas ? `<path d="M40 -540 h80 v110 q0 16 -16 16 h-48 q-16 0 -16 -16z" fill="#8A4E2A"/><path d="M40 -540 h80 v36 h-80z" fill="#6B3A22"/><rect x="72" y="-512" width="16" height="12" fill="${P.mustard}"/>` : ""}
  <path d="M-6 -830 h30 v58 h-30z" fill="${kulit}"/>
  <path d="M-18 -828 L-28 -905 L-8 -966 L42 -972 L54 -934 L102 -904 L62 -894 L62 -874 L44 -850 L46 -828 L10 -816Z" fill="${kulit}"/>
  <ellipse cx="-6" cy="-892" rx="11" ry="17" fill="#C98A5E"/><circle cx="40" cy="-924" r="6" fill="#111"/><path d="M28 -944 l26 -4" stroke="#111" stroke-width="5" stroke-linecap="round"/>
  <path d="M50 -888 q18 -6 30 4 q-16 6 -30 -4z" fill="#2A1A10"/>${mulut}
  ${topi === "peci" ? `<path d="M-32 -958 L-26 -1012 L50 -1014 L54 -962Z" fill="#1A1A1A"/><path d="M-30 -962 L54 -966" stroke="#3A3A3A" stroke-width="4"/>` : ""}
  ${kaki("kaki-d", 8, celana)}${lengan("lengan-d", 14, jas)}</g></g>`;
}
const pose = (tl, el, t, { kb = 0, kd = 0, lb = 0, ld = 0, badan = 0, y = 0 } = {}) => {
  tl.set(el.querySelector(".kaki-b"), { rotation: kb, svgOrigin: "0 0" }, t);
  tl.set(el.querySelector(".kaki-d"), { rotation: kd, svgOrigin: "0 0" }, t);
  tl.set(el.querySelector(".lengan-b"), { rotation: lb, svgOrigin: "0 0" }, t);
  tl.set(el.querySelector(".lengan-d"), { rotation: ld, svgOrigin: "0 0" }, t);
  tl.set(el.querySelector(".badan"), { rotation: badan, y, svgOrigin: "0 -440" }, t);
};
// Jalan on twos: 4 pose per siklus (kontak, lewat, kontak balik, lewat), pinggul naik-turun.
export function jalanRetro(tl, el, t0, t1) {
  const P4 = [{ kd: -32, kb: 30, ld: 34, lb: -30, badan: 4, y: 8 }, { kd: -6, kb: 8, ld: 8, lb: -6, badan: 3, y: -16 }, { kd: 30, kb: -32, ld: -30, lb: 34, badan: 4, y: 8 }, { kd: 8, kb: -6, ld: -6, lb: 8, badan: 3, y: -16 }];
  for (let t = t0, n = 0; t < t1; t += 1 / 6, n++) pose(tl, el, t, P4[n % 4]);
}

export const adegan = {
  jalan(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g class="latar">${tiang(-200, 700)}${tiang(700, 1600)}${warung(20, 460)}${rumahBata(560)}${kelapa(1010, 700, -1)}${warung(1090, 420, 500, "BAKSO", "#E4D7B4")}${kelapa(1580, 620)}${tiang(1600)}</g>
      <g class="depan">${jemuran(40, 470)}</g>
      <g transform="translate(470 ${HZ + 230}) scale(.9)"><g class="pos">${orangRetro()}</g></g><g transform="translate(150 ${HZ + 250})"><g class="kc">${kucing()}</g></g>`;
    const tl = ctx.tl;
    tl.fromTo(s.querySelector(".latar"), { x: 0 }, { x: -520, duration: a.dur, ease: ON2(a.dur), immediateRender: false }, a.t0);
    tl.fromTo(s.querySelector(".depan"), { x: 120 }, { x: -760, duration: a.dur, ease: ON2(a.dur), immediateRender: false }, a.t0);
    jalanRetro(tl, s.querySelector(".pos"), a.t0, a.t1);
    tl.fromTo(s.querySelector(".kc"), { x: -260 }, { x: 140, duration: a.dur, ease: ON2(a.dur), immediateRender: false }, a.t0);
    kucingJalan(tl, s.querySelector(".kc"), a.t0, a.t1);
  },
  lompat(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `${tiang(160, 1000)}${warung(560, 480, 540, "BENGKEL", "#E4D7B4")}${kelapa(80, 560)}${becak(560)}
      <g class="gg" opacity="0">${[0, 1, 2, 3, 4].map((i) => `<path d="M${120 + i * 30} ${980 + i * 50} L${420 + i * 30} ${900 + i * 46}" stroke="${P.krem}" stroke-width="10" stroke-linecap="round"/>`).join("")}</g>
      <g transform="translate(220 ${HZ + 230}) scale(.85)"><g class="pos">${orangRetro({ eks: "kaget" })}</g></g>`;
    const tl = ctx.tl, p = s.querySelector(".pos"), T = a.t0;
    jalanRetro(tl, p, T, T + 0.5);
    pose(tl, p, T + 0.5, { kd: 20, kb: 30, ld: 40, lb: 50, badan: 14, y: 40 }); // ancang-ancang
    tl.set(s.querySelector(".gg"), { opacity: 0.85 }, T + 0.75);
    tl.set(s.querySelector(".gg"), { opacity: 0 }, T + 1.35);
    pose(tl, p, T + 0.75, { kd: -78, kb: 66, ld: -160, lb: 150, badan: -6, y: 0 }); // lompatan ekstrem
    tl.fromTo(p, { x: 0, y: 0 }, { keyframes: [{ x: 330, y: -400, duration: 0.42 }, { x: 700, y: 0, duration: 0.42 }], ease: ON2(0.42), immediateRender: false }, T + 0.75);
    pose(tl, p, T + 1.6, { kd: -20, kb: 30, ld: -60, lb: 60, badan: 10, y: 30 }); // mendarat
    pose(tl, p, T + 1.85, { kd: 0, kb: 0, ld: -150, lb: 0, badan: -4, y: 0 }); // tangan diangkat: berhasil
  },
  iris(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `${kelapa(960, 680, -1)}${warung(150, 700, 600, "WARUNG")}<g transform="translate(560 ${HZ + 230}) scale(.88)"><g class="pos">${orangRetro({ eks: "tawa" })}</g></g>
      <g transform="translate(170 ${HZ + 250})"><g class="kc">${kucing("#C26A2A")}</g></g><g transform="translate(860 ${HZ + 240}) scale(.8)">${kucing("#E9B24A")}</g>
      <g class="surat" transform="translate(600 ${HZ - 480})"><g class="sr"><rect x="-70" y="-46" width="140" height="92" fill="${P.krem}" stroke="${P.navy}" stroke-width="5"/><path d="M-70 -46 L0 10 L70 -46" stroke="${P.navy}" stroke-width="5" fill="none"/><rect x="34" y="-38" width="26" height="30" fill="#C9573E"/></g></g>`;
    const tl = ctx.tl, p = s.querySelector(".pos"), T = a.t0;
    pose(tl, p, T, { ld: -168, lb: 10, badan: -3 });
    for (let t = T + 0.3, n = 0; t < a.t1; t += 1 / 3, n++) { tl.set(s.querySelector(".sr"), { rotation: n % 2 ? 8 : -8, y: n % 2 ? -10 : 0 }, t); pose(tl, p, t, { ld: n % 2 ? -160 : -172, lb: 10, badan: n % 2 ? -3 : -5, y: n % 2 ? -10 : 0 }); }
    const tutup = h("div", { style: `position:absolute;inset:0;background:${P.navy};-webkit-mask:radial-gradient(circle at 56% 44%,transparent var(--r),#000 calc(var(--r) + 2px));--r:1500px` }, g);
    ctx.tl.fromTo(tutup, { "--r": "1500px" }, { "--r": "270px", duration: 1.1, ease: ON2(1.1), immediateRender: false }, a.t1 - 1.25);
  },
  cta(ctx, a, g) {
    h("div", { style: `position:absolute;inset:0;background:${P.navy}` }, g);
    const k = h("div", { style: `position:absolute;top:740px;left:90px;right:90px;text-align:center;background:${P.label};color:${P.krem};border:6px solid ${P.krem};border-radius:30px;box-shadow:0 0 0 6px ${P.label};padding:46px;font:400 64px/1.2 'Alfa Slab One'`, html: `Mau bikin video<br>kayak gini?<div style="margin-top:22px;font-size:42px;color:${P.mustard}">Komen MAU</div>` }, g);
    ctx.tl.fromTo(k, { opacity: 0, scale: 0.8, rotation: -4 }, { opacity: 1, scale: 1, rotation: -1.5, duration: 0.33, ease: "steps(4)", immediateRender: false }, a.t0 + 0.1);
  },
};
adegan.default = adegan.jalan;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "jalan", teks: "Pak Pos berangkat jam enam:", dur: 2.6 },
    { pakai: "lompat", teks: "Ada *genangan*!", dur: 2.6 },
    { pakai: "iris", teks: "Surat sampai, *kering kerontang*.", dur: 3.0 },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.4 },
  ],
};
