// 40 · Bold Pop Kuning (fakta cepat di atas foto/stok) — kata display raksasa
// slam-in (skala 1.4→1 power4), kotak stempel kuning pop (skala 0 + rotasi → -3°, back.out), label mono slide dari kiri,
// coret kuning di atas mitos, angka slam (2.6→1), kamera dorong/tarik pelan, guncang mikro saat hantam, kilat di tiap
// potongan + rel progres, kartu polling di akhir. Palet kuning #FFD60A, tinta #0D0B06, kertas #FFF7E0. Latar: foto/stok
// opsional (a.foto, Pixabay) dengan gradasi gelap atas-bawah; tanpa foto = latar grafis bergaris.
import { h, masuk, goyang, hitung } from "../lib/core.js";

export const info = {
  nama: "Bold Pop Kuning",
  palet: { kuning: "#FFD60A", tinta: "#0D0B06", kertas: "#FFF7E0", merah: "#e30a17" },
  font: ["Archivo Black (display 200px, caption 92px kapital)", "JetBrains Mono 700 (tag 38px)"],
  catatan: "Adegan: hook | label | mitos | angka | banding | poll. a.foto = path gambar latar (opsional). a.besar = kata display; *kata* kuning. Frame 0 wajib subjek konkret + konflik.",
};
const P = info.palet;
const BAYANG = `text-shadow:0 7px 0 ${P.tinta},6px 0 0 ${P.tinta},-6px 0 0 ${P.tinta},0 -6px 0 ${P.tinta},5px 5px 0 ${P.tinta},-5px 5px 0 ${P.tinta},5px -5px 0 ${P.tinta},-5px -5px 0 ${P.tinta},0 14px 24px rgba(0,0,0,.55)`;

