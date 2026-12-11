// 02 · Matematika Gelap — latar nyaris hitam, rumus serif besar, grafik & tumpukan bersinar (contoh: lipat kertas 42 kali).
import { h, kanvas, kata, masuk, gambar, hidup, rng } from "../lib/core.js";
import { pasangDefs, butir, vinyet } from "../lib/tekstur.js";

export const info = {
  nama: "Matematika Gelap",
  palet: { latar: "#0D1015", teks: "#F3EFE6", redup: "#4A4550", jingga: "#F2A65A", ungu: "#9B8CFF", magenta: "#E64C8C", persegi: "#4A2A3A", kayu: "#C99A5B" },
  font: ["EB Garamond 500 (rumus 110px)", "Inter 600 (keterangan 44px)"],
};
const P = info.palet;

export function setup(ctx) {
  pasangDefs(ctx);
  ctx.lapis("latar", 0, `background:radial-gradient(ellipse at 50% 40%,#141821 0%,${P.latar} 70%)`);
  h("div", { style: `position:absolute;top:120px;left:0;right:0;text-align:center;font:600 24px Inter;color:#8C8794;letter-spacing:.04em`, text: "‹" + (ctx.N.merek || "MotionStyle") }, ctx.lapis("merek", 60));
  const lt = kanvas(ctx.lapis("grid", 1));
  let gr = ""; for (let i = 0; i <= 1080; i += 90) gr += `<path d="M${i} 0V1920" stroke="#fff" stroke-opacity=".035"/>`; for (let j = 0; j <= 1920; j += 90) gr += `<path d="M0 ${j}H1080" stroke="#fff" stroke-opacity=".035"/>`;
  const rr = rng(2); let ang = ""; for (let i = 0; i < 16; i++) ang += `<text class="mel" x="${rr() * 1000}" y="${200 + rr() * 1600}" fill="#fff" fill-opacity="${0.03 + rr() * 0.05}" font-family="EB Garamond" font-size="${60 + rr() * 120}" font-style="italic">${["2ⁿ", "×2", "∞", "42", "log", "km"][i % 6]}</text>`;
  lt.innerHTML = gr + ang;
  lt.querySelectorAll(".mel").forEach((e, i) => ctx.tl.fromTo(e, { y: 0 }, { y: -120 - (i % 4) * 60, duration: ctx.total, ease: "none", immediateRender: false }, 0));
  ctx.ket = ctx.lapis("ket", 50);
  vinyet(ctx, { kuat: 0.5 });
  butir(ctx, { opacity: 0.06, blend: "screen" });
}
// Keterangan bawah: kata abu -> putih, sorot jingga.
export function teks(ctx, a) {
  const box = h("div", { style: `position:absolute;top:${a.ketY || 1240}px;left:110px;right:110px;text-align:center;font:600 52px/1.25 ${a.serif ? "'EB Garamond'" : "Inter"};color:${P.teks}` }, ctx.ket);
  box.style.opacity = 0;
  ctx.tl.set(box, { opacity: 1 }, a.t0);
  ctx.tl.set(box, { opacity: 0 }, a.t1);
  kata(box, a, ctx.tl, { mode: "tinta", redup: P.redup, tinta: P.teks, sorot: P.jingga });
}
export function transisi(ctx, prev, a) {
  ctx.tl.fromTo(a.g, { opacity: 0 }, { opacity: 1, duration: 0.25, immediateRender: false }, a.t0);
}

