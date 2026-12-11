// 59 · POV Webcomic ("POV: kamu terbangun di zaman …") — ilustrasi webcomic SVG kode: tokoh "kamu" kepala telur putih, rambut
// hitam acak, mata besar berkantung, garis tinta bergetar tebal-tipis (brush + filter wob/paint), latar lukisan digital
// kusam berlapis jauh/tengah/dekat + kabut + grain. Latar digambar di kanvas 1920x1080 lalu di-crop kamera tegak (pan/zoom).
// Pil putih di atas (judul "POV:"), SLAM kata raksasa, caption tebal per kata. Pustaka: gaya/kita/pov/{ink,kamu,bg}.js.
import { h, masuk } from "../lib/core.js";
import { defs, rng } from "./kita/pov/ink.js";
import { kamu, POSES } from "./kita/pov/kamu.js";
import { sceneGate, sceneWall, sceneClose, soldier, phone } from "./kita/pov/bg.js";

export const info = {
  nama: "POV Webcomic",
  palet: { ink: "#1d1a16", kertas: "#f4efe2", bata: "#9e5034", langit: "#cfc6aa", merah: "#b5302a", kuning: "#FFD60A" },
  font: ["Montserrat 900 (caption 68px stroke 9px, pil 46px, slam 118px)"],
  catatan: "Adegan: gerbang | tembok | dekat | hp. a.kam = [cx0,cx1,cy0,cy1,z0,z1] (px kanvas 1920x1080). a.slam = kata raksasa. Ganti latar: tulis fungsi scene baru di gaya/kita/pov/bg.js.",
};
const P = info.palet;
const K = 1920 / 1080;
const klem = (v, a, b) => Math.max(a, Math.min(b, v));
const camXY = (cx, cy, z) => [klem(540 - cx * K * z, 1080 - 1920 * K * z, 0), klem(960 - cy * K * z, 1920 - 1080 * K * z, 0)];

