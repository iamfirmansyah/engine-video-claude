// 26 · Kolase Zine — halaman kertas di atas karton kraft, judul huruf tebusan (tiap huruf font & kotak warna acak),
// tokoh potongan kertas bertekstur, selotip, angka biru besar, centang tulisan tangan, transisi halaman disobek.
import { h, kanvas, masuk, rng, hidup } from "../lib/core.js";
import { pasangDefs, butir, kertas } from "../lib/tekstur.js";
import { insan, sendi } from "../lib/insan.js";

export const info = {
  nama: "Kolase Zine",
  palet: { papan: "#8A6A48", kertas: "#E9E6DA", pink: "#E9468B", kuning: "#F7D23E", biru: "#3E6FD8", hitam: "#1A1A1A", ungu: "#7A4FC2", hijau: "#3DBE7A" },
  font: ["Campuran per huruf: Alfa Slab One, Bangers, Cinzel, Special Elite, Titan One, Archivo Black", "Permanent Marker (coretan)"],
};
const P = info.palet;
const FONTS = ["'Alfa Slab One'", "Bangers", "Cinzel", "'Special Elite'", "'Titan One'", "'Archivo Black'", "'Playfair Display'"];
const LATAR = ["#fff", P.kuning, P.pink, "#111", "#F2EEE4", P.biru, "#FFB84D"];

export function setup(ctx) {
  pasangDefs(ctx);
  ctx.lapis("papan", 0, `background:radial-gradient(circle at 20% 30%,rgba(255,255,255,.08) 0 1px,transparent 2px) 0 0/14px 14px,radial-gradient(circle at 70% 60%,rgba(0,0,0,.18) 0 1px,transparent 2px) 0 0/11px 11px,${P.papan}`);
  const pg = ctx.lapis("halaman", 1, `left:40px;top:60px;width:1000px;height:1800px;inset:auto;background:${P.kertas};box-shadow:0 20px 40px rgba(0,0,0,.45)`);
  pg.style.left = "40px"; pg.style.top = "60px";
  // potongan selotip di pojok
  const T = ctx.lapis("selotip", 60, "pointer-events:none");
  T.innerHTML = [[20, 30, -30], [960, 40, 25], [30, 1800, 20], [950, 1790, -25]].map(([x, y, r]) => `<div style="position:absolute;left:${x}px;top:${y}px;width:140px;height:44px;background:rgba(247,210,62,.6);transform:rotate(${r}deg)"></div>`).join("");
  h("div", { style: `position:absolute;left:0;right:0;bottom:90px;text-align:center;font:400 30px 'Special Elite';color:#8a857a`, text: ctx.N.kaki || "— zine kebun —" }, ctx.lapis("nohal", 2));
  ctx.judul = ctx.lapis("judul", 50);
  const tek = kertas(ctx, { warna: "transparent", serat: 0.3, tepi: 0.2, z: 65 });
  tek.style.mixBlendMode = "multiply";
  butir(ctx, { opacity: 0.16 });
}
// Judul huruf tebusan: tiap huruf kotak sendiri.
export function tebusan(parent, teks, { ukuran = 92, seed = 3, x = 80, y = 200, lebar = 920 } = {}) {
  const r = rng(seed);
  const box = h("div", { style: `position:absolute;left:${x}px;top:${y}px;width:${lebar}px;display:flex;flex-wrap:wrap;gap:6px 4px` }, parent);
  const huruf = [];
  teks.split(" ").forEach((kata) => {
    const k = h("div", { style: "display:flex;gap:3px;margin-right:24px" }, box);
    [...kata].forEach((c) => {
      const bg = LATAR[Math.floor(r() * LATAR.length)], fg = bg === "#111" || bg === P.biru ? "#fff" : "#111";
      huruf.push(h("span", { text: c, style: `display:inline-block;background:${bg};color:${fg};font:400 ${ukuran * (0.8 + r() * 0.35)}px/1 ${FONTS[Math.floor(r() * FONTS.length)]};padding:6px 8px;transform:rotate(${(r() - 0.5) * 14}deg);box-shadow:3px 3px 0 rgba(0,0,0,.25)` }, k));
    });
  });
  return huruf;
}
export function tempel(tl, els, t, jeda = 0.05) {
  els.forEach((e, i) => { tl.fromTo(e, { scale: 1.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.14, ease: "power3.in", immediateRender: false }, t + i * jeda); e.style.opacity = 0; });
}
export function teks(ctx, a) {
  if (!a.tebusan) return;
  const g = h("div", {}, ctx.judul);
  tempel(ctx.tl, tebusan(g, a.teks.replace(/\*/g, ""), a.nomor ? { seed: a.i + 5, ukuran: a.ukuran || 84, x: 360, y: 440, lebar: 640 } : { seed: a.i + 5, ukuran: a.ukuran || 92 }), a.t0 + 0.1);
  ctx.tl.set(g, { opacity: 0 }, a.t1);
}
// Transisi: halaman sobek — adegan lama ditarik ke kiri dengan tepi sobek.
export function transisi(ctx, prev, a) {
  ctx.tl.fromTo(prev.g, { opacity: 1, x: 0, rotation: 0 }, { x: -1200, rotation: -8, duration: 0.45, ease: "power2.in", immediateRender: false }, a.t0 - 0.05);
  ctx.tl.set(prev.g, { opacity: 1 }, a.t0 - 0.05);
  ctx.tl.set(prev.g, { opacity: 0 }, a.t0 + 0.4);
}

