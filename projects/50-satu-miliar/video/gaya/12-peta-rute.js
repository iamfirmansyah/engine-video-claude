// 12 · Peta Rute — peta kota pastel miring (gedung bervolume: atap + dinding depan + jendela, jalan putih, sungai
// berjembatan, taman berpohon), kartu judul putih berbingkai, pin bertokoh (orang badan penuh di sebelahnya),
// rute merah tergambar dengan tokoh kecil berjalan, notifikasi, penanda penyeberangan, legenda,
// kartu info berikon + tombol di akhir. Contoh: rute aman jalan kaki ke "SD Melati" (fiktif).
import { h, kanvas, kata, masuk, gambar, rng } from "../lib/core.js";
import { pasangDefs, butir } from "../lib/tekstur.js";
import { insan } from "../lib/insan.js";

export const info = {
  nama: "Peta Rute",
  palet: { dasar: "#E7E8DC", jalan: "#FFFFFF", sungai: "#9CCFE8", hijau: "#1F7A55", merah: "#E5484D", biru: "#4A5BD0", blok: ["#BAD7C5", "#F2D3A9", "#C9C3E6", "#F4B6A6", "#DCE6B8"], teks: "#1B2A22" },
  font: ["Rubik 800 (kartu judul 58px)", "Inter 600 (label)"],
  catatan: "Peta 2000×2400 di grup .kam; kamera per adegan: a.kamera = [x, y, skala]. Adegan: buka (pin tujuan) · pesan (pin asal + notifikasi) · antar (rute + tokoh berjalan) · radius (penyeberangan + legenda) · info. pin(x,y,label,warna,{ikon,orang}).",
};
const P = info.palet;
const TOKO = [1000, 1000], RUMAH = [600, 1200];

export function setup(ctx) {
  pasangDefs(ctx);
  ctx.lapis("dasar", 0, `background:${P.dasar}`);
  const M = ctx.lapis("peta", 5, "transform:perspective(1800px) rotateX(24deg) scale(1.22);transform-origin:50% 60%");
  const s = kanvas(M);
  s.innerHTML = `<g class="kam">${petaKota()}</g>`;
  ctx.peta = s;
  ctx.kam = s.querySelector(".kam");
  const set = (a, d) => { const [x, y, k] = a.kamera; return { x: 540 - x * k, y: 1100 - y * k, scale: k, svgOrigin: "0 0", duration: d, ease: "power2.inOut" }; };
  const a0 = ctx.A.find((a) => a.kamera);
  if (a0) window.gsap.set(ctx.kam, set(a0, 0));
  ctx.A.forEach((a) => a.kamera && ctx.tl.to(ctx.kam, set(a, Math.min(1.2, a.dur * 0.5)), a.t0));
  kanvas(ctx.lapis("kompas", 40)).innerHTML = `<g transform="translate(960 1700)"><circle r="44" fill="#fff" stroke="${P.teks}" stroke-width="3"/><path d="M0 -34 L10 0 L0 34 L-10 0Z" fill="${P.merah}"/><path d="M0 0 L10 0 L0 34Z" fill="#999"/><text y="-52" font-family="Rubik" font-weight="800" font-size="22" text-anchor="middle" fill="${P.teks}">U</text></g>`;
  ctx.kartu = ctx.lapis("kartu", 50);
  butir(ctx, { opacity: 0.05 });
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:200px;left:50%;transform:translateX(-50%);min-width:640px;max-width:900px;background:#fff;border:5px solid ${P.teks};box-shadow:8px 8px 0 ${P.teks};padding:18px 34px;text-align:center;color:${P.teks};border-radius:10px` }, ctx.kartu);
  if (a.label) h("div", { style: `font:700 20px Inter;letter-spacing:.15em;color:${P.hijau}`, text: a.label.toUpperCase() }, b);
  const k = h("div", { style: `font:800 60px/1.1 Rubik` }, b);
  if (a.sub) h("div", { style: `font:500 28px Inter;opacity:.7;margin-top:4px`, text: a.sub }, b);
  ctx.tl.fromTo(b, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3, immediateRender: false }, a.t0);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(k, a, ctx.tl, { mode: "muncul", sorot: P.merah });
}

