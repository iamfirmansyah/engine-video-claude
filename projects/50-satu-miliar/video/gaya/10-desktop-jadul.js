// 10 · Desktop Jadul — monitor CRT berisi desktop gaya Windows lama: jendela abu bevel, title bar biru,
// kursor panah putih, catatan kuning pixel di atas, scanline + lengkung + vinyet CRT; isi layar = foto piksel & surat.
import { h, kata, ketik, masuk, rng } from "../lib/core.js";
import { gaya, kursor } from "../lib/ui.js";
import { butir } from "../lib/tekstur.js";

export const info = {
  nama: "Desktop Jadul",
  palet: { desktop: "#3B2A45", desktop2: "#532E54", jendela: "#C0C0C0", title: "#0A246A", title2: "#3A6EA5", hijau: "#7CFC9A", kuning: "#F2F0C8", merah: "#E2453C", bingkai: "#D9D6C6" },
  font: ["VT323 (teks layar 44px)", "Silkscreen (label)"],
};
const P = info.palet;

export function setup(ctx) {
  gaya(ctx, `.w98{position:absolute;background:${P.jendela};border:3px solid;border-color:#fff #404040 #404040 #fff;box-shadow:inset -2px -2px #808080,inset 2px 2px #dfdfdf;font:400 46px VT323;color:#111}.w98 .tt{background:linear-gradient(90deg,${P.title},${P.title2});color:#fff;padding:4px 10px;display:flex;justify-content:space-between;font:400 40px VT323}.w98 .tt b{background:${P.jendela};color:#111;width:28px;text-align:center;border:2px solid;border-color:#fff #404040 #404040 #fff;margin-left:4px}`);
  // bingkai monitor
  ctx.lapis("meja", 0, `background:#1A1418`);
  const L = ctx.lapis("layar", 5, `left:40px;right:40px;top:40px;bottom:40px;inset:auto;width:1000px;height:1840px;border-radius:60px;overflow:hidden;background:radial-gradient(ellipse at 50% 45%,${P.desktop2},${P.desktop} 70%)`);
  L.style.left = "40px"; L.style.top = "40px";
  const r = rng(3);
  const ikon = (y, warna, nama) => `<div style="position:absolute;left:40px;top:${y}px;font:400 38px VT323;color:#fff;text-align:center;width:170px;text-shadow:2px 2px 0 #000"><div style="width:96px;height:80px;margin:0 auto 4px;background:${warna};border:3px solid #fff"></div>${nama}</div>`;
  L.innerHTML = [[40, "#C9C9C9", "Komputer"], [200, "#4A7BD0", "Tong Sampah"], [360, "#2B2B2B", "Disket (A:)"], [520, "#E8A13A", "Lukis"], [680, "#5FA36A", "Kartu"], [840, "#F2C230", "Dokumen"]].map(([y, w, n]) => ikon(y, w, n)).join("") + `<div style="position:absolute;left:0;right:0;bottom:0;height:70px;background:${P.jendela};border-top:3px solid #fff;display:flex;align-items:center;padding:0 12px;gap:12px;font:400 30px VT323"><span style="border:3px solid;border-color:#fff #404040 #404040 #fff;padding:0 12px">▣ Mulai</span><span style="margin-left:auto" class="jam">${ctx.N.jam || "19:42"}</span></div>`;
  ctx.layar = L;
  ctx.isi = h("div", { style: "position:absolute;inset:0" }, L);
  ctx.krs = kursor(h("div", { style: "position:absolute;inset:0;z-index:30" }, L), { x: 700, y: 1300, skala: 0.9 });
  // efek CRT di atas layar
  const C = ctx.lapis("crt", 70, "pointer-events:none");
  C.innerHTML = `<div style="position:absolute;left:40px;top:40px;width:1000px;height:1840px;border-radius:60px;background:repeating-linear-gradient(0deg,rgba(0,0,0,.18) 0 2px,transparent 2px 5px);box-shadow:inset 0 0 120px rgba(0,0,0,.75), inset 0 0 0 14px #111"></div><div style="position:absolute;inset:0;border:40px solid ${P.bingkai};border-radius:80px;box-shadow:inset 0 0 0 4px #9F9C8A"></div>`;
  ctx.catatan = ctx.lapis("catatan", 50);
  butir(ctx, { opacity: 0.1, blend: "screen", bergerak: true });
}
// Catatan kuning gaya pixel di atas (narasi).
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:150px;left:110px;right:110px;background:${P.kuning};border:4px solid #222;box-shadow:8px 8px 0 #222;padding:18px 26px;text-align:center;font:400 64px/1.05 VT323;color:#222` }, ctx.catatan);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "muncul", sorot: P.merah });
}
export function jendela(ctx, a, judul, html, { x = 80, y = 420, w = 840, hgt = 700, t = a.t0 + 0.2 } = {}) {
  const j = h("div", { class: "w98", style: `left:${x}px;top:${y}px;width:${w}px;height:${hgt}px`, html: `<div class="tt"><span>${judul}</span><span><b>_</b><b>□</b><b>×</b></span></div><div class="bd" style="position:absolute;inset:44px 8px 8px 8px">${html}</div>` }, ctx.isi);
  j.style.opacity = 0;
  ctx.tl.fromTo(j, { opacity: 1, scale: 0.2 }, { scale: 1, duration: 0.15, ease: "steps(3)", immediateRender: false }, t);
  ctx.tl.set(j, { opacity: 0 }, a.t1);
  return j;
}

