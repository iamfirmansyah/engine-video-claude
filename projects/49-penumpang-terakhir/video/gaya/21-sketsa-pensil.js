// 21 · Sketsa Pensil — grafit di kertas, arsiran silang gelap, garis "boil" 8 fps, balon awan putih; cocok cerita sunyi/haru.
// Satu latar utuh berperspektif (contoh: stasiun kecil — kanopi, jam gantung, papan nama, bangku, rel menghilang di cakrawala,
// Kakek BADAN PENUH menunggu); tiap adegan = bidikan kamera ke bagian latar.
import { h, kanvas, kata, masuk, kedip } from "../lib/core.js";
import { pasangDefs, defs, boil, butir, vinyet, kertas } from "../lib/tekstur.js";
import { rng } from "../lib/core.js";
import { insan } from "../lib/insan.js";

export const info = {
  nama: "Sketsa Pensil",
  palet: { kertas: "#E5E2D9", grafit: "#2E2E2C", sedang: "#6D6B69", terang: "#9F9D97", putih: "#F4F2EC" },
  font: ["Patrick Hand (balon awan 60px)", "Caveat 700 (bunyi)"],
  catatan: "stasiun() = satu latar utuh; adegan membidik bagiannya lewat BIDIK {x, y, s}.",
};
const P = info.palet;
const G = `stroke="${P.grafit}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`;
const G2 = `stroke="${P.grafit}" stroke-width="2.5" stroke-linecap="round" fill="none"`;

export function setup(ctx) {
  pasangDefs(ctx);
  defs(ctx, `<filter id="awan-lembut" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10"/></filter><filter id="kabur-tangan"><feGaussianBlur stdDeviation="4"/></filter>`);
  defs(ctx, coretan("coret", 420, 420, 25, 0.75, 1) + coretan("coret-silang", 380, 480, -35, 0.6, 2) + coretan("coret-tipis", 400, 220, 30, 0.45, 3) + coretan("coret-gelap", 360, 900, 40, 0.95, 4) + coretan("coret-gelap2", 360, 900, -48, 0.9, 5) + coretan("coret-tegak", 300, 260, 88, 0.55, 6));
  kertas(ctx, { warna: P.kertas, serat: 0.12, tepi: 0.3 });
  ctx.balon = ctx.lapis("balon", 50);
  boil(ctx, "pensil", 8);
  vinyet(ctx, { kuat: 0.7, warna: "25,25,23" });
  butir(ctx, { opacity: 0.14 });
}
// Balon awan putih kabur (posisi a.balonX/Y), teks tulisan tangan.
export function teks(ctx, a) {
  const x = a.balonX ?? 540, y = a.balonY ?? 300;
  const b = h("div", { style: `position:absolute;left:${x - 420}px;top:${y - 100}px;width:840px;min-height:200px;display:grid;place-items:center` }, ctx.balon);
  h("div", { style: `position:absolute;inset:6px 0;background:${P.putih};border-radius:50%;filter:blur(16px);opacity:.96` }, b);
  const t = h("div", { style: `position:relative;padding:44px 80px;text-align:center;font:400 62px/1.2 'Patrick Hand';color:${P.grafit}` }, b);
  b.style.opacity = 0;
  ctx.tl.to(b, { opacity: 1, duration: 0.25 }, a.t0 + 0.05);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(t, a, ctx.tl, { mode: "muncul" });
}
export function transisi(ctx, prev, a) {
  ctx.tl.fromTo(a.g, { opacity: 0 }, { opacity: 1, duration: 0.4, immediateRender: false }, a.t0);
}