export function setup(ctx) {
  ctx.lapis("latar", 0, "background:#0b0907");
  // filter bersama (id tanpa awalan dipakai pustaka)
  h("svg", { width: 0, height: 0, style: "position:absolute", html: `<defs>${defs("")}</defs>` }, ctx.root);
  ctx.atas = ctx.lapis("atas", 48);
  ctx.cap = ctx.lapis("cap", 50);
  ctx.flash = ctx.lapis("flash", 60, "background:#fff;opacity:0");
  ctx.goyang = rng(5);
  const N = ctx.N;
  if (N.judul !== false) {
    const t = h("div", { style: pilCss(150) + ";flex-direction:column;gap:2px;border-radius:44px;padding:20px 44px", html: `<b style="font:900 44px Montserrat;color:${P.merah};letter-spacing:.12em">POV:</b><span style="font:900 58px/1.05 Montserrat;color:${P.ink};text-align:center">${N.judul || "KAMU TERBANGUN DI<br/>ZAMAN MAJAPAHIT"}</span>` }, ctx.atas);
    ctx.tl.fromTo(t, { opacity: 0, scale: 0.7, y: -20 }, { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: "back.out(2)", immediateRender: false }, 0.05);
    ctx.tl.set(t, { opacity: 0 }, 0);
    ctx.tl.to(t, { opacity: 0, y: -30, duration: 0.2 }, Math.min(2.75, ctx.A[0].t1 - 0.2));
  }
}
const pilCss = (top) => `position:absolute;left:0;right:0;top:${top}px;margin:0 auto;width:max-content;max-width:960px;display:flex;align-items:center;gap:16px;padding:16px 34px;background:${P.kertas};border:7px solid ${P.ink};border-radius:60px;box-shadow:0 8px 0 rgba(0,0,0,.35)`;
// Caption: kata tebal pop satu per satu, kata sorot kuning.
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;left:70px;right:70px;top:${a.capY || 1330}px;text-align:center;font:900 68px/1.18 Montserrat;color:#fff;-webkit-text-stroke:9px #111;paint-order:stroke fill;text-shadow:0 6px 0 rgba(0,0,0,.5)` }, ctx.cap);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  a.kata.forEach((k, j) => {
    const w = h("span", { text: k.w, style: `display:inline-block;margin:0 .13em;${k.hl ? "color:" + P.kuning : ""}` }, b);
    ctx.tl.fromTo(w, { opacity: 0, scale: 0.5, y: 16 }, { opacity: 1, scale: 1, y: 0, duration: 0.16, ease: "back.out(3)", immediateRender: false }, k.t);
    w.style.opacity = 0;
  });
  if (a.pil) {
    const p = h("div", { style: pilCss(170), html: `<span style="font:900 46px Montserrat;letter-spacing:.02em;color:${P.ink};white-space:nowrap">${a.pil}</span>` }, ctx.atas);
    p.style.opacity = 0;
    ctx.tl.fromTo(p, { opacity: 0, scale: 0.6, y: -14 }, { opacity: 1, scale: 1, y: 0, duration: 0.28, ease: "back.out(2.2)", immediateRender: false }, a.t0 + 0.15);
    ctx.tl.to(p, { opacity: 0, duration: 0.15 }, a.t1 - 0.15);
  }
  if (a.slam) {
    const s = h("div", { text: a.slam, style: `position:absolute;left:0;right:0;top:700px;text-align:center;font:900 118px Montserrat;color:#fff;-webkit-text-stroke:10px ${P.ink};paint-order:stroke fill;text-shadow:0 12px 0 rgba(0,0,0,.55);opacity:0` }, ctx.atas);
    const t0 = a.t0 + (a.slamAt ?? 0.3);
    ctx.tl.fromTo(s, { opacity: 0, scale: 2.4, rotation: -8 }, { opacity: 1, scale: 1, rotation: -4, duration: 0.22, ease: "power4.in", immediateRender: false }, t0);
    ctx.tl.to(s, { opacity: 0, duration: 0.15 }, a.t1 - 0.15);
  }
}
export function transisi(ctx, prev, a) {
  if (a.flash === false) return;
  ctx.tl.set(ctx.flash, { opacity: a.flash ?? 0.5 }, a.t0);
  ctx.tl.to(ctx.flash, { opacity: 0, duration: 0.35 }, a.t0);
}

// Pasang kanvas 1920x1080 + kamera pan/zoom portrait. kam = [cx0,cx1,cy0,cy1,z0,z1].
export function bidik(ctx, a, g, svg, kam, ease = "sine.inOut", guncang = 0) {
  const cam = h("div", { style: "position:absolute;left:0;top:0;transform-origin:0 0" }, g);
  cam.innerHTML = `<svg width="3413" height="1920" viewBox="0 0 1920 1080" style="display:block"><g filter="url(#paint)">${svg}</g><rect width="1920" height="1080" filter="url(#grain)" opacity=".35"/></svg>`;
  const [cx0, cx1, cy0, cy1, z0, z1] = kam;
  const [x0, y0] = camXY(cx0, cy0, z0), [x1, y1] = camXY(cx1, cy1, z1);
  ctx.tl.fromTo(cam, { x: x0, y: y0, scale: z0 }, { x: x1, y: y1, scale: z1, duration: a.dur, ease, immediateRender: false }, a.t0);
  cam.style.transform = `translate(${x0}px,${y0}px) scale(${z0})`;
  if (guncang) { const n = Math.min(Math.round(a.dur / 0.06), 30); for (let j = 0; j < n; j++) { const d = (1 - j / n) * guncang * 4; ctx.tl.to(g, { x: (ctx.goyang() - 0.5) * d, y: (ctx.goyang() - 0.5) * d, duration: 0.06, ease: "none" }, a.t0 + j * 0.06); } ctx.tl.to(g, { x: 0, y: 0, duration: 0.08 }, a.t0 + n * 0.06); }
  return cam;
}
// Akting: kedip, gemetar, lirik, napas (seek-safe).
export const akting = {
  kedip(tl, id, t) { for (const l of [0, 1]) { tl.to(`#${id}_lid${l}`, { scaleY: 1, svgOrigin: "0 0", duration: 0.06, ease: "none" }, t); tl.to(`#${id}_lid${l}`, { scaleY: 0.001, svgOrigin: "0 0", duration: 0.08, ease: "none" }, t + 0.1); } },
  gemetar(tl, sel, base, amp, t0, t1, step = 0.07) { let j = 0; for (let t = t0; t < t1; t += step, j++) tl.to(sel, { rotation: base + (j % 2 ? amp : -amp), svgOrigin: "0 0", duration: step, ease: "sine.inOut" }, t); },
  lirik(tl, sel, pts, t0, dt) { pts.forEach(([x, y], i) => tl.to(sel, { x, y, duration: 0.07, ease: "power2.out" }, t0 + i * dt)); },
  napas(tl, sel, t0, t1, per = 1.1, amp = 0.014) { for (let t = t0; t < t1; t += per) { tl.to(sel, { scaleY: 1 + amp, svgOrigin: "0 0", duration: per / 2, ease: "sine.inOut" }, t); tl.to(sel, { scaleY: 1, svgOrigin: "0 0", duration: per / 2, ease: "sine.inOut" }, t + per / 2); } },
};
const A = akting;

