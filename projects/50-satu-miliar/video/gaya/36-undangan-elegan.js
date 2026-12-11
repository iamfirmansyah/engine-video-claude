// 36 · Undangan Elegan — biru malam + kertas krem + emas: amplop bersegel emas terbuka, kartu keluar, rangkaian
// melati tumbuh di sudut, nama skrip emas, label kapital berspasi lebar, kalender bulan, gambar garis tempat acara, kelopak jatuh.
import { h, kanvas, kata, masuk, gambar, rng } from "../lib/core.js";
import { pasangDefs, defs, butir, kertas } from "../lib/tekstur.js";

export const info = {
  nama: "Undangan Elegan",
  palet: { hijau: "#24304A", hijau2: "#161E31", kertas: "#F3EEE4", emas: "#C9A24B", emas2: "#E8CF8A", mawar: "#FBF8EE", daun: "#7E9A82", lilin: "#B8913A", teks: "#2B2E38" },
  font: ["Great Vibes (nama 120px)", "Cinzel 500 (label berspasi 24px)", "EB Garamond italic (isi 34px)"],
};
const P = info.palet;

export function setup(ctx) {
  pasangDefs(ctx);
  defs(ctx, `<linearGradient id="emas" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#A9822F"/><stop offset=".5" stop-color="${P.emas2}"/><stop offset="1" stop-color="#9C7428"/></linearGradient>`);
  ctx.lapis("latar", 0, `background:radial-gradient(ellipse at 50% 40%,#34425F,${P.hijau2} 80%)`);
  // kelopak jatuh sepanjang video
  const K = ctx.lapis("kelopak", 70, "pointer-events:none");
  const s = kanvas(K), r = rng(8);
  let m = "";
  for (let i = 0; i < 14; i++) m += `<g class="kl" data-x="${r() * 1080}" data-d="${5 + r() * 4}" data-o="${r() * 6}"><path d="M0 0 q14 -18 26 0 q-12 16 -26 0z" fill="${P.mawar}" opacity=".9"/></g>`;
  s.innerHTML = m;
  s.querySelectorAll(".kl").forEach((k) => { const x = +k.dataset.x, d = +k.dataset.d, o = +k.dataset.o; for (let t = -o; t < ctx.total; t += d) ctx.tl.fromTo(k, { x, y: -60, rotation: 0 }, { x: x + 120, y: 1980, rotation: 300, duration: d, ease: "none", immediateRender: false }, Math.max(0, t)); window.gsap.set(k, { x, y: -60 }); });
}
export function teks(ctx, a) {}

