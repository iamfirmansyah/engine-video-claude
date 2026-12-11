// 06 · Infografis Gerak — editorial Swiss: kertas krem, angka raksasa, satu aksen merah-oranye, penggaris waktu.
import { h, kanvas, kata, masuk, gambar, hitung } from "../lib/core.js";
import { butir } from "../lib/tekstur.js";

export const info = {
  nama: "Infografis Gerak",
  palet: { kertas: "#E9E7DB", tinta: "#141414", aksen: "#1F6FD1", abu: "#9A968C", garis: "#C9C5B8" },
  font: ["Inter 900 (angka 150px)", "Inter 700 (kalimat 44px)", "EB Garamond italic (catatan)", "JetBrains Mono 600 (label kapital 18px)"],
};
const P = info.palet;
const MONO = "600 19px 'JetBrains Mono'";

export function setup(ctx) {
  ctx.lapis("kertas", 0, `background:${P.kertas}`);
  const L = ctx.lapis("rangka", 40);
  const n = ctx.A.length;
  h("div", { style: `position:absolute;top:96px;left:60px;font:${MONO};color:${P.tinta};letter-spacing:.08em`, text: (ctx.N.seri || "CATATAN DATA").toUpperCase() }, L);
  const nomor = h("div", { style: `position:absolute;top:96px;right:60px;font:${MONO};color:${P.tinta}` }, L);
  const bar = h("div", { style: `position:absolute;top:100px;right:150px;display:flex;gap:4px` }, L);
  const seg = ctx.A.map(() => h("div", { style: `width:26px;height:8px;background:${P.garis}` }, bar));
  h("div", { style: `position:absolute;top:140px;left:60px;right:60px;height:2px;background:${P.tinta}` }, L);
  ctx.A.forEach((a, i) => { ctx.tl.set(nomor, { innerHTML: `${String(i + 1).padStart(2, "0")}/${String(n).padStart(2, "0")}` }, a.t0); ctx.tl.set(seg[i], { background: P.aksen }, a.t0); });
  nomor.innerHTML = `01/${String(n).padStart(2, "0")}`;
  // penggaris waktu bawah + penanda
  const s = kanvas(L);
  let tk = `<line x1="60" y1="1760" x2="1020" y2="1760" stroke="${P.tinta}" stroke-width="2"/>`;
  for (let i = 0; i <= 60; i++) tk += `<line x1="${60 + i * 16}" y1="${1760 - (i % 10 ? 8 : 18)}" x2="${60 + i * 16}" y2="1760" stroke="${P.tinta}" stroke-width="1.5"/>`;
  s.innerHTML = tk + `<rect class="isi" x="60" y="1754" width="0" height="6" fill="${P.aksen}"/><path class="pen" d="M60 1730 l-9 -14 h18z" fill="${P.tinta}"/>`;
  ctx.tl.to(s.querySelector(".isi"), { attr: { width: 960 }, duration: ctx.total, ease: "none" }, 0);
  ctx.tl.to(s.querySelector(".pen"), { x: 960, duration: ctx.total, ease: "none" }, 0);
  ctx.teksL = ctx.lapis("teks", 50);
  butir(ctx, { opacity: 0.1 });
}
// Blok judul kiri: label mono, angka besar (a.angka), kalimat, catatan italic.
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:190px;left:60px;right:60px;color:${P.tinta}` }, ctx.teksL);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  if (a.label) h("div", { style: `font:${MONO};letter-spacing:.08em;margin-bottom:18px`, text: "■ " + a.label.toUpperCase() }, b);
  if (a.angka != null) {
    const baris = h("div", { style: `font:900 150px/1 Inter;letter-spacing:-.04em;white-space:nowrap`, html: `<span style="font:600 56px Inter;vertical-align:top;margin-right:6px">${a.prefix || ""}</span><span class="n"></span>` }, b);
    hitung(ctx.tl, baris.querySelector(".n"), a.t0 + 0.1, a.angkaDari ?? 0, a.angka, 0.9);
    if (a.satuan) h("span", { style: "font:600 56px Inter;margin-left:12px", text: a.satuan }, baris);
  }
  const k = h("div", { style: `font:700 46px/1.2 Inter;margin-top:22px` }, b);
  kata(k, a, ctx.tl, { mode: "muncul", sorot: P.aksen });
  if (a.catatan) masuk(ctx.tl, h("div", { style: `font:italic 400 34px 'EB Garamond';color:#55524b;margin-top:10px`, text: a.catatan }, b), a.t0 + 0.6, "pudar");
}
export function transisi(ctx, prev, a) {
  ctx.tl.fromTo(a.g, { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.3, ease: "power3.out", immediateRender: false }, a.t0);
}

