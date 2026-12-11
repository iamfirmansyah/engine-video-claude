// 09 · Explainer Dokumen — investigasi di meja kayu: kertas sketsa pensil bertumpuk (selotip, klip, paku), kartu indeks
// mesin tik yang diketik lalu dicoret, sticky note warna, kaca pembesar, lingkar & panah tinta merah tergambar,
// zoom ber-blur kedalaman, papan gabus + benang merah, cap merah, penutup map "KASUS DITUTUP" + kartu ajakan.
// Isi sketsa = denah kebun tulisan tangan + potret tokoh BADAN PENUH (lib/insan.js) bergaris grafit + filter pensil.
import { h, kanvas, kata, masuk, gambar, rng } from "../lib/core.js";
import { pasangDefs, defs, butir, vinyet } from "../lib/tekstur.js";
import { insan } from "../lib/insan.js";

export const info = {
  nama: "Explainer Dokumen",
  palet: { meja1: "#6B4A30", meja2: "#3A2416", kertas: "#F4F0E2", kertasTua: "#E9DFC4", hitam: "#151311", kuning: "#FFE14D", pink: "#F7A1C4", biru: "#8FD3F4", sticky: "#FFE66D", merah: "#C8322A", tag: "#D9B070", gabus: "#B8865A", grafit: "#3A3835" },
  font: ["Special Elite (label, kartu, strip teks 46px)", "Permanent Marker (sticky note, judul sketsa)"],
  catatan: "Adegan: temuan (satu sketsa di meja) · kode (kartu petunjuk diketik + stabilo) · periksa (kaca pembesar + sticky) · papan (papan gabus + benang merah ke potret) · cap (kartu + cap merah) · tutup (map + kartu ajakan). Isi sketsa: denahKebun(), potret().",
};
const P = info.palet;
const TT = `font-family:'Special Elite'`;

