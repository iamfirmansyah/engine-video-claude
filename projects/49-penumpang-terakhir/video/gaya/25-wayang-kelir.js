// 25 · Wayang Kelir — wayang kulit bercat (sunggingan emas/merah/hitam) dengan tatahan (baris lubang kecil mengikuti kontur),
// gapit (tongkat tengah berlilit emas) + tuding (tongkat tangan), bayangan kabur di kelir yang diterangi blencong,
// gunungan/kayon pembuka, bingkai panggung merah tua + pelita di atas + gamelan di bawah, subtitle italic emas.
import { h, kanvas, kata, masuk, hidup } from "../lib/core.js";
import { pasangDefs, defs, butir, vinyet } from "../lib/tekstur.js";

export const info = {
  nama: "Wayang Kelir",
  palet: { kelir1: "#F1D9A2", kelir2: "#C39A5A", kelir3: "#5C3E1E", siluet: "#1B1309", emas: "#C99B4F", emas2: "#F0D08A", merah: "#9E2A1C", hitam: "#1E1410", bingkai: "#3A1208", hijau: "#3E5A34" },
  font: ["EB Garamond italic (subtitle 40px, emas)"],
  catatan: "Tokoh = wayangKulit(bentuk, opsi). Bentuk siap: MONYET, KURA, pisang(buah), KANCIL, BUAYA, PETANI, GUNUNGAN. Lengan di g.lengan (sendi = data-bahu) untuk digerakkan. Latar kelir: pohon & awan wayang bertatah, tepian tanah. Contoh cerita: fabel Monyet dan Kura-kura.",
};
const P = info.palet;
let _id = 0;