// ---------- primitif ----------
// Grafik batang: data [[label, nilai, sorot?]]; dasar y, tinggi maks
export function batang(ctx, g, a, data, { x0 = 140, y0 = 1560, lebar = 160, jarak = 90, maks = 460, nilaiMaks = null } = {}) {
  const s = kanvas(g);
  const M = nilaiMaks || Math.max(...data.map((d) => d[1]));
  let m = `<line x1="80" y1="${y0}" x2="1000" y2="${y0}" stroke="${P.tinta}" stroke-width="2"/>`;
  data.forEach(([l, v, so], i) => {
    const x = x0 + i * (lebar + jarak), hh = (v / M) * maks;
    m += `<rect class="bt" x="${x}" y="${y0 - hh}" width="${lebar}" height="${hh}" fill="${so ? P.aksen : P.tinta}"/><text x="${x + lebar / 2}" y="${y0 + 34}" font-family="JetBrains Mono" font-size="20" text-anchor="middle" fill="${P.tinta}">${l}</text><text class="nl" x="${x + lebar / 2}" y="${y0 - hh - 16}" font-family="Inter" font-weight="800" font-size="28" text-anchor="middle" fill="${so ? P.aksen : P.tinta}">${v.toLocaleString("id-ID")}${a.satuanBatang || ""}</text>`;
  });
  s.innerHTML = m;
  s.querySelectorAll(".bt").forEach((b, i) => masuk(ctx.tl, b, a.t0 + 0.3 + i * 0.25, "tumbuh", { dur: 0.5 }));
  s.querySelectorAll(".nl").forEach((b, i) => masuk(ctx.tl, b, a.t0 + 0.7 + i * 0.25, "pudar"));
  return s;
}

