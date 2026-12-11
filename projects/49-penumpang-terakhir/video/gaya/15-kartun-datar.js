// 15 · Kartun Datar 2D — outline hitam tebal, warna cerah, jalan kampung bergulir, balon kata putih, teriakan besar.
import { h, kanvas, kata, masuk, goyang } from "../lib/core.js";
import { pasangDefs } from "../lib/tekstur.js";

export const info = {
  nama: "Kartun Datar 2D",
  palet: { langit: "#9ED8E3", jalan: "#69607D", garis: "#111111", helm: "#3E6FD8", motor: "#E5484D", kuning: "#FFD23F", rumah: ["#F4B6A6", "#BFE3C8", "#F7E1A1", "#C9C3E6"] },
  font: ["Titan One (teriakan)", "Rubik 800 (balon kata 40px)"],
};
const P = info.palet;
const GR = `stroke="${P.garis}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;

export function setup(ctx) {
  pasangDefs(ctx);
  const L = ctx.lapis("dunia", 0, `background:${P.langit}`);
  const s = kanvas(L);
  // lapis jauh (rumah) & lapis dekat (pagar, jalan) bergulir terus = kamera ikut motor
  let rumah = "";
  for (let i = 0; i < 12; i++) { const x = i * 330 - 60, w = 290, hh = 340 + (i % 3) * 50, c = P.rumah[i % 4]; rumah += `<g transform="translate(${x} 1180)"><rect x="0" y="${-hh}" width="${w}" height="${hh}" fill="${c}" ${GR}/><path d="M-26 ${-hh} L${w / 2} ${-hh - 140} L${w + 26} ${-hh}Z" fill="#E0674F" ${GR}/><rect x="40" y="${-hh + 80}" width="90" height="90" fill="#5B7FA8" ${GR}/><path d="M85 ${-hh + 80} v90 M40 ${-hh + 125} h90" ${GR} stroke-width="5"/><rect x="170" y="-200" width="80" height="200" fill="#8A5A3B" ${GR}/><circle cx="236" cy="-100" r="6" fill="${P.kuning}"/></g>`; }
  let pagar = "";
  for (let i = 0; i < 60; i++) pagar += `<rect x="${i * 60}" y="1130" width="18" height="110" rx="4" fill="#fff" ${GR} stroke-width="4"/>`;
  let marka = "";
  for (let i = 0; i < 24; i++) marka += `<rect x="${i * 160}" y="1560" width="90" height="16" rx="8" fill="#fff"/>`;
  s.innerHTML = `<circle cx="880" cy="380" r="90" fill="#FFF1A8"/>${[[160, 300], [620, 220], [900, 520]].map(([x, y]) => `<path d="M${x} ${y} q20 -40 60 -20 q30 -40 70 0 q40 0 30 30 h-160z" fill="#fff"/>`).join("")}<g class="jauh">${rumah}</g><g class="tiang"><path d="M200 1240 V560 M1100 1240 V560 M2000 1240 V560 M2900 1240 V560" ${GR}/><path d="M0 620 Q650 700 1300 620 T2600 620 T3900 620" stroke="${P.garis}" stroke-width="3" fill="none"/></g><g class="dekat">${pagar}</g><rect y="1240" width="1080" height="680" fill="${P.jalan}"/><path d="M0 1240 H1080" ${GR}/><rect y="1240" width="1080" height="40" fill="#857C99"/><g class="marka">${marka}</g>`;
  const tl = ctx.tl, T = ctx.total;
  tl.fromTo(s.querySelector(".jauh"), { x: 0 }, { x: -T * 25, duration: T, ease: "none" }, 0);
  tl.fromTo(s.querySelector(".tiang"), { x: 0 }, { x: -T * 40, duration: T, ease: "none" }, 0);
  tl.fromTo(s.querySelector(".dekat"), { x: 0 }, { x: -T * 60, duration: T, ease: "none" }, 0);
  tl.fromTo(s.querySelector(".marka"), { x: 0 }, { x: -T * 80, duration: T, ease: "none" }, 0);
  ctx.balonL = ctx.lapis("balon", 50);
}
// Teks = balon kata (posisi a.balon = [x,y] ujung ekor) atau kartu notifikasi (a.notif).
export function teks(ctx, a) {
  const [x, y] = a.balon || [540, 600];
  const b = h("div", { style: `position:absolute;left:${x - 330}px;top:${y - 210}px;width:660px;display:flex;justify-content:center` }, ctx.balonL);
  const isi = h("div", { style: `position:relative;background:#fff;border:6px solid ${P.garis};border-radius:46px;padding:22px 34px;font:800 44px/1.15 Rubik;color:${P.garis};text-align:center` }, b);
  if (a.nama) h("div", { style: `position:absolute;top:-24px;left:30px;background:${P.helm};color:#fff;font:800 22px Rubik;padding:4px 12px;border-radius:10px;border:3px solid ${P.garis}`, text: a.nama }, isi);
  const k = h("div", {}, isi);
  h("div", { style: `position:absolute;bottom:-36px;left:${(a.ekor ?? 0.5) * 100}%;width:0;height:0;border-left:22px solid transparent;border-right:22px solid transparent;border-top:38px solid ${P.garis}` }, isi);
  ctx.tl.fromTo(b, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(2.5)", immediateRender: false }, a.t0 + 0.05);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(k, a, ctx.tl, { mode: "muncul", sorot: P.helm });
}

