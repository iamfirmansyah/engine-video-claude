// 39 · Showreel "Claude made this" (iklan/tutorial produk) — gaya STIKER: garis tinta
// 4–6 px + bayangan keras 9px 9px 0 #1b1d24, kertas krem bergradasi + grain, aksen oranye #ff5a1f, judul Inter 800 dengan
// kata kunci Fraunces italic oranye. Satu dunia: antar adegan kamera WHIP-PAN (expo 0,4 dtk + blur gerak, latar titik ikut
// geser). Maskot Claude asli (Clawd piksel) memandu dengan gelembung bicara & ganti mata. Kejadian visual tiap 0,3–0,8 dtk.
import { h, masuk, rng } from "../lib/core.js";
import { clawd } from "./kita/clawd.js";

export const info = {
  nama: "Showreel Claude Made This",
  palet: { kertas: "#f6f1e8", kertas2: "#e2d8c8", tinta: "#1b1d24", oranye: "#ff5a1f", oranyeMuda: "#ff8a5c", hijau: "#2fb36b", kuning: "#ffd60a" },
  font: ["Inter 800/900 (judul 84px, angka 300px)", "Fraunces italic 500 (kata kunci oranye)", "JetBrains Mono 700 (chip)"],
  catatan: "Adegan: judul | fitur | angka | hp | banding | cta. a.bicara = gelembung maskot; a.mata = N|H|W|C|X|S|L (normal, ^^, melotot, tutup, X, bintang, hati); a.arah = kanan|kiri|bawah|atas (arah whip).",
};
const P = info.palet;
const STK = `background:#fff;border:5px solid ${P.tinta};border-radius:22px;box-shadow:9px 9px 0 ${P.tinta};box-sizing:border-box`;