export function setup(ctx) {
  pasangDefs(ctx);
  defs(ctx, `<filter id="kabur-dekat"><feGaussianBlur stdDeviation="1.2"/></filter><filter id="kabur-jauh"><feGaussianBlur stdDeviation="7"/></filter>
  <filter id="w-bayang" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
  <filter id="w-kabut"><feGaussianBlur stdDeviation="14"/></filter>
  <linearGradient id="w-prada" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6DC8E"/><stop offset=".5" stop-color="#C99B4F"/><stop offset="1" stop-color="#8A6224"/></linearGradient>
  <linearGradient id="w-coklat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C98A46"/><stop offset=".6" stop-color="#8C5626"/><stop offset="1" stop-color="#5A3414"/></linearGradient>
  <linearGradient id="w-hijau" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6E8A4E"/><stop offset="1" stop-color="#2F4426"/></linearGradient>
  <linearGradient id="w-merah" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C2412A"/><stop offset="1" stop-color="#6E1C12"/></linearGradient>
  <pattern id="w-ceplok" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="none"/><path d="M13 4 L17 13 L13 22 L9 13Z" fill="#F0D08A" opacity=".85"/><circle cx="0" cy="0" r="3" fill="#F0D08A" opacity=".7"/><circle cx="26" cy="26" r="3" fill="#F0D08A" opacity=".7"/></pattern>
  <radialGradient id="blencong" cx=".5" cy=".32" r=".75"><stop offset="0" stop-color="#FFF0C4"/><stop offset=".35" stop-color="${P.kelir1}"/><stop offset=".72" stop-color="${P.kelir2}"/><stop offset="1" stop-color="${P.kelir3}"/></radialGradient>`);
  const L = ctx.lapis("kelir", 0, `background:${P.bingkai}`);
  const s = kanvas(L);
  s.innerHTML = `<rect x="40" y="250" width="1000" height="1300" fill="url(#blencong)"/><g class="nyala"><rect x="40" y="250" width="1000" height="1300" fill="#FFE2A0" opacity=".1"/></g>`;
  for (let t = 0; t < ctx.total; t += 0.4) ctx.tl.to(s.querySelector(".nyala"), { opacity: 0.5 + ((t * 7) % 5) / 10, duration: 0.4, ease: "sine.inOut" }, t);
  // latar kelir: bukit berlapis berkabut + rumpun ilalang (siluet lembut, di belakang wayang)
  const L2 = ctx.lapis("latar-kelir", 2);
  kanvas(L2).innerHTML = `<g opacity=".55" filter="url(#w-kabut)"><path d="M40 1080 C200 960 330 1000 460 930 C600 860 760 960 1040 900 V1550 H40Z" fill="#B88E55"/></g>
  <g opacity=".5"><path d="M40 1180 C180 1120 300 1150 420 1100 C560 1040 700 1120 860 1080 C940 1060 1000 1070 1040 1060 V1550 H40Z" fill="#8E6634" filter="url(#kabur-dekat)"/></g>
  ${burung(600, 470)}${burung(760, 560)}${pohonLatar(70, 1480, 1)}${pohonLatar(1010, 1480, -1)}<g class="awan1">${awan(300, 420, 1)}</g><g class="awan2">${awan(820, 360, 0.8)}</g>
  <path d="M40 1420 C160 1400 260 1430 360 1412 C500 1392 640 1424 780 1406 C900 1392 980 1410 1040 1404 V1500 H40Z" fill="#6E4A24"/><path d="M40 1420 C160 1400 260 1430 360 1412 C500 1392 640 1424 780 1406 C900 1392 980 1410 1040 1404" stroke="${P.emas}" stroke-width="4" fill="none"/>${Array.from({ length: 30 }, (_, i) => `<path d="M${50 + i * 33} 1418 l-6 -22 M${56 + i * 33} 1416 l4 -26 M${62 + i * 33} 1418 l10 -18" stroke="#4E6A34" stroke-width="4" stroke-linecap="round"/>`).join("")}`;
  ctx.tl.fromTo(L2.querySelector(".awan1"), { x: 0 }, { x: 120, duration: ctx.total, ease: "none", immediateRender: false }, 0);
  ctx.tl.fromTo(L2.querySelector(".awan2"), { x: 0 }, { x: -90, duration: ctx.total, ease: "none", immediateRender: false }, 0);
  const G = ctx.lapis("gedebog", 30, "pointer-events:none");
  kanvas(G).innerHTML = `<rect x="40" y="1478" width="1000" height="72" fill="#7A8A4A"/><rect x="40" y="1478" width="1000" height="16" fill="#A7B56A"/>${Array.from({ length: 24 }, (_, i) => `<path d="M${50 + i * 42} 1500 v44" stroke="#5E6C36" stroke-width="3" opacity=".7"/>`).join("")}<rect x="40" y="1534" width="1000" height="16" fill="#4E5A2C"/>`;
  // bingkai panggung atas (pelita) & bawah (gamelan)
  const B = ctx.lapis("panggung", 45, "pointer-events:none");
  const sb = kanvas(B);
  let atas = `<rect width="1080" height="250" fill="${P.bingkai}"/><path d="M0 230 H1080" stroke="${P.emas}" stroke-width="6"/><path d="M0 242 H1080" stroke="${P.emas}" stroke-width="2" opacity=".6"/>`;
  for (let i = 0; i < 26; i++) atas += `<path d="M${i * 42} 60 l21 -24 l21 24" stroke="${P.emas}" stroke-width="3" fill="none" opacity=".6"/>`;
  atas += `<g transform="translate(540 196)"><path d="M-70 0 q70 -40 140 0 l-14 18 h-112z" fill="${P.emas}"/><path d="M60 -6 q34 -6 46 -26" stroke="${P.emas}" stroke-width="8" fill="none" stroke-linecap="round"/><path class="api" d="M-90 -4 q-16 -26 0 -56 q16 30 0 56z" fill="#FFB347"/></g>`;
  let bawah = `<rect y="1550" width="1080" height="370" fill="${P.bingkai}"/><path d="M0 1556 H1080" stroke="${P.emas}" stroke-width="6"/><rect y="1700" width="1080" height="220" fill="#2A0C05"/>`;
  for (let i = 0; i < 7; i++) bawah += `<g transform="translate(${90 + i * 150} 1800)"><ellipse rx="56" ry="20" fill="#8A6A2A"/><ellipse rx="40" ry="13" cy="-6" fill="#B08A3A"/><circle r="16" cy="-12" fill="${P.emas2}"/></g>`;
  sb.innerHTML = atas + bawah;
  sb.querySelectorAll(".api").forEach((a, k) => { for (let t = 0; t < ctx.total; t += 0.15) ctx.tl.set(a, { scaleY: 0.85 + ((t * 13 + k) % 3) / 10, transformOrigin: "50% 100%" }, t); });
  ctx.sub = ctx.lapis("sub", 50);
  vinyet(ctx, { kuat: 0.55, warna: "30,10,0" });
  butir(ctx, { opacity: 0.12 });
}
// Awan wayang: gumpalan krem bergaris coklat dengan ceplok titik.
export function awan(x, y, k = 1) {
  const d = "M-120 20 C-150 20 -150 -20 -118 -24 C-120 -60 -70 -70 -50 -46 C-36 -80 20 -84 34 -50 C60 -72 104 -60 100 -26 C136 -26 140 20 110 20Z";
  return `<g transform="translate(${x} ${y}) scale(${k})"><path d="${d}" fill="#F7EBCF" stroke="#3A2410" stroke-width="6"/><path d="${d}" fill="none" stroke="${P.emas}" stroke-width="2" transform="scale(.86)"/>${[[-60, -10], [-20, -30], [20, -10], [60, -16], [-90, 4], [0, 6]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="5" fill="#3A2410" opacity=".8"/>`).join("")}<path d="M-70 4 q20 -14 40 0 M10 -8 q20 -14 40 0" stroke="#3A2410" stroke-width="3" fill="none"/></g>`;
}
// Pohon wayang latar: batang coklat bertatah + tajuk hijau bergerombol berlubang (tatahan).
export function pohonLatar(x, y, arah = 1) {
  const daun = [[0, -620, 120], [-80 * arah, -540, 90], [70 * arah, -520, 96], [-20 * arah, -720, 80]];
  return `<g transform="translate(${x} ${y})"><path d="M-22 0 C-16 -200 -30 -360 -6 -520 L14 -520 C24 -360 18 -200 26 0Z" fill="#5A3414" stroke="#2A1608" stroke-width="5"/>${[...Array(10)].map((_, i) => `<circle cx="${(i % 2 ? 4 : -4)}" cy="${-40 - i * 46}" r="3.5" fill="#F0D08A" opacity=".7"/>`).join("")}${daun.map(([dx, dy, r]) => `<circle cx="${dx}" cy="${dy}" r="${r}" fill="url(#w-hijau)" stroke="#1E2A14" stroke-width="5"/>${[...Array(9)].map((_, i) => `<circle cx="${dx + Math.cos(i * 0.7) * r * 0.55}" cy="${dy + Math.sin(i * 0.7) * r * 0.55}" r="${6 + (i % 3) * 2}" fill="#1E2A14" opacity=".75"/>`).join("")}<circle cx="${dx}" cy="${dy}" r="${r * 0.82}" fill="none" stroke="${P.emas2}" stroke-width="2" stroke-dasharray="1 10" stroke-linecap="round"/>`).join("")}</g>`;
}
export function burung(x, y) {
  return `<g transform="translate(${x} ${y})" filter="url(#kabur-jauh)"><path d="M0 0 q20 -18 40 0 q20 -18 40 0 q-20 6 -40 2 q-20 4 -40 -2z" fill="${P.siluet}" opacity=".6"/></g>`;
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:1590px;left:80px;right:80px;text-align:center;font:italic 500 40px/1.25 'EB Garamond';color:${P.emas2};text-shadow:0 2px 6px #000` }, ctx.sub);
  b.style.opacity = 0;
  ctx.tl.fromTo(b, { opacity: 0 }, { opacity: 1, duration: 0.4, immediateRender: false }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "muncul" });
}