// ---------- primitif ----------
// Rumus HTML: bagian = [[teks, warna], ...]
export function rumus(parent, bagian, { y = 860, ukuran = 136 } = {}) {
  const r = h("div", { style: `position:absolute;top:${y}px;left:0;right:0;text-align:center;font:500 ${ukuran}px 'EB Garamond';color:${P.teks};white-space:nowrap` }, parent);
  return bagian.map(([t, c]) => h("span", { text: t, style: `display:inline-block;color:${c || P.teks};margin:0 .12em` }, r));
}
// Garis bilangan SVG. Kembalikan string markup; titik bersinar pakai filter nyala.
export function garisBilangan({ y = 1080, x0 = 60, x1 = 1020, n = 40, label = [] } = {}) {
  let s = `<g class="gb"><line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="#E9E4DA" stroke-opacity=".7" stroke-width="4"/>`;
  for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n; s += `<line x1="${x}" y1="${y - (i % 5 ? 10 : 20)}" x2="${x}" y2="${y + (i % 5 ? 10 : 20)}" stroke="#E9E4DA" stroke-opacity=".5" stroke-width="2"/>`; }
  for (const [x, t, c] of label) s += `<circle cx="${x}" cy="${y}" r="13" fill="${c}" filter="url(#nyala)"/><text x="${x}" y="${y - 34}" fill="${c}" font-family="Inter" font-size="30" text-anchor="middle">${t}</text>`;
  return s + `</g>`;
}

