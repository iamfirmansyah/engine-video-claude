// 11 · Tutorial Layar — rekaman layar gaya tutorial: bar REC + timer, stepper 4 langkah lime, judul langkah bernomor,
// jendela aplikasi besar, kursor meluncur + klik, teks diketik di input, chip tombol keyboard, toast sukses.
import { h, kata, masuk } from "../lib/core.js";
import { gaya, kursor, stepper, toast } from "../lib/ui.js";

export const info = {
  nama: "Tutorial Layar",
  palet: { latar: "#0D1114", panel: "#F9FCFC", lime: "#FF9F43", biru: "#6C4CF1", merah: "#FF4D4D", teks: "#14181B", abu: "#9AA3A8" },
  font: ["Inter 800 (judul langkah 46px)", "JetBrains Mono (timer)"],
  catatan: "Jendela aplikasi 960×820 di (60,480). Koordinat kursor relatif frame.",
};
const P = info.palet;

export function setup(ctx) {
  gaya(ctx, `.jnd{position:absolute;left:60px;top:480px;width:960px;height:820px;background:${P.panel};border-radius:20px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.6);font-family:Inter;color:${P.teks}}.jnd .tb{height:56px;background:#E9EEF0;display:flex;gap:10px;align-items:center;padding:0 20px}.jnd .tb i{width:14px;height:14px;border-radius:50%;display:block}.chip{display:inline-grid;place-items:center;min-width:52px;height:52px;padding:0 14px;border-radius:10px;background:#1E2428;border:2px solid #39434A;color:#fff;font:700 24px 'JetBrains Mono';margin-right:8px}`);
  ctx.lapis("latar", 0, `background:${P.latar}`);
  const top = ctx.lapis("top", 40);
  top.innerHTML = `<div style="position:absolute;top:70px;left:60px;font:700 24px 'JetBrains Mono';color:${P.merah}">● REC <span class="tm" style="color:#fff">00:00:00</span></div><div style="position:absolute;top:70px;right:60px;font:600 24px Inter;color:${P.abu}">${ctx.N.app || "Kumpulin"} · Tutorial</div>`;
  const tm = top.querySelector(".tm"), p = { v: 0 };
  ctx.tl.to(p, { v: ctx.total, duration: ctx.total, ease: "none", onUpdate: () => { const s = Math.floor(p.v), f = Math.floor((p.v % 1) * 30); tm.textContent = `00:${String(s).padStart(2, "0")}:${String(f).padStart(2, "0")}`; } }, 0);
  const langkah = ctx.N.langkah || ["Grup", "Anggota", "Iuran", "Bagikan"];
  ctx.step = stepper(top, langkah, { y: 130, aktif: P.lime });
  ctx.A.forEach((a) => { if (a.langkah) ctx.step.aktif(ctx.tl, a.t0 + 0.2, a.langkah - 1); });
  // jendela aplikasi tetap; adegan mengisi .isi
  const J = ctx.lapis("app", 20);
  const j = h("div", { class: "jnd" }, J);
  j.innerHTML = `<div class="tb"><i style="background:#FF5F57"></i><i style="background:#FEBC2E"></i><i style="background:#28C840"></i><div style="margin-left:20px;font:500 20px Inter;color:#667">${ctx.N.app || "Kumpulin"} — ${ctx.N.layar || "Arisan"}</div></div><div class="isi" style="position:absolute;inset:56px 0 0 0"></div>`;
  ctx.isi = j.querySelector(".isi");
  ctx.jnd = j;
  // peta mini "Posisi layar": kotak lime menandai bagian layar yang sedang di-zoom (ciri referensi)
  const mm = h("div", { style: `position:absolute;right:60px;top:1360px;width:200px;height:150px;border:4px solid ${P.lime};border-radius:14px;background:#1E2428;overflow:hidden`, html: `<div style="position:absolute;top:-30px;left:10px;background:${P.lime};color:#111;font:700 18px Inter;padding:2px 10px;border-radius:6px">Posisi layar</div><div style="position:absolute;inset:14px;background:${P.panel};border-radius:6px"></div><div class="pos" style="position:absolute;left:40px;top:40px;width:90px;height:60px;border:3px solid ${P.lime};border-radius:4px"></div>` }, ctx.lapis("mini", 45));
  ctx.mini = mm.querySelector(".pos");
  ctx.judul = ctx.lapis("judul", 50);
  ctx.kam = J; // jendela + kursor di satu lapisan supaya zoom tetap sejajar
  ctx.krs = kursor(J, { x: 900, y: 1500 });
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:250px;left:60px;right:60px;display:flex;gap:18px;align-items:center;font:800 50px/1.1 Inter;color:#fff` }, ctx.judul);
  if (a.langkah) h("span", { style: `flex:none;width:70px;height:70px;border-radius:16px;background:${P.lime};color:#111;display:grid;place-items:center`, text: a.langkah }, b);
  else if (a.selesai) h("span", { style: `flex:none;width:70px;height:70px;border-radius:16px;background:${P.lime};color:#111;display:grid;place-items:center`, text: "✓" }, b);
  const k = h("div", {}, b);
  const kk = h("div", {}, k);
  if (a.sub) h("div", { style: `font:500 26px Inter;color:${P.abu};margin-top:6px`, text: a.sub }, k);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(kk, a, ctx.tl, { mode: "muncul", sorot: P.lime });
}
// Zoom kamera ke titik (x,y frame) seperti rekaman layar tutorial; kembali ke 1 di awal adegan.
export function zoom(ctx, a, x, y, k = 1.6, t = a.t0 + 0.6, d = 0.6) {
  if (ctx.mini) ctx.tl.to(ctx.mini, { x: (x - 540) / 9, y: (y - 900) / 9, duration: d, ease: "power3.inOut" }, t);
  ctx.tl.to(ctx.kam, { scale: 1, duration: 0.3, ease: "power2.out" }, a.t0);
  ctx.tl.to(ctx.kam, { scale: k, transformOrigin: `${x}px ${y}px`, duration: d, ease: "power3.inOut" }, t);
}
export function isiLayar(ctx, a, html) {
  const s = h("div", { html, style: "position:absolute;inset:0;padding:30px" }, ctx.isi);
  s.style.opacity = 0;
  ctx.tl.set(s, { opacity: 1 }, a.t0);
  if (a.i < ctx.A.length - 1) ctx.tl.set(s, { opacity: 0 }, a.t1);
  return s;
}
export function chip(ctx, g, keys, t) {
  g.style.zIndex = 30;
  const c = h("div", { style: "position:absolute;left:60px;top:1340px", html: keys.map((k) => `<span class="chip">${k}</span>`).join("") }, g);
  masuk(ctx.tl, c, t, "bawah", { dur: 0.25 });
}
const baris = (nama, total, st) => `<div style="display:flex;justify-content:space-between;padding:16px 0;border-bottom:1px solid #E3E8EA;font:500 26px Inter"><span>${nama}</span><span>${total}</span><span style="color:${st === "Jalan" ? "#1F9D55" : "#D97706"};font-weight:700">${st}</span></div>`;

