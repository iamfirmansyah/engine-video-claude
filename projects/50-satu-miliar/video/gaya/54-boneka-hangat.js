// 54 · 2D Boneka Hangat (cerita hangat/episodik) — tokoh kepala bulat polos wajah minimal
// (mata titik, alis, mulut), tangan-kaki bersendi seperti boneka kayu, outline tipis; kota 2.5D hangat (bangunan kotak
// berbayang, pohon), kerumunan tokoh kecil berjalan, interior malam diterangi lampu minyak; close-up wajah untuk emosi
// (air mata, mulut gemetar). HUD panel gelap transparan "HARI KETIGA · 11:51 · EPISODE 10". Caption putih, kunci hijau.
import { h, kanvas, kata, masuk } from "../lib/core.js";
import { defs } from "../lib/tekstur.js";

export const info = {
  nama: "2D Boneka Hangat",
  palet: { pasir: "#e8c99a", langit: "#f3ead6", dinding: "#d9a86c", bayang: "#b07a48", atap: "#8a4a32", daun: "#6f8f4a", ink: "#3b2a20", lampu: "#ffcf73", malam: "#2b2230", hijau: "#7cf07a" },
  font: ["Montserrat 800 (caption 72px, kata kunci hijau)", "JetBrains Mono 600 (panel HUD)"],
};
const P = info.palet;
const R = Math.PI / 180;
const uj = (x, y, l, a) => [x + Math.sin(a * R) * l, y + Math.cos(a * R) * l];

