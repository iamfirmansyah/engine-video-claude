// 52 · Kartun Outline Bertekstur (survival/what-if) — outline tinta tebal bergoyang, kepala besar mata ekspresif,
// tokoh FULL BODY (gaya/kita/rig.js), kota malam navy, tekstur kanvas, HUD merah lokasi-waktu,
// kartu inventori putih, caption Montserrat 800 per kata.
import { h, kanvas, kata, masuk, goyang, muatSkrip } from "../lib/core.js";

export const info = {
  nama: "Kartun Outline Bertekstur",
  palet: { navy: "#1d2438", navy2: "#34405c", ink: "#17131c", merah: "#b8231f", maroon: "#7d3236", lampu: "#ffcf6b", kulit: "#dfa57b", kertas: "#f6f3ea" },
  font: ["Montserrat 800 (caption 76px)", "JetBrains Mono 700 (papan LED)"],
};
const P = info.palet;

// defs per adegan (id unik): goyah tangan + kanvas
const defs = (p) => `<defs>
<filter id="${p}w" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="${p}k" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.42" numOctaves="3" seed="11" result="s"/><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="f"/><feBlend in="s" in2="f" mode="multiply" result="m"/><feColorMatrix in="m" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.48  0 0 0 0 0.52  0 0 0 1.1 -0.35"/></filter>
<linearGradient id="${p}dw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4664"/><stop offset="1" stop-color="#232b44"/></linearGradient>
<radialGradient id="${p}gl" cx="0.5" cy="0" r="0.9"><stop offset="0" stop-color="#fff1c4" stop-opacity=".45"/><stop offset="1" stop-color="#fff1c4" stop-opacity="0"/></radialGradient>
<radialGradient id="${p}rb" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ff3b2f" stop-opacity=".85"/><stop offset="1" stop-color="#ff3b2f" stop-opacity="0"/></radialGradient>
<radialGradient id="${p}lp" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffcf6b" stop-opacity=".6"/><stop offset="1" stop-color="#ffcf6b" stop-opacity="0"/></radialGradient>
</defs>
<style>.o{stroke:${P.ink};stroke-width:9;stroke-linejoin:round;stroke-linecap:round}.t{stroke:${P.ink};stroke-width:6;stroke-linejoin:round;stroke-linecap:round}</style>`;
const tekstur = (p) => `<rect width="1080" height="1920" filter="url(#${p}k)" opacity=".5" style="mix-blend-mode:overlay"/>`;
const kota = (y, w = "#0b0f1f") => `<path d="M-40 ${y} V${y - 190} H40 V${y - 250} H120 V${y - 150} H200 V${y - 290} H300 V${y - 170} H380 V${y - 230} H470 V${y - 120} H560 V${y - 300} H660 V${y - 200} H740 V${y - 260} H820 V${y - 160} H900 V${y - 300} H1000 V${y - 190} H1120 V${y}Z" fill="${w}"/>` +
  Array.from({ length: 22 }, (_, i) => `<rect x="${(i * 97) % 1060}" y="${y - 120 - ((i * 53) % 150)}" width="12" height="14" fill="${P.lampu}" opacity="${0.5 + (i % 3) * 0.2}"/>`).join("");

