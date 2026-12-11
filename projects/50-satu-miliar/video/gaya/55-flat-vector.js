// 55 · Flat Vector Cerah (what-if sains/alam) — bentuk geometris TANPA outline,
// shading 2–3 tone datar, palet siang/senja, judul "BAGAIMANA JIKA" + subjek besar di frame 0. Paling cocok untuk sains/alam
// skala besar (bumi, asteroid, kota diserbu). Wajib: tekstur butir + framing dekat (versi polos dinilai lemah).
import { h, kanvas, kata, masuk, goyang } from "../lib/core.js";
import { bolaBumi, putarBumi } from "../lib/bumi.js";

export const info = {
  nama: "Flat Vector Cerah",
  palet: { langit: "#86afc9", senja: "#f1d3a0", gedung: "#8a99a5", gedung2: "#a9b6bf", jalan: "#5b5d61", hijau: "#55773f", hijau2: "#45603a", merah: "#d63a2f", kuning: "#e3b23c", krem: "#f4f1e6" },
  font: ["Montserrat 800 (caption 76px, judul hook 120px)"],
};
const P = info.palet;
const butir = (p) => `<filter id="${p}n"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="3"/><feColorMatrix type="saturate" values="0"/></filter><rect width="1080" height="1920" filter="url(#${p}n)" opacity=".08" style="mix-blend-mode:multiply"/>`;

