// 34 · Promo Kilat — magenta bersinar radial, pita marquee miring atas-bawah, judul raksasa stroke hitam,
// produk di polaroid + label harga coret, cap "-50%" berputar, hitung mundur, voucher, tombol checkout diklik.
import { h, kata, masuk, goyang, hitung } from "../lib/core.js";
import { gaya, marquee, kursor } from "../lib/ui.js";
import { butir } from "../lib/tekstur.js";

export const info = {
  nama: "Promo Kilat",
  palet: { magenta: "#E2561F", magenta2: "#F07A3A", lemon: "#FFD23F", hitam: "#1E2240", putih: "#FFFFFF", krem: "#FBF4E5", kuning: "#FFE14D" },
  font: ["Titan One (judul 170px, stroke hitam)", "Rubik 800 (label)"],
};
const P = info.palet;

export function setup(ctx) {
  gaya(ctx, `.pol{position:absolute;background:#fff;padding:18px 18px 70px;box-shadow:0 18px 30px rgba(0,0,0,.35);border:4px solid ${P.hitam}}.tag{position:absolute;background:${P.krem};border:4px solid ${P.hitam};border-radius:10px;padding:16px 22px 16px 46px;font:800 26px Rubik;color:${P.hitam};box-shadow:6px 6px 0 ${P.hitam}}.tag:before{content:"";position:absolute;left:14px;top:50%;width:16px;height:16px;margin-top:-8px;border-radius:50%;border:4px solid ${P.hitam}}`);
  const L = ctx.lapis("latar", 0, `background:repeating-conic-gradient(from 0deg at 50% 45%,${P.magenta} 0 7.5deg,${P.magenta2} 7.5deg 15deg)`);
  ctx.tl.fromTo(L, { rotation: 0 }, { rotation: 30, duration: ctx.total, ease: "none", scale: 1.6 }, 0);
  window.gsap.set(L, { scale: 1.6 });
  const M = ctx.lapis("pita", 60);
  marquee(ctx, M, `${ctx.N.pita1 || "BELI 3 BAYAR 2"} ✦ ${(ctx.N.merek || "LAPAK HALAMAN").toUpperCase()} ✦ ${ctx.N.pita2 || "AKHIR PEKAN"}`, { y: 30, rot: -4, bg: P.hitam, fg: P.lemon });
  marquee(ctx, M, `${ctx.N.pita2 || "AKHIR PEKAN"} ✦ ${(ctx.N.merek || "LAPAK HALAMAN").toUpperCase()} ✦ ${ctx.N.pita1 || "BELI 3 BAYAR 2"}`, { y: 1800, rot: -4, bg: P.hitam, fg: P.lemon, per: 5 });
  h("div", { style: `position:absolute;top:170px;left:60px;display:flex;gap:12px;align-items:center;font:800 26px Rubik;color:#fff`, html: `<span style="width:44px;height:44px;border-radius:10px;background:${P.lemon};border:3px solid ${P.hitam};display:grid;place-items:center;color:${P.hitam}">▣</span>${ctx.N.merek || "Lapak Halaman"}` }, M);
  h("div", { style: `position:absolute;top:174px;right:60px;font:800 22px Rubik;color:${P.hitam};background:${P.lemon};border:3px solid ${P.hitam};padding:6px 12px;border-radius:8px`, text: ctx.N.batas || "S.D. MINGGU 17.00" }, M);
  ctx.judul = ctx.lapis("judul", 50);
  butir(ctx, { opacity: 0.08 });
}
export function teks(ctx, a) {
  if (!a.besar) return;
  const b = h("div", { style: `position:absolute;top:360px;left:40px;right:40px;text-align:center;font:400 ${a.ukuran || 150}px/0.95 'Titan One';color:#fff;-webkit-text-stroke:12px ${P.hitam};paint-order:stroke fill;text-shadow:10px 12px 0 ${P.hitam};transform:rotate(-4deg)` }, ctx.judul);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "pop", sorot: P.lemon });
}
// Produk polaroid + label harga (normal dicoret, harga kilat).
export function produk(ctx, g, a, p, { x = 150, y = 560, rot = -3, t = a.t0 + 0.2 } = {}) {
  const k = h("div", { class: "pol", style: `left:${x}px;top:${y}px;width:520px;transform:rotate(${rot}deg)`, html: `<div style="height:520px;background:${p.bg || "#EFE7DA"};display:grid;place-items:center;font-size:260px">${p.svg || p.emoji || ""}</div><div style="position:absolute;bottom:16px;left:20px;font:800 30px Rubik;color:${P.hitam}">${p.nama}<div style="font:500 20px Rubik;opacity:.6">${p.ket || ""}</div></div>` }, g);
  masuk(ctx.tl, k, t, "jatuh", { dur: 0.5 });
  const tg = h("div", { class: "tag", style: `left:${x + 360}px;top:${y + 520}px;transform:rotate(8deg)`, html: `<div style="font:700 18px Rubik;opacity:.6">${p.labelNormal || "HARGA NORMAL"}</div><div style="text-decoration:line-through;text-decoration-color:#E5484D;text-decoration-thickness:4px">${p.normal}</div><div style="margin-top:8px;background:${P.hitam};color:${P.lemon};padding:4px 10px;font:800 18px Rubik;display:inline-block">${p.labelKilat || "HARGA KILAT"}</div><div style="font:800 44px Rubik">${p.kilat}</div>` }, g);
  masuk(ctx.tl, tg, t + 0.4, "pop");
  const cap = h("div", { style: `position:absolute;left:${x + 400}px;top:${y - 60}px;width:200px;height:200px;border-radius:50%;background:${P.lemon};border:5px solid ${P.hitam};display:grid;place-items:center;font:400 56px 'Titan One';color:${P.hitam};clip-path:polygon(${[...Array(24)].map((_, i) => { const r = i % 2 ? 42 : 50, an = (i / 24) * Math.PI * 2; return `${50 + r * Math.cos(an)}% ${50 + r * Math.sin(an)}%`; }).join(",")})`, text: p.cap || "-50%" }, g);
  masuk(ctx.tl, cap, t + 0.6, "cap", { rot: 12 });
  ctx.tl.to(cap, { rotation: 40, duration: a.dur, ease: "none" }, t + 1);
}

