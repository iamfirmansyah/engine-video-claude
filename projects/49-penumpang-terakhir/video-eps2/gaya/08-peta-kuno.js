// 08 · Peta Kuno Perkamen — perkamen bertepi hangus, pulau dengan kontur berlapis, mawar angin, rute merah putus-putus,
// pita judul dua kata berbingkai ganda, kotak teks bawah serif, kamera geser/zoom di atas peta, kartu catatan sobek.
import { h, kanvas, kata, masuk, gambar } from "../lib/core.js";
import { pasangDefs, defs, butir, vinyet, kertas } from "../lib/tekstur.js";
import { MALUKU } from "../lib/bumi.js";

export const info = {
  nama: "Peta Kuno Perkamen",
  palet: { perkamen: "#D9C597", perkamen2: "#E9DBB5", tinta: "#3B2A17", kontur: "#8A6A44", pulau: "#C79A6A", rute: "#B3322A", hangus: "#1D1409" },
  font: ["IM Fell (teks, italic)", "Cinzel 600 (nama wilayah kapital)"],
  catatan: "Peta Maluku–Banda asli (Natural Earth 1:10 jt) 2160×1881 di grup .peta; kamera = tween x/y/scale grup .kam pada tiap adegan (a.kamera = [x, y, skala]); titik nama tempat di MALUKU.titik.",
};
const P = info.palet;

export function setup(ctx) {
  pasangDefs(ctx);
  defs(ctx, `<filter id="hangus"><feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="4" seed="5"/><feColorMatrix type="matrix" values="0 0 0 0 .11  0 0 0 0 .08  0 0 0 0 .03  0 0 0 2.2 -1.1"/></filter>
  <radialGradient id="tepi-hangus" r=".75"><stop offset=".78" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1D1409" stop-opacity=".7"/></radialGradient>
  <pattern id="garis-laut" width="40" height="22" patternUnits="userSpaceOnUse"><path d="M0 11 q10 -6 20 0 t20 0" stroke="${P.kontur}" stroke-width="1.4" fill="none" opacity=".45"/></pattern>`);
  kertas(ctx, { warna: P.perkamen, serat: 0.25, tepi: 0.45 });
  // peta besar yang digerakkan kamera
  const M = ctx.lapis("peta", 5);
  const s = kanvas(M, 1080, 1920);
  s.innerHTML = `<g class="kam"><g class="peta">${petaDunia()}</g></g>`;
  ctx.kam = s.querySelector(".kam");
  // kamera = atribut transform yang ditulis langsung dari proxy (GSAP x/y/scale + svgOrigin pada <g> SVG meleset).
  const cam = { x: 0, y: 0, k: 1 };
  const tulis = () => ctx.kam.setAttribute("transform", `translate(${cam.x} ${cam.y}) scale(${cam.k})`);
  const target = (a) => { const [x, y, k] = a.kamera; return { x: 540 - x * k, y: 900 - y * k, k }; };
  const a0 = ctx.A.find((a) => a.kamera);
  if (a0) { Object.assign(cam, target(a0)); tulis(); }
  ctx.A.forEach((a) => { if (a.kamera && a !== a0) ctx.tl.to(cam, { ...target(a), duration: Math.min(1.4, a.dur * 0.6), ease: "power2.inOut", onUpdate: tulis }, a.t0); });
  // label peta lebar hanya tampil saat kamera jauh (skala < 2); saat zoom dekat label kecil pulau yang dipakai.
  const lb = s.querySelector(".label-lebar");
  if (lb && a0) ctx.tl.set(lb, { opacity: a0.kamera[2] < 2 ? 1 : 0 }, 0);
  ctx.A.forEach((a) => { if (lb && a.kamera && a !== a0) ctx.tl.to(lb, { opacity: a.kamera[2] < 2 ? 1 : 0, duration: 0.4 }, a.t0 + (a.kamera[2] < 2 ? 0.5 : 0)); });
  const T = ctx.lapis("tepi", 40, "pointer-events:none");
  kanvas(T).innerHTML = `<rect width="1080" height="1920" fill="url(#tepi-hangus)"/><rect width="1080" height="1920" filter="url(#hangus)" opacity=".3"/>`;
  ctx.teksL = ctx.lapis("teks", 50);
  h("div", { style: `position:absolute;bottom:160px;left:50%;transform:translateX(-50%);font:600 20px Cinzel;letter-spacing:.3em;color:${P.perkamen2};background:${P.tinta};padding:6px 18px`, text: (ctx.N.merek || "MOTIONSTYLE").toUpperCase() }, ctx.lapis("merek", 60));
  vinyet(ctx, { kuat: 0.4, warna: "40,20,5" });
  butir(ctx, { opacity: 0.12 });
}
// Pita judul (a.pita = "A|B") + kotak teks bawah.
export function teks(ctx, a) {
  const g = h("div", {}, ctx.teksL);
  if (a.pita) {
    const [x, y] = a.pita.split("|");
    const p = h("div", { style: `position:absolute;top:1080px;left:50%;transform:translateX(-50%);white-space:nowrap;background:${P.perkamen2};border:3px solid ${P.tinta};outline:2px solid ${P.tinta};outline-offset:5px;padding:12px 40px;font:600 40px Cinzel;color:${P.rute};letter-spacing:.06em`, html: `${x} <i style="font:italic 400 32px 'IM Fell';color:${P.tinta}">·</i> ${y}` }, g);
    masuk(ctx.tl, p, a.t0 + 0.2, "zoom");
  }
  const b = h("div", { style: `position:absolute;top:1240px;left:50%;transform:translateX(-50%);max-width:820px;background:${P.perkamen2};border:2px solid ${P.kontur};box-shadow:0 6px 14px rgba(0,0,0,.35);padding:16px 34px;text-align:center;font:400 48px/1.2 'IM Fell';color:${P.tinta}` }, g);
  g.style.opacity = 0;
  ctx.tl.set(g, { opacity: 1 }, a.t0);
  ctx.tl.set(g, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "tinta", redup: "rgba(59,42,23,.25)", tinta: P.tinta, sorot: P.rute });
}

