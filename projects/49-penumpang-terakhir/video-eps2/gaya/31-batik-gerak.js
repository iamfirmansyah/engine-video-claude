// 31 · Batik Gerak — meja coklat sogan dengan sulur samar, border lereng bertitik di atas & bawah,
// judul langkah bernomor (lencana indigo bertitik) Cinzel. Kain mori dengan motif parang-kawung diagonal:
// pola pensil → tangan memegang canting menorehkan lilin → kain dicelup ke bak indigo → dilorod di dandang beruap.
import { h, kanvas, kata, rng } from "../lib/core.js";
import { pasangDefs, defs, butir } from "../lib/tekstur.js";
import { gambarDenganTangan } from "../lib/gambar.js";

export const info = {
  nama: "Batik Gerak",
  palet: { sogan: "#553018", sogan2: "#7B4A2A", gelap: "#3E2210", krem: "#EDE4CC", mori: "#E8DFC6", indigo: "#1F2E6B", indigo2: "#2E4590", emas: "#D9A441", lilin: "#D9B45A", pensil: "#8E8473", kulit: "#B9784F", tembaga: "#B8692E" },
  font: ["Cinzel 700 (judul langkah 80px)", "EB Garamond (keterangan 42px)"],
};
const P = info.palet;
const KW = 800, KH = 880; // ukuran kain (koordinat lokal)

export function setup(ctx) {
  pasangDefs(ctx);
  defs(ctx, `<pattern id="bt-tenun" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 0H6M0 3H6" stroke="#000" stroke-opacity=".05"/><path d="M0 0V6M3 0V6" stroke="#fff" stroke-opacity=".14"/></pattern>
  <pattern id="bt-lereng" width="72" height="150" patternUnits="userSpaceOnUse"><path d="M36 42 c-16 0 -16 -18 0 -18 c14 0 14 18 0 18 c-22 0 -22 34 0 34 c22 0 22 34 0 34 c-14 0 -14 18 0 18 c16 0 16 -18 0 -18" fill="none" stroke="${P.krem}" stroke-width="4" stroke-linecap="round"/><g fill="${P.krem}"><circle cx="8" cy="58" r="3"/><circle cx="8" cy="75" r="3"/><circle cx="8" cy="92" r="3"/><circle cx="64" cy="58" r="3"/><circle cx="64" cy="75" r="3"/><circle cx="64" cy="92" r="3"/></g></pattern>
  <pattern id="bt-lengan" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="${P.indigo2}"/><circle cx="6" cy="6" r="2.6" fill="#E9EEF8"/><circle cx="17" cy="17" r="2.6" fill="#E9EEF8"/></pattern>
  <linearGradient id="bt-kilau" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="bt-dandang" x1="0" x2="1"><stop offset="0" stop-color="#2B2B2E"/><stop offset=".35" stop-color="#6E6E74"/><stop offset=".5" stop-color="#8C8C92"/><stop offset="1" stop-color="#232326"/></linearGradient>
  <linearGradient id="bt-kayu" x1="0" x2="1"><stop offset="0" stop-color="#5A3518"/><stop offset=".45" stop-color="#94602F"/><stop offset="1" stop-color="#4A2B12"/></linearGradient>
  <clipPath id="bt-klip" clipPathUnits="userSpaceOnUse"><rect x="26" y="26" width="${KW - 52}" height="${KH - 52}"/></clipPath>
  <clipPath id="bt-atas-air" clipPathUnits="userSpaceOnUse"><rect width="1080" height="1300"/></clipPath>`);
  const L = ctx.lapis("meja", 0, `background:radial-gradient(120% 80% at 50% 45%,${P.sogan2},${P.sogan} 60%,${P.gelap})`);
  const sv = kanvas(L);
  sv.innerHTML = `<g fill="none" stroke="#A0704A" stroke-width="4" opacity=".32">${sulur(860, 470, 1.3, 1)}${sulur(150, 1500, 1.1, -1)}${sulur(950, 1560, 0.9, 1)}${sulur(110, 520, 0.8, -1)}</g>${border(0)}${border(1770)}`;
  ctx.judul = ctx.lapis("judul", 50);
  butir(ctx, { opacity: 0.12 });
}

