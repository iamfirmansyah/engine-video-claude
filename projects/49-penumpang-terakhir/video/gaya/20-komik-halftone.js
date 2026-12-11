// 20 · Komik Halftone (contoh: Bu RT vs Bang Udin penjual martabak) — panel komik pop-art: tokoh BADAN PENUH bergaris tebal dengan titik halftone di kulit,
// latar dinding papan + meja kuning bertitik, balon kata kapital bergerigi, SFX besar (BRAK! SRENG! GLEK!), panel miring,
// sinar merah-kuning untuk momen besar. Tokoh: juri() (rambut belah, kacamata, kumis, rompi biru, dasi kupu-kupu)
// dan koki() (bandana bertitik bersimpul, hidung bulat, celemek kuning). Titik kaki (0,0), tinggi ±760 (lib/insan.js).
import { h, kanvas, kata, masuk, goyang } from "../lib/core.js";
import { pasangDefs, defs, butir } from "../lib/tekstur.js";
import { insan, bicaraI, kedipI, ayunI, jalanI } from "../lib/insan.js";

export const info = {
  nama: "Komik Halftone",
  palet: { kuning: "#F2C230", kuning2: "#E8A21C", merah: "#D63A2E", biru: "#2B5BA8", biru2: "#1E3F7A", krem: "#F3EEDC", tinta: "#111111", kulit: "#F7D9C4" },
  font: ["Bangers (SFX 150px)", "Comic Neue Bold kapital (balon 40px)"],
  catatan: "Tokoh badan penuh: juri(o) & koki(o) = insan() bergaya komik; o.pose (berdiri|tunjuk|tunjukDepan|lambai|angkat|kaget|pinggang|silang|pegang|bawa), o.eks (senyum|tawa|marah|kaget|takut|serius), o.bendaN/bendaK = SENDOK|SPATULA|PIALA|WAJAN.",
};
const P = info.palet;
const T = `stroke="${P.tinta}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;

export function setup(ctx) {
  pasangDefs(ctx);
  defs(ctx, `<pattern id="ht-kuning" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="14" height="14" fill="${P.kuning}"/><circle cx="7" cy="7" r="3.6" fill="${P.kuning2}"/></pattern>
  <pattern id="ht-biru" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="13" height="13" fill="#DCE6F2"/><circle cx="6.5" cy="6.5" r="3.4" fill="#5B86C8"/></pattern>
  <pattern id="ht-birutua" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="12" height="12" fill="${P.biru}"/><circle cx="6" cy="6" r="3" fill="${P.biru2}"/></pattern>
  <pattern id="ht-kulit" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="9" height="9" fill="${P.kulit}"/><circle cx="4.5" cy="4.5" r="1.7" fill="#E0614E" opacity=".75"/></pattern>
  <pattern id="ht-pipi" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2.6" fill="${P.merah}"/></pattern>
  <pattern id="ht-dinding" width="110" height="20" patternUnits="userSpaceOnUse"><rect width="110" height="20" fill="${P.krem}"/><path d="M108 0 V20" stroke="#CFC7AE" stroke-width="3"/><circle cx="30" cy="10" r="2" fill="#D6CFB8"/><circle cx="70" cy="4" r="2" fill="#D6CFB8"/></pattern>
  <pattern id="ht-merah" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="12" height="12" fill="${P.merah}"/><circle cx="6" cy="6" r="2.6" fill="#A8261C"/></pattern>`);
  ctx.lapis("kertas", 0, `background:${P.krem}`);
  ctx.balonL = ctx.lapis("balon", 55);
  butir(ctx, { opacity: 0.14 });
}
// Balon kata bergerigi (a.balon=[x,y] pusat, a.ekor=[dx,dy]) atau bulat (a.bulat) — teks kapital.
export function teks(ctx, a) {
  const [x, y] = a.balon || [540, 380], w = a.lebarBalon || 560;
  const b = h("div", { style: `position:absolute;left:${x - w / 2}px;top:${y - 110}px;width:${w}px;height:220px` }, ctx.balonL);
  const [ex, ey] = a.ekor || [0, 1];
  const gerigi = !a.bulat;
  let d = ""; const n = 22; for (let i = 0; i <= n; i++) { const t = (i / n) * Math.PI * 2, r = gerigi && i % 2 ? 1.12 : 1; d += `${i ? "L" : "M"}${(w / 2 + Math.cos(t) * (w / 2 - 14) * r).toFixed(1)} ${(110 + Math.sin(t) * 96 * r).toFixed(1)}`; }
  const sv = h("svg", { width: w, height: 320, style: "position:absolute;left:0;top:0;overflow:visible" }, b);
  sv.innerHTML = `<path d="M${w / 2 + ex * 60 - 34} ${ey > 0 ? 190 : 30} L${w / 2 + ex * 170} ${ey > 0 ? 300 : -90} L${w / 2 + ex * 60 + 30} ${ey > 0 ? 190 : 30}Z" fill="#fff" ${T}/>${gerigi ? `<path d="${d}Z" fill="#fff" ${T}/>` : `<ellipse cx="${w / 2}" cy="110" rx="${w / 2 - 14}" ry="96" fill="#fff" ${T}/>`}`;
  const kot = h("div", { style: `position:absolute;left:40px;right:40px;top:0;height:220px;display:flex;align-items:center;justify-content:center` }, b);
  const k = h("div", { style: `text-align:center;font:700 ${a.ukuranBalon || 40}px/1.12 'Comic Neue';text-transform:uppercase;color:${P.tinta}` }, kot);
  ctx.tl.fromTo(b, { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "back.out(3)", immediateRender: false }, a.t0 + 0.1);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(k, a, ctx.tl, { mode: "muncul", sorot: P.merah });
}

// ---------- primitif ----------
export function panelSvg(x, y, w, hgt, isi, latar = "url(#ht-biru)", rot = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${rot} ${w / 2} ${hgt / 2})"><g class="pn"><svg width="${w}" height="${hgt}" viewBox="0 0 ${w} ${hgt}" overflow="hidden"><rect width="${w}" height="${hgt}" fill="${latar}"/>${isi}</svg><rect width="${w}" height="${hgt}" fill="none" stroke="${P.tinta}" stroke-width="10"/></g></g>`;
}
export function sinar(cx, cy, n = 18, w = 2200, warna = P.merah, latar = P.kuning) {
  let s = `<rect x="-2000" y="-2000" width="4000" height="4000" fill="${latar}"/>`;
  for (let i = 0; i < n; i++) { const a1 = (i * 2 * Math.PI) / n, a2 = a1 + Math.PI / n; s += `<path d="M${cx} ${cy} L${cx + Math.cos(a1) * w} ${cy + Math.sin(a1) * w} L${cx + Math.cos(a2) * w} ${cy + Math.sin(a2) * w}Z" fill="${warna}"/>`; }
  return s;
}
export function sfx(parent, teks, { x = 540, y = 900, ukuran = 150, warna = P.kuning, rot = -8 } = {}) {
  return h("div", { style: `position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-50%) rotate(${rot}deg);font:400 ${ukuran}px Bangers;color:${warna};-webkit-text-stroke:9px ${P.tinta};paint-order:stroke fill;text-shadow:10px 10px 0 ${P.tinta};letter-spacing:.03em;white-space:nowrap`, text: teks }, parent);
}
// Latar warung: dinding papan + papan nama + meja kuning halftone (lebar w, meja mulai y).
export function warung(w = 1000, mejaY = 700, nama = "MARTABAK BANG UDIN", sub = "MANIS · TELUR · TIPKER") {
  return `<rect width="${w}" height="${mejaY}" fill="url(#ht-dinding)"/><g transform="translate(${w / 2 - 260} 50) rotate(-2)"><rect width="520" height="130" fill="${P.kuning}" ${T}/><rect width="520" height="130" fill="url(#ht-kuning)" opacity=".5"/><text x="260" y="66" font-family="Bangers" font-size="54" fill="${P.merah}" text-anchor="middle" stroke="${P.tinta}" stroke-width="2">${nama}</text><text x="260" y="108" font-family="Bangers" font-size="32" fill="${P.tinta}" text-anchor="middle">${sub}</text><path d="M120 0 V-50 M400 0 V-50" stroke="${P.tinta}" stroke-width="5"/></g>`;
}
export function meja(w = 1000, y = 700, tinggi = 400, menu = true) {
  return `<rect y="${y}" width="${w}" height="${tinggi}" fill="url(#ht-kuning)"/><rect y="${y}" width="${w}" height="34" fill="${P.kuning2}" ${T}/><path d="M0 ${y + 34} H${w}" ${T}/>${menu ? `<text x="${w / 2}" y="${y + 190}" font-family="Bangers" font-size="92" fill="${P.merah}" text-anchor="middle" stroke="${P.tinta}" stroke-width="4" transform="rotate(-3 ${w / 2} ${y + 190})">MARTABAK</text><text x="${w / 2}" y="${y + 270}" font-family="Bangers" font-size="48" fill="${P.tinta}" text-anchor="middle" transform="rotate(-3 ${w / 2} ${y + 270})">MANIS / TELUR / TEH TARIK</text>` : ""}`;
}
export function mangkuk(x, y, s = 1, isi = "mie") {
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="12" rx="120" ry="22" fill="#000" opacity=".2"/><path d="M-120 -30 Q-110 60 0 66 Q110 60 120 -30Z" fill="#fff" ${T}/><path d="M-104 6 H104" stroke="${P.biru}" stroke-width="8"/><path d="M-70 32 l12 -12 l12 12 l12 -12 l12 12 l12 -12 l12 12 l12 -12 l12 12 l12 -12 l12 12" stroke="${P.merah}" stroke-width="5" fill="none"/>
  <ellipse cx="0" cy="-30" rx="120" ry="30" fill="#fff" ${T}/><ellipse cx="0" cy="-30" rx="104" ry="22" fill="${isi === "mie" ? "#F2C46A" : "#C9A06A"}"/>${isi === "mie" ? `<path d="M-80 -34 q20 -14 40 0 t40 0 t40 0 t40 0 M-70 -22 q20 -12 40 0 t40 0 t40 0" stroke="#D9A040" stroke-width="5" fill="none"/><path d="M-30 -48 q30 -12 60 0 l-8 18 q-24 -8 -44 0z" fill="#B8642A" stroke="${P.tinta}" stroke-width="3"/><circle cx="56" cy="-34" r="12" fill="#4F9A4A" stroke="${P.tinta}" stroke-width="3"/>` : ""}</g>`;
}
// ---------- tokoh (badan penuh, lib/insan.js) ----------
const KOMIK = { garis: P.tinta, tebal: 7, kulit: P.kulit, isiKulit: "url(#ht-kulit)", mata: "bulat", hidung: "besar", kepala: 1.45, opBayang: 0.1 };
export function piringMartabak(x, y, s = 1) {
  const potong = [[-70, -40], [-20, -44], [30, -40], [-46, -20], [6, -22], [54, -18]].map(([px, py], i) => `<g transform="translate(${px} ${py})"><path d="M-26 6 L-22 -14 L22 -14 L26 6Z" fill="#D9963E" stroke="${P.tinta}" stroke-width="4"/><path d="M-22 -8 H22" stroke="${i % 2 ? "#F2D36A" : "#5A2E14"}" stroke-width="6"/><path d="M-22 -14 H22" stroke="#8A4E1E" stroke-width="3"/>${i % 2 ? "" : `<circle cx="-8" cy="-17" r="2.5" fill="#3A1A0A"/><circle cx="8" cy="-18" r="2.5" fill="#3A1A0A"/>`}</g>`).join("");
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="10" rx="130" ry="24" fill="#000" opacity=".2"/><ellipse cx="0" cy="-10" rx="130" ry="36" fill="#fff" ${T}/><ellipse cx="0" cy="-12" rx="104" ry="24" fill="none" stroke="${P.biru}" stroke-width="5"/>${potong}</g>`;
}
export function mejaKecil(x, y, s = 1, isi = "") {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-170 0 L-150 300 M170 0 L150 300 M-120 0 L-110 260 M120 0 L110 260" stroke="${P.tinta}" stroke-width="16" stroke-linecap="round"/><rect x="-200" y="-24" width="400" height="40" fill="url(#ht-kuning)" ${T}/><rect x="-200" y="-24" width="400" height="14" fill="${P.kuning2}"/>${isi}</g>`;
}
export function lantai(y = 1180, w = 1020, hgt = 700) {
  let d = ""; for (let i = 0; i < 9; i++) d += `<path d="M${-200 + i * 180} ${y + hgt} L${w / 2 + (i - 4) * 60} ${y}" stroke="${P.tinta}" stroke-width="4" opacity=".5"/>`;
  for (let j = 1; j < 6; j++) d += `<path d="M0 ${y + j * j * 22} H${w}" stroke="${P.tinta}" stroke-width="4" opacity=".5"/>`;
  return `<rect y="${y}" width="${w}" height="${hgt}" fill="url(#ht-biru)"/>${d}<path d="M0 ${y} H${w}" ${T}/>`;
}
const SENDOK = `<g transform="rotate(-20)"><path d="M0 0 V-150" stroke="#9AA3AD" stroke-width="12" stroke-linecap="round"/><path d="M0 0 V-150" stroke="${P.tinta}" stroke-width="3" opacity=".5"/><ellipse cx="0" cy="-170" rx="22" ry="32" fill="#C9D1D8" ${T}/></g>`;
const SPATULA = `<g transform="rotate(10)"><path d="M0 0 V-170" stroke="${P.merah}" stroke-width="16" stroke-linecap="round"/><rect x="-36" y="-260" width="72" height="90" rx="6" fill="#C9D1D8" ${T}/>${[0, 1, 2].map((i) => `<path d="M${-18 + i * 18} -250 v70" stroke="${P.tinta}" stroke-width="4"/>`).join("")}</g>`;
const PIALA = `<g transform="translate(0 -60) rotate(-4)"><rect x="-90" y="-120" width="180" height="130" fill="#F3EEDC" stroke="${P.tinta}" stroke-width="7"/><rect x="-78" y="-108" width="156" height="106" fill="none" stroke="${P.kuning2}" stroke-width="4"/><text x="0" y="-74" font-family="Bangers" font-size="26" text-anchor="middle" fill="${P.merah}">PIAGAM</text><text x="0" y="-44" font-family="Bangers" font-size="22" text-anchor="middle" fill="${P.tinta}">TERENAK</text><text x="0" y="-18" font-family="Bangers" font-size="22" text-anchor="middle" fill="${P.tinta}">SE-RT 05</text><circle cx="62" cy="-10" r="18" fill="${P.merah}" stroke="${P.tinta}" stroke-width="4"/></g>`;