// Boneka kertas bersendi (kaki di 0,0; tinggi ±560 di s=1). Anggota = potongan kertas meruncing disambung paku kancing logam,
// tangan sarung, sepatu, baju berkerah + kantong + ikat pinggang, wajah: mata berputih + kilau, alis, hidung, pipi.
// pose sudut 0 = ke bawah. ekspresi: datar|senyum|sedih|kaget|gemetar. o.dada: true = hanya kepala & bahu (close-up).
export function boneka(o = {}) {
  const { id = "b", x = 0, y = 0, s = 1, kulit = "#e9b98c", baju = "#4f7fa0", celana = "#5a4636", rambut = null, peci = false, kerudung = null, ekspresi = "datar", arah = 0, air = false, dada = false } = o;
  const pose = { lenganL: [-8, -2], lenganR: [8, 2], kakiL: [-5, -1], kakiR: [5, 1], ...o.pose }; // sudut + = ke kanan layar, jadi kaki kiri negatif (tidak menyilang)
  const I = P.ink, sw = 3.5;
  const potong = (a, b, w1, w2, c) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L; const p = [[a[0] + nx * w1, a[1] + ny * w1], [b[0] + nx * w2, b[1] + ny * w2], [b[0] - nx * w2, b[1] - ny * w2], [a[0] - nx * w1, a[1] - ny * w1]]; return `<path d="M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)} L${p[1][0].toFixed(1)} ${p[1][1].toFixed(1)} A${w2} ${w2} 0 0 1 ${p[2][0].toFixed(1)} ${p[2][1].toFixed(1)} L${p[3][0].toFixed(1)} ${p[3][1].toFixed(1)} A${w1} ${w1} 0 0 1 ${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}Z" fill="${c}" stroke="${I}" stroke-width="${sw}" stroke-linejoin="round"/>`; };
  const paku = (p) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="6.5" fill="#c9a86a" stroke="${I}" stroke-width="2.5"/><circle cx="${(p[0] - 2).toFixed(1)}" cy="${(p[1] - 2).toFixed(1)}" r="2" fill="#fff4d6"/>`;
  const tangan = (p, a) => `<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${-a})"><path d="M-15 -6 Q-18 22 -4 30 Q8 34 14 22 L16 -6Z" fill="${kulit}" stroke="${I}" stroke-width="${sw}"/><path d="M14 4 Q24 6 22 16" fill="none" stroke="${I}" stroke-width="3"/></g>`;
  const sepatu = (p) => `<path d="M${(p[0] - 22 + arah * 6).toFixed(1)} ${(p[1] - 10).toFixed(1)} h${30} q${22 + arah * 8} 0 ${24 + arah * 8} 16 h-${58 + arah * 8} z" fill="#3a2a20" stroke="${I}" stroke-width="${sw}"/>`;
  const anggota = (o0, [a1, a2], l1, l2, w, c, ujung) => { const m = uj(...o0, l1, a1), e = uj(...m, l2, a2); return potong(o0, m, w, w * 0.82, c) + potong(m, e, w * 0.82, w * 0.66, c) + ujung(e, a2) + paku(m); };
  const pgL = [-24, -258], pgR = [24, -258], bhL = [-60, -418], bhR = [60, -418];
  const kaki = anggota(pgL, pose.kakiL, 124, 118, 22, celana, (e) => sepatu(e)) + anggota(pgR, pose.kakiR, 124, 118, 22, celana, (e) => sepatu(e)) + paku(pgL) + paku(pgR);
  const badan = `<path d="M-66 -428 Q-80 -340 -62 -250 H62 Q80 -340 66 -428 Q30 -446 0 -446 Q-30 -446 -66 -428Z" fill="${baju}" stroke="${I}" stroke-width="${sw}"/>
    <path d="M28 -426 Q58 -340 50 -254 H62 Q80 -340 66 -428Z" fill="#000" opacity=".14"/><path d="M-24 -444 L0 -404 L24 -444" fill="#f3ead6" stroke="${I}" stroke-width="3"/><path d="M0 -404 V-262" stroke="${I}" stroke-width="2.5" opacity=".5"/>
    ${[-380, -340, -300].map((yy) => `<circle cx="0" cy="${yy}" r="4" fill="${I}" opacity=".6"/>`).join("")}<rect x="20" y="-392" width="30" height="26" rx="4" fill="none" stroke="${I}" stroke-width="2.5" opacity=".55"/>
    <rect x="-64" y="-272" width="128" height="18" fill="#3a2a20" stroke="${I}" stroke-width="3"/><rect x="-10" y="-274" width="20" height="22" rx="3" fill="#c9a86a" stroke="${I}" stroke-width="2.5"/>`;
  const lengan = anggota(bhL, pose.lenganL, 96, 90, 17, baju, (e, a) => tangan(e, a)) + anggota(bhR, pose.lenganR, 96, 90, 17, baju, (e, a) => tangan(e, a)) + paku(bhL) + paku(bhR);
  const hx = arah * 8, hy = -508, R2 = 74;
  const mata = (cx) => ekspresi === "senyum" ? `<path d="M${cx - 12} ${hy} q12 -12 24 0" stroke="${I}" stroke-width="5" fill="none" stroke-linecap="round"/>` : `<ellipse cx="${cx}" cy="${hy}" rx="${ekspresi === "kaget" ? 15 : 12}" ry="${ekspresi === "kaget" ? 17 : 14}" fill="#fff" stroke="${I}" stroke-width="3"/><circle cx="${cx + arah * 3}" cy="${hy + 2}" r="${ekspresi === "kaget" ? 6 : 7}" fill="${I}"/><circle cx="${cx + arah * 3 - 2}" cy="${hy - 1}" r="2.4" fill="#fff"/>`;
  const mulut = { datar: `<path d="M${hx - 13} ${hy + 40} H${hx + 13}" stroke="${I}" stroke-width="5" stroke-linecap="round"/>`, senyum: `<path d="M${hx - 18} ${hy + 34} Q${hx} ${hy + 52} ${hx + 18} ${hy + 34}" stroke="${I}" stroke-width="5" fill="#b04a3a" stroke-linecap="round"/>`, sedih: `<path d="M${hx - 16} ${hy + 46} Q${hx} ${hy + 32} ${hx + 16} ${hy + 46}" stroke="${I}" stroke-width="5" fill="none" stroke-linecap="round"/>`, kaget: `<ellipse cx="${hx}" cy="${hy + 42}" rx="11" ry="14" fill="${I}"/>`, gemetar: `<path d="M${hx - 20} ${hy + 42} l7 -5 l7 5 l7 -5 l7 5 l7 -5" stroke="${I}" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` }[ekspresi];
  const alis = ekspresi === "sedih" || ekspresi === "gemetar" ? `<path d="M${hx - 42} ${hy - 20} L${hx - 16} ${hy - 30} M${hx + 42} ${hy - 20} L${hx + 16} ${hy - 30}" stroke="${I}" stroke-width="5" stroke-linecap="round"/>` : ekspresi === "kaget" ? `<path d="M${hx - 42} ${hy - 34} Q${hx - 28} ${hy - 44} ${hx - 14} ${hy - 34} M${hx + 14} ${hy - 34} Q${hx + 28} ${hy - 44} ${hx + 42} ${hy - 34}" stroke="${I}" stroke-width="5" fill="none" stroke-linecap="round"/>` : `<path d="M${hx - 40} ${hy - 26} Q${hx - 28} ${hy - 31} ${hx - 16} ${hy - 26} M${hx + 16} ${hy - 26} Q${hx + 28} ${hy - 31} ${hx + 40} ${hy - 26}" stroke="${I}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const kepala = `<rect x="-16" y="-450" width="32" height="30" fill="${kulit}" stroke="${I}" stroke-width="${sw}"/>` +
    (kerudung ? `<path d="M${hx - R2 - 14} ${hy + 6} Q${hx - R2 - 10} ${hy - R2 - 20} ${hx} ${hy - R2 - 18} Q${hx + R2 + 10} ${hy - R2 - 20} ${hx + R2 + 14} ${hy + 6} Q${hx + R2 + 30} ${hy + 110} ${hx + 70} ${hy + 120} L${hx - 70} ${hy + 120} Q${hx - R2 - 30} ${hy + 110} ${hx - R2 - 14} ${hy + 6}Z" fill="${kerudung}" stroke="${I}" stroke-width="${sw}"/>` : "") +
    `<ellipse cx="${hx - R2 + 2}" cy="${hy + 4}" rx="12" ry="16" fill="${kulit}" stroke="${I}" stroke-width="3"/><ellipse cx="${hx + R2 - 2}" cy="${hy + 4}" rx="12" ry="16" fill="${kulit}" stroke="${I}" stroke-width="3"/>` +
    `<ellipse cx="${hx}" cy="${hy}" rx="${R2}" ry="${R2 * 1.04}" fill="${kulit}" stroke="${I}" stroke-width="${sw}"/><path d="M${hx + 26} ${hy - 66} A${R2} ${R2} 0 0 1 ${hx + 34} ${hy + 66} A${R2} ${R2} 0 0 0 ${hx + 26} ${hy - 66}Z" fill="#000" opacity=".08"/>` +
    (rambut && !kerudung ? `<path d="M${hx - R2 - 2} ${hy - 4} Q${hx - R2 - 4} ${hy - R2 - 18} ${hx} ${hy - R2 - 12} Q${hx + R2 + 4} ${hy - R2 - 18} ${hx + R2 + 2} ${hy - 4} Q${hx + 50} ${hy - 40} ${hx + 20} ${hy - 50} Q${hx} ${hy - 30} ${hx - 22} ${hy - 50} Q${hx - 50} ${hy - 40} ${hx - R2 - 2} ${hy - 4}Z" fill="${rambut}" stroke="${I}" stroke-width="${sw}"/>` : "") +
    (peci ? `<path d="M${hx - 58} ${hy - 50} L${hx - 52} ${hy - 104} H${hx + 52} L${hx + 58} ${hy - 50}Z" fill="#222" stroke="${I}" stroke-width="${sw}"/>` : "") +
    `<g class="mata">${mata(hx - 27)}${mata(hx + 27)}</g>${alis}<path d="M${hx + arah * 4 - 4} ${hy + 10} q6 12 -2 18" fill="none" stroke="${I}" stroke-width="3.5" stroke-linecap="round"/><g class="mulut">${mulut}</g>` +
    `<ellipse cx="${hx - 44}" cy="${hy + 24}" rx="14" ry="8" fill="#e07a6a" opacity=".4"/><ellipse cx="${hx + 44}" cy="${hy + 24}" rx="14" ry="8" fill="#e07a6a" opacity=".4"/>` +
    (air ? `<path class="air" d="M${hx - 30} ${hy + 14} q-9 24 0 34 q9 -10 0 -34z" fill="#8fd0ff" stroke="${I}" stroke-width="2"/>` : "");
  const isi = dada ? `${badan}<g class="kpl">${kepala}</g>` : `<ellipse cx="0" cy="6" rx="90" ry="14" fill="#000" opacity=".22"/>${kaki}${badan}${lengan}<g class="kpl">${kepala}</g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><g id="${id}" filter="url(#bk-kertas)">${isi}</g></g>`;
}
const butir = (p) => `<filter id="${p}n"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="9"/><feColorMatrix type="saturate" values="0"/></filter><rect width="1080" height="1920" filter="url(#${p}n)" opacity=".08" style="mix-blend-mode:multiply"/>`;
// Bangunan kotak 2.5D (depan + sisi berbayang + atap datar + jendela).
const gedung = (x, y, w, hg, d = 40, c = P.dinding) => `<g><path d="M${x + w} ${y} l${d} ${-d * 0.5} v${hg} l${-d} ${d * 0.5}Z" fill="${P.bayang}" stroke="${P.ink}" stroke-width="3"/><path d="M${x} ${y} l${d} ${-d * 0.5} h${w} l${-d} ${d * 0.5}Z" fill="#f0cf9c" stroke="${P.ink}" stroke-width="3"/><rect x="${x}" y="${y}" width="${w}" height="${hg}" fill="${c}" stroke="${P.ink}" stroke-width="3"/>${Array.from({ length: Math.floor(hg / 90) }, (_, i) => `<rect x="${x + w * 0.2}" y="${y + 30 + i * 90}" width="${w * 0.22}" height="44" rx="6" fill="#6b4a32"/><rect x="${x + w * 0.58}" y="${y + 30 + i * 90}" width="${w * 0.22}" height="44" rx="6" fill="#6b4a32"/>`).join("")}</g>`;
const pohon = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-10" y="-90" width="20" height="90" fill="#7a5235" stroke="${P.ink}" stroke-width="3"/><circle cx="0" cy="-130" r="62" fill="${P.daun}" stroke="${P.ink}" stroke-width="3"/><circle cx="-34" cy="-100" r="40" fill="#5e7b3c" stroke="${P.ink}" stroke-width="3"/></g>`;
const warga = (i) => ({ kulit: ["#e9b98c", "#c98f66", "#a8714d"][i % 3], baju: ["#4f7fa0", "#a0574f", "#d9b04f", "#6d8f5a", "#8a6aa0"][i % 5], kerudung: i % 4 === 1 ? ["#d9cfc0", "#7a8f9e"][i % 2] : null, rambut: "#2a1e18", peci: i % 5 === 3 });

