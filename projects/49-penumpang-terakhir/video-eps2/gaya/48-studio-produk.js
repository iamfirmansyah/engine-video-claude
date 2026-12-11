// 48 · Studio Produk HP 3D (iklan / showreel app) — HP titanium 3D melayang di latar gelap hangat bercincin, layar = UI app
// DOM asli yang dipin ke layar HP tiap frame (homografi), kamera spline mulus + whip, ikon app 3D melompat keluar layar,
// ketukan jari + kartu terbang ke keranjang, peta rute + cincin hitung mundur + notifikasi, kartu stempel + cap GRATIS,
// angka raksasa bergulir, penutup logo + tombol unduh. Judul kinetik bawah kata per kata (kata *sorot* kuning), flash +
// punch tiap ketukan. Mesin HP: gaya/kita/hp3d.js (dari project preview-showreel-hp).
import { h } from "../lib/core.js";

export const info = {
  nama: "Studio Produk HP 3D",
  palet: { latar: "#0b0604", coklat: "#1E120C", krem: "#F4E7D3", kuning: "#FFC81F", karamel: "#B9875A", hijau: "#1f9d55", merah: "#e0452b" },
  font: ["Bricolage Grotesque 800 (judul 118px, angka 460px)", "DM Sans 500–800 (UI app)", "Mono 700 (label kartu)"],
  catatan: "Adegan berurutan: masalah → splash → menu → peta → stempel → angka → penutup (boleh dipilih sebagian). N.app {nama, tagline}; a.dari/a.ke (angka), a.item [[nama,harga,warna]], a.cta, a.notif, a.label.",
};
const P = info.palet;

// Ikon app digambar di kanvas: kotak kuning membulat + mesin cuci gelap (dipakai DOM & tekstur 3D).
function gambarIkon(c, s = 256) {
  const g = c.getContext("2d"); c.width = c.height = s;
  const k = s / 256; g.scale(k, k);
  g.fillStyle = P.kuning; g.beginPath(); g.roundRect(0, 0, 256, 256, 58); g.fill();
  g.fillStyle = P.coklat; g.beginPath(); g.roundRect(58, 46, 140, 164, 22); g.fill();
  g.fillStyle = P.kuning; g.fillRect(74, 64, 46, 12); g.beginPath(); g.arc(176, 70, 8, 0, 7); g.fill();
  g.beginPath(); g.arc(128, 140, 46, 0, 7); g.fill(); g.fillStyle = "#7FD3FF"; g.beginPath(); g.arc(128, 140, 34, 0, 7); g.fill();
  g.fillStyle = "#fff"; g.globalAlpha = 0.85; g.beginPath(); g.moveTo(98, 148); g.quadraticCurveTo(128, 128, 158, 148); g.lineTo(158, 160); g.quadraticCurveTo(128, 176, 98, 160); g.fill(); g.globalAlpha = 1;
  return c;
}
const SB = `<div class="sb"><span>9:41</span><span>●●● ▮</span></div><div class="island"></div>`;
const BAJU = (c = P.coklat, w = 38) => `<svg width="${w}" height="${w}" viewBox="0 0 40 40"><path d="M13 6 L6 11 L9 18 L12 16 V34 H28 V16 L31 18 L34 11 L27 6 Q20 11 13 6Z" fill="${c}"/></svg>`;

const CSS = `
@font-face { font-family: "Bric"; src: url(assets/fonts/bric.woff2) format("woff2"); font-weight: 200 800; }
@font-face { font-family: "DM"; src: url(assets/fonts/dm.woff2) format("woff2"); font-weight: 100 1000; }
@font-face { font-family: "MonoS"; src: url(assets/fonts/mono-normal-700.woff2) format("woff2"); font-weight: 700; }
.ph-scr { position: absolute; left: 0; top: 0; width: 760px; height: 1707px; transform-origin: 0 0; border-radius: 97px; overflow: hidden; background: #000; display: none; }
.ph-app { width: 390px; height: 876px; transform: scale(1.94872); transform-origin: 0 0; position: absolute; left: 0; top: 0; overflow: hidden; color: ${P.coklat}; font-family: "DM", sans-serif; }
.ph-app .s { position: absolute; inset: 0; opacity: 0; overflow: hidden; }
.ph-app .sb { height: 47px; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 34px; font-weight: 700; font-size: 15px; }
.ph-app .island { position: absolute; left: 50%; top: 11px; width: 122px; height: 35px; margin-left: -61px; background: #000; border-radius: 20px; z-index: 5; }
.ph-app .tap { position: absolute; width: 60px; height: 60px; margin: -30px 0 0 -30px; border-radius: 50%; border: 4px solid ${P.kuning}; opacity: 0; z-index: 6; }
.ph-app .fing { position: absolute; width: 46px; height: 46px; margin: -23px 0 0 -23px; border-radius: 50%; background: rgba(30,18,12,.35); border: 3px solid rgba(255,255,255,.9); opacity: 0; z-index: 7; }
.ph-hd { position: absolute; left: 64px; top: 1470px; width: 960px; font: 800 118px/0.98 "Bric"; letter-spacing: -5px; color: ${P.krem}; }
.ph-hd .w { display: inline-block; opacity: 0; margin-right: 0.24em; }
.ph-hd .y { color: ${P.kuning}; }
`;