// ---------- primitif wayang kulit ----------
// Tatahan: baris lubang kecil mengikuti kontur di dalam bentuk (salinan garis tepi yang diperkecil, putus-putus bulat).
function tatahan(d, cx, cy, baris = [0.9, 0.78, 0.64]) {
  return baris.map((k, i) => `<path d="${d}" transform="translate(${cx * (1 - k)} ${cy * (1 - k)}) scale(${k})" fill="none" stroke="#FFF3CF" stroke-width="${3.2 / k}" stroke-dasharray="${0.1 / k} ${(8 + i * 2) / k}" stroke-linecap="round" opacity="${0.9 - i * 0.12}"/>`).join("");
}
// Tokoh wayang kulit. bentuk = { d, cx, cy, isi(id), gapit:[x,y,panjang], lengan? }; arah 1 = menghadap kanan, -1 = kiri.
export function wayangKulit(bentuk, { arah = 1, bayang = true } = {}) {
  const id = "wk" + _id++, { d, cx, cy } = bentuk;
  const [gx, gy, gp] = bentuk.gapit;
  const gapit = `<path d="M${gx} ${gy - 40} C${gx + 4} ${gy + gp * 0.4} ${gx - 6} ${gy + gp * 0.7} ${gx + 2} ${gy + gp}" stroke="#3A2410" stroke-width="9" fill="none" stroke-linecap="round"/>${[0.15, 0.3, 0.45].map((t) => `<path d="M${gx - 7} ${gy + gp * t} l14 -6" stroke="${P.emas}" stroke-width="4"/>`).join("")}`;
  const badan = `<g clip-path="url(#${id}c)">${bentuk.isi(id)}${tatahan(d, cx, cy)}</g><path d="${d}" fill="none" stroke="${P.hitam}" stroke-width="5" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${P.emas2}" stroke-width="1.6" opacity=".9"/>`;
  const lengan = bentuk.lengan ? bentuk.lengan(id) : "";
  const isi = `${gapit}${badan}${lengan}`;
  const sil = `<g fill="${P.siluet}" stroke="${P.siluet}">${bentuk.lengan ? bentuk.lengan(id, true) : ""}<path d="${d}"/><path d="M${gx} ${gy} V${gy + gp}" stroke-width="9"/></g>`;
  return `<g class="wayang" transform="scale(${arah} 1)"><defs><clipPath id="${id}c"><path d="${d}"/></clipPath></defs>
  ${bayang ? `<g class="bayang" transform="translate(${-22 * arah} 16) scale(1.03)" opacity=".38" filter="url(#w-bayang)">${sil}</g>` : ""}<g class="tokoh">${isi}</g></g>`;
}

