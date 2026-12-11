// 24 · Piksel 16-bit — kanvas 270×480 diperbesar 4× tanpa penghalusan, palet terbatas, tokoh piksel BULAT bergaris
// gelap (digambar prosedural dari lingkaran & kotak piksel), latar berlapis dengan dither, cahaya lentera bertingkat,
// kunang-kunang berkedip, kotak dialog RPG (huruf per huruf + ▼), "!" / "?!" di atas kepala, guncangan, bidikan dekat
// badan penuh, kartu pilihan A/B bergambar piksel + kursor tangan. Contoh cerita fiktif: "Hutan Kunang-kunang".
import { h, ketik, masuk, rng } from "../lib/core.js";
import { gaya } from "../lib/ui.js";

export const info = {
  nama: "Piksel 16-bit",
  palet: { langit: "#0E1530", langit2: "#1B2A4A", hutan: "#12261F", hutan2: "#1E3D2F", daun: "#2F6B45", air: "#1F4E7A", air2: "#3F86B8", kunang: "#E8FF7A", lentera: "#FFC94A", jas: "#F2C230", jas2: "#C9921E", kulit: "#F2B48C", bot: "#D23B3B", celana: "#3B5BA8", dialog: "#141A36", bingkai: "#E8E4FF", garis: "#140E1A" },
  font: ["Press Start 2P (dialog 28px)", "Silkscreen (label)"],
  catatan: "Tokoh: anak(c, x, y, u, {jalan, eks, arah, tengok}) — u = ukuran piksel (3 biasa, 6 bidikan dekat). Latar: hutan(c,t) / sungai(c,t). Gambar ulang tiap frame di render(t) (seek-safe).",
};
const P = info.palet;
const RW = 270, RH = 480;

// ---------- primitif piksel ----------
const kp = (c, x, y, w, hh, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(hh)); };
// Lingkaran piksel terisi (pusat cx,cy, jari-jari r dalam satuan u).
function bulat(c, cx, cy, r, u, col) {
  c.fillStyle = col;
  for (let j = -r; j <= r; j++) { const w = Math.round(Math.sqrt(Math.max(0, r * r - j * j + r * 0.6))); c.fillRect(Math.round(cx - w * u), Math.round(cy + j * u), Math.round((2 * w + 1) * u), Math.round(u)); }
}
// Bentuk + garis luar: gambar versi 1u lebih besar di warna garis lalu isi.
const garisBulat = (c, cx, cy, r, u, col) => { bulat(c, cx, cy, r + 1, u, P.garis); bulat(c, cx, cy, r, u, col); };
const garisKotak = (c, x, y, w, hh, u, col) => { kp(c, x - u, y - u, w + 2 * u, hh + 2 * u, P.garis); kp(c, x, y, w, hh, col); };