export async function setup(ctx) {
  const { createPhone, THREE } = await import("./kita/hp3d.js");
  const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  await Promise.all(["800 40px Bric", "700 20px DM", "700 20px MonoS"].map((f) => document.fonts.load(f).catch(() => null)));
  ctx.lapis("latar", 0, `background:radial-gradient(ellipse 80% 55% at 50% 50%, rgba(120,72,38,.55), rgba(30,18,12,.5) 55%, rgba(0,0,0,0) 80%), ${P.latar}`);
  ctx.lapis("cincin", 1, `background:repeating-radial-gradient(circle at 50% 50%, rgba(255,200,31,0) 0 90px, rgba(255,200,31,.05) 90px 92px)`);
  const nama = (ctx.N.app && ctx.N.app.nama) || "Laundrin";
  const pat = ctx.lapis("pola", 2, "opacity:0;transform:rotate(-8deg) scale(1.3);display:flex;flex-direction:column;justify-content:center;gap:6px");
  pat.innerHTML = Array.from({ length: 13 }, (_, i) => `<div style="margin-left:${-300 - (i % 2) * 260}px;white-space:nowrap;font:800 150px/1 Bric;color:transparent;-webkit-text-stroke:2px rgba(255,200,31,.12);letter-spacing:-2px">${(nama.toUpperCase() + " ").repeat(4)}</div>`).join("");
  const world = ctx.lapis("dunia", 5);
  world.innerHTML = `<canvas width="1080" height="1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas><div class="ph-scr"><div class="ph-app"></div></div><canvas width="1080" height="1920" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas>`;
  ctx.lapis("vinyet", 44, "background:radial-gradient(ellipse 75% 60% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,.55) 100%)");
  const hdbg = ctx.lapis("hdbg", 45, `top:1160px;height:760px;background:linear-gradient(rgba(11,6,4,0) 0%, rgba(11,6,4,.78) 40%, rgba(11,6,4,.94) 100%);opacity:0`);
  ctx.hds = ctx.lapis("judul", 50);
  const fl = ctx.lapis("kilat", 60, "background:#fff6e4;opacity:0");
  const [gl, gl2] = world.querySelectorAll("canvas"), scr = world.querySelector(".ph-scr");
  ctx.app = world.querySelector(".ph-app");
  const tex = new THREE.CanvasTexture(gambarIkon(document.createElement("canvas"), 512)); tex.colorSpace = THREE.SRGBColorSpace;
  ctx.ikon = gambarIkon(document.createElement("canvas")).toDataURL();
  // status 3D (ditween GSAP, dibaca renderer tiap frame)
  const S = (ctx.S = { phone: 1, px: 0, py: 0, pz: 0, rx: 0.08, ry: -0.35, rz: 0, ps: 1, mat: 1, sweep: 0, sweepX: -1, expo: 1, icon: 0, ix: 0, iy: 0.1, iz: 0.05, irx: 0, iry: 0, is: 0, fov: 30, cx: 0.75, cy: -0.95, cz: 2.9, tx: 0.02, ty: -0.24, tz: 0, roll: 0.26, upz: 0 });
  const tl = ctx.tl;
  ctx.kunci = []; // titik kunci kamera dari tiap adegan
  ctx.flash = (t, o = 0.7) => tl.fromTo(fl, { opacity: o }, { opacity: 0, duration: 0.2, ease: "power2.out", immediateRender: false }, t);
  ctx.punch = (t, a = 0.05) => tl.fromTo(world, { scale: 1 }, { scale: 1 + a, duration: 0.08, yoyo: true, repeat: 1, ease: "power2.out", transformOrigin: "50% 50%", immediateRender: false }, t);
  ctx.pop = (el, t, d = 0.3, from = 0.3) => tl.fromTo(el, { opacity: 0, scale: from }, { opacity: 1, scale: 1, duration: d, ease: "back.out(2.6)", immediateRender: false }, t);
  ctx.ketuk = (s, x, y, t) => { const tp = s.querySelector(".tap"), fg = s.querySelector(".fing"); tl.set([tp, fg], { left: x, top: y }, t - 0.3);
    tl.fromTo(fg, { opacity: 0, scale: 1.4 }, { opacity: 1, scale: 1, duration: 0.2, ease: "power2.out", immediateRender: false }, t - 0.25);
    tl.to(fg, { scale: 0.82, duration: 0.07, yoyo: true, repeat: 1 }, t);
    tl.fromTo(tp, { opacity: 1, scale: 0.3 }, { opacity: 0, scale: 1.8, duration: 0.4, ease: "power2.out", immediateRender: false }, t);
    tl.to(fg, { opacity: 0, duration: 0.15 }, t + 0.35); };
  ctx.hitung = (el, a, b, t, d, fmt = (v) => String(Math.round(v))) => { const o = { v: a }; el.textContent = fmt(a);
    tl.fromTo(o, { v: a }, { v: b, duration: d, ease: "none", immediateRender: false, onUpdate: () => (el.textContent = fmt(o.v)) }, t); };
  // layar app: tampil hanya di jendela waktunya
  ctx.layarBaru = (html, css, t0, t1) => { const s = h("div", { class: "s", style: css, html }, ctx.app); s.insertAdjacentHTML("beforeend", `<div class="tap"></div><div class="fing"></div>`); tl.set(s, { opacity: 1 }, Math.max(0, t0)); tl.set(s, { opacity: 0 }, t1); return s; };
  ctx.pola = pat; ctx.hdbg = hdbg;
  // pin layar DOM 760x1707 ke 4 sudut layar HP (homografi)
  const solve = (A, b) => { const n = b.length; for (let i = 0; i < n; i++) { let m = i; for (let k = i + 1; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[m][i])) m = k; [A[i], A[m]] = [A[m], A[i]]; [b[i], b[m]] = [b[m], b[i]]; for (let k = i + 1; k < n; k++) { const f = A[k][i] / A[i][i]; for (let j = i; j < n; j++) A[k][j] -= f * A[i][j]; b[k] -= f * b[i]; } } const x = new Array(n); for (let i = n - 1; i >= 0; i--) { let s = b[i]; for (let j = i + 1; j < n; j++) s -= A[i][j] * x[j]; x[i] = s / A[i][i]; } return x; };
  const pin = (Q) => {
    if (!Q) { scr.style.display = "none"; return; }
    const w = 760, hh = 1707, A = [], b = [];
    Q.src.forEach(([su, sv], i) => { const x = su * w, y = sv * hh, [u, v] = Q.dst[i]; A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u); A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v); });
    const [a, bb, c, d, e, f, g, h2] = solve(A, b);
    scr.style.display = "block";
    scr.style.transform = Math.abs(g * w) + Math.abs(h2 * hh) < 0.03 ? `matrix(${a},${d},${bb},${e},${c},${f})` : `matrix3d(${a},${d},0,${g},${bb},${e},0,${h2},0,0,1,0,${c},${f},0,1)`;
  };
  const render = createPhone(gl, S, pin, gl2, tex, { sisiIkon: "#3a2a10" });
  ctx.render = () => render(true);
  tl.set(hdbg, { opacity: 1 }, 0);
}

