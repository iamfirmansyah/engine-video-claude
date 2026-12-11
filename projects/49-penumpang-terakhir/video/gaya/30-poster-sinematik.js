// 30 · Poster Sinematik — poster film senja ungu: bulan raksasa, siluet kota & landmark, berkas cahaya,
// judul serif kapital emas berlapis, label kecil berspasi; tiap adegan = satu poster dengan kamera dorong.
import { h, kanvas, kata, masuk, hitung, rng } from "../lib/core.js";
import { pasangDefs, defs, butir, vinyet } from "../lib/tekstur.js";
import { bolaBumi } from "../lib/bumi.js";

export const info = {
  nama: "Poster Sinematik",
  palet: { langit1: "#11041D", langit2: "#3D1E45", langit3: "#784168", bulan: "#E0C7C0", emas: "#F2C879", emas2: "#C8954A", lampu: "#FFD27A" },
  font: ["Cinzel 700 (judul 92px, gradien emas)", "Inter 600 (label 20px spasi lebar)"],
};
const P = info.palet;

export function setup(ctx) {
  pasangDefs(ctx);
  defs(ctx, `<radialGradient id="ps-bulan" cx=".4" cy=".35"><stop offset="0" stop-color="#FFF1EA"/><stop offset=".7" stop-color="${P.bulan}"/><stop offset="1" stop-color="#B7909A"/></radialGradient><radialGradient id="ps-halo"><stop offset="0" stop-color="#FFD9E8" stop-opacity=".45"/><stop offset="1" stop-color="#FFD9E8" stop-opacity="0"/></radialGradient>`);
  ctx.lapis("langit", 0, `background:linear-gradient(180deg,${P.langit1} 0%,${P.langit2} 45%,${P.langit3} 100%)`);
  const bt = kanvas(ctx.lapis("bintang", 1)), rb = rng(37);
  bt.innerHTML = [...Array(60)].map(() => `<circle cx="${rb() * 1080}" cy="${rb() * 900}" r="${0.8 + rb() * 2.2}" fill="#FFF3E0" opacity="${0.3 + rb() * 0.6}"/>`).join("");
  bt.querySelectorAll("circle").forEach((c, k) => { for (let t = (k % 7) * 0.3; t < ctx.total; t += 1.4 + (k % 5) * 0.2) { ctx.tl.to(c, { opacity: 0.15, duration: 0.3 }, t); ctx.tl.to(c, { opacity: 0.9, duration: 0.3 }, t + 0.3); } });
  ctx.judul = ctx.lapis("judul", 50);
  vinyet(ctx, { kuat: 0.6, warna: "10,2,20" });
  butir(ctx, { opacity: 0.1, blend: "screen", bergerak: true });
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:${a.judulY || 170}px;left:60px;right:60px;text-align:center` }, ctx.judul);
  h("div", { style: `font:600 30px Inter;letter-spacing:.45em;color:#F4E6F2;opacity:.9;margin-bottom:16px`, text: (a.label || ctx.N.merek || "MOTIONSTYLE").toUpperCase() }, b);
  const k = h("div", { style: `font:700 ${(a.ukuran || 104) * 1.2}px/1.02 Cinzel;background:linear-gradient(180deg,#FFF0C8,${P.emas} 45%,${P.emas2});-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 6px 10px rgba(0,0,0,.6))` }, b);
  b.style.opacity = 0;
  ctx.tl.fromTo(b, { opacity: 0, y: -20, letterSpacing: "0.1em" }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", immediateRender: false }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(k, a, ctx.tl, { mode: "muncul" });
}
export function transisi(ctx, prev, a) {
  ctx.tl.fromTo(a.g, { opacity: 0 }, { opacity: 1, duration: 0.6, immediateRender: false }, a.t0);
}

// ---------- primitif ----------
// Kota dua lapis: gedung jauh pucat + gedung dekat beratap beragam, jendela berkisi menyala, antena.
export function kota(y = 1500, seed = 3) {
  const r = rng(seed);
  let s = "";
  for (let i = 0; i < 18; i++) { const x = i * 64 - 30, w = 50 + r() * 40, hh = 260 + r() * 380; s += `<rect x="${x}" y="${y - hh - 60}" width="${w}" height="${hh + 460}" fill="#4A2A5E" opacity=".75"/>`; if (r() < 0.3) s += `<rect x="${x + w / 2 - 2}" y="${y - hh - 120}" width="4" height="60" fill="#4A2A5E"/>`; }
  for (let i = 0; i < 14; i++) {
    const x = i * 82 - 30, w = 70 + r() * 36, hh = 200 + r() * 360, top = y - hh, atap = Math.floor(r() * 3);
    s += `<rect x="${x}" y="${top}" width="${w}" height="${hh + 400}" fill="#22102F"/>`;
    if (atap === 1) s += `<path d="M${x} ${top} L${x + w / 2} ${top - 40} L${x + w} ${top}Z" fill="#22102F"/>`;
    if (atap === 2) s += `<rect x="${x + 10}" y="${top - 26}" width="${w - 20}" height="26" fill="#22102F"/><rect x="${x + w / 2 - 2}" y="${top - 80}" width="4" height="54" fill="#22102F"/><circle cx="${x + w / 2}" cy="${top - 82}" r="4" fill="#FF6A6A"/>`;
    for (let yy = top + 18; yy < y - 20; yy += 26) for (let xx = x + 8; xx < x + w - 12; xx += 16) if (r() > 0.42) s += `<rect x="${xx}" y="${yy}" width="8" height="12" fill="${P.lampu}" opacity="${0.45 + r() * 0.55}"/>`;
  }
  return s;
}
// Pepohonan bulat siluet + pelataran bertabur lampu (perspektif).
export function taman(y = 1500) {
  const r = rng(11);
  let s = "";
  for (let i = 0; i < 22; i++) { const x = i * 52 - 20, rr = 40 + r() * 30; s += `<circle cx="${x}" cy="${y + 20 - r() * 20}" r="${rr}" fill="#1A0A24"/>`; }
  s += `<rect y="${y + 30}" width="1080" height="500" fill="#14071F"/>`;
  for (let j = 0; j < 7; j++) for (let i = 0; i < 9 + j; i++) { const yy = y + 80 + j * j * 9 + j * 20, xx = 540 + (i - (8 + j) / 2) * (60 + j * 22); s += `<circle cx="${xx}" cy="${yy}" r="${2 + j * 0.7}" fill="${P.lampu}" opacity=".8"/><circle cx="${xx}" cy="${yy}" r="${8 + j * 2}" fill="${P.lampu}" opacity=".12"/>`; }
  return s;
}
export function sinar() {
  return `<g opacity=".55">${[...Array(9)].map((_, i) => `<path d="M${560 + i * 60} 0 L${1080} ${120 + i * 70}" stroke="#F6E6FF" stroke-width="${1 + (i % 3)}" opacity="${0.3 + (i % 3) * 0.2}"/>`).join("")}</g>`;
}
export function tugu(x = 540, y = 1500, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-120 0 h240 l-30 -60 h-180z" fill="#E7D8E0"/><path d="M-26 -60 L-14 -620 H14 L26 -60Z" fill="#F0E4EA"/><path d="M-26 -60 L-14 -620 H0 L0 -60Z" fill="#CDB8C8"/><path d="M-30 -620 h60 l-10 -30 h-40z" fill="#E7D8E0"/><path d="M0 -650 q-24 -30 0 -70 q24 40 0 70z" fill="${P.emas}"/></g>`;
}
export function bulan(cx, cy, r) {
  return `<g class="bln"><circle cx="${cx}" cy="${cy}" r="${r * 1.8}" fill="url(#ps-halo)"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#ps-bulan)"/><circle cx="${cx - r * 0.3}" cy="${cy - r * 0.1}" r="${r * 0.16}" fill="#C9A9B0" opacity=".5"/><circle cx="${cx + r * 0.25}" cy="${cy + r * 0.3}" r="${r * 0.22}" fill="#C9A9B0" opacity=".45"/><circle cx="${cx + r * 0.35}" cy="${cy - r * 0.35}" r="${r * 0.1}" fill="#C9A9B0" opacity=".5"/></g>`;
}

// Cincin planet raksasa melintang di langit: pita-pita elips bergradasi + bayangan planet + kilau.
export function cincin(cy = 760, k = 1) {
  const pita = [[980, 150, 34, "#F3D9B0", 0.85], [930, 140, 22, "#C9A07A", 0.7], [880, 130, 14, "#FFF1D6", 0.9], [840, 122, 26, "#B88E6A", 0.6], [790, 112, 10, "#F6E2C2", 0.8]];
  return `<g class="cnc" transform="translate(540 ${cy}) rotate(-14) scale(${k})">${pita.map(([rx, ry, w, c, o]) => `<ellipse rx="${rx}" ry="${ry}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`).join("")}<ellipse rx="1000" ry="160" fill="none" stroke="#FFF6E4" stroke-width="2" opacity=".6"/><path d="M-200 -110 A980 150 0 0 1 200 -118" stroke="#1A0A26" stroke-width="40" fill="none" opacity=".35"/></g>`;
}
// Saturnus kecil: bola bergaris + cincin miring.
export function saturnus(cx, cy, r) {
  return `<g class="sat"><ellipse cx="${cx}" cy="${cy}" rx="${r * 2.2}" ry="${r * 0.5}" fill="none" stroke="#E9CFA4" stroke-width="${r * 0.18}" transform="rotate(-16 ${cx} ${cy})" opacity=".9"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#E2B47A"/>${[-0.5, -0.15, 0.2, 0.55].map((d) => `<path d="M${cx - r * 0.95} ${cy + d * r} Q${cx} ${cy + d * r + r * 0.08} ${cx + r * 0.95} ${cy + d * r}" stroke="#C48A4E" stroke-width="${r * 0.08}" fill="none" opacity=".7"/>`).join("")}<path d="M${cx - r * 2.1} ${cy + r * 0.5} A${r * 2.2} ${r * 0.5} 0 0 0 ${cx + r * 2.1} ${cy - r * 0.1}" fill="none" stroke="#F4DDB4" stroke-width="${r * 0.18}" transform="rotate(-16 ${cx} ${cy})"/></g>`;
}

export const adegan = {
  // Langit kota dengan cincin raksasa; bulan kecil tetap ada; garis pembanding SEKARANG | DENGAN CINCIN.
  cincin(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `${sinar()}${bulan(180, 520, 46)}${cincin(820, 1)}${kota(1480)}${taman(1480)}${tugu(540, 1640, 1.25)}`;
    const tl = ctx.tl;
    tl.fromTo(s.querySelector(".cnc"), { opacity: 0, scale: 0.6, svgOrigin: "540 820" }, { opacity: 1, scale: 1, svgOrigin: "540 820", duration: 1.4, ease: "power2.out", immediateRender: false }, a.t0 + 0.2);
    tl.fromTo(g, { scale: 1.08 }, { scale: 1, transformOrigin: "50% 80%", duration: a.dur, ease: "sine.out", immediateRender: false }, a.t0);
    const l2 = h("div", { style: `position:absolute;right:50px;top:1740px;font:700 52px Cinzel;color:${P.emas};text-shadow:0 4px 10px rgba(0,0,0,.7)`, text: "DENGAN CINCIN" }, g);
    masuk(tl, l2, a.t0 + 1.2, "bawah");
  },
  // Malam terang: cincin memantulkan cahaya matahari, langit kebiruan, bayangan orang & tugu memanjang.
  malam(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<rect width="1080" height="1920" fill="#3E4A8A" opacity=".55"/>${sinar()}${cincin(700, 1.1)}<rect width="1080" height="1920" fill="#BFD3FF" opacity=".12"/>${kota(1400, 9)}${taman(1400)}${tugu(540, 1600, 1.1)}<path d="M540 1600 L980 1860 L1000 1840Z" fill="#000" opacity=".35"/>
      <g class="org">${[[300, 1700], [720, 1720], [860, 1690]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle cy="-70" r="14" fill="#1A0A26"/><path d="M-12 -56 L-14 0 M12 -56 L14 0 M0 -56 V-20" stroke="#1A0A26" stroke-width="14" stroke-linecap="round"/><path d="M0 0 L110 60" stroke="#000" stroke-width="16" opacity=".3"/></g>`).join("")}</g>`;
    const tl = ctx.tl;
    tl.fromTo(s.querySelector(".cnc"), { rotation: -14, svgOrigin: "540 700" }, { rotation: -10, svgOrigin: "540 700", duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
    tl.fromTo(g, { scale: 1 }, { scale: 1.06, transformOrigin: "50% 60%", duration: a.dur, ease: "none", immediateRender: false }, a.t0);
  },
  // Fakta: angka besar + Saturnus + penggaris.
  tipis(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `${sinar()}<g class="sat2">${saturnus(540, 1180, 150)}</g>
      <g transform="translate(540 1560)"><rect x="-400" y="-36" width="800" height="76" rx="12" fill="#F4E6C8"/>${[...Array(5)].map((_, i) => `<path d="M${-360 + i * 180} -36 v34" stroke="#333" stroke-width="6"/><text x="${-360 + i * 180}" y="30" font-family="Inter" font-weight="700" font-size="28" text-anchor="middle">${i * 5}</text>`).join("")}${[...Array(40)].map((_, i) => `<path d="M${-360 + i * 18} -36 v14" stroke="#333" stroke-width="2"/>`).join("")}<rect class="isi" x="-360" y="-26" width="0" height="12" fill="${P.emas2}"/></g>`;
    const n = h("div", { style: `position:absolute;top:560px;left:0;right:0;text-align:center;font:700 230px Cinzel;background:linear-gradient(180deg,#FFF0C8,${P.emas} 45%,${P.emas2});-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 8px 12px rgba(0,0,0,.6))` }, g);
    hitung(ctx.tl, n, a.t0 + 0.3, 0, a.angka || 10, 1.2, { fmt: (v) => "±" + Math.round(v) + " M" });
    ctx.tl.to(s.querySelector(".isi"), { attr: { width: 360 }, duration: 1.2, ease: "power2.out" }, a.t0 + 0.3);
    ctx.tl.fromTo(s.querySelector(".sat2"), { rotation: -4, svgOrigin: "540 1180" }, { rotation: 4, svgOrigin: "540 1180", duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
  },
  // Poster utama: bulan raksasa di belakang tugu, kota, taman, sinar; a.banding: garis pembanding SEKARANG | 2× LEBIH DEKAT.
  kota(ctx, a, g) {
    const s = kanvas(g), R = a.bulanR || 340;
    s.innerHTML = `${sinar()}<g class="kecil" opacity="${a.banding ? 1 : 0}">${bulan(150, 900, 60)}</g>${bulan(640, 760, R)}${kota(1480)}${taman(1480)}${tugu(540, 1640, 1.25)}<path d="M520 0 L536 1560 H546 L560 0Z" fill="#FFF3D6" opacity=".35" filter="url(#nyala)"/>`;
    const tl = ctx.tl;
    tl.fromTo(s.querySelector(".bln:last-of-type") || s.querySelectorAll(".bln")[1], { scale: 1 }, { scale: a.bulanBesar || 1.1, svgOrigin: "640 760", duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
    tl.fromTo(g, { scale: 1.08 }, { scale: 1, transformOrigin: "50% 80%", duration: a.dur, ease: "sine.out", immediateRender: false }, a.t0);
    if (a.banding) {
      const gs = h("div", { style: `position:absolute;top:0;bottom:0;left:300px;width:4px;background:linear-gradient(#fff0,#FFE6A8,#fff0);box-shadow:0 0 18px #FFE6A8` }, g);
      tl.fromTo(gs, { left: "1080px" }, { left: "300px", duration: 1.0, ease: "power2.out", immediateRender: false }, a.t0 + 0.3);
      const l1 = h("div", { style: `position:absolute;left:40px;top:1760px;font:700 30px Inter;letter-spacing:.2em;color:#fff`, text: "SEKARANG" }, g);
      const l2 = h("div", { style: `position:absolute;right:50px;top:1740px;font:700 52px Cinzel;color:${P.emas};text-shadow:0 4px 10px rgba(0,0,0,.7)`, text: "2× LEBIH DEKAT" }, g);
      masuk(tl, l1, a.t0 + 0.9, "pudar"); masuk(tl, l2, a.t0 + 1.1, "bawah");
    }
  },
  pasang(ctx, a, g) {
    const s = kanvas(g);
    let ombak = ""; for (let i = 0; i < 8; i++) ombak += `<path class="omb" d="M-100 ${1260 + i * 70} Q170 ${1220 + i * 70} 440 ${1260 + i * 70} T980 ${1260 + i * 70} T1520 ${1260 + i * 70} V2000 H-100Z" fill="${["#3A1C52", "#33184A", "#2C1442", "#26103A"][i % 4]}" opacity=".95"/>`;
    s.innerHTML = `${sinar()}${bulan(540, 700, 330)}${kota(1240, 9)}<g transform="translate(880 1240)"><rect x="-22" y="-260" width="44" height="260" fill="#E7D8E0"/><rect x="-30" y="-290" width="60" height="34" fill="#22102F"/><path d="M0 -270 L500 -330 L500 -210Z" fill="#FFF3D6" opacity=".25"/></g>
      <g class="air">${ombak}${[...Array(12)].map((_, i) => `<rect x="${540 - (130 - i * 8)}" y="${1290 + i * 40}" width="${(130 - i * 8) * 2}" height="10" rx="5" fill="#F3DDE6" opacity="${0.6 - i * 0.04}"/>`).join("")}</g>
      <g class="cipr">${[...Array(10)].map((_, i) => `<circle cx="${120 + i * 90}" cy="${1250 - (i % 3) * 30}" r="${6 + (i % 3) * 4}" fill="#F3DDE6" opacity=".7"/>`).join("")}</g>`;
    const tl = ctx.tl;
    tl.fromTo(s.querySelector(".air"), { y: 240 }, { y: -60, duration: a.dur, ease: "power1.inOut", immediateRender: false }, a.t0);
    s.querySelectorAll(".omb").forEach((o, i) => tl.fromTo(o, { x: 0 }, { x: i % 2 ? -260 : -120, duration: a.dur, ease: "none", immediateRender: false }, a.t0));
    tl.fromTo(s.querySelector(".cipr"), { y: 200, opacity: 0 }, { y: -40, opacity: 1, duration: a.dur * 0.6, ease: "power2.out", immediateRender: false }, a.t0 + a.dur * 0.3);
    tl.fromTo(g, { scale: 1 }, { scale: 1.06, transformOrigin: "50% 60%", duration: a.dur, ease: "none", immediateRender: false }, a.t0);
  },
  angka(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `${sinar()}<g transform="translate(540 1760)">${bolaBumi(440, { laut: "#2F6FB5", darat: "#58A86E", bujur: 115, kutub: "#EAF6FF" })}</g>
      <g class="bl2">${bulan(540, 1060, 120)}</g>
      <g transform="translate(540 1260)"><rect x="-400" y="-36" width="800" height="76" rx="12" fill="#F4E6C8"/>${[...Array(5)].map((_, i) => `<path d="M${-360 + i * 180} -36 v34" stroke="#333" stroke-width="6"/><text x="${-360 + i * 180}" y="30" font-family="Inter" font-weight="700" font-size="28" text-anchor="middle">${i}</text>`).join("")}${[...Array(40)].map((_, i) => `<path d="M${-360 + i * 18} -36 v14" stroke="#333" stroke-width="2"/>`).join("")}<rect class="isi" x="-360" y="-26" width="0" height="12" fill="${P.emas2}"/></g>`;
    const n = h("div", { style: `position:absolute;top:560px;left:0;right:0;text-align:center;font:700 230px Cinzel;background:linear-gradient(180deg,#FFF0C8,${P.emas} 45%,${P.emas2});-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 8px 12px rgba(0,0,0,.6))` }, g);
    hitung(ctx.tl, n, a.t0 + 0.3, 0, a.angka || 3.8, 1.2, { fmt: (v) => v.toFixed(1).replace(".", ",") + " CM" });
    ctx.tl.to(s.querySelector(".isi"), { attr: { width: 684 }, duration: 1.2, ease: "power2.out" }, a.t0 + 0.3);
    ctx.tl.fromTo(s.querySelector(".bl2"), { y: 0, scale: 1 }, { y: -60, scale: 0.7, svgOrigin: "540 1060", duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
  },
  cta(ctx, a, g) {
    adegan.cincin(ctx, a, g);
    const k = h("div", { style: `position:absolute;top:520px;left:90px;right:90px;background:rgba(17,4,29,.78);border:2px solid ${P.emas}88;border-radius:22px;padding:46px;text-align:center;color:#fff;font:600 46px/1.3 Inter`, html: `Mau bikin video poster sinematik?<br><span style="color:${P.emas}">Komen MAU</span>, link aku kirim<div style="font:700 36px Cinzel;color:${P.emas};margin-top:22px;letter-spacing:.2em">${(ctx.N.merek || "MOTIONSTYLE").toUpperCase()}</div>` }, g);
    masuk(ctx.tl, k, a.t0 + 0.3, "pudar", { dur: 0.8 });
  },
};
adegan.default = adegan.cincin;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "cincin", teks: "BUMI PUNYA CINCIN?", label: "Gimana kalau", dur: 3.4 },
    { pakai: "malam", teks: "MALAM TAK PERNAH GELAP", ukuran: 76, label: "Akibatnya", dur: 3.2 },
    { pakai: "tipis", teks: "CINCIN SATURNUS SETIPIS", ukuran: 70, label: "Faktanya", angka: 10, dur: 3.2 },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.8 },
  ],
};
