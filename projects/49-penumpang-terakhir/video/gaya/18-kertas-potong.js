// 18 · Kertas Potong Berlapis — diorama kertas: tiap lapis punya bayangan lembut, tepi sedikit tak rata,
// parallax per lapis, kartu teks kertas tempel. Warna laut biru-toska kalem + krem + pasir.
// Contoh: tukik menetas di pantai malam, menghindari kepiting, dibawa ombak, sampai terumbu karang, lalu pulang dewasa.
import { h, kanvas, kata, masuk, hidup } from "../lib/core.js";
import { pasangDefs, defs, butir, kertas } from "../lib/tekstur.js";

export const info = {
  nama: "Kertas Potong Berlapis",
  palet: { laut: ["#ABC9C6", "#8BA6A3", "#4B6B72", "#304750", "#1C3942", "#152B32"], krem: "#F4EBDC", jingga: "#E88A5A", kulit: "#E9B98F" },
  font: ["Caveat 700 (kartu teks 56px)"],
};
const P = info.palet;

export function setup(ctx) {
  pasangDefs(ctx);
  defs(ctx, `<filter id="lapis" x="-10%" y="-10%" width="120%" height="130%"><feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="6"/><feDisplacementMap in="SourceGraphic" scale="4" result="d"/><feDropShadow in="d" dx="0" dy="12" stdDeviation="9" flood-color="#0b1d22" flood-opacity=".45"/></filter>
  <filter id="serat-kertas"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="2"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .12 0"/><feComposite in2="SourceGraphic" operator="in"/><feBlend in2="SourceGraphic" mode="multiply"/></filter>`);
  ctx.lapis("dasar", 0, `background:${P.laut[5]}`);
  h("div", { style: `position:absolute;bottom:200px;left:50%;transform:translateX(-50%);font:700 22px Caveat;color:${P.krem};background:rgba(0,0,0,.25);padding:2px 14px;border-radius:6px`, text: ctx.N.merek || "MotionStyle" }, ctx.lapis("merek", 60));
  ctx.teksL = ctx.lapis("teks", 50);
  const tek = kertas(ctx, { warna: "transparent", serat: 0.25, tepi: 0.3, z: 70 });
  tek.style.mixBlendMode = "multiply";
  butir(ctx, { opacity: 0.12 });
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:${a.teksY || 230}px;left:50%;transform:translateX(-50%) rotate(${a.miring ?? -1.5}deg);max-width:880px;background:${P.krem};padding:22px 48px;text-align:center;font:700 68px/1.12 Caveat;color:#2C3A3E;box-shadow:0 10px 18px rgba(0,0,0,.35);filter:url(#robek)` }, ctx.teksL);
  ctx.tl.fromTo(b, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.4, immediateRender: false }, a.t0);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "muncul" });
}
export function transisi(ctx, prev, a) {
  ctx.tl.fromTo(a.g, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", immediateRender: false }, a.t0);
}

// ---------- primitif ----------
// Lapis ombak: y dasar, warna, amplitudo; class .ob untuk parallax/naik-turun.
export function ombak(y, warna, amp = 40, n = 6, fase = 0) {
  let d = `M-200 ${y}`;
  for (let i = 0; i <= n; i++) d += ` Q${-200 + (i + 0.5) * (1480 / n)} ${y + (i % 2 ? amp : -amp) + fase} ${-200 + (i + 1) * (1480 / n)} ${y}`;
  return `<g class="ob"><path d="${d} V2100 H-200Z" fill="${warna}" filter="url(#lapis)"/></g>`;
}
// Diorama: ombak bertingkat + isi di antara lapis (isi[i] diletakkan sebelum lapis i).
export function diorama(g, isi = {}, { mulai = 900, jarak = 170 } = {}) {
  const s = kanvas(g);
  let m = `<rect width="1080" height="1920" fill="${isi.langit || P.laut[0]}"/>${isi.jauh || ""}`;
  P.laut.slice(1).forEach((c, i) => { m += (isi[i] || "") + ombak(mulai + i * jarak, c, 40 - i * 4, 6 - (i % 2), i * 6); });
  s.innerHTML = m;
  return s;
}
export function goyangOmbak(tl, s, a) {
  s.querySelectorAll(".ob").forEach((o, i) => { const d = 1.4 + i * 0.3; for (let t = a.t0, n = 0; t < a.t1; t += d, n++) tl.to(o, { x: (n % 2 ? 1 : -1) * (30 + i * 12), y: n % 2 ? 8 : -8, duration: d, ease: "sine.inOut" }, t); });
}
// Tukik / penyu kertas tampak samping menghadap kanan: tempurung berpola sisik, kepala bermata, sirip depan (.sd) & belakang (.sb).
export function penyu(sk = 1, o = {}) {
  const T = o.warna || "#6E8F5A", T2 = o.warna2 || "#A3BF7E", K = o.kulit || "#B9C98E";
  const sisik = [[-30, -6], [0, -14], [30, -6], [-16, 12], [16, 12]].map(([x, y]) => `<path d="M${x - 14} ${y} l7 -12 h14 l7 12 l-7 12 h-14z" fill="${T2}" opacity=".85"/>`).join("");
  return `<g class="pny" transform="scale(${sk})" filter="url(#lapis)"><g class="sb"><path d="M-40 18 q-40 10 -54 34 q30 4 58 -16z" fill="${K}"/></g>
    <path d="M58 -2 q28 -18 52 -4 q10 14 -6 24 q-24 8 -48 -4z" fill="${K}"/><circle cx="96" cy="-4" r="5" fill="#1B2A22"/><circle cx="98" cy="-6" r="1.6" fill="#fff"/><path d="M94 12 q8 2 12 -2" stroke="#4A5A3A" stroke-width="2.5" fill="none"/>
    <path d="M-64 14 C-60 -40 50 -44 66 10 C40 26 -40 28 -64 14Z" fill="${T}"/>${sisik}<path d="M-64 14 C-40 26 40 26 66 10 L62 18 C40 32 -40 32 -66 20Z" fill="#E2D6A8"/>
    <g class="sd"><path d="M22 18 q30 30 70 32 q-16 -26 -50 -40z" fill="${K}"/></g></g>`;
}
// Kepiting kertas: badan, mata bertangkai, capit (.capit), kaki.
export function kepiting(sk = 1) {
  const kaki = [-1, 1].map((s) => [0, 1, 2].map((i) => `<path d="M${s * 40} ${6 + i * 8} q${s * 30} ${-6 + i * 4} ${s * 44} ${18 + i * 6}" stroke="#C2502E" stroke-width="7" fill="none" stroke-linecap="round"/>`).join("")).join("");
  return `<g transform="scale(${sk})" filter="url(#lapis)">${kaki}<ellipse rx="52" ry="32" fill="#D9603B"/><path d="M-40 -6 q40 -22 80 0" stroke="#F08A5E" stroke-width="5" fill="none" opacity=".8"/>
    ${[-1, 1].map((s) => `<path d="M${s * 16} -26 v-22" stroke="#C2502E" stroke-width="6"/><circle cx="${s * 16}" cy="-52" r="9" fill="#F4EBDC"/><circle cx="${s * 16 + s * 2}" cy="-52" r="4.5" fill="#111"/><g class="capit"><path d="M${s * 46} -10 q${s * 30} -40 ${s * 56} -30 q${s * 4} 20 ${s * -14} 26 q${s * 10} 8 ${s * 18} 2 q${s * -10} 30 ${s * -46} 10z" fill="#E06A42"/></g>`).join("")}</g>`;
}
const bintang = (n, y1 = 900) => [...Array(n)].map((_, i) => `<circle cx="${(i * 197) % 1080}" cy="${(i * 131) % y1}" r="${1.5 + (i % 3)}" fill="#F4EBDC" opacity="${0.4 + (i % 4) * 0.15}"/>`).join("");
const bulan = (x, y, r) => `<g filter="url(#lapis)"><circle cx="${x}" cy="${y}" r="${r * 1.5}" fill="#F4EBDC" opacity=".08"/><circle cx="${x}" cy="${y}" r="${r}" fill="#F2E6C8"/>${[[-0.3, -0.2, 0.18], [0.25, 0.15, 0.12], [-0.05, 0.35, 0.09]].map(([a, b, c]) => `<circle cx="${x + a * r}" cy="${y + b * r}" r="${c * r}" fill="#E2D2AE"/>`).join("")}</g>`;
// Bukit pasir berlapis (tiga lapis, tepi bergelombang) + rumput pantai kertas.
const pasir = (y, c, amp, seed) => { let d = `M-100 ${y}`; for (let i = 0; i <= 6; i++) d += ` Q${-100 + (i + 0.5) * 213} ${y + ((i + seed) % 2 ? -amp : amp * 0.4)} ${-100 + (i + 1) * 213} ${y}`; return `<path d="${d} V2000 H-100Z" fill="${c}" filter="url(#lapis)"/>`; };
const rumput = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#lapis)">${[-30, -12, 6, 22, 36].map((a, i) => `<path d="M0 0 q${a * 0.6} ${-60 - i * 8} ${a * 1.6} ${-110 - (i % 2) * 30} q${-a * 0.4} ${50} ${-a * 0.9 + 6} 110z" fill="${i % 2 ? "#7E8F5A" : "#9AA86A"}"/>`).join("")}</g>`;
const laut = (y0) => [0, 1, 2].map((i) => ombak(y0 + i * 70, ["#2E4C5C", "#284352", "#213A47"][i], 18 - i * 3, 8, i * 5)).join("");
// Karang: bercabang, otak, kipas laut, rumput laut.
const karangCabang = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#lapis)"><path d="M0 0 C-6 -60 -40 -90 -60 -150 M0 0 C4 -70 20 -120 10 -190 M0 -80 C30 -110 60 -120 70 -170 M-30 -100 C-60 -110 -80 -140 -90 -170" stroke="${c}" stroke-width="22" fill="none" stroke-linecap="round"/></g>`;
const karangOtak = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#lapis)"><path d="M-90 0 a90 70 0 0 1 180 0z" fill="${c}"/>${[0, 1, 2, 3].map((i) => `<path d="M${-70 + i * 10} ${-10 - i * 12} q${30} -20 ${60 - i * 6} 0 t${60 - i * 6} 0" stroke="#fff" stroke-opacity=".3" stroke-width="5" fill="none"/>`).join("")}</g>`;
const kipas = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" filter="url(#lapis)"><path d="M0 0 C-80 -40 -120 -160 -60 -220 C-20 -250 40 -250 70 -210 C120 -150 80 -40 0 0Z" fill="${c}"/>${[...Array(7)].map((_, i) => `<path d="M0 0 L${-70 + i * 22} ${-200 + Math.abs(i - 3) * 10}" stroke="#000" stroke-opacity=".15" stroke-width="4"/>`).join("")}</g>`;
const ikan = (x, y, c, s = 1, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><g class="ikn" filter="url(#lapis)"><path d="M-26 0 q26 -18 52 0 q-26 18 -52 0z M26 0 l16 -12 v24z" fill="${c}"/><circle cx="-14" cy="-3" r="3" fill="#1B2A22"/></g></g>`;

export const adegan = {
  // Pantai malam: bulan, bintang, laut berlapis, bukit pasir + rumput; telur di sarang, tukik menyembul.
  pantai(ctx, a, g) {
    const s = kanvas(g);
    const telur = [[-60, 10], [0, 18], [56, 8], [-30, -14], [30, -12]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="30" ry="36" fill="#F4EBDC" filter="url(#lapis)"/>${i === 1 ? `<path d="M-26 ${y - 6} l12 -10 l8 10 l10 -12 l8 10" stroke="#B8A27A" stroke-width="4" fill="none"/>` : ""}`).join("");
    s.innerHTML = `<defs><linearGradient id="lgt${a.i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16293A"/><stop offset="1" stop-color="#3E5B6C"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#lgt${a.i})"/>${bintang(40)}${bulan(760, 470, 120)}
      <path d="M700 900 L820 900 L900 1200 L620 1200Z" fill="#F2E6C8" opacity=".1"/>${laut(900)}
      ${pasir(1150, "#B8956A", 50, 0)}${rumput(120, 1210, 1.3)}${rumput(930, 1180, 1.1)}${pasir(1330, "#C9A77A", 60, 1)}${rumput(860, 1400, 1.5)}${pasir(1560, "#D8B98A", 40, 0)}
      <g transform="translate(540 1560) scale(2.1)"><ellipse rx="160" ry="44" fill="#9E7E54" filter="url(#lapis)"/>${telur}<g transform="translate(0 -40)"><g class="tk">${penyu(0.9)}</g></g></g>`;
    const tl = ctx.tl, tk = s.querySelector(".tk");
    tl.fromTo(tk, { y: 70, scale: 0.5, svgOrigin: "0 0" }, { y: 0, scale: 1, svgOrigin: "0 0", duration: 0.8, ease: "back.out(2)", immediateRender: false }, a.t0 + 0.5);
    for (let t = a.t0 + 1.4, n = 0; t < a.t1; t += 0.4, n++) tl.to(tk, { rotation: n % 2 ? 4 : -4, svgOrigin: "0 20", duration: 0.4, ease: "sine.inOut" }, t);
    goyangOmbak(tl, s, a);
  },
  // Tukik merangkak menuju laut, jejak tertinggal, kepiting mengintip dari lubang lalu mencapit.
  jalan(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<rect width="1080" height="1920" fill="#22384A"/>${bintang(24, 600)}${bulan(220, 380, 80)}${laut(700)}
      ${pasir(1000, "#C9A77A", 40, 1)}${rumput(980, 1060, 1.2)}<g class="jejak">${[...Array(14)].map((_, i) => `<g opacity="0" class="jk"><ellipse cx="${120 + i * 46}" cy="${1430 - i * 22 + (i % 2) * 18}" rx="9" ry="5" fill="#A88A5E"/></g>`).join("")}</g>
      ${pasir(1700, "#D8B98A", 30, 0)}<g transform="translate(820 1250)"><ellipse rx="110" ry="34" fill="#6E5638"/><g class="kpt">${kepiting(1.9)}</g><ellipse cy="46" rx="140" ry="50" fill="#C9A77A"/></g>
      <g transform="translate(120 1560)"><g class="tk2">${penyu(2.3)}</g></g>`;
    const tl = ctx.tl, tk = s.querySelector(".tk2");
    tl.fromTo(tk, { x: 0, y: 0 }, { x: 420, y: -200, duration: a.dur, ease: "none", immediateRender: false }, a.t0);
    for (let t = a.t0, n = 0; t < a.t1; t += 0.25, n++) { tl.to(tk.querySelector(".sd"), { rotation: n % 2 ? 22 : -18, svgOrigin: "22 18", duration: 0.25 }, t); tl.to(tk.querySelector(".sb"), { rotation: n % 2 ? -16 : 14, svgOrigin: "-40 18", duration: 0.25 }, t); }
    s.querySelectorAll(".jk").forEach((j, i) => tl.to(j, { opacity: 0.8, duration: 0.1 }, a.t0 + (i / 14) * a.dur));
    const kp = s.querySelector(".kpt");
    tl.fromTo(kp, { y: 80 }, { y: -40, duration: 0.5, ease: "back.out(2)", immediateRender: false }, a.t0 + 0.8);
    s.querySelectorAll(".capit").forEach((c, i) => { for (let t = a.t0 + 1.4, n = 0; t < a.t1; t += 0.22, n++) tl.to(c, { rotation: (n % 2 ? 14 : -6) * (i ? -1 : 1), svgOrigin: `${i ? 46 : -46} -10`, duration: 0.22 }, t); });
  },
  // Ombak datang menelan tukik; buih bulat; tukik terangkat lalu meluncur ke air.
  ombak(ctx, a, g) {
    const s = diorama(g, { langit: "#2E4C5C", jauh: `${bintang(20, 500)}${bulan(800, 340, 70)}`, 2: `<g transform="translate(500 1060)"><g class="tk3">${penyu(2.4)}</g></g><g class="buih">${[...Array(16)].map((_, i) => `<circle cx="${80 + i * 62}" cy="${980 + (i % 3) * 30}" r="${18 + (i % 4) * 6}" fill="#F4EBDC" opacity=".9" filter="url(#lapis)"/>`).join("")}</g>` }, { mulai: 760, jarak: 190 });
    goyangOmbak(ctx.tl, s, a);
    const tl = ctx.tl;
    tl.fromTo(s.querySelector(".tk3"), { y: 120, rotation: 0 }, { y: -80, rotation: -14, svgOrigin: "0 0", duration: a.dur * 0.6, ease: "power2.out", immediateRender: false }, a.t0);
    tl.to(s.querySelector(".tk3"), { y: 180, x: 160, rotation: 20, svgOrigin: "0 0", duration: a.dur * 0.4, ease: "power2.in" }, a.t0 + a.dur * 0.6);
    tl.fromTo(s.querySelector(".buih"), { x: -120, opacity: 0.4 }, { x: 80, opacity: 1, duration: a.dur, ease: "none", immediateRender: false }, a.t0);
  },
  // Bawah laut: sinar cahaya, terumbu karang berlapis, kawanan ikan, ubur-ubur; tukik berenang melintas.
  karang(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<defs><linearGradient id="lkr${a.i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FD0C8"/><stop offset="1" stop-color="#3E7A84"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#lkr${a.i})"/>
      ${[0, 1, 2, 3].map((i) => `<path d="M${200 + i * 220} 0 L${80 + i * 260} 1920 L${180 + i * 260} 1920 L${280 + i * 220} 0Z" fill="#fff" opacity=".07"/>`).join("")}
      <path d="M-50 1300 Q200 1230 400 1290 T800 1270 T1130 1300 V1920 H-50Z" fill="#4E8A8E" filter="url(#lapis)"/>${karangCabang(140, 1330, "#7FA6B8", 1.1)}${kipas(900, 1330, "#8E7FB0", 1.1)}
      <g class="kawanan">${[...Array(12)].map((_, i) => ikan(560 + Math.cos(i * 0.9) * (60 + (i % 3) * 40), 760 + Math.sin(i * 0.9) * (40 + (i % 4) * 22), "#E8935A", 0.9, 180)).join("")}</g>
      <g transform="translate(860 520)"><g class="ubur" filter="url(#lapis)"><path d="M-46 0 a46 40 0 0 1 92 0z" fill="#E8935A"/><path d="M-30 0 q-8 50 6 100 M0 0 q8 50 -6 100 M28 0 q-8 50 6 100" stroke="#E8935A" stroke-width="6" fill="none"/></g></g>
      <g class="tk4">${penyu(2.6)}</g>
      <path d="M-50 1500 Q260 1430 540 1490 T1130 1470 V1920 H-50Z" fill="#2F6A70" filter="url(#lapis)"/>${karangCabang(300, 1560, "#E58A7A", 1.3)}${karangOtak(560, 1600, "#E8B85A", 1.2)}${karangCabang(820, 1580, "#F0A46A", 1.1)}${kipas(120, 1640, "#C96A8A", 0.9)}
      ${[60, 980, 700].map((x, i) => `<path d="M${x} 1920 C${x - 40} 1760 ${x + 40} 1640 ${x} ${1480 - i * 40}" stroke="#2C5A44" stroke-width="20" fill="none" stroke-linecap="round" filter="url(#lapis)"/>`).join("")}
      <path d="M-50 1760 Q300 1700 600 1750 T1130 1740 V1920 H-50Z" fill="#1F4A52" filter="url(#lapis)"/>`;
    const tl = ctx.tl, tk = s.querySelector(".tk4");
    tl.fromTo(tk, { x: -100, y: 1060 }, { x: 640, y: 940, duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
    for (let t = a.t0, n = 0; t < a.t1; t += 0.4, n++) { tl.to(tk.querySelector(".sd"), { rotation: n % 2 ? 30 : -24, svgOrigin: "22 18", duration: 0.4, ease: "sine.inOut" }, t); tl.to(tk.querySelector(".sb"), { rotation: n % 2 ? -14 : 12, svgOrigin: "-40 18", duration: 0.4, ease: "sine.inOut" }, t); }
    tl.fromTo(s.querySelector(".kawanan"), { rotation: 0 }, { rotation: 18, svgOrigin: "560 760", duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
    hidup(tl, s.querySelector(".ubur"), a.t0, a.t1, "melayang", { per: 1.4, amp: 6 });
  },
  // Bertahun kemudian: penyu dewasa merangkak naik ke pantai yang sama, di bawah bulan.
  pulang(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<defs><linearGradient id="lpl${a.i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16293A"/><stop offset="1" stop-color="#4A6676"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#lpl${a.i})"/>${bintang(40)}${bulan(540, 520, 140)}
      <path d="M470 960 L610 960 L700 1300 L380 1300Z" fill="#F2E6C8" opacity=".12"/>${laut(960)}${pasir(1250, "#B8956A", 40, 1)}${rumput(110, 1300, 1.3)}${rumput(960, 1290, 1.2)}
      <g transform="translate(480 1440)"><g class="pd">${penyu(3.6, { warna: "#5A7A4A", warna2: "#8EAE6E", kulit: "#A8BC80" })}</g></g>${pasir(1640, "#D8B98A", 40, 0)}`;
    const tl = ctx.tl, pd = s.querySelector(".pd");
    tl.fromTo(pd, { y: -120, x: 0, scale: 0.75, svgOrigin: "0 0" }, { y: 60, scale: 1, svgOrigin: "0 0", duration: a.dur, ease: "sine.out", immediateRender: false }, a.t0);
    for (let t = a.t0, n = 0; t < a.t1; t += 0.5, n++) tl.to(pd.querySelector(".sd"), { rotation: n % 2 ? 20 : -16, svgOrigin: "22 18", duration: 0.5 }, t);
    goyangOmbak(tl, s, a);
  },
  cta(ctx, a, g) {
    const sc = diorama(g, { langit: "#CFE1DC", 0: `<g transform="translate(540 1320)"><g class="kpl" filter="url(#lapis)"><path d="M-40 40 q0 -70 40 -80 q50 0 52 60 q0 30 -20 40z" fill="#A3BF7E"/><circle cx="24" cy="-10" r="7" fill="#1B2A22"/></g></g>` }, { mulai: 1300, jarak: 110 });
    goyangOmbak(ctx.tl, sc, a);
    ctx.tl.fromTo(sc.querySelector(".kpl"), { y: 120 }, { y: 0, duration: 0.8, ease: "back.out(1.6)", immediateRender: false }, a.t0 + 0.6);
    const k = h("div", { style: `position:absolute;top:640px;left:140px;right:140px;background:${P.krem};padding:40px;text-align:center;font:700 70px/1.1 Caveat;color:#2C3A3E;box-shadow:0 14px 24px rgba(0,0,0,.35);filter:url(#robek);transform:rotate(-2deg)`, html: `Mau bikin video kayak gini?<div style="font-size:50px;color:${P.jingga}">Komen MAU</div>` }, g);
    masuk(ctx.tl, k, a.t0 + 0.2, "jatuh", { dur: 0.7 });
  },
};
adegan.default = adegan.pantai;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "pantai", teks: "Malam itu, sebutir telur *menetas*.", dur: 3.0 },
    { pakai: "jalan", teks: "Laut masih jauh... dan ada *kepiting*.", dur: 3.2 },
    { pakai: "ombak", teks: "Satu ombak, dan ia *berenang*.", dur: 2.8 },
    { pakai: "karang", teks: "Rumah barunya: *terumbu karang*.", dur: 3.2 },
    { pakai: "pulang", teks: "Kelak, ia pulang ke *pantai ini*.", dur: 3.0 },
  ],
};