export function setup(ctx) {
  defs(ctx, `<filter id="bk-kertas" x="-10%" y="-10%" width="120%" height="125%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .18 0" result="nn"/><feComposite in="nn" in2="SourceGraphic" operator="in" result="ser"/><feBlend in="SourceGraphic" in2="ser" mode="multiply" result="k"/><feDropShadow in="k" dx="3" dy="6" stdDeviation="3" flood-color="#2a1a10" flood-opacity=".3"/></filter>`);
  ctx.lapis("latar", 0, `background:${P.langit}`);
  const hud = h("div", { style: `position:absolute;left:50%;top:170px;transform:translateX(-50%);white-space:nowrap;background:rgba(30,22,18,.62);border-radius:14px;padding:12px 28px;font:600 30px 'JetBrains Mono';letter-spacing:2px;color:#f3ead6`, text: ctx.N.hud || "HARI KETIGA · 11:51 · EPISODE 10" }, ctx.lapis("hud", 45));
  masuk(ctx.tl, hud, 0.2, "pudar");
  ctx.cap = ctx.lapis("cap", 50);
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;left:70px;right:70px;top:${a.capY || 1420}px;text-align:center;font:800 72px/1.12 Montserrat;color:#fff;text-shadow:0 4px 0 rgba(40,25,15,.55),0 0 22px rgba(40,25,15,.5);-webkit-text-stroke:5px rgba(40,25,15,.55);paint-order:stroke fill` }, ctx.cap);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "naik", sorot: P.hijau });
}
export function transisi(ctx, prev, a) {
  ctx.tl.fromTo(a.g, { opacity: 0 }, { opacity: 1, duration: 0.3, immediateRender: false }, a.t0);
}
// Langkah jalan boneka: ayun kaki/lengan lewat rotasi grup tokoh (seek-safe).
function langkah(tl, el, t0, dur, per = 0.5) { for (let t = 0, k = 0; t < dur; t += per / 2, k++) tl.to(el, { rotation: k % 2 ? 2.5 : -2.5, y: k % 2 ? 0 : -8, transformOrigin: "50% 100%", duration: per / 2, ease: "sine.inOut" }, t0 + t); }