// Judul kinetik kata per kata; *kata* = sorot kuning. Adegan pertama sudah tampil di frame 0.
export function teks(ctx, a) {
  const tl = ctx.tl, el = h("div", { class: "ph-hd" }, ctx.hds);
  const kata = [];
  let sorot = false;
  a.teks.split(" ").forEach((w) => { const mulai = w.startsWith("*"), akhir = /\*[.,!?]*$/.test(w); if (mulai) sorot = true; kata.push(`<span class="w${sorot ? " y" : ""}">${w.replace(/\*/g, "")}</span>`); if (akhir) sorot = false; });
  el.innerHTML = kata.join("");
  const ws = [...el.querySelectorAll(".w")];
  if (a.t0 === 0) { tl.set(ws, { opacity: 1 }, 0); tl.fromTo(ws, { scale: 1.12 }, { scale: 1, duration: 0.3, ease: "power3.out", stagger: 0.05, immediateRender: false }, 0); }
  else { tl.set(ws, { opacity: 0 }, 0); ws.forEach((w, i) => tl.fromTo(w, { opacity: 0, y: 70, scale: 1.35, rotation: 6 }, { opacity: 1, y: 0, scale: 1, rotation: 0, duration: 0.17, ease: "back.out(3)", immediateRender: false }, a.t0 + 0.1 + i * 0.09)); }
  tl.to(ws, { opacity: 0, y: -50, duration: 0.12, ease: "power2.in" }, a.t1 - 0.12);
}

// Titik kunci kamera per adegan: [durasi asli, [[t, posisi, sasaran, roll]...]] — waktu diskalakan ke a.dur.
const KAM = {
  masalah: [2, [[0, [0.75, -0.95, 2.9], [0.02, -0.24, 0], 0.26], [1.9, [0.4, -0.6, 3.4], [0, -0.24, 0], 0.1]]],
  splash: [1.5, [[0.45, [0, -0.45, 4.6], [0, -0.27, 0], 0], [1.45, [0, -0.42, 4.25], [0, -0.26, 0], 0]]],
  menu: [3, [[0.45, [0.06, 0.1, 2.4], [0, 0.075, 0], -0.03], [1.8, [0.02, 0.08, 2.35], [0, 0.07, 0], 0], [2.25, [-0.02, -0.48, 2.5], [0, -0.5, 0], 0.02], [2.8, [-0.04, -0.5, 2.45], [0, -0.5, 0], 0.02]]],
  peta: [3, [[0.35, [-1.15, -0.55, 3.95], [0, -0.23, 0], -0.14], [2.8, [-0.7, -0.4, 3.6], [0, -0.2, 0], -0.07]]],
  stempel: [2.5, [[0.35, [1.0, 0.1, 2.9], [0, -0.14, 0], 0.15], [2.4, [0.65, 0.0, 2.6], [0, -0.12, 0], 0.09]]],
  angka: [2.5, [[0.55, [0, 0.55, 5.3], [0, 0.6, 0], 0], [2.4, [0, 0.52, 4.9], [0, 0.58, 0], 0]]],
  penutup: [3.5, [[0.5, [0, 0.8, 6.0], [0, 0.85, 0], 0], [3.5, [0, 0.76, 5.7], [0, 0.82, 0], 0]]],
};
const kunci = (ctx, a, jenis) => { const [d0, K] = KAM[jenis], k = a.dur / d0; K.forEach(([t, p, g, r]) => ctx.kunci.push({ t: Math.min(a.t1, a.t0 + t * k), p, g, r })); return k; };

