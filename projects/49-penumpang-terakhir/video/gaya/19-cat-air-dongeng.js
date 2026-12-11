// 19 · Cat Air Dongeng — ilustrasi cat air (filter catair) di kertas, bingkai tepi sobek, hujan miring,
// pantulan genangan, kotak teks kertas dengan serif italic.
import { h, kanvas, kata, masuk, hidup, rng } from "../lib/core.js";
import { pasangDefs, defs, butir, kertas } from "../lib/tekstur.js";

export const info = {
  nama: "Cat Air Dongeng",
  palet: { kertas: "#F7F5E4", hujan: "#8C8C97", langit: "#9AA3B5", jalan: "#B9B6B0", merah: "#C8453B", kuning: "#F2C230", hijau: "#6E9A5B", rumah: ["#E8C9A8", "#B8CBD6", "#D9B2B2", "#CFD9B8"] },
  font: ["EB Garamond italic 500 (teks 48px)"],
};
const P = info.palet;

export function setup(ctx) {
  pasangDefs(ctx);
  kertas(ctx, { warna: P.kertas, serat: 0.15, tepi: 0.15 });
  // bingkai: area lukisan bertepi sobek (mask putih di luar)
  const B = ctx.lapis("bingkai", 40, "pointer-events:none");
  kanvas(B).innerHTML = `<defs><mask id="lubang"><rect width="1080" height="1920" fill="#fff"/><rect x="60" y="150" width="960" height="1640" rx="10" fill="#000" filter="url(#robek)"/></mask></defs><rect width="1080" height="1920" fill="${P.kertas}" mask="url(#lubang)"/>`;
  ctx.hujan = ctx.lapis("hujan", 30, "pointer-events:none");
  const s = kanvas(ctx.hujan), r = rng(5);
  let gr = "";
  for (let i = 0; i < 140; i++) { const x = r() * 1500 - 200, y = r() * 1920; gr += `<path d="M${x} ${y} l-22 70" stroke="#5E6577" stroke-opacity="${0.25 + r() * 0.3}" stroke-width="3" stroke-linecap="round"/>`; }
  s.innerHTML = `<g class="h1">${gr}</g><g class="h2" transform="translate(0 -1920)">${gr}</g>`;
  for (let t = 0; t < ctx.total; t += 0.6) ctx.tl.fromTo([s.querySelector(".h1"), s.querySelector(".h2")], { y: 0, x: 0 }, { y: 1920, x: -600, duration: 0.6, ease: "none", immediateRender: false }, t);
  ctx.teksL = ctx.lapis("teks", 50);
  butir(ctx, { opacity: 0.1 });
}
// kartu teks: kertas bertepi sobek di lapisan belakang, teks di depan tanpa filter (tetap tajam)
const kartuKertas = (parent, css, html = "") => { const w = h("div", { style: `position:absolute;${css}` }, parent); h("div", { style: "position:absolute;inset:0;background:#FFFDF6;box-shadow:0 6px 14px rgba(0,0,0,.18);filter:url(#robek)" }, w); return h("div", { style: "position:relative", html }, w); };
export function teks(ctx, a) {
  const b = kartuKertas(ctx.teksL, `top:${a.teksY || 220}px;left:50%;transform:translateX(-50%) rotate(-1deg);width:max-content;max-width:860px;padding:20px 38px;text-align:center;font:italic 600 54px/1.2 'EB Garamond';color:#1E1A16`);
  const w = b.parentNode;
  ctx.tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: 0.4, immediateRender: false }, a.t0);
  w.style.opacity = 0;
  ctx.tl.set(w, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "muncul" });
}
export function transisi(ctx, prev, a) {
  ctx.tl.fromTo(a.g, { opacity: 0, filter: "blur(10px) saturate(.2)" }, { opacity: 1, filter: "blur(0px) saturate(1)", duration: 0.7, immediateRender: false }, a.t0);
}