export async function setup(ctx) {
  await muatSkrip("gaya/kita/rig.js");
  ctx.lapis("latar", 0, `background:${P.navy}`);
  const hud = ctx.lapis("hud", 45);
  h("div", { style: `position:absolute;left:60px;top:170px;background:${P.merah};color:#fff;font:800 34px Montserrat;letter-spacing:.03em;padding:12px 24px;box-shadow:0 8px 0 rgba(0,0,0,.35)`, text: ctx.N.hud || "JAKARTA — 02.11 WIB" }, hud);
  ctx.cap = ctx.lapis("cap", 50);
  // butir film bergerak 12x/dtk (deterministik)
  const g = h("div", { style: `position:absolute;inset:-40px;opacity:.12;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.85' numOctaves='2' seed='7'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E")` }, ctx.lapis("butir", 55));
  for (let i = 0; i < ctx.total * 12; i++) ctx.tl.set(g, { x: ((i * 37) % 40) - 20, y: ((i * 53) % 40) - 20 }, i / 12);
  h("div", { style: "position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,transparent 55%,rgba(5,6,14,.6) 100%)" }, ctx.lapis("vinyet", 54));
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;left:60px;right:60px;top:${a.capY || 1440}px;text-align:center;font:800 76px/1.12 Montserrat;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.5),0 0 26px rgba(0,0,0,.45);-webkit-text-stroke:6px rgba(24,14,10,.6);paint-order:stroke fill` }, ctx.cap);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "pop", sorot: a.bahaya ? "#ff5a4a" : "#f2b84b" });
}
export function transisi(ctx, prev, a) {
  const f = h("div", { style: "position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none" }, ctx.cap);
  ctx.tl.fromTo(f, { opacity: 0.55 }, { opacity: 0, duration: 0.18, immediateRender: false }, a.t0);
}

// Tokoh full body (rig). opsi lihat gaya/kita/rig.js: face, armL/armR [atas,bawah], legL/legR, eyes, pupil, brows, mouth, hijab, cap, phone, zombie...
export const orang = (o) => window.Rig.person(o);
// Kartu inventori putih (HUD diegetik).
export function kartuInventori(parent, baris, { x = 600, y = 300 } = {}) {
  return h("div", { style: `position:absolute;left:${x}px;top:${y}px;width:420px;background:${P.kertas};border:7px solid ${P.ink};border-radius:22px;padding:20px 24px;font:800 30px Montserrat;color:#1d1d22;box-shadow:0 10px 0 rgba(0,0,0,.35)`,
    html: baris.map(([k, v, c]) => `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:3px dashed #c9c2b0"><span style="color:#6b6560;font-size:24px">${k}</span><span style="color:${c || "#1d1d22"}">${v}</span></div>`).join("") }, parent);
}