export const adegan = {
  // Masalah: angka menumpuk naik, ikon-ikon muncul, pil merah berdenyut.
  masalah(ctx, a) {
    const tl = ctx.tl, S = ctx.S, k = kunci(ctx, a, "masalah"), T = (x) => a.t0 + x * k;
    const s = ctx.layarBaru(`${SB}<div style="padding:18px 22px 0;font:700 22px DM;color:#555">${a.judulApp || "Keranjang cucian"}</div>
      <div style="margin:16px 18px 0;background:#fff;border-radius:22px;padding:22px;box-shadow:0 6px 20px rgba(0,0,0,.06)"><div style="font:600 15px DM;color:#888">${a.label || "Baju kotor numpuk"}</div><div class="num" style="font:800 150px/1 Bric;letter-spacing:-6px;color:#222;margin-top:6px">12</div><div class="est" style="margin-top:10px;display:inline-block;padding:8px 16px;border-radius:20px;background:#ffe1dc;color:#d33a1f;font:700 18px DM">${a.pil || "3 hari belum dicuci"}</div></div>
      <div class="ppl" style="margin:18px 18px 0;display:grid;grid-template-columns:repeat(7,1fr);gap:10px">${Array.from({ length: 21 }, () => `<i style="display:flex;align-items:center;justify-content:center;aspect-ratio:1;border-radius:12px;background:#e2e2e2;opacity:0">${BAJU("#b9b9b9", 26)}</i>`).join("")}</div>`,
      "background:#ECECEC", a.t0, a.t1 + 0.24);
    ctx.hitung(s.querySelector(".num"), a.dari ?? 12, a.ke ?? 27, T(0.15), 1.6 * k);
    tl.to(s.querySelectorAll(".ppl i"), { opacity: 1, duration: 0.05, stagger: 0.07 * k }, a.t0);
    tl.fromTo(s.querySelector(".est"), { scale: 1 }, { scale: 1.12, duration: 0.1, yoyo: true, repeat: 3, immediateRender: false }, T(0.9));
    tl.fromTo(S, { ry: -0.35, rx: 0.08 }, { ry: -0.12, rx: 0, duration: 1.9 * k, ease: "power1.inOut", immediateRender: false }, a.t0);
    ctx.punch(T(0.5), 0.04); ctx.punch(T(1.5), 0.05);
  },
  // Produk muncul: whip putar HP, layar splash, ikon 3D melompat keluar layar, pola nama di latar.
  splash(ctx, a) {
    const tl = ctx.tl, S = ctx.S, k = kunci(ctx, a, "splash"), T = (x) => a.t0 + x * k, nm = (ctx.N.app && ctx.N.app.nama) || "Laundrin", tg = (ctx.N.app && ctx.N.app.tagline) || "cucian beres, kamu santai";
    ctx.flash(a.t0, 0.55);
    tl.to(S, { ry: -0.12 + Math.PI * 2, duration: 0.55, ease: "power3.inOut" }, a.t0); tl.set(S, { ry: -0.12 }, a.t0 + 0.56);
    ctx.layarBaru(`<img src="${ctx.ikon}" style="width:150px;border-radius:36px;margin-top:270px;box-shadow:0 0 0 3px rgba(255,200,31,.25)"><b style="display:block;font:800 46px Bric;letter-spacing:-1.5px;margin-top:22px">${nm}</b><span style="display:block;font:500 17px DM;opacity:.7;margin-top:4px">${tg}</span>`,
      `background:radial-gradient(circle at 50% 42%,#3a2416,${P.coklat} 70%);color:${P.krem};text-align:center`, T(0.26), a.t1 + 0.12);
    tl.to(ctx.pola, { opacity: 1, duration: 0.3 }, T(0.1)); tl.to(ctx.pola, { opacity: 0, duration: 0.3 }, T(1.3));
    tl.set(S, { icon: 1 }, T(0.6));
    tl.fromTo(S, { is: 0, iz: 0.05, iy: 0.12, iry: 0, irx: 0.2 }, { is: 1, iz: 0.75, iy: 0.18, iry: Math.PI * 2, irx: 0, duration: 0.6, ease: "back.out(1.6)", immediateRender: false }, T(0.6));
    tl.to(S, { iry: Math.PI * 2 + 0.35, irx: -0.12, duration: 0.25 * k, ease: "sine.inOut", yoyo: true, repeat: 1 }, T(1.0));
    tl.to(S, { is: 0, iz: 0.05, duration: 0.2, ease: "power2.in" }, a.t1 - 0.22);
    tl.set(S, { icon: 0 }, a.t1);
    ctx.punch(T(0.62), 0.06); ctx.flash(T(0.62), 0.25);
  },
  // Menu: daftar layanan muncul, jari mengetuk +, kartu terbang ke keranjang, tombol pesan → hijau.
  menu(ctx, a) {
    const tl = ctx.tl, k = kunci(ctx, a, "menu"), T = (x) => a.t0 + x * k;
    const item = a.item || [["Cuci kering", "Rp7.000/kg", "#ead2b6"], ["Cuci setrika", "Rp10.000/kg", "#cfe3f0"], ["Express 6 jam", "Rp15.000/kg", "#f6e3a8"], ["Cuci sepatu", "Rp25.000", "#d9ecd2"]];
    const s = ctx.layarBaru(`${SB}<div style="display:flex;justify-content:space-between;align-items:center;padding:14px 22px 0"><div style="font:800 28px/1.1 Bric;letter-spacing:-.8px">Halo! Mau<br>cuci apa?</div><div class="cart" style="position:relative;width:50px;height:50px;border-radius:16px;background:${P.coklat};display:flex;align-items:center;justify-content:center">${BAJU(P.krem, 28)}<div class="bdg" style="position:absolute;right:-6px;top:-6px;width:24px;height:24px;border-radius:50%;background:${P.kuning};font:800 14px/24px DM;text-align:center;opacity:0">1</div></div></div>
      <div style="display:flex;gap:8px;padding:18px 22px 0">${["Kiloan", "Satuan", "Express", "Promo"].map((c, i) => `<div style="padding:9px 16px;border-radius:18px;font:700 14px DM;${i ? "background:#fff" : `background:${P.coklat};color:${P.krem}`}">${c}</div>`).join("")}</div>
      ${item.map(([n, p, bg]) => `<div class="it" style="position:relative;margin:12px 18px 0;height:92px;border-radius:22px;background:#fff;display:flex;align-items:center;padding:0 14px;gap:14px"><div style="width:64px;height:64px;border-radius:18px;flex:none;display:flex;align-items:center;justify-content:center;background:${bg}">${BAJU()}</div><div><b style="display:block;font:700 17px DM">${n}</b><span style="font:600 15px DM;color:#8a6a4e">${p}</span></div><div class="add" style="position:absolute;right:14px;width:38px;height:38px;border-radius:50%;background:${P.coklat};color:${P.krem};font:700 24px/36px DM;text-align:center">+</div></div>`).join("")}
      <div class="cta" style="position:absolute;left:18px;right:18px;bottom:34px;height:62px;border-radius:31px;background:${P.coklat};color:${P.krem};font:800 19px/62px DM;text-align:center;overflow:hidden">${a.cta || "Jemput sekarang · Rp30.000"}<i style="position:absolute;inset:0;background:${P.hijau};opacity:0;color:#fff;font-style:normal">Kurir dipesan &#10003;</i></div>
      <div class="fly" style="position:absolute;left:34px;top:230px;width:64px;height:64px;border-radius:18px;background:#ead2b6;opacity:0;z-index:4;display:flex;align-items:center;justify-content:center">${BAJU()}</div>`,
      `background:${P.krem}`, T(0.12), a.t1 + 0.04);
    s.querySelectorAll(".it").forEach((e, i) => ctx.pop(e, T(0.2) + i * 0.08, 0.3, 0.8));
    ctx.ketuk(s, 344, 240, T(1.05));
    tl.to(s.querySelector(".it"), { backgroundColor: "#FFF3C9", duration: 0.1 }, T(1.05));
    tl.to(s.querySelector(".add"), { backgroundColor: P.kuning, color: P.coklat, rotation: 90, duration: 0.2 }, T(1.05));
    tl.fromTo(s.querySelector(".fly"), { opacity: 1, x: 0, y: 0, scale: 1, rotation: 0 }, { opacity: 1, x: 292, y: -178, scale: 0.4, rotation: 20, duration: 0.5, ease: "power2.in", immediateRender: false }, T(1.25));
    tl.set(s.querySelector(".fly"), { opacity: 0 }, T(1.25) + 0.5);
    ctx.pop(s.querySelector(".bdg"), T(1.25) + 0.5, 0.3, 0.2);
    tl.fromTo(s.querySelector(".cart"), { scale: 1 }, { scale: 1.18, duration: 0.1, yoyo: true, repeat: 1, immediateRender: false }, T(1.25) + 0.5);
    ctx.ketuk(s, 195, 810, T(2.35));
    tl.to(s.querySelector(".cta i"), { opacity: 1, duration: 0.15 }, T(2.4));
    tl.fromTo(s.querySelector(".cta"), { scale: 1 }, { scale: 0.95, duration: 0.07, yoyo: true, repeat: 1, immediateRender: false }, T(2.35));
    ctx.punch(T(1.25) + 0.5, 0.04); ctx.punch(T(2.4), 0.04);
  },
  // Peta: rute kuning tergambar, titik kurir bergerak, cincin hitung mundur, notifikasi turun.
  peta(ctx, a) {
    const tl = ctx.tl, S = ctx.S, k = kunci(ctx, a, "peta"), T = (x) => a.t0 + x * k;
    const blok = [[20, 70, 90, 120], [150, 60, 100, 130], [290, 80, 90, 110], [20, 230, 90, 170], [150, 230, 100, 170], [290, 230, 90, 170], [20, 440, 90, 110], [150, 440, 100, 110], [290, 440, 90, 110]];
    const s = ctx.layarBaru(`<svg width="390" height="876" style="position:absolute;left:0;top:0"><rect width="390" height="876" fill="#EFE8DC"/>${blok.map(([x, y, w, hh]) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="10" fill="#E2D6C2"/>`).join("")}
      <path class="rute" d="M60 520 L110 410 L120 300 L260 290 L270 180" fill="none" stroke="${P.kuning}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/><circle class="me" cx="60" cy="520" r="11" fill="${P.coklat}" stroke="${P.kuning}" stroke-width="5"/><g transform="translate(270 180)"><rect x="-17" y="-17" width="34" height="34" rx="9" fill="${P.coklat}"/><circle r="8" fill="${P.kuning}"/></g></svg>
      <div class="noti" style="position:absolute;left:14px;right:14px;top:56px;height:78px;border-radius:24px;background:rgba(255,255,255,.96);box-shadow:0 10px 30px rgba(0,0,0,.15);display:flex;align-items:center;gap:12px;padding:0 14px;z-index:5;margin-top:-160px"><img src="${ctx.ikon}" style="width:46px;border-radius:12px"><div><b style="display:block;font:800 17px DM">${a.notif || "Kurir sudah di depan!"}</b><span style="font:500 14px DM;color:#6b5a4c">${a.notifSub || "Siapkan 3 kg cucianmu ya."}</span></div></div>
      <div style="position:absolute;left:0;right:0;bottom:0;height:300px;border-radius:30px 30px 0 0;background:#fff;box-shadow:0 -10px 30px rgba(0,0,0,.08)"><svg width="150" height="150" viewBox="0 0 150 150" style="position:absolute;left:26px;top:34px"><circle cx="75" cy="75" r="62" fill="none" stroke="#f0e6d8" stroke-width="16"/><circle class="ring" cx="75" cy="75" r="62" fill="none" stroke="${P.kuning}" stroke-width="16" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="0" transform="rotate(-90 75 75)"/></svg>
        <div style="position:absolute;left:198px;top:46px;font:700 15px DM;color:#8a6a4e">${a.labelWaktu || "Kurir tiba dalam"}</div><div class="tm" style="position:absolute;left:196px;top:70px;font:800 52px Bric;letter-spacing:-1.5px">05:00</div><div class="ok" style="position:absolute;left:198px;top:140px;font:600 15px DM;color:${P.hijau};opacity:0">&#10003; ${a.ok || "pas kamu buka pintu"}</div>
        <div style="position:absolute;left:26px;right:26px;bottom:38px;height:64px;border-radius:18px;background:${P.krem};display:flex;align-items:center;padding:0 16px;gap:12px;font:700 16px DM">${BAJU(P.coklat, 30)}Cuci setrika · 3 kg</div></div>`,
      "", a.t0 - 0.08, a.t1 - 0.05);
    ctx.flash(a.t0 - 0.08, 0.4);
    tl.to(S, { ry: -0.18, duration: 2.8 * k, ease: "sine.inOut" }, a.t0);
    tl.to(s.querySelector(".rute"), { attr: { "stroke-dashoffset": 0 }, duration: 0.7, ease: "power2.out" }, T(0.2));
    const rute = [[60, 520], [110, 410], [120, 300], [260, 290], [270, 180]], me = s.querySelector(".me"), mv = { k: 0 };
    tl.fromTo(mv, { k: 0 }, { k: 1, duration: 1.7 * k, ease: "power1.inOut", immediateRender: false, onUpdate: () => {
      const L = rute.slice(1).map((p, i) => Math.hypot(p[0] - rute[i][0], p[1] - rute[i][1])), tot = L.reduce((x, y) => x + y);
      let d = mv.k * tot, i = 0; while (i < L.length - 1 && d > L[i]) { d -= L[i]; i++; }
      const u = Math.min(1, d / L[i]); me.setAttribute("cx", rute[i][0] + (rute[i + 1][0] - rute[i][0]) * u); me.setAttribute("cy", rute[i][1] + (rute[i + 1][1] - rute[i][1]) * u); } }, T(0.5));
    tl.fromTo(s.querySelector(".ring"), { attr: { "stroke-dashoffset": 0 } }, { attr: { "stroke-dashoffset": 1 }, duration: 1.7 * k, ease: "none", immediateRender: false }, T(0.5));
    ctx.hitung(s.querySelector(".tm"), 300, 0, T(0.5), 1.7 * k, (v) => { const x = Math.round(v); return `0${Math.floor(x / 60)}:${String(x % 60).padStart(2, "0")}`; });
    tl.to(s.querySelector(".ok"), { opacity: 1, duration: 0.15 }, T(2.2));
    tl.to(s.querySelector(".noti"), { y: 160, duration: 0.4, ease: "back.out(1.6)" }, T(2.25));
    tl.fromTo(s.querySelector(".noti"), { scale: 1 }, { scale: 1.05, duration: 0.1, yoyo: true, repeat: 1, immediateRender: false }, T(2.25) + 0.4);
    ctx.punch(T(2.25), 0.05);
  },
  // Kartu stempel: 10 cap terisi cepat, angka n/10, cap GRATIS dihentak.
  stempel(ctx, a) {
    const tl = ctx.tl, S = ctx.S, k = kunci(ctx, a, "stempel"), T = (x) => a.t0 + x * k;
    const s = ctx.layarBaru(`${SB}<div style="padding:20px 22px 0;font:800 30px/1.1 Bric;letter-spacing:-.8px">${a.judulApp || "Poin tiap cucian"}</div><div style="padding:6px 22px 0;font:600 16px DM;color:#8a6a4e">${a.sub || "10 cucian = 1 gratis"}</div>
      <div class="kartu" style="position:absolute;left:18px;right:18px;top:190px;height:330px;border-radius:28px;background:radial-gradient(circle at 30% 20%,#3a2416,${P.coklat} 70%);padding:22px;color:${P.krem}"><div style="font:700 15px MonoS;letter-spacing:1px;opacity:.8">KARTU CUCI</div><div class="cn" style="position:absolute;right:22px;top:16px;font:800 30px Bric;color:${P.kuning}">0/10</div>
      <div style="position:absolute;left:22px;right:22px;top:80px;display:grid;grid-template-columns:repeat(5,1fr);gap:14px">${Array.from({ length: 10 }, () => `<div style="aspect-ratio:1;border-radius:50%;border:3px dashed rgba(244,231,211,.35);position:relative"><i style="position:absolute;inset:-3px;border-radius:50%;background:${P.kuning};opacity:0;display:flex;align-items:center;justify-content:center">${BAJU(P.coklat, 26)}</i></div>`).join("")}</div></div>
      <div class="free" style="position:absolute;left:50%;top:600px;margin-left:-150px;width:300px;height:110px;border-radius:22px;border:6px solid ${P.merah};color:${P.merah};font:800 52px/98px Bric;text-align:center;letter-spacing:-1px;opacity:0;transform:rotate(-8deg);background:rgba(255,255,255,.7)">GRATIS 1</div>`,
      `background:${P.krem}`, a.t0 - 0.05, a.t1);
    ctx.flash(a.t0 - 0.05, 0.4);
    tl.to(S, { ry: 0.16, duration: 2.4 * k, ease: "sine.inOut" }, a.t0);
    s.querySelectorAll(".kartu i").forEach((e, i) => tl.fromTo(e, { opacity: 0, scale: 1.8, rotation: -30 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.14, ease: "power4.in", immediateRender: false }, T(0.35) + i * 0.13 * k));
    ctx.hitung(s.querySelector(".cn"), 0, 10, T(0.35), 1.3 * k, (v) => `${Math.min(10, Math.floor(v + 0.15))}/10`);
    tl.fromTo(s.querySelector(".free"), { opacity: 0, scale: 2.6, rotation: -30 }, { opacity: 1, scale: 1, rotation: -8, duration: 0.28, ease: "power4.in", immediateRender: false }, T(1.75));
    tl.fromTo(s.querySelector(".kartu"), { x: 0 }, { x: 6, duration: 0.04, yoyo: true, repeat: 5, ease: "none", immediateRender: false }, T(2.03));
    ctx.punch(T(2.03), 0.06); ctx.flash(T(2.03), 0.2);
  },
  // Angka bukti: HP mengorbit + sapuan cahaya, angka raksasa bergulir turun, label masuk.
  angka(ctx, a, g) {
    const tl = ctx.tl, S = ctx.S, k = kunci(ctx, a, "angka"), T = (x) => a.t0 + x * k, nm = (ctx.N.app && ctx.N.app.nama) || "Laundrin";
    ctx.layarBaru(`<img src="${ctx.ikon}" style="width:150px;border-radius:36px;margin-top:270px"><b style="display:block;font:800 46px Bric;letter-spacing:-1.5px;margin-top:22px">${nm}</b>`, `background:radial-gradient(circle at 50% 42%,#3a2416,${P.coklat} 70%);color:${P.krem};text-align:center`, a.t0, a.t1);
    tl.to(ctx.hdbg, { opacity: 0, duration: 0.3 }, a.t0);
    tl.to(S, { ry: -0.65, rx: -0.12, duration: 0.6, ease: "power2.out" }, a.t0);
    tl.to(S, { ry: 0.45, rx: -0.05, duration: 2.0 * k, ease: "sine.inOut" }, T(0.6));
    tl.fromTo(S, { sweep: 0, sweepX: -1.2 }, { sweep: 1, sweepX: 1.2, duration: 1.2 * k, ease: "power1.inOut", immediateRender: false }, T(0.6)); tl.set(S, { sweep: 0 }, T(1.85));
    const big = h("div", { style: `position:absolute;left:0;top:170px;width:1080px;text-align:center`, html: `<div class="bn" style="font:800 460px/.9 Bric;letter-spacing:-24px;color:${P.kuning};display:inline-block">${a.dari ?? 27}</div><div class="bl" style="font:800 104px/1 Bric;letter-spacing:-4px;color:${P.krem};margin-top:-10px;opacity:0">${a.label || "cucian numpuk"}</div>` }, g);
    const bn = big.querySelector(".bn"), bl = big.querySelector(".bl");
    tl.fromTo(bn, { scale: 2.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "power4.in", immediateRender: false }, T(0.15));
    ctx.hitung(bn, a.dari ?? 27, a.ke ?? 0, T(0.55), 0.9 * k);
    tl.fromTo(bn, { scale: 1 }, { scale: 1.25, duration: 0.09, yoyo: true, repeat: 1, immediateRender: false }, T(1.45));
    tl.fromTo(bl, { opacity: 0, y: 60, scale: 1.3 }, { opacity: 1, y: 0, scale: 1, duration: 0.2, ease: "back.out(3)", immediateRender: false }, T(1.5));
    tl.fromTo(bl, { rotation: 0 }, { rotation: -2, duration: 0.25, yoyo: true, repeat: 1, immediateRender: false }, T(1.9));
    tl.to(big, { opacity: 0, y: -80, duration: 0.15, ease: "power2.in" }, a.t1 - 0.12);
    ctx.punch(T(1.45), 0.07); ctx.flash(T(1.45), 0.3);
  },
  // Penutup: logo + tagline + tombol unduh, layar HP = keadaan beres (nyambung ke frame 0), chip merek demo.
  penutup(ctx, a, g) {
    const tl = ctx.tl, S = ctx.S, k = kunci(ctx, a, "penutup"), T = (x) => a.t0 + x * k, nm = (ctx.N.app && ctx.N.app.nama) || "Laundrin", tg = (ctx.N.app && ctx.N.app.tagline) || "cucian beres, kamu santai";
    tl.to(ctx.hdbg, { opacity: 0, duration: 0.2 }, a.t0);
    tl.to(S, { ry: 0, rx: 0, duration: 0.6, ease: "power3.out" }, a.t0);
    const s = ctx.layarBaru(`<div style="margin-top:150px;font:700 18px DM;color:#8a6a4e">${a.labelApp || "Cucian numpuk"}</div><div class="num" style="font:800 210px/1 Bric;letter-spacing:-8px;color:${P.coklat}">0</div><div class="ok" style="display:inline-block;margin-top:16px;padding:10px 20px;border-radius:22px;background:${P.kuning};font:800 20px DM">${a.okApp || "Semua sudah bersih"}</div>`, `background:${P.krem};text-align:center`, T(0.3), a.t1 + 1);
    const e = h("div", { style: `position:absolute;left:0;top:300px;width:1080px;text-align:center`, html: `<div style="display:inline-flex;align-items:center;gap:30px"><img src="${ctx.ikon}" style="width:190px;border-radius:44px"><b style="font:800 178px/1 Bric;letter-spacing:-7px;color:${P.krem}">${nm}<em style="color:${P.kuning};font-style:normal">.</em></b></div><div class="tag" style="font:500 60px DM;color:rgba(244,231,211,.75);margin-top:18px">${tg}</div><div class="dl" style="display:inline-block;margin-top:50px;height:128px;padding:0 76px;border-radius:64px;background:${P.kuning};color:${P.coklat};font:800 56px/128px DM">${a.tombol || "Unduh gratis"}</div>` }, g);
    const chip = h("div", { style: `position:absolute;left:0;width:1080px;top:870px;text-align:center;opacity:0`, html: `<span style="display:inline-block;padding:12px 26px;border-radius:30px;border:2px solid rgba(244,231,211,.3);font:700 32px MonoS;color:rgba(244,231,211,.8);white-space:nowrap">${a.chip || "merek demo · dibuat dengan MotionStyle"}</span>` }, g);
    tl.fromTo(e.querySelector("img"), { scale: 0, rotation: -40 }, { scale: 1, rotation: 0, duration: 0.4, ease: "back.out(2.2)", immediateRender: false }, a.t0 + 0.05);
    tl.fromTo(e.querySelector("b"), { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, a.t0 + 0.2);
    tl.fromTo(e.querySelector(".tag"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", immediateRender: false }, T(0.55));
    tl.fromTo(e.querySelector(".dl"), { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2.4)", immediateRender: false }, T(0.95));
    tl.fromTo(e.querySelector(".dl"), { scale: 1 }, { scale: 0.93, duration: 0.08, yoyo: true, repeat: 1, immediateRender: false }, T(2.1));
    tl.fromTo(chip, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3, immediateRender: false }, T(1.7));
    tl.fromTo(s.querySelector(".num"), { scale: 1.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "power4.in", immediateRender: false }, T(0.5));
    tl.fromTo(s.querySelector(".ok"), { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(2.6)", immediateRender: false }, T(0.8));
    ctx.punch(T(0.95), 0.04); ctx.punch(T(2.1), 0.04);
    tl.to(S, { py: 0.03, duration: 0.8, ease: "sine.inOut", yoyo: true, repeat: 1 }, T(0.7));
  },
};
adegan.default = adegan.masalah;

// Rangkai kamera spline Hermite dari titik kunci semua adegan.
export function akhir(ctx) {
  const K = ctx.kunci.sort((x, y) => x.t - y.t), S = ctx.S, tl = ctx.tl;
  if (!K.length) return;
  if (K[0].t > 0) K.unshift({ ...K[0], t: 0 });
  const V = K.map((k) => [...k.p, ...k.g, k.r || 0]), Tm = K.map((k) => k.t), n = K.length;
  [S.cx, S.cy, S.cz, S.tx, S.ty, S.tz, S.roll] = V[0];
  if (n < 2) return;
  const M = V.map((v, i) => v.map((_, c) => (i === 0 || i === n - 1 ? 0 : (V[i + 1][c] - V[i - 1][c]) / Math.max(1e-3, Tm[i + 1] - Tm[i - 1]))));
  const Pt = { t: Tm[0] }, akhirT = Math.max(Tm[n - 1], ctx.total);
  const apply = () => {
    let i = 0; while (i < n - 2 && Pt.t > Tm[i + 1]) i++;
    const hh = Math.max(1e-3, Tm[i + 1] - Tm[i]), s = Math.min(1, Math.max(0, (Pt.t - Tm[i]) / hh)), s2 = s * s, s3 = s2 * s;
    const o = V[i].map((v, c) => (2 * s3 - 3 * s2 + 1) * v + (s3 - 2 * s2 + s) * hh * M[i][c] + (-2 * s3 + 3 * s2) * V[i + 1][c] + (s3 - s2) * hh * M[i + 1][c]);
    [S.cx, S.cy, S.cz, S.tx, S.ty, S.tz, S.roll] = o;
  };
  tl.fromTo(Pt, { t: Tm[0] }, { t: akhirT, duration: akhirT - Tm[0], ease: "none", immediateRender: false, onUpdate: apply }, Tm[0]);
}

export const contoh = {
  merek: "MotionStyle",
  app: { nama: "Laundrin", tagline: "cucian beres, kamu santai" },
  adegan: [
    { pakai: "masalah", teks: "CUCIAN *NUMPUK?*", dur: 2.0 },
    { pakai: "splash", teks: "Biar *Laundrin* yang urus.", dur: 1.5 },
    { pakai: "menu", teks: "Pesan *dari kasur.*", dur: 3.0 },
    { pakai: "peta", teks: "Dijemput *depan pintu.*", dur: 3.0 },
    { pakai: "stempel", teks: "Poin tiap *cucian.*", dur: 2.5 },
    { pakai: "angka", tanpaTeks: true, teks: "", dur: 2.5 },
    { pakai: "penutup", tanpaTeks: true, teks: "", dur: 3.5 },
  ],
};
