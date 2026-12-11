// 01 · Explainer Datar Kosmik — flat vector luar angkasa ungu, makhluk blob imut, judul tebal atas.
import { h, kanvas, kata, masuk, hidup, kedip, goyang, hitung, kamera, rng } from "../lib/core.js";
import { pasangDefs, defs, butir } from "../lib/tekstur.js";
import { bolaBumi, putarBumi } from "../lib/bumi.js";

export const info = {
  nama: "Explainer Datar Kosmik",
  palet: { langit1: "#1D0D51", langit2: "#3A1F7A", langit3: "#7A2C86", kuning: "#FFD84D", putih: "#FFFFFF", laut: "#3F8FD6", darat: "#5BC26A", pink: "#FF7FA8", hijau: "#62E0A8" },
  font: ["Fredoka 700 (judul)", "Fredoka 500 (label)"],
};
const P = info.palet;

export function setup(ctx) {
  pasangDefs(ctx);
  defs(ctx, `
    <radialGradient id="k-matahari"><stop offset="0" stop-color="#FFF4B0"/><stop offset=".45" stop-color="#FFC93C"/><stop offset="1" stop-color="#FF8A2A"/></radialGradient>
    <radialGradient id="k-sinar"><stop offset="0" stop-color="#FFB547" stop-opacity=".55"/><stop offset="1" stop-color="#FFB547" stop-opacity="0"/></radialGradient>
    <linearGradient id="k-gelap" x1="0" x2="1"><stop offset=".45" stop-color="#0B0630" stop-opacity="0"/><stop offset="1" stop-color="#0B0630" stop-opacity=".55"/></linearGradient>`);
  const bg = ctx.lapis("langit", 0, `background:linear-gradient(180deg,${P.langit1} 0%,${P.langit2} 55%,${P.langit3} 100%)`);
  const s = kanvas(bg);
  const r = rng(11);
  let st = "";
  for (let i = 0; i < 90; i++) st += `<circle cx="${r() * 1080}" cy="${r() * 1920}" r="${0.8 + r() * 2.4}" fill="#fff" opacity="${0.25 + r() * 0.6}"/>`;
  for (let i = 0; i < 6; i++) { const x = r() * 1080, y = r() * 1700; st += `<path d="M${x} ${y - 9}L${x + 2.5} ${y - 2.5}L${x + 9} ${y}L${x + 2.5} ${y + 2.5}L${x} ${y + 9}L${x - 2.5} ${y + 2.5}L${x - 9} ${y}L${x - 2.5} ${y - 2.5}Z" fill="#fff" opacity=".8"/>`; }
  // grid perspektif ungu di bagian bawah (lantai ruang angkasa, seperti referensi)
  let gr = "";
  for (let i = -10; i <= 10; i++) gr += `<path d="M540 1180 L${540 + i * 150} 1920" stroke="#C98BFF" stroke-opacity=".22" stroke-width="2"/>`;
  for (let i = 0; i < 9; i++) { const y = 1180 + i * i * 9.5; gr += `<path d="M0 ${y} H1080" stroke="#C98BFF" stroke-opacity="${0.1 + i * 0.02}" stroke-width="2"/>`; }
  s.innerHTML = st + gr;
  // planet kecil hiasan
  s.insertAdjacentHTML("beforeend", `<g transform="translate(150 640)"><ellipse rx="44" ry="10" fill="none" stroke="#E8B4FF" stroke-width="5" transform="rotate(-18)"/><circle r="24" fill="#B58CFF"/></g><circle cx="960" cy="1180" r="14" fill="${P.hijau}" opacity=".8"/>`);
  hidup(ctx.tl, s, 0, ctx.total, "melayang", { amp: 0.6, per: 5 });
  // label merek kecil di atas
  const tag = h("div", { style: "position:absolute;top:118px;left:50%;transform:translateX(-50%);font:600 26px Fredoka;color:#fff;background:rgba(255,255,255,.14);padding:6px 18px;border-radius:30px;letter-spacing:.02em" , text: "● " + (ctx.N.merek || "MotionStyle") }, ctx.lapis("merek", 60));
  ctx.judul = ctx.lapis("judul", 50);
  butir(ctx, { opacity: 0.08, blend: "overlay" });
}