// Tokoh anak berjas hujan kuning bertudung + lentera. (x,y) = titik kaki, u = ukuran piksel.
// o.jalan: 0|1 (fase langkah), o.eks: senyum|kaget|takut|ragu|takjub, o.arah: 1|-1, o.tengok: wajah mendongak, o.t: waktu (nyala).
export function anak(c, x, y, u, o = {}) {
  const ar = o.arah || 1, j = o.jalan || 0, U = (n) => n * u;
  c.save(); c.translate(x, y); c.scale(ar, 1);
  // bayangan tanah
  c.globalAlpha = 0.35; kp(c, U(-8), U(-1), U(16), U(2), "#000"); c.globalAlpha = 1;
  // kaki + bot
  const kakiY = [j ? -1 : 0, j ? 0 : -1];
  [[-4, kakiY[0]], [1, kakiY[1]]].forEach(([kx, ky]) => { garisKotak(c, U(kx), U(-8 + ky), U(3), U(5), u, P.celana); garisKotak(c, U(kx - 0.5), U(-3 + ky), U(4), U(3), u, P.bot); kp(c, U(kx - 0.5), U(-3 + ky), U(4), U(1), "#F06A6A"); });
  // jas hujan (trapesium membulat)
  kp(c, U(-7), U(-21), U(14), U(15), P.garis);
  for (let yy = -20; yy < -7; yy++) { const hw = 5 + Math.round((yy + 20) / 5); kp(c, U(-hw), U(yy), U(2 * hw), u, P.jas); kp(c, U(hw - 2), U(yy), U(2), u, P.jas2); }
  kp(c, U(-6), U(-8), U(12), U(2), P.jas2);
  kp(c, U(-0.5), U(-19), U(1), U(11), P.jas2); [-17, -14, -11].forEach((yy) => kp(c, U(0.5), U(yy), U(1), U(1), P.garis));
  garisKotak(c, U(-5), U(-12), U(3), U(2), u, P.jas2);
  // lengan belakang (turun) + lengan depan memegang lentera ke depan
  garisKotak(c, U(-8), U(-19), U(2), U(8), u, P.jas); kp(c, U(-8), U(-11), U(2), U(2), P.kulit);
  garisKotak(c, U(4), U(-18), U(6), U(3), u, P.jas); kp(c, U(9), U(-18), U(2), U(3), P.kulit);
  // lentera tergantung dari tangan depan
  const lx = U(10), ly = U(-15), nyala = 0.85 + 0.15 * Math.sin((o.t || 0) * 9);
  [[18, 0.06], [12, 0.09], [7, 0.14]].forEach(([r, al]) => { c.globalAlpha = al * nyala; bulat(c, lx, ly + U(5), r, u, "#FFB84A"); });
  c.globalAlpha = 1;
  kp(c, lx - U(0.5), ly, U(1), U(2), P.garis); garisKotak(c, lx - U(2), ly + U(2), U(4), U(6), u, "#FFE7A0"); kp(c, lx - U(1), ly + U(3), U(2), U(3), P.lentera); kp(c, lx - U(2.5), ly + U(1.5), U(5), U(1), "#5A3A22"); kp(c, lx - U(2.5), ly + U(8), U(5), U(1), "#5A3A22");
  // kepala: tudung kuning + wajah
  const hy = U(-28 + (o.tengok ? -1 : 0));
  garisBulat(c, 0, hy, 8, u, P.jas); bulat(c, U(2), hy - U(5), 3, u, "#FFD966");
  bulat(c, U(1), hy + U(1), 6, u, P.kulit);
  kp(c, U(-4), hy - U(5), U(10), U(3), "#4A2E1C"); kp(c, U(-5), hy - U(3), U(3), U(2), "#4A2E1C"); kp(c, U(5), hy - U(3), U(2), U(2), "#4A2E1C");
  kp(c, U(-7), hy + U(4), U(15), U(2), P.jas2);
  const eY = hy + U(o.tengok ? -1 : 0), eks = o.eks || "senyum";
  [[-2, eY], [4, eY]].forEach(([ex, ey]) => {
    if (eks === "senyum") { kp(c, U(ex - 1), ey, U(3), U(1), P.garis); kp(c, U(ex - 1), ey - u, U(1), U(1), P.garis); kp(c, U(ex + 1), ey - u, U(1), U(1), P.garis); }
    else { const big = eks === "kaget" || eks === "takjub"; kp(c, U(ex - 1), ey - U(1), U(big ? 3 : 2), U(big ? 3 : 2), P.garis); kp(c, U(ex - 1), ey - U(1), U(1), U(1), "#fff"); }
  });
  if (eks === "takut" || eks === "ragu") { kp(c, U(-3), eY - U(3), U(3), U(1), "#4A2E1C"); kp(c, U(3), eY - U(3), U(3), U(1), "#4A2E1C"); }
  kp(c, U(-4), hy + U(3), U(2), U(1), "#F08A8A"); kp(c, U(5), hy + U(3), U(2), U(1), "#F08A8A");
  const mY = hy + U(4);
  if (eks === "kaget" || eks === "takjub") { kp(c, U(0), mY - u, U(2), U(2), "#7A2420"); }
  else if (eks === "takut" || eks === "ragu") { kp(c, U(-1), mY, U(1), U(1), P.garis); kp(c, U(0), mY - u, U(1), U(1), P.garis); kp(c, U(1), mY, U(1), U(1), P.garis); kp(c, U(2), mY - u, U(1), U(1), P.garis); }
  else { kp(c, U(-1), mY - u, U(4), U(1), P.garis); kp(c, U(-2), mY - U(2), U(1), U(1), P.garis); kp(c, U(3), mY - U(2), U(1), U(1), P.garis); }
  c.restore();
}
// Kunang-kunang: titik kuning-hijau berkedip dengan pendar; formasi "panah" bila o.panah.
function kunang(c, t, n = 26, { panah = 0 } = {}) {
  const r = rng(77);
  for (let i = 0; i < n; i++) {
    let x = 20 + r() * 230 + Math.sin(t * 1.3 + i) * 8, y = 130 + r() * 200 + Math.cos(t * 1.1 + i * 2) * 6;
    if (panah > 0) { const tx = i < 14 ? 150 + i * 6 : 210 + (i - 14) * (i % 2 ? 4 : -4) * 0.9, ty = i < 14 ? 210 : 210 + (i % 2 ? -1 : 1) * (i - 13) * 4; x += (tx - x) * panah; y += (ty - y) * panah; }
    const on = (Math.sin(t * 5 + i * 1.7) + 1) / 2;
    c.globalAlpha = 0.2 * on; kp(c, x - 3, y - 3, 7, 7, P.kunang);
    c.globalAlpha = 0.4 + 0.6 * on; kp(c, x, y, 2, 2, P.kunang);
  }
  c.globalAlpha = 1;
}
function pohonPiksel(c, x, y, s, warna, warna2) {
  kp(c, x - 3 * s, y - 40 * s, 6 * s, 40 * s, "#2A1E16");
  bulat(c, x, y - 52 * s, 16, s, warna); bulat(c, x - 12 * s, y - 42 * s, 11, s, warna); bulat(c, x + 12 * s, y - 44 * s, 12, s, warna); bulat(c, x - 4 * s, y - 58 * s, 7, s, warna2);
}
// Latar hutan malam berlapis: langit dither, bulan, siluet pohon jauh, pohon dekat, tanah berumput, kabut.
export function hutan(c, t) {
  const r = rng(12);
  for (let y = 0; y < RH + 200; y += 3) { c.fillStyle = y < 260 ? (y % 6 && y > 140 ? P.langit2 : P.langit) : P.hutan; c.fillRect(0, y, RW, 3); }
  for (let i = 0; i < 40; i++) { c.globalAlpha = 0.4 + r() * 0.6; kp(c, r() * RW, 100 + r() * 120, 1, 1, "#fff"); } c.globalAlpha = 1;
  bulat(c, 210, 130, 12, 1, "#FFF3C4"); bulat(c, 214, 127, 9, 1, P.langit);
  for (let i = 0; i < 9; i++) { const x = i * 34 - 10; bulat(c, x, 250, 22, 1, "#16303A"); kp(c, x - 2, 250, 4, 40, "#16303A"); }
  kp(c, 0, 280, RW, 120, P.hutan);
  pohonPiksel(c, 30, 380, 1.4, P.hutan2, P.daun); pohonPiksel(c, 250, 386, 1.5, P.hutan2, P.daun);
  for (let i = 0; i < RW; i += 3) { c.fillStyle = (i / 3) % 2 ? "#24502F" : "#1C3F26"; c.fillRect(i, 376, 3, 4); if (r() < 0.3) { kp(c, i, 372, 1, 4, "#3E8A4E"); } }
  kp(c, 0, 380, RW, 260, "#163222");
  for (let x = 0; x < RW; x += 3) for (let y = 300; y < 372; y += 3) if (((x + y) / 3) % 2 === 0 && r() < 0.12 + 0.08 * Math.sin(t + x / 40)) { c.globalAlpha = 0.25; kp(c, x, y, 3, 3, "#9FC4C0"); }
  c.globalAlpha = 1;
  // latar depan di bawah dialog: semak + batu berlumut
  for (let i = 0; i < 6; i++) bulat(c, 20 + i * 48, 560 + (i % 2) * 10, 14, 1, i % 2 ? "#1E4A2C" : "#183D25");
}
// Latar sungai: tepian, air bergaris bergerak, jembatan tali reyot (kiri), rakit berlentera (kanan).
export function sungai(c, t, { sorot = null } = {}) {
  hutan(c, t);
  kp(c, 0, 330, RW, 60, P.air);
  for (let i = 0; i < 18; i++) { const y = 336 + (i % 6) * 8, x = ((i * 47 + t * 30) % (RW + 40)) - 20; kp(c, x, y, 14, 1, P.air2); }
  // tepian tanah tempat tokoh berdiri
  kp(c, 104, 326, 64, 18, "#3A2A1C"); kp(c, 100, 322, 72, 6, "#2E5A36"); for (let x = 102; x < 170; x += 4) kp(c, x, 318 + (x % 8 ? 0 : -2), 1, 4, "#4FA060");
  // jembatan tali kiri
  c.globalAlpha = sorot === "B" ? 0.45 : 1;
  for (let x = 6; x < 120; x += 8) { const sag = Math.sin(((x - 6) / 114) * Math.PI) * 14 + Math.sin(t * 3 + x) * 1.2; kp(c, x, 318 + sag, 6, 4, x % 24 === 6 ? "#4A2E1C" : "#7A5232"); if (x % 32 === 6) kp(c, x + 2, 304 + sag, 1, 14, "#C9B48A"); }
  for (let x = 6; x < 120; x += 2) { const sag = Math.sin(((x - 6) / 114) * Math.PI) * 14; kp(c, x, 302 + sag, 2, 1, "#C9B48A"); }
  kp(c, 2, 290, 5, 40, "#4A2E1C"); kp(c, 118, 290, 5, 40, "#4A2E1C");
  c.globalAlpha = sorot === "A" ? 0.45 : 1;
  // rakit kanan dengan lentera
  const ry = 352 + Math.sin(t * 2) * 1.5;
  for (let i = 0; i < 7; i++) kp(c, 170 + i * 11, ry, 10, 8, i % 2 ? "#8A5A34" : "#A06A3E");
  kp(c, 168, ry + 2, 80, 1, "#C9B48A"); kp(c, 202, ry - 30, 2, 30, "#4A2E1C");
  [[16, 0.08], [10, 0.12]].forEach(([rr, al]) => { c.globalAlpha = al; bulat(c, 203, ry - 34, rr, 1, "#FFB84A"); });
  c.globalAlpha = 1; kp(c, 199, ry - 38, 8, 9, "#FFE7A0"); kp(c, 201, ry - 36, 4, 5, P.lentera);
  for (let i = 0; i < 6; i++) kp(c, 150 + i * 4, 320 - (i % 3) * 4, 1, 14 + (i % 3) * 4, "#3E8A4E");
}