// Foto keluarga piksel (SVG berpola titik, warna hangat pudar). jenis: rumah | pantai | ultah | sepeda | sawah | motor
let _ft = 0;
export function foto(jenis = "rumah", { cap = "" } = {}) {
  const id = "ft" + _ft++;
  const org = (x, y, s, baju, rambut = "#2a1a14") => `<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-46" r="9" fill="#e0a878"/><path d="M-9 -52 q9 -10 18 0" fill="${rambut}"/><rect x="-10" y="-36" width="20" height="24" rx="4" fill="${baju}"/><rect x="-9" y="-12" width="7" height="14" fill="#3a3550"/><rect x="2" y="-12" width="7" height="14" fill="#3a3550"/></g>`;
  const isi = {
    rumah: `<rect width="300" height="130" fill="#8fc3e8"/><rect y="130" width="300" height="80" fill="#7bb36a"/><path d="M150 50 L220 100 H80Z" fill="#c0483a"/><rect x="92" y="100" width="116" height="60" fill="#efe1c4"/><rect x="140" y="122" width="22" height="38" fill="#7a5233"/>${org(70, 190, 1.2, "#3a6ea5")}${org(240, 190, 1.2, "#c0483a")}${org(100, 192, 0.8, "#f2c230")}`,
    pantai: `<rect width="300" height="100" fill="#9fd2f2"/><rect y="100" width="300" height="50" fill="#3a8ec4"/><rect y="150" width="300" height="60" fill="#f2dca0"/><circle cx="240" cy="40" r="18" fill="#ffe07a"/>${org(120, 196, 1.2, "#e85a4a")}${org(160, 198, 0.9, "#5fa36a")}`,
    ultah: `<rect width="300" height="210" fill="#e9c9a0"/><rect y="140" width="300" height="70" fill="#a86a3a"/>${org(150, 126, 1.4, "#f2c230")}<rect x="100" y="110" width="100" height="34" rx="6" fill="#fff"/><rect x="100" y="104" width="100" height="12" fill="#f28ca0"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="${116 + i * 16}" y="88" width="4" height="16" fill="#3a6ea5"/><circle cx="${118 + i * 16}" cy="84" r="4" fill="#ffb020"/>`).join("")}<circle cx="40" cy="40" r="20" fill="#e85a4a"/><circle cx="268" cy="54" r="18" fill="#5fa3e8"/><path d="M40 60 v50 M268 72 v40" stroke="#666" stroke-width="2"/>`,
    sepeda: `<rect width="300" height="140" fill="#b9dff2"/><rect y="140" width="300" height="70" fill="#8a8a8a"/><circle cx="120" cy="170" r="22" fill="none" stroke="#222" stroke-width="5"/><circle cx="190" cy="170" r="22" fill="none" stroke="#222" stroke-width="5"/><path d="M120 170 L150 140 L190 170 M150 140 L160 120" stroke="#c0483a" stroke-width="6" fill="none"/>${org(152, 132, 1, "#3a6ea5")}`,
    sawah: `<rect width="300" height="90" fill="#cfe8f2"/>${[0, 1, 2, 3].map((i) => `<rect y="${90 + i * 30}" width="300" height="30" fill="${i % 2 ? "#6aa84f" : "#8cc46a"}"/>`).join("")}${org(200, 170, 1.1, "#e0c070", "#6b4a2a")}`,
    motor: `<rect width="300" height="130" fill="#f2c9a0"/><rect y="130" width="300" height="80" fill="#6a6a70"/><rect x="90" y="140" width="120" height="26" rx="12" fill="#2b4f8a"/><circle cx="104" cy="172" r="16" fill="#222"/><circle cx="196" cy="172" r="16" fill="#222"/>${org(140, 140, 1, "#3a6ea5")}${org(170, 140, 0.8, "#e85a4a")}`,
  }[jenis];
  return `<svg viewBox="0 0 300 210" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" style="display:block"><defs><pattern id="${id}" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#000" opacity=".18"/></pattern></defs>${isi}<rect width="300" height="210" fill="#ffd9a0" opacity=".18"/><rect width="300" height="210" fill="url(#${id})"/>${cap ? `<text x="230" y="190" font-family="VT323" font-size="24" text-anchor="end" fill="#ff8a2a">${cap}</text>` : ""}</svg>`;
}
const kerangka = (isi, alamat, status) => `<div style="position:absolute;inset:0;display:flex;flex-direction:column;background:${P.jendela}"><div style="font:400 36px VT323;padding:2px 10px;display:flex;gap:26px"><u>B</u>erkas <u>U</u>bah <u>L</u>ihat <u>B</u>antuan</div><div style="font:400 34px VT323;padding:2px 10px;display:flex;gap:10px;align-items:center">Alamat <span style="flex:1;background:#fff;border:2px inset #888;padding:0 8px">${alamat}</span></div><div style="flex:1;position:relative;background:#fff;border:3px inset #888;margin:4px">${isi}</div><div style="font:400 32px VT323;padding:2px 10px;border-top:2px solid #888">${status}</div></div>`;

export const adegan = {
  // Ikon disket dibuka -> jendela berisi foto-foto lama + satu berkas teks.
  folder(ctx, a) {
    const f = h("div", { style: `position:absolute;left:400px;top:760px;text-align:center;font:400 44px VT323;color:#fff;text-shadow:2px 2px 0 #000`, html: `<div style="width:150px;height:150px;margin:0 auto 6px;background:#2B2B2B;border:4px solid #111;position:relative"><div style="position:absolute;left:30px;right:30px;top:0;height:50px;background:#C9C9C9"></div><div style="position:absolute;left:24px;right:24px;bottom:12px;height:60px;background:#F2F0C8"></div></div>${a.ikon || "Disket (A:)"}` }, ctx.isi);
    f.style.opacity = 0;
    ctx.tl.set(f, { opacity: 1 }, a.t0);
    ctx.tl.set(f, { opacity: 0 }, a.t1);
    ctx.krs.ke(ctx.tl, a.t0 + 0.2, 480, 860, 0.9);
    ctx.krs.klik(ctx.tl, a.t0 + 1.2);
    ctx.krs.klik(ctx.tl, a.t0 + 1.4);
    ctx.tl.set(f.firstChild, { outline: "4px dashed #fff" }, a.t0 + 1.2);
    const fs = a.foto || [["rumah", "RUMAH_1"], ["pantai", "PANTAI"], ["ultah", "ULTAH_5"], ["sepeda", "SEPEDA"], ["sawah", "MUDIK"], ["motor", "MOTOR_BARU"]];
    const th = fs.map(([j, n]) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px"><div style="width:100%;aspect-ratio:300/210;border:3px solid #444">${foto(j)}</div><div style="font:400 32px VT323;color:#222">${n}.BMP</div></div>`).join("") + `<div style="display:flex;flex-direction:column;align-items:center;gap:4px"><div style="width:70%;aspect-ratio:1;background:#fff;border:3px solid #444;display:grid;place-items:center;font:400 44px VT323;color:#0A246A">≡ txt</div><div style="font:400 32px VT323;color:#C0392B">${a.berkas || "UNTUK_NAK.TXT"}</div></div>`;
    jendela(ctx, a, a.ikon || "Disket (A:)", kerangka(`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding:14px">${th}</div>`, "A:\\", "7 objek · 1,38 MB"), { x: 24, y: 360, w: 952, hgt: 1200, t: a.t0 + 1.5 });
    ctx.krs.ke(ctx.tl, a.t0 + 1.9, 780, 1320, 0.8);
  },
  // Berkas teks dibuka: jendela Catatan mengetik surat pendek.
  surat(ctx, a) {
    const j = jendela(ctx, a, `${a.berkas || "UNTUK_NAK.TXT"} - Catatan`, `<div style="background:#fff;height:100%;padding:24px;border:2px inset #888;font:400 60px/1.15 VT323;color:#111"><div class="m1"></div></div>`, { x: 60, y: 420, w: 900, hgt: 1060, t: a.t0 + 0.1 });
    ketik(j.querySelector(".m1"), { ...a, kata: (a.surat || "Kalau kamu baca ini, berarti komputernya masih hidup. Foto-fotonya Bapak simpan di sini, biar nggak hilang.").split(" ").map((w) => ({ w })) }, ctx.tl, { cps: 48, mulai: a.t0 + 0.4, kursor: "_" });
  },
  // Foto dibuka di penampil: cap tanggal oranye gaya kamera lama, zoom pelan.
  foto(ctx, a) {
    const ft = jendela(ctx, a, `${a.judulFoto || "ULTAH_5.BMP"} - Penampil Gambar`, `<div style="position:absolute;inset:0">${foto(a.jenis || "ultah", { cap: a.cap || "'05 08 14" })}</div>`, { x: 40, y: 520, w: 920, hgt: 700, t: a.t0 + 0.1 });
    ctx.tl.fromTo(ft, { scale: 1 }, { scale: 1.05, duration: a.dur - 0.2, ease: "none", immediateRender: false }, a.t0 + 0.2);
  },
};
adegan.default = adegan.folder;

export const contoh = {
  merek: "MotionStyle",
  jam: "19:42",
  adegan: [
    { pakai: "folder", teks: "Di gudang, komputer lama Bapak *masih nyala*.", dur: 3.2 },
    { pakai: "surat", teks: "Cuma ada satu berkas teks. *Buat aku.*", dur: 3.4 },
    { pakai: "foto", teks: "Fotonya bertanggal *ulang tahunku*.", dur: 3.0 },
  ],
};