export function setup(ctx) {
  ctx.lapis("latar", 0, `background:${P.langit}`);
  ctx.cap = ctx.lapis("cap", 50);
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;left:70px;right:70px;top:${a.capY || 1240}px;text-align:center;font:800 76px/1.08 Montserrat;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.5),0 0 26px rgba(0,0,0,.45);-webkit-text-stroke:6px rgba(24,14,10,.6);paint-order:stroke fill` }, ctx.cap);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "pop", sorot: a.bahaya ? "#ff6a5a" : "#ffd23c" });
}
export function transisi(ctx, prev, a) {
  ctx.tl.fromTo(a.g, { filter: "blur(16px)" }, { filter: "blur(0px)", duration: 0.3, ease: "power3.out", immediateRender: false }, a.t0);
}

// T-Rex datar 3 tone (koordinat lokal ~0..600 x 60..400). Bagian animasi: .kepala (rotate 430 160), .rahang (rotate 520 140).
export const rex = (warna = [P.hijau, P.hijau2, "#38502f", "#9fb27e"]) => { const [a, b, c, d] = warna, k = "#f3ead2"; return `
<path fill="${b}" d="M262 160 C200 148 120 150 10 175 C4 179 8 186 16 186 C120 198 190 224 272 250 Z"/><path fill="${c}" d="M90 166 l20 -3 l-8 18z M150 160 l22 -2 l-10 22z M205 158 l22 0 l-12 24z"/>
<path fill="${c}" d="M300 230 C285 260 290 300 300 330 L318 385 L300 398 L350 398 L345 380 L330 320 C340 290 345 260 335 232 Z"/>
<path fill="${a}" d="M226 175 C250 115 370 100 432 128 C470 146 486 194 468 236 C450 278 388 300 320 294 C262 290 220 256 226 175 Z"/>
<path d="M300 118 q12 28 -4 54 M345 108 q12 30 -4 58 M390 112 q12 28 -2 54" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/>
<path fill="${d}" d="M296 290 C366 300 440 272 466 230 C458 274 406 302 336 302 Z"/>
<path d="M448 212 C462 220 476 228 488 242" stroke="${a}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M488 242 l12 2 M488 242 l6 11" stroke="${k}" stroke-width="4" stroke-linecap="round"/>
<g class="kepala"><path fill="#7a2b25" d="M518 130 L598 126 L592 152 L522 154 Z"/>
<path fill="${a}" d="M400 142 C418 96 452 66 506 56 L582 62 C600 64 606 80 602 96 L600 124 C598 132 590 136 578 136 L522 138 C506 166 470 192 446 196 Z"/><path fill="${b}" d="M452 82 C482 62 540 54 586 62 C560 66 500 72 458 94 Z"/>
<ellipse cx="590" cy="80" rx="6" ry="3.5" fill="${c}"/><path fill="${k}" d="M528 136 l6 11 l6 -11 Z M546 136 l6 11 l6 -11 Z M564 136 l6 10 l6 -10 Z M582 135 l5 9 l5 -9 Z"/>
<g class="rahang"><path fill="${b}" d="M516 140 L598 138 C596 154 582 164 562 164 L522 162 Z"/><path fill="${k}" d="M532 141 l5 -8 l5 8 Z M552 141 l5 -8 l5 8 Z M572 140 l5 -8 l5 8 Z"/></g>
<circle cx="548" cy="90" r="9" fill="${k}"/><circle cx="551" cy="91" r="5" fill="#161616"/><path d="M528 76 L568 86" stroke="${c}" stroke-width="9" stroke-linecap="round"/></g>
<path fill="${a}" d="M330 218 C296 238 290 292 318 320 L350 352 L338 388 L322 398 L384 398 L376 382 L384 342 C394 300 384 252 362 226 Z"/><path d="M342 236 C322 262 322 296 340 314" stroke="${b}" stroke-width="10" fill="none" stroke-linecap="round"/>
<path fill="${k}" d="M322 398 l-12 7 h16z M346 398 l-7 8 h14z M370 398 l-4 8 h13z"/>`; };
const mobil = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><rect width="150" height="56" rx="14"/><rect x="22" y="-30" width="96" height="38" rx="12"/><rect x="32" y="-22" width="34" height="22" rx="4" fill="#d8e8f0"/><rect x="74" y="-22" width="34" height="22" rx="4" fill="#d8e8f0"/><circle cx="34" cy="58" r="16" fill="#222428"/><circle cx="116" cy="58" r="16" fill="#222428"/></g>`;
const pelari = (x, y, f = 1) => `<g class="lari" transform="translate(${x} ${y}) scale(${f * 1.4} 1.4)" fill="#2a2420"><circle cx="0" cy="-92" r="13"/><path d="M-12 -78 L12 -78 L16 -40 L28 0 L16 0 L4 -34 L-8 0 L-22 0 L-12 -40 Z"/><path d="M-12 -74 L-34 -50 L-28 -46 L-8 -64 Z M12 -74 L32 -88 L36 -82 L14 -62 Z"/></g>`;
const jendela = (x, y, kol, bar, w = 22, hh = 30, gx = 40, gy = 56, seed = 1) => { let o = ""; for (let i = 0; i < kol * bar; i++) { const nyala = ((i * 37 + seed * 11) % 7) === 0; o += `<rect x="${x + (i % kol) * gx}" y="${y + Math.floor(i / kol) * gy}" width="${w}" height="${hh}" fill="${nyala ? "#f6d98a" : "#c5d3dc"}" opacity="${nyala ? 0.95 : 0.6}"/>`; } return o; };
const kota = (p) => `<defs><linearGradient id="${p}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.langit}"/><stop offset=".6" stop-color="${P.senja}"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#${p}sky)"/><circle cx="760" cy="520" r="90" fill="#fbe7b8" opacity=".85"/>
<g fill="#b9c7d0" opacity=".85"><rect x="40" y="700" width="110" height="600"/><rect x="160" y="620" width="70" height="680"/><rect x="250" y="760" width="120" height="540"/><rect x="520" y="660" width="90" height="640"/><path d="M560 660 V600"/><rect x="556" y="590" width="8" height="70"/><rect x="640" y="720" width="120" height="580"/><rect x="960" y="640" width="100" height="660"/></g>
<g fill="${P.gedung2}"><rect x="300" y="620" width="90" height="680"/><rect x="410" y="560" width="70" height="740"/><rect x="600" y="600" width="80" height="700"/><rect x="700" y="660" width="90" height="640"/></g>
${jendela(314, 650, 2, 10, 20, 26, 36, 60, 2)}${jendela(420, 590, 2, 11, 16, 26, 28, 60, 3)}${jendela(612, 630, 2, 11, 18, 26, 32, 58, 4)}${jendela(714, 690, 2, 10, 20, 26, 38, 58, 5)}
<g fill="${P.gedung}"><rect x="-20" y="520" width="200" height="780"/><rect x="170" y="700" width="120" height="600"/><rect x="880" y="480" width="220" height="820"/><rect x="790" y="720" width="110" height="580"/></g>
<g fill="#6f7c86"><rect x="40" y="470" width="60" height="50" rx="6"/><rect x="62" y="440" width="16" height="30"/><rect x="930" y="430" width="70" height="50" rx="6"/><path d="M-20 520 H180 V540 H-20Z M880 480 H1100 V500 H880Z"/></g>
${jendela(10, 560, 3, 12, 30, 38, 50, 62, 6)}${jendela(900, 530, 3, 13, 30, 38, 52, 60, 7)}${jendela(185, 730, 2, 9, 30, 36, 50, 60, 8)}${jendela(805, 750, 2, 9, 28, 36, 44, 58, 9)}
<rect x="830" y="760" width="200" height="110" fill="${P.krem}"/><rect x="842" y="772" width="176" height="86" fill="${P.merah}"/><text x="930" y="830" font-family="Montserrat" font-weight="800" font-size="40" fill="#fff" text-anchor="middle">DISKON</text><rect x="900" y="870" width="12" height="70" fill="#5b5f63"/>
<g>${[60, 250, 700, 960].map((x) => `<rect x="${x - 6}" y="1180" width="12" height="120" fill="#6b4f3a"/><circle cx="${x}" cy="1160" r="50" fill="${P.hijau2}"/><circle cx="${x - 26}" cy="1180" r="36" fill="${P.hijau}"/>`).join("")}${[150, 600, 880].map((x) => `<rect x="${x}" y="1080" width="8" height="220" fill="#3e4247"/><path d="M${x + 4} 1084 h44" stroke="#3e4247" stroke-width="8"/><rect x="${x + 36}" y="1084" width="24" height="12" rx="4" fill="#f6d98a"/>`).join("")}</g>`;