export function setup(ctx) {
  gaya(ctx, `.dlg{position:absolute;left:50px;right:50px;top:1250px;min-height:200px;background:${P.dialog};border:8px solid ${P.bingkai};box-shadow:0 0 0 8px ${P.dialog},0 0 0 14px #3B3F6B;padding:30px 34px;font:400 30px/1.6 'Press Start 2P';color:#fff;image-rendering:pixelated}.dlg .kursor{color:${P.lentera}}`);
  const L = ctx.lapis("piksel", 5);
  const cv = h("canvas", { width: RW, height: RH, style: "position:absolute;left:0;top:0;width:1080px;height:1920px;image-rendering:pixelated" }, L);
  const c2d = cv.getContext("2d");
  c2d.imageSmoothingEnabled = false;
  ctx.dialog = ctx.lapis("dialog", 50);
  ctx.render = (t) => {
    const a = ctx.A.find((x) => t >= x.t0 && t < x.t1) || ctx.A[ctx.A.length - 1];
    const u = t - a.t0, gun = a.guncang && u > 0.3 && u < 0.9 ? (Math.floor(u * 30) % 2 ? 2 : -2) : 0;
    c2d.setTransform(1, 0, 0, 1, gun, -110);
    (ctx.gambar[a.pakai] || ctx.gambar.default)(c2d, u, a, t);
    c2d.setTransform(1, 0, 0, 1, 0, 0);
  };
  const tanda = (c, x, y, s, col) => { c.fillStyle = col; c.font = "16px 'Press Start 2P'"; c.fillText(s, x, y); };
  ctx.gambar = {
    // Berjalan masuk hutan, ranting patah "KRAK!", kaget.
    default(c, u, a, t) {
      hutan(c, t); kunang(c, t, 14);
      const x = 60 + Math.min(u, 1.4) * 34, jl = u < 1.4 ? Math.floor(u * 6) % 2 : 0;
      anak(c, x, 372 - jl, 3, { jalan: jl, eks: u > 1.5 ? "kaget" : "senyum", t });
      if (a.teriak && u > 1.4) { tanda(c, 150, 190 + (Math.floor(u * 20) % 2) * 2, "KRAK!", "#FF8A3D"); tanda(c, x - 4, 262 - (u < 1.6 ? 6 : 0), "!", "#FF4D4D"); }
    },
    // Kunang-kunang berkumpul membentuk panah; anak mendongak takjub.
    kunang(c, u, a, t) {
      hutan(c, t);
      kunang(c, t, 26, { panah: Math.min(1, Math.max(0, (u - 0.4) / 1.4)) });
      anak(c, 90, 372, 3, { eks: "takjub", tengok: true, t });
      if (u > 1.8) tanda(c, 150, 180, "ting!", P.kunang);
    },
    // Tepi sungai: jembatan reyot vs rakit; anak menoleh kiri-kanan, "?!".
    sungai(c, u, a, t) {
      sungai(c, t);
      kunang(c, t, 10);
      anak(c, 136, 324, 3, { eks: "ragu", arah: Math.floor(u * 1.4) % 2 ? -1 : 1, t });
      if (u > 0.6) tanda(c, 126, 230, "?!", "#FF4D4D");
    },
    // Bidikan dekat badan penuh: anak besar ragu, lentera berkedip.
    dekat(c, u, a, t) {
      hutan(c, t); kunang(c, t, 18);
      anak(c, 130, 380, 6.5, { eks: u < 1.2 ? "ragu" : "takut", t });
    },
    pilih(c, u, a, t) { sungai(c, t); kunang(c, t, 10); },
  };
}
// Kotak dialog RPG bawah.
export function teks(ctx, a) {
  const b = h("div", { class: "dlg" }, ctx.dialog);
  h("div", { style: `position:absolute;top:-36px;left:20px;background:${P.dialog};border:6px solid ${P.bingkai};padding:6px 12px;font:400 18px 'Press Start 2P';color:${P.lentera}`, text: a.nama || "BIMA" }, b);
  const k = h("div", {}, b);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  ketik(k, a, ctx.tl, { cps: 22, kursor: " ▼", sorot: P.lentera });
}
// Ikon barang piksel (SVG crispEdges 16×16) untuk slot tas.
const BARANG = {
  tali: `<svg viewBox="0 0 16 16" width="100%" height="100%" shape-rendering="crispEdges"><rect width="16" height="16" fill="#0E1530"/>${[[4, 4], [5, 3], [6, 3], [7, 3], [8, 3], [9, 3], [10, 4], [11, 5], [11, 6], [10, 7], [9, 8], [8, 8], [7, 8], [6, 8], [5, 9], [4, 10], [4, 11], [5, 12], [6, 12], [7, 12], [8, 12], [9, 12], [10, 12], [11, 11]].map(([x, y]) => `<rect x="${x}" y="${y}" width="1" height="1" fill="#C9A26B"/>`).join("")}<rect x="12" y="10" width="1" height="2" fill="#7A5232"/></svg>`,
  papan: `<svg viewBox="0 0 16 16" width="100%" height="100%" shape-rendering="crispEdges"><rect width="16" height="16" fill="#0E1530"/><rect x="2" y="6" width="12" height="4" fill="#A06A3E"/><rect x="2" y="6" width="12" height="1" fill="#C98A52"/><rect x="4" y="8" width="1" height="1" fill="#4A2E1C"/><rect x="11" y="8" width="1" height="1" fill="#4A2E1C"/></svg>`,
  toples: `<svg viewBox="0 0 16 16" width="100%" height="100%" shape-rendering="crispEdges"><rect width="16" height="16" fill="#0E1530"/><rect x="4" y="3" width="8" height="2" fill="#7A5232"/><rect x="4" y="5" width="8" height="9" fill="#9FD8F0" opacity=".45"/><rect x="4" y="5" width="1" height="9" fill="#D8F3FF"/>${[[6, 7], [9, 9], [7, 11], [10, 6]].map(([x, y]) => `<rect x="${x}" y="${y}" width="1" height="1" fill="${P.kunang}"/>`).join("")}</svg>`,
};
const TANGAN = `<svg viewBox="0 0 16 16" width="96" height="96" shape-rendering="crispEdges"><path d="M5 1h2v6h1V5h2v2h1V6h2v2h1v5h-1v2H5v-2H4v-2H3V8h2z" fill="#fff" stroke="${P.garis}" stroke-width="1"/></svg>`;