export function setup(ctx) {
  pasangDefs(ctx);
  defs(ctx, `<pattern id="serat-kayu" width="180" height="1920" patternUnits="userSpaceOnUse"><path d="M30 0 Q40 600 26 1200 T34 1920 M96 0 Q90 700 102 1300 T96 1920 M150 0 Q156 500 146 1100 T152 1920" stroke="#000" stroke-opacity=".16" stroke-width="3" fill="none"/><path d="M60 0 Q66 900 58 1920" stroke="#fff" stroke-opacity=".05" stroke-width="2" fill="none"/><ellipse cx="120" cy="820" rx="10" ry="34" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="2"/></pattern>
  <radialGradient id="lampu-meja" cx="50%" cy="42%" r="70%"><stop offset="0" stop-color="#FFD9A0" stop-opacity=".22"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>`);
  const L = ctx.lapis("meja", 0, `background:repeating-linear-gradient(90deg,${P.meja2} 0 6px,${P.meja1} 6px 170px,#5A3C26 170px 176px,${P.meja1} 176px 260px);`);
  kanvas(L).innerHTML = `<rect width="1080" height="1920" fill="url(#serat-kayu)"/><rect width="1080" height="1920" fill="url(#lampu-meja)"/>`;
  h("div", { style: `position:absolute;top:110px;right:70px;background:${P.tag};${TT};font-size:24px;padding:8px 26px 8px 18px;clip-path:polygon(0 0,86% 0,100% 50%,86% 100%,0 100%);box-shadow:0 4px 8px rgba(0,0,0,.4);color:#2a1a08`, html: `${ctx.N.merek || "MotionStyle"} <span style="font-size:14px;opacity:.7">ARSIP</span>` }, ctx.lapis("merek", 60));
  ctx.teksL = ctx.lapis("teks", 50);
  vinyet(ctx, { kuat: 0.6, warna: "20,10,4" });
  butir(ctx, { opacity: 0.12 });
}
// Strip teks mesin tik: tiap baris sepotong kertas putih (atau hitam bila a.strip="hitam"), kata *sorot* distabilo kuning.
export function teks(ctx, a) {
  const hitam = a.strip === "hitam";
  const b = h("div", { style: `position:absolute;top:${a.teksY || 1330}px;left:90px;max-width:900px;${TT};font-size:46px;line-height:1.55;transform:rotate(${a.miring ?? -1.2}deg)` }, ctx.teksL);
  const isi = h("span", { style: `background:${hitam ? P.hitam : "#FBFAF4"};color:${hitam ? "#fff" : P.hitam};padding:6px 18px;box-decoration-break:clone;-webkit-box-decoration-break:clone;box-shadow:0 6px 12px rgba(0,0,0,.35)` }, b);
  b.style.opacity = 0;
  ctx.tl.fromTo(b, { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.25, immediateRender: false }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  const sp = kata(isi, a, ctx.tl, { mode: "muncul" });
  sp.filter((s) => s.classList.contains("hl")).forEach((s) => (s.style.cssText += `;background:${P.kuning};color:#111;padding:0 6px`));
}
// Pindah adegan: fokus kamera (blur kedalaman) + sedikit zoom.
export function transisi(ctx, prev, a) {
  ctx.tl.fromTo(a.g, { filter: "blur(14px)", scale: 1.06 }, { filter: "blur(0px)", scale: 1, duration: 0.4, ease: "power2.out", immediateRender: false }, a.t0);
}

// ---------- sketsa (SVG 760×560, garis grafit + filter pensil) ----------
const SK = { garis: P.grafit, tebal: 3.4, kulit: "#F1ECE0", mata: "titik", kepala: 1.15, opBayang: 0.16, pipi: false, celana: "#9C978D", warnaSepatu: "#5A5650" };
const sosok = (x, y, s, o, kls = "") => `<g transform="translate(${x} ${y}) scale(${s})"><g class="${kls}">${insan({ ...SK, ...o })}</g></g>`;
// Denah kebun tulisan tangan: rumah, sumur tua, pohon berarsir, jalan setapak, mata angin, tanda silang, inisial kecil.
export function denahKebun({ seed = 3 } = {}) {
  const r = rng(seed);
  let g = `<rect x="14" y="14" width="732" height="532" fill="none" stroke="${P.grafit}" stroke-width="3" stroke-dasharray="14 6"/>`;
  g += `<g transform="translate(70 60)"><rect width="190" height="130" fill="#E8E2D2" stroke="${P.grafit}" stroke-width="3"/><path d="M-14 0 L95 -60 L204 0" fill="none" stroke="${P.grafit}" stroke-width="3"/><rect x="80" y="70" width="34" height="60" fill="none" stroke="${P.grafit}" stroke-width="2"/><text x="95" y="160" font-family="Permanent Marker" font-size="22" text-anchor="middle" fill="${P.grafit}">rumah</text></g>`;
  g += `<g transform="translate(470 330)"><circle r="44" fill="#E2DCCC" stroke="${P.grafit}" stroke-width="3"/><circle r="30" fill="none" stroke="${P.grafit}" stroke-width="2"/><path d="M-50 -60 V-44 M50 -60 V-44 M-56 -60 H56" stroke="${P.grafit}" stroke-width="3"/><text y="76" font-family="Permanent Marker" font-size="22" text-anchor="middle" fill="${P.grafit}">sumur tua</text></g>`;
  for (let i = 0; i < 9; i++) { const x = 330 + (i % 3) * 120 + r() * 30, y = 70 + Math.floor(i / 3) * 70 + r() * 20; g += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><circle r="${20 + (i % 3) * 4}" fill="none" stroke="${P.grafit}" stroke-width="2.4"/>${[...Array(5)].map((_, k) => `<path d="M${-14 + k * 7} -10 l8 16" stroke="${P.grafit}" stroke-width="1.2" opacity=".6"/>`).join("")}</g>`; }
  g += `<path d="M165 190 Q220 300 330 340 T430 330" fill="none" stroke="${P.grafit}" stroke-width="3" stroke-dasharray="10 9"/>`;
  g += `<path class="langkah" d="M520 340 l24 4 M556 350 l24 4 M592 360 l24 4" stroke="${P.grafit}" stroke-width="4" stroke-linecap="round"/><g transform="translate(650 380)"><path d="M-22 -22 L22 22 M22 -22 L-22 22" stroke="${P.grafit}" stroke-width="6" stroke-linecap="round"/></g>`;
  g += `<g transform="translate(110 420)"><path d="M0 -50 L12 0 L0 50 L-12 0Z" fill="#DDD6C4" stroke="${P.grafit}" stroke-width="2.5"/><text y="-60" font-family="Permanent Marker" font-size="22" text-anchor="middle" fill="${P.grafit}">U</text></g>`;
  g += `<g class="inisial" transform="translate(660 500)"><path d="M0 8 C-30 -18 -18 -40 0 -24 C18 -40 30 -18 0 8Z" fill="none" stroke="${P.grafit}" stroke-width="2"/><text y="-8" font-family="Permanent Marker" font-size="14" text-anchor="middle" fill="${P.grafit}">S+R</text><text x="-70" y="6" font-family="Special Elite" font-size="16" fill="${P.grafit}">1974</text></g>`;
  for (let i = 0; i < 12; i++) g += `<path d="M${(r() * 700 + 30).toFixed(0)} ${(r() * 500 + 30).toFixed(0)} l${(20 + r() * 30).toFixed(0)} ${(-4 + r() * 8).toFixed(0)}" stroke="${P.grafit}" stroke-width="1" opacity=".25"/>`;
  return `<g filter="url(#pensil)">${g}</g><rect width="760" height="560" fill="url(#arsir)" opacity=".12"/>`;
}
// Potret pensil seorang tokoh BADAN PENUH di depan latar polos (contoh: Nenek muda berkebaya, bersanggul).
export function potret(o = {}) {
  return `<g filter="url(#pensil)"><rect x="200" y="20" width="360" height="520" fill="#ECE6D6" stroke="${P.grafit}" stroke-width="3"/>${[...Array(14)].map((_, i) => `<path d="M${210 + i * 26} 30 l-10 500" stroke="${P.grafit}" stroke-width="1" opacity=".25"/>`).join("")}${sosok(380, 520, 0.6, { baju: "kebaya", warnaBaju: "#D9D2C2", rambut: "sanggul", warnaRambut: "#4A4640", eks: "senyum", pose: "pegang", ...o })}</g>`;
}

// ---------- primitif meja ----------
const selotip = (x, y, rot, w = 150) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:44px;background:rgba(238,226,190,.78);transform:rotate(${rot}deg);box-shadow:0 2px 4px rgba(0,0,0,.15);clip-path:polygon(2% 0,98% 4%,100% 50%,97% 100%,3% 96%,0 50%)"></div>`;
const klip = (x, y) => `<svg style="position:absolute;left:${x}px;top:${y}px;overflow:visible" width="60" height="150"><path d="M18 140 V24 Q18 6 32 6 Q46 6 46 24 V120 Q46 132 36 132 Q26 132 26 120 V36" fill="none" stroke="#9AA2AA" stroke-width="6" stroke-linecap="round"/><path d="M18 140 V24 Q18 6 32 6" fill="none" stroke="#E4E9EE" stroke-width="2"/></svg>`;
export const paku = (x, y, w = "#D23A2E") => `<svg style="position:absolute;left:${x - 22}px;top:${y - 22}px;overflow:visible;z-index:5" width="44" height="44"><ellipse cx="26" cy="30" rx="16" ry="8" fill="#000" opacity=".35"/><circle cx="22" cy="22" r="16" fill="${w}"/><circle cx="16" cy="15" r="5" fill="#fff" opacity=".6"/></svg>`;
// Kertas sketsa miring: judul tulisan tangan + isi SVG 760×560; tempel: selotip | klip | paku.
export function kertas(g, { x, y, rot = -3, judul = "", isi = "", w = 820, hgt = 680, tempel = "selotip", tua = false, ket = "sketsa tangan · ilustrasi" }) {
  const k = h("div", { class: "kts", style: `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${hgt}px;background:${tua ? P.kertasTua : P.kertas};transform:rotate(${rot}deg);box-shadow:0 18px 30px rgba(0,0,0,.55),inset 0 0 60px rgba(150,120,60,.25);padding:22px 30px` }, g);
  h("div", { style: `font:400 ${Math.round(w / 27)}px 'Permanent Marker';color:#3a3a40;margin-bottom:8px;transform:rotate(-1deg)`, text: judul }, k);
  const s = h("svg", { width: w - 60, height: hgt - 96, viewBox: "0 0 760 560", preserveAspectRatio: "xMidYMid meet" }, k);
  s.innerHTML = isi;
  h("div", { style: `position:absolute;bottom:10px;right:24px;${TT};font-size:16px;color:#888`, text: ket }, k);
  if (tempel === "selotip") k.insertAdjacentHTML("beforeend", selotip(-40, -14, -28) + selotip(w - 110, hgt - 30, -24));
  if (tempel === "klip") k.insertAdjacentHTML("beforeend", klip(60, -40));
  if (tempel === "paku") k.insertAdjacentHTML("beforeend", paku(w / 2, 18));
  return k;
}
export function sticky(g, teks, { x, y, warna = P.sticky, rot = 6, w = 240 }) {
  return h("div", { style: `position:absolute;left:${x}px;top:${y}px;width:${w}px;min-height:${w * 0.85}px;background:linear-gradient(180deg,${warna},${warna} 85%,rgba(0,0,0,.06));transform:rotate(${rot}deg);box-shadow:0 12px 18px rgba(0,0,0,.4);padding:34px 20px;font:400 44px/1.05 'Permanent Marker';color:#1d1d24;text-align:center;display:flex;align-items:center;justify-content:center`, text: teks }, g);
}
// Kartu indeks bergaris: label kecil + baris yang diketik per huruf; baris.coret = waktu dicoret merah; baris.sorot = stabilo.
export function kartuIndeks(g, tl, { x, y, rot = 2, w = 620, label = "CATATAN", baris = [], t0 = 0, cps = 16 }) {
  const k = h("div", { style: `position:absolute;left:${x}px;top:${y}px;width:${w}px;min-height:230px;background:#FFFDF4;transform:rotate(${rot}deg);box-shadow:0 12px 20px rgba(0,0,0,.45);padding:18px 30px 26px;background-image:linear-gradient(180deg,transparent 0 58px,#E39A9A 58px 60px,transparent 60px),repeating-linear-gradient(180deg,transparent 0 50px,#B8D2E6 50px 52px);${TT};color:#222` }, g);
  h("div", { style: `font-size:22px;letter-spacing:.08em;margin-bottom:22px`, text: label }, k);
  let t = t0;
  baris.forEach((b) => {
    const wrap = h("div", {}, k);
    const row = h("span", { style: `position:relative;display:inline-block;font-size:${b.besar || 42}px;line-height:1.25;padding:0 8px;min-height:1em` }, wrap);
    const huruf = [...b.teks].map((c) => h("span", { style: "opacity:0;white-space:pre", text: c }, row));
    if (b.sorot) tl.set(row, { backgroundColor: P.kuning }, t + 0.05);
    huruf.forEach((sp, i) => tl.set(sp, { opacity: 1 }, t + i / cps));
    t += huruf.length / cps + (b.jeda ?? 0.25);
    if (b.coret) { const c = h("div", { style: `position:absolute;left:0;top:50%;height:6px;width:0;background:${P.merah}` }, row); tl.to(c, { width: "100%", duration: 0.3 }, b.coret); }
  });
  return k;
}
export function kacaPembesar() {
  return `<g class="kp"><circle r="118" fill="#fff" fill-opacity=".1" stroke="#1d1d1d" stroke-width="20"/><circle r="118" fill="none" stroke="#8a8a8a" stroke-width="5"/><path d="M-70 -60 A92 92 0 0 1 -20 -100" stroke="#fff" stroke-width="10" fill="none" opacity=".55" stroke-linecap="round"/><path d="M84 84 L120 120" stroke="#2a2a2a" stroke-width="26"/><path d="M118 118 L230 230" stroke="#4A2E1A" stroke-width="40" stroke-linecap="round"/><path d="M130 124 L222 216" stroke="#7A5232" stroke-width="10" stroke-linecap="round"/></g>`;
}
export function cap(g, teks, { x, y, rot = -12, uk = 84, sub = "" }) {
  return h("div", { style: `position:absolute;left:${x}px;top:${y}px;border:9px double ${P.merah};color:${P.merah};${TT};font-size:${uk}px;padding:8px 30px;transform:rotate(${rot}deg);opacity:.88;mix-blend-mode:multiply;filter:url(#robek);text-align:center;line-height:1`, html: `${teks}${sub ? `<div style="font-size:${Math.round(uk * 0.3)}px;margin-top:6px">${sub}</div>` : ""}` }, g);
}
const strip = (g, teks, { x, y, rot = 0, warna = "#FBFAF4" }) => h("div", { style: `position:absolute;left:${x}px;top:${y}px;background:${warna};${TT};font-size:22px;padding:6px 16px;transform:rotate(${rot}deg);box-shadow:0 4px 8px rgba(0,0,0,.35);color:#333`, text: teks }, g);

export const adegan = {
  // Satu sketsa di meja: buku tulis terbuka berisi denah kebun, label tahun.
  temuan(ctx, a, g) {
    const k = kertas(g, { x: 110, y: 330, rot: -3, judul: a.judul || "Buku tulis Kakek, hlm. 12", isi: denahKebun(), tempel: "klip", tua: true });
    const tg = strip(g, a.label || "DITEMUKAN DI LEMARI, 2024", { x: 140, y: 1100, rot: -2, warna: "#F2B8B0" });
    const tl = ctx.tl;
    masuk(tl, k, a.t0 + 0.05, "atas", { dur: 0.45 });
    masuk(tl, tg, a.t0 + 0.8, "kiri", { dur: 0.3 });
    tl.fromTo(g, { scale: 1 }, { scale: 1.05, transformOrigin: "50% 40%", duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
  },
  // Kartu petunjuk diketik; baris kunci distabilo; sketsa di belakang kabur; sticky tanya.
  kode(ctx, a, g) {
    const k = kertas(g, { x: 130, y: 640, rot: 2, judul: "Buku tulis Kakek, hlm. 12", isi: denahKebun(), tempel: "selotip", tua: true });
    k.style.filter = "blur(3px)";
    kartuIndeks(g, ctx.tl, { x: 150, y: 230, rot: -2, w: 760, label: a.label || "DITULIS DI POJOK HALAMAN", t0: a.t0 + 0.3, cps: 24, baris: a.baris || [{ teks: "dari sumur tua,", besar: 50 }, { teks: "tiga langkah ke timur", besar: 50, sorot: true }] });
    masuk(ctx.tl, sticky(g, "SUMUR MANA?", { x: 700, y: 520, warna: P.biru, rot: 8, w: 260 }), a.t0 + a.dur * 0.7, "cap", { rot: 8 });
  },
  // Kaca pembesar menyapu sketsa ke pojok kanan bawah; lingkar merah di inisial; sticky.
  periksa(ctx, a, g) {
    const k = kertas(g, { x: 60, y: 300, rot: -1, w: 960, hgt: 800, judul: "Buku tulis Kakek, hlm. 12", isi: denahKebun() + `<ellipse class="lg" cx="640" cy="490" rx="90" ry="44" fill="none" stroke="${P.merah}" stroke-width="5"/>`, tempel: "paku", tua: true });
    const s = kanvas(g);
    s.innerHTML = `<g transform="translate(360 600)"><g class="kp1">${kacaPembesar()}</g></g>`;
    const tl = ctx.tl, kp = s.querySelector(".kp1");
    tl.fromTo(kp, { x: -200, y: -120 }, { x: 0, y: 0, duration: 0.6, ease: "power2.out", immediateRender: false }, a.t0);
    tl.to(kp, { x: 520, y: 380, duration: 0.9, ease: "power2.inOut" }, a.t0 + a.dur * 0.35);
    gambar(tl, k.querySelectorAll(".lg"), a.t0 + a.dur * 0.62, 0.4);
    masuk(tl, sticky(g, a.sticky || "S + R ?", { x: 640, y: 1150, warna: P.pink, rot: -6, w: 260 }), a.t0 + a.dur * 0.7, "cap", { rot: -6 });
  },
  // Papan gabus: denah + potret dipaku, benang merah ke kartu jawaban.
  papan(ctx, a, g) {
    h("div", { style: `position:absolute;left:30px;top:180px;width:1020px;height:1380px;background:${P.gabus};background-image:radial-gradient(#8E6440 1.4px,transparent 1.6px),radial-gradient(#D4A878 1px,transparent 1.2px);background-size:14px 14px,11px 11px;background-position:0 0,5px 7px;border:22px solid #6A4528;box-shadow:inset 0 0 40px rgba(0,0,0,.5),0 20px 40px rgba(0,0,0,.6);box-sizing:border-box` }, g);
    kertas(g, { x: 80, y: 300, rot: -4, w: 520, hgt: 440, judul: "hlm. 12", isi: denahKebun(), tempel: "paku", tua: true });
    kertas(g, { x: 470, y: 760, rot: 3, w: 500, hgt: 640, judul: a.judulPotret || "Nenek, 1974", isi: potret(), tempel: "paku", ket: "potret pensil · ilustrasi" });
    const tl = ctx.tl;
    kartuIndeks(g, tl, { x: 90, y: 860, rot: -2, w: 380, label: "INISIAL", t0: a.t0 + 1.0, cps: 20, baris: a.jawab || [{ teks: "S = Siti", besar: 40 }, { teks: "R = Rahmat", besar: 40, sorot: true }] });
    const s = kanvas(g);
    s.innerHTML = `<path class="tali" d="M340 330 Q560 560 720 790" stroke="${P.merah}" stroke-width="5" fill="none"/><path class="tali" d="M720 790 Q480 900 280 880" stroke="${P.merah}" stroke-width="5" fill="none"/>`;
    g.insertAdjacentHTML("beforeend", paku(340, 330) + paku(720, 790) + paku(280, 880));
    gambar(tl, s.querySelectorAll(".tali"), a.t0 + 0.6, 0.6);
    tl.fromTo(g, { scale: 1.05 }, { scale: 1, transformOrigin: "50% 60%", duration: a.dur, ease: "sine.out", immediateRender: false }, a.t0);
  },
  // Kartu temuan diketik lalu cap merah DITEMUKAN; strip sumber.
  cap(ctx, a, g) {
    const kal = h("div", { style: `position:absolute;left:260px;top:720px;width:560px;height:420px;background:linear-gradient(180deg,#B9B2A4,#8E877A);border-radius:40px;box-shadow:0 18px 30px rgba(0,0,0,.55);transform:rotate(-4deg)`, html: `<div style="position:absolute;inset:26px;border-radius:30px;border:6px solid rgba(255,255,255,.25)"></div><div style="position:absolute;left:60px;top:60px;width:440px;height:300px;background:#F4F0E2;transform:rotate(5deg);box-shadow:0 6px 10px rgba(0,0,0,.3);padding:26px;${TT};font-size:30px;line-height:1.3;color:#333">Dik Siti,<br>kalau kebun ini jadi,<br>maukah kamu<br>menanamnya bersamaku?<div style="text-align:right;margin-top:10px">— R.</div></div>` }, g);
    masuk(ctx.tl, kal, a.t0 + 0.1, "bawah", { dur: 0.4 });
    kartuIndeks(g, ctx.tl, { x: 180, y: 220, rot: -2, w: 720, label: a.label || "DIGALI: 3 LANGKAH DARI SUMUR", t0: a.t0 + 0.3, cps: 22, baris: a.baris || [{ teks: "KALENG BISKUIT", besar: 40, jeda: 0.1 }, { teks: "isi: SURAT LAMARAN", besar: 40, sorot: true }] });
    const c = cap(g, a.cap || "DITEMUKAN", { x: 300, y: 1180, rot: -10, uk: 110, sub: a.capSub || "ARSIP KELUARGA" });
    masuk(ctx.tl, c, a.t0 + a.dur * 0.62, "cap", { rot: -10 });
    ctx.tl.to(g, { x: 6, duration: 0.05, yoyo: true, repeat: 3 }, a.t0 + a.dur * 0.62 + 0.1);
  },
  // Penutup: map arsip ber-cap + kartu ajakan.
  tutup(ctx, a, g) {
    const m = h("div", { style: `position:absolute;left:110px;top:380px;width:860px;height:980px;background:linear-gradient(180deg,#D8B06C,#C99B52);transform:rotate(-2deg);box-shadow:0 18px 34px rgba(0,0,0,.55);border-radius:6px`, html: `<div style="position:absolute;top:-46px;left:30px;width:340px;height:66px;background:#D8B06C;border-radius:14px 14px 0 0;${TT};font-size:22px;padding:14px 24px;color:#5a3a10;box-sizing:border-box">${a.map || "ARSIP KELUARGA"}</div><div style="position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 3px,rgba(90,60,20,.05) 3px 5px)"></div>` }, g);
    const c1 = cap(m, a.capTutup || "TERJAWAB", { x: 160, y: 110, rot: -8, uk: 80 });
    const kart = h("div", { style: `position:absolute;left:160px;top:760px;width:760px;background:#FFFEF8;transform:rotate(1.5deg);box-shadow:0 14px 26px rgba(0,0,0,.45);padding:50px 44px;${TT};font-size:54px;line-height:1.25;text-align:center;color:#1d1d1d;box-sizing:border-box`, html: `Mau bikin video kayak gini dari ketikan?<div style="margin-top:26px;font-size:38px"><span style="background:${P.kuning};padding:2px 10px">Komen <span style="color:${P.merah}">MAU</span>, link aku kirim ke DM</span></div><div style="margin-top:30px;font-size:20px;color:#888">Dibuat dari 1 cerita yang diketik</div>` }, g);
    const tl = ctx.tl;
    masuk(tl, m, a.t0, "jatuh", { dur: 0.5 });
    masuk(tl, c1, a.t0 + 0.6, "cap", { rot: -8 });
    masuk(tl, kart, a.t0 + 1.0, "bawah", { dur: 0.4 });
  },
};
adegan.default = adegan.temuan;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "temuan", teks: "Di buku tulis Kakek, ada *peta kebun*.", dur: 3.0 },
    { pakai: "kode", teks: "Di pojoknya cuma ada *satu petunjuk*.", strip: "hitam", teksY: 1450, dur: 3.2 },
    { pakai: "periksa", teks: "Lalu dua huruf kecil: *S dan R*.", teksY: 1420, dur: 3.2 },
    { pakai: "papan", teks: "S itu Nenek. R itu *Kakek*.", strip: "hitam", teksY: 1600, dur: 3.2 },
    { pakai: "cap", teks: "Tiga langkah dari sumur, *ada kaleng*.", teksY: 1420, dur: 3.2 },
    { pakai: "tutup", tanpaTeks: true, teks: "", dur: 2.6 },
  ],
};