export const adegan = {
  // Gerbong KRL penuh: duduk + berdiri, kamu pegang HP, chat Ibu muncul, kereta bergoyang.
  kereta(ctx, a, g) {
    const p = "k" + a.i, tl = ctx.tl;
    const cam = h("div", { style: "position:absolute;inset:0" }, g);
    const s = kanvas(cam);
    const SEAT = { hipY: -150, legL: [88, 4], legR: [82, 0], armL: [20, 60], armR: [-10, 50], dim: 0.62, s: 0.9 };
    const ST = { s: 1.12, y: 1830 };
    s.innerHTML = defs(p) + `<g filter="url(#${p}w)">
<rect width="1080" height="1920" fill="url(#${p}dw)"/><rect width="1080" height="300" fill="#4c5876"/><rect class="t" x="-20" y="280" width="1120" height="26" fill="#fff3c9"/><rect y="306" width="1080" height="700" fill="url(#${p}gl)"/>
<rect class="o" x="300" y="340" width="480" height="70" rx="12" fill="#121218"/><text x="540" y="388" text-anchor="middle" font-family="JetBrains Mono" font-weight="700" font-size="34" fill="#ff8a2a">${a.papan || "BERIKUTNYA: MANGGARAI"}</text>
<rect class="o" x="-40" y="470" width="470" height="420" rx="28" fill="#141a30"/><rect class="o" x="650" y="470" width="470" height="420" rx="28" fill="#141a30"/>
<g class="kota">${kota(890)}</g>
<rect class="t" x="-20" y="720" width="1120" height="16" fill="#aab3c0"/>
<g class="tali">${[64, 344, 704, 930].map((x) => `<line class="t" x1="${x}" y1="736" x2="${x}" y2="930"/><path class="o" d="M${x - 24} 930 L${x + 24} 930 L${x} 980Z" fill="none" stroke="#e6b93b"/>`).join("")}</g>
<rect class="o" x="-40" y="1060" width="1160" height="210" rx="26" fill="${P.maroon}"/><rect class="o" x="-40" y="1250" width="1160" height="60" rx="16" fill="#8f3a3f"/><rect x="-40" y="1310" width="1160" height="400" fill="#1a2034"/>
<rect y="1700" width="1080" height="220" fill="#2b2b35"/><rect y="1700" width="1080" height="10" fill="#e6b93b"/>
${orang({ ...SEAT, id: p + "p1", x: 40, y: 1500, face: 1, skin: "#b87d58", shirt: "#8a6d4d", cap: "#2e6b4f", hairStyle: "bald", eyes: "closed", mouth: "pressed" })}
${orang({ ...SEAT, id: p + "p2", x: 250, y: 1500, face: 1, skin: "#d6a07a", shirt: "#6b2f45", hijab: "#9c3e5e", pupil: [0.6, 1.2], phone: { side: "R", rot: -10 }, armR: [10, 150] })}
${orang({ ...SEAT, id: p + "p3", x: 690, y: 1500, face: -1, skin: "#c88f69", shirt: "#4d6b8a", eyes: "tired", pupil: [0, 1], legL: [-82, 0], legR: [-88, -4] })}
${orang({ ...SEAT, id: p + "p4", x: 880, y: 1500, face: -1, skin: "#e0b08c", shirt: "#d9cfa8", hairStyle: "bun", hair: "#3a2a20", pupil: [-0.8, 0.4], legL: [-82, 0], legR: [-88, -4] })}
<rect class="o" x="586" y="430" width="30" height="1290" fill="#a9b3c0"/>
${orang({ ...ST, id: p + "st", x: 120, face: 1, skin: "#c88f69", shirt: "#3c6b5a", headphones: "#e64b3c", armL: [-180, -180], armR: [-4, 20], pupil: [0.6, 0.2], armBehind: ["L"] })}
${orang({ ...ST, id: p + "y", x: 400, skin: "#dfa57b", shirt: "#eef0f4", jacket: "#3b4f7a", pants: "#283048", tie: P.merah, lanyard: true, hairStyle: "spiky", armL: [-180, -180], armR: [18, -132], eyes: "tired", pupil: [0.5, 1], phone: { side: "R", rot: -8, screen: "#d8f0ff" }, armBehind: ["L"] })}
${orang({ ...ST, id: p + "hj", x: 780, face: -1, skin: "#d6a07a", shirt: "#7a3550", pants: "#3a2a32", hijab: "#5b2a4a", armL: [-180, -180], armR: [10, 30], pupil: [-0.6, 0.6] })}
</g>${tekstur(p)}`;
    const chat = h("div", { style: `position:absolute;left:500px;top:620px;width:440px;padding:22px 26px;background:${P.kertas};border:7px solid ${P.ink};border-radius:26px;font-family:Montserrat;color:#1d1d22;box-shadow:0 10px 0 rgba(0,0,0,.35)`,
      html: `<div style="display:flex;align-items:center;gap:14px;font:800 32px Montserrat"><i style="width:46px;height:46px;border-radius:50%;background:#e8b48f;border:5px solid ${P.ink}"></i>${a.dari || "Ibu"}</div><div style="margin-top:14px;font:700 36px Montserrat">${a.pesan || "udah di kereta? 🙂"}</div><div style="margin-top:10px;font:600 22px Montserrat;color:#7a7a80">17.46 · dibaca</div>` }, cam);
    tl.fromTo(cam, { rotation: -0.6, scale: 1.12, transformOrigin: "37% 60%" }, { rotation: 0.6, scale: 1.02, duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
    tl.fromTo(s.querySelector(".kota"), { x: 0 }, { x: -220, duration: a.dur, ease: "none", immediateRender: false }, a.t0);
    for (let t = 0; t < a.dur; t += 0.9) tl.to(s.querySelector(".tali"), { x: (t / 0.9) % 2 ? -6 : 6, duration: 0.9, ease: "sine.inOut" }, a.t0 + t);
    [p + "st", p + "y", p + "hj"].forEach((id, i) => { for (let t = 0; t < a.dur; t += 1.1) tl.to(s.querySelector("#" + id + "-all"), { y: (t / 1.1) % 2 ? 0 : 6, duration: 1.1, ease: "sine.inOut" }, a.t0 + t + i * 0.12); });
    const lid = s.querySelector("#" + p + "y-lids");
    [0.9, 2.4].forEach((d) => tl.fromTo(lid, { scaleY: 1, transformOrigin: "50% 100%" }, { scaleY: 1.9, duration: 0.09, yoyo: true, repeat: 1, immediateRender: false }, a.t0 + d));
    masuk(tl, chat, a.t0 + Math.min(1.2, a.dur * 0.4), "pop", { dur: 0.35 });
  },
  // Jalan kota malam: kamu jalan full body besar, zombie di belakang lampu jalan, kartu inventori.
  jalan(ctx, a, g) {
    const p = "j" + a.i, tl = ctx.tl;
    const cam = h("div", { style: "position:absolute;inset:0" }, g);
    const s = kanvas(cam);
    s.innerHTML = defs(p) + `<g filter="url(#${p}w)">
<rect width="1080" height="1920" fill="${P.navy}"/><circle cx="820" cy="300" r="90" fill="#f3e9c8" opacity=".9"/><circle cx="820" cy="300" r="170" fill="#f3e9c8" opacity=".08"/>
<g class="kota">${kota(1250, "#141a30")}</g>
<rect y="1250" width="1080" height="670" fill="#2a3048"/><path d="M0 1500 L1080 1440 V1920 H0Z" fill="#333a55"/>${[0, 1, 2, 3].map((i) => `<rect class="t" x="${60 + i * 280}" y="${1660 - i * 16}" width="150" height="18" fill="#e6e0c8"/>`).join("")}
<g><rect class="o" x="150" y="620" width="26" height="880" fill="#59617a"/><path class="o" d="M163 640 Q163 560 260 560 L300 560" fill="none"/><path class="o" d="M262 560 h90 l-14 34 h-62z" fill="#3a3f52"/><ellipse class="lampu" cx="306" cy="620" rx="190" ry="240" fill="url(#${p}lp)"/></g>
<g class="zed" opacity=".95">${orang({ id: p + "z", x: 900, y: 1430, s: 0.62, face: -1, zombie: true, armL: [-112, -100], armR: [-104, -96], lean: -14, dim: 0.75 })}</g>
<ellipse class="burst" cx="900" cy="1250" rx="260" ry="320" fill="url(#${p}rb)" opacity="0"/>
<g class="you">${orang({ id: p + "y", x: 430, y: 1820, s: 1.45, face: 1, skin: P.kulit, shirt: "#e9e4d6", jacket: "#2f5d57", pants: "#283048", hairStyle: "spiky", armL: [-22, -8], armR: [22, 12], legL: [18, 0], legR: [-16, 0], eyes: "normal", pupil: [-1, 0], brows: "worried", mouth: "pressed" })}</g>
</g>${tekstur(p)}`;
    const kartu = kartuInventori(cam, a.inventori || [["HP", "21%", "#b8231f"], ["SENJATA", "LINGGIS"], ["TEMAN", "1 ORANG"]], { x: 600, y: 300 });
    tl.fromTo(cam, { scale: 1.0, transformOrigin: "40% 70%" }, { scale: 1.08, duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
    tl.fromTo(s.querySelector(".kota"), { x: 0 }, { x: -90, duration: a.dur, ease: "none", immediateRender: false }, a.t0);
    const L = s.querySelector("#" + p + "y-legL"), R = s.querySelector("#" + p + "y-legR"), all = s.querySelector("#" + p + "y-all");
    const hip = window.Rig.joints({}).hipL;
    for (let t = 0, k = 0; t < a.dur; t += 0.35, k++) {
      const sw = k % 2 ? 22 : -22;
      tl.to(L, { attr: { transform: `rotate(${sw} ${hip[0]} ${hip[1]})` }, duration: 0.35, ease: "sine.inOut" }, a.t0 + t);
      tl.to(R, { attr: { transform: `rotate(${-sw} ${-hip[0]} ${hip[1]})` }, duration: 0.35, ease: "sine.inOut" }, a.t0 + t);
      tl.to(all, { y: k % 2 ? -10 : 0, duration: 0.175, ease: "sine.out", yoyo: true, repeat: 1 }, a.t0 + t);
    }
    tl.fromTo(s.querySelector(".zed"), { x: 0 }, { x: -70, duration: a.dur, ease: "none", immediateRender: false }, a.t0);
    tl.fromTo(s.querySelector(".lampu"), { opacity: 1 }, { opacity: 0.4, duration: 0.06, yoyo: true, repeat: 3, immediateRender: false }, a.t0 + a.dur * 0.55);
    tl.fromTo(s.querySelector(".burst"), { opacity: 0 }, { opacity: 0.8, duration: 0.15, yoyo: true, repeat: 3, immediateRender: false }, a.t0 + a.dur * 0.6);
    masuk(tl, kartu, a.t0 + 0.25, "kanan", { dur: 0.4 });
  },
  // Kaget: dari full body, kamera dorong ke wajah; mata melotot, mulut menjerit, semburat merah.
  kaget(ctx, a, g) {
    const p = "g" + a.i, tl = ctx.tl;
    const cam = h("div", { style: "position:absolute;inset:0" }, g);
    const s = kanvas(cam);
    const base = { id: p + "y", x: 540, y: 1840, s: 1.55, face: 0, skin: P.kulit, shirt: "#e9e4d6", jacket: "#2f5d57", pants: "#283048", hairStyle: "spiky", armL: [30, 20], armR: [-30, -20] };
    s.innerHTML = defs(p) + `<g filter="url(#${p}w)"><rect width="1080" height="1920" fill="${P.navy2}"/><rect y="0" width="1080" height="1920" fill="url(#${p}gl)"/>
<g>${kota(1300, "#1b2238")}</g><rect y="1300" width="1080" height="620" fill="#262c42"/>
<ellipse class="burst" cx="540" cy="900" rx="560" ry="700" fill="url(#${p}rb)" opacity="0"/>
<g class="a">${orang({ ...base, eyes: "normal", mouth: "flat" })}</g>
<g class="b" opacity="0">${orang({ ...base, id: p + "b", eyes: "wide", pupil: [0, -0.6], brows: "worried", mouth: "scream", armL: [-150, -170], armR: [150, 170] })}</g>
</g>${tekstur(p)}`;
    const t1 = a.t0 + Math.min(0.9, a.dur * 0.35);
    tl.fromTo(cam, { scale: 1, transformOrigin: "50% 38%" }, { scale: 1, duration: 0.01, immediateRender: false }, a.t0);
    tl.set(s.querySelector(".a"), { opacity: 0 }, t1);
    tl.set(s.querySelector(".b"), { opacity: 1 }, t1);
    tl.to(cam, { scale: 2.3, duration: 0.45, ease: "power3.inOut" }, t1 + 0.05);
    tl.fromTo(s.querySelector(".burst"), { opacity: 0 }, { opacity: 1, duration: 0.12, yoyo: true, repeat: 5, immediateRender: false }, t1);
    goyang(tl, cam, t1 + 0.5, 22, 8);
  },
  cta(ctx, a, g) {
    const p = "c" + a.i, tl = ctx.tl;
    const s = kanvas(g);
    s.innerHTML = defs(p) + `<g filter="url(#${p}w)"><rect width="1080" height="1920" fill="${P.navy}"/>${kota(1500)}<rect y="1500" width="1080" height="420" fill="#262c42"/>
<g class="y">${orang({ id: p + "y", x: 540, y: 1880, s: 1.5, skin: P.kulit, shirt: "#e9e4d6", jacket: "#2f5d57", pants: "#283048", hairStyle: "spiky", armL: [-20, -10], armR: [140, 165], eyes: "normal", mouth: "smile", brows: "up" })}</g></g>${tekstur(p)}`;
    const k = h("div", { style: `position:absolute;left:90px;right:90px;top:300px;background:${P.kertas};border:8px solid ${P.ink};border-radius:30px;padding:36px;text-align:center;font:800 64px/1.1 Montserrat;color:#1d1d22;box-shadow:0 12px 0 rgba(0,0,0,.35)`,
      html: `${a.judul || "Kamu bakal bertahan berapa lama?"}<div style="margin-top:20px;display:inline-block;background:${P.merah};color:#fff;font:800 38px Montserrat;padding:12px 26px;border-radius:16px">${a.tombol || "Jawab di komen ⬇"}</div>` }, g);
    k.style.zIndex = 60;
    masuk(tl, k, a.t0 + 0.2, "pop");
    const arm = s.querySelector("#" + p + "y-armR");
    const sh = window.Rig.joints({}).shoulderR;
    for (let t = 0.3, i = 0; t < a.dur; t += 0.3, i++) tl.to(arm, { attr: { transform: `rotate(${i % 2 ? -14 : 14} ${sh[0]} ${sh[1]})` }, duration: 0.3, ease: "sine.inOut" }, a.t0 + t);
  },
};
adegan.default = adegan.jalan;

export const contoh = {
  hud: "JAKARTA — 02.11 WIB",
  adegan: [
    { pakai: "kereta", teks: "Kereta terakhir, *penuh* kayak biasa.", dur: 3.2 },
    { pakai: "jalan", teks: "Tapi jalanan pulang... *sepi banget*.", dur: 3.2 },
    { pakai: "kaget", teks: "Ada yang *jalan* ke arahmu.", bahaya: true, dur: 2.8 },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.4 },
  ],
};