export const adegan = {
  // Hook: subjek raksasa di jalan kota + judul BAGAIMANA JIKA sudah di frame 0; mengaum, orang berhamburan.
  hook(ctx, a, g) {
    const p = "hk" + a.i, tl = ctx.tl;
    const cam = h("div", { style: "position:absolute;inset:0" }, g);
    const s = kanvas(cam);
    s.innerHTML = kota(p) + `<g transform="translate(-230 560) scale(1.95)"><g class="rex">${rex()}</g></g>
<path d="M-20 1300 H1100 V1920 H-20Z" fill="${P.jalan}"/><path d="M-20 1290 H1100 V1310 H-20Z" fill="#b5ad9f"/><path d="M0 1560 H1080" stroke="${P.krem}" stroke-width="8" stroke-dasharray="70 50"/>
${mobil(60, 1360, "#2f8fb3")}${mobil(560, 1340, P.kuning)}${mobil(840, 1380, P.krem)}
<g transform="translate(270 1430)"><rect y="-80" width="250" height="120" rx="18" fill="#4fa3a5"/>${[20, 90, 160].map((x) => `<rect x="${x}" y="-62" width="56" height="40" rx="6" fill="#d8e8f0"/>`).join("")}<rect width="250" height="10" fill="${P.kuning}"/><circle cx="50" cy="44" r="20" fill="#222428"/><circle cx="200" cy="44" r="20" fill="#222428"/></g>
<g class="r1">${pelari(430, 1760)}</g><g class="r2">${pelari(680, 1800, -1)}</g><g class="r3">${pelari(900, 1740)}</g>${butir(p)}`;
    const jd = h("div", { style: "position:absolute;left:0;right:0;top:230px;text-align:center;font-family:Montserrat;color:#fff;text-shadow:0 6px 0 rgba(0,0,0,.35)", html: `<div style="display:inline-block;background:${P.merah};font:800 40px Montserrat;letter-spacing:.06em;padding:8px 22px;border-radius:10px">${a.badge || "BAGAIMANA JIKA"}</div><div class="l1" style="font:800 120px/1 Montserrat;margin-top:14px;-webkit-text-stroke:8px rgba(24,14,10,.55);paint-order:stroke fill">${a.l1 || "DINOSAURUS"}</div><div class="l2" style="font:800 96px/1 Montserrat;color:#ffd23c;-webkit-text-stroke:8px rgba(24,14,10,.55);paint-order:stroke fill">${a.l2 || "MASIH HIDUP?"}</div>` }, g);
    jd.style.zIndex = 55;
    tl.fromTo(cam, { scale: 1.04 }, { scale: 1.1, duration: a.dur, ease: "power1.inOut", immediateRender: false }, a.t0);
    tl.fromTo(jd.querySelector(".l2"), { scale: 1.15 }, { scale: 1, duration: 0.5, ease: "expo.out", immediateRender: false }, a.t0);
    const kp = s.querySelector(".kepala"), rh = s.querySelector(".rahang"), tA = a.t0 + Math.min(1.2, a.dur * 0.35);
    tl.fromTo(kp, { attr: { transform: "rotate(0 430 160)" } }, { attr: { transform: "rotate(10 430 160)" }, duration: 0.6, ease: "back.out(1.4)", immediateRender: false }, tA - 0.5);
    tl.fromTo(rh, { attr: { transform: "rotate(0 520 140)" } }, { attr: { transform: "rotate(22 520 140)" }, duration: 0.22, ease: "power2.out", immediateRender: false }, tA);
    goyang(tl, cam, tA + 0.1, 16, 7);
    [[".r1", -520], [".r2", 460], [".r3", 320]].forEach(([c, dx], i) => tl.fromTo(s.querySelector(c), { x: 0 }, { x: dx, duration: 1.3, ease: "power2.in", immediateRender: false }, tA + 0.05 + i * 0.07));
  },
  // Bumi dari luar angkasa (garis pantai asli, tengah = Yucatán, lokasi tumbukan Chicxulub): asteroid datar mendekat, bumi berputar.
  bumi(ctx, a, g) {
    const p = "bm" + a.i, tl = ctx.tl;
    const s = kanvas(g);
    const bintang = Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 197) % 1080}" cy="${(i * 331) % 1920}" r="${1 + (i % 3)}" fill="#fff" opacity="${0.3 + (i % 4) * 0.15}"/>`).join("");
    s.innerHTML = `<rect width="1080" height="1920" fill="#14183a"/>${bintang}<g transform="translate(540 1180)">${bolaBumi(420, { laut: "#2f7fc4", darat: "#5fae5a", bujur: -88, kutub: "#eef6fb" })}<path d="M-420 0 a420 420 0 0 0 840 0 a420 300 0 0 1 -840 0z" fill="#0d2a5a" opacity=".3"/></g>
<g class="ast"><g transform="scale(-1 1)"><path d="M0 0 L-420 -260 L-380 -200 L-460 -170 L-60 40Z" fill="#ff9a3c" opacity=".55"/><path d="M0 0 L-300 -170 L-280 -120 L-40 30Z" fill="#ffd23c" opacity=".8"/></g><circle r="70" fill="#7a6a5e"/><circle cx="-20" cy="-18" r="22" fill="#5e5048"/><circle cx="24" cy="20" r="14" fill="#5e5048"/><path d="M-70 0 a70 70 0 0 0 120 50 a80 80 0 0 1 -120 -50z" fill="#4e4038"/></g>${butir(p)}`;
    putarBumi(tl, s.querySelector(".bumi"), a.t0, a.dur, 35);
    tl.fromTo(s.querySelector(".ast"), { x: 1000, y: 260, scale: 0.5 }, { x: 640, y: 720, scale: 1.2, duration: a.dur, ease: "power1.in", immediateRender: false }, a.t0);
    tl.fromTo(s, { scale: 1 }, { scale: 1.08, duration: a.dur, ease: "sine.inOut", transformOrigin: "50% 60%", immediateRender: false }, a.t0);
  },
  // Close-up wajah subjek datar (framing dekat): mata berkedip, mendengus.
  dekat(ctx, a, g) {
    const p = "dk" + a.i, tl = ctx.tl;
    const cam = h("div", { style: "position:absolute;inset:0" }, g);
    const s = kanvas(cam);
    s.innerHTML = kota(p) + `<path d="M-20 1300 H1100 V1920 H-20Z" fill="${P.jalan}"/><path d="M-20 1290 H1100 V1310 H-20Z" fill="#b5ad9f"/><path d="M0 1620 H1080" stroke="${P.krem}" stroke-width="10" stroke-dasharray="80 60"/><rect width="1080" height="1920" fill="${P.senja}" opacity=".25"/><g transform="translate(-1500 -60) scale(4.2)"><g class="rex">${rex()}</g></g>
<g class="uap" fill="#fff" opacity="0"><circle cx="1010" cy="560" r="40"/><circle cx="1060" cy="520" r="30"/></g>${butir(p)}`;
    tl.fromTo(cam, { scale: 1.0, transformOrigin: "80% 30%" }, { scale: 1.08, duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
    const mata = s.querySelectorAll(".kepala circle")[1];
    [0.8, 2.0].forEach((d) => tl.fromTo(mata, { scaleY: 1, transformOrigin: "50% 50%" }, { scaleY: 0.1, duration: 0.07, yoyo: true, repeat: 1, immediateRender: false }, a.t0 + d));
    for (let t = 0.4; t < a.dur; t += 1.2) tl.fromTo(s.querySelector(".uap"), { opacity: 0.8, x: 0, y: 0 }, { opacity: 0, x: 60, y: -40, duration: 0.8, immediateRender: false }, a.t0 + t);
  },
  cta(ctx, a, g) {
    const p = "ct" + a.i, tl = ctx.tl;
    const s = kanvas(g);
    s.innerHTML = kota(p) + `<path d="M-20 1300 H1100 V1920 H-20Z" fill="${P.jalan}"/><g transform="translate(140 820) scale(1.3)"><g class="rex">${rex()}</g></g>${butir(p)}`;
    const k = h("div", { style: `position:absolute;left:80px;right:80px;top:330px;background:${P.krem};border-radius:30px;padding:34px;text-align:center;font:800 64px/1.1 Montserrat;color:#1d1d22;box-shadow:0 14px 0 rgba(0,0,0,.2)`, html: `${a.judul || "Kamu bakal piara satu?"}<div style="margin:20px auto 0;display:table;background:${P.merah};color:#fff;font:800 38px Montserrat;padding:12px 28px;border-radius:14px">${a.tombol || "Jawab di komen"}</div>` }, g);
    k.style.zIndex = 60;
    masuk(tl, k, a.t0 + 0.2, "pop");
    tl.fromTo(s.querySelector(".kepala"), { attr: { transform: "rotate(0 430 160)" } }, { attr: { transform: "rotate(-8 430 160)" }, duration: 0.6, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, a.t0);
  },
};
adegan.default = adegan.hook;

export const contoh = {
  adegan: [
    { pakai: "hook", teks: "Pagi ini ada *T-Rex* di jalan rayamu.", dur: 3.4 },
    { pakai: "bumi", teks: "Asteroidnya *meleset*. Mereka nggak pernah punah.", dur: 3.4, capY: 1640 },
    { pakai: "dekat", teks: "Dan sekarang... dia *lapar*.", bahaya: true, dur: 2.8 },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.4 },
  ],
};