export function setup(ctx) {
  ctx.lapis("latar", 0, `background:${P.tinta}`);
  ctx.cap = ctx.lapis("cap", 50);
  const fx = ctx.lapis("fx", 56);
  ctx.kilat = h("div", { style: `position:absolute;inset:0;background:${P.kertas};opacity:0` }, fx);
  const rel = h("div", { style: `position:absolute;left:0;top:0;height:12px;width:100%;background:rgba(255,247,224,.15)` }, fx);
  const isi = h("div", { style: `height:100%;width:100%;background:${P.kuning};transform-origin:0 50%` }, rel);
  ctx.tl.fromTo(isi, { scaleX: 0 }, { scaleX: 1, duration: ctx.total, ease: "none" }, 0);
}
// Caption per kata pop, kapital, kata kunci kuning, top 1235.
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;left:70px;right:70px;top:${a.capY || 1235}px;display:flex;flex-wrap:wrap;justify-content:center;gap:0 30px` }, ctx.cap);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  a.kata.forEach((k) => {
    const w = h("span", { text: k.w, style: `display:inline-block;font:400 ${a.ukuranCap || 88}px/1.08 'Archivo Black';letter-spacing:-.02em;text-transform:uppercase;color:${k.hl ? P.kuning : P.kertas};${BAYANG};transform-origin:50% 70%` }, b);
    ctx.tl.fromTo(w, { opacity: 0, scale: 1.6 }, { opacity: 1, scale: 1, duration: 0.14, ease: "power3.out", immediateRender: false }, k.t);
    w.style.opacity = 0;
  });
}
export function transisi(ctx, prev, a) {
  ctx.tl.fromTo(ctx.kilat, { opacity: 0.85 }, { opacity: 0, duration: 0.22, ease: "power2.out", immediateRender: false }, a.t0);
}
// Latar adegan: foto (ken burns) atau pola grafis; gradasi gelap atas-bawah.
export function latar(ctx, a, g, { dorong = true } = {}) {
  const cam = h("div", { style: "position:absolute;inset:-40px" }, g);
  if (a.foto) h("img", { src: a.foto, style: "position:absolute;inset:0;width:100%;height:100%;object-fit:cover" }, cam);
  else cam.style.background = `repeating-linear-gradient(-35deg,#17140b 0 60px,#100e07 60px 120px)`;
  h("div", { style: "position:absolute;inset:0;background:linear-gradient(180deg,rgba(13,11,6,.7) 0%,rgba(13,11,6,.05) 30%,rgba(13,11,6,.05) 55%,rgba(13,11,6,.75) 100%)" }, g);
  if (dorong) ctx.tl.fromTo(cam, { scale: a.i % 2 ? 1.12 : 1.0 }, { scale: a.i % 2 ? 1.0 : 1.12, duration: a.dur, ease: "none", immediateRender: false }, a.t0);
  return cam;
}
export const tag = (g, teks, top) => h("div", { style: `position:absolute;left:80px;top:${top}px;background:${P.kuning};color:${P.tinta};font:700 38px 'JetBrains Mono';letter-spacing:.08em;padding:10px 20px;border-radius:6px;box-shadow:0 8px 0 #000`, text: teks }, g);
export const besar = (g, html, top, ukuran = 200) => h("div", { style: `position:absolute;left:0;right:0;top:${top}px;text-align:center;font:400 ${ukuran}px/.92 'Archivo Black';letter-spacing:-.05em;color:${P.kertas};text-shadow:0 14px 0 #000,0 0 50px rgba(0,0,0,.5)`, html: html.replace(/\*(.+?)\*/g, `<span style="color:${P.kuning}">$1</span>`) }, g);
export const stempel = (g, teks, top) => { const c = h("div", { style: `position:absolute;left:0;right:0;top:${top}px;display:flex;justify-content:center` }, g); return h("span", { style: `display:inline-block;background:${P.kuning};color:${P.tinta};font:400 80px/1 'Archivo Black';letter-spacing:-.03em;padding:24px 34px 14px;border-radius:12px;box-shadow:0 14px 0 #000;white-space:nowrap`, text: teks }, c); };
const slam = (tl, el, t, dari = 1.4) => tl.fromTo(el, { opacity: 0, scale: dari }, { opacity: 1, scale: 1, duration: 0.25, ease: "power4.in", immediateRender: false }, t);
const pop = (tl, el, t) => tl.fromTo(el, { scale: 0, rotation: -12 }, { scale: 1, rotation: -3, duration: 0.25, ease: "back.out(2.2)", immediateRender: false }, t);
// Bendera dua warna: kain SVG bergelombang + lipatan cahaya yang bergeser (kibar()).
let nb = 0;
const bendera = (g, css, atas, bawah = "#f5f5f0") => {
  const id = "bk" + ++nb;
  return h("div", { class: "bendera", style: `position:absolute;${css};filter:drop-shadow(0 14px 0 #000)`, html: `<svg viewBox="0 0 300 200" preserveAspectRatio="none" style="width:100%;height:100%;overflow:visible"><defs><clipPath id="${id}"><path d="M0 8 Q75 -8 150 8 T300 8 V192 Q225 208 150 192 T0 192Z"/></clipPath><linearGradient id="${id}g" gradientUnits="userSpaceOnUse" x1="0" x2="300" spreadMethod="repeat"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".3" stop-color="#000" stop-opacity=".2"/><stop offset=".55" stop-color="#fff" stop-opacity=".2"/><stop offset=".8" stop-color="#000" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity=".16"/></linearGradient></defs><g clip-path="url(#${id})"><rect width="300" height="100" fill="${atas}"/><rect y="100" width="300" height="100" fill="${bawah}"/><rect class="lipat" x="-600" width="1200" height="200" fill="url(#${id}g)"/></g></svg>` }, g);
};
// lipatan kain bergeser sepanjang adegan (kain tampak berkibar)
const kibar = (tl, f, a, arah = 1) => tl.fromTo(f.querySelector(".lipat"), { attr: { x: arah > 0 ? -600 : 0 } }, { attr: { x: arah > 0 ? 0 : -600 }, duration: a.dur, ease: "none", immediateRender: false }, a.t0);
// tiang bendera berkepala emas
const tiang = (g, x, top, tinggi) => h("div", { style: `position:absolute;left:${x}px;top:${top}px;width:18px;height:${tinggi}px;border-radius:9px;background:linear-gradient(90deg,#8a8a80,#f0efe6 45%,#77776e);box-shadow:0 10px 0 #000`, html: `<i style="position:absolute;left:-9px;top:-30px;width:36px;height:36px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff3b0,${P.kuning} 45%,#a07a00)"></i>` }, g);

