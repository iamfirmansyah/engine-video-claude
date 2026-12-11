// 35 · Profil Perusahaan — bersih hijau-putih: header merek + label pojok (contoh: "PROFIL USAHA"), label mono bernomor (00 · SIAPA KAMI),
// judul sans + kata kedua serif italic hijau, kartu angka bergulir, linimasa, grid ikon orang, form email diketik.
import { h, kata, masuk, hitung, gambar } from "../lib/core.js";
import { gaya } from "../lib/ui.js";
import { insan } from "../lib/insan.js";

export const info = {
  nama: "Profil Perusahaan",
  palet: { latar: "#F6F1EA", hijau: "#C4572A", hijauMuda: "#F7E3D6", teks: "#1B1F1D", abu: "#7C857F" },
  font: ["Inter 800 (judul 64px)", "EB Garamond italic (kata kedua)", "JetBrains Mono (label 20px)"],
};
const P = info.palet;

export function setup(ctx) {
  gaya(ctx, `.kp{position:absolute;background:#fff;border-radius:22px;box-shadow:0 10px 30px rgba(196,87,42,.12);font-family:Inter;color:${P.teks}}`);
  ctx.lapis("latar", 0, `background:${P.latar}`);
  const L = ctx.lapis("header", 40);
  L.innerHTML = `<div style="position:absolute;top:90px;left:60px;font:800 26px Inter;color:${P.teks};display:flex;gap:10px;align-items:center"><span style="width:30px;height:30px;border-radius:8px;background:${P.hijau}"></span>${ctx.N.merek || "Roda Kayu"} <i style="font:italic 400 26px 'EB Garamond';color:${P.hijau}">${ctx.N.merek2 || "Bengkel Sepeda"}</i></div><div style="position:absolute;top:96px;right:60px;font:600 20px 'JetBrains Mono';color:${P.hijau}">● ${ctx.N.pojok || "PROFIL USAHA"}</div>
  <div style="position:absolute;bottom:120px;left:60px;right:60px;height:6px;background:#DDE3DE;border-radius:3px"><div class="pr" style="width:0;height:100%;background:${P.hijau};border-radius:3px"></div></div>`;
  ctx.tl.to(L.querySelector(".pr"), { width: "100%", duration: ctx.total, ease: "none" }, 0);
  ctx.judul = ctx.lapis("judul", 50);
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:200px;left:60px;right:60px;color:${P.teks}` }, ctx.judul);
  h("div", { style: `font:600 20px 'JetBrains Mono';color:${P.abu};margin-bottom:14px`, html: `<span style="background:${P.hijauMuda};color:${P.hijau};padding:2px 8px;border-radius:6px">${String(a.i).padStart(2, "0")}</span> · ${(a.label || "").toUpperCase()}` }, b);
  const k = h("div", { style: `font:800 66px/1.05 Inter;letter-spacing:-.02em` }, b);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  const sp = kata(k, a, ctx.tl, { mode: "naik" });
  sp.filter((s) => s.classList.contains("hl")).forEach((s) => (s.style.cssText += `;font:italic 500 70px 'EB Garamond';color:${P.hijau}`));
}
export function transisi(ctx, prev, a) {
  ctx.tl.fromTo(a.g, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "power3.out", immediateRender: false }, a.t0);
}
// (kartu tim 2x2; tidak ada kotak "?" lowongan seperti referensi)
// Anggota tim BADAN PENUH (lib/insan.js, garis tipis gelap, gaya flat bersih) di kartu hijau muda.
export function avatar(kulit = "#C98B5E", baju = P.hijau, rambut = "#2A1E18", jilbab = false, i = 0) {
  const pose = ["pinggang", "silang", "lambai"][i % 3];
  const o = { garis: "#1B1F1D", tebal: 3.5, kulit, warnaBaju: baju, warnaBaju2: "#fff", baju: jilbab ? "kemeja" : ["kaos", "jaket", "kemeja"][i % 3], rambut: jilbab ? "jilbab" : ["pendek", "rapi", "sanggul"][i % 3], warnaRambut: rambut, celana: ["#2E3448", "#3A3A44", "#5A4636"][i % 3], sepatu: "sneaker", warnaSepatu: "#fff", mata: "titik", kepala: 1.25, eks: "senyum", pose, opBayang: 0.1 };
  return `<svg viewBox="0 0 470 400" width="100%" height="100%"><rect width="470" height="400" fill="${P.hijauMuda}"/><circle cx="235" cy="200" r="150" fill="#fff" opacity=".6"/><rect y="370" width="470" height="30" fill="#EBCDB8"/><g transform="translate(235 386) scale(.5)">${insan(o)}</g></svg>`;
}

export const adegan = {
  tim(ctx, a, g) {
    const data = a.tim || [["Pak Darto", "Pendiri", "#8A5A3A", "#1F7A55", "#C9C3B8"], ["Ujang", "Mekanik", "#6B4228", "#D9822B", "#1A1412"], ["Laras", "Servis rem", "#E3B48E", "#2E5E8C", "#3A2A20", true], ["Mei", "Kasir", "#F0C9A0", "#B8434A", "#1F1A18"]];
    data.forEach(([n, r, k, b, rb, j], i) => {
      const c = h("div", { class: "kp", style: `left:${60 + (i % 2) * 490}px;top:${560 + Math.floor(i / 2) * 540}px;width:470px;height:500px;overflow:hidden`, html: `<div style="height:400px">${avatar(k, b, rb, j, i)}</div><div style="padding:14px 22px;font:800 30px Inter">${n} <span style="font:500 22px Inter;color:${P.abu}">${r}</span></div>` }, g);
      masuk(ctx.tl, c, a.t0 + 0.3 + i * 0.2, "bawah");
    });
  },
  angka(ctx, a, g) {
    const k = h("div", { class: "kp", style: `left:60px;top:560px;right:60px;height:300px;background:${P.hijau};color:#fff;display:flex;justify-content:space-around;align-items:center` }, g);
    const st = a.statistik || [["tahun berdiri", 2011, 2011], ["sepeda diservis", 0, 12400], ["cabang", 1, 3]];
    st.forEach(([l, d, v]) => { const c = h("div", { style: "text-align:center", html: `<div class="n" style="font:800 96px Inter"></div><div style="font:500 24px Inter;opacity:.8">${l}</div>` }, k); hitung(ctx.tl, c.querySelector(".n"), a.t0 + 0.4, d, v, 1.2, { fmt: (x) => (v > 9999 ? Math.round(x).toLocaleString("id-ID") : String(Math.round(x))) }); });
    masuk(ctx.tl, k, a.t0 + 0.1, "bawah");
    // linimasa tahun (seperti referensi): titik di garis, label tahun & kejadian, tergambar kiri ke kanan
    const lin = h("div", { style: `position:absolute;left:60px;right:60px;top:920px;height:200px;font-family:Inter;color:${P.teks}` }, g);
    lin.innerHTML = `<div class="gr" style="position:absolute;left:20px;right:20px;top:92px;height:4px;background:${P.hijau};transform-origin:0 50%"></div>` + (a.linimasa || [["2011", "Buka di emperan pasar"], ["2015", "Pindah ke ruko"], ["2019", "Cabang Sleman"], ["2025", "Servis panggilan"]]).map(([th, k], i) => `<div class="tt" style="position:absolute;left:${20 + i * 250}px;top:0;width:180px"><div style="font:italic 500 44px 'EB Garamond';color:${P.hijau}">${th}</div><div style="width:22px;height:22px;border-radius:50%;background:#fff;border:5px solid ${P.hijau};margin:16px 0 10px"></div><div style="font:600 24px Inter;color:#4A524D">${k}</div></div>`).join("");
    ctx.tl.fromTo(lin.querySelector(".gr"), { scaleX: 0 }, { scaleX: 1, duration: 1.0, ease: "power2.inOut", immediateRender: false }, a.t0 + 0.4);
    lin.querySelectorAll(".tt").forEach((e, i) => masuk(ctx.tl, e, a.t0 + 0.5 + i * 0.22, "bawah", { dur: 0.3 }));
    const grid = h("div", { style: `position:absolute;left:60px;right:60px;top:1200px;display:grid;grid-template-columns:repeat(10,1fr);gap:18px` }, g);
    // grid roda: tiap roda = 300 sepeda diservis
    for (let i = 0; i < 40; i++) { const o = h("div", { style: `height:64px;border-radius:50%;border:8px solid ${P.hijau};background:radial-gradient(circle,${P.hijau} 0 6px,transparent 7px),repeating-conic-gradient(${P.hijauMuda} 0 8deg,#fff 8deg 45deg)` }, grid); masuk(ctx.tl, o, a.t0 + 0.6 + i * 0.03, "pop", { dur: 0.2 }); }
  },
  lamar(ctx, a, g) {
    const k = h("div", { class: "kp", style: `left:60px;right:60px;top:560px;padding:40px` }, g);
    k.innerHTML = `<div style="display:flex;justify-content:space-between">${(a.langkah || ["Foto kerusakan", "Kirim lewat WA", "Sepeda dijemput"]).map((l, i) => `<div style="text-align:center;width:30%"><div style="width:80px;height:80px;margin:0 auto 12px;border-radius:50%;background:${P.hijau};color:#fff;display:grid;place-items:center;font:800 36px Inter">${i + 1}</div><div style="font:700 26px Inter">${l}</div></div>`).join("")}</div>`;
    masuk(ctx.tl, k, a.t0 + 0.1, "bawah");
    const f = h("div", { class: "kp", style: `left:60px;right:60px;top:1000px;padding:34px;background:${P.hijau};color:#fff`, html: `<div style="font:600 22px 'JetBrains Mono';opacity:.8">${a.formLabel || "☎ BOOKING SERVIS"}</div><div style="margin-top:16px;background:#fff;color:${P.teks};border-radius:14px;padding:22px;font:600 36px Inter"><span class="em"></span><span style="color:${P.hijau}">|</span></div><div style="margin-top:16px;font:italic 400 30px 'EB Garamond'">${a.catatan || "Buka Senin–Sabtu · 08.00–17.00"}</div>` }, g);
    masuk(ctx.tl, f, a.t0 + 0.5, "bawah");
    const em = f.querySelector(".em"), alamat = a.kontak || ctx.N.email || "0812-0000-4417";
    [...alamat].forEach((c, i) => ctx.tl.set(em, { innerHTML: alamat.slice(0, i + 1) }, a.t0 + 0.9 + i * 0.04));
  },
};
adegan.default = adegan.tim;

export const contoh = {
  merek: "Roda Kayu",
  adegan: [
    { pakai: "tim", label: "Kenalan dulu", teks: "Empat tangan, *satu bengkel*", dur: 3.0 },
    { pakai: "angka", label: "Perjalanan", teks: "Dari emperan jadi *tiga cabang*", dur: 3.0 },
    { pakai: "lamar", label: "Cara servis", teks: "Foto, kirim, *kami jemput*", dur: 3.4 },
  ],
};