// Pola coretan pensil acak (deterministik): n garis miring ±12° di sekitar sudut, tebal & gelap bervariasi.
export function coretan(id, uk = 160, n = 70, sudut = 25, gelap = 0.7, seed = 1) {
  const r = rng(seed);
  let g = "";
  for (let i = 0; i < n; i++) { const a = ((sudut + (r() - 0.5) * 24) * Math.PI) / 180, x = r() * uk, y = r() * uk, L = 30 + r() * 90; g += `<path d="M${x} ${y} l${Math.cos(a) * L} ${Math.sin(a) * L}" stroke="#2b2b29" stroke-opacity="${gelap * (0.35 + r() * 0.65)}" stroke-width="${0.8 + r() * 1.6}" stroke-linecap="round"/>`; }
  return `<pattern id="${id}" width="${uk}" height="${uk}" patternUnits="userSpaceOnUse">${g}</pattern>`;
}
const arsir = (d, lapis = ["coret", "coret-silang"], isi = P.putih, garis = G) => `<path d="${d}" fill="${isi}"/>${lapis.map((l) => `<path d="${d}" fill="url(#${l})"/>`).join("")}<path d="${d}" fill="none" ${garis}/>`;

// Kakek BADAN PENUH berpeci, kemeja, sarung-celana, membawa rantang (lib/insan.js, garis grafit). Titik kaki (0,0).
const RANTANG = `<g><path d="M-30 -60 q30 -40 60 0" fill="none" stroke="#2E2E2C" stroke-width="4"/><rect x="-36" y="-60" width="72" height="26" rx="6" fill="#d6d2c8" stroke="#2E2E2C" stroke-width="3"/><rect x="-36" y="-34" width="72" height="26" rx="6" fill="#c3bfb5" stroke="#2E2E2C" stroke-width="3"/><rect x="-36" y="-8" width="72" height="26" rx="6" fill="#d6d2c8" stroke="#2E2E2C" stroke-width="3"/></g>`;
export function kakek(eks = "datar") {
  return insan({ garis: P.grafit, tebal: 4, kulit: P.putih, usia: "tua", rambut: "rapi", warnaRambut: "#9F9D97", topi: "peci", warnaTopi: "#3a3937", kumis: true, baju: "kemeja", warnaBaju: "#d6d2c8", warnaBaju2: "#8f8c85", celana: "#8f8c85", sepatu: "sandal", warnaSepatu: "#6D6B69", mata: "hidup", kepala: 1.15, eks, pose: "bawa", bendaK: RANTANG, pipi: false, opBayang: 0.2 });
}