// Bu RT (pelanggan rewel): jilbab merah halftone, kacamata bulat, kebaya biru halftone, kain batik, tas jinjing.
export function juri(o = {}) {
  return insan({ ...KOMIK, rambut: "jilbab", warnaRambut: "url(#ht-merah)", kacamata: "bulat", baju: "kebaya", warnaBaju: "url(#ht-birutua)", warnaBaju2: "#F3EEDC", rok: "#6A3A22", rokPanjang: "kaki", batik: true, sepatu: "sandal", warnaSepatu: P.merah, eks: "marah", ...o });
}
// Bang Udin (penjual martabak): topi merah, kumis, kaos kuning bergaris, celemek halftone, sandal.
export function koki(o = {}) {
  return insan({ ...KOMIK, rambut: "pendek", topi: "topi", warnaTopi: P.merah, kumis: true, baju: "kaos", warnaBaju: P.kuning, warnaBaju2: "#fff", motif: "garis", celemek: "url(#ht-biru)", celana: "#3A3A44", sepatu: "sandal", warnaSepatu: "#2B5BA8", eks: "kaget", ...o });
}
export const buRT = juri, bangUdin = koki;
const KERINGAT = (x, y) => `<path class="kr" d="M${x} ${y} q-16 30 0 42 q16 -12 0 -42z" fill="#9FD3F2" ${T}/>`;
const WAJAN = `<g transform="rotate(-8)"><path d="M0 0 H110" stroke="${P.tinta}" stroke-width="14" stroke-linecap="round"/><ellipse cx="220" cy="0" rx="120" ry="34" fill="#3A3A44" ${T}/><ellipse cx="220" cy="-6" rx="96" ry="22" fill="#D9963E"/>${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${170 + i * 20}" cy="${-8 + (i % 2) * 6}" r="5" fill="${i % 2 ? "#F2D36A" : "#5A2E14"}"/>`).join("")}</g>`;
export const adegan = {
  // Pembuka lebar: warung, juri menggebrak meja (BRAK!), koki kaget mengangkat spatula, mangkuk di meja.
dua(ctx, a, g) {
    const s = kanvas(g);
    const J = { eks: "marah", pose: "tunjukDepan", hadap: 0.6 }, K = { eks: "kaget", pose: "kaget", hadap: -0.6, bendaN: SPATULA };
    s.innerHTML = `${panelSvg(30, 110, 1020, 1700, `${warung(1020, 1180)}${lantai(1180, 1020, 520)}${mejaKecil(520, 1250, 1, piringMartabak(0, -30, 0.75))}<g transform="translate(250 1640) scale(1.22)"><g class="j">${juri(J)}</g></g><g transform="translate(750 1660) scale(1.12)"><g class="k">${koki(K)}${KERINGAT(70, -880)}</g></g>`, P.krem)}`;
    const tl = ctx.tl;
    tl.fromTo(s.querySelector(".pn"), { scale: 1.08 }, { scale: 1, transformOrigin: "50% 50%", duration: 0.5, ease: "power3.out", immediateRender: false }, a.t0);
    bicaraI(tl, s.querySelector(".j"), a.t0 + 0.1, a.t1 - 0.3, { ...KOMIK, ...J });
    const f = sfx(g, "BRAK!", { x: 560, y: 1420, ukuran: 170 });
    masuk(tl, f, a.t0 + 0.9, "cap", { rot: -10 });
    goyang(tl, g, a.t0 + 0.9, 22);
    tl.fromTo(s.querySelector(".k"), { y: 0 }, { y: -40, duration: 0.12, yoyo: true, repeat: 1, immediateRender: false }, a.t0 + 0.95);
  },
  // Tiga panel: juri mengacungkan sendok (atas kiri), koki gugup berkeringat (atas kanan), koki mengulang di wajan (bawah, SRENG!).
  tiga(ctx, a, g) {
    const s = kanvas(g);
    const api = [...Array(7)].map((_, i) => `<path class="api" d="M${560 + i * 34} 560 q-14 -40 0 -70 q14 30 0 70z" fill="${i % 2 ? P.kuning : P.merah}" stroke="${P.tinta}" stroke-width="3"/>`).join("");
    const K2 = { eks: "senyum", sudut: { lk: [14, -60], ln: [-60, 30], kk: [4, 0], kn: [-4, 0] }, tanganN: "pegang", bendaN: `<g transform="rotate(-30)">${WAJAN}</g>`, hadap: 0.6 };
    s.innerHTML = `${panelSvg(30, 110, 520, 760, `${lantai(560, 520, 200)}<g transform="translate(260 730) scale(.78)">${juri({ eks: "marah", pose: "lambai", tanganN: "pegang", bendaN: SENDOK, hadap: 0.3 })}</g>`, "url(#ht-biru)", -1.5)}
      ${panelSvg(530, 110, 520, 760, `${lantai(560, 520, 200)}<g transform="translate(260 730) scale(.78)">${koki({ eks: "takut", pose: "doa" })}${KERINGAT(70, -870)}${KERINGAT(-80, -840)}</g>`, "url(#ht-dinding)", 1.5)}
      ${panelSvg(30, 900, 1020, 900, `${warung(1020, 520, "MARTABAK BANG UDIN", "LOYANG KETIGA")}${lantai(520, 1020, 380)}<g transform="translate(560 640)"><rect x="-10" y="-80" width="380" height="260" fill="#9AA3AD" ${T}/><rect x="10" y="-60" width="340" height="40" fill="#5A626C" ${T}/>${api}</g><g transform="translate(330 880) scale(.95)"><g class="k2">${koki(K2)}</g></g>`, P.krem)}`;
    const tl = ctx.tl, pn = s.querySelectorAll(".pn");
    pn.forEach((p, i) => tl.fromTo(p, { opacity: 0, x: i === 1 ? 60 : 0, y: i === 2 ? 80 : 0 }, { opacity: 1, x: 0, y: 0, duration: 0.25, ease: "power3.out", immediateRender: false }, a.t0 + i * 0.3));
    s.querySelectorAll(".api").forEach((e, i) => { for (let t = a.t0; t < a.t1; t += 0.16) tl.to(e, { scaleY: (i + Math.round(t * 10)) % 2 ? 1.3 : 0.8, transformOrigin: "50% 100%", duration: 0.08 }, t); });
    ayunI(tl, s.querySelector(".k2"), "n", a.t0 + 0.6, a.t1, { ...KOMIK, ...K2 }, { amp: 10, per: 0.2, bagian: "lengan" });
    masuk(tl, sfx(g, "CESSS!", { x: 760, y: 1250, ukuran: 150, warna: P.kuning, rot: -6 }), a.t0 + 1.0, "cap", { rot: -6 });
  },
  // Juri duduk di bangku: mangkuk di tangan kiri, sendok ke mulut, mengunyah; latar biru tua bergaris fokus.
  closeup(ctx, a, g) {
    const s = kanvas(g);
    const J = { eks: "senyum", duduk: true, sudut: { lk: [14, -92], ln: [-14, 150] }, tanganK: "pegang", tanganN: "pegang", bendaK: `<g transform="translate(40 -10)">${piringMartabak(0, 0, 0.55)}</g>`, bendaN: `<g transform="rotate(-4) translate(0 20)">${SENDOK}</g>` };
    s.innerHTML = `${panelSvg(30, 110, 1020, 1700, `<rect width="1020" height="1700" fill="url(#ht-birutua)"/>${[...Array(28)].map((_, i) => `<path d="M510 760 L${510 + Math.cos(i / 4.4) * 1600} ${760 + Math.sin(i / 4.4) * 1600}" stroke="#fff" stroke-width="4" opacity=".18"/>`).join("")}<g transform="translate(510 1420)"><rect x="-150" y="0" width="300" height="34" rx="10" fill="#8B553C" ${T}/><path d="M-120 34 L-130 220 M120 34 L130 220 M0 34 V220" stroke="${P.tinta}" stroke-width="16"/></g><g transform="translate(510 1650) scale(1.55)"><g class="j">${juri(J)}</g></g>`, P.biru)}`;
    const tl = ctx.tl, j = s.querySelector(".j");
    tl.fromTo(s.querySelector(".pn"), { scale: 1.12 }, { scale: 1, transformOrigin: "50% 50%", duration: a.dur, ease: "power2.out", immediateRender: false }, a.t0);
    bicaraI(tl, j, a.t0 + 0.3, a.t1, { ...KOMIK, ...J });
    ayunI(tl, j, "n", a.t0 + 0.2, a.t1, { ...KOMIK, ...J }, { amp: 8, per: 0.3, bagian: "hasta" });
    masuk(tl, sfx(g, "NYAM...", { x: 330, y: 420, ukuran: 120, warna: "#fff", rot: -4 }), a.t0 + 0.4, "cap", { rot: -4 });
  },
  juara(ctx, a, g) {
    const s = kanvas(g);
    const J = { eks: "tawa", pose: "lambai", tanganN: "pegang", bendaN: PIALA, hadap: 0.3 }, K = { eks: "kaget", pose: "kaget", hadap: -0.4 };
    s.innerHTML = `${panelSvg(30, 110, 1020, 1700, `<g class="sn">${sinar(510, 640)}</g>${lantai(1320, 1020, 380)}<g transform="translate(320 1620) scale(1.2)"><g class="j">${juri(J)}</g></g><g transform="translate(780 1640) scale(1.12)"><g class="k">${koki(K)}${KERINGAT(70, -880)}</g></g>`, P.kuning)}`;
    const tl = ctx.tl;
    tl.fromTo(s.querySelector(".sn"), { rotation: 0 }, { rotation: 20, svgOrigin: "510 640", duration: a.dur, ease: "none", immediateRender: false }, a.t0);
    ayunI(tl, s.querySelector(".j"), "n", a.t0 + 0.3, a.t1, { ...KOMIK, ...J }, { amp: 8, per: 0.35, bagian: "lengan" });
    masuk(tl, sfx(g, "LANGGANAN!", { x: 540, y: 330, ukuran: 210 }), a.t0 + 0.2, "cap");
  },
    cta(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = panelSvg(30, 110, 1020, 1700, `${sinar(510, 760, 16, 2200, "#F7D774", P.kuning)}${lantai(1500, 1020, 200)}<g transform="translate(510 1700) scale(1.05)">${koki({ eks: "tawa", pose: "angkat" })}</g>`, P.kuning);
    const k = h("div", { style: `position:absolute;top:220px;left:110px;right:110px;background:#fff;border:8px solid ${P.tinta};border-radius:50%;padding:70px 60px;text-align:center;font:700 60px/1.15 'Comic Neue';text-transform:uppercase;color:${P.tinta};box-shadow:12px 12px 0 ${P.tinta}`, html: `Mau bikin video<br>kayak gini?<br><span style="color:${P.merah}">Komen MAU!</span>` }, g);
    masuk(ctx.tl, k, a.t0 + 0.1, "pop");
  },
};
adegan.default = adegan.dua;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "dua", teks: "Ini martabak atau *roti tawar?!*", balon: [560, 420], ekor: [-1, 1], dur: 3.0 },
    { pakai: "tiga", teks: "Siap, Bu. Saya *bikin ulang*!", balon: [760, 1060], ekor: [0.3, 1], lebarBalon: 440, ukuranBalon: 34, dur: 3.0 },
    { pakai: "closeup", teks: "Hmm... *meses-nya*...", balon: [700, 440], lebarBalon: 420, dur: 2.4 },
    { pakai: "juara", teks: "Mulai hari ini, saya *langganan*!", balon: [540, 520], ekor: [-1, 1], dur: 3.0 },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.4 },
  ],
};
