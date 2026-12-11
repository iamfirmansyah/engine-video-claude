// 07 · Balapan Grafik — bar-chart race gelap: batang gradien + bendera bulat, tahun raksasa, linimasa krisis.
import { h, kata, masuk } from "../lib/core.js";
import { butir } from "../lib/tekstur.js";

export const info = {
  nama: "Balapan Grafik",
  palet: { latar1: "#0F1525", latar2: "#1B101E", putih: "#F4F4F8", redup: "#6B6F86", kuning: "#F6C744", merah: "#E5484D", tahun: "#2A2F45" },
  font: ["Inter 800 (kalimat 48px)", "Inter 700 (label 26px)", "Inter 900 (tahun 170px)"],
  catatan: "Data dari naskah: N.data = {tahun:[...], seri:{Nama:{warna, bendera:[c1,c2,c3?], nilai:[...]}}}",
};
const P = info.palet;
const ATAS = 640, TINGGI_BARIS = 128, X0 = 250, LEBAR = 640;

export function setup(ctx) {
  ctx.lapis("latar", 0, `background:linear-gradient(180deg,${P.latar1},${P.latar2})`);
  const L = ctx.lapis("rangka", 20);
  h("div", { style: `position:absolute;top:96px;left:60px;font:800 30px Inter;color:${P.putih}`, html: `${(ctx.N.judul || "EKONOMI ASIA TENGGARA").toUpperCase()}<div style="font:500 20px Inter;color:${P.redup};margin-top:4px">${ctx.N.satuan || "PDB, miliar dolar AS"}</div>` }, L);
  h("div", { style: `position:absolute;top:100px;right:60px;font:700 20px Inter;color:${P.putih};background:rgba(255,255,255,.1);padding:6px 14px;border-radius:20px`, text: "● " + (ctx.N.merek || "MotionStyle") }, L);
  ctx.kalimat = ctx.lapis("kalimat", 50);
  balapan(ctx, L);
  butir(ctx, { opacity: 0.06, blend: "screen" });
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:300px;left:90px;right:90px;text-align:center;font:800 54px/1.15 Inter;color:${P.putih}` }, ctx.kalimat);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "tinta", redup: "rgba(255,255,255,.22)", tinta: P.putih, sorot: a.sorotMerah ? P.merah : P.kuning });
}

// Balapan: tiap adegan punya a.tahun -> interpolasi nilai & peringkat dari tahun adegan sebelumnya.
function balapan(ctx, L) {
  const D = ctx.N.data, nama = Object.keys(D.seri);
  const idx = (th) => D.tahun.indexOf(th);
  const nilaiDi = (n, th) => D.seri[n].nilai[idx(th)];
  const baris = {};
  nama.forEach((n) => {
    const s = D.seri[n];
    const r = h("div", { style: `position:absolute;left:0;top:0;width:1080px;height:${TINGGI_BARIS - 24}px` }, L);
    h("div", { style: `position:absolute;left:60px;width:${X0 - 80}px;top:0;height:100%;display:flex;align-items:center;justify-content:flex-end;font:700 28px Inter;color:${P.putih}`, text: n }, r);
    const bar = h("div", { style: `position:absolute;left:${X0}px;top:6px;height:calc(100% - 12px);width:100px;border-radius:0 14px 14px 0;background:linear-gradient(90deg,${s.warna}88,${s.warna})` }, r);
    const bendera = h("div", { style: `position:absolute;top:50%;right:-30px;width:60px;height:60px;margin-top:-30px;border-radius:50%;border:3px solid #fff;overflow:hidden;background:linear-gradient(180deg,${s.bendera.map((c, i, a) => `${c} ${(i * 100) / a.length}% ${((i + 1) * 100) / a.length}%`).join(",")})` }, bar);
    const v = h("div", { style: `position:absolute;top:0;height:100%;display:flex;align-items:center;font:800 28px Inter;color:${P.putih}` }, r);
    baris[n] = { r, bar, v, bendera };
  });
  const tahunEl = h("div", { style: `position:absolute;right:60px;top:${ATAS + nama.length * TINGGI_BARIS - 200}px;font:900 170px Inter;color:${P.tahun};letter-spacing:-.04em` }, L);
  // linimasa
  const th0 = D.tahun[0], th1 = D.tahun[D.tahun.length - 1];
  const tx = (th) => 80 + ((th - th0) / (th1 - th0)) * 920;
  const lin = h("div", { style: `position:absolute;left:0;top:1560px;width:1080px;height:80px` }, L);
  lin.innerHTML = `<div style="position:absolute;left:80px;width:920px;top:30px;height:4px;background:${P.kuning}44"></div>` + (D.krisis || []).map(([th, l]) => `<div style="position:absolute;left:${tx(th) - 6}px;top:22px;width:12px;height:20px;background:${P.merah}"></div><div style="position:absolute;left:${tx(th) - 60}px;top:0;width:120px;text-align:center;font:600 16px Inter;color:${P.merah}">${l}</div>`).join("");
  const titik = h("div", { style: `position:absolute;left:0;top:22px;width:20px;height:20px;border-radius:50%;background:${P.kuning};box-shadow:0 0 12px ${P.kuning}` }, lin);
  h("div", { style: `position:absolute;left:60px;right:60px;top:1680px;font:500 18px Inter;color:${P.redup};text-align:center`, text: "Sumber: " + (D.sumber || "—") }, L);

  // keadaan per tahun -> posisi; tween di antara adegan
  const keadaan = (th) => {
    const urut = [...nama].sort((a, b) => nilaiDi(b, th) - nilaiDi(a, th));
    const maks = nilaiDi(urut[0], th);
    return Object.fromEntries(nama.map((n) => [n, { y: ATAS + urut.indexOf(n) * TINGGI_BARIS, w: Math.max(40, (nilaiDi(n, th) / maks) * LEBAR), val: nilaiDi(n, th) }]));
  };
  const tl = ctx.tl;
  let sebelum = null;
  ctx.A.forEach((a) => {
    if (a.tahun == null) return;
    const K = keadaan(a.tahun), d = sebelum ? Math.min(1.4, a.dur * 0.6) : 0.01;
    nama.forEach((n) => {
      const b = baris[n], k = K[n];
      if (!sebelum) { window.gsap.set(b.r, { y: k.y }); window.gsap.set(b.bar, { width: k.w }); window.gsap.set(b.v, { x: X0 + k.w + 50 }); b.v.textContent = k.val.toLocaleString("id-ID"); }
      tl.to(b.r, { y: k.y, duration: d, ease: "power2.inOut" }, a.t0);
      tl.to(b.bar, { width: k.w, duration: d, ease: "power2.inOut" }, a.t0);
      tl.to(b.v, { x: X0 + k.w + 50, duration: d, ease: "power2.inOut" }, a.t0);
      const p = { v: sebelum ? sebelum[n].val : k.val };
      tl.to(p, { v: k.val, duration: d, ease: "power2.inOut", onUpdate: () => (b.v.textContent = Math.round(p.v).toLocaleString("id-ID")) }, a.t0);
    });
    const pt = { v: sebelum ? sebelum.__th : a.tahun };
    tl.to(pt, { v: a.tahun, duration: d, ease: "none", onUpdate: () => (tahunEl.textContent = Math.round(pt.v)) }, a.t0);
    tl.to(titik, { x: tx(a.tahun) - 10, duration: d, ease: "power2.inOut" }, a.t0);
    if (!sebelum) { tahunEl.textContent = a.tahun; window.gsap.set(titik, { x: tx(a.tahun) - 10 }); }
    sebelum = { ...K, __th: a.tahun };
    if (a.sorot) { // lingkaran sorot "NO. x" di negara tertentu
      const b = baris[a.sorot];
      const c = h("div", { style: `position:absolute;left:${X0 - 150}px;top:-6px;background:${P.kuning};color:#111;font:900 28px Inter;padding:10px 16px;border-radius:12px;transform:rotate(-6deg)`, text: a.sorotLabel || "NO. 1" }, b.r);
      c.style.opacity = 0;
      tl.fromTo(c, { opacity: 0, scale: 2 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power4.in", immediateRender: false }, a.t0 + d);
      tl.set(c, { opacity: 0 }, a.t1);
    }
  });
}

export const adegan = {
  default(ctx, a, g) {},
  cta(ctx, a, g) {
    g.style.zIndex = 70;
    const kotak = h("div", { style: `position:absolute;inset:0;background:${P.latar1}f4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px` }, g);
    h("div", { style: `font:800 70px/1.1 Inter;color:${P.putih};text-align:center;padding:0 80px`, text: a.judul || "Mau bikin video kayak gini?" }, kotak);
    h("div", { style: `font:800 36px Inter;color:#111;background:${P.kuning};padding:18px 40px;border-radius:50px`, text: a.tombol || "Komen MAU, link aku kirim" }, kotak);
    masuk(ctx.tl, kotak, a.t0, "pudar", { dur: 0.4 });
  },
};

export const contoh = {
  merek: "MotionStyle",
  judul: "Produksi Kopi Dunia",
  satuan: "ribu ton biji kopi (contoh angka bulat)",
  data: {
    tahun: [1990, 2000, 2010, 2024],
    krisis: [[2000, "Vietnam melesat"]],
    sumber: "contoh ilustrasi, ganti dengan data asli",
    seri: {
      Brasil: { warna: "#3CCB8F", bendera: ["#2E9E4F", "#F6C744"], nilai: [1600, 1900, 2900, 3400] },
      Vietnam: { warna: "#E5484D", bendera: ["#E5484D", "#F6C744"], nilai: [90, 800, 1100, 1800] },
      Kolombia: { warna: "#F6C744", bendera: ["#F6C744", "#2D3A8C", "#E5484D"], nilai: [850, 640, 550, 760] },
      Indonesia: { warna: "#E85D9C", bendera: ["#E5484D", "#FFFFFF"], nilai: [420, 550, 690, 760] },
      Etiopia: { warna: "#8B7CF6", bendera: ["#2E9E4F", "#F6C744", "#E5484D"], nilai: [200, 230, 400, 500] },
    },
  },
  adegan: [
    { tahun: 1990, teks: "Tahun 1990, kopi *Vietnam* nyaris tak terlihat.", dur: 3.0 },
    { tahun: 2000, teks: "Sepuluh tahun kemudian... *melesat!*", sorotMerah: true, dur: 2.8 },
    { tahun: 2024, teks: "Kini Vietnam *nomor dua* dunia.", sorot: "Vietnam", sorotLabel: "×20", dur: 3.4 },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.6 },
  ],
};