// ---------- primitif ----------
export function kartu(g, isi, { atas = 220, tinggi = 1480 } = {}) {
  const k = h("div", { style: `position:absolute;left:110px;right:110px;top:${atas}px;height:${tinggi}px;background:${P.kertas};box-shadow:0 30px 60px rgba(0,0,0,.45);overflow:hidden` }, g);
  const s = kanvas(k, 860, tinggi);
  s.innerHTML = `<rect x="24" y="24" width="812" height="${tinggi - 48}" fill="none" stroke="url(#emas)" stroke-width="3"/><rect x="36" y="36" width="788" height="${tinggi - 72}" fill="none" stroke="url(#emas)" stroke-width="1"/>`;
  const isiEl = h("div", { style: `position:absolute;inset:0;text-align:center;color:${P.teks}`, html: isi }, k);
  return { k, s, isiEl };
}
// Rangkaian daun-bunga (path tumbuh). x,y pojok, arah 1 / -1.
export function mawar(cx, cy, r = 26) {
  return `<g class="bg"><circle cx="${cx}" cy="${cy}" r="${r * 1.15}" fill="${P.mawar}" opacity=".45"/>${[0, 72, 144, 216, 288].map((a) => { const t = (a * Math.PI) / 180; return `<ellipse cx="${cx + Math.cos(t) * r * 0.55}" cy="${cy + Math.sin(t) * r * 0.55}" rx="${r * 0.62}" ry="${r * 0.46}" transform="rotate(${a} ${cx + Math.cos(t) * r * 0.55} ${cy + Math.sin(t) * r * 0.55})" fill="${P.mawar}" stroke="#C9C2AE" stroke-width="1.6"/>`; }).join("")}<circle cx="${cx}" cy="${cy}" r="${r * 0.3}" fill="#F2D27A" stroke="#B8913A" stroke-width="1.6"/><path d="M${cx - r * 0.2} ${cy} q${r * 0.2} ${-r * 0.3} ${r * 0.4} 0 q${-r * 0.2} ${r * 0.24} ${-r * 0.36} ${-r * 0.04}" fill="none" stroke="#C9C2AE" stroke-width="1.2"/></g>`;
}
export function rangkaian(x, y, arah = 1, skala = 1) {
  const d = (dx, dy) => `${x + dx * arah * skala} ${y + dy * skala}`;
  let s = `<path class="tg" d="M${d(0, 0)} C${d(60, 30)} ${d(150, 20)} ${d(260, 70)}" stroke="${P.daun}" stroke-width="4" fill="none"/>`;
  for (let i = 0; i < 6; i++) { const t = 30 + i * 40; s += `<path class="dn" d="M${d(t, 20 + i * 6)} q${14 * arah * skala} ${-30 * skala} ${34 * arah * skala} ${-26 * skala} q${-6 * arah * skala} ${24 * skala} ${-34 * arah * skala} ${26 * skala}z" fill="${P.daun}"/>`; }
  s += mawar(x + 270 * arah * skala, y + 70 * skala, 26 * skala) + mawar(x + 120 * arah * skala, y + 10 * skala, 18 * skala);
  for (let i = 0; i < 6; i++) { const t = 30 + i * 40; s += `<path d="M${d(t, 20 + i * 6)} l${20 * arah * skala} ${-18 * skala}" stroke="#6E8A60" stroke-width="1.5"/>`; }
  return s;
}
// Tanaman rambat vertikal di tepi kartu (x tepi, y0..y1), daun + mawar bergantian.
export function rambat(x, y0, y1, arah = 1) {
  let d = `M${x} ${y0}`, daun = "", bunga = "";
  for (let y = y0, i = 0; y < y1; y += 70, i++) { d += ` Q${x + arah * 30 * (i % 2 ? 1 : -1)} ${y + 35} ${x} ${y + 70}`; daun += `<path class="dn" d="M${x} ${y + 30} q${arah * 26} -24 ${arah * 52} -10 q${-arah * 22} 22 ${-arah * 52} 10z" fill="${P.daun}"/>`; if (i % 3 === 1) bunga += mawar(x + arah * 18, y + 50, 22); }
  return `<path class="tg" d="${d}" stroke="${P.daun}" stroke-width="4" fill="none"/>${daun}${bunga}`;
}
export function tumbuh(ctx, s, t) {
  gambar(ctx.tl, s.querySelectorAll(".tg"), t, 0.9);
  s.querySelectorAll(".dn").forEach((e, i) => masuk(ctx.tl, e, t + 0.3 + i * 0.08, "pop", { dur: 0.3 }));
  s.querySelectorAll(".bg").forEach((e, i) => masuk(ctx.tl, e, t + 0.8 + i * 0.1, "pop", { dur: 0.4 }));
}
const LABEL = (t) => `<div style="font:600 30px Cinzel;letter-spacing:.3em;color:${P.teks}">${t}</div>`;

