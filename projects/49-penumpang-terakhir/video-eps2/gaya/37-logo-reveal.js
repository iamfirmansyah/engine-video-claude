// 37 · Logo Reveal — tiga varian pengungkapan logo + penutup kemasan: (A) Cap Stempel (logo dicap di kertas kraft,
// hentakan + cipratan tinta), (B) Neon Berkedip (garis neon di dinding bata, kedip lalu menyala), (C) Madu Mengisi
// (cairan naik mengisi garis logo), penutup = label stiker di toples. Penanda kecil "Varian A — nama" di pojok bawah.
// Logo = markup SVG dari pengguna (path dengan class .lg).
import { h, kanvas, masuk, gambar, rng } from "../lib/core.js";
import { pasangDefs, defs, butir } from "../lib/tekstur.js";

export const info = {
  nama: "Logo Reveal",
  palet: { gelap: "#15191B", coklat: "#2A1C12", krem: "#F4EDDA", kopi: "#7A4A14", daun: "#E8A21C", emas: "#E7B46A", oranye: "#E58A3A" },
  font: ["EB Garamond 700 (nama merek 96px)", "Inter 600 (tagline)"],
  catatan: "Ganti LOGO() dengan logo pengguna (SVG pusat 0,0, ±200px). Setiap path diberi class lg agar bisa digambar/dipecah.",
};
const P = info.palet;

// Logo contoh: heksagon sarang lebah + madu menetes + sendok madu. Pusat (0,0).
// warna: cangkir = badan heksagon, daun = madu, uap = garis sendok.
export function LOGO(warna = { cangkir: P.kopi, daun: P.daun, uap: P.oranye }) {
  return `<path class="lg cangkir" d="M0 -170 L148 -85 L148 85 L0 170 L-148 85 L-148 -85Z" fill="${warna.cangkir}"/>
  <path class="lg daun" d="M-148 -30 H148 V14 C122 14 120 62 98 62 C78 62 78 24 54 24 C32 24 36 96 8 96 C-18 96 -14 34 -38 34 C-62 34 -58 74 -82 74 C-108 74 -104 14 -148 14Z" fill="${warna.daun}"/>
  <path class="lg daun2" d="M0 -132 L114 -66 L114 -46 L0 -112 L-114 -46 L-114 -66Z" fill="${warna.daun}"/>
  <path class="lg uap" d="M70 -230 L16 -96" stroke="${warna.uap}" stroke-width="12" fill="none" stroke-linecap="round"/>
  <path class="lg gagang" d="M-8 -104 C-14 -84 4 -66 24 -72 C44 -78 50 -100 40 -116 C30 -132 0 -126 -8 -104Z" stroke="${warna.uap}" stroke-width="10" fill="none"/>
  <path class="lg tatak" d="M-170 196 H170 C150 220 -150 220 -170 196Z" fill="${warna.cangkir}"/>`;
}

export function setup(ctx) {
  pasangDefs(ctx);
  defs(ctx, `<linearGradient id="lr-emas" x1="0" x2="1"><stop offset="0" stop-color="#FFE3A3"/><stop offset=".5" stop-color="${P.emas}"/><stop offset="1" stop-color="#B5793A"/></linearGradient>`);
  ctx.latar = ctx.lapis("latar", 0, `background:${P.gelap}`);
  ctx.label = ctx.lapis("label", 55);
  butir(ctx, { opacity: 0.08, blend: "screen" });
}
export function teks(ctx, a) {}
// Penanda varian kecil di pojok kiri bawah (dipanggil tiap adegan).
export function label(ctx, a) {
  if (!a.label) return;
  const b = h("div", { style: `position:absolute;bottom:150px;left:70px;white-space:nowrap;font:600 28px 'JetBrains Mono';letter-spacing:.04em;color:${a.terang ? "#3a2a1a" : "#F4EDDA"};border-left:6px solid ${P.oranye};padding-left:16px`, html: `${a.label} — ${a.nama || ""}` }, ctx.label);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
}
function nama(g, a, { warna = "#fff", y = 1260, bayang = "" } = {}) {
  return h("div", { style: `position:absolute;top:${y}px;left:0;right:0;text-align:center;font:700 104px 'EB Garamond';color:${warna};${bayang}`, html: `${a.merek || "Madu Rimba"}<div style="font:500 30px Inter;letter-spacing:.06em;opacity:.8">${a.tagline || "Manis dari hutan, jujur dari lebah"}</div>` }, g);
}
let nid = 0;