// ---------- primitif ----------
const K = "#F2B48C", K2 = "#D9925E";
const isi = (c) => `fill="${c}" ${GR}`;
// Anggota tubuh tebal ber-outline (garis luar 7px), sendi bulat.
const anggota = (d, c, w = 46) => `<path d="${d}" fill="none" stroke="${P.garis}" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const sepatuSamping = (x, y, c = "#3A3A3A") => `<path d="M${x - 40} ${y} L${x + 28} ${y} Q${x + 40} ${y} ${x + 38} ${y - 14} Q${x + 34} ${y - 34} ${x + 10} ${y - 36} L${x - 18} ${y - 36} Q${x - 42} ${y - 32} ${x - 40} ${y}Z" fill="${c}" ${GR} stroke-width="6"/>`;
// Pelanggan berdiri tampak 3/4 (kaki di 0,0, tinggi ±820): rambut jambul, kacamata bulat, kaos jingga, tas selempang, celana krem.
// tangan: "hp" | "tunjuk" | "turun" | "kaget". eks: senyum | kaget | tawa | ngomel
export function pelanggan({ eks = "senyum", tangan = "hp" } = {}) {
  const mulut = { senyum: `<path d="M18 -566 q22 18 44 0" fill="#7A2A1E" ${GR} stroke-width="5"/>`, kaget: `<ellipse cx="40" cy="-560" rx="16" ry="20" fill="#7A2A1E" ${GR} stroke-width="5"/>`, tawa: `<path d="M8 -572 q34 0 56 -4 q-6 40 -30 40 q-22 0 -26 -36z" fill="#7A2A1E" ${GR} stroke-width="5"/><path d="M14 -570 h46" stroke="#fff" stroke-width="7"/>`, ngomel: `<path d="M10 -572 q30 -8 54 0 q-4 30 -28 30 q-22 0 -26 -30z" fill="#7A2A1E" ${GR} stroke-width="5"/>` }[eks];
  const lenganKanan = {
    hp: `<path d="M60 -380 Q130 -330 150 -400" fill="none" stroke="${P.garis}" stroke-width="58" stroke-linecap="round"/><path d="M60 -380 Q130 -330 150 -400" fill="none" stroke="#F2784B" stroke-width="44" stroke-linecap="round"/><g transform="translate(160 -430) rotate(-18)"><rect x="-26" y="-50" width="52" height="92" rx="10" fill="#2a2a2a" ${GR}/><rect x="-18" y="-40" width="36" height="66" rx="4" fill="#7FE0C8"/></g><circle cx="146" cy="-404" r="26" ${isi(K)}/>`,
    tunjuk: `<path d="M60 -390 L230 -440" stroke="${P.garis}" stroke-width="58" stroke-linecap="round"/><path d="M60 -390 L230 -440" stroke="#F2784B" stroke-width="44" stroke-linecap="round"/><circle cx="246" cy="-446" r="28" ${isi(K)}/><path d="M266 -452 l56 -10" stroke="${P.garis}" stroke-width="22" stroke-linecap="round"/><path d="M266 -452 l56 -10" stroke="${K}" stroke-width="11" stroke-linecap="round"/>`,
    turun: `<path d="M60 -390 Q86 -300 78 -220" fill="none" stroke="${P.garis}" stroke-width="58" stroke-linecap="round"/><path d="M60 -390 Q86 -300 78 -220" fill="none" stroke="#F2784B" stroke-width="44" stroke-linecap="round"/><circle cx="78" cy="-204" r="26" ${isi(K)}/>`,
    kaget: `<path d="M60 -400 Q140 -470 120 -560" fill="none" stroke="${P.garis}" stroke-width="58" stroke-linecap="round"/><path d="M60 -400 Q140 -470 120 -560" fill="none" stroke="#F2784B" stroke-width="44" stroke-linecap="round"/><circle cx="118" cy="-578" r="28" ${isi(K)}/>`,
  }[tangan];
  return `<g class="plg-tokoh"><ellipse cx="10" cy="6" rx="130" ry="18" fill="#000" opacity=".18"/>
  ${anggota("M-24 -318 L-30 -180 L-36 -46", "#C9B38A", 50)}${anggota("M26 -318 L34 -180 L38 -46", "#C9B38A", 50)}<path d="M-56 -344 H58 L56 -296 Q0 -284 -56 -296Z" fill="#C9B38A" ${GR}/><path d="M-70 -34 h60 q8 0 8 14 v14 h-78z M6 -34 h62 q10 0 10 14 v14 h-72z" fill="#3A3A3A" ${GR}/>
  <path d="M-70 -400 Q-44 -476 0 -480 Q60 -480 76 -400 L62 -310 H-60Z" fill="#F2784B" ${GR}/><path d="M-26 -476 q26 22 52 0" fill="none" ${GR} stroke-width="5"/>
  <path d="M-58 -468 L64 -320" stroke="#2E7D5B" stroke-width="20"/><g transform="translate(64 -312)"><rect x="-40" y="-20" width="80" height="62" rx="10" ${isi("#3E8E6A")}/><path d="M-40 0 h80" stroke="${P.garis}" stroke-width="4"/></g>
  <path d="M-56 -396 Q-90 -320 -80 -240" fill="none" stroke="${P.garis}" stroke-width="58" stroke-linecap="round"/><path d="M-56 -396 Q-90 -320 -80 -240" fill="none" stroke="#F2784B" stroke-width="44" stroke-linecap="round"/><circle cx="-80" cy="-224" r="26" ${isi(K)}/>
  ${lenganKanan}
  <path d="M-14 -490 h40 v-26 h-40z" ${isi(K)}/>
  <ellipse cx="-62" cy="-590" rx="20" ry="26" ${isi(K)}/>
  <path d="M-70 -620 Q-76 -540 -10 -510 Q50 -500 78 -556 Q96 -620 72 -660 Q20 -700 -40 -680 Q-72 -660 -70 -620Z" ${isi(K)}/>
  <path d="M-82 -612 Q-96 -690 -20 -712 Q20 -760 40 -790 Q60 -740 30 -716 Q86 -712 90 -654 Q60 -680 0 -672 Q-40 -666 -60 -600Z" fill="#2E211A" ${GR}/>
  <circle cx="0" cy="-606" r="30" fill="#fff" ${GR} stroke-width="6"/><circle cx="64" cy="-610" r="26" fill="#fff" ${GR} stroke-width="6"/><path d="M30 -608 h8" stroke="${P.garis}" stroke-width="6"/>
  <circle cx="${eks === "kaget" ? 2 : 8}" cy="-604" r="${eks === "kaget" ? 7 : 10}" fill="${P.garis}"/><circle cx="${eks === "kaget" ? 66 : 70}" cy="-608" r="${eks === "kaget" ? 7 : 9}" fill="${P.garis}"/>
  <path d="M-24 -652 q20 ${eks === "ngomel" ? 12 : -8} 40 ${eks === "ngomel" ? 6 : 0} M44 -654 q20 ${eks === "ngomel" ? 4 : -8} 40 0" stroke="${P.garis}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M86 -598 q14 20 -6 32" fill="none" ${GR} stroke-width="5"/><ellipse cx="-14" cy="-566" rx="14" ry="8" fill="#F28C7A" opacity=".7"/>${mulut}</g>`;
}
// Ojol duduk di skuter matik tampak samping, menghadap kiri (roda di y 0, tinggi ±670).
// Skuter: roda + velg, spakbor depan, pelindung kaki, dek kaki, bodi belakang, jok, setang + lampu + spion, kotak antar di rak.
// Pengendara: paha di jok, lutut menekuk, telapak di dek; lengan jauh selalu di setang. tangan: "setang" | "hidung" | "dada".
// eks: senyum | kaget | tawa | malu
export function ojolMotor({ eks = "senyum", tangan = "setang", tas = true } = {}) {
  const roda = (x) => `<circle cx="${x}" cy="-62" r="62" ${isi("#2E2E33")}/><circle cx="${x}" cy="-62" r="30" ${isi("#C9CED4")}/><circle cx="${x}" cy="-62" r="8" fill="${P.garis}"/>`;
  const jaket = P.helm, jaket2 = "#2E58B5", celana = "#2B3A55", celana2 = "#1F2A40";
  const mulut = { senyum: `<path d="M-40 -524 q16 12 32 0" fill="none" ${GR} stroke-width="5"/>`, kaget: `<ellipse cx="-24" cy="-516" rx="11" ry="15" fill="#7A2A1E" ${GR} stroke-width="5"/>`, tawa: `<path d="M-46 -528 q28 4 48 -2 q-4 32 -26 32 q-20 0 -22 -30z" fill="#7A2A1E" ${GR} stroke-width="5"/>`, malu: `<path d="M-44 -520 l8 -6 l8 6 l8 -6 l8 6" fill="none" ${GR} stroke-width="5"/>` }[eks];
  const lenganDekat = {
    setang: anggota("M40 -455 L-22 -378 L-92 -414", jaket) + `<circle cx="-98" cy="-417" r="24" ${isi(K)}/>`,
    hidung: anggota("M40 -455 L-4 -392 L-36 -508", jaket) + `<circle cx="-42" cy="-520" r="25" ${isi(K)}/>`,
    dada: anggota("M40 -455 L-18 -396 L26 -392", jaket) + `<circle cx="34" cy="-394" r="24" ${isi(K)}/>`,
  }[tangan];
  return `<g class="ojol-motor"><ellipse cx="0" cy="8" rx="320" ry="22" fill="#000" opacity=".2"/>
  <path d="M-215 -62 L-178 -170" stroke="${P.garis}" stroke-width="22" stroke-linecap="round"/><path d="M-215 -62 L-178 -170" stroke="#8A8F96" stroke-width="10" stroke-linecap="round"/>
  ${roda(-215)}${roda(190)}
  ${anggota("M72 -282 L-42 -306 L-56 -140", celana2, 48)}${sepatuSamping(-58, -108, "#2A2A2A")}
  ${anggota("M70 -455 L-6 -384 L-80 -422", jaket2)}<circle cx="-86" cy="-424" r="22" ${isi(K2)}/>
  ${tas ? `<g><rect x="150" y="-458" width="165" height="168" rx="20" ${isi(P.helm)}/><path d="M150 -412 h165" stroke="${P.kuning}" stroke-width="14"/><circle cx="232" cy="-356" r="22" fill="${P.kuning}" ${GR} stroke-width="4"/><path d="M160 -292 h150" ${GR} stroke-width="5"/></g>` : ""}
  <path d="M30 -96 L40 -232 Q50 -262 110 -262 L252 -252 Q308 -244 306 -166 Q304 -112 268 -96 Z" fill="${P.motor}" ${GR}/><path d="M120 -160 h140" stroke="#fff" stroke-width="10" stroke-linecap="round"/><rect x="292" y="-226" width="20" height="34" rx="6" fill="#FFB36B" ${GR} stroke-width="4"/>
  <path d="M-286 -96 Q-286 -150 -215 -154 Q-148 -150 -146 -96 Z" fill="${P.motor}" ${GR}/>
  <path d="M-150 -104 H292 V-84 H-150Z" fill="${P.motor}" ${GR} stroke-width="6"/>
  <path d="M22 -256 Q32 -294 90 -294 L246 -284 Q280 -280 274 -252 Z" fill="#2A2A2A" ${GR}/>
  <rect x="-124" y="-118" width="168" height="22" rx="6" fill="#3A3A3A" ${GR} stroke-width="5"/>
  <path d="M-168 -126 L-196 -342 Q-196 -364 -172 -364 L-140 -364 L-100 -126 Q-104 -104 -126 -104 L-150 -104 Q-166 -106 -168 -126Z" fill="${P.motor}" ${GR}/><path d="M-178 -330 L-150 -130" stroke="#fff" stroke-width="8" opacity=".45" stroke-linecap="round"/>
  <path d="M-206 -352 L-202 -412 Q-198 -430 -172 -430 H-142 Q-124 -430 -128 -410 L-136 -356 Z" fill="${P.motor}" ${GR}/><circle cx="-196" cy="-392" r="17" ${isi("#FFE38A")}/>
  <path d="M-142 -430 L-152 -488" ${GR} stroke-width="6"/><ellipse cx="-154" cy="-500" rx="16" ry="12" fill="#C9CED4" ${GR} stroke-width="5"/>
  <path d="M-150 -418 L-72 -428" stroke="${P.garis}" stroke-width="18" stroke-linecap="round"/><path d="M-110 -423 L-72 -428" stroke="#3A3A3A" stroke-width="8" stroke-linecap="round"/>
  ${anggota("M56 -276 L-62 -296 L-80 -138", celana, 50)}${sepatuSamping(-82, -104)}
  <path d="M4 -290 Q-12 -392 12 -470 Q40 -500 92 -484 Q122 -420 112 -290 Q60 -276 4 -290Z" fill="${jaket}" ${GR}/><path d="M2 -372 Q58 -364 116 -376" stroke="${P.kuning}" stroke-width="14" fill="none"/><path d="M10 -470 Q30 -452 52 -478" fill="none" ${GR} stroke-width="5"/>
  ${lenganDekat}
  <path d="M6 -506 h36 v34 h-36z" ${isi(K)}/><g transform="translate(22 -500) scale(1.28) translate(-22 500)">
  <path d="M-40 -566 Q-46 -618 12 -626 Q72 -626 80 -562 Q80 -506 26 -500 Q-24 -500 -38 -532 Z" ${isi(K)}/>
  <ellipse cx="50" cy="-556" rx="13" ry="17" ${isi(K2)} stroke-width="5"/>
  <circle cx="-12" cy="-570" r="${eks === "kaget" ? 14 : 11}" fill="#fff" ${GR} stroke-width="4"/><circle cx="-16" cy="-569" r="${eks === "kaget" ? 5 : 6}" fill="${P.garis}"/>
  <ellipse cx="-46" cy="-552" rx="15" ry="12" ${isi(K)} stroke-width="5"/><path d="M-54 -536 q20 -14 44 -3 q-18 12 -44 3z" fill="${P.garis}"/>${mulut}${eks === "malu" ? `<ellipse cx="6" cy="-532" rx="16" ry="9" fill="#F28C7A" opacity=".8"/>` : ""}
  <path d="M-50 -578 Q-54 -664 24 -672 Q102 -672 100 -578 L94 -536 Q70 -544 48 -552 Q20 -572 -50 -578Z" fill="${P.helm}" ${GR}/><path d="M-40 -620 Q28 -656 98 -612" stroke="${P.kuning}" stroke-width="16" fill="none"/>
  <path d="M-62 -584 Q-64 -612 -32 -614 L12 -610 Q14 -590 2 -578 L-60 -570 Z" fill="#CFEFFF" opacity=".78" ${GR} stroke-width="5"/><path d="M-50 -598 q24 -6 48 -2" stroke="#fff" stroke-width="5" opacity=".9"/>
  <path d="M60 -546 Q44 -506 4 -500" fill="none" stroke="#222" stroke-width="5"/></g></g>`;
}
const latarRumah = (dx = 0) => `<g transform="translate(${dx} 0)">${[0, 1, 2, 3].map((i) => { const x = i * 330 - 60, c = P.rumah[i % 4]; return `<g transform="translate(${x} 1240)"><rect x="0" y="-380" width="290" height="380" fill="${c}" ${GR}/><path d="M-26 -380 L145 -520 L316 -380Z" fill="#E0674F" ${GR}/><rect x="40" y="-300" width="90" height="90" fill="#5B7FA8" ${GR}/><path d="M85 -300 V-210 M40 -255 H130" ${GR} stroke-width="5"/><rect x="170" y="-200" width="80" height="200" fill="#8A5A3B" ${GR}/><circle cx="236" cy="-100" r="6" fill="${P.kuning}"/></g>`; }).join("")}</g>`;

export const adegan = {
  // Ojol datang (skuter masuk dari kanan, rem CIIIT), pelanggan menunggu memegang HP.
  jalan(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g transform="translate(250 1560) scale(1.0)"><g class="plg">${pelanggan({ eks: "senyum", tangan: "hp" })}</g></g><g transform="translate(770 1610) scale(1.08)"><g class="mtr">${ojolMotor({ eks: "senyum" })}</g></g>`;
    const tl = ctx.tl;
    tl.fromTo(s.querySelector(".mtr"), { x: 700 }, { x: 0, duration: 0.9, ease: "power3.out", immediateRender: false }, a.t0 + 0.1);
    tl.fromTo(s.querySelector(".mtr"), { rotation: 0 }, { rotation: -3, svgOrigin: "-200 -60", duration: 0.12, yoyo: true, repeat: 1, immediateRender: false }, a.t0 + 0.95);
    const c = h("div", { style: `position:absolute;left:700px;top:1640px;font:400 76px 'Titan One';color:#fff;-webkit-text-stroke:7px ${P.garis};paint-order:stroke fill;transform:rotate(-4deg)`, text: "CIIIT!" }, g);
    masuk(tl, c, a.t0 + 0.9, "cap", { rot: -4 });
    const notif = h("div", { style: `position:absolute;top:230px;left:50px;background:#fff;border:5px solid ${P.garis};border-radius:22px;padding:16px 24px;font:800 34px Rubik;color:${P.garis};display:flex;gap:16px;align-items:center;box-shadow:6px 6px 0 ${P.garis}`, html: `<span style="width:54px;height:54px;border-radius:50%;background:${P.helm};color:#fff;display:grid;place-items:center">1</span><span>Order baru masuk!<br><span style="font:600 24px Rubik;opacity:.6">Martabak · 2 km</span></span>` }, g);
    masuk(tl, notif, a.t0 + 0.3, "kiri");
  },
  ketemu(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g transform="translate(280 1600) scale(1.12)"><g class="plg">${pelanggan({ eks: "ngomel", tangan: "tunjuk" })}</g></g><g transform="translate(800 1650) scale(1.15)"><g class="mtr">${ojolMotor({ eks: "kaget", tangan: "dada" })}</g></g>`;
    const tl = ctx.tl;
    for (let t = a.t0 + 0.2; t < a.t1; t += 0.24) tl.to(s.querySelector(".plg"), { y: Math.round(t * 10) % 2 ? -6 : 0, duration: 0.12 }, t);
    tl.fromTo(g, { scale: 1 }, { scale: 1.06, transformOrigin: "50% 80%", duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
  },
  teriak(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g class="shk"><g transform="translate(280 1600) scale(1.12)"><g class="plg">${pelanggan({ eks: "kaget", tangan: "kaget" })}</g></g><g transform="translate(800 1650) scale(1.15)"><g class="mtr">${ojolMotor({ eks: "tawa", tangan: "hidung" })}</g></g></g>`;
    const t = h("div", { style: `position:absolute;top:575px;left:0;right:0;text-align:center;font:400 130px 'Titan One';color:${P.kuning};-webkit-text-stroke:11px ${P.garis};paint-order:stroke fill;transform:rotate(-6deg)`, text: a.teriak || "HAHAHA!" }, g);
    const tl = ctx.tl;
    masuk(tl, t, a.t0 + 0.2, "cap", { rot: -6 });
    goyang(tl, s.querySelector(".shk"), a.t0 + 0.4, 18, 8);
    for (let k = a.t0; k < a.t1; k += 0.18) tl.to(s.querySelector(".mtr"), { y: Math.round(k * 10) % 2 ? -10 : 0, duration: 0.09 }, k);
  },
  cta(ctx, a, g) {
    const s = kanvas(g);
    s.innerHTML = `<g transform="translate(540 1660) scale(1.25)">${ojolMotor({ eks: "senyum", tas: true })}</g>`;
    const k = h("div", { style: `position:absolute;top:420px;left:90px;right:90px;background:#fff;border:7px solid ${P.garis};border-radius:40px;padding:40px;text-align:center;font:800 62px/1.15 Rubik;color:${P.garis};box-shadow:10px 10px 0 ${P.garis}`, html: `Mau bikin video<br>kayak gini?<div style="margin-top:24px;display:inline-block;background:${P.kuning};border:5px solid ${P.garis};border-radius:30px;padding:12px 28px;font:800 36px Rubik">Komen MAU</div>` }, g);
    masuk(ctx.tl, k, a.t0 + 0.1, "pop");
  },
};
adegan.default = adegan.jalan;

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { pakai: "jalan", nama: "OJOL", teks: "Martabaknya, *Mas Budi?*", balon: [700, 640], ekor: 0.6, dur: 3.0 },
    { pakai: "ketemu", nama: "PEMBELI", teks: "Lho, saya *batalin* dari tadi!", balon: [400, 640], ekor: 0.3, dur: 2.8 },
    { pakai: "teriak", nama: "OJOL", teks: "Nggak apa-apa, saya *makan* sendiri!", balon: [620, 520], ekor: 0.7, teriak: "WKWKWK!", dur: 3.0 },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.4 },
  ],
};