// Gedung bervolume: atap (warna) + dinding depan lebih gelap + jendela; t = tinggi.
function gedung(x, y, w, d, t, c, r) {
  const gelap = (hex, f) => { const n = parseInt(hex.slice(1), 16); return `rgb(${((n >> 16) & 255) * f | 0},${((n >> 8) & 255) * f | 0},${(n & 255) * f | 0})`; };
  let s = `<rect x="${x + 8}" y="${y + 10}" width="${w}" height="${d + t}" fill="#0002"/><rect x="${x}" y="${y + d}" width="${w}" height="${t}" fill="${gelap(c, 0.82)}"/>`;
  const jn = Math.max(1, Math.floor(w / 18));
  for (let i = 0; i < jn; i++) for (let j = 0; j < Math.floor(t / 16); j++) s += `<rect x="${x + 6 + i * (w - 12) / jn}" y="${y + d + 5 + j * 16}" width="${(w - 12) / jn - 5}" height="7" fill="#fff" opacity=".7"/>`;
  if (r() < 0.35) s += `<path d="M${x} ${y + d} L${x + w / 2} ${y - 6} L${x + w} ${y + d}Z" fill="${gelap(c, 0.7)}"/><path d="M${x + 4} ${y + d - 2} L${x + w / 2} ${y + 2} L${x + w - 4} ${y + d - 2}Z" fill="${c}"/>`;
  else s += `<rect x="${x}" y="${y}" width="${w}" height="${d}" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="${d}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>`;
  return s;
}
const pohon = (x, y, rr = 17) => `<ellipse cx="${x + 5}" cy="${y + 10}" rx="${rr}" ry="${rr * 0.6}" fill="#0002"/><rect x="${x - 3}" y="${y - 4}" width="6" height="14" fill="#7A5232"/><circle cx="${x}" cy="${y - 10}" r="${rr}" fill="#5FA85E"/><circle cx="${x - 5}" cy="${y - 15}" r="${rr * 0.4}" fill="#8FCB7E"/>`;
// Peta kota prosedural (deterministik).
export function petaKota() {
  const r = rng(21);
  let s = `<rect x="-200" y="-200" width="2400" height="2800" fill="${P.dasar}"/>`;
  const sungaiY = (x) => 1500 + Math.sin(x / 300) * 60;
  for (let gx = -1; gx < 11; gx++) for (let gy = -1; gy < 13; gy++) {
    const x = gx * 200, y = gy * 200;
    if (Math.abs(y + 100 - sungaiY(x + 100)) < 130) continue;
    const jenis = r();
    if (jenis < 0.16 || (gx === 4 && gy === 4)) {
      s += `<rect x="${x + 22}" y="${y + 22}" width="156" height="156" rx="14" fill="#BFDCA8"/><path d="M${x + 40} ${y + 100} Q${x + 100} ${y + 60} ${x + 160} ${y + 110}" stroke="#E9E0C8" stroke-width="10" fill="none"/>`;
      for (let k = 0; k < 6; k++) s += pohon(x + 45 + r() * 110, y + 50 + r() * 110, 14 + r() * 6);
      continue;
    }
    s += `<rect x="${x + 22}" y="${y + 22}" width="156" height="156" rx="10" fill="#D9DCCB"/>`;
    const besar = jenis > 0.86;
    const isi = besar ? [[x + 34, y + 30, 132, 70]] : [0, 1, 2, 3].map((k) => [x + 32 + (k % 2) * 72, y + 30 + Math.floor(k / 2) * 74, 56 + r() * 6, 30 + r() * 8]);
    for (const [bx, by, w, dd] of isi) s += gedung(bx, by, w, dd, besar ? 46 : 14 + r() * 20, P.blok[Math.floor(r() * 5)], r);
    if (r() < 0.4) s += pohon(x + 30, y + 176, 11);
  }
  // sungai + tepian
  let d = ""; for (let x = -200; x <= 2200; x += 40) d += `${x === -200 ? "M" : "L"}${x} ${sungaiY(x).toFixed(1)}`;
  s += `<path d="${d}" stroke="#7FB9D6" stroke-width="112" fill="none"/><path d="${d}" stroke="${P.sungai}" stroke-width="96" fill="none"/><path d="${d}" stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-dasharray="40 60" fill="none" transform="translate(0 -14)"/>`;
  for (let i = 0; i <= 10; i++) s += `<path d="M${i * 200} -200 V2600" stroke="${P.jalan}" stroke-width="${i % 3 ? 16 : 30}"/>`;
  for (let i = 0; i <= 12; i++) s += `<path d="M-200 ${i * 200} H2200" stroke="${P.jalan}" stroke-width="${i % 4 ? 16 : 30}"/>`;
  for (let i = 0; i <= 10; i += 3) s += `<path d="M${i * 200} -200 V2600" stroke="#F2C230" stroke-width="2" stroke-dasharray="18 18"/>`;
  for (let i = 0; i <= 10; i++) { const y0 = sungaiY(i * 200); s += `<rect x="${i * 200 - 20}" y="${y0 - 64}" width="40" height="128" fill="#fff" stroke="#B9BCAE" stroke-width="3"/><path d="M${i * 200 - 20} ${y0 - 64} v128 M${i * 200 + 20} ${y0 - 64} v128" stroke="#8E9384" stroke-width="5"/>`; }
  [["Jl. Embun", 210, 395, 0], ["Jl. Kenari", 610, 795, 0], ["Jl. Raya Pagi", 995, 560, 90], ["Kali Bening", 760, 1525, -4], ["Taman Melati", 830, 870, 0]].forEach(([t, x, y, rt]) => (s += `<text x="${x}" y="${y}" transform="rotate(${rt} ${x} ${y})" font-family="Inter" font-weight="700" font-size="${rt === -4 ? 30 : 22}" fill="${rt === -4 ? "#3F7DA0" : t.startsWith("Taman") ? "#3E8E4A" : "#8A8F84"}" ${rt === -4 ? 'font-style="italic"' : ""}>${t}</text>`));
  return s;
}
const ROTI = `<g transform="scale(.9)"><path d="M-14 4 Q-16 -12 0 -12 Q16 -12 14 4Z" fill="#E8A84E" stroke="#7A4A1E" stroke-width="2"/><path d="M-6 -8 l-2 8 M0 -9 l0 8 M6 -8 l2 8" stroke="#7A4A1E" stroke-width="2"/></g>`;
const SKL = `<path d="M-14 6 V-6 L0 -14 L14 -6 V6Z" fill="${P.hijau}"/><rect x="-3" y="-2" width="6" height="8" fill="#fff"/><path d="M0 -14 V-20 h8 v4 h-8" fill="${P.merah}"/>`;
const RMH = `<path d="M-12 6 V-4 L0 -13 L12 -4 V6Z" fill="${P.biru}"/><rect x="-4" y="-2" width="8" height="8" fill="#fff"/>`;
// Pin bertokoh: penanda + label + tokoh badan penuh (o.orang = opsi insan) berdiri di sebelahnya.
export function pin(x, y, label, warna = P.hijau, { ikon = ROTI, orang = null, sub = "" } = {}) {
  const tk = orang ? `<g transform="translate(-58 6) scale(.15)">${insan({ garis: P.teks, tebal: 6, mata: "titik", kepala: 1.35, opBayang: 0.15, ...orang })}</g>` : "";
  const lw = Math.max(label.length, sub.length * 0.8) * 16 + 36;
  return `<g transform="translate(${x} ${y})"><g class="pin"><ellipse cx="0" cy="4" rx="22" ry="8" fill="#0003"/>${tk}<path d="M0 0 C-36 -46 -40 -90 0 -96 C40 -90 36 -46 0 0Z" fill="${warna}" stroke="#fff" stroke-width="5"/><circle cy="-62" r="22" fill="#fff"/><g transform="translate(0 -62)">${ikon}</g><g transform="translate(30 -150)"><rect width="${lw}" height="${sub ? 66 : 48}" rx="10" fill="${warna}" stroke="#fff" stroke-width="3"/><text x="16" y="32" font-family="Rubik" font-weight="800" font-size="26" fill="#fff">${label}</text>${sub ? `<text x="16" y="56" font-family="Inter" font-weight="600" font-size="18" fill="#fff" opacity=".85">${sub}</text>` : ""}</g></g></g>`;
}
// Kurir sepeda tampak samping (roda di y 0), rider berhelm + keranjang roti.
export function kurir() {
  return `<g class="kr-i"><ellipse cx="0" cy="4" rx="46" ry="8" fill="#0003"/><circle cx="-28" cy="-14" r="16" fill="#fff" stroke="${P.teks}" stroke-width="5"/><circle cx="30" cy="-14" r="16" fill="#fff" stroke="${P.teks}" stroke-width="5"/><path d="M-28 -14 L-4 -16 L14 -40 M-4 -16 L30 -14 M10 -34 L-14 -38 M14 -40 L22 -52 H32" stroke="${P.merah}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="24" y="-52" width="30" height="22" rx="4" fill="#E8A84E" stroke="${P.teks}" stroke-width="3"/><path d="M-12 -40 L0 -70 L18 -54" stroke="${P.teks}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-12 -40 L-2 -20 L-10 -6" stroke="#3A4A6A" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M-6 -88 L4 -66 L-14 -62Z" fill="${P.hijau}" stroke="${P.teks}" stroke-width="3"/><circle cx="2" cy="-92" r="12" fill="#E8A877" stroke="${P.teks}" stroke-width="3"/><path d="M-12 -94 Q2 -112 16 -94Z" fill="${P.merah}" stroke="${P.teks}" stroke-width="3"/></g>`;
}
// Anak berseragam berjalan (ikon kecil, kaki bergantian lewat bob .kr-i).
function pejalan() {
  return `<g class="kr-i"><ellipse cx="0" cy="4" rx="30" ry="7" fill="#0003"/><path d="M-6 -30 L-12 0 M6 -30 L12 0" stroke="#3A4A6A" stroke-width="9" stroke-linecap="round"/><rect x="-16" y="-62" width="32" height="36" rx="8" fill="#fff" stroke="${P.teks}" stroke-width="4"/><rect x="-20" y="-60" width="10" height="30" rx="4" fill="${P.merah}" stroke="${P.teks}" stroke-width="3"/><circle cx="0" cy="-78" r="14" fill="#E8A877" stroke="${P.teks}" stroke-width="3"/><path d="M-14 -82 Q0 -98 14 -82Z" fill="#2A2018"/></g>`;
}
const GURU = { baju: "kemeja", warnaBaju: "#F2EFE6", warnaBaju2: P.hijau, rambut: "jilbab", warnaRambut: P.hijau, eks: "tawa", pose: "lambai", hadap: 0.4 };
const ANAK = { baju: "seragam", warnaBaju: "#fff", warnaBaju2: P.merah, celana: P.merah, rambut: "pendek", eks: "senyum", pose: "lambai", hadap: 0.4, kepala: 1.35 };