export const adegan = {
  // Gerbang kota lebar: kamu kecil celingukan, kamera menyapu.
  gerbang(ctx, a, g) {
    const id = "ka" + a.i, tl = ctx.tl;
    bidik(ctx, a, g, sceneGate({ pfx: "a" + a.i, kamuSvg: kamu({ id, x: 760, y: 1010, s: 0.42, pose: POSES.look, mouth: "o", brows: "worried", pupil: [-8, -2], face: -0.1, sweep: -1 }) }), a.kam || [900, 1010, 560, 540, 1.12, 1.0]);
    A.lirik(tl, `#${id}_pup`, [[-4, -1], [4, 0], [-3, 1], [3, -1]], a.t0 + 0.3, 0.6);
    A.kedip(tl, id, a.t0 + 1.1);
    A.napas(tl, `#${id}_body`, a.t0, a.t1, 0.9, 0.02);
  },
  // Tembok bata: kamu terduduk panik, tombak prajurit menodong (sodokan di awal).
  tembok(ctx, a, g) {
    const id = "kb" + a.i, tl = ctx.tl;
    const cam = bidik(ctx, a, g, sceneWall({ pfx: "b" + a.i, kamuSvg: kamu({ id, x: 600, y: 975, s: 0.62, pose: POSES.sit, mouth: "scream", brows: "up", sweat: 3, eyeR: 34, pupilR: 5.5, pupil: [12, -2] }), soldierSvg: soldier({ x: 1880, y: 1180, s: 1.05, spearAng: -15.1, len: 1150, id: "sold" + a.i }) }), a.kam || [610, 700, 600, 590, 1.22, 1.06], "power1.out", 1.2);
    const tb = cam.querySelector(`#sold${a.i}_spear, [id^="sold${a.i}"][id$="spear"]`) || cam.querySelector('[id$="spear"]');
    if (tb) { tl.fromTo(tb, { x: 30 }, { x: -34, duration: 0.16, ease: "power3.in", immediateRender: false }, a.t0 + 0.3); tl.to(tb, { x: -12, duration: 0.5, ease: "power2.out" }, a.t0 + 0.46); }
    A.gemetar(tl, `#${id}_head`, -14, 2.2, a.t0, a.t1);
    A.gemetar(tl, `#${id}_armF`, 0, 4, a.t0, a.t1, 0.09);
    A.lirik(tl, `#${id}_pup`, [[3, -2], [-2, 1], [4, 0], [0, -3]], a.t0 + 0.2, 0.55);
    A.kedip(tl, id, a.t0 + 1.0);
    A.napas(tl, `#${id}_body`, a.t0, a.t1, 0.5, 0.02);
  },
  // Close-up wajah kamu menjerit / terbelalak.
  dekat(ctx, a, g) {
    const id = "kc" + a.i, tl = ctx.tl;
    bidik(ctx, a, g, sceneClose({ pfx: "c" + a.i, kamuSvg: kamu({ id, x: 900, y: 2181, s: 2.1, pose: POSES.bust, mouth: a.mulut || "scream", brows: "up", sweat: 3, eyeR: 34, pupilR: 5, pupil: [10, 0], face: 0.15 }) }), a.kam || [900, 900, 470, 450, 1.05, 1.12], "none", 4);
    A.lirik(tl, `#${id}_pup`, [[-6, 0], [6, -2], [-4, 2]], a.t0 + 0.4, 0.5);
    A.kedip(tl, id, a.t0 + 1.3);
  },
  // Close-up dengan HP menyala di tangan.
  hp(ctx, a, g) {
    const id = "kd" + a.i, tl = ctx.tl;
    const cam = bidik(ctx, a, g, sceneClose({ pfx: "d" + a.i, kamuSvg: kamu({ id, x: 880, y: 2181, s: 2.1, pose: POSES.bust, over: { elR: [250, -500], wrR: [214, -700], handR: -70 }, mouth: "smirk", brows: "worried", sweat: 1, pupil: [12, 4], face: 0.3 }), extra: `<g transform="translate(1250,600) scale(1.3)">${phone(0, 0, -10, { id: "ph" + a.i })}</g>` }), a.kam || [1075, 1040, 560, 520, 1.1, 1.02], "power1.out");
    const gl = h("div", { style: "position:absolute;inset:0;background:radial-gradient(ellipse 60% 40% at 72% 38%,rgba(233,246,255,.55),rgba(233,246,255,0) 70%);mix-blend-mode:screen;opacity:0" }, g);
    tl.fromTo(gl, { opacity: 0.2 }, { opacity: 0.9, duration: 0.5, yoyo: true, repeat: Math.max(1, Math.floor(a.dur / 0.5) - 1), immediateRender: false }, a.t0 + 0.2);
    A.kedip(tl, id, a.t0 + 0.9);
  },
  cta(ctx, a, g) {
    adegan.hp(ctx, { ...a, kam: a.kam || [980, 960, 470, 460, 1.18, 1.38] }, g);
    const p = h("div", { style: pilCss(180) + ";flex-direction:column;gap:6px;border-radius:40px", html: `<span style="font:900 52px Montserrat;color:${P.ink};white-space:nowrap">${a.judul || "BATERAI 1%. KAMU NGAPAIN?"}</span><small style="font:800 36px Montserrat;color:#8e3b2f;letter-spacing:.08em">${a.tombol || "TULIS DI KOMENTAR"}</small>` }, g);
    p.style.zIndex = 60;
    masuk(ctx.tl, p, a.t0 + 0.2, "pop", { dur: 0.3 });
  },
};
adegan.default = adegan.gerbang;

export const contoh = {
  judul: "KAMU TERBANGUN DI<br/>ZAMAN MAJAPAHIT",
  adegan: [
    { pakai: "tembok", teks: "Kamu bangun... ujung *tombak* di depan muka.", dur: 3.0, flash: false },
    { pakai: "gerbang", teks: "Ini gerbang *Trowulan*, enam ratus tahun lalu.", dur: 3.0, pil: "📍 TROWULAN · 1350" },
    { pakai: "dekat", teks: "Mereka kira kamu *mata-mata*.", dur: 2.8, slam: "TELIK SANDI!" },
    { pakai: "hp", teks: "Terus HP di saku kamu... *bunyi*.", dur: 3.0 },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.4 },
  ],
};