// Tokoh potongan kertas BADAN PENUH (lib/insan.js): jilbab kuning, kemeja hijau + celemek denim, bot karet,
// pinggiran sobek. Titik kaki (0,0), tinggi ±800. aksi: "kaleng" (memegang kaleng) | "sekop" | "tunjuk" | null
const KALENG = `<g><rect x="-34" y="-50" width="68" height="84" rx="6" fill="#C9CED4" stroke="#111" stroke-width="5"/><path d="M-34 -30 h68 M-34 14 h68" stroke="#111" stroke-width="3"/><rect x="-26" y="-22" width="52" height="30" fill="${P.pink}"/></g>`;
const SEKOP = `<g transform="rotate(20)"><rect x="-6" y="-80" width="12" height="70" fill="#8A5A35" stroke="#111" stroke-width="4"/><path d="M-22 -10 h44 l-6 46 q-16 14 -32 0z" fill="#C9CED4" stroke="#111" stroke-width="5"/></g>`;
export function tokohKertas(eks = "senang", aksi = null) {
  const o = { garis: "#1A1A1A", tebal: 4.5, kulit: "#D9A27A", mata: "titik", kepala: 1.4, opBayang: 0.12, rambut: "jilbab", warnaRambut: P.kuning, baju: "kemeja", warnaBaju: "#3DBE7A", warnaBaju2: "#F4F1EA", celemek: "#3E63D8", celana: "#2E3A58", sepatu: "bot", warnaSepatu: "#E2453C",
    eks: eks === "bingung" ? "datar" : eks === "serius" ? "serius" : "tawa", pose: aksi === "tunjuk" ? "tunjuk" : aksi ? "pegang" : "pinggang", tanganN: aksi === "kaleng" || aksi === "sekop" ? "pegang" : undefined, bendaN: aksi === "kaleng" ? KALENG : aksi === "sekop" ? SEKOP : "", hadap: 0.2 };
  return `<g filter="url(#robek)">${insan(o)}</g>`;
}
// Jendela potongan kertas: bingkai kayu, kaca biru muda, ambang (isi = pot di ambang, opsional).
export function jendela(isi = "") {
  return `<g filter="url(#robek)"><rect x="-230" y="-420" width="460" height="420" fill="#BFE3F5"/><rect x="-230" y="-420" width="460" height="420" fill="none" stroke="#8A5A35" stroke-width="26"/><path d="M0 -420 V0 M-230 -210 H230" stroke="#8A5A35" stroke-width="16"/><rect x="-270" y="0" width="540" height="40" fill="#B07A4A"/></g>${isi}`;
}
// Pot kaleng berisi tanah (+ tunas setinggi t: 0..3).
export function pot(t = 0) {
  const tunas = t <= 0 ? `<circle cx="-14" cy="-8" r="5" fill="#F2D06B"/><circle cx="12" cy="-6" r="5" fill="#F2D06B"/>` : `<path d="M0 0 V${-40 * t}" stroke="#2E9E57" stroke-width="7"/>${[...Array(t)].map((_, i) => `<path d="M0 ${-30 - i * 36} q-36 -10 -44 -34 q30 0 44 24z M0 ${-40 - i * 36} q36 -10 44 -34 q-30 0 -44 24z" fill="#3DBE7A" stroke="#111" stroke-width="3"/>`).join("")}${t >= 3 ? `<path d="M30 -110 q16 6 12 30 q-10 -6 -12 -30z" fill="#E2453C" stroke="#111" stroke-width="3"/>` : ""}`;
  return `<g filter="url(#robek)"><rect x="-60" y="0" width="120" height="110" rx="8" fill="#C9CED4" stroke="#111" stroke-width="5"/><rect x="-48" y="26" width="96" height="44" fill="${P.pink}"/><ellipse cx="0" cy="2" rx="60" ry="12" fill="#6B4A2A" stroke="#111" stroke-width="4"/></g><g>${tunas}</g>`;
}
// Sobekan kertas berwarna (pengganti blob), miring.
function sobek(warna, x, y, w, hgt, rot) { return `<rect x="${x}" y="${y}" width="${w}" height="${hgt}" fill="${warna}" transform="rotate(${rot} ${x + w / 2} ${y + hgt / 2})" filter="url(#robek)"/>`; }