// Kancil: badan ramping, leher panjang, moncong runcing, telinga tegak, kaki kurus.
export const KANCIL = {
  d: "M-142 -22 C-150 -62 -118 -96 -60 -100 C-10 -104 40 -100 68 -122 C84 -150 94 -186 110 -206 C116 -214 126 -214 130 -206 L134 -232 L146 -230 L142 -202 C150 -196 160 -190 172 -188 L204 -184 C210 -181 209 -173 202 -171 L168 -165 C150 -160 140 -150 132 -132 C120 -100 112 -70 112 -40 C112 -20 106 -6 96 4 L104 110 L92 112 L78 14 L60 16 L66 110 L54 112 L42 18 C0 22 -40 22 -80 16 L-74 110 L-86 112 L-100 14 L-112 12 L-104 110 L-116 112 L-128 6 C-140 0 -146 -10 -142 -22Z",
  cx: 20, cy: -50, gapit: [-10, -60, 640],
  isi: () => `<rect x="-200" y="-260" width="420" height="400" fill="url(#w-coklat)"/><path d="M-140 -40 C-80 -70 0 -66 100 -60 L110 -40 C20 -46 -70 -46 -140 -20Z" fill="url(#w-prada)"/><path d="M96 -150 C110 -180 120 -196 130 -200 L140 -186 C128 -176 116 -150 108 -126Z" fill="url(#w-prada)"/><circle cx="152" cy="-194" r="5" fill="${P.hitam}"/><path d="M-120 -30 C-60 -50 20 -48 90 -40" stroke="${P.merah}" stroke-width="7" fill="none"/>`,
};
// Buaya: badan panjang dengan gerigi di punggung, moncong panjang, kaki pendek.
export const BUAYA = (() => {
  let top = "M-390 6 C-380 -10 -340 -22 -300 -28";
  for (let x = -300; x < 200; x += 34) top += ` L${x + 17} -${48 + ((x / 34) % 2 ? 6 : 0)} L${x + 34} -${30 - (x > 100 ? (x - 100) / 10 : 0)}`;
  const d = `${top} L240 -24 C290 -24 330 -16 352 -6 C362 -2 362 8 352 10 L250 18 L238 34 L206 34 L214 20 L120 26 L110 48 L80 48 L88 28 C0 32 -100 32 -150 26 L-160 48 L-190 48 L-182 24 C-260 22 -340 20 -390 6Z`;
  return { d, cx: 0, cy: 0, gapit: [-40, 10, 560],
    isi: () => `<rect x="-400" y="-80" width="780" height="150" fill="url(#w-hijau)"/><rect x="-400" y="4" width="780" height="40" fill="url(#w-prada)" opacity=".75"/><rect x="-400" y="-60" width="780" height="50" fill="url(#w-ceplok)" opacity=".6"/><circle cx="270" cy="-12" r="6" fill="${P.emas2}"/><path d="M280 4 L350 2" stroke="${P.hitam}" stroke-width="3"/>` };
})();
// Petani (tokoh wayang manusia): caping, hidung runcing, kain mengembang, lengan depan bersendi di g.lengan.
export const PETANI = {
  d: "M-6 -330 C20 -334 38 -320 40 -300 L64 -286 L44 -281 C46 -270 40 -262 30 -258 L28 -244 C40 -236 46 -220 44 -200 L40 -120 C60 -100 74 -60 80 -20 L124 60 L136 150 L106 150 L88 72 L40 4 L12 72 L2 150 L-28 150 L-14 62 L-30 -20 C-34 -60 -30 -100 -24 -120 L-28 -200 C-30 -224 -22 -240 -10 -246 L-14 -262 C-30 -272 -34 -300 -22 -320 Z M-100 -316 L130 -316 L16 -376 Z",
  cx: 10, cy: -120, gapit: [8, -120, 720],
  isi: () => `<rect x="-120" y="-400" width="280" height="560" fill="url(#w-prada)"/><path d="M-40 -340 L40 -300 L40 -250 L-30 -250Z" fill="${P.hitam}"/><rect x="-120" y="-380" width="280" height="70" fill="url(#w-prada)"/><path d="M-36 -122 L44 -122 C64 -80 90 -20 130 70 L140 160 L-40 160 L-30 -20Z" fill="url(#w-merah)"/><path d="M-36 -122 L44 -122 C64 -80 90 -20 130 70 L140 160 L-40 160 L-30 -20Z" fill="url(#w-ceplok)"/><path d="M-30 -126 H46" stroke="${P.emas2}" stroke-width="8"/>`,
  // lengan: bahu (30,-226) -> siku (62,-150) -> tangan (112,-176); tongkat tuding dari tangan ke bawah.
  lengan: (id, sil = false) => sil
    ? `<g class="lengan-sil"><path d="M30 -226 L62 -150 L112 -176" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`
    : `<g class="lengan" data-bahu="30 -226"><path d="M30 -226 L62 -150 L112 -176" stroke="${P.hitam}" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M30 -226 L62 -150 L112 -176" stroke="url(#w-prada)" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="62" cy="-150" r="5" fill="${P.merah}"/><path d="M112 -176 C116 -60 104 120 110 360" stroke="#3A2410" stroke-width="4" fill="none"/></g>`,
};
// Gunungan / kayon: bentuk daun meruncing, pohon hayat simetris, gerbang di bawah.
export const GUNUNGAN = {
  d: "M0 -430 C46 -390 126 -270 176 -130 C204 -50 214 14 204 56 L124 56 L124 120 L-124 120 L-124 56 L-204 56 C-214 14 -204 -50 -176 -130 C-126 -270 -46 -390 0 -430Z",
  cx: 0, cy: -100, gapit: [0, 60, 600],
  isi: () => {
    let cabang = "";
    for (let i = 0; i < 5; i++) { const y = -320 + i * 70, r = 50 + i * 26; cabang += `<path d="M0 ${y} C${r * 0.5} ${y - 30} ${r} ${y - 10} ${r} ${y + 26} C${r * 0.6} ${y + 10} ${r * 0.3} ${y + 14} 0 ${y + 30}" fill="url(#w-prada)"/><path d="M0 ${y} C${-r * 0.5} ${y - 30} ${-r} ${y - 10} ${-r} ${y + 26} C${-r * 0.6} ${y + 10} ${-r * 0.3} ${y + 14} 0 ${y + 30}" fill="url(#w-prada)"/>`; }
    return `<rect x="-220" y="-440" width="440" height="570" fill="url(#w-merah)"/><rect x="-220" y="-440" width="440" height="570" fill="url(#w-ceplok)" opacity=".35"/><path d="M-10 60 C-8 -100 -6 -260 0 -380 C6 -260 8 -100 10 60Z" fill="#5A3414"/>${cabang}
    <rect x="-90" y="-10" width="180" height="70" fill="${P.hitam}"/><rect x="-80" y="0" width="70" height="60" fill="url(#w-prada)"/><rect x="10" y="0" width="70" height="60" fill="url(#w-prada)"/><path d="M-110 -10 L0 -60 L110 -10Z" fill="url(#w-prada)"/>
    <rect x="-220" y="56" width="440" height="70" fill="${P.hitam}"/><rect x="-124" y="66" width="248" height="10" fill="${P.emas}"/>`;
  },
};