export const adegan = {
  // A · Cap Stempel: kertas kraft, logo satu warna jatuh menghentak, cipratan tinta, kertas bergetar.
  cap(ctx, a, g) {
    label(ctx, a);
    h("div", { style: `position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(0,0,0,.03) 0 3px,transparent 3px 9px),#C9A878` }, g);
    const s = kanvas(g), r = rng(5), T = "#7A2A1A";
    s.innerHTML = `<g class="cp" transform="translate(540 860) scale(1.6)"><g filter="url(#robek)" opacity=".92">${LOGO({ cangkir: T, daun: T, uap: T })}</g></g>${[...Array(14)].map(() => `<circle class="cr" cx="${(540 + (r() - 0.5) * 760).toFixed(0)}" cy="${(860 + (r() - 0.5) * 760).toFixed(0)}" r="${(4 + r() * 12).toFixed(0)}" fill="${T}" opacity="0"/>`).join("")}`;
    const tl = ctx.tl, t = a.t0 + 0.5;
    tl.fromTo(s.querySelector(".cp"), { opacity: 0, scale: 1.9, svgOrigin: "540 860" }, { opacity: 1, scale: 1.6, svgOrigin: "540 860", duration: 0.22, ease: "power4.in", immediateRender: false }, t);
    s.querySelector(".cp").style.opacity = 0;
    s.querySelectorAll(".cr").forEach((c, i) => tl.to(c, { opacity: 0.85, duration: 0.05 }, t + 0.22 + i * 0.01));
    tl.to(g, { x: 8, duration: 0.04, yoyo: true, repeat: 5 }, t + 0.22);
    masuk(tl, nama(g, a, { warna: T }), a.t0 + 1.3, "pudar", { dur: 0.5 });
  },
  // B · Neon Berkedip: dinding bata gelap, garis logo neon kuning tua berkedip tak teratur lalu menyala tetap.
  neon(ctx, a, g) {
    label(ctx, a);
    h("div", { style: `position:absolute;inset:0;background:linear-gradient(#0000 0 94%,#00000055 94%) 0 0/100% 64px,linear-gradient(90deg,#0000 0 97%,#00000055 97%) 0 0/128px 64px,#2A1E1A` }, g);
    const s = kanvas(g);
    s.innerHTML = `<g class="ne" transform="translate(540 860) scale(1.6)" filter="url(#nyala)">${LOGO({ cangkir: "none", daun: "none", uap: "none" }).replace(/class="lg/g, `stroke="#FFB347" stroke-width="6" class="lg`)}</g>`;
    const tl = ctx.tl, ne = s.querySelector(".ne");
    [0, 0.08, 0.16, 0.34, 0.4, 0.7, 0.76].forEach((d, i) => tl.set(ne, { opacity: i % 2 ? 0.15 : 1 }, a.t0 + 0.3 + d));
    ne.style.opacity = 0;
    const n = nama(g, a, { warna: "#FFD9A0", bayang: "text-shadow:0 0 18px #FFB347,0 0 40px #FF8A3D" });
    n.style.opacity = 0;
    [0, 0.1, 0.25].forEach((d, i) => tl.set(n, { opacity: i % 2 ? 0.2 : 1 }, a.t0 + 1.2 + d));
  },
  // C · Madu Mengisi: garis logo cokelat, cairan madu naik dari bawah (clip), tetes di dasar.
  madu(ctx, a, g) {
    label(ctx, a);
    h("div", { style: `position:absolute;inset:0;background:radial-gradient(ellipse at 50% 42%,#FFF6E2,${P.krem} 70%)` }, g);
    const s = kanvas(g), id = "lr-isi" + ++nid;
    s.innerHTML = `<defs><clipPath id="${id}"><rect class="naik" x="-300" y="260" width="600" height="600"/></clipPath></defs><g transform="translate(540 860) scale(1.6)"><g clip-path="url(#${id})">${LOGO({ cangkir: "#E8A21C", daun: "#C77A10", uap: "#C77A10" })}</g>${LOGO({ cangkir: "none", daun: "none", uap: "none" }).replace(/class="lg/g, `stroke="${P.kopi}" stroke-width="5" class="lg`)}<path class="tts" d="M0 220 q-10 16 0 24 q10 -8 0 -24z" fill="#E8A21C" opacity="0"/></g>`;
    const tl = ctx.tl;
    tl.fromTo(s.querySelector(".naik"), { attr: { y: 260 } }, { attr: { y: -260 }, duration: 1.6, ease: "power1.inOut", immediateRender: false }, a.t0 + 0.3);
    tl.fromTo(s.querySelector(".tts"), { opacity: 1, y: 0 }, { opacity: 0, y: 60, duration: 0.6, immediateRender: false }, a.t0 + 1.9);
    masuk(tl, nama(g, a, { warna: P.kopi }), a.t0 + 1.4, "bawah");
  },
  // Penutup: toples madu bertutup kain kotak-kotak, label stiker bundar berisi logo + nama, kontak sebagai teks biasa.
  toples(ctx, a, g) {
    label(ctx, a);
    h("div", { style: `position:absolute;inset:0;background:linear-gradient(180deg,${P.krem} 72%,#B98A55 72%)` }, g);
    const s = kanvas(g);
    s.innerHTML = `<g transform="translate(540 980)"><g class="tp"><rect x="-230" y="-300" width="460" height="560" rx="70" fill="#E8A21C" opacity=".9"/><rect x="-230" y="-300" width="460" height="560" rx="70" fill="none" stroke="#7A4A14" stroke-width="6"/><rect x="-190" y="-270" width="40" height="480" rx="20" fill="#fff" opacity=".25"/><path d="M-250 -320 Q0 -380 250 -320 L230 -280 Q0 -330 -230 -280Z" fill="#C0392B"/>${[...Array(8)].map((_, i) => `<path d="M${-220 + i * 60} -340 v50" stroke="#fff" stroke-width="10" opacity=".5"/>`).join("")}<circle r="190" fill="${P.krem}" stroke="#7A4A14" stroke-width="5"/><g transform="translate(0 -20) scale(.62)">${LOGO()}</g><text y="150" font-family="EB Garamond" font-weight="700" font-size="44" text-anchor="middle" fill="#3A2A1A">${a.merek || "Madu Rimba"}</text></g></g>`;
    masuk(ctx.tl, s.querySelector(".tp"), a.t0, "jatuh", { dur: 0.6 });
    const k = h("div", { style: `position:absolute;top:1450px;left:0;right:0;text-align:center;font:600 36px Inter;color:#3A2A1A;line-height:1.6`, html: (a.kontak || ["@madurimba", "madurimba.id"]).join("<br>") }, g);
    masuk(ctx.tl, k, a.t0 + 0.7, "bawah");
  },
};
adegan.default = adegan.cap;

export const contoh = {
  merek: "Madu Rimba",
  adegan: [
    { pakai: "cap", label: "Varian A", nama: "Cap Stempel", terang: true, merek: "Madu Rimba", dur: 3.2, teks: "" },
    { pakai: "neon", label: "Varian B", nama: "Neon Berkedip", merek: "Madu Rimba", dur: 3.2, teks: "" },
    { pakai: "madu", label: "Varian C", nama: "Madu Mengisi", terang: true, merek: "Madu Rimba", dur: 3.0, teks: "" },
    { pakai: "toples", label: "Penutup", nama: "Label Kemasan", terang: true, merek: "Madu Rimba", dur: 2.8, teks: "" },
  ],
};
