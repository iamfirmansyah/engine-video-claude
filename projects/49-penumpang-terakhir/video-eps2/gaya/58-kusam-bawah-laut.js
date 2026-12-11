// 58 · Kartun 2D Kusam Bawah Laut (dunia alternatif tenang-misterius) — luar air biru-teal
// kusam (sinar miring, kabut kedalaman berlapis, partikel), dalam ruangan sepia hangat (dinding tabung berusuk, lampu
// gantung), kartu diagram garis cokelat di kertas krem, papan ukir & jam kedalaman, grade desaturasi 28% + vinyet berat
// + butir. Tokoh & set dari gaya/kita/h.js (H.sea/surface/fog/hull/kid/grandpa/room/plaque/paper/gauge/...).
import { h, kanvas, kata, masuk, gambar, muatSkrip } from "../lib/core.js";

export const info = {
  nama: "Kartun Kusam Bawah Laut",
  palet: { laut1: "#5d9fae", laut2: "#0f2f42", sepia: "#8b7152", ink: "#2a231d", krem: "#efe4cb", kertas: "#e9dfc8", tembaga: "#f4c46c", bata: "#ef7a62", kuningan: "#b98d43" },
  font: ["Oswald 600 (caption 74px krem bertepi gelap)", "Oswald stensil (papan ukir, pil)"],
};
const P = info.palet;