// ---------- primitif ----------
// Adegan cat air: isi digambar di grup ber-filter catair, plus pantulan di genangan (garis tanah y0).
export function lukisan(g, isi, { y0 = 1440, langit = P.langit } = {}) {
  const s = kanvas(g);
  s.innerHTML = `<rect width="1080" height="${y0}" fill="${langit}" filter="url(#catair)" opacity=".8"/><rect y="${y0}" width="1080" height="${1920 - y0}" fill="${P.jalan}" filter="url(#catair)" opacity=".85"/>
  <g filter="url(#catair)"><g class="isi">${isi}</g></g>
  <g transform="translate(0 ${2 * y0}) scale(1 -1)" opacity=".28" filter="url(#catair)"><g class="pantul">${isi}</g></g>`;
  return s;
}
export function rumahDeret(y0 = 1440) {
  return [0, 1, 2, 3].map((i) => { const x = 40 + i * 260, hh = 380 + (i % 2) * 70; return `<rect x="${x}" y="${y0 - hh}" width="230" height="${hh}" fill="${P.rumah[i]}" stroke="#6B5B4E" stroke-width="3"/><path d="M${x - 20} ${y0 - hh} L${x + 115} ${y0 - hh - 120} L${x + 250} ${y0 - hh}Z" fill="#B5584A" stroke="#6B5B4E" stroke-width="3"/><rect x="${x + 40}" y="${y0 - hh + 70}" width="70" height="80" fill="#F4E09A" stroke="#6B5B4E" stroke-width="3"/><path d="M${x + 75} ${y0 - hh + 70} v80 M${x + 40} ${y0 - hh + 110} h70" stroke="#6B5B4E" stroke-width="3"/><rect x="${x + 130}" y="${y0 - 160}" width="64" height="160" fill="#7A5A44" stroke="#6B5B4E" stroke-width="3"/>`; }).join("");
}
// Murid SD cat air (kaki di 0,0, tinggi ±560 di s=1): kemeja putih kerah, dasi merah, rok/celana merah, kaus kaki putih, sepatu,
// rambut kuncir/pendek. lengan: "turun" | "tas" (tas di atas kepala) | "peluk" | "lambai". eks: senyum | sedih | tawa | kaget
const GS = `stroke="#5B4A3E" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
export function anakSD({ rok = true, kuncir = true, lengan = "turun", eks = "senyum", kulit = "#F2C29C" } = {}) {
  const tangan = (d, ujung) => `<path d="${d}" fill="none" stroke="#5B4A3E" stroke-width="40" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#F7F4EC" stroke-width="32" stroke-linecap="round"/><circle cx="${ujung[0]}" cy="${ujung[1]}" r="19" fill="${kulit}" ${GS}/>`;
  const L = { turun: [tangan("M-60 -380 Q-82 -310 -74 -250", [-74, -238]), tangan("M60 -380 Q82 -310 74 -250", [74, -238])],
    tas: [tangan("M-60 -390 Q-120 -450 -96 -560", [-96, -572]), tangan("M60 -390 Q120 -450 96 -560", [96, -572])],
    peluk: [tangan("M-60 -380 Q-110 -330 -40 -300", [-30, -298]), tangan("M60 -380 Q120 -400 150 -360", [158, -352])],
    lambai: [tangan("M-60 -380 Q-82 -310 -74 -250", [-74, -238]), tangan("M60 -390 Q130 -450 130 -540", [130, -556])] }[lengan];
  const mata = eks === "tawa" || eks === "senyum" ? `<path d="M-40 -506 q14 -12 28 0 M12 -506 q14 -12 28 0" fill="none" ${GS} stroke-width="5"/>` : `<ellipse cx="-26" cy="-506" rx="7" ry="9" fill="#3A2A22"/><ellipse cx="26" cy="-506" rx="7" ry="9" fill="#3A2A22"/><circle cx="-24" cy="-509" r="2.4" fill="#fff"/><circle cx="28" cy="-509" r="2.4" fill="#fff"/>`;
  const mulut = { senyum: `<path d="M-14 -474 q14 12 28 0" fill="none" ${GS}/>`, tawa: `<path d="M-18 -478 q18 26 36 0z" fill="#B5584A" ${GS}/>`, sedih: `<path d="M-14 -468 q14 -10 28 0" fill="none" ${GS}/>`, kaget: `<ellipse cx="0" cy="-470" rx="9" ry="11" fill="#B5584A" ${GS}/>` }[eks];
  const alis = eks === "sedih" ? `<path d="M-44 -528 l24 -8 M44 -528 l-24 -8" ${GS}/>` : `<path d="M-44 -530 q16 -8 30 -2 M44 -530 q-16 -8 -30 -2" fill="none" ${GS}/>`;
  return `<g class="anak-sd"><ellipse cx="0" cy="4" rx="70" ry="12" fill="#3A3A4A" opacity=".22"/>
  ${rok ? `<rect x="-34" y="-190" width="22" height="160" fill="${kulit}" ${GS}/><rect x="12" y="-190" width="22" height="160" fill="${kulit}" ${GS}/>` : `<path d="M-46 -240 L-48 -40 H-10 L-4 -200 L4 -200 L10 -40 H48 L46 -240Z" fill="${P.merah}" ${GS}/>`}
  <rect x="-36" y="-70" width="26" height="44" fill="#fff" ${GS}/><rect x="10" y="-70" width="26" height="44" fill="#fff" ${GS}/><path d="M-44 -26 h38 q4 0 4 12 v12 h-46z M8 -26 h38 q6 0 6 12 v12 h-48z" fill="#2E2A2A" ${GS}/>
  ${rok ? `<path d="M-64 -280 L-80 -170 Q0 -150 80 -170 L64 -280Z" fill="${P.merah}" ${GS}/><path d="M-30 -270 l-10 100 M0 -270 v104 M30 -270 l10 100" stroke="#A8362E" stroke-width="3"/>` : ""}
  <path d="M-62 -400 Q-70 -330 -62 -270 H62 Q70 -330 62 -400 Q0 -418 -62 -400Z" fill="#F7F4EC" ${GS}/><path d="M-20 -406 L0 -380 L20 -406" fill="#fff" ${GS}/><path d="M-8 -384 L0 -330 L8 -384Z" fill="${P.merah}" ${GS}/><rect x="22" y="-368" width="28" height="22" fill="none" stroke="#9A9088" stroke-width="3"/>
  ${L[0]}${L[1]}
  <rect x="-14" y="-430" width="28" height="30" fill="${kulit}" ${GS}/>
  ${kuncir ? `<circle cx="-70" cy="-540" r="26" fill="#2E211A" ${GS}/><circle cx="70" cy="-540" r="26" fill="#2E211A" ${GS}/><circle cx="-58" cy="-546" r="7" fill="${P.merah}"/><circle cx="58" cy="-546" r="7" fill="${P.merah}"/>` : ""}
  <ellipse cx="0" cy="-500" rx="62" ry="66" fill="${kulit}" ${GS}/>
  <path d="M-64 -506 Q-66 -578 0 -580 Q66 -578 64 -506 Q40 -540 0 -536 Q-40 -540 -64 -506Z" fill="#2E211A" ${GS}/>${kuncir ? "" : `<path d="M-50 -560 l20 -26 l10 22 l16 -24 l8 24" fill="#2E211A" ${GS}/>`}
  ${alis}${mata}<path d="M0 -494 q6 10 0 14" fill="none" ${GS} stroke-width="3"/>${mulut}<ellipse cx="-38" cy="-482" rx="12" ry="7" fill="#E8907A" opacity=".55"/><ellipse cx="38" cy="-482" rx="12" ry="7" fill="#E8907A" opacity=".55"/></g>`;
}
// Tas sekolah biru di atas kepala (dipakai bersama lengan "tas").
const TAS = `<g transform="translate(0 -612)"><rect x="-110" y="-46" width="220" height="92" rx="16" fill="#4D78A8" ${GS}/><rect x="-110" y="-46" width="220" height="24" rx="10" fill="#3A5E88" ${GS}/><path d="M-30 -46 q30 -30 60 0" fill="none" ${GS}/><rect x="-14" y="-8" width="28" height="18" rx="3" fill="#E8C060" ${GS}/></g>`;
// Nenek berkerudung, kebaya, kain batik, sandal (kaki di 0,0, tinggi ±600). tangan "daun": memegang daun pisang di atas kepala.
export function nenek({ tangan = "daun" } = {}) {
  const k = "#D9A27A";
  return `<g class="nenek-cat"><ellipse cx="0" cy="4" rx="80" ry="12" fill="#3A3A4A" opacity=".22"/>
  <path d="M-70 -300 L-84 -10 H84 L70 -300Z" fill="#8B5A3C" ${GS}/>${[...Array(5)].map((_, i) => `<path d="M${-60 + i * 30} -280 q10 30 0 60 q-10 30 0 60 q10 30 0 60 q-10 30 0 60" stroke="#E8C060" stroke-width="5" fill="none" opacity=".8"/>`).join("")}
  <path d="M-46 -12 h34 v12 h-40z M12 -12 h34 l6 12 h-40z" fill="#6B4A32" ${GS}/>
  <path d="M-80 -440 Q-90 -360 -76 -290 H76 Q90 -360 80 -440 Q0 -470 -80 -440Z" fill="#6E9A5B" ${GS}/><path d="M0 -450 V-292" stroke="#4E7A3E" stroke-width="4"/>${[-410, -370, -330].map((y) => `<circle cx="0" cy="${y}" r="5" fill="#E8C060"/>`).join("")}
  ${tangan === "daun" ? `<path d="M-66 -420 Q-150 -470 -150 -636" fill="none" stroke="#5B4A3E" stroke-width="40" stroke-linecap="round"/><path d="M-66 -420 Q-150 -470 -150 -636" fill="none" stroke="#6E9A5B" stroke-width="32" stroke-linecap="round"/><circle cx="-150" cy="-650" r="19" fill="${k}" ${GS}/><path d="M66 -420 Q150 -470 150 -636" fill="none" stroke="#5B4A3E" stroke-width="40" stroke-linecap="round"/><path d="M66 -420 Q150 -470 150 -636" fill="none" stroke="#6E9A5B" stroke-width="32" stroke-linecap="round"/><circle cx="150" cy="-650" r="19" fill="${k}" ${GS}/>` : ""}
  <path d="M-86 -500 Q-90 -600 0 -612 Q90 -600 86 -500 Q96 -420 60 -400 L-60 -400 Q-96 -420 -86 -500Z" fill="#B9A6C9" ${GS}/>
  <ellipse cx="0" cy="-506" rx="52" ry="58" fill="${k}" ${GS}/><path d="M-62 -520 Q-60 -590 0 -594 Q60 -590 62 -520 Q30 -560 0 -558 Q-30 -560 -62 -520Z" fill="#B9A6C9" ${GS}/>
  <path d="M-34 -510 q12 -10 24 0 M10 -510 q12 -10 24 0" fill="none" ${GS}/><path d="M-36 -520 l-8 -4 M36 -520 l8 -4" ${GS} stroke-width="3"/><path d="M-14 -478 q14 12 28 0" fill="none" ${GS}/><path d="M-30 -490 q-6 6 -2 12 M30 -490 q6 6 2 12" ${GS} stroke-width="2" fill="none"/><ellipse cx="-32" cy="-486" rx="10" ry="6" fill="#E8907A" opacity=".5"/><ellipse cx="32" cy="-486" rx="10" ry="6" fill="#E8907A" opacity=".5"/></g>`;
}
const DAUN = `<g transform="translate(0 -640)"><g class="daun"><path d="M-300 30 C-220 -150 220 -150 300 30 C200 -20 -200 -20 -300 30Z" fill="${P.hijau}" ${GS}/>${[...Array(9)].map((_, i) => `<path d="M${-240 + i * 60} ${-60 + Math.abs(i - 4) * 14} L${-260 + i * 64} 24" stroke="#4E7A3E" stroke-width="4"/>`).join("")}<path d="M-290 26 Q0 -110 290 26" stroke="#4E7A3E" stroke-width="7" fill="none"/></g></g>`;
const genangan = (x, w) => `<ellipse cx="${x}" cy="1500" rx="${w}" ry="20" fill="#C9D3E0" opacity=".7"/>`;

