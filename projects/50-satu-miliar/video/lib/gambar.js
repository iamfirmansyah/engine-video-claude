// Primitif ilustrasi bersama: tangan pemegang alat, gambar-garis + tangan mengikuti, orang lidi, ikon umum.
import { h, kanvas } from "./core.js";

// Tangan memegang alat, ujung alat di titik (0,0) koordinat grup. alat: spidol | kapur | pensil | canting | jari
// Lengan menjulur ke kanan-bawah (masuk dari pojok kanan bawah frame).
export function tangan({ alat = "spidol", kulit = "#F2C9A0", lengan = "#2C3E66", warnaAlat = "#222", skala = 1 } = {}) {
  const alatSvg = {
    spidol: `<rect x="-8" y="-6" width="16" height="120" rx="6" fill="${warnaAlat}" transform="rotate(-35)"/><rect x="-6" y="-14" width="12" height="18" rx="3" fill="#888" transform="rotate(-35)"/>`,
    kapur: `<rect x="-9" y="-4" width="18" height="70" rx="5" fill="${warnaAlat === "#222" ? "#F4F1E6" : warnaAlat}" transform="rotate(-35)"/>`,
    pensil: `<g transform="rotate(-35)"><path d="M0 -6 L-7 12 H7Z" fill="#E8C9A0"/><path d="M0 -6 L-2.5 0 H2.5Z" fill="#333"/><rect x="-7" y="12" width="14" height="110" fill="#F2C230"/></g>`,
    canting: `<g transform="rotate(-35)"><path d="M0 0 L-3 18 H3Z" fill="#B8862E"/><ellipse cx="0" cy="26" rx="14" ry="10" fill="#C9973A"/><rect x="-4" y="32" width="8" height="120" fill="#7A5130"/></g>`,
    jari: ``,
  }[alat];
  return `<g class="tangan" transform="scale(${skala})">${alatSvg}
    <path d="M60 60 C110 90 190 170 360 330 L440 250 C300 120 210 50 140 20Z" fill="${lengan}"/>
    <path d="M30 34 C46 10 86 6 116 22 C142 36 150 70 132 92 C112 116 70 112 46 96 C28 84 20 56 30 34Z" fill="${kulit}"/>
    <path d="M${alat === "jari" ? "-6 -4" : "18 22"} C${alat === "jari" ? "10 -10 30 0 40 20" : "30 14 44 18 50 30"}" stroke="${kulit}" stroke-width="20" stroke-linecap="round" fill="none"/>
    <path d="M44 40 C60 44 74 52 80 62" stroke="#00000022" stroke-width="3" fill="none"/>
    <path d="M60 60 C110 90 190 170 360 330 L384 306 C236 168 154 92 92 48Z" fill="#000" opacity=".2"/><path d="M52 54 L94 18 L124 46 L84 84Z" fill="#fff" opacity=".12"/>
    <path d="M46 96 C70 112 112 116 132 92 C122 104 84 106 52 88Z" fill="#000" opacity=".16"/><ellipse cx="84" cy="32" rx="26" ry="11" fill="#fff" opacity=".35"/>
    <path d="M70 70 q8 4 14 0 M92 74 q8 4 14 0" stroke="#000" stroke-opacity=".18" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`;
}
// Gambar path dengan stroke-dash; tangan (elemen grup pembungkus TANPA atribut transform) mengikuti ujung garis.
// paths: array elemen SVG geometri. tanganEl: <g> yang berisi markup tangan(). Kembalikan waktu selesai.
export function gambarDenganTangan(tl, paths, tanganEl, t, { dur = 0.8, jeda = 0.1, masuk = 0.35, keluar = true } = {}) {
  const els = [...paths];
  let w = t;
  // titik path -> koordinat induk tangan (path boleh punya transform sendiri).
  const peta = (e, p) => { const m = tanganEl.parentNode.getCTM().inverse().multiply(e.getCTM()); return new DOMPoint(p.x, p.y).matrixTransform(m); };
  if (els.length && tanganEl) {
    const p0 = peta(els[0], els[0].getPointAtLength(0));
    tl.fromTo(tanganEl, { x: 900, y: 900 }, { x: p0.x, y: p0.y, duration: masuk, ease: "power2.out", immediateRender: false }, t - masuk);
  }
  els.forEach((e) => {
    const L = Math.ceil(e.getTotalLength()) + 2;
    const d = e.dataset.dur ? +e.dataset.dur : dur;
    tl.set(e, { strokeDasharray: L, strokeDashoffset: L }, 0);
    tl.to(e, { strokeDashoffset: 0, duration: d, ease: "none" }, w);
    if (tanganEl) {
      const pr = { k: 0 };
      tl.fromTo(pr, { k: 0 }, { k: 1, duration: d, ease: "none", immediateRender: false, onUpdate: () => { const p = peta(e, e.getPointAtLength(pr.k * (L - 2))); window.gsap.set(tanganEl, { x: p.x, y: p.y }); } }, w);
    }
    w += d + jeda;
  });
  if (tanganEl && keluar) tl.to(tanganEl, { x: 1150, y: 1500, duration: 0.45, ease: "power2.in" }, w);
  return w;
}
// Orang lidi kepala bulat (gaya papan tulis). Titik kaki di (0,0).
export function orangLidi({ warna = "#1E1E1E", tebal = 6, isi = null, wajah = "senyum", rambut = null } = {}) {
  const st = `stroke="${warna}" stroke-width="${tebal}" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
  const mulut = { senyum: `M-12 -186 q12 10 24 0`, datar: `M-10 -184 h20`, sedih: `M-12 -180 q12 -10 24 0`, kaget: `M-6 -186 a6 7 0 1 0 12 0 a6 7 0 1 0 -12 0` }[wajah];
  return `<g class="lidi">${isi ? `<path d="M-30 -150 h60 v80 h-60z" fill="${isi}" opacity=".55"/>` : ""}
    <path class="gr" d="M0 -160 V-70" ${st}/><path class="gr" d="M0 -70 L-28 0" ${st}/><path class="gr" d="M0 -70 L28 0" ${st}/>
    <path class="gr tangan-k" d="M0 -140 L-40 -100" ${st}/><path class="gr tangan-n" d="M0 -140 L40 -100" ${st}/>
    <circle class="gr" cx="0" cy="-200" r="38" ${st}/>${rambut ? `<path class="gr" d="${rambut}" ${st}/>` : ""}
    <circle cx="-13" cy="-205" r="4" fill="${warna}"/><circle cx="13" cy="-205" r="4" fill="${warna}"/><path class="gr" d="${mulut}" ${st}/></g>`;
}
// Ikon garis umum (untuk papan tulis / kapur / cetak biru). Pusat di (0,0), ukuran ~200.
export const ikon = {
  rumah: (w = "#1E1E1E", t = 6) => `<path class="gr" d="M-100 0 V-110 L0 -190 L100 -110 V0 Z M-30 0 V-70 H30 V0" stroke="${w}" stroke-width="${t}" fill="none" stroke-linejoin="round"/>`,
  celengan: (w = "#1E1E1E", t = 6) => `<path class="gr" d="M-90 -40 C-90 -120 90 -120 95 -40 C100 10 60 30 20 30 H-30 C-70 30 -90 10 -90 -40Z M95 -50 l25 -6 v24 l-24 -4 M-40 30 v24 M40 30 v24 M-10 -100 h30" stroke="${w}" stroke-width="${t}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="55" cy="-55" r="5" fill="${w}"/>`,
  matahari: (w = "#F2C230", t = 6) => `<circle class="gr" r="46" stroke="${w}" stroke-width="${t}" fill="none"/>${[...Array(8)].map((_, i) => { const a = (i * Math.PI) / 4; return `<path class="gr" d="M${Math.cos(a) * 64} ${Math.sin(a) * 64} L${Math.cos(a) * 92} ${Math.sin(a) * 92}" stroke="${w}" stroke-width="${t}" stroke-linecap="round"/>`; }).join("")}`,
  awan: (w = "#1E1E1E", t = 5) => `<path class="gr" d="M-90 20 C-120 20 -120 -30 -85 -32 C-85 -70 -30 -80 -10 -50 C10 -90 80 -80 75 -30 C110 -30 115 20 80 20 Z" stroke="${w}" stroke-width="${t}" fill="none" stroke-linejoin="round"/>`,
  uang: (w = "#1E1E1E", t = 5) => `<rect class="gr" x="-80" y="-40" width="160" height="80" rx="8" stroke="${w}" stroke-width="${t}" fill="none"/><circle class="gr" r="20" stroke="${w}" stroke-width="${t}" fill="none"/>`,
  panah: (w = "#1E1E1E", t = 6, x2 = 200) => `<path class="gr" d="M0 0 Q${x2 / 2} -40 ${x2} 0 M${x2 - 26} -20 L${x2} 0 L${x2 - 30} 14" stroke="${w}" stroke-width="${t}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
};