// Judul atas: kata pop satu-satu, kata *sorot* kuning.
export function teks(ctx, a) {
  const box = h("div", { style: "position:absolute;top:200px;left:80px;right:80px;text-align:" + (a.rata || "center") + ";font:700 78px/1.08 Fredoka;color:#fff;text-shadow:0 6px 0 rgba(20,6,60,.35)" }, ctx.judul);
  box.style.opacity = 0;
  ctx.tl.set(box, { opacity: 1 }, a.t0);
  ctx.tl.set(box, { opacity: 0 }, a.t1);
  kata(box, a, ctx.tl, { mode: "pop", sorot: P.kuning });
}
export function transisi(ctx, prev, a) {
  ctx.tl.fromTo(a.g, { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out", immediateRender: false }, a.t0);
}

// ---------- primitif gaya ----------
// Bumi dengan garis pantai asli (Natural Earth); tengah bola = bujur 115 (Indonesia–Australia).
export function bumi(r = 160, { wajah = false, bujur = 115 } = {}) {
  const muka = wajah ? `<g transform="translate(0 ${r * 0.1})"><circle cx="${-r * 0.28}" cy="0" r="${r * 0.08}" fill="#1b1340"/><circle cx="${r * 0.28}" cy="0" r="${r * 0.08}" fill="#1b1340"/><path d="M${-r * 0.12} ${r * 0.18}q${r * 0.12} ${r * 0.1} ${r * 0.24} 0" stroke="#1b1340" stroke-width="${r * 0.04}" fill="none" stroke-linecap="round"/></g>` : "";
  return bolaBumi(r, { laut: P.laut, darat: P.darat, bujur, kutub: "#F4FBFF" }).replace(/<\/g>$/, `<circle r="${r}" fill="url(#k-gelap)"/>${muka}</g>`);
}
export function matahari(r = 120) {
  return `<g class="matahari"><circle r="${r * 2.2}" fill="url(#k-sinar)"/><circle r="${r}" fill="url(#k-matahari)"/><circle cx="${-r * 0.3}" cy="${-r * 0.35}" r="${r * 0.18}" fill="#fff" opacity=".35"/></g>`;
}
// Makhluk blob imut: warna badan, ekspresi "senang" | "kaget" | "santai"
export function alien(warna = P.pink, eks = "senang", s = 1) {
  const mulut = { senang: `<path d="M-14 18q14 14 28 0" stroke="#3a1030" stroke-width="5" fill="#ff5d7a" stroke-linecap="round"/>`, kaget: `<ellipse cx="0" cy="22" rx="9" ry="12" fill="#3a1030"/>`, santai: `<path d="M-10 20h20" stroke="#3a1030" stroke-width="5" stroke-linecap="round"/>` }[eks];
  return `<g class="alien" transform="scale(${s})"><path d="M0 -70 q4 -30 18 -40" stroke="${warna}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="18" cy="-112" r="9" fill="${P.kuning}"/>
  <path d="M-58 30 C-62 -40 -30 -72 0 -72 C30 -72 62 -40 58 30 C56 58 -56 58 -58 30Z" fill="${warna}"/>
  <path d="M-40 10 C-42 -30 -22 -50 0 -52" stroke="#fff" stroke-opacity=".35" stroke-width="8" fill="none" stroke-linecap="round"/>
  <g class="mata"><ellipse cx="-20" cy="-12" rx="12" ry="15" fill="#fff"/><ellipse cx="20" cy="-12" rx="12" ry="15" fill="#fff"/><circle cx="-18" cy="-9" r="7" fill="#24123e"/><circle cx="22" cy="-9" r="7" fill="#24123e"/><circle cx="-15" cy="-13" r="2.5" fill="#fff"/><circle cx="25" cy="-13" r="2.5" fill="#fff"/></g>
  <ellipse cx="-36" cy="12" rx="9" ry="5" fill="#ff4f86" opacity=".45"/><ellipse cx="36" cy="12" rx="9" ry="5" fill="#ff4f86" opacity=".45"/>${mulut}
  <path d="M-56 20 q-22 6 -26 -14" stroke="${warna}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M56 20 q22 6 26 -14" stroke="${warna}" stroke-width="12" fill="none" stroke-linecap="round"/></g>`;
}

// ---------- adegan contoh ----------
export const adegan = {
  pembuka(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g class="cam"><circle cx="540" cy="1200" r="330" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-dasharray="4 18" stroke-linecap="round"/>
      <g transform="translate(540 1260)">${bumi(290)}</g><g transform="translate(560 1010)"><g class="al">${alien(P.pink, "senang", 1.05)}</g></g>
      <g transform="translate(180 820)"><g class="komet"><path d="M0 0 q60 -40 150 -30" stroke="#FFE69A" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/><circle r="16" fill="#FFE69A"/></g></g></g>`;
    const tl = ctx.tl;
    masuk(tl, s.querySelector(".bumi"), a.t0, "pop", { dur: 0.6 });
    masuk(tl, s.querySelector(".al"), a.t0 + 0.25, "jatuh", { dur: 0.7 });
    putarBumi(tl, s.querySelector(".bumi"), a.t0, a.dur, 22);
    tl.fromTo(s.querySelector(".komet"), { x: -200, y: 120 }, { x: 900, y: -260, duration: a.dur, ease: "none" }, a.t0);
    kedip(tl, s.querySelectorAll(".mata"), a.t0, a.t1);
    kamera(tl, s.querySelector(".cam"), a, { scale: 1 }, { scale: 1.05 });
  },
  angka(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g transform="translate(540 1250)">${bumi(260, { wajah: true })}<ellipse class="orbit" rx="380" ry="90" fill="none" stroke="${P.kuning}" stroke-width="7" filter="url(#nyala)" transform="rotate(-12)"/><path class="panah" d="M-250 -60 A260 260 0 0 1 120 -235" stroke="${P.kuning}" stroke-width="16" fill="none" stroke-linecap="round"/><path class="ujung" d="M110 -262 L150 -228 L100 -205Z" fill="${P.kuning}"/></g>`;
    const n = h("div", { style: `position:absolute;top:620px;left:0;right:0;text-align:center;font:700 150px Fredoka;color:${P.kuning};text-shadow:0 8px 0 rgba(20,6,60,.4)` }, g);
    const u = h("div", { style: "position:absolute;top:790px;left:0;right:0;text-align:center;font:600 44px Fredoka;color:#fff", text: "km per jam" }, g);
    const tl = ctx.tl;
    masuk(tl, s.querySelector("g"), a.t0, "zoom");
    masuk(tl, s.querySelector(".panah"), a.t0 + 0.2, "gambar", { dur: 0.6 });
    masuk(tl, s.querySelector(".orbit"), a.t0 + 0.4, "gambar", { dur: 0.9 });
    masuk(tl, s.querySelector(".ujung"), a.t0 + 0.75, "pop");
    hitung(tl, n, a.t0 + 0.3, 0, 1670, 1.2);
    masuk(tl, u, a.t0 + 0.6, "bawah");
    putarBumi(tl, s.querySelector(".bumi"), a.t0, a.dur, 40);
  },
  terlempar(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g class="shk"><g transform="translate(540 1500)">${bumi(300)}</g>
      <g transform="translate(480 1150)"><g class="al"><g class="garis" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"><path d="M-160 -40h-90"/><path d="M-150 10h-140"/><path d="M-160 60h-80"/></g>${alien(P.hijau, "kaget", 1.1)}</g></g></g>`;
    const tl = ctx.tl, al = s.querySelector(".al");
    tl.set(s.querySelector(".garis"), { opacity: 0 }, 0);
    tl.to(al, { x: 0, duration: 0.5 }, a.t0);
    tl.to(s.querySelector(".garis"), { opacity: 0.8, duration: 0.1 }, a.t0 + 0.9);
    tl.to(al, { x: 760, y: -520, rotation: 35, duration: 1.1, ease: "power3.in" }, a.t0 + 0.9);
    goyang(tl, s.querySelector(".shk"), a.t0 + 0.85, 22);
  },
  // Penutup ramai: Bumi berwajah besar berputar, dua alien duduk di atasnya, matahari pojok, orbit, bintang berkelip.
  cta(ctx, a, g) {
    const s = kanvas(g);
    const kilau = [[150, 980], [930, 1080], [220, 1360], [880, 1420], [480, 880], [140, 1700]].map(([x, y], i) => `<path class="kl" d="M${x} ${y - 22} Q${x + 3} ${y - 3} ${x + 22} ${y} Q${x + 3} ${y + 3} ${x} ${y + 22} Q${x - 3} ${y + 3} ${x - 22} ${y} Q${x - 3} ${y - 3} ${x} ${y - 22}Z" fill="${i % 2 ? P.kuning : "#fff"}"/>`).join("");
    s.innerHTML = `<g class="cam"><g transform="translate(870 800)">${matahari(80)}</g>${kilau}
      <circle cx="540" cy="1480" r="400" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-dasharray="4 18" stroke-linecap="round"/>
      <g transform="translate(540 1500)">${bumi(310, { wajah: true })}</g>
      <g transform="translate(395 1150)"><g class="a1">${alien(P.pink, "senang", 1.05)}</g></g><g transform="translate(690 1165)"><g class="a2">${alien(P.hijau, "senang", 1.05)}</g></g></g>`;
    const btn = h("div", { style: `position:absolute;top:520px;left:50%;transform:translateX(-50%);white-space:nowrap;font:700 40px Fredoka;color:#2a1050;background:${P.kuning};padding:18px 40px;border-radius:60px;box-shadow:0 8px 0 #c79b1d`, text: a.tombol || "Komen MAU, link aku kirim" }, g);
    const tl = ctx.tl;
    masuk(tl, s.querySelector(".bumi"), a.t0, "pop", { dur: 0.6 });
    masuk(tl, s.querySelector(".matahari"), a.t0 + 0.15, "pop", { dur: 0.6 });
    masuk(tl, s.querySelector(".a1"), a.t0 + 0.3, "jatuh", { dur: 0.6 });
    masuk(tl, s.querySelector(".a2"), a.t0 + 0.45, "jatuh", { dur: 0.6 });
    masuk(tl, btn, a.t0 + 0.6, "pop");
    putarBumi(tl, s.querySelector(".bumi"), a.t0, a.dur, 24);
    s.querySelectorAll(".kl").forEach((k, i) => tl.fromTo(k, { opacity: 0.15, scale: 0.5, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1.1, duration: 0.5, yoyo: true, repeat: Math.max(1, Math.floor(a.dur / 0.5) - 1), ease: "sine.inOut", immediateRender: false }, a.t0 + i * 0.17));
    kedip(tl, s.querySelectorAll(".mata"), a.t0, a.t1);
    kamera(tl, s.querySelector(".cam"), a, { scale: 1.04 }, { scale: 1 });
  },
};
adegan.default = adegan.pembuka;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "pembuka", teks: "Gimana kalau Bumi *berhenti* berputar?", dur: 3.2 },
    { pakai: "angka", teks: "Sekarang kita lagi *ngebut* bareng Bumi", dur: 3.0 },
    { pakai: "terlempar", teks: "Kalau mendadak berhenti... semua *terlempar*", dur: 3.0 },
    { pakai: "cta", teks: "Mau bikin video *kayak gini*?", dur: 2.8 },
  ],
};