// Sulur (lung-lungan) dekorasi latar.
function sulur(x, y, s, arah) {
  const daun = (a, b, r) => `<path d="M${a} ${b} q${18 * r} -32 ${48 * r} -22 q-14 28 -${48 * r} 22z"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s * arah} ${s})"><path d="M-180 120 C-120 40 -40 20 0 -40 C40 -100 120 -110 150 -60 C170 -20 130 10 105 -15 C90 -30 105 -50 120 -42"/><path d="M-40 10 C-60 -40 -30 -90 10 -100 C40 -105 50 -80 35 -70"/>${daun(-100, 60, 1)}${daun(-30, 0, -1)}${daun(60, -95, 1)}${daun(0, -95, -1)}<circle cx="-150" cy="40" r="10"/><circle cx="-128" cy="18" r="6"/></g>`;
}
function border(y) {
  return `<rect y="${y}" width="1080" height="150" fill="${P.gelap}"/><rect y="${y}" width="1080" height="150" fill="url(#bt-lereng)" opacity=".9"/>
  <path d="M0 ${y + 14}H1080M0 ${y + 136}H1080" stroke="${P.krem}" stroke-width="3"/><path d="M0 ${y + 22}H1080M0 ${y + 128}H1080" stroke="${P.emas}" stroke-width="1.5" opacity=".8"/>`;
}

export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:190px;left:70px;right:70px;color:${P.krem}` }, ctx.judul);
  const lencana = a.langkah ? `<span style="position:relative;width:96px;height:96px;border-radius:50%;background:${P.indigo};display:grid;place-items:center;font:700 46px Cinzel;color:#fff;flex:none;box-shadow:0 0 0 5px ${P.krem},0 6px 0 5px rgba(0,0,0,.35)"><span style="position:absolute;inset:8px;border-radius:50%;border:4px dotted rgba(255,255,255,.75)"></span>${a.langkah}</span>` : "";
  const baris = h("div", { style: `display:flex;align-items:center;gap:26px;font:700 80px/1 Cinzel;letter-spacing:2px;text-shadow:0 5px 0 rgba(0,0,0,.35)`, html: `${lencana}<span>${a.judul || ""}</span>` }, b);
  const gs = h("svg", { viewBox: "0 0 600 30", width: 600, height: 30, style: `display:block;margin:6px 0 0 ${a.langkah ? 122 : 0}px` }, b);
  gs.innerHTML = `<path class="gs" d="M4 18 C120 6 260 26 380 14 S540 10 596 16" stroke="${P.emas}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  const k = h("div", { style: `font:500 42px/1.3 'EB Garamond';margin-top:14px;max-width:900px` }, b);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  ctx.tl.fromTo(baris, { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "power3.out", immediateRender: false }, a.t0);
  ctx.tl.fromTo(gs.querySelector(".gs"), { strokeDasharray: 620, strokeDashoffset: 620 }, { strokeDashoffset: 0, duration: 0.5, ease: "power2.out", immediateRender: false }, a.t0 + 0.25);
  kata(k, a, ctx.tl, { mode: "tinta", redup: "rgba(237,228,204,.3)", tinta: P.krem, sorot: P.emas });
}

