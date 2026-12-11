// 17 · Lukisan Bak Truk — bak belakang truk sayur sebagai bingkai lukisan cat: ayam jago berkokok di atas tumpukan
// sayur, langit subuh toska-merah muda, sawah terasering, pohon pisang. Papan kayu krem tergantung tali di atas,
// judul cat di kayu bak, slogan miring di bawah panel; tokoh lukisan "hidup" (kokok, kepak, tidur).
import { h, kanvas, kata, hidup, goyang } from "../lib/core.js";
import { pasangDefs, butir } from "../lib/tekstur.js";

export const info = {
  nama: "Lukisan Bak Truk",
  palet: { subuh1: "#1F4E79", subuh2: "#5FA8A0", subuh3: "#F4B183", bak: "#1F6B4A", bingkai: "#1D3F8C", kuning: "#F6C744", merah: "#C8322B", krem: "#FFF1D0", jago: "#C8501E", hitam: "#1A1414" },
  font: ["Titan One (papan & judul cat 60–84px)", "Caveat 700 (slogan miring)"],
  catatan: "Adegan: panel | tanjakan | pasar | pulang. a.judul = tulisan cat di kayu bak; a.slogan = tulisan miring di bawah panel; a.papan = 'merah' untuk papan merah.",
};
const P = info.palet;
const GR = `stroke="${P.hitam}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
let nid = 0;

export function setup(ctx) {
  pasangDefs(ctx);
  ctx.lapis("langit", 0, `background:linear-gradient(180deg,${P.subuh1} 0%,${P.subuh2} 45%,${P.subuh3} 80%)`);
  h("div", { style: `position:absolute;top:60px;left:40px;font:400 22px 'Titan One';color:#fff;text-shadow:2px 2px 0 #000`, text: ctx.N.merek || "MotionStyle" }, ctx.lapis("merek", 60));
  ctx.papan = ctx.lapis("papan", 50);
  butir(ctx, { opacity: 0.1 });
}
// Papan kayu krem tergantung dua tali, berayun sedikit (a.papan "merah" = papan merah tulisan krem).
export function teks(ctx, a) {
  const merah = a.papan === "merah";
  const w = h("div", { style: `position:absolute;top:96px;left:50%;transform:translateX(-50%);transform-origin:50% -60px` }, ctx.papan);
  h("div", { style: `position:absolute;left:12%;right:12%;top:-60px;height:62px;border-left:6px solid #5a3a1e;border-right:6px solid #5a3a1e` }, w);
  const b = h("div", { style: `position:relative;white-space:nowrap;background:${merah ? P.merah : P.krem} repeating-linear-gradient(0deg,transparent 0 18px,rgba(90,58,30,.12) 18px 21px);color:${merah ? P.krem : P.merah};border:6px solid ${P.hitam};border-radius:14px;padding:14px 38px 10px;font:400 62px/1 'Titan One';text-shadow:3px 3px 0 ${merah ? "#7a1a14" : "#e9c98f"};box-shadow:0 10px 0 rgba(0,0,0,.35)` }, w);
  ctx.tl.fromTo(w, { rotation: -10, opacity: 0, y: -80 }, { rotation: 0, opacity: 1, y: 0, duration: 0.5, ease: "back.out(2.4)", immediateRender: false }, a.t0);
  for (let t = a.t0 + 0.5, n = 0; t < a.t1 - 0.2; t += 0.6, n++) ctx.tl.to(w, { rotation: n % 2 ? -1.6 : 1.6, duration: 0.6, ease: "sine.inOut" }, t);
  w.style.opacity = 0;
  ctx.tl.set(w, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "muncul", sorot: merah ? "#fff" : "#1D3F8C" });
}