// Tumpukan buku bekas (gambar kode, pengganti emoji): 3 buku bersampul warna, punggung berjudul garis, pita pembatas.
export const bukuTumpuk = () => `<svg width="440" height="420" viewBox="0 0 440 420">${[["#2D6CDF", 300, -4], ["#F2A93B", 220, 3], ["#2E9E6A", 140, -2]].map(([c, y, r], i) => `<g transform="rotate(${r} 220 ${y})"><rect x="${50 + i * 14}" y="${y}" width="${340 - i * 20}" height="74" rx="8" fill="${c}" stroke="#241D29" stroke-width="6"/><rect x="${70 + i * 14}" y="${y + 10}" width="${300 - i * 20}" height="54" rx="4" fill="#FBF4E5" opacity=".9"/><path d="M${90 + i * 14} ${y + 30} h${150 - i * 10} M${90 + i * 14} ${y + 46} h${100 - i * 10}" stroke="${c}" stroke-width="8" stroke-linecap="round"/><path d="M${330 - i * 6} ${y} v84 l14 -12 l14 12 v-84" fill="#E5484D" stroke="#241D29" stroke-width="4"/></g>`).join("")}<ellipse cx="220" cy="400" rx="170" ry="14" fill="#000" opacity=".15"/></svg>`;