// ===== Motif parang-kawung diagonal (koordinat kain).
const JARAK = 190;
function kelopak(cx, cy, rx, ry) { return `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0`; }
function bunga(u, c, w, st, ext = "") {
  return [kelopak(u, c - 31, 16, 27), kelopak(u + 31, c, 27, 16), kelopak(u, c + 31, 16, 27), kelopak(u - 31, c, 27, 16)].map((d) => `<path ${ext} d="${d}" ${st}/>`).join("") + `<circle cx="${u}" cy="${c}" r="7" fill="${w}"/>`;
}
function lereng(u, c, st, ext = "") { return `<path ${ext} d="M${u - 48} ${c + 6} c14 -40 34 -40 48 -6 s34 34 48 -6" ${st}/>`; }
const putar = (isi) => `<g clip-path="url(#bt-klip)"><g transform="translate(${KW / 2} ${KH / 2}) rotate(-45)">${isi}</g></g>`;
// Motif lengkap; tiap baris diagonal = <g class="band"> (dianimasikan per baris saat lorod).
export function motif({ w = P.lilin, t = 5, titik = true } = {}) {
  const st = `stroke="${w}" stroke-width="${t}" fill="none" stroke-linecap="round"`;
  let s = "";
  for (let k = -4; k <= 4; k++) {
    const c = k * JARAK, sep = c + JARAK / 2, o = k % 2 ? JARAK / 2 : 0;
    let band = `<path d="M-700 ${sep - 10}H700M-700 ${sep + 10}H700" ${st}/>`;
    if (titik) band += `<path d="M-700 ${sep}H700" stroke="${w}" stroke-width="${t + 1.5}" stroke-linecap="round" stroke-dasharray="0 17"/>`;
    for (let j = -4; j <= 4; j++) band += bunga(j * JARAK + o, c, w, st) + lereng(j * JARAK + JARAK / 2 - o, c, st);
    s += `<g class="band">${band}</g>`;
  }
  return putar(s);
}
// Torehan lilin yang digambar tangan: baris tengah, posisinya sama persis dengan motif().
function torehan() {
  const st = `stroke="${P.lilin}" stroke-width="7" fill="none" stroke-linecap="round"`;
  let s = `<path class="lil" data-dur="0.4" d="M-300 ${-JARAK / 2 - 10}H300" ${st}/>`;
  for (const j of [-1, 0, 1]) { s += bunga(j * JARAK, 0, P.lilin, st, `class="lil" data-dur="0.09"`); if (j < 1) s += lereng(j * JARAK + JARAK / 2, 0, st, `class="lil" data-dur="0.16"`); }
  s += `<path class="lil" data-dur="0.4" d="M300 ${JARAK / 2 + 10}H-300" ${st}/>`;
  return putar(s);
}

// Tangan memegang canting; ujung cucuk di (0,0), lengan berbaju indigo bertitik keluar ke kanan bawah.
export function tanganCanting(skala = 1.15) {
  const o = `stroke="#2A160A" stroke-width="3.5" stroke-linejoin="round"`;
  return `<g transform="rotate(38) scale(${skala})">
  <rect x="270" y="-78" width="700" height="196" rx="70" fill="url(#bt-lengan)" stroke="${P.krem}" stroke-width="10"/><rect x="270" y="-78" width="700" height="196" rx="70" fill="none" ${o}/>
  <path d="M8 -2 L52 -16" stroke="${P.tembaga}" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="74" cy="-22" rx="30" ry="21" fill="${P.tembaga}" ${o}/><path d="M50 -30 q24 -14 50 0" stroke="#F0B27A" stroke-width="4" fill="none" opacity=".8"/>
  <path d="M98 -16 L330 18" stroke="#C9A063" stroke-width="16" stroke-linecap="round"/><path d="M180 -6 l-2 14M262 6 l-2 14" stroke="#7A5A2E" stroke-width="4"/>
  <path d="M168 -28 C190 -60 260 -62 300 -40 L300 110 C250 128 190 110 165 70 C150 46 150 0 168 -28Z" fill="${P.kulit}" ${o}/>
  <path d="M150 -14 c-22 2 -34 22 -20 34 c12 10 36 4 52 -6" fill="${P.kulit}" ${o}/>
  <path d="M146 14 c-26 6 -30 30 -12 38 c14 6 40 -4 56 -14" fill="${P.kulit}" ${o}/>
  <path d="M152 44 c-22 10 -20 34 0 38 c16 3 36 -10 48 -20" fill="${P.kulit}" ${o}/>
  <path d="M250 -44 C220 -52 180 -40 158 -26 c-12 8 -6 22 8 20 C190 -10 220 -18 246 -18" fill="${P.kulit}" ${o}/>
  <path d="M190 -40 q20 -8 40 -4" stroke="#E3A57A" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
}

// Kain mori di (x,y) skala s; isi = lapisan motif. tangan: tambahkan tangan canting (.tg).
export function kain(isi = "", { warna = P.mori, x = 140, y = 520, s = 1, tangan = false } = {}) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="kain">
  <rect x="10" y="18" width="${KW}" height="${KH}" fill="#000" opacity=".35"/>
  <rect width="${KW}" height="${KH}" fill="${warna}"/>${isi}<rect width="${KW}" height="${KH}" fill="url(#bt-tenun)"/>
  <rect x="14" y="14" width="${KW - 28}" height="${KH - 28}" fill="none" stroke="${P.pensil}" stroke-width="2" opacity=".6"/>
  <path d="M0 0H${KW}V${KH}H0Z" fill="none" stroke="#C9BFA4" stroke-width="3"/></g>
  ${tangan ? `<g class="tg">${tanganCanting()}</g>` : ""}</g>`;
}