export const adegan = {
  amplop(ctx, a, g) {
    const t1 = h("div", { style: `position:absolute;top:300px;left:0;right:0;text-align:center`, html: `<div style="font:500 24px Cinzel;letter-spacing:.4em;color:${P.emas2}">${a.atas || "KABAR BAHAGIA"}</div><div style="font:400 110px 'Great Vibes';color:${P.emas2};margin-top:10px">${a.bawah || "dari kami berdua"}</div>` }, g);
    masuk(ctx.tl, t1, a.t0 + 0.2, "pudar", { dur: 0.8 });
    const s = kanvas(g);
    let titik = ""; for (let yy = -236; yy < 40; yy += 22) for (let xx = -360; xx < 370; xx += 22) if (Math.abs(xx) < 380 - (yy + 250) * 1.2) titik += `<circle cx="${xx}" cy="${yy}" r="2.4" fill="#9AA6BF" opacity=".55"/>`;
    let segelD = ""; for (let i = 0; i <= 18; i++) { const t = (i / 18) * Math.PI * 2, rr = 62 + (i % 2 ? 6 : -4); segelD += `${i ? "L" : "M"}${(Math.cos(t) * rr).toFixed(1)} ${(60 + Math.sin(t) * rr).toFixed(1)}`; }
    s.innerHTML = `<g transform="translate(540 1220)"><rect x="-384" y="-246" width="768" height="504" fill="#000" opacity=".25" transform="translate(10 16)"/><rect x="-380" y="-250" width="760" height="500" fill="#E4E8EF"/>${titik}
      <g class="kartu-dalam"><rect x="-320" y="-200" width="640" height="300" fill="#F4F0E4" stroke="${P.emas}" stroke-width="2"/><rect x="-306" y="-186" width="612" height="272" fill="none" stroke="${P.emas}" stroke-width="1"/>${rangkaian(-300, -170, 1, 0.8)}${rangkaian(300, -170, -1, 0.8)}</g>
      <path d="M-380 -250 L-10 60 L-380 250Z" fill="#C7D0DE" stroke="#9FA9BC" stroke-width="2"/><path d="M380 -250 L10 60 L380 250Z" fill="#BFC9D8" stroke="#9FA9BC" stroke-width="2"/><path d="M-380 250 L0 -10 L380 250Z" fill="#CFD7E3" stroke="#9FA9BC" stroke-width="2"/>
      <g class="tutup"><path d="M-380 -250 L0 60 L380 -250Z" fill="#B6C1D3" stroke="#9FA9BC" stroke-width="2"/></g><g class="segel"><path d="${segelD}Z" fill="${P.lilin}"/><circle cx="0" cy="60" r="44" fill="none" stroke="#8A6A22" stroke-width="5"/><circle cx="-20" cy="40" r="10" fill="#fff" opacity=".2"/><text x="0" y="78" font-family="Great Vibes" font-size="54" text-anchor="middle" fill="#FFF4D2">S&amp;B</text></g></g>`;
    const tl = ctx.tl;
    tl.to(s.querySelector(".segel"), { scale: 1.15, opacity: 0, svgOrigin: "0 60", duration: 0.3 }, a.t0 + 1.4);
    tl.to(s.querySelector(".tutup"), { scaleY: -1, svgOrigin: "0 -250", duration: 0.6, ease: "power2.inOut" }, a.t0 + 1.6);
    tl.fromTo(s.querySelector(".kartu-dalam"), { y: 0 }, { y: -240, duration: 0.8, ease: "power2.out", immediateRender: false }, a.t0 + 2.1);
  },
  nama(ctx, a, g) {
    const { k, s } = kartu(g, `<div style="padding-top:460px">${LABEL(a.label || "MERAYAKAN PERNIKAHAN")}<div style="font:italic 500 42px/1.35 'EB Garamond';margin:30px 70px">${a.kalimat || "Dua keluarga akan duduk di satu meja makan. Kursimu sudah kami siapkan."}</div><div class="nm" style="font:400 170px/1 'Great Vibes';color:${P.emas};margin-top:30px">Sekar</div><div style="font:400 60px 'Great Vibes';color:${P.emas}">&amp;</div><div class="nm" style="font:400 170px/1 'Great Vibes';color:${P.emas}">Bayu</div></div>`);
    s.insertAdjacentHTML("beforeend", rangkaian(40, 110, 1, 2.1) + rangkaian(820, 110, -1, 2.1) + rangkaian(130, 60, 1, 1.4) + rambat(46, 380, 1420, 1) + rambat(814, 380, 1420, -1) + `<g class="mono"><circle cx="430" cy="270" r="96" fill="none" stroke="url(#emas)" stroke-width="5"/><circle cx="430" cy="270" r="84" fill="none" stroke="url(#emas)" stroke-width="1.5"/><text x="430" y="300" font-family="Great Vibes" font-size="96" text-anchor="middle" fill="url(#emas)">S&amp;B</text></g>`);
    ctx.tl.fromTo(k, { y: 400, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", immediateRender: false }, a.t0);
    tumbuh(ctx, s, a.t0 + 0.6);
    k.querySelectorAll(".nm").forEach((n, i) => masuk(ctx.tl, n, a.t0 + 1.0 + i * 0.4, "pudar", { dur: 0.7 }));
  },
  // Kalender bulan: kisi tanggal, tanggal acara dilingkari emas (lingkaran tergambar), keterangan jam.
  tanggal(ctx, a, g) {
    const bln = a.bulan || "MARET 2027", mulai = a.hariPertama ?? 1, jml = a.jumlahHari ?? 31, tgl = a.tanggal ?? 20;
    const sel = [...Array(42)].map((_, i) => { const d = i - mulai + 1; return d >= 1 && d <= jml ? d : ""; });
    const kisi = `<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:10px 0;margin:26px 70px 0;font:500 34px Cinzel">${["M", "S", "S", "R", "K", "J", "S"].map((d) => `<div style="font-size:24px;letter-spacing:.2em;opacity:.6">${d}</div>`).join("")}${sel.map((d) => `<div class="${d === tgl ? "hari" : ""}" style="position:relative;height:62px;line-height:62px;${d === tgl ? `color:${P.emas};font-weight:700` : ""}">${d}</div>`).join("")}</div>`;
    const { k, s } = kartu(g, `<div style="padding-top:430px">${LABEL(a.label || "CATAT DI KALENDERMU")}<div style="font:500 52px Cinzel;letter-spacing:.3em;margin-top:26px;color:${P.emas}">${bln}</div>${kisi}<div style="font:italic 500 40px 'EB Garamond';margin-top:24px">${a.ket || "Sabtu, pukul 10.00 WIB"}</div></div>`);
    s.insertAdjacentHTML("beforeend", rangkaian(40, 1360, 1, 1.9) + rangkaian(820, 1360, -1, 1.9));
    tumbuh(ctx, s, a.t0 + 0.2);
    const hr = k.querySelector(".hari");
    if (hr) { hr.insertAdjacentHTML("beforeend", `<svg style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);overflow:visible" width="90" height="90" viewBox="0 0 90 90"><path class="lg" d="M45 4 C72 4 86 22 86 45 C86 70 66 86 44 86 C20 86 4 68 6 42 C8 20 26 8 50 8" fill="none" stroke="${P.emas}" stroke-width="5" stroke-linecap="round"/></svg>`); gambar(ctx.tl, hr.querySelector(".lg"), a.t0 + 0.9, 0.7); }
  },
  // Tempat acara: gambar garis pendopo (atap joglo bertingkat, tiang, lampion) tergambar + alamat.
  lokasi(ctx, a, g) {
    const { k, s } = kartu(g, `<div style="padding-top:160px"><div style="font:400 70px 'EB Garamond';color:${P.teks}">${a.tempat || "Pendopo Kayu Manis"}</div><div style="font:italic 400 30px 'EB Garamond'">${a.alamat || "Jl. Cempaka No. 8, Kota Hijau"}</div></div>`);
    const E = `stroke="${P.emas}" stroke-width="5" fill="none" stroke-linejoin="round" stroke-linecap="round"`;
    s.insertAdjacentHTML("beforeend", `<g transform="translate(430 760)"><path class="gr" d="M-120 -230 L0 -300 L120 -230 Z" ${E}/><path class="gr" d="M-250 -120 L-120 -230 H120 L250 -120 Z" ${E}/><path class="gr" d="M-330 -40 L-250 -120 H250 L330 -40 Z" ${E}/>${[-260, -130, 0, 130, 260].map((x) => `<path class="gr" d="M${x} -40 V300" ${E}/>`).join("")}<path class="gr" d="M-330 300 H330 M-360 340 H360" ${E}/>${[-195, 195].map((x) => `<g class="lp"><path d="M${x} -40 V0" stroke="${P.emas}" stroke-width="3"/><ellipse cx="${x}" cy="30" rx="24" ry="32" fill="${P.emas2}" stroke="${P.emas}" stroke-width="3"/></g>`).join("")}</g><g transform="translate(430 1250)"><rect x="-170" y="-40" width="340" height="80" rx="40" fill="none" stroke="${P.emas}" stroke-width="3"/><text y="12" font-family="Cinzel" font-size="28" text-anchor="middle" fill="${P.teks}" letter-spacing="4">${a.tombol || "BUKA PETA"}</text></g>`);
    masuk(ctx.tl, k, a.t0, "pudar");
    gambar(ctx.tl, s.querySelectorAll(".gr"), a.t0 + 0.3, 1.2);
    s.querySelectorAll(".lp").forEach((l, i) => masuk(ctx.tl, l, a.t0 + 1.3 + i * 0.2, "pop"));
  },
};
adegan.default = adegan.amplop;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "amplop", dur: 3.0, teks: "" },
    { pakai: "nama", dur: 3.2, teks: "" },
    { pakai: "tanggal", dur: 2.8, teks: "" },
    { pakai: "lokasi", dur: 3.0, teks: "" },
  ],
};
