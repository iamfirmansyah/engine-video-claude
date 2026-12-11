// Komponen UI bersama (HTML): ponsel, kartu, kursor, gelembung chat, tombol, stepper, toast, marquee.
import { h } from "./core.js";

export function gaya(ctx, css) { h("style", { text: css }, ctx.root); }

// Ponsel: kembalikan {hp, layar}. layar = div isi (lebar w-2*bezel).
export function ponsel(parent, { x = 540, y = 960, w = 600, hgt = 1240, bezel = 18, warna = "#111", radius = 70, layarBg = "#fff" } = {}) {
  const hp = h("div", { class: "ponsel", style: `position:absolute;left:${x - w / 2}px;top:${y - hgt / 2}px;width:${w}px;height:${hgt}px;border-radius:${radius}px;background:${warna};box-shadow:0 40px 80px rgba(0,0,0,.45), inset 0 0 0 3px rgba(255,255,255,.12)` }, parent);
  const layar = h("div", { class: "layar", style: `position:absolute;inset:${bezel}px;border-radius:${radius - bezel}px;overflow:hidden;background:${layarBg}` }, hp);
  h("div", { style: `position:absolute;top:${bezel + 14}px;left:50%;transform:translateX(-50%);width:${w * 0.28}px;height:34px;border-radius:20px;background:${warna};z-index:9` }, hp);
  return { hp, layar };
}
// Kursor panah SVG + cincin klik. klik(tl, t) memunculkan cincin & menekan sedikit.
export function kursor(parent, { warna = "#fff", tepi = "#111", skala = 1, x = 540, y = 960 } = {}) {
  const k = h("div", { class: "kursor-ui", style: `position:absolute;left:0;top:0;width:60px;height:60px;z-index:80;transform-origin:0 0` }, parent);
  k.innerHTML = `<div class="cincin" style="position:absolute;left:-30px;top:-30px;width:60px;height:60px;border-radius:50%;border:5px solid ${warna};opacity:0"></div><svg width="${46 * skala}" height="${60 * skala}" viewBox="0 0 46 60"><path d="M3 3 L3 48 L15 37 L24 57 L32 53 L23 34 L40 34 Z" fill="${warna}" stroke="${tepi}" stroke-width="3.5" stroke-linejoin="round"/></svg>`;
  window.gsap.set(k, { x, y });
  return {
    el: k,
    ke(tl, t, x2, y2, d = 0.6) { tl.to(k, { x: x2, y: y2, duration: d, ease: "power2.inOut" }, t); },
    klik(tl, t) {
      const c = k.querySelector(".cincin");
      tl.fromTo(c, { scale: 0.3, opacity: 0.9 }, { scale: 1.4, opacity: 0, duration: 0.45, ease: "power2.out", immediateRender: false }, t);
      tl.to(k.querySelector("svg"), { scale: 0.85, duration: 0.08, transformOrigin: "0 0" }, t);
      tl.to(k.querySelector("svg"), { scale: 1, duration: 0.12 }, t + 0.1);
    },
  };
}
// Gelembung chat. sisi "kiri" (masuk) | "kanan" (keluar).
export function gelembung(parent, teks, { sisi = "kiri", bg = "#fff", fg = "#111", nama = null, namaWarna = "#E9572B", w = 420, font = "600 30px Inter", jam = "21.47" } = {}) {
  const b = h("div", { class: "bubble", style: `position:relative;max-width:${w}px;margin:${sisi === "kiri" ? "0 auto 14px 0" : "0 0 14px auto"};background:${bg};color:${fg};font:${font};line-height:1.3;padding:14px 20px 10px;border-radius:${sisi === "kiri" ? "6px 26px 26px 26px" : "26px 6px 26px 26px"};box-shadow:0 2px 0 rgba(0,0,0,.08)` }, parent);
  if (nama) h("div", { style: `font:700 22px Inter;color:${namaWarna};margin-bottom:4px`, text: nama }, b);
  h("div", { html: teks }, b);
  if (jam) h("div", { style: "font:500 18px Inter;opacity:.5;text-align:right;margin-top:2px", text: jam }, b);
  return b;
}
export function tombol(parent, teks, { bg = "#FFD23F", fg = "#111", font = "800 40px Rubik", pad = "20px 44px", radius = 60, bayang = "0 8px 0 rgba(0,0,0,.25)", x = null, y = null } = {}) {
  const pos = x != null ? `position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-50%);` : "";
  return h("div", { class: "tombol", style: `${pos}display:inline-block;white-space:nowrap;background:${bg};color:${fg};font:${font};padding:${pad};border-radius:${radius}px;box-shadow:${bayang}`, text: teks }, parent);
}
export function kartu(parent, { x, y, w, hgt = null, bg = "#fff", radius = 28, pad = 32, bayang = "0 18px 40px rgba(0,0,0,.18)", rot = 0, html = "" }) {
  return h("div", { class: "kartu", html, style: `position:absolute;left:${x}px;top:${y}px;width:${w}px;${hgt ? `height:${hgt}px;` : ""}background:${bg};border-radius:${radius}px;padding:${pad}px;box-shadow:${bayang};transform:rotate(${rot}deg)` }, parent);
}
// Pita berjalan (marquee). Gerak dihitung dari timeline: geser satu lebar pola tiap `per` detik.
export function marquee(ctx, parent, teks, { y = 60, rot = -4, bg = "#111", fg = "#C8F560", font = "800 40px Rubik", per = 4 } = {}) {
  const wrap = h("div", { style: `position:absolute;left:-200px;right:-200px;top:${y}px;height:78px;background:${bg};transform:rotate(${rot}deg);overflow:hidden` }, parent);
  const isi = h("div", { style: `position:absolute;left:0;top:0;white-space:nowrap;font:${font};color:${fg};line-height:78px`, text: (teks + "   ✦   ").repeat(14) }, wrap);
  const lebar = 1400;
  for (let t = 0; t < ctx.total; t += per) ctx.tl.fromTo(isi, { x: 0 }, { x: -lebar, duration: Math.min(per, ctx.total - t), ease: "none", immediateRender: false }, t);
  return wrap;
}
// Stepper n langkah; aktif(tl, t, i) menandai langkah i selesai.
export function stepper(parent, label, { x = 60, y = 150, w = 960, aktif = "#C8F560", mati = "rgba(255,255,255,.15)", font = "600 22px Inter", fg = "#fff" } = {}) {
  const box = h("div", { style: `position:absolute;left:${x}px;top:${y}px;width:${w}px;display:flex;gap:10px` }, parent);
  const el = label.map((l, i) => h("div", { style: `flex:1;text-align:center;padding:8px 0;border-radius:10px;background:${mati};color:${fg};font:${font}`, text: `${i + 1} ${l}` }, box));
  return { box, el, aktif: (tl, t, i) => tl.to(el[i], { background: aktif, color: "#111", duration: 0.2 }, t) };
}
export function toast(parent, judul, sub, { y = 1720, bg = "#fff", ikon = "✓", ikonBg = "#2BB673" } = {}) {
  return h("div", { class: "toast", style: `position:absolute;left:60px;right:60px;top:${y}px;background:${bg};border-radius:22px;padding:22px 26px;display:flex;gap:20px;align-items:center;box-shadow:0 20px 40px rgba(0,0,0,.3);font:600 28px Inter`, html: `<div style="width:56px;height:56px;border-radius:14px;background:${ikonBg};color:#fff;display:grid;place-items:center;font:800 32px Inter">${ikon}</div><div><div style="font:800 30px Inter">${judul}</div><div style="opacity:.6;font:500 24px Inter">${sub}</div></div>` }, parent);
}
// Timer lingkaran (kuis): sisa n detik dari t0 ke t1.
export function timerBulat(ctx, parent, t0, t1, { x = 860, y = 1060, r = 70, warna = "#3CCB8F", font = "800 60px Rubik", fg = "#fff" } = {}) {
  const box = h("div", { style: `position:absolute;left:${x - r - 10}px;top:${y - r - 10}px;width:${2 * r + 20}px;height:${2 * r + 20}px` }, parent);
  const L = 2 * Math.PI * r;
  box.innerHTML = `<svg width="${2 * r + 20}" height="${2 * r + 20}"><circle cx="${r + 10}" cy="${r + 10}" r="${r}" fill="rgba(0,0,0,.35)" stroke="rgba(255,255,255,.2)" stroke-width="12"/><circle class="busur" cx="${r + 10}" cy="${r + 10}" r="${r}" fill="none" stroke="${warna}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${L}" transform="rotate(-90 ${r + 10} ${r + 10})"/></svg><div class="n" style="position:absolute;inset:0;display:grid;place-items:center;font:${font};color:${fg}"></div>`;
  const n = box.querySelector(".n"), sisa = Math.round(t1 - t0);
  ctx.tl.fromTo(box.querySelector(".busur"), { strokeDashoffset: 0 }, { strokeDashoffset: L, duration: t1 - t0, ease: "none", immediateRender: false }, t0);
  n.textContent = sisa;
  for (let k = 1; k <= sisa; k++) ctx.tl.set(n, { innerHTML: String(sisa - k) }, t0 + k);
  return box;
}