export const adegan = {
  // Gerbang sekolah: papan nama, dua pintu hijau, teman-teman pulang, tokoh utama menutup kepala dengan tas.
  sekolah(ctx, a, g) {
    const s = lukisan(g, `<rect x="80" y="600" width="920" height="840" fill="#E9E3D2" stroke="#6B5B4E" stroke-width="3"/><rect x="60" y="560" width="960" height="60" fill="#B5584A" stroke="#6B5B4E" stroke-width="3"/>${[160, 340, 700, 880].map((x) => `<rect x="${x - 50}" y="640" width="100" height="60" fill="#B8CBD6" stroke="#6B5B4E" stroke-width="3"/>`).join("")}<rect x="300" y="730" width="480" height="80" fill="#F7F3E6" stroke="#6B5B4E" stroke-width="3"/><text x="540" y="784" font-family="EB Garamond" font-style="italic" font-size="44" text-anchor="middle" fill="#557">SD Inpres Kemuning</text>${[200, 760].map((x) => `<rect x="${x}" y="990" width="120" height="450" fill="#7C9A7A" stroke="#6B5B4E" stroke-width="3"/>${[...Array(5)].map((_, i) => `<path d="M${x + 20 + i * 20} 1000 v430" stroke="#5E7A5C" stroke-width="5"/>`).join("")}`).join("")}${genangan(300, 120)}${genangan(800, 90)}
      <g transform="translate(400 1450) scale(.7)"><g class="t1">${anakSD({ rok: false, kuncir: false, eks: "senyum", lengan: "tas", kulit: "#E0AE86" })}${TAS}</g></g><g transform="translate(690 1450) scale(.7)"><g class="t2">${anakSD({ eks: "tawa", lengan: "lambai" })}</g></g>
      <g transform="translate(200 1500) scale(.95)"><g class="t1">${anakSD({ rok: false, kuncir: false, eks: "tawa", lengan: "lambai" })}</g></g><g transform="translate(880 1500) scale(.95)"><g class="t2">${anakSD({ eks: "tawa", lengan: "turun", kulit: "#E0AE86" })}</g></g>
      <g transform="translate(540 1600) scale(1.15)"><g class="ank">${anakSD({ eks: "senyum", lengan: "tas" })}${TAS}</g></g>`);
    hidup(ctx.tl, s.querySelector(".isi .ank"), a.t0, a.t1, "napas", { per: 1.2 });
    ctx.tl.fromTo(s.querySelectorAll(".t1, .t2"), { x: 0 }, { x: (i) => (i % 2 ? 200 : -200), duration: a.dur, ease: "none", immediateRender: false }, a.t0);
    ctx.tl.fromTo(g, { scale: 1 }, { scale: 1.06, transformOrigin: "50% 60%", duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
  },
  // Sendirian di gerbang (close-up), sedih.
  sendiri(ctx, a, g) {
    const s = lukisan(g, `<rect x="0" y="700" width="1080" height="740" fill="#E9E3D2"/><rect x="40" y="760" width="200" height="680" fill="#7C9A7A" stroke="#6B5B4E" stroke-width="3"/><rect x="840" y="760" width="200" height="680" fill="#7C9A7A" stroke="#6B5B4E" stroke-width="3"/>${genangan(540, 260)}<g transform="translate(540 1900) scale(2.3)"><g class="ank">${anakSD({ eks: "sedih", lengan: "tas" })}${TAS}</g></g>`, { y0: 1500 });
    ctx.tl.fromTo(g, { scale: 1.08 }, { scale: 1, transformOrigin: "50% 40%", duration: a.dur, ease: "sine.out", immediateRender: false }, a.t0);
  },
  lari(ctx, a, g) {
    const s = lukisan(g, `<g class="rmh">${rumahDeret()}${rumahDeret().replace(/x="(\d+)/g, (m, x) => `x="${+x + 1040}`)}<g transform="translate(980 1440)"><path d="M0 0 V-620 q0 -30 40 -30 h40" fill="none" stroke="#5B5B66" stroke-width="12"/><ellipse cx="90" cy="-640" rx="30" ry="14" fill="#F4E09A"/></g></g>${genangan(300, 140)}${genangan(780, 110)}<g transform="translate(540 1540) scale(1.35)"><g class="ank">${anakSD({ eks: "kaget", lengan: "tas" })}${TAS}</g></g>`);
    const tl = ctx.tl;
    s.querySelectorAll(".rmh").forEach((r) => tl.fromTo(r, { x: 0 }, { x: -700, duration: a.dur, ease: "none", immediateRender: false }, a.t0));
    s.querySelectorAll(".ank").forEach((k) => { for (let t = a.t0, n = 0; t < a.t1; t += 0.18, n++) tl.set(k, { y: n % 2 ? -14 : 0, rotation: n % 2 ? 2 : -2, svgOrigin: "0 0" }, t); });
  },
  daun(ctx, a, g) {
    const s = lukisan(g, `${rumahDeret()}<g transform="translate(980 1440)"><path d="M0 0 V-620 q0 -30 40 -30 h40" fill="none" stroke="#5B5B66" stroke-width="12"/><ellipse cx="90" cy="-640" rx="30" ry="14" fill="#F4E09A"/></g>${genangan(540, 300)}<g transform="translate(400 1560) scale(1.3)"><g class="ank">${anakSD({ eks: "tawa", lengan: "peluk" })}</g></g><g transform="translate(660 1560) scale(1.3)"><g class="nenek">${nenek({ tangan: "daun" })}${DAUN}</g></g><g transform="translate(250 1580) rotate(-10)"><rect x="-110" y="-46" width="220" height="92" rx="16" fill="#4D78A8" ${GS}/></g>`);
    const tl = ctx.tl;
    s.querySelectorAll(".daun").forEach((d) => tl.fromTo(d, { y: -300, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power2.out", immediateRender: false }, a.t0 + 0.2));
    tl.to(ctx.hujan, { opacity: 0.4, duration: 1 }, a.t0 + 0.5);
    tl.fromTo(g, { scale: 1 }, { scale: 1.05, transformOrigin: "50% 60%", duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
  },
  cta(ctx, a, g) {
    lukisan(g, `${rumahDeret()}<g transform="translate(650 1560) scale(1.2)">${nenek({ tangan: "daun" })}${DAUN}</g><g transform="translate(330 1560) scale(1.1)">${anakSD({ eks: "tawa", lengan: "lambai" })}</g>`);
    const k = kartuKertas(g, "top:360px;left:130px;right:130px;padding:40px;text-align:center;font:italic 600 64px/1.2 'EB Garamond';color:#1E1A16", `Mau bikin video kayak gini?<div style="font:700 38px 'EB Garamond';color:${P.merah};margin-top:14px">Komen MAU</div>`).parentNode;
    masuk(ctx.tl, k, a.t0 + 0.2, "pudar", { dur: 0.6 });
  },
};
adegan.default = adegan.sekolah;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "sekolah", teks: "Bel pulang. Hujan langsung deras.", dur: 3.0 },
    { pakai: "sendiri", teks: "Satu per satu dijemput. Tinggal Sari.", dur: 2.8 },
    { pakai: "lari", teks: "Ya sudah... lari saja!", dur: 2.8 },
    { pakai: "daun", teks: "Nenek datang membawa daun pisang. Cukup untuk berdua.", dur: 3.6 },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.4 },
  ],
};
