// 33 · Testimoni Chat — krem hangat dengan uap/bintik melayang, header merek + rating, kartu ulasan dengan avatar
// ilustrasi (bukan emoji), kata sorot dilingkari merah tangan, kartu ilustrasi berwarna (garis tergambar + kilau),
// indikator "ulasan 1 dari 4", balasan admin, rating bergulir, tumpukan kartu ulasan, layanan + tombol chat.
// Contoh bisnis fiktif: katering rumahan "Dapur Bu Sri".
import { h, kata, masuk, hitung, gambar, rng } from "../lib/core.js";
import { gaya } from "../lib/ui.js";
import { butir } from "../lib/tekstur.js";

export const info = {
  nama: "Testimoni Chat",
  palet: { latar1: "#F6F1E4", latar2: "#EDE3CC", utama: "#2F7D4F", utama2: "#4F9E6C", oranye: "#E8833A", bintang: "#F2B12E", merah: "#E5484D", teks: "#23302A", kartu: "#E6F0E2" },
  font: ["EB Garamond 600 (judul serif 92px)", "Inter (kartu 56px)", "Caveat 700 (catatan tangan 50px)"],
  catatan: "Avatar: avatar('hijab'|'janggut'|'rambut'|'peci'|'kacamata'). Ilustrasi berwarna: ILUS.nasiKotak / ILUS.rantang / ILUS.rendang / ILUS.sambal / ILUS.mobil (path .gr tergambar, .kl kilau). Adegan: pembuka · ulasan · balas · rating · tumpuk · layanan.",
};
const P = info.palet;
const KUL = { a: "#C98A62", b: "#8E5B3E", c: "#F1C7A5", d: "#E0A878" };
// Avatar ilustrasi bulat (SVG).
export function avatar(jenis = "hijab", bg = "#F4C6A8", uk = 130) {
  const muka = (k) => `<ellipse cx="50" cy="52" rx="22" ry="25" fill="${k}"/><circle cx="42" cy="50" r="2.6" fill="#23302A"/><circle cx="58" cy="50" r="2.6" fill="#23302A"/><path d="M43 61 q7 6 14 0" stroke="#23302A" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="37" cy="58" r="4" fill="#E88A7A" opacity=".5"/><circle cx="63" cy="58" r="4" fill="#E88A7A" opacity=".5"/>`;
  const isi = {
    hijab: `<path d="M18 100 C18 70 30 40 50 34 C70 40 82 70 82 100Z" fill="#3C8C6A"/><path d="M24 62 C22 30 78 30 76 62 C76 80 66 88 50 90 C34 88 24 80 24 62Z" fill="#5DB08A"/>${muka(KUL.a)}`,
    janggut: `<path d="M14 100 C16 78 34 72 50 72 C66 72 84 78 86 100Z" fill="#C0563A"/>${muka(KUL.b)}<path d="M28 50 C26 24 74 24 72 50 C70 38 30 38 28 50Z" fill="#2A1E18"/><path d="M30 56 C32 82 68 82 70 56 C64 70 36 70 30 56Z" fill="#2A1E18"/>`,
    rambut: `<path d="M14 100 C16 78 34 72 50 72 C66 72 84 78 86 100Z" fill="#7A5CC0"/><path d="M24 64 C18 24 82 24 76 64 L80 86 C70 70 30 70 20 86Z" fill="#3A2418"/>${muka(KUL.c)}<path d="M28 44 C34 30 66 28 72 46 C60 36 40 36 28 44Z" fill="#3A2418"/>`,
    peci: `<path d="M14 100 C16 78 34 72 50 72 C66 72 84 78 86 100Z" fill="#3E6FB0"/>${muka(KUL.a)}<path d="M30 34 L32 22 H68 L70 34Z" fill="#1E1E1E"/><path d="M40 70 q10 -4 20 0" stroke="#EEE" stroke-width="5" stroke-linecap="round"/>`,
    kacamata: `<path d="M14 100 C16 78 34 72 50 72 C66 72 84 78 86 100Z" fill="#E8833A"/>${muka(KUL.d)}<path d="M27 46 C26 22 74 22 73 46 C66 34 34 34 27 46Z" fill="#4A3020"/><circle cx="42" cy="50" r="8" fill="none" stroke="#23302A" stroke-width="2.4"/><circle cx="58" cy="50" r="8" fill="none" stroke="#23302A" stroke-width="2.4"/><path d="M50 50 h0" stroke="#23302A"/>`,
  }[jenis];
  return `<svg viewBox="0 0 100 100" width="${uk}" height="${uk}" style="border-radius:50%;background:${bg};border:5px solid #fff;box-shadow:0 6px 14px rgba(0,0,0,.14);overflow:hidden">${isi}</svg>`;
}
const bintang = (n) => [...Array(5)].map((_, i) => `<span style="color:${i < n ? P.bintang : "#D8D4C8"};-webkit-text-stroke:2px ${P.teks}">★</span>`).join("");
const sg = (c = P.teks, w = 5) => `stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const kilau = (x, y, s = 1) => `<path class="kl" d="M${x} ${y - 22 * s} Q${x + 3 * s} ${y - 3 * s} ${x + 22 * s} ${y} Q${x + 3 * s} ${y + 3 * s} ${x} ${y + 22 * s} Q${x - 3 * s} ${y + 3 * s} ${x - 22 * s} ${y} Q${x - 3 * s} ${y - 3 * s} ${x} ${y - 22 * s}Z" fill="${P.bintang}" stroke="${P.teks}" stroke-width="3"/>`;
const uap = (x, y) => `<path class="gr" d="M${x} ${y} q-14 -18 0 -36 q14 -18 0 -36" fill="none" ${sg("#B8B2A0", 5)}/>`;
const kotakNasi = (x, y, isi = true) => `<g transform="translate(${x} ${y})"><path d="M-80 0 L80 0 L70 56 H-70Z" fill="#F7F1E3" ${sg()}/><path d="M-80 0 L80 0" ${sg()}/>${isi ? `<path d="M-74 -4 Q-40 -46 -8 -4Z" fill="#FFFDF7" ${sg(P.teks, 4)}/><path d="M-4 -4 q8 -22 26 -18 q16 0 18 18z" fill="#6B3A1E" ${sg(P.teks, 4)}/><circle cx="52" cy="-12" r="14" fill="#FFF6DC" ${sg(P.teks, 4)}/><circle cx="52" cy="-12" r="6" fill="#F2B12E"/><path d="M28 -6 q6 -10 14 0z" fill="${P.merah}"/><ellipse cx="-50" cy="-30" rx="6" ry="3" fill="#7BBF6A"/>` : `<path d="M-80 0 L-60 -40 H60 L80 0" fill="#EFE6D0" ${sg()}/>`}<path d="M-60 24 h120" ${sg("#D9CFB6", 4)}/></g>`;
// Ilustrasi berwarna (viewBox 0 0 400 300).
export const ILUS = {
  nasiKotak: `<rect x="0" y="0" width="400" height="300" fill="#FFF7E6"/>${kotakNasi(120, 250, false)}${kotakNasi(120, 196, false)}${kotakNasi(120, 142, true)}${uap(90, 110)}${uap(130, 104)}${uap(170, 112)}
    <g transform="translate(300 130)"><rect class="gr" x="-62" y="-70" width="124" height="150" rx="12" fill="#fff" ${sg()}/><rect x="-26" y="-82" width="52" height="24" rx="8" fill="${P.utama}" ${sg(P.teks, 4)}/>${[0, 1, 2].map((i) => `<path class="gr" d="M-40 ${-28 + i * 34} l10 10 l18 -20" fill="none" ${sg(P.utama, 6)}/><path d="M-6 ${-22 + i * 34} h40" ${sg("#C8C2B0", 5)}/>`).join("")}</g>${kilau(220, 70)}${kilau(360, 250, 0.7)}`,
  rantang: `<rect x="0" y="0" width="400" height="300" fill="#EAF4EC"/>${uap(150, 70)}${uap(190, 62)}${uap(230, 70)}
    <path class="gr" d="M140 92 Q200 40 260 92" fill="none" ${sg("#8E9AA4", 8)}/>${[0, 1, 2].map((i) => `<g transform="translate(200 ${118 + i * 52})"><rect x="-74" y="-22" width="148" height="48" rx="12" fill="${["#E8833A", "#2F7D4F", "#F2B12E"][i]}" ${sg()}/><path d="M-74 -6 h148" ${sg("#fff", 3)} opacity=".6"/><rect x="-84" y="-2" width="12" height="16" rx="3" fill="#C9D1D8" ${sg(P.teks, 3)}/><rect x="72" y="-2" width="12" height="16" rx="3" fill="#C9D1D8" ${sg(P.teks, 3)}/></g>`).join("")}
    <g transform="translate(320 120) rotate(6)"><rect class="gr" x="-56" y="-60" width="112" height="130" rx="8" fill="#fff" ${sg()}/><text x="0" y="-32" font-family="Inter" font-weight="800" font-size="16" text-anchor="middle" fill="${P.utama}">MENU</text>${["Sen", "Sel", "Rab", "Kam"].map((d, i) => `<text x="-40" y="${-8 + i * 20}" font-family="Inter" font-weight="700" font-size="14" fill="${P.teks}">${d}</text><path d="M-6 ${-12 + i * 20} h44" ${sg("#C8C2B0", 4)}/>`).join("")}</g>${kilau(80, 90, 0.8)}${kilau(340, 250, 0.6)}`,
  rendang: `<rect x="0" y="0" width="400" height="300" fill="#FBEFD9"/><ellipse cx="200" cy="168" rx="170" ry="112" fill="#fff" ${sg()}/><ellipse cx="200" cy="168" rx="132" ry="84" fill="#F6F1E6" ${sg("#D9CFB6", 3)}/>
    <path class="gr" d="M110 170 Q120 100 190 104 Q232 110 232 172 Q170 196 110 170Z" fill="#FFFDF6" ${sg()}/>${[[150, 130], [175, 150], [140, 160], [200, 130]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="1.6" fill="#D9CFB6"/>`).join("")}
    ${[[260, 150, 28, -10], [290, 190, 24, 20], [240, 200, 22, 5]].map(([x, y, r, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M${-r} ${-r * 0.4} Q${-r} ${-r} 0 ${-r * 0.9} Q${r} ${-r} ${r} 0 Q${r * 0.8} ${r * 0.8} 0 ${r * 0.7} Q${-r} ${r * 0.6} ${-r} ${-r * 0.4}Z" fill="#5A2E14" ${sg(P.teks, 4)}/><path d="M${-r * 0.5} ${-r * 0.5} q${r * 0.4} -6 ${r * 0.8} 0" stroke="#A8642E" stroke-width="5" fill="none" stroke-linecap="round"/></g>`).join("")}
    <path d="M150 230 q16 -14 32 0 q-16 14 -32 0z" fill="${P.merah}" ${sg(P.teks, 3)}/><path d="M110 210 q30 -40 70 -40" stroke="#5BA877" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M360 60 L340 260" ${sg("#9AA3AD", 8)}/><ellipse cx="362" cy="52" rx="12" ry="20" fill="#C9D1D8" ${sg(P.teks, 3)}/>${kilau(320, 110, 0.7)}${kilau(90, 80)}`,
  sambal: `<rect x="0" y="0" width="400" height="300" fill="#FDF0E6"/><ellipse cx="190" cy="250" rx="150" ry="22" fill="#000" opacity=".1"/><path class="gr" d="M60 170 Q60 250 190 252 Q320 250 320 170Z" fill="#8E8880" ${sg()}/><ellipse cx="190" cy="170" rx="130" ry="34" fill="#A9A39A" ${sg()}/><ellipse cx="190" cy="172" rx="104" ry="24" fill="${P.merah}"/>${[...Array(14)].map((_, i) => `<circle cx="${110 + (i * 37) % 160}" cy="${164 + (i * 13) % 16}" r="${3 + (i % 3)}" fill="${i % 2 ? "#F2D06B" : "#B8231C"}"/>`).join("")}
    <path d="M250 120 L330 40" stroke="#6E6860" stroke-width="26" stroke-linecap="round"/><path d="M250 120 L330 40" stroke="#8E8880" stroke-width="14" stroke-linecap="round"/>
    <g transform="translate(340 200) rotate(-30)"><path d="M-40 0 Q0 -14 40 -4 Q46 6 40 10 Q0 14 -40 6Z" fill="${P.merah}" ${sg(P.teks, 4)}/><path d="M-40 2 l-14 -8" ${sg("#3E8E3A", 6)}/></g><g transform="translate(60 110) rotate(20)"><path d="M-34 0 Q0 -12 34 -4 Q38 6 34 8 Q0 12 -34 6Z" fill="#E8452A" ${sg(P.teks, 4)}/><path d="M-34 2 l-12 -8" ${sg("#3E8E3A", 6)}/></g>${kilau(120, 60, 0.8)}`,
  mobil: `<g transform="translate(200 160)"><path d="M-150 -70 H40 V40 H-150Z" fill="#fff" ${sg()}/><path d="M40 -46 H100 L136 -6 V40 H40Z" fill="${P.utama}" ${sg()}/><path d="M54 -36 H94 L118 -8 H54Z" fill="#CFE8F4" ${sg(P.teks, 4)}/><text x="-55" y="-4" font-family="Inter" font-weight="800" font-size="22" text-anchor="middle" fill="${P.utama}">DAPUR BU SRI</text><circle cx="-100" cy="44" r="24" fill="#333" ${sg()}/><circle cx="90" cy="44" r="24" fill="#333" ${sg()}/><circle cx="-100" cy="44" r="9" fill="#ccc"/><circle cx="90" cy="44" r="9" fill="#ccc"/><path d="M-200 -40 h-40 M-190 -10 h-60 M-200 20 h-36" ${sg("#B8B2A0", 6)}/></g>`,
};

export function setup(ctx) {
  gaya(ctx, `.ul{position:absolute;left:50px;right:50px;background:#FFFDF8;border:4px solid ${P.teks};border-radius:34px;padding:40px 44px 42px;box-shadow:0 10px 0 ${P.teks}12,0 22px 44px rgba(47,125,79,.16);font:600 56px/1.3 Inter;color:${P.teks}}.ul .nm{font:800 44px Inter}.ul .st{font-size:42px;letter-spacing:4px}`);
  ctx.lapis("latar", 0, `background:linear-gradient(180deg,${P.latar1},${P.latar2})`);
  const r = rng(33), gel = ctx.lapis("gelembung", 2);
  ctx.gelembung = [...Array(12)].map((_, i) => { const uk = 14 + r() * 40; return h("div", { style: `position:absolute;left:${r() * 1040}px;top:${300 + r() * 1500}px;width:${uk}px;height:${uk}px;border-radius:50%;background:${[P.bintang, P.utama2, P.oranye][i % 3]};opacity:.18;filter:blur(2px)` }, gel); });
  ctx.gelembung.forEach((b, i) => ctx.tl.fromTo(b, { y: 0 }, { y: -220 - (i % 3) * 120, x: (i % 2 ? 40 : -40), duration: ctx.total, ease: "none", immediateRender: false }, 0));
  const L = ctx.lapis("header", 40);
  L.innerHTML = `<div style="position:absolute;top:150px;left:60px;display:flex;gap:18px;align-items:center;font:800 42px Inter;color:${P.teks}"><div style="width:84px;height:84px;border-radius:50%;background:${P.utama};display:grid;place-items:center"><svg viewBox="0 0 40 40" width="50"><path d="M6 20 H34 Q34 32 20 33 Q6 32 6 20Z" fill="#fff"/><path d="M12 16 q8 -10 16 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M15 9 q-2 -3 0 -6 M20 9 q-2 -3 0 -6 M25 9 q-2 -3 0 -6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg></div><div>${ctx.N.merek || "Dapur Bu Sri"}<div style="font:500 28px Inter;opacity:.6">${ctx.N.sub || "katering rumahan"}</div></div></div>
  <div style="position:absolute;top:166px;right:60px;border:3px solid ${P.teks};background:#fff;border-radius:40px;padding:10px 22px;font:800 34px Inter;color:${P.teks}"><span style="color:${P.merah}">♥</span> ${ctx.N.lencana || "9/10"} <span style="font:500 24px Inter;opacity:.6">${ctx.N.lencanaSub || "pesan lagi"}</span></div>
  <div style="position:absolute;bottom:150px;left:0;right:0;text-align:center;font:500 22px Inter;color:${P.teks};opacity:.35">nama, toko, dan ulasan dalam video ini fiktif (contoh)</div>`;
  ctx.judul = ctx.lapis("judul", 50);
  butir(ctx, { opacity: 0.05 });
}
export function teks(ctx, a) {
  if (!a.judul) return;
  const b = h("div", { style: `position:absolute;top:470px;left:80px;right:80px;text-align:center;font:600 96px/1.08 'EB Garamond';color:${P.teks}` }, ctx.judul);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "naik", sorot: P.utama });
}
// Kartu ulasan: titik mengetik lalu teks; kata *sorot* dilingkari merah tangan.
export function ulasan(ctx, g, a, u, { y = 600, t = a.t0 + 0.2, rot = 0 } = {}) {
  const k = h("div", { class: "ul", style: `top:${y}px;transform:rotate(${rot}deg)` }, g);
  k.innerHTML = `<div style="position:absolute;left:-34px;top:-64px">${avatar(u.avatar, u.bg, 150)}</div><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;padding-left:120px"><div class="nm">${u.nama} <span style="font:500 26px Inter;opacity:.55">${u.ket || ""}</span></div><div class="st">${bintang(u.bintang ?? 5)}</div></div><div class="ketik" style="font:800 46px Inter;color:#bbb">• • •</div><div class="tx"></div>`;
  masuk(ctx.tl, k, t, "bawah", { dur: 0.4 });
  ctx.tl.set(k.querySelector(".ketik"), { display: "none" }, t + 0.7);
  const tx = k.querySelector(".tx");
  tx.innerHTML = u.teks.replace(/\*(.+?)\*/g, `<span class="sr" style="position:relative;white-space:nowrap">$1<svg style="position:absolute;left:-14px;top:-10px;overflow:visible" width="calc(100% + 28px)" height="calc(100% + 20px)" viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M6 30 C-6 14 20 2 52 3 C86 4 104 14 96 28 C88 40 30 42 4 30" stroke="${P.merah}" stroke-width="4" fill="none" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg></span>`);
  ctx.tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, t + 0.7);
  tx.style.opacity = 0;
  k.querySelectorAll(".sr path").forEach((p) => gambar(ctx.tl, p, t + 1.0, 0.45));
  return k;
}
const indikator = (g, ke, dari) => h("div", { style: `position:absolute;top:330px;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:12px;font:700 30px Inter;color:${P.teks};opacity:.75`, html: `cerita ${ke}/${dari}<span style="width:14px"></span>${[...Array(dari)].map((_, i) => `<span style="width:${i === ke - 1 ? 54 : 16}px;height:16px;border-radius:8px;background:${i < ke ? P.utama : "#D4DCCF"}"></span>`).join("")}` }, g);
// Kartu ilustrasi berwarna miring + catatan tangan; garis .gr tergambar, kilau .kl berdenyut.
function kartuIlus(ctx, g, a, nama, catatan, { x = 130, y = 1080, rot = -3, t = a.t0 + 1.2 } = {}) {
  const k = h("div", { style: `position:absolute;left:${x}px;top:${y}px;width:620px;height:465px;background:${P.kartu};border:4px solid ${P.teks};border-radius:30px;transform:rotate(${rot}deg);box-shadow:0 14px 30px rgba(0,0,0,.14);overflow:visible`, html: `<svg viewBox="0 0 400 300" width="612" height="457" style="border-radius:26px;display:block">${ILUS[nama] || ""}</svg><div style="position:absolute;bottom:-78px;left:16px;font:700 52px Caveat;color:${P.utama}">${catatan || ""}</div>` }, g);
  masuk(ctx.tl, k, t, "pop");
  gambar(ctx.tl, k.querySelectorAll(".gr"), t + 0.2, 0.5);
  k.querySelectorAll(".kl").forEach((e, i) => { ctx.tl.fromTo(e, { scale: 0, rotation: -40 }, { scale: 1, rotation: 0, transformOrigin: "50% 50%", duration: 0.35, ease: "back.out(3)", immediateRender: false }, t + 0.8 + i * 0.12); ctx.tl.to(e, { scale: 0.75, transformOrigin: "50% 50%", duration: 0.25, yoyo: true, repeat: 1 }, t + 1.3 + i * 0.12); });
  const mob = k.querySelector(".mob"); if (mob) ctx.tl.fromTo(mob, { x: -160 }, { x: 0, duration: 0.9, ease: "power2.out", immediateRender: false }, t + 0.3);
  return k;
}
const AV4 = [["hijab", "#F4D9B8"], ["janggut", "#F6D2C4"], ["kacamata", "#F7E2A0"], ["peci", "#CFE4F5"]];

export const adegan = {
  pembuka(ctx, a, g) {
    const av = h("div", { style: `position:absolute;top:980px;left:0;right:0;display:flex;justify-content:center;gap:26px` }, g);
    av.innerHTML = AV4.map(([j, b]) => avatar(j, b, 190)).join("");
    [...av.children].forEach((c, i) => { masuk(ctx.tl, c, a.t0 + 0.6 + i * 0.15, "pop"); ctx.tl.to(c, { y: -18, duration: 0.3, yoyo: true, repeat: 1, ease: "sine.inOut" }, a.t0 + 1.4 + i * 0.12); });
    const bb = h("div", { style: `position:absolute;top:1210px;left:0;right:0;display:flex;justify-content:center;gap:26px` }, g);
    bb.innerHTML = `<span style="display:inline-block;background:${P.utama};color:#fff;border-radius:30px;padding:12px 30px;font:700 34px Inter">${a.grup || "Grup Langganan Bu Sri · 214 anggota"}</span>`;
    masuk(ctx.tl, bb.firstChild, a.t0 + 1.0, "pop");
    const n = h("div", { style: `position:absolute;top:870px;left:0;right:0;text-align:center;font:700 54px Caveat;color:${P.utama2}`, text: a.catatan || "diambil dari grup WA pelanggan" }, g);
    masuk(ctx.tl, n, a.t0 + 0.4, "pudar");
  },
  // Satu ulasan besar per adegan + kartu ilustrasi di bawahnya.
  ulasan(ctx, a, g) {
    const u = (a.ulasan || [])[0];
    if (!u) return;
    indikator(g, a.ke || 1, a.dari || 4);
    ulasan(ctx, g, a, u, { y: 470, t: a.t0 + 0.2, rot: -1 });
    if (u.ilustrasi) kartuIlus(ctx, g, a, u.ilustrasi, u.catatan, { x: a.ke % 2 ? 130 : 330, rot: a.ke % 2 ? -3 : 3 });
  },
  // Ulasan kritik (bintang 4) + balasan admin bergelembung hijau dengan logo.
  balas(ctx, a, g) {
    const u = (a.ulasan || [])[0];
    indikator(g, a.ke || 4, a.dari || 4);
    ulasan(ctx, g, a, u, { y: 470, t: a.t0 + 0.2, rot: 1 });
    if (u.ilustrasi) kartuIlus(ctx, g, a, u.ilustrasi, u.catatan, { x: 360, y: 980, rot: 4, t: a.t0 + 0.9 });
    const c = h("div", { style: `position:absolute;left:70px;right:170px;top:1540px;background:${P.utama};color:#fff;border-radius:34px 34px 34px 8px;padding:30px 36px;font:600 46px/1.3 Inter;box-shadow:0 14px 30px rgba(47,125,79,.35)`, html: `<div style="font:700 26px Inter;opacity:.8;margin-bottom:8px">admin · ${ctx.N.merek || "Dapur Bu Sri"}</div>${a.balasan || ""}<div style="position:absolute;right:-90px;top:-30px;width:110px;height:110px;border-radius:50%;background:#fff;border:5px solid ${P.utama};display:grid;place-items:center"><svg viewBox="0 0 40 40" width="64"><path d="M6 20 H34 Q34 32 20 33 Q6 32 6 20Z" fill="${P.utama}"/><path d="M15 9 q-2 -3 0 -6 M20 9 q-2 -3 0 -6 M25 9 q-2 -3 0 -6" stroke="${P.utama}" stroke-width="2" fill="none" stroke-linecap="round"/></svg></div>` }, g);
    masuk(ctx.tl, c, a.t0 + a.dur * 0.55, "bawah", { dur: 0.35 });
    const n = h("div", { style: `position:absolute;left:70px;top:1450px;font:700 52px Caveat;color:${P.utama2};transform:rotate(-4deg)`, text: a.catatanBalas || "dibalas 5 menit kemudian ↘" }, g);
    masuk(ctx.tl, n, a.t0 + a.dur * 0.45, "pudar");
  },
  // Rating bergulir + avatar pelanggan.
  rating(ctx, a, g) {
    const n = h("div", { style: `position:absolute;top:480px;left:0;right:0;text-align:center;font:600 300px/1 'EB Garamond';color:${P.teks}`, html: `<span class="v"></span><span style="font-size:110px;opacity:.5">/10</span>` }, g);
    h("div", { style: `position:absolute;top:400px;left:0;right:0;text-align:center;font:700 54px Caveat;color:${P.utama2}`, text: a.labelAngka || "yang pesan lagi bulan depan" }, g);
    hitung(ctx.tl, n.querySelector(".v"), a.t0 + 0.2, 0, a.angka ?? 9, 1.4, { fmt: (v) => String(Math.round(v)) });
    const s = h("div", { style: `position:absolute;top:850px;left:0;right:0;text-align:center;font-size:100px;letter-spacing:10px`, html: bintang(5) }, g);
    masuk(ctx.tl, s, a.t0 + 1.2, "pop");
    h("div", { style: `position:absolute;top:1000px;left:0;right:0;text-align:center;font:800 44px Inter;color:${P.teks}`, html: a.dari2 || `dari <span style="background:${P.bintang}55;padding:0 10px">300 pelanggan</span> bulan ini` }, g);
    // tumpukan kartu ulasan kecil
    const kecil = (nama, av, bg, t, x, y, r) => `<div class="kc" style="position:absolute;left:${x}px;top:${y}px;width:600px;background:#FFFDF8;border:4px solid ${P.teks};border-radius:26px;padding:26px 30px 26px 140px;transform:rotate(${r}deg);box-shadow:0 12px 24px rgba(0,0,0,.12);font:600 38px/1.25 Inter;color:${P.teks}"><div style="position:absolute;left:18px;top:22px">${avatar(av, bg, 100)}</div><div style="font:800 34px Inter">${nama} <span style="color:${P.bintang};-webkit-text-stroke:1.5px ${P.teks}">★★★★★</span></div>${t}</div>`;
    const tum = h("div", { style: "position:absolute;inset:0", html: kecil("Bu Lastri", "hijab", "#F4D9B8", "Langganan sejak Maret.", 120, 1160, -4) + kecil("Mbak Rina", "rambut", "#F6D2C4", "Menunya nggak bosenin.", 300, 1300, 3) + kecil("Kak Sinta", "kacamata", "#F7E2A0", "Rendangnya juara!", 160, 1440, -2) }, g);
    tum.querySelectorAll(".kc").forEach((k, i) => masuk(ctx.tl, k, a.t0 + 1.5 + i * 0.25, "bawah", { dur: 0.3 }));
  },
  // Layanan andalan + mobil antar + tombol chat + gelembung chat merek.
  layanan(ctx, a, g) {
    const j = h("div", { style: `position:absolute;top:560px;left:60px;right:60px;text-align:center;font:600 100px/1.05 'EB Garamond';color:${P.teks}`, html: a.layanan || `Langganan mingguan<br><span style="background:${P.bintang}88;padding:0 16px">hemat 15%</span>` }, g);
    masuk(ctx.tl, j, a.t0 + 0.1, "bawah");
    const m = h("div", { style: `position:absolute;left:140px;top:860px;width:800px;height:420px`, html: `<svg viewBox="0 0 400 300" width="800" height="600" style="overflow:visible">${ILUS.mobil}</svg>` }, g);
    ctx.tl.fromTo(m, { x: -900 }, { x: 0, duration: 0.8, ease: "power3.out", immediateRender: false }, a.t0 + 0.4);
    const b = h("div", { style: `position:absolute;top:1380px;left:50%;transform:translateX(-50%);white-space:nowrap;background:${P.utama};color:#fff;font:800 54px Inter;padding:30px 64px;border-radius:60px;box-shadow:0 8px 0 #1E5434,0 18px 30px rgba(47,125,79,.35)`, text: a.tombol || "Coba seminggu →" }, g);
    masuk(ctx.tl, b, a.t0 + 1.1, "pop");
    ctx.tl.to(b, { scale: 1.06, duration: 0.3, yoyo: true, repeat: 1 }, a.t0 + 1.8);
    const cb = h("div", { style: `position:absolute;right:70px;top:1560px;background:${P.utama};color:#fff;border-radius:30px 30px 8px 30px;padding:18px 28px;font:800 34px Inter;box-shadow:0 10px 20px rgba(0,0,0,.2)`, html: `${ctx.N.merek || "Dapur Bu Sri"}<div style="font:800 30px Inter;opacity:.8;letter-spacing:6px">• • •</div>` }, g);
    masuk(ctx.tl, cb, a.t0 + 1.5, "pop");
  },
};
adegan.default = adegan.pembuka;

export const contoh = {
  merek: "Dapur Bu Sri",
  sub: "katering rumahan",
  adegan: [
    { pakai: "pembuka", judul: true, teks: "Bukan kata kami, *kata piring kosong*.", dur: 2.6 },
    { pakai: "ulasan", tanpaTeks: true, teks: "", ke: 1, ulasan: [{ nama: "Bu Lastri", ket: "guru SD", avatar: "hijab", bg: "#F4D9B8", teks: "Rapat guru 50 orang, *nggak ada yang nambah sendok*.", ilustrasi: "nasiKotak", catatan: "50 kotak, 50 senyum" }], dur: 3.4 },
    { pakai: "ulasan", tanpaTeks: true, teks: "", ke: 2, ulasan: [{ nama: "Mbak Rina", ket: "baru melahirkan", avatar: "rambut", bg: "#F6D2C4", teks: "Menu ganti tiap hari, *suami ikut minta*.", ilustrasi: "rantang", catatan: "rantang Senin–Jumat" }], dur: 3.4 },
    { pakai: "ulasan", tanpaTeks: true, teks: "", ke: 3, ulasan: [{ nama: "Kak Sinta", ket: "anak kos", avatar: "kacamata", bg: "#F7E2A0", teks: "Rendangnya empuk, *kenyang sampai sore*.", ilustrasi: "rendang", catatan: "porsi kuli, harga kos" }], dur: 3.2 },
    { pakai: "balas", tanpaTeks: true, teks: "", ke: 4, ulasan: [{ nama: "Pak Wahyu", ket: "karyawan pabrik", avatar: "peci", bg: "#CFE4F5", bintang: 4, teks: "Enak, cuma *sambalnya kurang pedas*.", ilustrasi: "sambal" }], balasan: "Siap, Pak! Mulai Senin ada pilihan sambal level 3.", dur: 3.8 },
    { pakai: "rating", tanpaTeks: true, teks: "", dur: 3.2 },
    { pakai: "layanan", tanpaTeks: true, teks: "", dur: 3.0 },
  ],
};