export const adegan = {
  // Pembuka: jendela kosong berdebu, tokoh bingung di sampingnya, coretan tangan.
  jendela(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `${sobek(P.kuning, 120, 900, 420, 300, -6)}${sobek("#BFE3F5", 560, 980, 380, 260, 5)}<g transform="translate(680 1300) scale(.95)">${jendela()}</g><g transform="translate(330 1800) scale(1.2)"><g class="tk">${tokohKertas("bingung")}</g></g>`;
    const tl = ctx.tl;
    const c = h("div", { style: `position:absolute;left:560px;top:1380px;font:400 54px 'Permanent Marker';color:${P.pink};transform:rotate(-8deg)`, html: a.catatan || "cuma ada<br>debu ↖" }, g);
    masuk(tl, c, a.t0 + 0.5, "cap", { rot: -8 });
    for (let t = a.t0, k = 0; t < a.t1; t += 1 / 6, k++) tl.set(s.querySelector(".tk"), { rotation: k % 2 ? 2 : -2, svgOrigin: "0 0" }, t);
  },
  // Langkah bernomor: angka biru besar ditempel, tokoh memegang alat, benda langkah di sampingnya.
  langkah(ctx, a, g) {
    const s = kanvas(g), tl = ctx.tl;
    const benda = a.aksi === "sekop" ? `<g transform="translate(760 1560) scale(1.5)">${pot(0)}</g>` : `<g transform="translate(760 1560) scale(1.5)"><g filter="url(#robek)">${[0, 1, 2].map((i) => `<g transform="translate(${-70 + i * 70} ${i % 2 ? 10 : 0})">${KALENG}</g>`).join("")}</g></g>`;
    s.innerHTML = `${sobek(P.biru, 140, 1000, 420, 330, 4)}${sobek(P.pink, 560, 1080, 360, 280, -5)}${benda}<g transform="translate(400 1800) scale(1.2)"><g class="tk">${tokohKertas("senang", a.aksi || "kaleng")}</g></g>`;
    const n = h("div", { style: `position:absolute;left:70px;top:420px;width:250px;height:330px;background:${P.biru};display:grid;place-items:center;font:400 270px/1 'Alfa Slab One';color:#fff;transform:rotate(-6deg);box-shadow:6px 8px 0 rgba(0,0,0,.25);filter:url(#robek)`, html: `${a.nomor || "1"}<div style="position:absolute;top:-18px;left:60px;width:120px;height:38px;background:rgba(247,210,62,.75);transform:rotate(8deg)"></div>` }, g);
    const cat = h("div", { style: `position:absolute;left:640px;top:880px;font:400 50px/1 'Permanent Marker';color:${P.pink};transform:rotate(-8deg)`, html: `${a.catatan || "cuci dulu,<br>lubangi bawahnya"} ↙` }, g);
    masuk(tl, cat, a.t0 + 0.8, "pop");
    masuk(tl, n, a.t0, "cap", { rot: -6 });
    for (let t = a.t0, k = 0; t < a.t1; t += 1 / 6, k++) tl.set(s.querySelector(".tk"), { rotation: k % 2 ? 2 : -2, y: k % 2 ? -6 : 0, svgOrigin: "0 0" }, t);
  },
  // Strip polaroid pertumbuhan minggu 1–3 ditempel bergiliran + kartu ajakan + stiker bundar.
  tumbuh(ctx, a, g) {
    const L = h("div", { style: `position:absolute;left:70px;top:560px;width:940px;display:flex;gap:26px;justify-content:center` }, g);
    [1, 2, 3].forEach((t, i) => {
      const c = h("div", { style: `width:280px;background:#fff;padding:16px 16px 70px;box-shadow:6px 8px 0 rgba(0,0,0,.2);transform:rotate(${[-5, 3, -2][i]}deg);position:relative`, html: `<svg viewBox="-120 -200 240 330" width="248" style="background:#DFF0D8;display:block">${pot(t)}</svg><div style="position:absolute;bottom:16px;left:0;right:0;text-align:center;font:400 40px 'Permanent Marker'">minggu ${t}</div><div style="position:absolute;top:-16px;left:90px;width:100px;height:34px;background:rgba(247,210,62,.75);transform:rotate(${i % 2 ? -6 : 6}deg)"></div>` }, L);
      masuk(ctx.tl, c, a.t0 + 0.4 + i * 0.4, "cap", { rot: [-5, 3, -2][i] });
    });
    const b = h("div", { style: `position:absolute;left:100px;right:100px;top:1240px;background:${P.kuning};padding:26px 30px;text-align:center;font:400 54px/1.2 'Special Elite';transform:rotate(-2deg);box-shadow:6px 6px 0 #111;filter:url(#robek)`, html: a.tombol || "Mau bikin zine kayak gini?<br><b>Komen MAU</b>" }, g);
    masuk(ctx.tl, b, a.t0 + 1.8, "pop");
    const st = h("div", { style: `position:absolute;left:770px;top:1460px;width:180px;height:180px;border-radius:50%;background:${P.pink};display:grid;place-items:center;font:400 38px/1 'Permanent Marker';color:#fff;transform:rotate(12deg);box-shadow:4px 4px 0 #111;text-align:center`, html: a.stiker || "panen<br>sendiri!" }, g);
    masuk(ctx.tl, st, a.t0 + 2.2, "cap", { rot: 12 });
  },
};
adegan.default = adegan.jendela;

export const contoh = {
  merek: "MotionStyle",
  kaki: "— zine kebun —",
  adegan: [
    { pakai: "jendela", tebusan: true, teks: "JENDELA GERSANG?", ukuran: 108, dur: 2.8 },
    { pakai: "langkah", aksi: "kaleng", tebusan: true, nomor: "1", teks: "KALENG BEKAS JADI POT", catatan: "cuci dulu,<br>lubangi bawahnya", dur: 2.6 },
    { pakai: "langkah", aksi: "sekop", tebusan: true, nomor: "2", teks: "TANAM BIJI CABAI", catatan: "sedalam<br>satu ruas jari", dur: 2.6 },
    { pakai: "tumbuh", tebusan: true, teks: "TIGA MINGGU KEMUDIAN", ukuran: 76, dur: 3.2 },
  ],
};