// Stasiun kecil berperspektif (titik hilang 640,880). Titik penting: jam (300,560), kakek (330,1600), ujung rel (650,890).
export function stasiun(eks = "datar") {
  const r = rng(21);
  let bantal = "";
  for (let i = 0, y = 1900; y > 900; i++, y -= 18 + (y - 880) * 0.16) { const k = (y - 880) / 1040; bantal += `<path d="M${650 - 30 * k - 140 * k} ${y.toFixed(0)} H${650 + 400 * k}" stroke="${P.grafit}" stroke-width="${(2 + 10 * k).toFixed(1)}" stroke-linecap="round"/>`; }
  let pohon = "";
  for (let i = 0; i < 9; i++) { const x = 560 + i * 60 + r() * 20, rr = 26 + r() * 20; pohon += `<circle cx="${x.toFixed(0)}" cy="${(860 - rr * 0.6).toFixed(0)}" r="${rr.toFixed(0)}" fill="#8f8c85"/><circle cx="${x.toFixed(0)}" cy="${(860 - rr * 0.6).toFixed(0)}" r="${rr.toFixed(0)}" fill="url(#coret-gelap)"/>`; }
  return `<rect width="1080" height="1920" fill="#cfccc4"/>
  ${arsir("M0 0 H1080 V880 H0Z", ["coret-tipis"], "#d8d5cd", "")}
  <path d="M480 880 L560 800 L640 840 L740 760 L860 830 L1080 790 V880Z" fill="#a29f97"/><path d="M480 880 L560 800 L640 840 L740 760 L860 830 L1080 790" ${G2}/>${pohon}
  ${arsir("M0 880 H1080 V1920 H0Z", ["coret", "coret-silang"], "#b3b0a8", "")}
  <path d="M760 1920 L645 880 M1040 1920 L660 880" ${G} stroke-width="6"/>${bantal}
  ${arsir("M0 1920 L700 1920 L632 880 L0 1060Z", ["coret-silang", "coret-tipis"], "#c9c5bc", "")}<path d="M700 1920 L632 880" ${G} stroke-width="8"/><path d="M680 1920 L628 880" stroke="${P.putih}" stroke-width="10" opacity=".6"/>
  ${arsir("M0 300 H1080 V380 L0 470Z", ["coret-gelap", "coret-gelap2"], "#7d7a73", "")}<path d="M0 470 L1080 380" ${G} stroke-width="6"/>
  ${[160, 520].map((x) => arsir(`M${x} ${470 - x * 0.083} H${x + 24} V1500 H${x}Z`, ["coret-gelap"], "#8a877f")).join("")}
  <g class="papan">${arsir("M470 470 H830 V550 H470Z", ["coret-tipis"], P.putih)}<text x="650" y="525" font-family="Patrick Hand" font-size="44" text-anchor="middle" fill="${P.grafit}">${"KEDUNG RINGIN"}</text><path d="M560 430 V470 M740 425 V470" ${G}/></g>
  <g class="jam"><path d="M300 450 V500" ${G}/><circle cx="300" cy="570" r="72" fill="${P.putih}" ${G} stroke-width="6"/><circle cx="300" cy="570" r="60" fill="none" ${G2}/>${[...Array(12)].map((_, i) => `<path d="M${300 + Math.sin(i * 0.5236) * 50} ${570 - Math.cos(i * 0.5236) * 50} L${300 + Math.sin(i * 0.5236) * 58} ${570 - Math.cos(i * 0.5236) * 58}" ${G} stroke-width="${i % 3 ? 3 : 6}"/>`).join("")}<path class="jarum-j" d="M300 570 L300 532" ${G} stroke-width="8"/><path class="jarum-m" d="M300 570 L340 570" ${G} stroke-width="5"/><circle cx="300" cy="570" r="6" fill="${P.grafit}"/></g>
  <g class="bangku">${arsir("M60 1250 H520 V1290 H60Z", ["coret"], "#cfcbc2")}${arsir("M60 1170 H520 V1205 H60Z", ["coret"], "#cfcbc2")}<path d="M90 1290 V1400 M490 1290 V1400 M90 1205 V1250 M490 1205 V1250" ${G} stroke-width="8"/></g>
  <circle class="lampu" cx="652" cy="884" r="10" fill="#fff" opacity="0"/><circle class="lampu-halo" cx="652" cy="884" r="60" fill="#fff" opacity="0" filter="url(#awan-lembut)"/>
  <ellipse cx="380" cy="1640" rx="130" ry="20" fill="#1a1a18" opacity=".3"/>
  <g transform="translate(380 1640) scale(1.0)"><g class="kakek-w">${kakek(eks)}</g></g>`;
}
// Bidikan kamera ke latar: {x, y} titik pusat, s skala. tween dorong pelan.
const BIDIK = { utuh: [540, 960, 1], jam: [300, 570, 2.4], rel: [650, 900, 2.2], kakek: [380, 1260, 1.35] };
function bidik(tl, el, a, nama, dorong = 0.06) {
  const [x, y, s] = BIDIK[nama], tx = (s2) => `translate(${540 - x * s2} ${1000 - y * s2}) scale(${s2})`;
  const p = { s };
  el.setAttribute("transform", tx(s));
  tl.fromTo(p, { s }, { s: s * (1 + dorong), duration: a.dur, ease: "sine.inOut", immediateRender: false, onUpdate: () => el.setAttribute("transform", tx(p.s)) }, a.t0);
}