// Monyet: duduk-condong, kepala bulat bermoncong, ekor melingkar & lengan panjang di g.lengan (sendi bahu 40,-150).
export const MONYET = {
  d: "M64 -262 C100 -262 118 -236 114 -210 C132 -206 142 -192 134 -178 C126 -166 108 -168 100 -164 C94 -152 84 -146 72 -144 C82 -122 86 -98 82 -72 L100 0 L84 4 L62 -58 C38 -48 6 -48 -24 -56 L-34 0 L-50 2 L-46 -70 C-64 -86 -70 -112 -62 -138 C-52 -170 -12 -182 20 -180 C24 -204 36 -260 64 -262Z",
  cx: 20, cy: -120, gapit: [10, -110, 640],
  isi: () => `<rect x="-120" y="-300" width="280" height="320" fill="url(#w-coklat)"/><path d="M60 -250 C90 -250 106 -230 104 -208 C120 -200 126 -190 120 -180 C110 -172 96 -174 88 -170 C80 -160 68 -156 56 -158 C44 -190 44 -230 60 -250Z" fill="#E8C08A"/><circle cx="84" cy="-214" r="7" fill="${P.hitam}"/><circle cx="86" cy="-216" r="2" fill="#fff"/><path d="M104 -186 q-8 6 -18 2" stroke="${P.hitam}" stroke-width="3" fill="none"/><path d="M-56 -100 C-20 -120 40 -116 76 -100" stroke="url(#w-prada)" stroke-width="16" fill="none"/><path d="M-56 -100 C-20 -120 40 -116 76 -100" stroke="${P.merah}" stroke-width="5" fill="none"/>`,
  lengan: (id, sil = false) => sil
    ? `<g class="lengan-sil"><path d="M-56 -90 C-120 -90 -140 -160 -104 -196 C-80 -214 -56 -196 -70 -178" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M40 -150 L96 -112 L126 -160" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`
    : `<path d="M-56 -90 C-120 -90 -140 -160 -104 -196 C-80 -214 -56 -196 -70 -178" stroke="${P.hitam}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M-56 -90 C-120 -90 -140 -160 -104 -196 C-80 -214 -56 -196 -70 -178" stroke="url(#w-coklat)" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-56 -90 C-120 -90 -140 -160 -104 -196" stroke="#FFF3CF" stroke-width="3" stroke-dasharray="0.1 10" stroke-linecap="round" fill="none"/>
      <g class="lengan" data-bahu="40 -150"><path d="M40 -150 L96 -112 L126 -160" stroke="${P.hitam}" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 -150 L96 -112 L126 -160" stroke="url(#w-coklat)" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="96" cy="-112" r="5" fill="${P.emas2}"/><circle cx="128" cy="-164" r="11" fill="#E8C08A" stroke="${P.hitam}" stroke-width="4"/><path d="M126 -160 C140 -60 130 120 136 380" stroke="#3A2410" stroke-width="4" fill="none"/></g>`,
};
// Kura-kura: tempurung kubah hijau berpola segi enam + pinggir prada, kepala & kaki coklat muda.
export const KURA = {
  d: "M-130 -6 C-120 -116 80 -126 120 -24 L146 -34 C176 -44 198 -22 188 0 C178 14 156 10 136 6 L124 12 L104 44 L82 44 L88 14 L-62 14 L-66 44 L-88 44 L-90 12 C-114 10 -134 12 -146 6 L-158 12 L-160 -2Z",
  cx: 0, cy: -30, gapit: [0, -20, 600],
  isi: () => `<rect x="-170" y="-140" width="380" height="200" fill="#C98A46"/><path d="M-130 -6 C-120 -116 80 -126 120 -24 L118 -4 L-128 -4Z" fill="url(#w-hijau)"/>${[[-80, -50], [-20, -74], [40, -60], [-50, -22], [10, -30], [70, -22]].map(([x, y]) => `<path d="M${x - 22} ${y} l11 -18 h22 l11 18 l-11 18 h-22z" fill="none" stroke="${P.emas2}" stroke-width="4"/>`).join("")}<path d="M-130 -6 H120" stroke="url(#w-prada)" stroke-width="16"/><circle cx="168" cy="-16" r="6" fill="${P.hitam}"/><path d="M178 -2 q-10 6 -20 0" stroke="${P.hitam}" stroke-width="3" fill="none"/>`,
};
// Pohon pisang wayang: batang bergaris + daun lebar melengkung; buah = sisir pisang kuning.
export function pisang(buah = 0) {
  const d = "M-18 0 L-14 -300 C-80 -330 -170 -330 -220 -290 C-160 -300 -90 -296 -16 -310 L-12 -330 C-70 -400 -140 -440 -180 -440 C-120 -420 -60 -380 -8 -336 L0 -350 C10 -420 40 -480 90 -500 C60 -460 30 -400 10 -340 L16 -326 C80 -360 170 -360 214 -320 C160 -326 80 -320 18 -306 L20 0Z";
  return { d, cx: 0, cy: -300, gapit: [0, -80, 660],
    isi: () => `<rect x="-240" y="-520" width="480" height="540" fill="url(#w-hijau)"/><rect x="-20" y="-330" width="40" height="340" fill="url(#w-coklat)"/>${[...Array(8)].map((_, i) => `<path d="M-18 ${-30 - i * 36} l36 -12" stroke="${P.emas}" stroke-width="3"/>`).join("")}<path d="M-14 -300 C-80 -322 -160 -320 -210 -294 M-12 -330 C-70 -390 -130 -428 -176 -436 M10 -340 C30 -400 56 -460 88 -494 M16 -326 C80 -350 160 -350 206 -322" stroke="${P.emas2}" stroke-width="4" fill="none"/>`,
    lengan: buah ? (id, sil = false) => sil ? `<g><ellipse cx="34" cy="-250" rx="${30 * buah}" ry="${46 * buah}"/></g>` : `<g class="buah" transform="translate(34 -250) scale(${buah * 1.9})">${[...Array(7)].map((_, i) => `<path d="M${-26 + (i % 3) * 18} ${-36 + Math.floor(i / 3) * 26} q14 -20 30 -4 q-4 20 -30 4z" fill="#F2C230" stroke="${P.hitam}" stroke-width="3"/>`).join("")}<path d="M0 -60 V-40" stroke="#3A2410" stroke-width="6"/></g>` : undefined };
}