export const adegan = {
  // Frame 0: subjek konkret + konflik besar (contoh: dua bendera kembar).
  hook(ctx, a, g) {
    const tl = ctx.tl, cam = latar(ctx, a, g);
    const q = besar(g, a.besar || "SAMA *PERSIS?!*", 200, 130); q.style.whiteSpace = "nowrap";
    const f1 = bendera(g, "left:50px;top:400px;width:510px;height:340px", a.warna1 || P.merah), f2 = bendera(g, "left:640px;top:400px;width:390px;height:340px", a.warna2 || "#ce1126");
    kibar(tl, f1, a); kibar(tl, f2, a, -1);
    const l1 = h("div", { style: `position:absolute;left:50px;width:510px;top:770px;text-align:center;font:700 40px 'JetBrains Mono';color:${P.kertas};letter-spacing:.06em;text-shadow:0 4px 0 #000`, text: a.kiri || "INDONESIA" }, g);
    const l2 = h("div", { style: `position:absolute;left:640px;width:390px;top:760px;text-align:center;font:700 60px 'JetBrains Mono';color:${P.kuning};text-shadow:0 4px 0 #000`, text: a.kanan || "???" }, g);
    tl.fromTo(q, { scale: 1.4 }, { scale: 1, duration: 0.3, ease: "power4.out", immediateRender: false }, a.t0);
    tl.fromTo(f1, { x: -40, rotation: -4 }, { x: 0, rotation: -2, duration: 0.3, ease: "power4.out", immediateRender: false }, a.t0);
    tl.fromTo(f2, { x: 40, rotation: 4 }, { x: 0, rotation: 2, duration: 0.3, ease: "power4.out", immediateRender: false }, a.t0);
    tl.fromTo(l2, { scale: 1 }, { scale: 1.2, duration: 0.25, yoyo: true, repeat: 5, ease: "sine.inOut", immediateRender: false }, a.t0 + 0.5);
    if (a.stempel !== false) { const st = stempel(g, a.stempel || "NGGAK MAU NGALAH", 880); pop(tl, st, a.t0 + a.dur * 0.6); goyang(tl, g, a.t0 + a.dur * 0.6 + 0.15, 14, 6); }
  },
  // Nama subjek slam + tag mono.
  label(ctx, a, g) {
    const tl = ctx.tl; latar(ctx, a, g);
    const n = besar(g, a.besar || "*MONACO*", 220);
    slam(tl, n, a.t0 + 0.3, 2.6);
    const t = tag(g, a.tag || "NEGARA KECIL DI EROPA", 455);
    masuk(tl, t, a.t0 + 0.9, "kiri", { dur: 0.3 });
    if (a.bendera !== false) { const f = bendera(g, "left:150px;top:590px;width:780px;height:624px", a.warna || "#ce1126"); kibar(tl, f, a); tl.fromTo(f, { y: 80, rotation: 6, opacity: 0 }, { y: 0, rotation: -2, opacity: 1, duration: 0.35, ease: "back.out(1.6)", immediateRender: false }, a.t0 + 0.5); for (let k = 0.9; k < a.dur; k += 0.5) tl.to(f, { rotation: (k * 10) % 2 < 1 ? -3 : -1, duration: 0.5, ease: "sine.inOut" }, a.t0 + k); }
  },
  // Mitos dicoret kuning lalu fakta muncul.
  mitos(ctx, a, g) {
    const tl = ctx.tl; latar(ctx, a, g);
    tag(g, a.tag || "KATANYA", 220);
    const m = h("div", { style: `position:absolute;left:80px;right:80px;top:330px;font:400 96px/1.02 'Archivo Black';color:${P.kertas};text-shadow:0 10px 0 #000`, html: `<span style="position:relative;display:inline-block">${a.mitos || "MONACO NIRU INDONESIA"}<i class="coret" style="position:absolute;left:-10px;right:-10px;top:46%;height:22px;background:${P.kuning};transform-origin:0 50%;box-shadow:0 6px 0 #000"></i></span>` }, g);
    masuk(tl, m, a.t0 + 0.15, "pudar", { dur: 0.2 });
    tl.fromTo(m.querySelector(".coret"), { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power3.out", immediateRender: false }, a.t0 + a.dur * 0.35);
    if (a.bendera !== false) [[P.merah, 120, -5, "kiri"], ["#ce1126", 470, 4, "kanan"]].forEach(([c, x, r, dari], i) => { const f = bendera(g, `left:${x}px;top:${600 + i * 60}px;width:${i ? 400 : 480}px;height:${i ? 500 : 320}px`, c); f.style.transform = `rotate(${r}deg)`; kibar(tl, f, a, i ? -1 : 1); masuk(tl, f, a.t0 + 0.2 + i * 0.15, dari, { dur: 0.3 }); });
    const st = stempel(g, a.fakta || "SALAH!", 880); pop(tl, st, a.t0 + a.dur * 0.5); goyang(tl, g, a.t0 + a.dur * 0.5 + 0.1, 12, 6);
  },
  // Angka slam + hitung bergulir.
  angka(ctx, a, g) {
    const tl = ctx.tl; latar(ctx, a, g);
    tag(g, a.tag || "SELISIH WAKTU", 220);
    const n = h("div", { style: `position:absolute;left:0;right:0;top:420px;text-align:center;font:400 260px/1 'Archivo Black';color:${P.kuning};letter-spacing:-.04em;text-shadow:0 16px 0 #000` }, g);
    const s = h("span", {}, n); if (a.satuan) h("span", { text: a.satuan, style: `font-size:110px;color:${P.kertas}` }, n);
    slam(tl, n, a.t0 + 0.2, 2.6);
    hitung(tl, s, a.t0 + 0.25, a.dari ?? 0, a.angka ?? 641, 1.0, { fmt: (x) => Math.round(x).toLocaleString("id-ID") });
    goyang(tl, g, a.t0 + 0.45, 18, 6);
    if (a.bendera !== false) [[P.merah, a.kiriTh || "1945", 60, 450, 300], ["#ce1126", a.kananTh || "1881", 600, 420, 336]].forEach(([c, th, x, w, hg], i) => { const f = bendera(g, `left:${x}px;top:${i ? 760 : 796}px;width:${w}px;height:${hg}px`, c); kibar(tl, f, a, i ? -1 : 1); h("div", { style: `position:absolute;left:${x}px;width:${w}px;top:1130px;text-align:center;font:400 64px 'Archivo Black';color:${i ? P.kuning : P.kertas};text-shadow:0 6px 0 #000`, text: th }, g); masuk(tl, f, a.t0 + 0.6 + i * 0.25, i ? "kanan" : "kiri", { dur: 0.3 }); });
    if (a.sub) masuk(tl, h("div", { style: `position:absolute;left:0;right:0;top:720px;text-align:center;font:700 44px 'JetBrains Mono';color:${P.kertas};text-shadow:0 4px 0 #000`, text: a.sub }, g), a.t0 + 1.0, "bawah");
  },
  // Dua sisi: kiri vs kanan, garis VS.
  banding(ctx, a, g) {
    const tl = ctx.tl; latar(ctx, a, g);
    const L = h("div", { style: `position:absolute;left:60px;top:360px;width:450px;height:560px;background:${P.kertas};border-radius:20px;box-shadow:0 14px 0 #000;padding:30px;font:400 64px/1.05 'Archivo Black';color:${P.tinta};transform:rotate(-2deg)`, html: `<div style="font:700 30px 'JetBrains Mono';color:#6a6250">${a.kiriLabel || "1945"}</div>${a.kiri || "INDONESIA PAKAI MERAH PUTIH"}` }, g);
    const R = h("div", { style: `position:absolute;right:60px;top:420px;width:450px;height:560px;background:${P.kuning};border-radius:20px;box-shadow:0 14px 0 #000;padding:30px;font:400 64px/1.05 'Archivo Black';color:${P.tinta};transform:rotate(2deg)`, html: `<div style="font:700 30px 'JetBrains Mono';color:#6a5a10">${a.kananLabel || "1881"}</div>${a.kanan || "MONACO SUDAH DULUAN"}` }, g);
    const vs = h("div", { style: `position:absolute;left:0;right:0;top:600px;text-align:center;font:400 130px 'Archivo Black';color:${P.kertas};${BAYANG}`, text: "VS" }, g);
    masuk(tl, L, a.t0 + 0.15, "kiri"); masuk(tl, R, a.t0 + 0.4, "kanan"); slam(tl, vs, a.t0 + 0.7, 2.4); goyang(tl, g, a.t0 + 0.95, 14, 6);
  },
  // Kartu polling akhir (ajakan komen).
  poll(ctx, a, g) {
    const tl = ctx.tl; latar(ctx, a, g);
    const p = h("div", { style: `position:absolute;left:70px;right:70px;top:440px;background:${P.kertas};border-radius:26px;padding:40px 40px 46px;box-shadow:0 18px 0 #000`, html: `<div style="font:400 66px/1.05 'Archivo Black';color:${P.tinta}">${a.tanya || "MENURUT KAMU, SIAPA YANG NIRU?"}</div>` + (a.opsi || [["INDONESIA", P.merah], ["MONACO", P.tinta]]).map(([t, c]) => `<div style="display:flex;align-items:center;height:120px;border-radius:16px;padding:0 30px;margin-top:18px;font:700 48px 'JetBrains Mono';color:${P.kertas};background:${c}">${t}</div>`).join("") + `<div style="margin-top:22px;font:700 32px 'JetBrains Mono';color:#6a6250">TULIS DI KOMEN 👇</div>` }, g);
    g.style.zIndex = 55;
    if (a.bendera !== false) [[P.merah, 110, 1250, 420, 280, "INDONESIA"], ["#ce1126", 600, 1180, 340, 425, "MONACO"]].forEach(([c, x, top, w, hg, nm], i) => { tiang(g, x - 24, top - 20, 1920 - top + 40); const f = bendera(g, `left:${x}px;top:${top}px;width:${w}px;height:${hg}px`, c); kibar(tl, f, a, i ? -1 : 1); h("div", { style: `position:absolute;left:${x}px;top:${top + hg + 34}px;font:700 40px 'JetBrains Mono';color:${P.kertas};letter-spacing:.06em;text-shadow:0 4px 0 #000`, text: nm }, g); tl.fromTo(f, { scaleX: 0, transformOrigin: "0 50%" }, { scaleX: 1, duration: 0.5, ease: "back.out(1.4)", immediateRender: false }, a.t0 + 0.4 + i * 0.2); });
    tl.fromTo(p, { y: 2200, rotation: 5 }, { y: 0, rotation: -1, duration: 0.45, ease: "back.out(1.3)", immediateRender: false }, a.t0 + 0.1);
  },
};
adegan.default = adegan.label;

export const contoh = {
  adegan: [
    { pakai: "hook", teks: "Bendera kita dan Monaco *sama persis*.", dur: 3.2 },
    { pakai: "label", teks: "Negara kecil ini *nggak mau* ganti.", dur: 2.6, capY: 1300 },
    { pakai: "mitos", teks: "Banyak yang kira Monaco *niru* kita.", dur: 2.8 },
    { pakai: "angka", teks: "Padahal mereka duluan *enam puluh empat* tahun.", dur: 2.8, angka: 64, satuan: " th", tag: "LEBIH DULU", capY: 1300 },
    { pakai: "poll", tanpaTeks: true, teks: "", dur: 2.6 },
  ],
};