export const adegan = {
  // Kakek berdiri di peron membawa rantang; menoleh ke ujung rel.
  peron(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g class="kam" filter="url(#pensil)">${stasiun("datar")}</g>`;
    const tl = ctx.tl;
    bidik(tl, s.querySelector(".kam"), a, "kakek", 0.05);
    const kp = s.querySelector(".kakek-w .kepala");
    if (kp) tl.fromTo(kp, { rotation: 0 }, { rotation: 8, svgOrigin: "0 -540", duration: 0.5, ease: "power2.out", immediateRender: false }, a.t0 + 1.4);
    kedip(tl, s.querySelector(".mata"), a.t0, a.t1, 5);
  },
  // Close-up jam gantung: jarum menit bergerak maju (waktu berlalu).
  jam(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g class="kam" filter="url(#pensil)">${stasiun()}</g><text class="bunyi" x="640" y="520" font-family="Caveat" font-weight="700" font-size="96" fill="${P.putih}" transform="rotate(-8 640 520)">tik… tik…</text>`;
    const tl = ctx.tl;
    bidik(tl, s.querySelector(".kam"), a, "jam", 0.06);
    tl.fromTo(s.querySelector(".jarum-m"), { rotation: 0 }, { rotation: 300, svgOrigin: "300 570", duration: a.dur, ease: "none", immediateRender: false }, a.t0);
    tl.fromTo(s.querySelector(".jarum-j"), { rotation: 0 }, { rotation: 25, svgOrigin: "300 570", duration: a.dur, ease: "none", immediateRender: false }, a.t0);
    masuk(tl, s.querySelector(".bunyi"), a.t0 + 0.6, "pudar", { dur: 0.3 });
  },
  // Ujung rel: lampu kereta kecil muncul dan membesar; bunyi klakson.
  rel(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g class="kam" filter="url(#pensil)">${stasiun()}</g><text class="bunyi" x="140" y="700" font-family="Caveat" font-weight="700" font-size="110" fill="${P.putih}" transform="rotate(-6 140 700)">teeet…</text>`;
    const tl = ctx.tl;
    bidik(tl, s.querySelector(".kam"), a, "rel", 0.1);
    tl.fromTo(s.querySelector(".lampu"), { opacity: 0, attr: { r: 4 } }, { opacity: 1, attr: { r: 14 }, duration: a.dur * 0.7, ease: "power1.in", immediateRender: false }, a.t0 + 0.6);
    tl.fromTo(s.querySelector(".lampu-halo"), { opacity: 0 }, { opacity: 0.9, duration: a.dur * 0.7, ease: "power1.in", immediateRender: false }, a.t0 + 0.6);
    masuk(tl, s.querySelector(".bunyi"), a.t0 + a.dur * 0.55, "pop", { dur: 0.2 });
  },
  cta(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g filter="url(#pensil)">${stasiun()}</g><rect width="1080" height="1920" fill="#1a1a18" opacity=".45"/>`;
    const t = h("div", { style: `position:absolute;top:700px;left:90px;right:90px;padding:50px 30px;text-align:center;font:400 74px/1.2 'Patrick Hand';color:${P.grafit};background:${P.putih};border-radius:48% 52% 46% 54%/50%;box-shadow:0 0 40px 20px ${P.putih}`, html: `Mau bikin video<br>kayak gini?<br><span style="font-size:54px;border-bottom:4px solid ${P.grafit}">Komen MAU, link aku kirim</span>` }, g);
    masuk(ctx.tl, t, a.t0 + 0.2, "pudar", { dur: 0.6 });
  },
};
adegan.default = adegan.peron;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "peron", teks: "Tiap Kamis sore, Kakek ke stasiun kecil ini.", balonY: 300, dur: 3.4 },
    { pakai: "jam", teks: "Keretanya selalu telat. Kakek tetap menunggu.", balonY: 300, dur: 3.0 },
    { pakai: "rel", teks: "Lalu dari ujung rel... ada lampu kecil.", balonY: 300, dur: 3.4 },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.4 },
  ],
};