// Gerakkan lengan wayang (putar di sendi bahu) bolak-balik selama [t0, t1].
export function gerakLengan(tl, root, t0, t1, sudut = 14, per = 0.45) {
  root.querySelectorAll(".lengan, .lengan-sil").forEach((g) => {
    const [bx, by] = (g.dataset.bahu || "30 -226").split(" ");
    for (let t = t0, n = 0; t < t1; t += per, n++) tl.to(g, { rotation: n % 2 ? -sudut * 0.4 : sudut, svgOrigin: `${bx} ${by}`, duration: per, ease: "sine.inOut" }, t);
  });
}

export const adegan = {
  // Pembuka: gunungan berdiri di tengah kelir, bergoyang, lalu disapu ke samping (adegan buka pertunjukan).
  gunungan(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g transform="translate(540 1180) scale(1.25)"><g class="gn">${wayangKulit(GUNUNGAN)}</g></g>`;
    const tl = ctx.tl, gn = s.querySelector(".gn");
    tl.fromTo(gn, { y: 420, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", immediateRender: false }, a.t0);
    for (let t = a.t0 + 0.8, n = 0; t < a.t1 - 0.6; t += 0.35, n++) tl.to(gn, { rotation: n % 2 ? -6 : 6, svgOrigin: "0 120", duration: 0.35, ease: "sine.inOut" }, t);
    tl.to(gn, { x: -720, rotation: -18, svgOrigin: "0 120", duration: 0.6, ease: "power2.in" }, a.t1 - 0.6);
  },
  kancil(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g transform="translate(470 1230) scale(1.5)"><g class="kc">${wayangKulit(KANCIL)}</g></g>`;
    const tl = ctx.tl, kc = s.querySelector(".kc");
    tl.fromTo(kc, { x: -500 }, { x: 0, duration: 1.4, ease: "power1.out", immediateRender: false }, a.t0);
    for (let t = a.t0, n = 0; t < a.t0 + 1.4; t += 0.25, n++) tl.to(kc, { y: n % 2 ? 0 : -20, rotation: n % 2 ? 0 : -3, svgOrigin: "0 0", duration: 0.25, ease: "sine.inOut" }, t);
    hidup(tl, kc, a.t0 + 1.5, a.t1, "napas", { amp: 0.015 });
  },
  buaya(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<rect x="40" y="1230" width="1000" height="320" fill="#2F4A3A" opacity=".55"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M40 ${1260 + i * 56} q40 -16 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" stroke="${P.emas}" stroke-width="3" fill="none" opacity="${0.5 - i * 0.08}"/>`).join("")}
    <g transform="translate(560 1290) scale(1.25 1.9)"><g class="by">${wayangKulit(BUAYA, { arah: -1 })}</g></g><g transform="translate(300 1120) scale(1.15)"><g class="kc">${wayangKulit(KANCIL)}</g></g>`;
    const tl = ctx.tl;
    tl.fromTo(s.querySelector(".by"), { x: 300 }, { x: 0, duration: 1.2, ease: "sine.out", immediateRender: false }, a.t0);
    for (let t = a.t0 + 1.2, n = 0; t < a.t1; t += 0.5, n++) tl.to(s.querySelector(".by"), { y: n % 2 ? 0 : 8, duration: 0.5, ease: "sine.inOut" }, t);
    tl.fromTo(s.querySelector(".kc"), { x: 0, y: 0 }, { x: 430, y: -170, rotation: 8, svgOrigin: "0 0", duration: 0.7, ease: "power2.out", immediateRender: false }, a.t0 + 1.4);
    tl.to(s.querySelector(".kc"), { y: -40, rotation: 0, svgOrigin: "0 0", duration: 0.5, ease: "bounce.out" }, a.t0 + 2.1);
  },
  petani(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g transform="translate(330 1150) scale(1.3)"><g class="pt">${wayangKulit(PETANI)}</g></g><g transform="translate(800 1240) scale(1.15)"><g class="kc">${wayangKulit(KANCIL, { arah: -1 })}</g></g>`;
    const tl = ctx.tl, pt = s.querySelector(".pt");
    tl.fromTo(pt, { x: -360 }, { x: 0, duration: 0.9, ease: "power2.out", immediateRender: false }, a.t0);
    gerakLengan(tl, pt, a.t0 + 0.6, a.t1, 16, 0.4);
    for (let t = a.t0 + 0.9, n = 0; t < a.t1; t += 0.45, n++) tl.to(pt, { rotation: n % 2 ? -2.5 : 2.5, svgOrigin: "0 150", duration: 0.45, ease: "sine.inOut" }, t);
    tl.fromTo(s.querySelector(".kc"), { x: 0 }, { x: 480, duration: 0.8, ease: "power2.in", immediateRender: false }, a.t0 + 1.6);
  },
};
// Fabel Monyet & Kura-kura: batang pisang hanyut dibagi dua.
adegan.bagi = (ctx, a, g) => {
  const s = kanvas(g);
  s.innerHTML = `<g transform="translate(300 1300) scale(1.35)"><g class="mk">${wayangKulit(MONYET)}</g></g><g transform="translate(780 1330) scale(1.3)"><g class="kr">${wayangKulit(KURA, { arah: -1 })}</g></g><g transform="translate(540 1220) rotate(90) scale(.55)"><g class="ps">${wayangKulit(pisang(0), { bayang: false })}</g></g>`;
  const tl = ctx.tl;
  tl.fromTo(s.querySelector(".ps"), { x: -40, y: 900 }, { x: 0, y: 0, duration: 1.0, ease: "power2.out", immediateRender: false }, a.t0);
  tl.fromTo(s.querySelector(".mk"), { x: -400 }, { x: 0, duration: 0.8, ease: "power2.out", immediateRender: false }, a.t0 + 0.3);
  tl.fromTo(s.querySelector(".kr"), { x: 400 }, { x: 0, duration: 1.0, ease: "power1.out", immediateRender: false }, a.t0 + 0.4);
  gerakLengan(tl, s.querySelector(".mk"), a.t0 + 1.2, a.t1, 18, 0.35);
};
adegan.tanam = (ctx, a, g) => {
  const s = kanvas(g);
  s.innerHTML = `<g transform="translate(250 1420) scale(.8)"><g class="p1">${wayangKulit(pisang(0), { bayang: true })}</g></g><g transform="translate(760 1420) scale(.95)"><g class="p2">${wayangKulit(pisang(0))}</g></g><g transform="translate(470 1330) scale(1.15)"><g class="mk">${wayangKulit(MONYET)}</g></g><g transform="translate(900 1350) scale(1.05)"><g class="kr">${wayangKulit(KURA, { arah: -1 })}</g></g>`;
  const tl = ctx.tl;
  tl.fromTo(s.querySelector(".p1"), { scaleY: 0.25, svgOrigin: "0 0" }, { scaleY: 0.55, svgOrigin: "0 0", duration: a.dur, ease: "power1.out", immediateRender: false }, a.t0);
  tl.to(s.querySelector(".p1"), { rotation: -14, svgOrigin: "0 0", filter: "saturate(.3) brightness(.85)", duration: a.dur * 0.6 }, a.t0 + a.dur * 0.4);
  tl.fromTo(s.querySelector(".p2"), { scaleY: 0.2, scaleX: 0.6, svgOrigin: "0 0" }, { scaleY: 1, scaleX: 1, svgOrigin: "0 0", duration: a.dur * 0.9, ease: "back.out(1.2)", immediateRender: false }, a.t0 + 0.2);
  gerakLengan(tl, s.querySelector(".mk"), a.t0, a.t1, 12, 0.5);
};
adegan.panjat = (ctx, a, g) => {
  const s = kanvas(g);
  s.innerHTML = `<g transform="translate(620 1430) scale(1.05)"><g class="p2">${wayangKulit(pisang(1))}</g></g><g transform="translate(300 1360) scale(1.1)"><g class="kr">${wayangKulit(KURA)}</g></g><g transform="translate(560 1380) scale(1.1)"><g class="mk">${wayangKulit(MONYET)}</g></g>`;
  const tl = ctx.tl, mk = s.querySelector(".mk");
  tl.fromTo(mk, { x: 0, y: 0 }, { x: 20, y: -420, duration: 1.4, ease: "steps(7)", immediateRender: false }, a.t0 + 0.2);
  gerakLengan(tl, mk, a.t0 + 0.2, a.t1, 22, 0.25);
  tl.to(s.querySelector(".buah"), { scale: 0.45, transformOrigin: "50% 0%", duration: 1.0, ease: "steps(4)" }, a.t0 + 1.8);
  for (let t = a.t0 + 0.5, n = 0; t < a.t1; t += 0.6, n++) tl.to(s.querySelector(".kr"), { rotation: n % 2 ? -3 : 3, svgOrigin: "0 40", duration: 0.6, ease: "sine.inOut" }, t);
};
adegan.default = adegan.bagi;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "gunungan", teks: "Alkisah, di tepi sungai...", dur: 2.8 },
    { pakai: "bagi", teks: "Monyet dan kura-kura menemukan batang pisang hanyut.", dur: 3.2 },
    { pakai: "tanam", teks: "Monyet ambil pucuknya. Kura-kura ambil akarnya.", dur: 3.4 },
    { pakai: "panjat", teks: "\"Biar aku yang memanjat!\" — lalu dimakan sendiri.", dur: 3.4 },
  ],
};