// ---------- primitif ----------
// Daratan dengan kontur berlapis (garis tidak ikut membesar saat kamera zoom): path d, jumlah garis kontur.
export function pulau(d, n = 3) {
  const ns = `vector-effect="non-scaling-stroke" stroke-linejoin="round"`;
  let s = "";
  for (let i = n; i >= 1; i--) s += `<path d="${d}" fill="none" stroke="${P.tinta}" stroke-width="${i * 12 + 2}" stroke-opacity=".8" ${ns}/><path d="${d}" fill="none" stroke="${P.perkamen}" stroke-width="${i * 12 - 2}" ${ns}/>`;
  return `<g class="pl">${s}<path d="${d}" fill="${P.pulau}" stroke="${P.tinta}" stroke-width="2.5" ${ns}/></g>`;
}
export function mawarAngin(x, y, r = 90) {
  return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="none" stroke="${P.tinta}" stroke-width="2"/><circle r="${r * 0.8}" fill="none" stroke="${P.tinta}" stroke-width="1"/><path d="M0 ${-r * 1.2} L${r * 0.15} 0 L0 ${r * 1.2} L${-r * 0.15} 0Z" fill="${P.tinta}"/><path d="M${-r * 1.2} 0 L0 ${r * 0.15} L${r * 1.2} 0 L0 ${-r * 0.15}Z" fill="${P.rute}"/><text y="${-r * 1.3}" font-family="Cinzel" font-size="30" text-anchor="middle" fill="${P.tinta}">U</text></g>`;
}
// Peta Maluku–Banda dengan garis pantai asli. Koordinat tempat: MALUKU.titik (ambon, seram, buru, neira, ...).
// Contoh: kisah Rumphius di Ambon — lingkar di Ambon, rute kapal naskah ke barat yang karam.
export function petaDunia() {
  const T = MALUKU.titik, [rx, ry] = T.run, [ax, ay] = T.ambon;
  const label = (k, teks, uk = 64, dx = 0, dy = 0, miring = false) => `<text x="${T[k][0] + dx}" y="${T[k][1] + dy}" font-family="${miring ? "IM Fell" : "Cinzel"}" ${miring ? 'font-style="italic"' : ""} font-size="${uk}" text-anchor="middle" fill="${P.tinta}" letter-spacing="${miring ? 0 : 6}">${teks}</text>`;
  const gunung = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 16 L0 -22 L26 16" stroke="${P.tinta}" stroke-width="3" fill="#B8865A"/><path d="M-8 -10 L0 -22 L6 -12" stroke="${P.tinta}" stroke-width="2" fill="#E9DBB5"/></g>`;
  return `<rect x="-800" y="-800" width="3800" height="3500" fill="url(#garis-laut)"/>
  ${pulau(MALUKU.d)}
  ${[[880, 690], [960, 672], [1040, 690], [400, 740], [455, 760], [700, 210]].map(([x, y]) => gunung(x, y, 1.3)).join("")}
  <g class="label-lebar">${label("seram", "SERAM", 70, 0, 110)}${label("buru", "BURU", 64, 0, 100)}${label("ambon", "Ambon", 44, -10, 60, true)}${label("halmahera", "HALMAHERA", 58, 120, 110)}${label("kei", "KEI", 56, 0, -60)}${label("timor", "TIMOR", 56, 260, -30)}
  <text x="${T.lautBanda[0]}" y="${T.lautBanda[1]}" font-family="IM Fell" font-style="italic" font-size="70" text-anchor="middle" fill="${P.tinta}" opacity=".8">Laut Banda</text>
  <text x="${T.neira[0] + 20}" y="${T.neira[1] - 70}" font-family="Cinzel" font-size="40" text-anchor="middle" fill="${P.tinta}" letter-spacing="4">BANDA</text></g>
  <text x="${T.neira[0] + 4}" y="${T.neira[1] - 9}" font-family="IM Fell" font-style="italic" font-size="7" fill="${P.tinta}">Neira</text>
  <text x="${T.ai[0]}" y="${T.ai[1] - 5}" font-family="IM Fell" font-style="italic" font-size="6" text-anchor="middle" fill="${P.tinta}">Ai</text>
  <g transform="translate(${ax - 230} ${ay - 230})"><circle r="78" fill="#EFE2BE" stroke="${P.tinta}" stroke-width="5"/><circle r="66" fill="none" stroke="${P.tinta}" stroke-width="1.5"/><path d="M-30 30 Q-34 -20 0 -40 Q34 -20 30 30Z" fill="#6E8A4A" stroke="${P.tinta}" stroke-width="3"/><path d="M0 -36 V32 M0 -10 l-18 -12 M0 6 l18 -12 M0 20 l-16 -8" stroke="${P.tinta}" stroke-width="2.5" fill="none"/><text y="64" font-family="IM Fell" font-style="italic" font-size="20" text-anchor="middle" fill="${P.tinta}">herbarium</text></g>
  <path class="rute" d="M${ax} ${ay} C620 900 420 1060 260 1180 C120 1290 -40 1360 -200 1420" stroke="${P.rute}" stroke-width="5" stroke-dasharray="16 12" fill="none" vector-effect="non-scaling-stroke"/><g class="karam" transform="translate(150 1270)"><path d="M-40 -40 L40 40 M40 -40 L-40 40" stroke="${P.rute}" stroke-width="12" stroke-linecap="round"/><text y="86" font-family="IM Fell" font-style="italic" font-size="44" text-anchor="middle" fill="${P.rute}">karam, 1692</text></g>
  <g class="kapal" transform="translate(430 1080)"><path d="M-40 0 h80 l-14 24 h-52z" fill="${P.tinta}"/><path d="M0 0 V-70 L40 -16Z" fill="${P.perkamen2}" stroke="${P.tinta}" stroke-width="3"/></g>
  <circle class="lingkar" cx="${ax}" cy="${ay}" r="22" fill="none" stroke="${P.rute}" stroke-width="4" vector-effect="non-scaling-stroke"/>${mawarAngin(1800, 1560, 110)}`;
}