export const adegan = {
  nyanting(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = kain(`${motif({ w: P.pensil, t: 2.2, titik: false })}${torehan()}`, { tangan: true });
    const tg = s.querySelector(".tg");
    const akhir = gambarDenganTangan(ctx.tl, s.querySelectorAll(".lil"), tg, a.t0 + 0.45, { dur: 0.1, jeda: 0.025, keluar: false });
    ctx.tl.to(tg, { x: 1100, y: 1300, duration: 0.5, ease: "power2.in" }, Math.min(akhir + 0.1, a.t1 - 0.5));
    ctx.tl.fromTo(s.querySelector(".kain"), { scale: 1 }, { scale: 1.04, transformOrigin: "50% 50%", duration: a.dur, ease: "none", immediateRender: false }, a.t0);
  },
  celup(ctx, a, g) {
    const s = kanvas(g);
    const r = rng(5);
    let tetes = "";
    for (let i = 0; i < 7; i++) tetes += `<ellipse class="tts" cx="${230 + i * 100 + r() * 30}" cy="1174" rx="7" ry="11" fill="${P.indigo2}"/>`;
    s.innerHTML = `<g clip-path="url(#bt-atas-air)"><g class="naik">${kain(`<rect class="wrn" width="${KW}" height="${KH}" fill="${P.indigo}" opacity="0"/><g class="pola">${motif({ w: P.pensil, t: 2.2, titik: false })}</g>${motif({ w: P.lilin, t: 5 })}`, { x: 220, y: 470, s: 0.8 })}
      <path d="M300 470 V400 M780 470 V400" stroke="#3A2414" stroke-width="5"/><rect x="286" y="450" width="28" height="44" rx="6" fill="#C9A063" stroke="#3A2414" stroke-width="3"/><rect x="766" y="450" width="28" height="44" rx="6" fill="#C9A063" stroke="#3A2414" stroke-width="3"/></g></g>
      ${tetes}
      <path d="M90 1300 L130 1740 H950 L990 1300Z" fill="url(#bt-kayu)" stroke="#2A160A" stroke-width="5"/>
      <path d="M100 1420 H980 M112 1600 H968" stroke="#2E2E33" stroke-width="18"/><path d="M300 1310 V1740 M540 1310 V1740 M780 1310 V1740" stroke="#3A2410" stroke-width="3" opacity=".6"/>
      <ellipse cx="540" cy="1300" rx="452" ry="60" fill="#5A3518" stroke="#2A160A" stroke-width="5"/><ellipse cx="540" cy="1304" rx="420" ry="46" fill="${P.indigo}"/>
      <ellipse class="riak" cx="540" cy="1304" rx="120" ry="14" fill="none" stroke="#7F95D8" stroke-width="4" opacity="0"/><ellipse class="riak" cx="540" cy="1304" rx="120" ry="14" fill="none" stroke="#7F95D8" stroke-width="4" opacity="0"/>
      <path d="M200 1296 q60 -10 120 0 M620 1300 q70 -10 140 0" stroke="#5C73C2" stroke-width="4" fill="none" opacity=".7"/>`;
    const nk = s.querySelector(".naik"), T = a.t0, D = a.dur;
    ctx.tl.fromTo(nk, { y: 0 }, { y: 1000, duration: D * 0.32, ease: "power2.in", immediateRender: false }, T + 0.4);
    ctx.tl.set(s.querySelector(".wrn"), { opacity: 1 }, T + D * 0.5);
    ctx.tl.set(s.querySelector(".pola"), { opacity: 0 }, T + D * 0.5);
    ctx.tl.to(nk, { y: 0, duration: D * 0.34, ease: "power2.out" }, T + D * 0.55);
    s.querySelectorAll(".riak").forEach((e, i) => ctx.tl.fromTo(e, { attr: { rx: 120, ry: 14 }, opacity: 0.9 }, { attr: { rx: 430, ry: 50 }, opacity: 0, duration: 0.9, ease: "power1.out", immediateRender: false }, T + 0.5 + (i ? D * 0.3 : 0)));
    s.querySelectorAll(".tts").forEach((e, i) => {
      ctx.tl.set(e, { opacity: 0 }, 0);
      for (let t = T + D * 0.85 + i * 0.09; t < a.t1; t += 0.6) ctx.tl.fromTo(e, { attr: { cy: 1174 }, opacity: 1 }, { attr: { cy: 1300 }, opacity: 0.6, duration: 0.45, ease: "power2.in", immediateRender: false }, t);
    });
  },
  lorod(ctx, a, g) {
    const s = kanvas(g);
    const r = rng(9);
    let serpih = "", uap = "", gelembung = "";
    for (let i = 0; i < 14; i++) serpih += `<g transform="translate(${290 + r() * 500} ${1110 + r() * 30})"><path class="sp" d="M0 0 l${6 + r() * 8} ${-3 - r() * 4} l${3 + r() * 5} ${8 + r() * 6} l${-9 - r() * 6} 3z" fill="${P.lilin}" opacity="0"/></g>`;
    for (let i = 0; i < 4; i++) uap += `<path class="uap" d="M${300 + i * 160} 1330 c-24 -40 24 -70 0 -110 s24 -70 0 -110" stroke="#F4EEE2" stroke-width="16" fill="none" stroke-linecap="round" opacity="0"/>`;
    for (let i = 0; i < 9; i++) gelembung += `<circle class="gb" cx="${250 + r() * 580}" cy="1340" r="${6 + r() * 8}" fill="none" stroke="#E6EEF0" stroke-width="3" opacity="0"/>`;
    s.innerHTML = `${kain(`<rect width="${KW}" height="${KH}" fill="${P.indigo}"/><g class="putih">${motif({ w: "#F4F0E6", t: 6 })}</g><g class="lilin">${motif({ w: P.lilin, t: 5 })}</g><g clip-path="url(#bt-klip)"><rect class="kilau" x="-300" width="220" height="${KH}" fill="url(#bt-kilau)" transform="skewX(-18)" opacity="0"/></g>`, { x: 240, y: 440, s: 0.75 })}
      ${serpih}
      <path d="M170 1700 h740 l-50 120 h-640z" fill="#2A2A2C"/><g transform="translate(540 1700)">${[-180, -60, 60, 180].map((x) => `<path class="nyala" d="M${x - 40} 0 q10 -70 40 -100 q30 30 40 100z" fill="#F28C28"/><path class="nyala" d="M${x - 20} 0 q6 -40 20 -60 q14 20 20 60z" fill="#FFD45A"/>`).join("")}</g>
      <path d="M150 1340 C150 1560 230 1690 540 1700 C850 1690 930 1560 930 1340Z" fill="url(#bt-dandang)" stroke="#141416" stroke-width="5"/>
      <ellipse cx="540" cy="1340" rx="400" ry="54" fill="#2E2E32" stroke="#141416" stroke-width="5"/><ellipse cx="540" cy="1344" rx="368" ry="40" fill="#9FB3B8"/>${gelembung}
      <path d="M140 1360 h-40 v40 h46 M940 1360 h40 v40 h-46" stroke="#141416" stroke-width="12" fill="none" stroke-linejoin="round"/>${uap}`;
    const T = a.t0, D = a.dur;
    const putih = [...s.querySelectorAll(".putih .band")], lil = [...s.querySelectorAll(".lilin .band")];
    putih.forEach((e, i) => { ctx.tl.set(e, { opacity: 0 }, 0); ctx.tl.to(e, { opacity: 1, duration: 0.35 }, T + 0.35 + i * 0.13); });
    lil.forEach((e, i) => ctx.tl.to(e, { opacity: 0, duration: 0.35 }, T + 0.35 + i * 0.13));
    s.querySelectorAll(".sp").forEach((e, i) => ctx.tl.fromTo(e, { y: 0, rotation: 0, opacity: 1 }, { y: 230 + (i % 3) * 10, rotation: 140 * (i % 2 ? 1 : -1), opacity: 0.3, duration: 0.7, ease: "power2.in", immediateRender: false }, T + 0.35 + i * 0.09));
    s.querySelectorAll(".uap").forEach((e, i) => { for (let t = T + i * 0.3; t < a.t1; t += 1.2) { ctx.tl.fromTo(e, { y: 0, opacity: 0 }, { y: -130, opacity: 0.55, duration: 0.6, ease: "none", immediateRender: false }, t); ctx.tl.to(e, { y: -260, opacity: 0, duration: 0.6, ease: "none" }, t + 0.6); } });
    s.querySelectorAll(".gb").forEach((e, i) => { for (let t = T + i * 0.17; t < a.t1; t += 0.8) ctx.tl.fromTo(e, { attr: { cy: 1360 }, opacity: 0.9 }, { attr: { cy: 1328 }, opacity: 0, duration: 0.5, ease: "power1.out", immediateRender: false }, t); });
    s.querySelectorAll(".nyala").forEach((e, i) => { for (let t = T; t < a.t1 - 0.25; t += 0.24) { ctx.tl.to(e, { scaleY: i % 2 ? 0.8 : 1.15, transformOrigin: "50% 100%", duration: 0.12 }, t); ctx.tl.to(e, { scaleY: 1, duration: 0.12 }, t + 0.12); } });
    ctx.tl.fromTo(s.querySelector(".kilau"), { attr: { x: -300 }, opacity: 1 }, { attr: { x: 1100 }, duration: 0.8, ease: "power2.inOut", immediateRender: false }, T + D - 1.0);
    ctx.tl.fromTo(s.querySelector(".kain"), { scale: 1 }, { scale: 1.06, transformOrigin: "50% 50%", duration: D, ease: "none", immediateRender: false }, T);
  },
};
adegan.default = adegan.nyanting;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "nyanting", langkah: 1, judul: "Nyanting", teks: "Pola ditimpa *lilin panas* pakai canting.", dur: 3.6 },
    { pakai: "celup", langkah: 2, judul: "Pencelupan", teks: "Bagian berlilin *menolak* warna.", dur: 3.2 },
    { pakai: "lorod", langkah: 3, judul: "Nglorod", teks: "Kain direbus, lilin luruh, *motif putih* muncul.", dur: 3.4 },
  ],
};
