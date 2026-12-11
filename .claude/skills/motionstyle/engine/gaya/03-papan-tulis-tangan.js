// 03 · Papan Tulis Tangan — whiteboard putih, tangan semi-3D (telunjuk di batang spidol, lengan baju navy) selalu sedang
// menggambar; garis hitam ujung bulat, isi krayon menyusul. Judul tulisan tangan bulat kiri atas, kata sorot jingga bergaris bawah.
import { h, kanvas, kata, masuk, hidup } from "../lib/core.js";
import { pasangDefs, defs, butir } from "../lib/tekstur.js";
import { gambarDenganTangan } from "../lib/gambar.js";

export const info = {
  nama: "Papan Tulis Tangan",
  palet: { papan: "#FCFEF9", tinta: "#1E1E1E", jingga: "#F28C3A", biru: "#7C9BE6", pink: "#F5B7C5", kuning: "#F7D46B", hijau: "#8FCB8F", merah: "#E04848", kulit: "#F2C9A0", lengan: "#2C3E66" },
  font: ["Mali 700 (judul kiri atas 74px)", "Patrick Hand (tulisan di papan)"],
};
const P = info.palet;

export function setup(ctx) {
  pasangDefs(ctx);
  defs(ctx, krayon("kr-biru", P.biru, 3) + krayon("kr-pink", P.pink, 7) + krayon("kr-kuning", P.kuning, 11) + krayon("kr-hijau", P.hijau, 5) + krayon("kr-jingga", P.jingga, 9) + `
  <radialGradient id="pt-kulit" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#FFE6CC"/><stop offset=".55" stop-color="#F3C49A"/><stop offset="1" stop-color="#D99A6C"/></radialGradient>
  <linearGradient id="pt-jari" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE3C6"/><stop offset=".6" stop-color="#F1C095"/><stop offset="1" stop-color="#D2925F"/></linearGradient>
  <linearGradient id="pt-lengan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E558A"/><stop offset=".5" stop-color="${P.lengan}"/><stop offset="1" stop-color="#1C2846"/></linearGradient>
  <linearGradient id="pt-spidol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#E4E6EA"/><stop offset="1" stop-color="#A9AEB8"/></linearGradient>
  <filter id="pt-bayang" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>`);
  ctx.lapis("papan", 0, `background:radial-gradient(ellipse at 50% 40%,#FFFFFF 0%,${P.papan} 60%,#ECEEE8 100%)`);
  h("div", { style: `position:absolute;top:150px;left:50%;transform:translateX(-50%);font:500 26px 'Patrick Hand';color:#6a6a6a;border:2px solid #c9c9c9;padding:2px 16px;border-radius:8px;background:#fff`, text: ctx.N.merek || "MotionStyle" }, ctx.lapis("merek", 60));
  ctx.judul = ctx.lapis("judul", 50);
  butir(ctx, { opacity: 0.04 });
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:220px;left:90px;right:90px;font:700 74px/1.15 Mali;color:${P.tinta};text-align:${a.rata || "left"}` }, ctx.judul);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  const sp = kata(b, a, ctx.tl, { mode: "tinta", redup: "rgba(0,0,0,.12)", tinta: P.tinta, sorot: P.jingga });
  sp.filter((s) => s.classList.contains("hl")).forEach((s) => (s.style.textDecoration = `underline 6px ${P.jingga}`));
}

// Tangan semi-3D memegang spidol; ujung spidol di (0,0), lengan keluar ke kanan bawah. Ukuran dalam piksel layar.
export function tanganSpidol(tutup = P.tinta) {
  return `<g transform="rotate(56) scale(1.3)">
  <ellipse cx="330" cy="70" rx="300" ry="90" fill="#000" opacity=".12" filter="url(#pt-bayang)"/>
  <path d="M250 -70 L900 -110 L900 150 L250 110 Q216 20 250 -70Z" fill="url(#pt-lengan)"/><path d="M262 -66 Q232 20 262 106" stroke="#5A71A6" stroke-width="10" fill="none" opacity=".7"/>
  <path d="M190 -48 Q250 -60 266 -10 Q276 60 220 82 Q186 92 170 60Z" fill="url(#pt-kulit)"/>
  <path d="M0 0 L22 -9 L22 9Z" fill="${tutup}"/><rect x="20" y="-13" width="26" height="26" rx="4" fill="#2A2A2A"/><rect x="44" y="-14" width="150" height="28" rx="10" fill="url(#pt-spidol)"/><rect x="150" y="-14" width="22" height="28" fill="${tutup}" opacity=".85"/>
  <path d="M120 -40 C150 -90 240 -92 262 -30 C280 20 262 70 214 84 C170 96 128 70 116 30 C110 6 112 -20 120 -40Z" fill="url(#pt-kulit)"/>
  <path d="M138 -44 c10 -18 34 -20 44 -4" stroke="#D99A6C" stroke-width="5" fill="none" opacity=".6"/><path d="M168 -58 c12 -14 34 -12 40 4" stroke="#D99A6C" stroke-width="5" fill="none" opacity=".6"/><path d="M204 -62 c12 -10 30 -6 34 10" stroke="#D99A6C" stroke-width="5" fill="none" opacity=".6"/>
  <path d="M150 -26 C120 -34 80 -30 52 -22 C36 -18 34 -2 50 2 C84 8 122 4 152 2Z" fill="url(#pt-jari)"/><path d="M42 -14 q6 -8 18 -6 l-2 12 q-12 2 -16 -6z" fill="#FFF1E2" opacity=".9"/>
  <path d="M146 30 C118 40 84 36 64 22 C52 14 60 2 74 6 C100 14 126 14 150 8Z" fill="url(#pt-jari)"/>
  <path d="M134 -20 C150 -12 152 4 140 14" stroke="#C98A5C" stroke-width="4" fill="none" opacity=".55"/>
  <ellipse cx="200" cy="-40" rx="34" ry="16" fill="#fff" opacity=".28"/></g>`;
}

// Panggung adegan: svg + grup gambar + tangan. Semua path .gr digambar urut, tangan mengikuti.
export function papan(g, isi, { x = 0, y = 0, s = 1, tutup } = {}) {
  const sv = kanvas(g);
  sv.innerHTML = `<g transform="translate(${x} ${y}) scale(${s})"><g class="isi">${isi}</g><g class="tg"><g transform="scale(${1 / s})">${tanganSpidol(tutup)}</g></g></g>`;
  return { sv, isi: sv.querySelector(".isi"), tg: sv.querySelector(".tg") };
}
// Pola isian krayon/spidol highlighter: coretan miring rapat semi-transparan (bukan blok penuh).
export function krayon(id, warna, seed = 1) {
  let g = "", r = seed;
  for (let i = 0; i < 26; i++) { r = (r * 16807) % 2147483647; const y = i * 9 + (r % 5); g += `<path d="M-10 ${y} L130 ${y - 40}" stroke="${warna}" stroke-width="${7 + (r % 4)}" stroke-linecap="round" opacity="${0.55 + (r % 30) / 100}"/>`; }
  return `<pattern id="${id}" width="120" height="120" patternUnits="userSpaceOnUse">${g}</pattern>`;
}
export function isiWarna(tl, el, t, d = 0.4) {
  tl.set(el, { opacity: 0 }, 0);
  tl.to(el, { opacity: 1, duration: d, ease: "none" }, t);
}
const st = (w = 6, c = P.tinta) => `stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
// Orang doodle badan penuh (kaki di 0,0, tinggi ±300): rambut coret, mata titik, senyum, kaos berisi krayon (.blok),
// lengan + tangan bulat, celana, sepatu. o: {baju: id pola krayon, rambut: "jabrik"|"jilbab", pose: "biasa"|"angkat"|"tunjuk", eks: "senyum"|"ngantuk"}.
export function orangDoodle(o = {}) {
  const baju = o.baju || "kr-jingga", w = 5, pose = o.pose || "biasa", eks = o.eks || "senyum";
  const lengan = { biasa: ["M-34 -168 Q-60 -120 -58 -84", "M34 -168 Q60 -120 58 -84", [-58, -78], [58, -78]], angkat: ["M-34 -170 Q-70 -220 -64 -276", "M34 -170 Q70 -220 64 -276", [-64, -282], [64, -282]], tunjuk: ["M-34 -168 Q-60 -120 -58 -84", "M34 -170 L118 -196", [-58, -78], [124, -198]] }[pose];
  const kepala = o.rambut === "jilbab"
    ? `<path class="blok" d="M-46 -214 C-50 -276 50 -276 46 -214 L54 -168 H-54Z" fill="url(#kr-biru)"/><path class="gr" d="M-46 -214 C-50 -276 50 -276 46 -214 L54 -168 H-54Z" ${st(w)}/><circle class="gr" cx="0" cy="-214" r="30" ${st(w)}/>`
    : `<circle class="gr" cx="0" cy="-214" r="36" ${st(w)}/><path class="gr" d="M-36 -222 q4 -30 22 -34 l4 12 l8 -16 l6 14 l10 -14 l2 16 q16 4 20 22" ${st(w)}/><path class="blok" d="M-36 -222 q4 -30 22 -34 l4 12 l8 -16 l6 14 l10 -14 l2 16 q16 4 20 22 q-30 -12 -72 0z" fill="#2A2A2A" opacity=".85"/>`;
  const mata = eks === "ngantuk" ? `<path class="gr" d="M-18 -214 h12 M8 -214 h12" ${st(w)}/>` : `<circle cx="-12" cy="-216" r="4.5" fill="${P.tinta}"/><circle cx="12" cy="-216" r="4.5" fill="${P.tinta}"/>`;
  const mulut = eks === "ngantuk" ? `<ellipse class="gr" cx="2" cy="-194" rx="7" ry="9" ${st(4)}/>` : `<path class="gr" d="M-12 -198 q12 12 24 0" ${st(4)}/>`;
  return `<g class="orang"><path class="blok" d="M-36 -170 Q0 -180 36 -170 L44 -84 Q0 -76 -44 -84Z" fill="url(#${baju})"/>${kepala}${mata}${mulut}
    <path class="gr" d="M-36 -170 Q0 -180 36 -170 L44 -84 Q0 -76 -44 -84Z" ${st(w)}/>
    <path class="gr" d="${lengan[0]}" ${st(w)}/><path class="gr" d="${lengan[1]}" ${st(w)}/><circle class="gr" cx="${lengan[2][0]}" cy="${lengan[2][1]}" r="9" ${st(w)}/><circle class="gr" cx="${lengan[3][0]}" cy="${lengan[3][1]}" r="9" ${st(w)}/>
    <path class="gr" d="M-22 -84 L-26 -10 M22 -84 L26 -10" ${st(w + 1)}/><path class="gr" d="M-44 -6 q14 -14 26 -4 v6 h-26z M18 -10 q14 -10 30 4 h-30z" ${st(w)}/></g>`;
}

export const adegan = {
  // Kamar malam: kasur, bantal, selimut berkrayon, tokoh berbaring memegang HP bersinar, jendela bulan.
  kasur(ctx, a, g) {
    const { isi, tg } = papan(g, `<path class="blok" d="M-170 -20 H190 V40 H-170Z" fill="url(#kr-biru)"/><path class="blok2" d="M-20 -120 h56 v86 h-56z" fill="url(#kr-kuning)"/>
      <path class="gr" d="M-200 60 V-60 M220 60 V-30 M-200 40 H220 M-200 -20 H220" ${st(6)}/><path class="gr" d="M-190 -20 q-6 -40 30 -44 h40 q30 2 26 44" ${st(5)}/>
      <circle class="gr" cx="-120" cy="-82" r="32" ${st(5)}/><path class="gr" d="M-150 -92 q10 -26 34 -26 q26 2 30 22" ${st(5)}/><path class="gr" d="M-132 -82 h8 M-110 -82 h8" ${st(4)}/>
      <path class="gr" d="M-170 -20 Q0 -46 190 -20 M-90 -40 L-30 -96" ${st(5)}/><rect class="gr" x="-20" y="-120" width="56" height="86" rx="8" ${st(5)}/>
      <path class="gr" d="M50 -150 l20 -18 M60 -112 l28 -4 M44 -184 l6 -26" ${st(4, P.kuning)}/>
      <rect class="gr" x="60" y="-330" width="150" height="130" rx="6" ${st(5)}/><path class="gr" d="M135 -330 V-200 M60 -265 H210" ${st(4)}/><path class="gr" d="M170 -305 a16 16 0 1 0 14 24 a12 12 0 1 1 -14 -24z" ${st(4)}/>`, { x: 520, y: 1260, s: 2.3 });
    const tl = ctx.tl;
    const selesai = gambarDenganTangan(tl, isi.querySelectorAll(".gr"), tg, a.t0 + 0.3, { dur: 0.1, jeda: 0.012, keluar: false });
    isiWarna(tl, isi.querySelector(".blok"), Math.min(selesai, a.t1 - 0.6));
    isiWarna(tl, isi.querySelector(".blok2"), Math.min(selesai + 0.1, a.t1 - 0.45));
    hidup(tl, isi.querySelector(".blok2"), a.t0, a.t1, "denyut", { per: 0.5 });
  },
  // Jam beker berdering + Zzz; tokoh berdiri ngantuk di sebelahnya.
  alarm(ctx, a, g) {
    const { isi, tg } = papan(g, `<g transform="translate(-130 0)">${orangDoodle({ baju: "kr-hijau", eks: "ngantuk" })}</g>
      <g transform="translate(150 -150)"><g class="jam"><path class="blok" d="M-80 0 a80 80 0 1 0 160 0 a80 80 0 1 0 -160 0" fill="url(#kr-pink)"/><circle class="gr" r="80" ${st(6)}/><path class="gr" d="M0 -50 V0 L34 22" ${st(6)}/><path class="gr" d="M-70 -60 a30 30 0 0 1 40 -40 M70 -60 a30 30 0 0 0 -40 -40 M-50 70 l-20 30 M50 70 l20 30" ${st(6)}/></g>
      <path class="gr" d="M-120 -60 l-24 -14 M-126 -10 h-28 M120 -60 l24 -14 M126 -10 h28" ${st(5, P.merah)}/></g>
      <text x="-60" y="-300" font-family="Mali" font-weight="700" font-size="46" fill="${P.biru}">z z Z</text>`, { x: 540, y: 1430, s: 2.3 });
    const tl = ctx.tl;
    const selesai = gambarDenganTangan(tl, isi.querySelectorAll(".gr"), tg, a.t0 + 0.25, { dur: 0.09, jeda: 0.01, keluar: false });
    isi.querySelectorAll(".blok").forEach((b) => isiWarna(tl, b, Math.min(selesai, a.t1 - 0.5)));
    for (let t = a.t0 + 0.4, n = 0; t < a.t1; t += 0.08, n++) tl.to(isi.querySelector(".jam"), { rotation: n % 2 ? 6 : -6, svgOrigin: "0 0", duration: 0.08 }, t);
  },
  // Grafik dua batang: jam tidur vs kebutuhan, garis batas merah.
  tidur(ctx, a, g) {
    const { isi, tg } = papan(g, `<path class="b1" d="M-150 200 V40 H-50 V200Z" fill="url(#kr-pink)"/><path class="b2" d="M50 200 V-120 H150 V200Z" fill="url(#kr-hijau)"/>
      <path class="gr" d="M-200 200 H220 M-200 200 V-200" ${st(6)}/><path class="gr" d="M-150 200 V40 H-50 V200 M50 200 V-120 H150 V200" ${st(5)}/>
      <path class="gr" d="M-200 -120 H220" ${st(5, P.merah)}/><text x="-100" y="260" font-family="Mali" font-weight="700" font-size="44" text-anchor="middle" fill="${P.tinta}">TIDUR</text><text x="100" y="260" font-family="Mali" font-weight="700" font-size="44" text-anchor="middle" fill="${P.tinta}">BUTUH</text>
      <text x="-100" y="20" font-family="Mali" font-weight="700" font-size="50" text-anchor="middle" fill="${P.merah}">5 jam</text><text x="100" y="-140" font-family="Mali" font-weight="700" font-size="50" text-anchor="middle" fill="${P.tinta}">8 jam</text>`, { x: 540, y: 1100, s: 2.0 });
    const tl = ctx.tl;
    const s = gambarDenganTangan(tl, isi.querySelectorAll(".gr"), tg, a.t0 + 0.3, { dur: 0.22, jeda: 0.03, keluar: false });
    [".b1", ".b2"].forEach((c, i) => { const b = isi.querySelector(c); tl.set(b, { opacity: 0 }, 0); tl.set(b, { opacity: 1 }, a.t0 + 0.5 + i * 0.3); tl.fromTo(b, { scaleY: 0, svgOrigin: "0 200" }, { scaleY: 1, svgOrigin: "0 200", duration: 0.6, ease: "power2.out", immediateRender: false }, a.t0 + 0.5 + i * 0.3); });
  },
  // Pagi: tokoh merentang tangan, matahari, HP di kotak di luar pintu.
  pagi(ctx, a, g) {
    const { isi, tg } = papan(g, `<g transform="translate(-110 0)">${orangDoodle({ baju: "kr-jingga", pose: "angkat" })}</g>
      <g transform="translate(170 -330)"><path class="blok" d="M-46 0 a46 46 0 1 0 92 0 a46 46 0 1 0 -92 0" fill="url(#kr-kuning)"/><circle class="gr" r="46" ${st(5)}/>${[...Array(8)].map((_, i) => `<path class="gr" d="M${Math.cos(i * 0.785) * 62} ${Math.sin(i * 0.785) * 62} L${Math.cos(i * 0.785) * 86} ${Math.sin(i * 0.785) * 86}" ${st(5, P.jingga)}/>`).join("")}</g>
      <g transform="translate(120 -10)"><rect class="gr" x="-60" y="-80" width="120" height="80" ${st(5)}/><rect class="gr" x="-22" y="-120" width="44" height="70" rx="6" ${st(5)}/><text x="0" y="40" font-family="Patrick Hand" font-size="30" text-anchor="middle" fill="${P.tinta}">luar kamar</text></g>`, { x: 520, y: 1520, s: 2.2 });
    const tl = ctx.tl;
    const selesai = gambarDenganTangan(tl, isi.querySelectorAll(".gr"), tg, a.t0 + 0.25, { dur: 0.09, jeda: 0.01, keluar: false });
    isi.querySelectorAll(".blok").forEach((b) => isiWarna(tl, b, Math.min(selesai, a.t1 - 0.5)));
  },
  cta(ctx, a, g) {
    const t = h("div", { style: `position:absolute;top:640px;left:80px;right:80px;text-align:center;font:700 70px/1.2 Mali;color:${P.tinta}`, html: `Mau bikin video<br>kayak gini?` }, g);
    const m2 = h("div", { style: `position:absolute;top:900px;left:0;right:0;text-align:center;font:700 54px Mali;color:${P.tinta}`, html: `Komen <span style="font-size:118px;color:${P.merah};display:inline-block;margin:0 10px 0 40px">MAU</span>` }, g);
    const t3 = h("div", { style: `position:absolute;top:1100px;left:0;right:0;text-align:center;font:400 52px 'Patrick Hand';color:#555`, text: "link-nya aku kirim" }, g);
    const { isi, tg } = papan(g, `<ellipse class="gr" cx="0" cy="0" rx="138" ry="82" ${st(8, P.merah)} transform="rotate(-5)"/>`, { x: 648, y: 978 });
    masuk(ctx.tl, t, a.t0, "pudar"); masuk(ctx.tl, m2, a.t0 + 0.2, "pudar"); masuk(ctx.tl, t3, a.t0 + 0.35, "pudar");
    gambarDenganTangan(ctx.tl, isi.querySelectorAll(".gr"), tg, a.t0 + 0.6, { dur: 0.7, keluar: false });
  },
};
adegan.default = adegan.kasur;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "kasur", teks: "Jam satu malam, *masih scroll*.", dur: 3.0 },
    { pakai: "alarm", teks: "Alarm bunyi... *lima kali*.", dur: 2.8 },
    { pakai: "tidur", teks: "Tidurnya cuma *lima jam*.", dur: 2.8 },
    { pakai: "pagi", teks: "Coba taruh HP *di luar kamar*.", dur: 3.0 },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.6 },
  ],
};