export const adegan = {
  buka(ctx, a, g) {
    ctx.kam.insertAdjacentHTML("beforeend", `<g class="p2">${pin(...TOKO, a.tujuan || ctx.N.merek || "SD Melati", P.hijau, { ikon: SKL, orang: GURU, sub: a.sub || "Gerbang depan" })}</g>`);
    masuk(ctx.tl, ctx.kam.querySelector(".p2 .pin"), a.t0 + 0.5, "jatuh", { dur: 0.6 });
    const ring = ctx.kam.insertAdjacentHTML("beforeend", `<circle class="gl" cx="${TOKO[0]}" cy="${TOKO[1]}" r="20" fill="none" stroke="${P.hijau}" stroke-width="6"/>`);
    void ring;
    const gl = ctx.kam.querySelector(".gl");
    for (let t = a.t0 + 1.1; t < a.t1; t += 0.8) ctx.tl.fromTo(gl, { attr: { r: 20 }, opacity: 0.9 }, { attr: { r: 110 }, opacity: 0, duration: 0.8, ease: "power1.out", immediateRender: false }, t);
    gl.style.opacity = 0;
  },
  pesan(ctx, a, g) {
    ctx.kam.insertAdjacentHTML("beforeend", `<g class="p3">${pin(...RUMAH, a.asal || "Rumah Bima", P.biru, { ikon: RMH, orang: ANAK })}</g>`);
    masuk(ctx.tl, ctx.kam.querySelector(".p3 .pin"), a.t0 + 0.3, "jatuh", { dur: 0.5 });
    const n = h("div", { style: `position:absolute;left:150px;top:1330px;background:${P.biru};color:#fff;border-radius:22px;padding:18px 26px;box-shadow:0 12px 24px rgba(0,0,0,.25);border:4px solid #fff`, html: `<div style="font:800 34px Rubik">${a.notif || "Bima mulai jalan · 07.05"}</div><div style="font:600 24px Inter;opacity:.85">${a.notifSub || "Ibu memantau dari peta"}</div>` }, g);
    masuk(ctx.tl, n, a.t0 + 1.0, "bawah", { dur: 0.35 });
  },
  antar(ctx, a, g) {
    ctx.kam.insertAdjacentHTML("beforeend", `<path class="rt" d="M${TOKO[0]} ${TOKO[1]} V1200 H${RUMAH[0]}" stroke="${P.merah}" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path class="rt2" d="M${TOKO[0]} ${TOKO[1]} V1200 H${RUMAH[0]}" stroke="#fff" stroke-width="4" stroke-dasharray="14 18" fill="none"/><g class="kurir">${pejalan()}</g>`);
    const rt = ctx.kam.querySelector(".rt"), rt2 = ctx.kam.querySelector(".rt2"), kr = ctx.kam.querySelector(".kurir");
    rt.style.opacity = 0; rt2.style.opacity = 0; kr.style.opacity = 0;
    ctx.tl.set([rt, rt2, kr], { opacity: 1 }, a.t0);
    // pin dipindah ke atas rute supaya tidak tertutup
    ["p2", "p3"].forEach((c) => { const e = ctx.kam.querySelector("." + c); if (e) ctx.kam.appendChild(e); });
    gambar(ctx.tl, rt, a.t0 + 0.3, 1.8, "none");
    const L = rt.getTotalLength(), p = { k: 0 };
    ctx.tl.fromTo(p, { k: 0 }, { k: 1, duration: 1.8, ease: "none", immediateRender: false, onUpdate: () => { const q = rt.getPointAtLength((1 - p.k) * L), q2 = rt.getPointAtLength(Math.max(0, (1 - p.k) * L - 2)); window.gsap.set(kr, { x: q.x, y: q.y, scaleX: q2.x < q.x - 0.5 ? -1 : 1 }); } }, a.t0 + 0.3);
    window.gsap.set(kr, { x: RUMAH[0], y: 1200 });
    for (let t = a.t0 + 0.3; t < a.t0 + 2.1; t += 0.16) ctx.tl.to(kr.querySelector(".kr-i"), { y: Math.round(t * 10) % 2 ? -3 : 0, duration: 0.08 }, t);
    const lbl = h("div", { style: `position:absolute;left:560px;top:1000px;background:${P.merah};color:#fff;font:800 34px Rubik;padding:12px 20px;border-radius:14px;border:4px solid #fff;box-shadow:0 8px 16px rgba(0,0,0,.2)`, html: `${a.jarak || "900 m"}<div style="font:600 22px Inter">± ${a.menit || "12 menit"} jalan kaki</div>` }, g);
    masuk(ctx.tl, lbl, a.t0 + 1.4, "pop");
  },
  // Penyeberangan berzebra di tikungan rute + relawan rompi oranye + legenda.
  radius(ctx, a, g) {
    const zx = TOKO[0], zy = 1200;
    ctx.kam.insertAdjacentHTML("beforeend", `<g class="zb">${[...Array(6)].map((_, i) => `<rect x="${zx - 70}" y="${zy - 60 + i * 22}" width="140" height="12" fill="#fff" stroke="${P.teks}" stroke-width="2"/>`).join("")}<circle class="zr" cx="${zx}" cy="${zy}" r="40" fill="none" stroke="${P.hijau}" stroke-width="8"/></g><g transform="translate(${zx + 110} ${zy + 10})"><g class="rlw"><circle cy="-60" r="16" fill="#E8A877" stroke="${P.teks}" stroke-width="3"/><path d="M-18 -44 h36 l6 44 h-48z" fill="#FF8A1E" stroke="${P.teks}" stroke-width="3"/><path d="M-12 -40 v36 M12 -40 v36" stroke="#F4F1EA" stroke-width="4"/><path d="M18 -36 L44 -70" stroke="${P.teks}" stroke-width="6"/><rect x="34" y="-96" width="34" height="34" rx="6" fill="${P.merah}" stroke="${P.teks}" stroke-width="3"/></g></g>`);
    const zb = ctx.kam.querySelector(".zb"), rlw = ctx.kam.querySelector(".rlw").parentNode;
    zb.style.opacity = 0; rlw.style.opacity = 0;
    ctx.tl.set([zb, rlw], { opacity: 1 }, a.t0);
    const zr = ctx.kam.querySelector(".zr");
    for (let t = a.t0 + 0.4; t < a.t1; t += 0.8) ctx.tl.fromTo(zr, { attr: { r: 40 }, opacity: 0.9 }, { attr: { r: 150 }, opacity: 0, duration: 0.8, ease: "power1.out", immediateRender: false }, t);
    masuk(ctx.tl, ctx.kam.querySelector(".rlw"), a.t0 + 0.6, "jatuh", { dur: 0.5 });
    const tag = h("div", { style: `position:absolute;left:640px;top:930px;background:${P.hijau};color:#fff;font:800 32px Rubik;padding:8px 18px;border-radius:30px;border:4px solid #fff`, text: a.radius || "Dijaga relawan" }, g);
    masuk(ctx.tl, tag, a.t0 + 1.2, "pop");
    const lg = h("div", { style: `position:absolute;left:60px;bottom:180px;background:#fff;border:3px solid ${P.teks};border-radius:12px;padding:16px 22px;font:600 24px/1.75 Inter;color:${P.teks};box-shadow:6px 6px 0 ${P.teks}`, html: `<b style="letter-spacing:.12em">LEGENDA</b><br><span style="color:${P.hijau}">⬤</span> Sekolah<br><span style="color:${P.biru}">⬤</span> Rumah<br><span style="color:${P.merah}">━</span> Rute aman<br><span style="color:#888">▤</span> Penyeberangan dijaga<br><span style="color:#5FA85E">♣</span> Taman` }, g);
    masuk(ctx.tl, lg, a.t0 + 0.8, "kiri");
  },
  info(ctx, a, g) {
    const k = h("div", { style: `position:absolute;left:70px;right:70px;top:1080px;background:#fff;border:5px solid ${P.teks};border-radius:24px;box-shadow:10px 10px 0 ${P.teks};padding:30px 36px;color:${P.teks}`, html: `<div style="display:flex;justify-content:space-between;align-items:center"><div style="font:800 52px Rubik">${a.judulKartu || "Rute Aman RT 04"}</div><span style="background:${P.hijau};color:#fff;font:800 22px Inter;padding:6px 14px;border-radius:12px">${a.lencana || "UJI COBA"}</span></div>
      ${(a.butir || [["🦺", "Relawan jaga 06.30–07.15"], ["🚸", "2 penyeberangan bergaris"], ["🌳", "Lewat taman, bukan jalan raya"], ["📱", "Orang tua bisa memantau"]]).map(([i, t]) => `<div style="display:flex;gap:16px;align-items:center;font:600 32px Inter;margin-top:16px"><span style="width:52px;height:52px;border-radius:14px;background:#EEF3EA;display:grid;place-items:center;font-size:30px">${i}</span>${t}</div>`).join("")}` }, g);
    masuk(ctx.tl, k, a.t0 + 0.2, "bawah", { dur: 0.4 });
    const b = h("div", { style: `position:absolute;left:50%;top:1640px;transform:translateX(-50%);white-space:nowrap;background:${P.merah};color:#fff;border:5px solid ${P.teks};box-shadow:6px 6px 0 ${P.teks};font:800 52px Rubik;padding:18px 50px;border-radius:44px`, text: a.tombol || "Daftarkan anakmu" }, g);
    masuk(ctx.tl, b, a.t0 + 0.8, "pop");
    ctx.tl.to(b, { scale: 1.06, duration: 0.25, yoyo: true, repeat: 1 }, a.t0 + 1.4);
  },
};
adegan.default = adegan.buka;

export const contoh = {
  merek: "SD Melati",
  adegan: [
    { pakai: "buka", kamera: [1000, 960, 1.3], label: "Rute Aman RT 04", teks: "Sekolahnya *cuma 900 meter*", sub: "Gerbang depan", dur: 2.8 },
    { pakai: "pesan", kamera: [700, 1120, 1.15], teks: "Bima ingin *jalan sendiri*", dur: 2.6 },
    { pakai: "antar", kamera: [800, 1100, 0.95], teks: "Lewat gang & taman, *bukan jalan raya*", dur: 3.2 },
    { pakai: "radius", kamera: [1000, 1100, 0.75], label: "Titik rawan", teks: "Satu penyeberangan, *dijaga relawan*", dur: 3.0 },
    { pakai: "info", kamera: [1000, 1000, 0.75], tanpaTeks: true, teks: "", dur: 2.8 },
  ],
};