export function setup(ctx) {
  ctx.lapis("latar", 0, `background:radial-gradient(70% 60% at 30% 20%,${P.kertas},#ebe3d6 70%,${P.kertas2})`);
  // latar titik (ikut geser saat whip) + grain
  ctx.titik = h("div", { style: `position:absolute;left:-1080px;top:-1920px;width:3240px;height:5760px;background-image:radial-gradient(${P.tinta}22 3px,transparent 3.5px);background-size:60px 60px` }, ctx.lapis("titik", 1));
  const gr = h("div", { style: `position:absolute;inset:-40px;opacity:.1;mix-blend-mode:multiply;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2' seed='7'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E")` }, ctx.lapis("grain", 58));
  for (let i = 0; i < ctx.total * 12; i++) ctx.tl.set(gr, { x: ((i * 37) % 40) - 20, y: ((i * 53) % 40) - 20 }, i / 12);
  // maskot tetap di layar bawah, gelembung bicara di atasnya
  const M = ctx.lapis("maskot", 52);
  const bungkus = h("div", { style: "position:absolute;left:600px;top:1590px;width:400px;height:300px;transform:scale(1.5);transform-origin:50% 100%" }, M);
  const mas = h("div", { style: "position:absolute;inset:0;transform-origin:50% 100%", html: clawd("cw") }, bungkus);
  ctx.mas = mas;
  ctx.bub = h("div", { style: `position:absolute;right:430px;top:1430px;${STK};border-radius:38px 38px 8px 38px;padding:10px 30px;font:900 40px/1.2 Inter;letter-spacing:-.5px;max-width:560px;transform-origin:100% 100%;opacity:0` }, M);
  ctx.judul = ctx.lapis("judul", 51);
  ctx.chip = h("div", { style: `position:absolute;right:50px;top:120px;height:60px;padding:0 24px;border-radius:30px;background:${P.tinta};color:${P.kertas};font:700 26px/60px 'JetBrains Mono';letter-spacing:1px;white-space:nowrap`, html: `<b style="color:${P.oranyeMuda}">●</b> ${ctx.N.chip || "CLAUDE MADE THIS"}` }, ctx.lapis("chip", 53));
  ctx.acak = rng(11);
  ["H", "W", "C", "X", "S", "L"].forEach((e) => ctx.tl.set(mas.querySelector("#cw-e" + e), { opacity: 0 }, 0));
  ctx.tl.set(mas.querySelector("#cw-eN"), { opacity: 1 }, 0);
}
// Mata maskot + mulut.
function mata(ctx, k, t) {
  const m = ctx.mas;
  ["N", "H", "W", "C", "X", "S", "L"].forEach((e) => ctx.tl.set(m.querySelector("#cw-e" + e), { opacity: e === k ? 1 : 0 }, t));
  ctx.tl.set(m.querySelector("#cw-mSm"), { opacity: k === "H" || k === "N" ? 1 : 0 }, t);
  ctx.tl.set(m.querySelector("#cw-mOo"), { opacity: k === "W" ? 1 : 0 }, t);
}
function lompat(ctx, t, tinggi = 70) {
  const tl = ctx.tl, m = ctx.mas;
  tl.to(m, { scaleY: 0.8, scaleX: 1.14, duration: 0.08, ease: "power2.out" }, t);
  tl.to(m, { y: -tinggi, scaleY: 1.12, scaleX: 0.92, duration: 0.18, ease: "power2.out" }, t + 0.08);
  tl.to(m, { y: 0, scaleY: 1, scaleX: 1, duration: 0.24, ease: "bounce.out" }, t + 0.26);
}
// Judul kinetik di atas: kata pop berputar, *kata* = Fraunces italic oranye.
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;left:60px;right:60px;top:${a.judulY || 230}px;font:800 84px/1.04 Inter;letter-spacing:-3px;color:${P.tinta}` }, ctx.judul);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.to(b, { opacity: 0, y: -40, duration: 0.12, ease: "power2.in" }, a.t1 - 0.12);
  a.kata.forEach((k) => {
    const w = h("span", { text: k.w, style: `display:inline-block;margin-right:.22em;${k.hl ? `font:italic 500 1.12em Fraunces;color:${P.oranye};letter-spacing:-1px` : ""}` }, b);
    ctx.tl.fromTo(w, { opacity: 0, y: 60, scale: 1.35, rotation: 7 }, { opacity: 1, y: 0, scale: 1, rotation: 0, duration: 0.17, ease: "back.out(3)", immediateRender: false }, k.t);
    w.style.opacity = 0;
  });
  // maskot: mata + gelembung + lompat di tiap adegan
  mata(ctx, a.mata || "N", a.t0);
  lompat(ctx, a.t0 + 0.05, 50);
  if (a.bicara) {
    ctx.tl.set(ctx.bub, { innerHTML: a.bicara }, a.t0);
    ctx.tl.fromTo(ctx.bub, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2.6)", immediateRender: false }, a.t0 + 0.35);
    ctx.tl.to(ctx.bub, { opacity: 0, scale: 0.8, duration: 0.12 }, a.t1 - 0.15);
  }
}
// Whip-pan: adegan lama keluar ke satu arah, baru masuk dari arah berlawanan, blur gerak; latar titik ikut geser.
const ARAH = { kanan: [-1, 0], kiri: [1, 0], bawah: [0, -1], atas: [0, 1] };
export function transisi(ctx, prev, a) {
  const [dx, dy] = ARAH[a.arah || (a.i % 2 ? "kanan" : "bawah")], tl = ctx.tl, d = 0.4;
  tl.fromTo(prev.g, { x: 0, y: 0, filter: "blur(0px)" }, { x: dx * 1300, y: dy * 2100, filter: "blur(18px)", duration: d, ease: "expo.in", immediateRender: false }, a.t0 - d * 0.5);
  tl.fromTo(a.g, { x: -dx * 1300, y: -dy * 2100, filter: "blur(18px)" }, { x: 0, y: 0, filter: "blur(0px)", duration: d, ease: "expo.out", immediateRender: false }, a.t0 - d * 0.1);
  const bx = (a.i * 37) % 300, by = (a.i * 53) % 300;
  tl.to(ctx.titik, { x: dx * 600 + bx * (dx ? 0 : 1) - 150, y: dy * 600 + by * (dy ? 0 : 1) - 150, duration: d, ease: "expo.inOut" }, a.t0 - d * 0.5);
  tl.fromTo(ctx.chip, { scale: 1 }, { scale: 1.2, duration: 0.12, yoyo: true, repeat: 1, immediateRender: false }, a.t0);
}
// Ritme: pop berurutan tiap ~0,35 dtk + punch kecil pada wadah.
function ritme(ctx, a, els, mulai = 0.3, jeda = 0.35, jenis = "pop") { els.forEach((e, i) => masuk(ctx.tl, e, a.t0 + mulai + i * jeda, jenis, { dur: 0.3 })); }
function punch(ctx, el, t) { ctx.tl.fromTo(el, { scale: 1 }, { scale: 1.06, duration: 0.08, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t); }
const kotak = (g, css, html = "") => h("div", { style: `position:absolute;${STK};${css}`, html }, g);

export const adegan = {
  // Kartu judul produk + stempel.
  judul(ctx, a, g) {
    const k = kotak(g, `left:70px;right:70px;top:540px;height:720px;padding:50px;display:flex;flex-direction:column;justify-content:center;gap:18px;transform:rotate(-2deg)`,
      `<div style="font:700 28px 'JetBrains Mono';color:${P.oranye};letter-spacing:2px">${a.label || "PRODUK BARU"}</div><div style="font:900 118px/.95 Inter;letter-spacing:-5px">${a.nama || "MotionStyle"}<span style="font:italic 500 1em Fraunces;color:${P.oranye}"> ${a.nama2 || "Studio"}</span></div><div style="font:600 46px/1.25 Inter;color:#4a4c58">${a.sub || "Video animasi dari ketikan, digambar pakai kode."}</div>`);
    const st = h("div", { style: `position:absolute;right:100px;top:1200px;border:6px solid ${P.oranye};color:${P.oranye};border-radius:14px;padding:0 22px;font:900 54px/80px Inter;background:rgba(255,255,255,.7);transform:rotate(-8deg)`, text: a.stempel || "100% KODE" }, g);
    masuk(ctx.tl, k, a.t0 + 0.2, "pop");
    masuk(ctx.tl, st, a.t0 + 0.8, "cap", { dur: 0.3 });
    punch(ctx, k, a.t0 + 1.4);
  },
  // Daftar fitur: baris bernomor muncul berirama, centang hijau.
  fitur(ctx, a, g) {
    const items = a.item || ["Pilih gaya", "Tulis naskah", "Render MP4"];
    const k = kotak(g, `left:80px;right:80px;top:520px;padding:30px 36px`);
    const rows = items.map((t, i) => h("div", { style: `display:flex;align-items:center;gap:26px;padding:34px 0;border-top:${i ? `3px dashed #d9d1c3` : "none"};font:800 66px Inter;letter-spacing:-1.5px`, html: `<b style="flex:none;width:96px;height:70px;border-radius:12px;border:4px solid ${P.tinta};font:700 36px/62px 'JetBrains Mono';text-align:center;background:${[P.kuning, "#9fd8ff", "#ffb3a0", "#b9f0c8"][i % 4]}">0${i + 1}</b><span style="flex:1">${t}</span><i class="cek" style="font-style:normal;color:${P.hijau};font-size:56px">✓</i>` }, k));
    masuk(ctx.tl, k, a.t0 + 0.15, "pop");
    ritme(ctx, a, rows, 0.4, 0.4, "kiri");
    ritme(ctx, a, rows.map((r) => r.querySelector(".cek")), 0.6, 0.4, "pop");
  },
  // Angka raksasa oranye bertepi tinta + catatan serif.
  angka(ctx, a, g) {
    const n = h("div", { style: `position:absolute;left:0;right:0;top:700px;text-align:center;font:900 380px/.8 Inter;letter-spacing:-16px;color:${P.oranye};-webkit-text-stroke:7px ${P.tinta};paint-order:stroke fill;text-shadow:12px 12px 0 ${P.tinta}`, text: a.angka || "63" }, g);
    const c = h("div", { style: `position:absolute;left:0;right:0;top:1330px;text-align:center;font:italic 500 80px Fraunces;color:${P.oranye}`, text: a.catatan || "gaya video siap pakai" }, g);
    ctx.tl.fromTo(n, { opacity: 0, scale: 2.6 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power4.in", immediateRender: false }, a.t0 + 0.2);
    masuk(ctx.tl, c, a.t0 + 0.7, "bawah");
    for (let t = 1.1; t < a.dur - 0.3; t += 0.6) punch(ctx, n, a.t0 + t);
    // burst garis di sekitar angka
    const s = h("svg", { viewBox: "0 0 1080 1920", width: 1080, height: 1920, style: "position:absolute;inset:0", html: Array.from({ length: 12 }, (_, i) => { const r = (i / 12) * Math.PI * 2; return `<path class="br" d="M${540 + Math.cos(r) * 380} ${860 + Math.sin(r) * 330} L${540 + Math.cos(r) * 500} ${860 + Math.sin(r) * 430}" stroke="${P.tinta}" stroke-width="9" stroke-linecap="round"/>`; }).join("") }, g);
    s.querySelectorAll(".br").forEach((b, i) => masuk(ctx.tl, b, a.t0 + 0.45 + i * 0.02, "pudar", { dur: 0.15 }));
  },
  // HP stiker dengan layar aplikasi: kartu-kartu mengalir masuk.
  hp(ctx, a, g) {
    const hp = h("div", { style: `position:absolute;left:250px;top:430px;width:580px;height:1060px;border-radius:70px;background:${P.tinta};padding:20px;box-sizing:border-box;box-shadow:14px 14px 0 rgba(27,29,36,.9)` }, g);
    const sc = h("div", { style: `position:relative;width:100%;height:100%;border-radius:52px;overflow:hidden;background:${P.kertas};padding:70px 26px 0;box-sizing:border-box` }, hp);
    const it = (a.layar || ["Gaya: Kartun Outline", "Naskah: 4 adegan", "Render: 18 dtk", "✓ final.mp4"]).map((t, i) => h("div", { style: `${STK};border-width:4px;box-shadow:6px 6px 0 ${P.tinta};border-radius:18px;padding:26px;margin-bottom:24px;font:800 40px Inter;${i === 3 ? `background:${P.hijau};color:#fff` : ""}`, text: t }, sc));
    masuk(ctx.tl, hp, a.t0 + 0.15, "bawah");
    ritme(ctx, a, it, 0.5, 0.4, "bawah");
    const cur = h("div", { style: "position:absolute;left:700px;top:1300px;width:70px;height:70px", html: `<svg viewBox="0 0 24 24" width="70" height="70"><path d="M3 2 L20 12 L12 14 L9 21 Z" fill="#fff" stroke="${P.tinta}" stroke-width="2"/></svg>` }, g);
    ctx.tl.fromTo(cur, { x: 120, y: 200 }, { x: -140, y: -330, duration: 0.6, ease: "power2.inOut", immediateRender: false }, a.t0 + a.dur - 0.9);
    ctx.tl.fromTo(it[it.length - 1], { scale: 1 }, { scale: 0.92, duration: 0.08, yoyo: true, repeat: 1, immediateRender: false }, a.t0 + a.dur - 0.3);
  },
  // Sebelum vs sesudah: dua kartu stiker, panah, coret merah di kiri.
  banding(ctx, a, g) {
    const L = kotak(g, `left:60px;top:560px;width:450px;height:560px;padding:30px;transform:rotate(-3deg);background:#eceae4`, `<div style="font:700 28px 'JetBrains Mono';color:#8a8c96">${a.kiriLabel || "DULU"}</div><div style="font:800 54px/1.1 Inter;margin-top:16px;color:#6a6c76">${a.kiri || "Edit manual berhari-hari"}</div>`);
    const R = kotak(g, `right:60px;top:600px;width:450px;height:560px;padding:30px;transform:rotate(2deg)`, `<div style="font:700 28px 'JetBrains Mono';color:${P.oranye}">${a.kananLabel || "SEKARANG"}</div><div style="font:800 54px/1.1 Inter;margin-top:16px">${a.kanan || "Ketik, render, <span style='font:italic 500 1.1em Fraunces;color:#ff5a1f'>selesai</span>"}</div>`);
    const co = h("svg", { viewBox: "0 0 450 560", width: 450, height: 560, style: "position:absolute;left:60px;top:560px;transform:rotate(-3deg)", html: `<path class="co" d="M40 520 L410 60" stroke="#e5322d" stroke-width="16" stroke-linecap="round"/>` }, g);
    masuk(ctx.tl, L, a.t0 + 0.2, "kiri"); masuk(ctx.tl, R, a.t0 + 0.6, "kanan");
    masuk(ctx.tl, co.querySelector(".co"), a.t0 + 1.0, "gambar", { dur: 0.3 });
    punch(ctx, R, a.t0 + 1.5);
  },
  cta(ctx, a, g) {
    const st = h("div", { style: `position:absolute;left:0;right:0;top:620px;text-align:center`, html: `<div style="display:inline-block;border:8px solid ${P.oranye};color:${P.oranye};border-radius:20px;padding:6px 34px;font:900 86px/1.1 Inter;background:rgba(255,255,255,.75);transform:rotate(-6deg)">${a.stempel || "COBA SEKARANG"}</div><div style="margin-top:50px;display:inline-block;${STK};border-radius:40px;padding:14px 40px;font:700 40px 'JetBrains Mono'">${a.tautan || "Komen “MAU” ⬇"}</div>` }, g);
    masuk(ctx.tl, st.firstChild, a.t0 + 0.2, "cap", { dur: 0.3 });
    masuk(ctx.tl, st.lastChild, a.t0 + 0.6, "bawah");
    lompat(ctx, a.t0 + 0.9, 90); lompat(ctx, a.t0 + 1.5, 60);
  },
};
adegan.default = adegan.judul;

export const contoh = {
  chip: "CLAUDE MADE THIS",
  adegan: [
    { pakai: "judul", teks: "Bikin video *animasi* dari ketikan.", bicara: "Halo! Aku yang gambar 👋", mata: "H", dur: 2.8 },
    { pakai: "angka", teks: "Ada *enam puluh tiga* gaya siap pakai.", bicara: "Pilih satu aja!", mata: "S", arah: "kanan", dur: 2.6 },
    { pakai: "fitur", teks: "Caranya cuma *tiga* langkah.", bicara: "Gampang kan?", mata: "N", arah: "bawah", dur: 3.0 },
    { pakai: "hp", teks: "Hasilnya langsung *MP4*.", bicara: "Tinggal upload!", mata: "W", arah: "kiri", dur: 2.8 },
    { pakai: "cta", teks: "Mau *coba*?", bicara: "Komen MAU ya!", mata: "L", arah: "atas", dur: 2.4 },
  ],
};