export const adegan = {
  default() {},
  kunang() {},
  sungai() {},
  dekat(ctx, a, g) {
    const n = h("div", { style: `position:absolute;left:700px;top:420px;font:400 40px 'Press Start 2P';color:${P.kunang};text-shadow:0 0 12px ${P.kunang}`, text: "...?" }, g);
    masuk(ctx.tl, n, a.t0 + 0.8, "pop", { dur: 0.2 });
  },
  // Layar isi tas RPG: tiga slot barang bernomor, kursor tangan melompat antar slot, slot menyala bergantian.
  tas(ctx, a, g) {
    h("div", { style: `position:absolute;inset:0;background:rgba(14,21,48,.78)` }, g);
    const j = h("div", { style: `position:absolute;top:300px;left:50%;transform:translateX(-50%);white-space:nowrap;background:${P.dialog};border:8px solid ${P.bingkai};padding:20px 30px;font:400 40px 'Press Start 2P';color:#fff`, text: a.judul || "ISI TAS (3/3)" }, g);
    masuk(ctx.tl, j, a.t0 + 0.1, "pop", { dur: 0.2 });
    const isi = a.barang || [["1", "Tali", "tali"], ["2", "Papan", "papan"], ["3", "Kunang", "toples"]];
    const warna = ["#3FD1C6", "#FF9A3D", P.kunang];
    const slot = isi.map(([n, l, k], i) => {
      const e = h("div", { style: `position:absolute;top:540px;left:${60 + i * 330}px;width:300px;height:470px;background:${P.dialog};border:8px solid ${P.bingkai};text-align:center;font:400 26px/1.5 'Press Start 2P';color:#fff;padding:22px;box-sizing:border-box`, html: `<div style="font-size:54px;color:${warna[i]};text-align:left">${n}</div><div style="height:200px;margin:14px 0;border:4px solid ${warna[i]}">${BARANG[k]}</div>${l}` }, g);
      masuk(ctx.tl, e, a.t0 + 0.4 + i * 0.2, "pop", { dur: 0.25 });
      return e;
    });
    const tg = h("div", { style: `position:absolute;left:150px;top:930px;z-index:5`, html: TANGAN }, g);
    tg.style.opacity = 0;
    ctx.tl.set(tg, { opacity: 1 }, a.t0 + 1.0);
    [0, 1, 2, 1].forEach((k, i) => { const t = a.t0 + 1.2 + i * 0.45; ctx.tl.to(tg, { x: k * 330, duration: 0.3, ease: "steps(4)" }, t); ctx.tl.to(slot[k], { borderColor: warna[k], duration: 0.05 }, t + 0.3); ctx.tl.to(slot[k], { borderColor: P.bingkai, duration: 0.05 }, t + 0.7); });
    const q = h("div", { style: `position:absolute;top:1080px;left:0;right:0;text-align:center;font:400 30px 'Press Start 2P';color:${P.kunang}`, text: a.tanya || "Cuma satu yang muat..." }, g);
    masuk(ctx.tl, q, a.t0 + 2.4, "pop", { dur: 0.2 });
  },
};

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { teks: "Hutan itu mendadak *sunyi*...", teriak: true, guncang: true, dur: 3.0 },
    { pakai: "kunang", teks: "Kunang-kunang berkumpul... *membentuk panah*.", dur: 3.2 },
    { pakai: "sungai", teks: "Jembatan talinya *putus di tengah*.", dur: 3.6 },
    { pakai: "dekat", teks: "Minyak lenteranya *tinggal sedikit*.", dur: 2.8 },
    { pakai: "tas", teks: "Bawa barang nomor berapa? *Ketik di komentar!*", nama: "KAMU", dur: 3.4 },
  ],
};