// ---------- primitif ----------
// Ayam jago menghadap kanan (kaki di 0,0, tinggi ±440). eks: kokok | senyum | kaget | tidur
export function jago(eks = "senyum") {
  const ekor = ["#1E7F5C", "#2D5BB8", "#1A1414", "#2E9E57", "#0F5C8C"].map((c, i) => { const d = `M-90 -200 Q${-200 - i * 18} ${-330 + i * 40} ${-150 - i * 30} ${-140 + i * 30}`; return `<path d="${d}" stroke="${P.hitam}" stroke-width="46" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${c}" stroke-width="32" fill="none" stroke-linecap="round"/>`; }).join("");
  const kaki = [-24, 34].map((x) => `<path d="M${x} -110 L${x - 6} -12" stroke="${P.hitam}" stroke-width="26" stroke-linecap="round"/><path d="M${x} -110 L${x - 6} -12" stroke="#F2B33A" stroke-width="14" stroke-linecap="round"/><path d="M${x - 6} -8 l-34 6 M${x - 6} -8 l30 4 M${x - 6} -8 l4 -2" stroke="${P.hitam}" stroke-width="14" stroke-linecap="round"/><path d="M${x - 6} -8 l-34 6 M${x - 6} -8 l30 4" stroke="#F2B33A" stroke-width="6" stroke-linecap="round"/>`).join("");
  const buka = eks === "kokok" || eks === "kaget";
  const paruh = buka ? `<path d="M134 -340 L196 -360 L140 -326Z" fill="#F6C744" ${GR} stroke-width="5"/><path d="M134 -322 L188 -300 L138 -312Z" fill="#E09A1E" ${GR} stroke-width="5"/>` : `<path d="M134 -338 L190 -326 L134 -316Z" fill="#F6C744" ${GR} stroke-width="5"/>`;
  const mata = eks === "tidur" ? `<path d="M88 -346 q14 10 28 0" fill="none" ${GR} stroke-width="6"/>` : `<circle cx="104" cy="-348" r="${eks === "kaget" ? 17 : 14}" fill="#fff" ${GR} stroke-width="5"/><circle cx="108" cy="-347" r="${eks === "kaget" ? 6 : 8}" fill="${P.hitam}"/><circle cx="111" cy="-351" r="3" fill="#fff"/>`;
  return `<g class="jago">${ekor}${kaki}
  <path d="M-130 -210 C-146 -120 -60 -84 30 -96 C112 -106 146 -180 104 -244 C70 -296 -88 -294 -130 -210Z" fill="${P.jago}" ${GR}/>
  <path d="M-40 -100 C20 -92 96 -110 112 -176 C90 -140 30 -128 -40 -132Z" fill="#7A2A10" opacity=".85"/>
  <g class="sayap"><path d="M-98 -200 C-60 -240 30 -236 60 -196 C40 -160 -10 -146 -70 -150 Z" fill="#8B2E12" ${GR}/><path d="M-70 -152 l18 -20 l14 22 l18 -22 l14 22 l18 -20" fill="none" stroke="${P.kuning}" stroke-width="6" stroke-linejoin="round"/><path d="M-60 -212 C-20 -226 20 -222 44 -204" stroke="${P.kuning}" stroke-width="5" fill="none" opacity=".7"/></g>
  <g class="kepala"><path d="M40 -230 C30 -300 60 -360 96 -372 C140 -376 150 -330 138 -296 C128 -262 112 -244 104 -224 L84 -206 L70 -226 L56 -204 Z" fill="#F2A83A" ${GR}/>
  <path d="M60 -370 q4 -34 22 -30 q4 -30 24 -22 q10 -26 28 -12 q16 -14 22 10 q-10 28 -40 32 Z" fill="${P.merah}" ${GR} stroke-width="5"/>
  <circle cx="102" cy="-340" r="40" fill="#E0682A"/>${mata}${paruh}<path d="M136 -314 q10 40 -6 50 q-16 -8 -10 -46z" fill="${P.merah}" ${GR} stroke-width="5"/></g>
  ${eks === "tidur" ? "" : `<path d="M-128 -212 q20 -24 52 -26" stroke="#fff" stroke-width="7" fill="none" opacity=".35" stroke-linecap="round"/>`}</g>`;
}
// Tumpukan sayur: kol, wortel, tomat, terong, cabai (cabai .cabai bisa dianimasikan keluar)
export function sayur(kosong = false) {
  if (kosong) return `<path d="M-260 0 Q0 -24 260 0" stroke="#7A4A22" stroke-width="10" fill="none"/>`;
  const kol = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#7BC043" ${GR}/><path d="M${x - r * 0.6} ${y} q${r * 0.6} ${-r * 0.7} ${r * 1.2} 0 M${x - r * 0.3} ${y + r * 0.4} q${r * 0.3} ${-r * 0.5} ${r * 0.6} 0" stroke="#3F8F3A" stroke-width="5" fill="none"/>`;
  const tomat = (x, y) => `<circle cx="${x}" cy="${y}" r="34" fill="#E2412F" ${GR}/><path d="M${x - 14} ${y - 32} l14 8 l14 -8 l-6 14 h-16z" fill="#2E9E57"/><circle cx="${x - 10}" cy="${y - 10}" r="7" fill="#fff" opacity=".5"/>`;
  const wortel = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-18 0 L0 -110 L18 0 Z" fill="#F28A1E" ${GR}/><path d="M-8 -40 h10 M-6 -70 h8" stroke="#B85C10" stroke-width="4"/><path d="M0 0 l-14 30 M0 0 l0 34 M0 0 l14 30" stroke="#2E9E57" stroke-width="9" stroke-linecap="round"/></g>`;
  const terong = (x, y) => `<path d="M${x - 70} ${y} C${x - 80} ${y - 50} ${x + 40} ${y - 70} ${x + 70} ${y - 30} C${x + 80} ${y + 10} ${x - 50} ${y + 30} ${x - 70} ${y}Z" fill="#6B3FA0" ${GR}/><path d="M${x + 60} ${y - 34} l26 -14 l-8 22z" fill="#2E9E57" ${GR} stroke-width="4"/>`;
  const cabai = (x, y, r) => `<g class="cabai"><g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0 C30 -10 70 0 100 40 C70 20 30 18 0 18 Z" fill="#D62828" ${GR} stroke-width="5"/><path d="M0 4 l-18 -10" stroke="#2E9E57" stroke-width="9" stroke-linecap="round"/></g></g>`;
  return `<g class="sayur"><path d="M-300 30 Q0 -40 300 30 L280 70 H-280Z" fill="#9A6A3A" ${GR}/>${[-220, -80, 60, 200].map((x) => `<path d="M${x} 36 l40 0" stroke="#6B4520" stroke-width="5"/>`).join("")}
  ${kol(-190, -20, 70)}${terong(150, -6)}${wortel(-60, -10, -20)}${wortel(-10, -6, 14)}${kol(60, -40, 60)}${tomat(-110, -60)}${tomat(220, -60)}${tomat(0, -86)}${cabai(120, -110, -10)}${cabai(-260, -80, 20)}</g>`;
}
// Panel lukisan bak: kayu hijau, judul cat di kayu, bingkai biru bersulur + titik putih, lukisan subuh, slogan miring.
export function panel(isi = "", { x = 90, y = 430, w = 900, hgt = 820, judul = "", slogan = "berangkat gelap, pulang terang", siang = false } = {}) {
  const id = "lb" + ++nid;
  const sulur = (cx, cy, sx, sy) => `<g transform="translate(${cx} ${cy}) scale(${sx} ${sy})"><path d="M0 0 C40 0 70 30 70 70 M0 0 C0 40 30 70 70 70 M20 20 q30 -10 40 -40 M20 20 q-10 30 -40 40" stroke="${P.kuning}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="70" cy="70" r="12" fill="${P.merah}" ${GR} stroke-width="3"/><circle cx="58" cy="-24" r="9" fill="${P.merah}"/><circle cx="-24" cy="58" r="9" fill="${P.merah}"/></g>`;
  const titik = [...Array(Math.floor(w / 46))].map((_, i) => `<circle cx="${x + 20 + i * 46}" cy="${y - 4}" r="6" fill="#fff"/><circle cx="${x + 20 + i * 46}" cy="${y + hgt + 4}" r="6" fill="#fff"/>`).join("");
  const langit = siang ? `<stop offset="0" stop-color="#4FB3E8"/><stop offset="1" stop-color="#BFE6F2"/>` : `<stop offset="0" stop-color="#2A7F8F"/><stop offset=".55" stop-color="#F29BB2"/><stop offset="1" stop-color="#FFD49A"/>`;
  const sinar = siang ? "" : [...Array(9)].map((_, i) => { const t = Math.PI + (i + 0.5) * (Math.PI / 9); return `<path d="M450 470 L${450 + Math.cos(t) * 700} ${470 + Math.sin(t) * 700} L${450 + Math.cos(t + 0.12) * 700} ${470 + Math.sin(t + 0.12) * 700}Z" fill="#FFE9A8" opacity=".35"/>`; }).join("");
  const pisang = (px, py, s) => `<g transform="translate(${px} ${py}) scale(${s})"><path d="M0 0 Q-6 -120 6 -230" stroke="#6B8E23" stroke-width="22" fill="none" ${""}/><path d="M6 -230 C-60 -260 -140 -230 -170 -170 C-110 -200 -50 -210 6 -220Z M6 -230 C70 -270 150 -240 180 -180 C120 -206 60 -214 6 -222Z M6 -232 C-10 -300 30 -350 70 -360 C50 -310 30 -270 8 -230Z" fill="#3C9A3A" ${GR} stroke-width="5"/><path d="M6 -226 l-60 -18 M6 -226 l70 -12 M8 -232 l40 -80" stroke="#2A6E2A" stroke-width="4"/></g>`;
  return `<g class="panel"><rect x="${x - 50}" y="${y - 160}" width="${w + 100}" height="${hgt + 280}" rx="18" fill="${P.bak}" ${GR}/>${[...Array(6)].map((_, i) => `<path d="M${x - 40} ${y - 120 + i * 190} H${x + w + 40}" stroke="#134A33" stroke-width="4" opacity=".6"/>`).join("")}
  ${[[x - 30, y - 140], [x + w + 30, y - 140], [x - 30, y + hgt + 100], [x + w + 30, y + hgt + 100]].map(([bx, by]) => `<rect x="${bx - 14}" y="${by - 14}" width="28" height="28" rx="4" fill="#B9C0C8" ${GR} stroke-width="3"/>`).join("")}
  <text class="jdl" x="${x + w / 2}" y="${y - 46}" font-family="Titan One" font-size="${judul.length > 12 ? 66 : 80}" fill="#fff" text-anchor="middle" stroke="${P.merah}" stroke-width="12" paint-order="stroke">${judul}</text>
  <rect x="${x - 22}" y="${y - 22}" width="${w + 44}" height="${hgt + 44}" rx="20" fill="${P.bingkai}" ${GR}/>${titik}
  <svg x="${x}" y="${y}" width="${w}" height="${hgt}" viewBox="0 0 900 820" overflow="hidden"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${langit}</linearGradient></defs><rect width="900" height="820" fill="url(#${id})"/>${sinar}
  ${siang ? `<circle cx="720" cy="160" r="80" fill="#FFF3A0" ${GR}/>` : `<path d="M300 470 A150 150 0 0 1 600 470Z" fill="#FFE27A" ${GR}/>`}
  <path d="M0 460 Q220 400 450 450 Q680 400 900 450 V820 H0Z" fill="#2E8B57" ${GR}/>${[0, 1, 2, 3].map((i) => `<path d="M0 ${510 + i * 70} Q450 ${460 + i * 70} 900 ${510 + i * 70}" stroke="${i % 2 ? "#7BC043" : "#5DAA3A"}" stroke-width="30" fill="none"/><path d="M0 ${526 + i * 70} Q450 ${476 + i * 70} 900 ${526 + i * 70}" stroke="#1E6B3C" stroke-width="4" fill="none"/>`).join("")}
  ${pisang(90, 560, 1)}${pisang(820, 590, 0.9)}${isi}</svg>
  ${sulur(x + 6, y + 6, 1, 1)}${sulur(x + w - 6, y + 6, -1, 1)}${sulur(x + 6, y + hgt - 6, 1, -1)}${sulur(x + w - 6, y + hgt - 6, -1, -1)}
  <text x="${x + w / 2}" y="${y + hgt + 82}" font-family="Caveat" font-weight="700" font-size="58" fill="${P.kuning}" text-anchor="middle" stroke="${P.hitam}" stroke-width="4" paint-order="stroke" transform="rotate(-2 ${x + w / 2} ${y + hgt + 70})">${slogan}</text></g>`;
}
// Bagian bawah bak: papan nama toko, plat, lampu kotak, bemper belang hitam-kuning, karet lumpur bergambar cabai.
export function bakBawah(nama = "SAYUR SEGAR · BU DARMI") {
  const belang = [...Array(30)].map((_, i) => `<path d="M${i * 44 - 40} 1666 l40 -60 h22 l-40 60z" fill="${P.kuning}"/>`).join("");
  return `<rect x="0" y="1440" width="1080" height="480" fill="#22262E"/><rect x="40" y="1440" width="1000" height="80" rx="10" fill="${P.merah}" ${GR}/><text x="540" y="1496" font-family="Titan One" font-size="46" text-anchor="middle" fill="${P.krem}" stroke="${P.hitam}" stroke-width="4" paint-order="stroke">${nama}</text>
  <rect x="390" y="1530" width="300" height="64" rx="6" fill="${P.hitam}" stroke="#E8E8EC" stroke-width="5"/><text x="540" y="1576" font-family="JetBrains Mono" font-weight="800" font-size="40" text-anchor="middle" fill="#fff">AD 1707 SR</text>
  ${[110, 970].map((x) => `<rect x="${x - 60}" y="1532" width="120" height="56" rx="8" fill="#E2412F" ${GR}/><rect x="${x - 60}" y="1532" width="40" height="56" rx="6" fill="#F6A623" ${GR} stroke-width="4"/>`).join("")}
  <g><rect x="0" y="1606" width="1080" height="60" fill="${P.hitam}"/>${belang}<rect x="0" y="1606" width="1080" height="60" fill="none" ${GR}/></g>
  ${[160, 920].map((x, i) => `<path d="M${x - 80} 1666 h160 v200 q-80 20 -160 0z" fill="#121418" ${GR}/><g transform="translate(${x - 44} ${1740}) rotate(${i ? -12 : 12})"><path d="M0 0 C30 -10 70 0 100 40 C70 20 30 18 0 18 Z" fill="#D62828" ${GR} stroke-width="4"/><path d="M0 4 l-18 -10" stroke="#2E9E57" stroke-width="8" stroke-linecap="round"/></g><text x="${x}" y="1840" font-family="Titan One" font-size="34" fill="#fff" text-anchor="middle">${i ? "SAJA" : "PELAN"}</text>`).join("")}`;
}
// Latar subuh di belakang truk: bukit toska, tiang listrik, lampu jalan
const latar = (siang = false) => `<rect x="-200" y="1380" width="1480" height="700" fill="#3B3A40"/><path d="M-200 1380 H1280" stroke="#9A9AA2" stroke-width="10"/><path d="M-20 520 Q200 380 420 470 Q700 330 1100 480 V1460 H-20Z" fill="${siang ? "#5E9F8A" : "#2D6E78"}" opacity=".9"/><path d="M60 1460 V300 M30 330 h60" stroke="#173B47" stroke-width="12"/><path d="M60 330 Q400 380 1100 300" stroke="#173B47" stroke-width="4" fill="none"/>`;
// Kios pasar subuh di kiri-kanan (tenda belang)
const kios = (x, warna) => `<g transform="translate(${x} 0)"><rect x="0" y="560" width="200" height="900" fill="#3A2A22" ${GR}/><path d="M-20 560 L220 560 L200 480 L0 480Z" fill="${warna}" ${GR}/>${[0, 1, 2, 3].map((i) => `<path d="M${10 + i * 50} 480 l-8 80 h24 l8 -80z" fill="#fff" opacity=".85"/>`).join("")}<rect x="20" y="700" width="160" height="40" fill="#9A6A3A" ${GR} stroke-width="4"/>${[0, 1, 2].map((i) => `<circle cx="${50 + i * 50}" cy="690" r="20" fill="${["#E2412F", "#F28A1E", "#7BC043"][i]}" ${GR} stroke-width="4"/>`).join("")}<circle cx="100" cy="600" r="14" fill="#FFE27A"/></g>`;
const isiJago = (eks, kosong = false) => `<g transform="translate(450 ${kosong ? 790 : 745})">${sayur(kosong)}</g><g transform="translate(${kosong ? 430 : 470} ${kosong ? 780 : 630}) scale(.95)"><g class="jg">${jago(eks)}</g></g>`;
const truk = (isi, a, o = {}) => `<g class="truk">${bakBawah()}${panel(isi, { judul: a.judul || o.judul || "", slogan: a.slogan || o.slogan, siang: o.siang })}</g>`;

export const adegan = {
  // Bak berangkat subuh: jago berkokok di atas sayur, truk bergetar mesin.
  panel(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = latar() + truk(isiJago("kokok"), a, { judul: "MUATAN HARAPAN" });
    const tl = ctx.tl, jg = s.querySelector(".jg");
    for (let t = a.t0 + 0.2, n = 0; t < a.t1; t += 0.4, n++) tl.to(jg.querySelector(".kepala"), { rotation: n % 2 ? 4 : -10, svgOrigin: "70 -230", duration: 0.4, ease: "sine.inOut" }, t);
    hidup(tl, jg, a.t0, a.t1, "napas", { per: 0.8 });
    tl.fromTo(s.querySelector(".truk"), { y: 0 }, { y: -6, duration: 0.12, yoyo: true, repeat: Math.floor(a.dur / 0.24), ease: "sine.inOut", immediateRender: false }, a.t0);
  },
  // Tanjakan: truk miring, jago mengepak panik, cabai menggelinding keluar panel.
  tanjakan(ctx, a, g) {
    const s = kanvas(g);
    // cabai lukisan (dalam panel, terpotong bingkai) diganti salinan di luar panel supaya bisa jatuh keluar
    s.innerHTML = `<g class="miring">${latar()}${truk(isiJago("kaget"), a, { judul: "JANGAN TUMPAH!" })}<g transform="translate(660 1065) scale(.95)"><g class="cabaiLuar" opacity="0"><g transform="rotate(-10)"><path d="M0 0 C30 -10 70 0 100 40 C70 20 30 18 0 18 Z" fill="#D62828" ${GR} stroke-width="5"/><path d="M0 4 l-18 -10" stroke="#2E9E57" stroke-width="9" stroke-linecap="round"/></g></g></g></g>`;
    const tl = ctx.tl, jg = s.querySelector(".jg"), m = s.querySelector(".miring");
    tl.fromTo(m, { rotation: 0 }, { rotation: -6, svgOrigin: "540 1900", duration: 0.6, ease: "power2.out", immediateRender: false }, a.t0 + 0.1);
    for (let t = a.t0 + 0.4, n = 0; t < a.t1; t += 0.14, n++) tl.to(jg.querySelector(".sayap"), { rotation: n % 2 ? -26 : 6, svgOrigin: "-80 -200", duration: 0.14 }, t);
    const c = s.querySelectorAll(".cabai")[0], cl = s.querySelector(".cabaiLuar");
    tl.set(c, { opacity: 0 }, a.t0 + 0.8);
    tl.set(cl, { opacity: 1 }, a.t0 + 0.8);
    tl.fromTo(cl, { x: 0, y: 0, rotation: 0 }, { x: 420, y: 900, rotation: 420, svgOrigin: "50 10", duration: 1.3, ease: "power2.in", immediateRender: false }, a.t0 + 0.8);
    goyang(tl, jg, a.t0 + 0.3, 10, 8);
  },
  // Pasar subuh: kios bertenda di kiri-kanan, jago berkokok keras (gelombang suara).
  pasar(ctx, a, g) {
    const s = kanvas(g);
    const gel = [0, 1, 2].map((i) => `<path class="gel" d="M${700 + i * 60} ${560 - i * 60} q${60 + i * 20} ${70 + i * 60} 0 ${140 + i * 120}" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" opacity="0"/>`).join("");
    s.innerHTML = latar() + kios(-30, "#2E9E57") + kios(910, "#F28A1E") + `<g transform="translate(540 1000) scale(.82) translate(-540 -1000)"><g class="tk">${truk(isiJago("kokok"), a, { judul: "SAMPAI PASAR!" })}${gel}</g></g>`;
    const tl = ctx.tl, jg = s.querySelector(".jg");
    tl.fromTo(s.querySelector(".tk"), { y: 0 }, { y: -6, duration: 0.12, yoyo: true, repeat: Math.floor(a.dur / 0.24), ease: "sine.inOut", immediateRender: false }, a.t0);
    tl.fromTo(jg.querySelector(".kepala"), { rotation: 0 }, { rotation: -16, svgOrigin: "70 -230", duration: 0.3, ease: "back.out(2)", immediateRender: false }, a.t0 + 0.3);
    s.querySelectorAll(".gel").forEach((e, i) => { for (let t = a.t0 + 0.4 + i * 0.12; t < a.t1; t += 0.6) tl.fromTo(e, { opacity: 0.95 }, { opacity: 0, duration: 0.5, immediateRender: false }, t); });
    goyang(tl, jg, a.t0 + 0.45, 10, 6);
  },
  // Pulang: bak kosong, matahari tinggi, jago tidur di atas tikar, Z z z melayang.
  pulang(ctx, a, g) {
    const s = kanvas(g);
    const z = [0, 1, 2].map((i) => `<text class="zz" x="${640 + i * 50}" y="${640 - i * 70}" font-family="Titan One" font-size="${50 + i * 16}" fill="#fff" stroke="${P.hitam}" stroke-width="4" paint-order="stroke" opacity="0">Z</text>`).join("");
    s.innerHTML = latar(true) + truk(isiJago("tidur", true), a, { judul: "SAYUR HABIS!", slogan: "habis subuh, terbitlah ngantuk", siang: true }) + z;
    const tl = ctx.tl, jg = s.querySelector(".jg");
    hidup(tl, jg, a.t0, a.t1, "napas", { per: 1.6 });
    s.querySelectorAll(".zz").forEach((e, i) => { for (let t = a.t0 + 0.3 + i * 0.35; t < a.t1; t += 1.1) tl.fromTo(e, { opacity: 0, y: 30 }, { opacity: 1, y: -20, duration: 0.8, ease: "sine.out", immediateRender: false }, t); });
  },
};
adegan.default = adegan.panel;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "panel", teks: "SUBUH UDAH JALAN", dur: 2.6 },
    { pakai: "tanjakan", teks: "NANJAK DIKIT, JAGO!", dur: 2.6 },
    { pakai: "pasar", teks: "KUKURUYUUUK!", papan: "merah", dur: 2.6 },
    { pakai: "pulang", teks: "PULANG, TIDUR DULU", dur: 2.8 },
  ],
};