export const adegan = {
  daftar(ctx, a, g) {
    const s = isiLayar(ctx, a, `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px"><div style="font:800 34px Inter">Grup arisan</div><div class="btn" style="background:${P.biru};color:#fff;font:700 24px Inter;padding:14px 22px;border-radius:12px">+ Grup Baru</div></div>${baris("RT 04 Melati", "10 orang", "Jalan")}${baris("Alumni SMP 2", "8 orang", "Kocok")}${baris("Ibu-ibu PKK", "15 orang", "Jalan")}${baris("Kantor Lt. 3", "6 orang", "Jalan")}`);
    ctx.krs.ke(ctx.tl, a.t0 + 0.3, 880, 620, 0.8);
    ctx.krs.klik(ctx.tl, a.t0 + 1.2);
    zoom(ctx, a, 540, 620, 1.15, a.t0 + 0.2);
    ctx.tl.to(s.querySelector(".btn"), { scale: 0.94, duration: 0.08, yoyo: true, repeat: 1 }, a.t0 + 1.2);
  },
  pelanggan(ctx, a, g) {
    const s = isiLayar(ctx, a, `<div style="font:700 24px Inter;color:#667;margin-bottom:10px">Tambah anggota</div><div style="border:3px solid ${P.biru};border-radius:12px;padding:16px 20px;font:500 30px Inter"><span class="in"></span><span class="kr" style="color:${P.biru}">|</span></div><div class="dd" style="margin-top:8px;border-radius:12px;box-shadow:0 10px 30px rgba(0,0,0,.15);background:#fff;overflow:hidden"><div class="o1" style="padding:16px 20px;font:500 28px Inter"><b>Sit</b>i Aminah · 0812…31</div><div style="padding:16px 20px;font:500 28px Inter">Pak <b>Sit</b>ompul · 0857…09</div></div>`);
    const inp = s.querySelector(".in");
    ["s", "si", "sit"].forEach((t, i) => ctx.tl.set(inp, { innerHTML: t }, a.t0 + 0.4 + i * 0.18));
    masuk(ctx.tl, s.querySelector(".dd"), a.t0 + 1.0, "atas", { dur: 0.2 });
    chip(ctx, g, ["S", "I", "T"], a.t0 + 0.4);
    ctx.krs.ke(ctx.tl, a.t0 + 1.0, 420, 720, 0.5);
    ctx.krs.klik(ctx.tl, a.t0 + 1.6);
    zoom(ctx, a, 540, 600, 1.18, a.t0 + 0.2);
    ctx.tl.to(s.querySelector(".o1"), { background: "#E8F0FF", duration: 0.1 }, a.t0 + 1.4);
  },
  kirim(ctx, a, g) {
    const s = isiLayar(ctx, a, `<div style="font:700 24px Inter;color:#667">Iuran per bulan</div><div style="font:900 90px Inter;margin:10px 0 6px">Rp100.000</div><div style="font:600 28px Inter;color:#667;margin-bottom:40px">× 12 anggota · kocok tiap tanggal 5</div><div style="display:flex;gap:20px;justify-content:flex-end"><div style="padding:18px 26px;border-radius:12px;background:#EEF2F4;font:700 26px Inter">Salin aturan</div><div class="kr" style="padding:18px 32px;border-radius:12px;background:${P.biru};color:#fff;font:700 26px Inter">⤴ Bagikan link</div></div>`);
    ctx.krs.ke(ctx.tl, a.t0 + 0.2, 900, 860, 0.7);
    ctx.krs.klik(ctx.tl, a.t0 + 1.0);
    zoom(ctx, a, 540, 760, 1.15, a.t0 + 0.2);
    g.style.zIndex = 30;
    const t = toast(g, a.toast || "Link terbagi!", a.toastSub || "12 anggota diundang ke grup", { y: 1400, ikonBg: P.biru });
    masuk(ctx.tl, t, a.t0 + 1.3, "bawah");
  },
};
adegan.default = adegan.daftar;

export const contoh = {
  merek: "MotionStyle",
  app: "Kumpulin",
  adegan: [
    { pakai: "daftar", langkah: 1, teks: "Ketuk *Grup Baru*", sub: "Pojok kanan, warna ungu", dur: 2.8 },
    { pakai: "pelanggan", langkah: 2, teks: "Masukkan *anggota*", sub: "Ketik namanya, pilih dari kontak", dur: 3.0 },
    { pakai: "kirim", langkah: 4, teks: "Ketuk *Bagikan*", sub: "Semua anggota dapat link", dur: 3.0 },
  ],
};
