// 57 · Kartun Kepala-Bulat Hangat-Dingin (horor rumah/kos, pilihan A/B) — tokoh kepala bulat
// outline ungu tua (gaya/kita/pm.js), ruang tengah malam: cahaya TV biru dingin vs pintu dapur jingga, lantai tegel
// perspektif, DOF (latar blur, properti depan blur kuat), vinyet ungu, debu melayang, pil HUD putih, kartu pilihan A/B,
// caption SATU kata per layar (Baloo 2 800, stroke ungu). Tidak ada frame beku: kamera selalu push-in, dissolve 0,35 dtk.
import { h, muatSkrip, masuk } from "../lib/core.js";
import { gaya } from "../lib/ui.js";

export const info = {
  nama: "Kartun Kepala-Bulat Hangat-Dingin",
  palet: { ink: "#2a2033", dinding: "#2a2348", teal: "#3d5560", jingga: "#ff9a3c", tegel: "#6a5a8c", krem: "#fbf6ec", merah: "#b3222d", kuning: "#f2c14e", tosca: "#3fb8a8" },
  font: ["Baloo 2 800 (caption satu kata 76px, stroke ungu 14px)"],
};
const P = info.palet;

// Set ruang tengah malam (dari stylelab-g). Kembalikan HTML: svg dinding + div lantai perspektif.
export function ruang(p) {
  const tiles = [];
  for (let x = 0; x < 1080; x += 72) tiles.push(`<path d="M${x} 1150 V1410"/>`);
  for (let y = 1150; y < 1410; y += 64) tiles.push(`<path d="M0 ${y} H1080"/>`);
  return `<svg viewBox="0 0 1080 1920"><defs>
<linearGradient id="${p}-wall" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="#2a2348"/><stop offset="0.55" stop-color="#3d5560"/><stop offset="1" stop-color="#4b6a66"/></linearGradient>
<linearGradient id="${p}-tile" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9b4c4"/><stop offset="1" stop-color="#7d7290"/></linearGradient>
<linearGradient id="${p}-door" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd27a"/><stop offset="0.6" stop-color="#ff9a3c"/><stop offset="1" stop-color="#e2672a"/></linearGradient>
<radialGradient id="${p}-spill" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffb35c" stop-opacity="0.55"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient>
<linearGradient id="${p}-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d3a7a"/><stop offset="1" stop-color="#5a4f9a"/></linearGradient></defs>
<rect width="1080" height="1420" fill="url(#${p}-wall)"/><rect width="1080" height="140" fill="#1d1830" opacity="0.7"/>
<g transform="translate(90 470)"><rect x="-14" y="-14" width="318" height="378" rx="8" fill="#5a3a2c"/><rect width="290" height="350" fill="url(#${p}-night)"/>
<g stroke="#a9b8ff" stroke-width="3" opacity="0.35"><path d="M40 20 l-14 60 M120 60 l-14 60 M220 30 l-14 60 M70 200 l-14 60 M190 220 l-14 60"/></g>
<path d="M0 0 H130 Q90 180 120 350 H0z" fill="#c9733e" opacity="0.92"/><path d="M145 0 V350 M0 175 H290" stroke="#5a3a2c" stroke-width="14"/><rect x="-26" y="350" width="342" height="22" rx="6" fill="#4a2e24"/></g>
<ellipse cx="830" cy="1300" rx="360" ry="320" fill="url(#${p}-spill)"/>
<g transform="translate(690 560)"><rect x="-22" y="-22" width="314" height="872" fill="#4a2c26"/><rect width="270" height="850" fill="url(#${p}-door)"/><rect x="196" width="74" height="850" fill="#c2532a" opacity="0.5"/></g>
<rect y="1140" width="1080" height="270" fill="url(#${p}-tile)"/><g stroke="#4e4660" stroke-width="3" opacity="0.45">${tiles.join("")}</g>
<rect y="1132" width="1080" height="16" fill="#8e86a2"/><rect y="1404" width="1080" height="520" fill="#3a3157"/></svg>
<div class="lantai"><svg viewBox="0 0 2480 1100"><defs><pattern id="${p}-tegel" width="160" height="160" patternUnits="userSpaceOnUse">
<rect width="160" height="160" fill="#6a5a8c"/><path d="M80 8 L152 80 L80 152 L8 80z" fill="#8a4a6a"/><path d="M80 40 L120 80 L80 120 L40 80z" fill="#c9a07a"/><circle cx="80" cy="80" r="12" fill="#6a5a8c"/><rect width="160" height="160" fill="none" stroke="#2f2747" stroke-width="5"/></pattern>
<linearGradient id="${p}-fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140f22" stop-opacity="0.55"/><stop offset="1" stop-color="#140f22" stop-opacity="0"/></linearGradient></defs>
<rect width="2480" height="1100" fill="url(#${p}-tegel)"/><rect width="2480" height="1100" fill="url(#${p}-fl)"/><ellipse cx="1610" cy="40" rx="420" ry="260" fill="#ff9a3c" opacity="0.28"/></svg></div>`;
}
const lemari = `<g transform="translate(860 1350)"><rect width="320" height="620" rx="10" fill="#5e3426"/><rect x="18" y="30" width="300" height="250" rx="8" fill="#74412f"/><rect x="18" y="300" width="300" height="250" rx="8" fill="#74412f"/><circle cx="60" cy="150" r="14" fill="#d8a85a"/><circle cx="60" cy="420" r="14" fill="#d8a85a"/></g>`;
export const IBU = { hijab: ["#7a4f9e", "#9b6fc0"], shirt: "#3f8f7a", shirtShade: "#24604f", dots: "#8fd1bd", shoe: "#4a3a6a", pants: "#5b4a7a", brow: "worry", mouth: "o", dir: -1, rim: "#cfe0ff" };
export const KAMU = { hair: "#2b2238", shirt: "#e8a93a", shirtShade: "#b9771e", shoe: "#3a5ba0", brow: "worry", mouth: "grit", dir: -1, rim: "#cfe0ff" };
export const tokoh = (o) => window.PM.build(o);