export const adegan = {
  // Kertas dilipat: tumpukan lapisan berlipat ganda 1 → 2 → 4 → 8 → 16, penghitung lipatan.
  lipat(ctx, a, g) {
    const sp = rumus(g, [["0,1 mm", P.jingga], ["×"], ["2⁴²", P.ungu], ["= ?"]], { y: 380, ukuran: 104 });
    const s = kanvas(g), tl = ctx.tl;
    const n = [1, 2, 4, 8, 16];
    s.innerHTML = n.map((k, i) => `<g class="ly ly${i}" opacity="0">${[...Array(k)].map((_, j) => `<rect x="${540 - 360 / (i + 1) * 0.9}" y="${1060 - j * (400 / 16) - 24}" width="${(720 / (i + 1)) * 0.9}" height="${400 / 16 - 3}" rx="3" fill="${j % 2 ? P.jingga : "#F6D2A8"}" opacity=".92"/>`).join("")}</g>`).join("") + `<line x1="140" y1="1062" x2="940" y2="1062" stroke="#E9E4DA" stroke-opacity=".6" stroke-width="4"/>` + n.map((k, i) => `<text class="lb lb${i}" x="540" y="1140" fill="${P.ungu}" font-family="Inter" font-weight="600" font-size="40" text-anchor="middle" opacity="0">lipatan ke-${i} · ${k} lapis</text>`).join("");
    sp.forEach((e, i) => masuk(tl, e, a.t0 + 0.1 + i * 0.15, "bawah", { dur: 0.4 }));
    n.forEach((_, i) => { const t = a.t0 + 0.6 + i * 0.5; tl.set(s.querySelector(".ly" + i), { opacity: 1 }, t); tl.set(s.querySelector(".lb" + i), { opacity: 1 }, t); if (i) { tl.set(s.querySelector(".ly" + (i - 1)), { opacity: 0 }, t); tl.set(s.querySelector(".lb" + (i - 1)), { opacity: 0 }, t); } tl.fromTo(s.querySelector(".ly" + i), { scaleY: 0.4, transformOrigin: "50% 100%" }, { scaleY: 1, duration: 0.25, ease: "back.out(2)", immediateRender: false }, t); });
  },
  // Batang bercahaya per lipatan ke-10/20/30 dengan tinggi nyata (skala log) dan label satuan.
  tumbuh(ctx, a, g) {
    rumus(g, [["tebal", P.redup], ["×2", P.jingga], ["tiap lipat", P.redup]], { y: 360, ukuran: 76 });
    const s = kanvas(g), tl = ctx.tl;
    const data = a.data || [["ke-10", "10 cm", 0.18], ["ke-20", "105 m", 0.42], ["ke-30", "107 km", 0.72], ["ke-42", "439.804 km", 1]];
    s.innerHTML = `<line x1="100" y1="1150" x2="980" y2="1150" stroke="#E9E4DA" stroke-opacity=".6" stroke-width="4"/>` + data.map(([l, v, k], i) => { const x = 150 + i * 210, hh = k * 580; return `<rect class="bt" x="${x}" y="${1150 - hh}" width="150" height="${hh}" rx="8" fill="${i === data.length - 1 ? P.ungu : P.jingga}" opacity=".9" filter="url(#nyala)"/><text x="${x + 75}" y="1200" fill="${P.teks}" font-family="Inter" font-weight="600" font-size="30" text-anchor="middle">${l}</text><text class="nl" x="${x + 75}" y="${1150 - hh - 20}" fill="${i === data.length - 1 ? P.ungu : P.jingga}" font-family="EB Garamond" font-size="40" text-anchor="middle">${v}</text>`; }).join("");
    s.querySelectorAll(".bt").forEach((b, i) => masuk(tl, b, a.t0 + 0.3 + i * 0.35, "tumbuh", { dur: 0.45 }));
    s.querySelectorAll(".nl").forEach((b, i) => masuk(tl, b, a.t0 + 0.6 + i * 0.35, "pudar"));
  },
  // Bumi di bawah, bulan di atas, menara kertas tumbuh dari Bumi dan melewati bulan.
  bulan(ctx, a, g) {
    const s = kanvas(g), tl = ctx.tl;
    s.innerHTML = `<circle cx="540" cy="2060" r="440" fill="#2F6FB0"/><path d="M200 1760 Q300 1700 420 1740 Q520 1700 600 1760 Q700 1720 820 1780" fill="#4FA068" opacity=".8"/><circle cx="540" cy="2060" r="440" fill="none" stroke="#9FD0F5" stroke-opacity=".5" stroke-width="6" filter="url(#nyala)"/>
      <circle cx="780" cy="560" r="70" fill="#D9D5CC"/><circle cx="760" cy="540" r="12" fill="#B9B4A9"/><circle cx="800" cy="590" r="8" fill="#B9B4A9"/>
      <line x1="140" y1="560" x2="980" y2="560" stroke="${P.teks}" stroke-opacity=".35" stroke-width="2" stroke-dasharray="12 10"/><text x="150" y="540" fill="${P.teks}" font-family="Inter" font-size="30" opacity=".7">bulan · 384.400 km</text>
      <rect class="menara" x="520" y="430" width="40" height="1200" fill="${P.jingga}" filter="url(#nyala)"/><text class="ujung" x="590" y="440" fill="${P.ungu}" font-family="EB Garamond" font-size="52">439.804 km</text>`;
    const m = s.querySelector(".menara");
    tl.fromTo(m, { scaleY: 0, transformOrigin: "50% 100%" }, { scaleY: 1, duration: a.dur * 0.65, ease: "expo.in", immediateRender: false }, a.t0 + 0.2);
    masuk(tl, s.querySelector(".ujung"), a.t0 + a.dur * 0.7, "pop");
  },
  cta(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<path class="gel" d="M200 760 C330 680 420 700 540 740 S760 800 880 720" stroke="${P.jingga}" stroke-width="6" fill="none" stroke-linecap="round" filter="url(#nyala)"/>`;
    const t = h("div", { style: `position:absolute;top:880px;left:100px;right:100px;text-align:center;font:500 76px/1.1 'EB Garamond';color:${P.teks}`, text: a.judul || "Mau bikin video kayak gini?" }, g);
    const b = h("div", { style: `position:absolute;top:1120px;left:50%;transform:translateX(-50%);white-space:nowrap;font:600 34px Inter;color:${P.jingga};border:2px solid ${P.jingga};padding:14px 34px;border-radius:40px;background:rgba(242,166,90,.08)`, text: a.tombol || "Komen MAU, link aku kirim" }, g);
    const tl = ctx.tl;
    gambar(tl, s.querySelector(".gel"), a.t0, 1.0);
    masuk(tl, t, a.t0 + 0.3, "bawah");
    masuk(tl, b, a.t0 + 0.7, "pop");
  },
};
adegan.default = adegan.lipat;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "lipat", ketY: 1300, teks: "Selembar kertas tipis. Kalau dilipat *42 kali*?", dur: 3.4 },
    { pakai: "tumbuh", teks: "Tiap lipatan, tebalnya *jadi dua kali*.", dur: 3.4 },
    { pakai: "bulan", ketY: 230, teks: "Lipatan ke-42 sudah *melewati bulan*.", dur: 3.6 },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.6 },
  ],
};