export async function setup(ctx) {
  await muatSkrip("gaya/kita/h.js");
  ctx.lapis("latar", 0, `background:${P.laut2}`);
  ctx.lapis("desat", 40, "background:#7a7a7a;opacity:.28;mix-blend-mode:saturation");
  ctx.lapis("vinyet", 41, "background:radial-gradient(ellipse 75% 62% at 50% 46%,rgba(4,12,16,0) 42%,rgba(4,12,16,.62) 100%)");
  const gr = h("div", { style: `position:absolute;inset:-60px;opacity:.07;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.85' numOctaves='2' seed='7'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E")` }, ctx.lapis("butir", 42));
  for (let i = 0; i < ctx.total * 12; i++) ctx.tl.set(gr, { x: ((i * 37) % 50) - 25, y: ((i * 53) % 50) - 25 }, i / 12);
  ctx.cap = ctx.lapis("cap", 50);
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;left:70px;right:70px;top:${a.capY || 1330}px;text-align:center;font:600 74px/1.08 Oswald;letter-spacing:.05em;color:#f3ead3;-webkit-text-stroke:7px rgba(22,28,30,.72);paint-order:stroke fill;text-transform:uppercase` }, ctx.cap);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "naik", sorot: a.bahaya ? P.bata : P.tembaga });
}
export function transisi(ctx, prev, a) {
  ctx.tl.fromTo(a.g, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.inOut", immediateRender: false }, a.t0);
}
// Pil stensil di atas (info diegetik).
export function pil(g, teks, top = 200) {
  return h("div", { style: `position:absolute;top:${top}px;left:50%;transform:translateX(-50%);white-space:nowrap;font:600 32px Oswald;letter-spacing:.14em;color:${P.krem};background:rgba(16,34,44,.62);border:3px solid rgba(239,228,203,.5);border-radius:40px;padding:10px 30px`, text: teks }, g);
}
const salju = (s, tl, a, sel) => tl.fromTo(s.querySelector(sel), { y: 0 }, { y: 160, duration: a.dur, ease: "none", immediateRender: false }, a.t0);

export const adegan = {
  // Kota lambung kapal di bawah laut: lapisan jauh-dekat berparalaks, kawanan ikan, salju laut, anak berenang.
  laut(ctx, a, g) {
    const p = "lt" + a.i, tl = ctx.tl, H = window.H;
    const cam = h("div", { style: "position:absolute;inset:0" }, g);
    const s = kanvas(cam);
    let jauh = `<g class="l3">`; for (let i = 0; i < 7; i++) jauh += H.hull(-300 + i * 330, 760 + (i % 3) * 90, 280, 34, { p, color: "#3e7486", shade: "#33616f", lit: 0.6, sw: 2 }); jauh += `</g>`;
    let tengah = `<g class="l2">`; for (let i = 0; i < 4; i++) tengah += H.hull(-260 + i * 520, 1080 + (i % 2) * 120, 440, 58, { p, color: "#4a7f91", shade: "#386a7b", lit: 0.9 }); tengah += `</g>`;
    H.reseed(21); let ikan = `<g class="ikan">`; for (let i = 0; i < 16; i++) ikan += H.fish(80 + H.rnd() * 420, 760 + H.rnd() * 260, 0.45 + H.rnd() * 0.3, "#a9c2bd", 1); ikan += `</g>`;
    s.innerHTML = H.defs(p) + H.sea(p, { seed: 41, rays: 6 }) + H.surface(60, p) + jauh + H.fog(p, 700, 0.3) + tengah + H.fog(p, 1050, 0.35) + ikan +
      `<g class="anak"><g transform="translate(600 1180) scale(0.55)">${H.kid({ id: p + "k", armL: [150, 10], armR: [-150, -10], legL: [10, 30], legR: [-10, 20], pupil: [0, 6], mouth: "smile" })}</g></g>` +
      `<g class="l1">${H.hull(-380, 1640, 1000, 130, { p, ports: 7 })}${H.hull(720, 1820, 900, 110, { p, ports: 5 })}</g>` +
      `<g class="salju">${H.snow(70, 19, [0, -200, 1080, 2100], 0.4)}</g>`;
    tl.fromTo(cam, { scale: 1.08, transformOrigin: "50% 55%" }, { scale: 1.0, duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
    [[".l3", -20], [".l2", -50], [".l1", -110]].forEach(([c, dx]) => tl.fromTo(s.querySelector(c), { x: 0 }, { x: dx, duration: a.dur, ease: "none", immediateRender: false }, a.t0));
    tl.fromTo(s.querySelector(".ikan"), { x: -80 }, { x: 260, duration: a.dur, ease: "none", immediateRender: false }, a.t0);
    tl.fromTo(s.querySelector(".anak"), { x: -120, y: 40 }, { x: 60, y: -30, duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
    salju(s, tl, a, ".salju");
    if (a.pil !== false) masuk(tl, pil(g, a.pil || "ARUS · 40.000 JIWA · 400 LAMBUNG"), a.t0 + 0.3, "pudar");
  },
  // Ruang sepia dalam lambung: kakek menunjuk ke atas, tiga ikon garis tergambar di dinding, anak menyimak.
  kamar(ctx, a, g) {
    const p = "km" + a.i, tl = ctx.tl, H = window.H, INK = P.ink;
    const cam = h("div", { style: "position:absolute;inset:0;background:" + P.sepia }, g);
    const s = kanvas(cam);
    const ic = (x, d) => `<g transform="translate(${x} 560)"><path class="ik" d="${d}" fill="none" stroke="${P.krem}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    s.innerHTML = H.defs(p) + H.room(p, { lamps: [760], floor: 1480 }) +
      `<rect x="60" y="760" width="300" height="16" fill="#5b4532" stroke="${INK}" stroke-width="4"/>` + [90, 150, 210, 270, 330].map((x, i) => `<rect x="${x - 18}" y="${700 - (i % 2) * 10}" width="36" height="${60 + (i % 2) * 10}" rx="6" fill="#9cc4b8" fill-opacity="0.6" stroke="${INK}" stroke-width="4"/>`).join("") +
      (a.ikon || ["M0 -40 A40 40 0 1 1 -0.1 -40 M0 -70 L0 -90 M0 70 L0 90 M-70 0 L-90 0 M70 0 L90 0", "M-90 0 Q0 -70 90 0 Q0 70 -90 0 Z M-26 0 A26 26 0 1 0 26 0 A26 26 0 1 0 -26 0", "M-80 20 Q-50 -20 -20 20 T40 20 T100 20 M-30 -60 L10 -10 L-20 -10 L20 50"]).map((d, i) => ic(250 + i * 290, d)).join("") +
      `<g class="kk"><g transform="translate(600 1480) scale(1.35)">${H.grandpa({ id: p + "g", armL: [128, 22], armR: [-25, -30], pupil: [0, -8] })}</g></g>` +
      `<path d="M-40 1520 L1120 1520 L1120 1960 L-40 1960 Z" fill="#6b4a2f" stroke="${INK}" stroke-width="6"/><path d="M80 1540 L1000 1540 L960 1700 L120 1700 Z" fill="${P.kertas}" stroke="${INK}" stroke-width="5"/><path d="M200 1580 C320 1600 380 1560 520 1610 C640 1650 760 1600 880 1630" fill="none" stroke="#8a7656" stroke-width="5"/>` +
      `<g class="ak"><g transform="translate(170 1960) scale(0.95)">${H.kid({ id: p + "k", pupil: [8, -10], mouth: "calm" })}</g></g>`;
    tl.fromTo(cam, { scale: 1.06 }, { scale: 1.0, duration: a.dur, ease: "sine.inOut", transformOrigin: "50% 40%", immediateRender: false }, a.t0);
    const lengan = s.querySelector(`#${p}g-armF`);
    if (lengan) tl.fromTo(lengan, { rotation: 30, svgOrigin: "-52 -390" }, { rotation: 0, svgOrigin: "-52 -390", duration: 0.6, ease: "back.out(1.6)", immediateRender: false }, a.t0 + 0.3);
    const kepala = s.querySelector(`#${p}g-head`);
    if (kepala) for (let t = 0.6; t < a.dur - 0.5; t += 1) tl.to(kepala, { rotation: (t * 10) % 2 < 1 ? -5 : 0, svgOrigin: "0 -420", duration: 0.5, ease: "sine.inOut" }, a.t0 + t);
    s.querySelectorAll(".ik").forEach((e, i) => gambar(tl, e, a.t0 + 0.6 + i * 0.5, 0.4));
    tl.fromTo(s.querySelector(".ak"), { y: 20 }, { y: 0, duration: 1.1, ease: "sine.inOut", yoyo: true, repeat: Math.ceil(a.dur / 1.1), immediateRender: false }, a.t0);
  },
  // Kartu diagram: garis cokelat di kertas krem — potongan lambung + label, tergambar.
  diagram(ctx, a, g) {
    const p = "dg" + a.i, tl = ctx.tl, H = window.H, INK = "#5a4632";
    const s = kanvas(g);
    const lbl = (x, y, t) => `<text class="lb" x="${x}" y="${y}" font-family="Oswald" font-weight="600" font-size="40" letter-spacing="3" fill="${INK}" stroke="#e9dfc8" stroke-width="14" paint-order="stroke">${t}</text>`;
    s.innerHTML = H.paper() + `<g fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
<path class="gr" d="M140 520 H940"/><path class="gr" d="M200 700 Q540 560 880 700 V1180 Q540 1330 200 1180 Z"/>${[0, 1, 2, 3, 4].map((i) => `<path class="gr" d="M${280 + i * 130} ${640 - (i === 2 ? 20 : 0)} V${1220 + (i === 2 ? 30 : 0)}"/>`).join("")}
<path class="gr" d="M200 940 H880"/><path class="gr" d="M540 520 V600" stroke-dasharray="14 14"/><path class="gr" d="M880 880 H960 M880 1060 H960"/></g>
${lbl(160, 490, a.l1 || "PERMUKAAN · 40 M")}${lbl(700, 860, a.l2 || "RUSUK BAJA")}${lbl(240, 1020, a.l3 || "RUANG TINGGAL")}${lbl(560, 1320, a.l4 || "TANGKI UDARA")}`;
    s.querySelectorAll(".gr").forEach((e, i) => gambar(tl, e, a.t0 + 0.1 + i * 0.14, 0.45));
    s.querySelectorAll(".lb").forEach((e, i) => masuk(tl, e, a.t0 + 0.8 + i * 0.25, "pudar", { dur: 0.3 }));
    tl.fromTo(s, { scale: 1.04, transformOrigin: "50% 45%" }, { scale: 1, duration: a.dur, ease: "sine.out", immediateRender: false }, a.t0);
  },
  // Jam kedalaman kuningan besar: jarum berputar turun.
  jam(ctx, a, g) {
    const p = "jm" + a.i, tl = ctx.tl, H = window.H;
    const s = kanvas(g);
    s.innerHTML = H.defs(p) + H.sea(p, { seed: 11, rays: 7 }) + H.fog(p, 1100, 0.4) + `<g class="salju">${H.snow(50, 9, [0, -200, 1080, 2100], 0.35)}</g><g transform="translate(540 820)"><g class="jm"><g transform="scale(1.6) rotate(-12)">${H.gauge()}</g></g></g>`;
    const jarum = s.querySelector("[id$='needle'],.needle,#needle");
    tl.fromTo(s.querySelector(".jm"), { scale: 0.85, rotation: -6 }, { scale: 1, rotation: 0, duration: 0.6, ease: "back.out(1.6)", immediateRender: false }, a.t0);
    if (jarum) tl.fromTo(jarum, { rotation: -60, svgOrigin: "0 0" }, { rotation: 140, svgOrigin: "0 0", duration: a.dur, ease: "power2.inOut", immediateRender: false }, a.t0);
    salju(s, tl, a, ".salju");
  },
  cta(ctx, a, g) {
    const p = "ct" + a.i, tl = ctx.tl, H = window.H;
    const cam = h("div", { style: "position:absolute;inset:0;background:" + P.sepia }, g);
    const s = kanvas(cam);
    s.innerHTML = H.defs(p) + H.room(p, { lamps: [300, 780], floor: 1560 }) +
      H.plaque(110, 420, 860, 560, [{ t: a.l1 || "KALAU KAMU", y: 170, s: 70 }, { t: a.l2 || "LAHIR DI SINI,", y: 260, s: 70 }, { t: a.l3 || "BETAH NGGAK?", y: 360, s: 84, c: P.tembaga }, { t: a.tombol || "JAWAB DI KOMEN", y: 470, s: 40, ls: 8 }]) +
      `<g transform="translate(540 1960) scale(1.3)">${H.kid({ id: p + "k", armL: [150, 20], armR: [-10, -10], pupil: [0, -12], mouth: "smile" })}</g>`;
    s.style.zIndex = 60;
    tl.fromTo(cam, { scale: 1.05 }, { scale: 1, duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
  },
};
adegan.default = adegan.laut;

export const contoh = {
  adegan: [
    { pakai: "laut", teks: "Kamu lahir *empat puluh meter* di bawah laut.", dur: 3.4 },
    { pakai: "kamar", teks: "Kakek bilang di atas itu *panas*, silau, berisik.", dur: 3.4 },
    { pakai: "diagram", teks: "Rumahmu cuma *tabung baja* berusuk.", dur: 3.2, capY: 1460 },
    { pakai: "jam", teks: "Dan jarumnya *terus turun*.", bahaya: true, dur: 2.8 },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.4 },
  ],
};