export const adegan = {
  pulau(ctx, a, g) {
    const s = ctx.root.querySelector(".peta");
    gambar(ctx.tl, s.querySelector(".lingkar"), a.t0 + 0.6, 0.9);
  },
  rute(ctx, a, g) {
    const s = ctx.root.querySelector(".peta");
    gambar(ctx.tl, s.querySelector(".rute"), a.t0 + 0.3, 1.6, "none");
  },
  catatan(ctx, a, g) {
    const k = h("div", { style: `position:absolute;top:520px;right:110px;width:340px;background:${P.perkamen2};padding:24px;transform:rotate(6deg);box-shadow:0 10px 20px rgba(0,0,0,.4);filter:url(#robek);font:italic 400 34px 'IM Fell';color:${P.tinta};text-align:center`, html: a.catatanHtml || `Didikte, bukan ditulis<svg width="220" height="200" viewBox="0 0 220 200"><path d="M110 180 Q60 120 80 40 Q110 10 140 40 Q160 120 110 180Z" fill="#8FA86A" stroke="${P.tinta}" stroke-width="3"/><path d="M110 176 V30 M110 70 l-22 -14 M110 100 l24 -16 M110 130 l-20 -12" stroke="${P.tinta}" stroke-width="2.5" fill="none"/><path d="M30 186 H190" stroke="${P.tinta}" stroke-width="3"/></svg><div style="font-size:24px">1.200 tumbuhan, 6 jilid</div>` }, g);
    masuk(ctx.tl, k, a.t0 + 0.3, "kanan", { dur: 0.6 });
  },
  default(ctx, a, g) {},
};

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "pulau", kamera: [MALUKU.titik.ambon[0] + 10, MALUKU.titik.ambon[1] + 30, 4], pita: "AMBON|1670", teks: "Di Ambon, seorang pencatat tumbuhan *mendadak buta*.", dur: 3.4 },
    { pakai: "rute", kamera: [700, 1050, 0.62], teks: "Naskahnya dikirim ke Belanda... *kapalnya karam*.", dur: 3.4 },
    { pakai: "catatan", kamera: [MALUKU.titik.ambon[0] - 60, MALUKU.titik.ambon[1] + 60, 2.6], pita: "TULIS|ULANG", teks: "Ia mendiktekan semuanya *dari awal*.", dur: 3.4 },
  ],
};