export const adegan = {
  // Keran bocor: tetes jatuh berulang ke ember, permukaan air naik, cipratan kecil.
  keran(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g transform="translate(540 1180) scale(1.3) translate(-510 -1180)"><g><path d="M120 820 H420 V880 H500" fill="none" stroke="${P.tinta}" stroke-width="34" stroke-linecap="round"/><path d="M120 820 H420 V880 H500" fill="none" stroke="#B9B6AC" stroke-width="22" stroke-linecap="round"/><rect x="380" y="770" width="80" height="34" rx="8" fill="${P.tinta}"/><rect x="396" y="742" width="48" height="32" rx="6" fill="${P.aksen}"/><path d="M490 862 h40 v46 h-40z" fill="${P.tinta}"/></g>
      <g transform="translate(510 1480)"><path d="M-220 -330 L220 -330 L180 0 H-180Z" fill="#fff" fill-opacity=".55" stroke="${P.tinta}" stroke-width="6"/><clipPath id="ember-c"><path d="M-217 -326 L217 -326 L178 -3 H-178Z"/></clipPath><g clip-path="url(#ember-c)"><rect class="air" x="-240" y="-60" width="480" height="400" fill="${P.aksen}" opacity=".85"/><path class="riak" d="M-240 -60 q30 -10 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/></g><path d="M-230 -340 Q0 -460 230 -340" fill="none" stroke="${P.tinta}" stroke-width="8"/><text x="0" y="-130" font-family="JetBrains Mono" font-size="24" text-anchor="middle" fill="#fff">EMBER 20 L</text></g>
      <path class="tts" d="M510 920 q-16 26 0 36 q16 -10 0 -36z" fill="${P.aksen}" stroke="${P.tinta}" stroke-width="3"/>
      <g class="cp" opacity="0">${[-1, 1].map((k) => `<circle cx="${510 + k * 30}" cy="1400" r="7" fill="${P.aksen}"/><circle cx="${510 + k * 54}" cy="1384" r="5" fill="${P.aksen}"/>`).join("")}</g></g>`;
    const tl = ctx.tl, tt = s.querySelector(".tts"), cp = s.querySelector(".cp");
    for (let t = a.t0 + 0.2; t < a.t1 - 0.3; t += 0.45) {
      tl.fromTo(tt, { y: 0, opacity: 1 }, { y: 470, duration: 0.32, ease: "power2.in", immediateRender: false }, t);
      tl.set(tt, { opacity: 0 }, t + 0.32);
      tl.fromTo(cp, { opacity: 1, y: 0 }, { opacity: 0, y: -20, duration: 0.2, immediateRender: false }, t + 0.32);
    }
    tl.fromTo([s.querySelector(".air"), s.querySelector(".riak")], { y: 0 }, { y: -170, duration: a.dur, ease: "none", immediateRender: false }, a.t0);
  },
  batang(ctx, a, g) {
    batang(ctx, g, a, a.data || [["SEHARI", 4.3], ["SEBULAN", 130, true], ["SETAHUN", 1577]], { nilaiMaks: a.skala });
  },
  // Galon 19 L: ikon terisi satu per satu (a.galon buah).
  galon(ctx, a, g) {
    const s = kanvas(g), n = a.galon || 83;
    let m = `<text x="80" y="930" font-family="JetBrains Mono" font-size="20" fill="${P.tinta}">■ 1 IKON = 1 GALON (19 L)</text>`;
    for (let i = 0; i < n; i++) { const x = 90 + (i % 12) * 76, y = 970 + Math.floor(i / 12) * 104; m += `<g transform="translate(${x} ${y})"><rect x="14" y="0" width="20" height="12" rx="3" fill="${P.tinta}"/><rect x="0" y="12" width="48" height="74" rx="12" fill="#fff" stroke="${P.tinta}" stroke-width="3"/><rect class="gl" x="3" y="30" width="42" height="53" rx="9" fill="${P.aksen}" opacity="0"/></g>`; }
    s.innerHTML = m;
    s.querySelectorAll(".gl").forEach((e, i) => ctx.tl.set(e, { opacity: 0.9 }, a.t0 + 0.3 + i * 0.022));
  },
  cta(ctx, a, g) {
    const s = kanvas(g);
    let d = ""; for (let i = 0; i < 365; i++) d += `<circle class="hr" cx="${110 + (i % 19) * 46}" cy="${560 + Math.floor(i / 19) * 30}" r="10" fill="${P.garis}"/>`;
    s.innerHTML = `<text x="110" y="530" font-family="JetBrains Mono" font-size="20" fill="${P.tinta}">${a.labelTitik || "■ 365 HARI × 4,3 LITER"}</text>${d}`;
    s.querySelectorAll(".hr").forEach((c, i) => ctx.tl.set(c, { attr: { fill: P.aksen } }, a.t0 + 0.2 + i * 0.004));
    const b = h("div", { style: `position:absolute;top:1220px;left:60px;right:60px;border:3px solid ${P.tinta};padding:38px;background:#fff;box-shadow:10px 10px 0 ${P.tinta}`, html: `<div style="font:${MONO};letter-spacing:.08em">■ LANGKAH BERIKUTNYA</div><div style="font:800 60px/1.1 Inter;margin:16px 0">${a.judul || "Mau bikin video kayak gini?"}</div><div style="display:inline-block;background:${P.aksen};color:#fff;font:700 38px Inter;padding:16px 30px">${a.tombol || "Komen MAU →"}</div>` }, g);
    masuk(ctx.tl, b, a.t0 + 1.0, "bawah");
  },
};
adegan.default = adegan.keran;

export const contoh = {
  merek: "MotionStyle",
  seri: "Keran bocor",
  adegan: [
    { pakai: "keran", label: "Satu keran, setetes per detik", angka: 86400, satuan: "tetes", teks: "Kelihatannya sepele, sehari jadi *segini*.", catatan: "1 tetes ≈ 0,05 ml", dur: 3.2 },
    { pakai: "batang", label: "Dijadikan liter", angka: 130, angkaDari: 4, satuan: "L", satuanBatang: " L", teks: "Sehari 4,3 liter. Sebulan *130 liter*.", catatan: "cukup buat mandi 2 minggu", dur: 3.2 },
    { pakai: "galon", label: "Setahun", angka: 1577, angkaDari: 130, satuan: "L", teks: "Setahun: *83 galon* air terbuang.", dur: 3.4 },
    { pakai: "cta", label: "Ganti karet keran", prefix: "Rp", angka: 5000, teks: "*Lima ribu*, lima menit, beres.", dur: 3.0 },
  ],
};