export async function setup(ctx) {
  await muatSkrip("gaya/kita/pm.js");
  gaya(ctx, `.kb-cam{position:absolute;inset:0;transform-origin:540px 900px}.kb-bg,.kb-fg,.kb-ch{position:absolute;inset:0}
.kb-bg svg,.kb-fg svg,.kb-ch svg{position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible}
.lantai{position:absolute;left:-700px;top:1395px;width:2480px;height:1100px;transform-origin:50% 0;transform:perspective(700px) rotateX(58deg)}.lantai svg{width:2480px;height:1100px}`);
  ctx.lapis("latar", 0, "background:#1b1626");
  const tv = ctx.lapis("tv", 30, "background:radial-gradient(ellipse 70% 55% at -8% 52%,rgba(120,175,255,.42),rgba(120,175,255,0) 70%);mix-blend-mode:screen");
  ctx.alarm = ctx.lapis("alarm", 31, "background:radial-gradient(ellipse 90% 70% at 0% 45%,rgba(255,40,60,.55),rgba(255,40,60,0) 75%);mix-blend-mode:soft-light;opacity:0");
  const debu = ctx.lapis("debu", 32);
  const s = h("svg", { viewBox: "0 0 1080 1920", width: 1080, height: 1920, style: "position:absolute;inset:0" }, debu);
  s.innerHTML = Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 397) % 1080}" cy="${300 + ((i * 613) % 1500)}" r="${2 + (i % 4)}" fill="#ffe2a8" opacity="${0.25 + (i % 5) * 0.1}"/>`).join("");
  ctx.tl.fromTo(s, { y: 0, x: 0 }, { y: -90, x: 26, duration: ctx.total, ease: "none" }, 0);
  ctx.lapis("vinyet", 33, "background:radial-gradient(ellipse 78% 62% at 50% 46%,rgba(20,10,40,0) 52%,rgba(20,10,40,.62) 100%)");
  const gr = h("div", { style: `position:absolute;inset:-60px;opacity:.09;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.85' numOctaves='2' seed='7'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E")` }, ctx.lapis("butir", 34));
  for (let i = 0; i < ctx.total * 12; i++) ctx.tl.set(gr, { x: ((i * 37) % 50) - 25, y: ((i * 53) % 50) - 25 }, i / 12);
  // Pil HUD putih: label merah + kalimat + hitung mundur (span per detik).
  if (ctx.N.hud !== false) {
    const hud = h("div", { style: `position:absolute;top:200px;left:50%;transform:translateX(-50%);background:${P.krem};border:5px solid ${P.ink};border-radius:18px;padding:8px 30px 6px;text-align:center;box-shadow:0 8px 0 rgba(0,0,0,.25);font-family:'Baloo 2';white-space:nowrap` }, ctx.lapis("hud", 45));
    hud.innerHTML = `<div style="font:800 36px 'Baloo 2';color:${P.merah};letter-spacing:2px;line-height:1">${ctx.N.hudLabel || "MALAM PERTAMA"}</div><div style="font:800 50px/1.15 'Baloo 2';color:${P.ink}">${ctx.N.hudTeks || "Subuh tinggal"} <span class="n" style="display:inline-block;position:relative;width:130px;height:1.1em;vertical-align:top;text-align:left"></span></div>`;
    const box = hud.querySelector(".n"), T0 = ctx.N.hudDetik ?? 3 * 3600 + 40 * 60;
    for (let k = 0; k < Math.ceil(ctx.total); k++) {
      const v = T0 - k, sp = h("span", { style: "position:absolute;left:0;top:0;opacity:0", html: `${Math.floor(v / 3600)}:${String(Math.floor(v / 60) % 60).padStart(2, "0")}` }, box);
      ctx.tl.set(sp, { opacity: 1 }, k); ctx.tl.set(sp, { opacity: 0 }, Math.min(k + 1, ctx.total));
    }
    masuk(ctx.tl, hud, 0.2, "pop", { dur: 0.35 });
  }
  ctx.cap = ctx.lapis("cap", 50);
}
// Caption satu kata per layar.
export function teks(ctx, a) {
  a.kata.forEach((k, j) => {
    const w = h("div", { class: "kt", text: k.w, style: `position:absolute;left:0;right:0;top:${a.capY || 1270}px;text-align:center;font:800 ${k.w.length > 9 ? 70 : 82}px 'Baloo 2';color:${k.hl ? P.kuning : "#fff"};-webkit-text-stroke:14px ${P.ink};paint-order:stroke fill;text-shadow:0 6px 0 rgba(20,10,30,.45);opacity:0` }, ctx.cap);
    const t1 = j + 1 < a.kata.length ? a.kata[j + 1].t : a.t1;
    ctx.tl.fromTo(w, { opacity: 1, scale: 0.82 }, { opacity: 1, scale: 1, duration: 0.12, ease: "back.out(3)", immediateRender: false }, k.t);
    ctx.tl.set(w, { opacity: 0 }, t1);
  });
}
export function transisi(ctx, prev, a) {
  ctx.tl.fromTo(a.g, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.inOut", immediateRender: false }, a.t0);
}
// Rangka satu shot: kamera (push-in) + latar blur + tokoh + depan blur. Kembalikan {cam, ch, fg}.
export function shot(g, p, { blur = 1.6, skala = 1, asal = "620px 760px", depan = "" } = {}) {
  const cam = h("div", { class: "kb-cam" }, g);
  h("div", { class: "kb-bg", html: ruang(p), style: `filter:blur(${blur}px);transform:scale(${skala});transform-origin:${asal}` }, cam);
  const ch = h("svg", { viewBox: "0 0 1080 1920" }, h("div", { class: "kb-ch" }, cam));
  const fg = h("svg", { viewBox: "0 0 1080 1920" }, h("div", { class: "kb-fg", style: "filter:blur(7px)" }, cam));
  fg.innerHTML = depan;
  return { cam, ch, fg };
}
const alarm = (ctx, a, kuat = 0.7) => { for (let t = 0.3; t < a.dur; t += 0.9) ctx.tl.fromTo(ctx.alarm, { opacity: 0.1 }, { opacity: kuat, duration: 0.45, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, a.t0 + t); };

export const adegan = {
  // Dua tokoh di ruang tengah, siaran darurat; ibu tangan ke dada, kamu berkeringat lalu melirik.
  duo(ctx, a, g) {
    const p = "du" + a.i, tl = ctx.tl, PM = window.PM, i1 = p + "ib", i2 = p + "km";
    const { cam, ch } = shot(g, p, { depan: lemari });
    ch.innerHTML = tokoh({ ...IBU, id: i1, x: 330, y: 1660, s: 1.38 }) + tokoh({ ...KAMU, id: i2, x: 750, y: 1700, s: 1.45 });
    tl.fromTo(cam, { scale: 1, x: 0 }, { scale: 1.07, x: 18, duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
    PM.idle(tl, i1, a.t0, a.dur, 0); PM.idle(tl, i2, a.t0, a.dur, 0.5);
    PM.look(tl, i1, a.t0, -9, 2, 0.01); PM.look(tl, i2, a.t0, -9, 2, 0.01);
    tl.fromTo(`#${i1}-armR`, { rotation: 0 }, { rotation: -28, transformOrigin: "50% 0%", duration: 0.45, ease: "back.out(1.6)", immediateRender: false }, a.t0 + 0.5);
    PM.blink(tl, i1, a.t0 + 1.0); PM.sweat(tl, i2, a.t0 + 0.7);
    PM.look(tl, i2, a.t0 + a.dur * 0.5, 9, 0); PM.mouth(tl, i1, a.t0 + a.dur * 0.5, "wavy"); PM.look(tl, i1, a.t0 + a.dur * 0.55, 9, 0);
    PM.blink(tl, i2, a.t0 + a.dur * 0.7);
    alarm(ctx, a, 0.7);
  },
  // Close-up kamu: mata melirik kiri-kanan, keringat, terkesiap.
  dekat(ctx, a, g) {
    const p = "dk" + a.i, tl = ctx.tl, PM = window.PM, id = p + "kc";
    const { cam, ch } = shot(g, p, { blur: 4.5, skala: 1.7 });
    ch.innerHTML = tokoh({ ...KAMU, id, x: 560, y: 2330, s: 2.65, dir: 0 });
    tl.fromTo(cam, { scale: 1.03, y: 0 }, { scale: 1.11, y: -20, duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
    PM.idle(tl, id, a.t0, a.dur, 0.2);
    PM.look(tl, id, a.t0, -8, 0, 0.01); PM.look(tl, id, a.t0 + a.dur * 0.22, 9, -2, 0.12); PM.look(tl, id, a.t0 + a.dur * 0.4, -9, 1, 0.12);
    PM.sweat(tl, id, a.t0 + a.dur * 0.3, 1.5); PM.blink(tl, id, a.t0 + a.dur * 0.6);
    PM.mouth(tl, id, a.t0 + a.dur * 0.75, "o");
    tl.fromTo(`#${id}-brows`, { y: 0 }, { y: -10, duration: 0.15, ease: "power2.out", immediateRender: false }, a.t0 + a.dur * 0.75);
    alarm(ctx, a, 0.95);
  },
  // Kartu pilihan A/B (lingkaran kuning & tosca) di atas kamu yang bingung.
  pilihan(ctx, a, g) {
    const p = "pl" + a.i, tl = ctx.tl, PM = window.PM, id = p + "km";
    const { cam, ch } = shot(g, p, { blur: 3 });
    ch.innerHTML = tokoh({ ...KAMU, id, x: 540, y: 1790, s: 1.5, dir: 0, mouth: "wavy" });
    tl.fromTo(cam, { scale: 1.02 }, { scale: 1.08, duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
    PM.idle(tl, id, a.t0, a.dur);
    [["A", a.a || "Buka pintu", P.kuning, -1], ["B", a.b || "Diam di kamar", P.tosca, 1]].forEach(([hrf, t, c, sisi], i) => {
      const k = h("div", { style: `position:absolute;top:${420 + i * 250}px;left:${sisi < 0 ? 60 : 300}px;width:720px;display:flex;align-items:center;gap:22px;background:${P.krem};border:6px solid ${P.ink};border-radius:30px;padding:18px 26px;box-shadow:0 10px 0 rgba(0,0,0,.25)`,
        html: `<span style="flex:none;width:96px;height:96px;border-radius:50%;background:${c};border:6px solid ${P.ink};display:grid;place-items:center;font:800 56px 'Baloo 2';color:${P.ink}">${hrf}</span><span style="font:800 54px/1.05 'Baloo 2';color:${P.ink}">${t}</span>` }, g);
      masuk(tl, k, a.t0 + 0.25 + i * 0.3, sisi < 0 ? "kiri" : "kanan", { dur: 0.4 });
    });
    PM.look(tl, id, a.t0 + 0.6, -9, -6); PM.look(tl, id, a.t0 + 1.2, 9, -6); PM.blink(tl, id, a.t0 + 1.7); PM.sweat(tl, id, a.t0 + 0.9);
  },
  cta(ctx, a, g) {
    const p = "ct" + a.i, tl = ctx.tl, PM = window.PM, id = p + "km";
    const { cam, ch } = shot(g, p, { blur: 3 });
    ch.innerHTML = tokoh({ ...KAMU, id, x: 540, y: 1800, s: 1.55, dir: 0, mouth: "smile", brow: "calm" });
    tl.fromTo(cam, { scale: 1.02 }, { scale: 1.08, duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
    PM.idle(tl, id, a.t0, a.dur);
    const k = h("div", { style: `position:absolute;left:80px;right:80px;top:380px;background:${P.krem};border:6px solid ${P.ink};border-radius:34px;padding:30px;text-align:center;font:800 62px/1.05 'Baloo 2';color:${P.ink};box-shadow:0 12px 0 rgba(0,0,0,.25)`,
      html: `${a.judul || "Kamu pilih A atau B?"}<div style="margin-top:14px;display:inline-block;background:${P.merah};color:#fff;border-radius:20px;padding:6px 26px;font:800 40px 'Baloo 2'">${a.tombol || "Tulis di komen"}</div>` }, g);
    k.style.zIndex = 60;
    masuk(tl, k, a.t0 + 0.2, "pop");
  },
};
adegan.default = adegan.duo;

export const contoh = {
  hudLabel: "MALAM PERTAMA", hudTeks: "Subuh tinggal",
  adegan: [
    { pakai: "duo", teks: "Siaran darurat. *Jangan* keluar rumah.", dur: 3.4 },
    { pakai: "dekat", teks: "Terus ada yang *ngetok* pintu.", dur: 3.0 },
    { pakai: "pilihan", teks: "Kamu *buka*, atau diam?", dur: 3.0, a: "Buka pintu", b: "Diam di kamar" },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.4 },
  ],
};