export const adegan = {
  // Jalan kota 2.5D hangat: kamu berjalan di depan, kerumunan kecil di belakang, pohon & gedung.
  jalan(ctx, a, g) {
    const p = "jl" + a.i, tl = ctx.tl;
    const cam = h("div", { style: "position:absolute;inset:0" }, g);
    const s = kanvas(cam);
    s.innerHTML = `<defs><linearGradient id="${p}sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6efe0"/><stop offset="1" stop-color="#efd9b0"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#${p}sk)"/><circle cx="820" cy="380" r="90" fill="#fff4d6"/>
<g class="jauh">${gedung(-40, 700, 220, 520)}${gedung(230, 820, 180, 400, 34, "#e0b480")}${gedung(640, 760, 200, 460)}${gedung(880, 680, 240, 540, 40, "#d49a5e")}</g>
<path d="M0 1220 H1080 V1920 H0Z" fill="${P.pasir}"/><path d="M420 1220 L660 1220 L1080 1920 L0 1920Z" fill="#dcb582"/>${pohon(120, 1300, 1.2)}${pohon(980, 1320, 1.3)}
<g class="krm">${Array.from({ length: 9 }, (_, i) => boneka({ id: p + "w" + i, x: 80 + i * 115, y: 1330 + (i % 2) * 26, s: 0.34, ...warga(i), pose: { kakiL: [-13, -4], kakiR: [11, 3] } })).join("")}</g>
<g class="y">${boneka({ id: p + "y", x: 540, y: 1880, s: 1.45, kulit: "#e9b98c", baju: "#3f7f8f", rambut: "#2a1e18", ekspresi: a.ekspresi || "datar", pose: { kakiL: [-14, -4], kakiR: [13, 4], lenganL: [-16, -6], lenganR: [16, 6] } })}</g>${butir(p)}`;
    tl.fromTo(cam, { scale: 1.0, transformOrigin: "50% 60%" }, { scale: 1.07, duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
    tl.fromTo(s.querySelector(".krm"), { x: -60 }, { x: 80, duration: a.dur, ease: "none", immediateRender: false }, a.t0);
    langkah(tl, s.querySelector(".y > g > g"), a.t0, a.dur, 0.6);
    s.querySelectorAll(".krm > g > g").forEach((w, i) => langkah(tl, w, a.t0 + (i % 3) * 0.1, a.dur, 0.5));
  },
  // Lapangan kota dari atas-miring: kerumunan besar berjalan ke satu arah (skala kota).
  kerumunan(ctx, a, g) {
    const p = "kr" + a.i, tl = ctx.tl;
    const s = kanvas(g);
    let orang = "";
    for (let rr = 0; rr < 7; rr++) { const k = rr / 6, yy = 820 + k * k * 900, sk = 0.16 + k * 0.36, n = 5 + rr; for (let c = 0; c < n; c++) { const i = rr * 11 + c, xx = 540 + (c - (n - 1) / 2) * (70 + k * 150) + ((rr % 2) * 30); orang += `<g opacity="${(0.55 + k * 0.45).toFixed(2)}">${boneka({ id: `${p}o${i}`, x: xx, y: yy, s: sk, ...warga(i + rr), pose: { kakiL: [-12, -3], kakiR: [10, 3] } })}</g>`; } }
    s.innerHTML = `<defs><linearGradient id="${p}sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dcb4"/><stop offset="1" stop-color="#e8b27a"/></linearGradient><linearGradient id="${p}kb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3ddb8" stop-opacity=".9"/><stop offset="1" stop-color="#f3ddb8" stop-opacity="0"/></linearGradient></defs>
      <rect width="1080" height="1920" fill="url(#${p}sk)"/><circle cx="540" cy="560" r="120" fill="#fff4d6" opacity=".9"/>
      <g>${gedung(-60, 420, 260, 380)}${gedung(210, 360, 200, 440, 34, "#e0b480")}${gedung(660, 380, 200, 420)}${gedung(880, 330, 240, 470, 40, "#d49a5e")}</g>
      <path d="M0 790 H1080 V1920 H0Z" fill="${P.pasir}"/><path d="M500 790 L580 790 L1080 1920 L0 1920Z" fill="#dcb582"/>${[...Array(8)].map((_, i) => `<path d="M540 790 L${-200 + i * 210} 1920" stroke="#c9a06a" stroke-width="3" opacity=".5"/>`).join("")}
      <rect y="760" width="1080" height="260" fill="url(#${p}kb)"/><g class="krm">${orang}</g>${butir(p)}`;
    tl.fromTo(s.querySelector(".krm"), { y: 40, scale: 1 }, { y: -30, scale: 0.97, svgOrigin: "540 790", duration: a.dur, ease: "none", immediateRender: false }, a.t0);
    s.querySelectorAll(".krm > g > g > g").forEach((w, i) => langkah(tl, w, a.t0 + (i % 4) * 0.08, a.dur, 0.5));
    tl.fromTo(s, { scale: 1.06 }, { scale: 1, duration: a.dur, ease: "sine.out", transformOrigin: "50% 50%", immediateRender: false }, a.t0);
  },
  // Interior malam diterangi lampu minyak: dua tokoh duduk, cahaya bergetar.
  lampu(ctx, a, g) {
    const p = "lp" + a.i, tl = ctx.tl;
    const s = kanvas(g);
    const duduk = (d) => ({ kakiL: [80 * d, 4 * d], kakiR: [76 * d, 0], lenganL: [-14, 40 * d], lenganR: [14, 40 * d] }); // paha ke arah hadap, kaki turun
    s.innerHTML = `<defs><radialGradient id="${p}gl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${P.lampu}" stop-opacity=".75"/><stop offset="1" stop-color="${P.lampu}" stop-opacity="0"/></radialGradient></defs>
<rect width="1080" height="1920" fill="${P.malam}"/><rect y="1300" width="1080" height="620" fill="#3a2c28"/><rect x="120" y="380" width="260" height="320" fill="#1a1630" stroke="${P.ink}" stroke-width="6"/><circle cx="300" cy="460" r="30" fill="#f3ead6" opacity=".8"/>
<ellipse class="gl" cx="540" cy="1000" rx="620" ry="700" fill="url(#${p}gl)"/>
<rect x="60" y="1300" width="960" height="40" fill="#5a3a2a"/><path d="M80 1340 H1000 L1060 1560 H20Z" fill="#7a5a3a" opacity=".85"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${140 + i * 150} 1340 L${110 + i * 170} 1560" stroke="#5a3a2a" stroke-width="4"/>`).join("")}
<g><rect x="760" y="640" width="220" height="420" fill="#4a3428" stroke="${P.ink}" stroke-width="5"/>${[0, 1, 2].map((i) => `<rect x="780" y="${680 + i * 130}" width="180" height="10" fill="#6b4a32"/><rect x="${790 + i * 30}" y="${620 + i * 130}" width="40" height="60" fill="${["#a0574f", "#d9b04f", "#6d8f5a"][i]}" stroke="${P.ink}" stroke-width="3"/>`).join("")}</g>
<path d="M120 380 Q160 560 130 700 M380 380 Q340 560 370 700" stroke="#a0574f" stroke-width="40" fill="none" opacity=".85"/>
<rect x="380" y="1150" width="320" height="30" fill="#6b4a32" stroke="${P.ink}" stroke-width="4"/><rect x="400" y="1180" width="20" height="160" fill="#6b4a32"/><rect x="660" y="1180" width="20" height="160" fill="#6b4a32"/>
<g transform="translate(540 1150)"><path d="M-34 0 Q-40 -60 0 -70 Q40 -60 34 0Z" fill="#b5893f" stroke="${P.ink}" stroke-width="4"/><path class="api" d="M0 -72 Q-16 -110 0 -140 Q16 -110 0 -72Z" fill="#ffd36b"/></g>
${boneka({ id: p + "a", x: 250, y: 1500, s: 1.05, kulit: "#c98f66", baju: "#a0574f", kerudung: "#d9cfc0", ekspresi: "sedih", arah: 1, pose: duduk(1) })}
${boneka({ id: p + "b", x: 830, y: 1500, s: 1.05, kulit: "#e9b98c", baju: "#3f7f8f", rambut: "#2a1e18", ekspresi: "datar", arah: -1, pose: duduk(-1) })}${butir(p)}`;
    for (let t = 0; t < a.dur; t += 0.18) tl.to(s.querySelector(".gl"), { opacity: 0.78 + ((t * 37) % 1) * 0.22, duration: 0.18, ease: "none" }, a.t0 + t);
    for (let t = 0; t < a.dur; t += 0.2) tl.to(s.querySelector(".api"), { scaleY: 0.85 + ((t * 53) % 1) * 0.3, svgOrigin: "0 -72", duration: 0.2, ease: "none" }, a.t0 + t);
    tl.fromTo(s, { scale: 1 }, { scale: 1.05, duration: a.dur, ease: "sine.inOut", transformOrigin: "50% 60%", immediateRender: false }, a.t0);
  },
  // Close-up wajah: air mata menetes, mulut gemetar.
  dekat(ctx, a, g) {
    const p = "dk" + a.i, tl = ctx.tl;
    const s = kanvas(g);
    s.innerHTML = `<defs><radialGradient id="${p}cg" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="${P.lampu}" stop-opacity=".35"/><stop offset="1" stop-color="${P.lampu}" stop-opacity="0"/></radialGradient></defs><rect width="1080" height="1920" fill="${P.malam}"/><rect width="1080" height="1920" fill="url(#${p}cg)"/>` +
      `<g class="t">${boneka({ id: p + "y", x: 540, y: 1840, s: 1.65, kulit: "#e9b98c", baju: "#3f7f8f", rambut: "#2a1e18", ekspresi: a.ekspresi || "gemetar", air: true, pose: { lenganL: [-150, -30], lenganR: [150, 30], kakiL: [-6, -2], kakiR: [6, 2] } })}</g>${butir(p)}`;
    tl.fromTo(s.querySelector(".air"), { y: 0, opacity: 1 }, { y: 60, opacity: 0, duration: 1.1, ease: "power1.in", immediateRender: false }, a.t0 + 0.4);
    for (let t = 0; t < a.dur; t += 0.08) tl.to(s.querySelector(".mulut"), { x: (Math.round(t / 0.08) % 2 ? 1.5 : -1.5), duration: 0.08, ease: "none" }, a.t0 + t);
    tl.fromTo(s.querySelector(".t"), { scale: 1 }, { scale: 1.06, duration: a.dur, ease: "sine.inOut", svgOrigin: "540 900", immediateRender: false }, a.t0);
  },
  cta(ctx, a, g) {
    const p = "ct" + a.i, tl = ctx.tl;
    const s = kanvas(g);
    s.innerHTML = `<rect width="1080" height="1920" fill="${P.pasir}"/>${gedung(-40, 900, 300, 600)}${gedung(780, 860, 320, 640, 40, "#d49a5e")}<path d="M0 1500 H1080 V1920 H0Z" fill="#dcb582"/>` +
      boneka({ id: p + "y", x: 540, y: 1880, s: 1.4, kulit: "#e9b98c", baju: "#3f7f8f", rambut: "#2a1e18", ekspresi: "senyum", pose: { lenganR: [-150, -170] } }) + butir(p);
    const k = h("div", { style: `position:absolute;left:80px;right:80px;top:360px;background:rgba(30,22,18,.75);border-radius:26px;padding:34px;text-align:center;font:800 64px/1.1 Montserrat;color:#fff`, html: `${a.judul || "Kalau itu kotamu, kamu ikut?"}<div style="margin:20px auto 0;display:table;background:${P.hijau};color:#1d2a14;font:800 36px Montserrat;padding:10px 26px;border-radius:12px">${a.tombol || "Jawab di komen"}</div>` }, g);
    k.style.zIndex = 60;
    masuk(tl, k, a.t0 + 0.2, "bawah");
  },
};
adegan.default = adegan.jalan;

export const contoh = {
  hud: "HARI KETIGA · 11:51 · EPISODE 10",
  adegan: [
    { pakai: "jalan", teks: "Hari ketiga, semua orang *jalan* ke arah yang sama.", dur: 3.4 },
    { pakai: "kerumunan", teks: "Ribuan orang. Nggak ada yang *bicara*.", dur: 3.0 },
    { pakai: "lampu", teks: "Malamnya, Ibu cuma bilang satu hal.", dur: 3.2 },
    { pakai: "dekat", teks: "\"Jangan *ikut* mereka.\"", dur: 2.8 },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.4 },
  ],
};