export const adegan = {
  judul(ctx, a, g) {
    const s = h("div", { style: `position:absolute;top:1100px;left:0;right:0;text-align:center;font:400 70px 'Titan One';color:${P.kuning};-webkit-text-stroke:8px ${P.hitam};paint-order:stroke fill;transform:rotate(-4deg)`, text: a.sub || "SEMUA RAK" }, g);
    masuk(ctx.tl, s, a.t0 + 0.8, "cap");
    goyang(ctx.tl, ctx.judul, a.t0 + 0.6, 20);
  },
  produk(ctx, a, g) { produk(ctx, g, a, a.produk); },
  mundur(ctx, a, g) {
    h("div", { style: `position:absolute;inset:0;background:${P.hitam}` }, g);
    h("div", { style: `position:absolute;top:640px;left:0;right:0;text-align:center;font:400 60px 'Titan One';color:${P.lemon}`, html: a.batas || "CUMA SAMPAI<br>MINGGU SORE" }, g);
    const n = h("div", { style: `position:absolute;top:960px;left:0;right:0;text-align:center;font:400 160px 'Titan One';color:#fff;letter-spacing:.04em` }, g);
    const p = { v: (a.jam ?? 47) * 3600 + 59 * 60 + 59 };
    const f = (v) => { const s = Math.max(0, Math.round(v)); return `${String(Math.floor(s / 3600)).padStart(2, "0")}:${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };
    n.textContent = f(p.v);
    ctx.tl.to(p, { v: p.v - 6, duration: a.dur, ease: "none", onUpdate: () => (n.textContent = f(p.v)) }, a.t0);
  },
  voucher(ctx, a, g) {
    const v = h("div", { style: `position:absolute;top:620px;left:100px;right:100px;height:300px;background:${P.krem};border:5px solid ${P.hitam};border-radius:20px;display:flex;box-shadow:10px 10px 0 ${P.hitam}`, html: `<div style="width:280px;background:${P.lemon};border-right:5px dashed ${P.hitam};display:grid;place-items:center;font:800 30px Rubik;text-align:center">${a.vLabel || "ONGKIR"}<br><span style="font:400 54px 'Titan One'">${a.vNilai || "NOL"}</span></div><div style="flex:1;padding:36px;font:700 22px Rubik">KODE VOUCHER<div style="margin-top:14px;border:4px dashed ${P.hitam};padding:14px;font:400 60px 'Titan One';text-align:center" class="kd"></div><div style="margin-top:10px;opacity:.6">${a.vSyarat || "Berlaku untuk 3 buku ke atas"}</div></div>` }, g);
    masuk(ctx.tl, v, a.t0 + 0.1, "jatuh", { dur: 0.5 });
    const kd = v.querySelector(".kd");
    const kode = a.kode || "BACA3";
    kode.split("").forEach((c, i) => ctx.tl.set(kd, { innerHTML: kode.slice(0, i + 1) }, a.t0 + 0.7 + i * 0.08));
    const b = h("div", { style: `position:absolute;top:1040px;left:100px;right:100px;text-align:center;background:${P.lemon};border:5px solid ${P.hitam};border-radius:20px;padding:30px;font:400 56px 'Titan One';color:${P.hitam};box-shadow:10px 10px 0 ${P.hitam}`, text: a.tombol || "Borong sekarang →" }, g);
    masuk(ctx.tl, b, a.t0 + 1.1, "bawah");
    const k = kursor(g, { x: 900, y: 1600, warna: "#fff" });
    k.ke(ctx.tl, a.t0 + 1.4, 820, 1110, 0.5);
    k.klik(ctx.tl, a.t0 + 2.0);
    ctx.tl.to(b, { x: 6, y: 6, boxShadow: `4px 4px 0 ${P.hitam}`, duration: 0.08 }, a.t0 + 2.0);
  },
};
adegan.default = adegan.judul;

export const contoh = {
  merek: "Lapak Halaman",
  adegan: [
    { pakai: "judul", besar: true, teks: "BELI 3, *BAYAR 2!*", ukuran: 170, sub: "SEMUA RAK", dur: 2.4 },
    { pakai: "produk", tanpaTeks: true, teks: "", produk: { svg: bukuTumpuk(), nama: "Paket Novel Bekas", ket: "3 judul, kondisi 90%", labelNormal: "3 BUKU BIASANYA", normal: "Rp135.000", labelKilat: "AKHIR PEKAN", kilat: "Rp90.000", cap: "3=2", bg: "#F3E3C7" }, dur: 2.6 },
    { pakai: "mundur", tanpaTeks: true, teks: "", dur: 2.0 },
    { pakai: "voucher", tanpaTeks: true, teks: "", dur: 2.8 },
  ],
};
