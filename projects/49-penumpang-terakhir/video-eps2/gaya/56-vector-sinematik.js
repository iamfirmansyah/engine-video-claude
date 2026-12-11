// 56 · Vector Sinematik Survival (survival di satu tempat) — lingkungan vector detail bergradasi
// + bayangan jatuh, tokoh 3/4 bersendi (gaya/kita/hero.js) & set minimarket (gaya/kita/sets.js), HUD timer LED merah
// yang terus menghitung mundur, penghitung tugas, denah tampak atas berlabel pil, kartu aturan, caption karaoke tengah.
import { h, kanvas, kata, masuk, goyang, muatSkrip } from "../lib/core.js";

export const info = {
  nama: "Vector Sinematik Survival",
  palet: { malam: "#0b0f1f", dinding: "#2c3346", hangat: "#ffb35c", dingin: "#6fa8ff", merah: "#ff3b3b", kuning: "#ffc93c", hijau: "#5bd46a", kertas: "#efe9da" },
  font: ["Oswald 700 kapital (caption 84px, karaoke abu→putih)", "JetBrains Mono 700 (timer LED, penghitung)"],
};
const P = info.palet;
const grain = (p) => `<filter id="${p}gr"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="5"/><feColorMatrix type="saturate" values="0"/></filter><rect width="1080" height="1920" filter="url(#${p}gr)" opacity=".07"/>`;
const vin = (p) => `<radialGradient id="${p}vn" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient><rect width="1080" height="1920" fill="url(#${p}vn)"/>`;

export async function setup(ctx) {
  await muatSkrip("gaya/kita/hero.js");
  await muatSkrip("gaya/kita/sets.js");
  ctx.lapis("latar", 0, `background:${P.malam}`);
  const hud = ctx.lapis("hud", 46);
  // Timer LED: hitung mundur dari N.timer detik (cerita) sepanjang video, ganti angka tiap detik (tanpa textContent angka).
  const T0 = ctx.N.timer ?? 300;
  const box = h("div", { style: `position:absolute;left:50px;top:160px;padding:8px 24px;border-radius:14px;background:rgba(10,4,6,.85);border:4px solid ${P.merah};box-shadow:0 0 30px rgba(255,59,59,.45)` }, hud);
  const dig = h("div", { style: "position:relative;width:200px;height:66px" }, box);
  const n = Math.ceil(ctx.total);
  for (let k = 0; k < n; k++) {
    const s = Math.max(0, T0 - k), sp = h("span", { style: `position:absolute;inset:0;font:700 58px/66px 'JetBrains Mono';color:${P.merah};text-shadow:0 0 14px ${P.merah};opacity:0`, html: `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}` }, dig);
    ctx.tl.set(sp, { opacity: 1 }, k); ctx.tl.set(sp, { opacity: 0 }, Math.min(k + 1, ctx.total));
  }
  h("div", { style: `position:absolute;left:56px;top:262px;font:700 26px 'JetBrains Mono';letter-spacing:3px;color:${P.kuning};text-shadow:0 2px 8px #000`, text: ctx.N.hudSub || "HARI 1 · MALAM" }, hud);
  ctx.cap = ctx.lapis("cap", 50);
}
// Caption karaoke tengah: Oswald kapital, abu -> putih per kata, info kuning / bahaya merah.
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;left:70px;right:70px;top:${a.capY || 1300}px;text-align:center;font:700 84px/1.08 Oswald;text-transform:uppercase;letter-spacing:.01em;text-shadow:0 6px 18px rgba(0,0,0,.8)` }, ctx.cap);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "tinta", redup: "rgba(255,255,255,.38)", tinta: "#fff", sorot: a.bahaya ? P.merah : P.kuning });
}
// Transisi: blur kedalaman (adegan baru masuk dari blur).
export function transisi(ctx, prev, a) {
  ctx.tl.fromTo(a.g, { filter: "blur(14px)", scale: 1.06 }, { filter: "blur(0px)", scale: 1, duration: 0.35, ease: "power2.out", immediateRender: false }, a.t0);
}

export const tokoh = (o) => window.Hero.hero(o);       // {id,x,y,s,flip,face:worry|shock|grit|pain|dead|turning, shirt:[3], cap, glow...}
export const zombie = (o) => window.Hero.zombie(o);
// Pil label infografis.
const pil = (x, y, t, c = "#fff", bg = "rgba(12,16,30,.92)") => `<g class="pil"><rect x="${x - t.length * 12 - 25}" y="${y - 32}" width="${t.length * 24 + 50}" height="64" rx="32" fill="${bg}" stroke="${c}" stroke-width="3"/><text x="${x}" y="${y + 10}" text-anchor="middle" font-family="Oswald" font-weight="700" font-size="38" fill="${c}">${t}</text></g>`;

export const adegan = {
  // Lorong minimarket perspektif satu titik, kamu berjalan maju, kontras hangat dalam vs biru dingin di kaca ujung.
  lorong(ctx, a, g) {
    const p = "l" + a.i, tl = ctx.tl, S = window.Sets;
    const cam = h("div", { style: "position:absolute;inset:0" }, g);
    const s = kanvas(cam);
    s.innerHTML = S.defs(p) + `<defs><linearGradient id="${p}lt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2d6" stop-opacity=".35"/><stop offset="1" stop-color="#fff2d6" stop-opacity="0"/></linearGradient></defs>
<rect width="1080" height="1920" fill="#232a3c"/>
<rect x="390" y="560" width="300" height="420" fill="#0d1a3a"/><rect x="390" y="560" width="300" height="420" fill="${P.dingin}" opacity=".25"/><path d="M390 560 H690 M540 560 V980" stroke="#8fb3e6" stroke-width="6" opacity=".6"/>
<path d="M0 1920 L390 980 H690 L1080 1920Z" fill="#3b3b44"/>${[0, 1, 2, 3, 4, 5].map((i) => { const y = 980 + i * i * 32 + i * 40; return `<line x1="${540 - (y - 980) * 0.415 - 150}" y1="${y}" x2="${540 + (y - 980) * 0.415 + 150}" y2="${y}" stroke="#000" stroke-opacity=".2" stroke-width="3"/>`; }).join("")}
<path d="M0 1920 L390 980 L540 980 L280 1920Z" fill="#fff2d6" opacity=".05"/>
<g transform="matrix(1 -0.62 0 1 0 560)">${S.shelf(p, 0, 140, 390, 900, 3, 0.15)}</g>
<g transform="matrix(1 0.62 0 1 690 -100)">${S.shelf(p, 0, 140, 390, 900, 9, 0.25)}</g>
<path d="M0 0 L390 560 H690 L1080 0Z" fill="#1a2030"/>${[0, 1, 2].map((i) => `<rect x="${330 + i * 40 - i * 0}" y="${380 + i * 70}" width="${420 - i * 80}" height="14" rx="7" fill="#fff8e6" opacity=".9"/>`).join("")}
<rect width="1080" height="1100" fill="url(#${p}lt)"/>
<g class="hero">${tokoh({ id: p + "h", x: 520, y: 1900, s: 1.45, face: "worry", cap: "#1f5e45" })}</g>
${grain(p)}${vin(p)}`;
    tl.fromTo(cam, { scale: 1.0, transformOrigin: "50% 40%" }, { scale: 1.12, duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
    window.Hero.walk(tl, p + "h", a.t0, a.dur, 0.9);
    tl.fromTo(s.querySelector(".hero"), { y: 30 }, { y: -10, duration: a.dur, ease: "none", immediateRender: false }, a.t0);
  },
  // Denah tampak atas: rak, pintu, gudang; pil label; pin merah KAMU berdenyut; zoom ke lokasi.
  denah(ctx, a, g) {
    const p = "d" + a.i, tl = ctx.tl;
    const cam = h("div", { style: "position:absolute;inset:0" }, g);
    const s = kanvas(cam);
    const rak = Array.from({ length: 6 }, (_, i) => `<rect class="rk" x="${200 + i * 120}" y="640" width="64" height="520" rx="8" fill="#4a5578"/><rect x="${200 + i * 120}" y="640" width="64" height="520" rx="8" fill="none" stroke="#8fa0cc" stroke-width="3"/>`).join("");
    s.innerHTML = `<rect width="1080" height="1920" fill="#101626"/><g stroke="#1c2540" stroke-width="2">${Array.from({ length: 30 }, (_, i) => `<line x1="${i * 40}" y1="0" x2="${i * 40}" y2="1920"/><line x1="0" y1="${i * 70}" x2="1080" y2="${i * 70}"/>`).join("")}</g>
<rect x="120" y="480" width="840" height="880" rx="18" fill="#1b2338" stroke="#cfd8f0" stroke-width="8"/>${rak}
<rect x="380" y="1340" width="320" height="34" fill="${P.hangat}"/><rect x="120" y="500" width="34" height="200" fill="${P.merah}"/>
<rect x="760" y="500" width="180" height="120" fill="#2a3350" stroke="#cfd8f0" stroke-width="4"/>
${pil(540, 430, a.label1 || "6 LORONG MAKANAN")}${pil(540, 1430, a.label2 || "ROLLING DOOR BAJA", P.hangat)}${pil(300, 740, "PINTU DARURAT", P.merah)}${pil(850, 680, "GUDANG")}
<g class="pin"><circle cx="440" cy="1000" r="48" fill="${P.merah}" opacity=".3"/><path d="M440 1010 C410 970 400 950 400 935 a40 40 0 0 1 80 0 c0 15 -10 35 -40 75Z" fill="${P.merah}" stroke="#fff" stroke-width="5"/><circle cx="440" cy="935" r="14" fill="#fff"/></g>
${pil(440, 1080, "KAMU", "#fff", P.merah)}${grain(p)}${vin(p)}`;
    tl.fromTo(cam, { scale: 0.92, transformOrigin: "45% 50%" }, { scale: 1.08, duration: a.dur, ease: "power2.inOut", immediateRender: false }, a.t0);
    s.querySelectorAll(".rk").forEach((r, i) => masuk(tl, r, a.t0 + 0.1 + i * 0.06, "tumbuh", { dur: 0.25 }));
    s.querySelectorAll(".pil").forEach((e, i) => masuk(tl, e, a.t0 + 0.4 + i * 0.12, "pop", { dur: 0.3 }));
    const pin = s.querySelector(".pin circle");
    for (let t = 0.6; t < a.dur; t += 0.5) tl.fromTo(pin, { attr: { r: 30 }, opacity: 0.5 }, { attr: { r: 70 }, opacity: 0, duration: 0.5, immediateRender: false }, a.t0 + t);
  },
  // Tugas fisik dengan hitungan: tarik rantai rolling door, penghitung TARIKAN naik sampai target (hijau).
  tarik(ctx, a, g) {
    const p = "t" + a.i, tl = ctx.tl, S = window.Sets;
    const cam = h("div", { style: "position:absolute;inset:0" }, g);
    const s = kanvas(cam);
    s.innerHTML = S.defs(p) + S.wall(p, 0, 0, 1080, 1700, 90) + S.rollingDoor(p, 120, 260, 840, 1180) + S.floor(p, 1600) +
      `<path class="rantai" d="M820 300 V1300" stroke="#c9ced6" stroke-width="12" stroke-dasharray="18 10"/>` +
      `<g class="hero">${tokoh({ id: p + "h", x: 640, y: 1790, s: 1.42, flip: true, face: "grit", cap: "#1f5e45" })}</g>${grain(p)}${vin(p)}`;
    const dari = a.dari ?? 31, ke = a.ke ?? 40;
    const kot = h("div", { style: `position:absolute;right:50px;top:160px;padding:10px 24px;border-radius:14px;background:rgba(10,12,22,.88);border:4px solid ${P.kuning};font:700 46px 'JetBrains Mono';color:#fff` }, g);
    kot.innerHTML = `${a.tugas || "TARIKAN"} <span class="n" style="position:relative;display:inline-block;width:140px;height:54px;vertical-align:bottom"></span>`;
    const box = kot.querySelector(".n"), langkah = ke - dari, dt = (a.dur - 0.6) / langkah;
    for (let k = 0; k <= langkah; k++) {
      const v = dari + k, sp = h("span", { style: `position:absolute;left:0;top:0;opacity:0;color:${v === ke ? P.hijau : P.kuning}`, html: `${v}/${ke}` }, box);
      tl.set(sp, { opacity: 1 }, a.t0 + 0.2 + k * dt); if (k < langkah) tl.set(sp, { opacity: 0 }, a.t0 + 0.2 + (k + 1) * dt);
    }
    tl.set(kot, { borderColor: P.hijau }, a.t0 + 0.2 + langkah * dt);
    const H = window.Hero;
    for (let k = 0; k < langkah; k++) {
      const t = a.t0 + 0.2 + k * dt;
      H.pose(tl, p + "h", t, { armF: -150, elbF: -20, armB: -140, elbB: -30, head: -8 }, dt * 0.5, "power2.out");
      H.pose(tl, p + "h", t + dt * 0.5, { armF: -95, elbF: -60, armB: -85, elbB: -70, head: 4 }, dt * 0.5, "power2.in");
      tl.fromTo(s.querySelector(".rantai"), { attr: { "stroke-dashoffset": k * 28 } }, { attr: { "stroke-dashoffset": k * 28 + 28 }, duration: dt, ease: "power1.inOut", immediateRender: false }, t);
    }
    tl.fromTo(s.querySelector(`#${p}-rd`), { y: 0 }, { y: -260, duration: a.dur - 0.4, ease: "none", immediateRender: false }, a.t0 + 0.2);
    tl.fromTo(cam, { scale: 1.05, transformOrigin: "55% 60%" }, { scale: 1.12, duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
  },
  // Lampu mati: ruang gelap, sorot senter diagonal, zombie mendekat, kartu ATURAN putih.
  aturan(ctx, a, g) {
    const p = "a" + a.i, tl = ctx.tl, S = window.Sets;
    const cam = h("div", { style: "position:absolute;inset:0" }, g);
    const s = kanvas(cam);
    s.innerHTML = S.defs(p) + S.wall(p, 0, 0, 1080, 1500, 90) + S.shelf(p, 40, 500, 1000, 900, 5, 0.3) + S.floor(p, 1400) +
      `<g class="z">${zombie({ id: p + "z", x: 760, y: 1760, s: 1.25, flip: true })}</g>` +
      `<rect width="1080" height="1920" fill="#02030a" opacity=".5"/>` +
      `<path class="sorot" d="M-60 1920 L560 900 L1000 1200 L200 1920Z" fill="url(#${p}-torch)" style="mix-blend-mode:screen"/>` +
      `<ellipse cx="770" cy="980" rx="200" ry="140" fill="#fff6dc" opacity=".12"/>${grain(p)}${vin(p)}`;
    window.Hero.walk(tl, p + "z", a.t0, a.dur, 1.1);
    tl.fromTo(s.querySelector(".z"), { x: 120, scale: 0.92, transformOrigin: "760px 1760px" }, { x: -40, scale: 1.05, duration: a.dur, ease: "none", immediateRender: false }, a.t0);
    for (let t = 0; t < a.dur; t += 0.45) tl.to(s.querySelector(".sorot"), { rotation: (t / 0.45) % 2 ? 2.5 : -2.5, svgOrigin: "0 1920", duration: 0.45, ease: "sine.inOut" }, a.t0 + t);
    const k = h("div", { style: `position:absolute;left:70px;right:70px;top:340px;background:#fbf8f0;border-radius:22px;padding:28px 34px;box-shadow:0 20px 50px rgba(0,0,0,.6);font-family:Oswald;color:#14161f;transform:rotate(-1.5deg)`,
      html: `<div style="font:700 30px 'JetBrains Mono';color:${P.merah};letter-spacing:2px">${a.nomor || "ATURAN #1"}</div><div style="font:700 66px/1.05 Oswald;margin-top:8px">${a.aturan || "KALAU MEREKA LIHAT KAMU, MEREKA DATANG"}</div><div style="font:600 30px 'JetBrains Mono';color:#5a5e6b;margin-top:12px">${a.catatan || "lampu mati · jangan bersuara"}</div>` }, g);
    masuk(tl, k, a.t0 + 0.3, "jatuh", { dur: 0.5 });
  },
  cta(ctx, a, g) {
    const p = "c" + a.i, tl = ctx.tl, S = window.Sets;
    const s = kanvas(g);
    s.innerHTML = S.city(p, 1100, 5, 800) + S.roof(p, 1450) + `<g class="hero">${tokoh({ id: p + "h", x: 540, y: 1900, s: 1.35, face: "grit", cap: "#1f5e45" })}</g>${grain(p)}${vin(p)}`;
    window.Hero.idle(tl, p + "h", a.t0, a.dur);
    const k = h("div", { style: `position:absolute;left:80px;right:80px;top:380px;text-align:center;font:700 86px/1.05 Oswald;color:#fff;text-transform:uppercase;text-shadow:0 6px 20px #000`, html: `${a.judul || "Kamu pilih <span style='color:" + P.kuning + "'>bertahan</span> di mana?"}<div style="margin:30px auto 0;display:table;font:700 40px 'JetBrains Mono';color:#14161f;background:${P.kuning};padding:12px 26px;border-radius:12px">${a.tombol || "TULIS DI KOMEN"}</div>` }, g);
    k.style.zIndex = 60;
    masuk(tl, k, a.t0 + 0.2, "bawah");
  },
};
adegan.default = adegan.lorong;

export const contoh = {
  timer: 300, hudSub: "HARI 1 · ZOMBIE OUTBREAK",
  adegan: [
    { pakai: "lorong", teks: "Kamu terkunci di *minimarket*.", dur: 3.0 },
    { pakai: "denah", teks: "Ternyata ini tempat *terbaik* buat bertahan.", dur: 3.2, capY: 1560 },
    { pakai: "tarik", teks: "Tutup *rolling door* sebelum waktunya habis.", dur: 3.4, dari: 32, ke: 40 },
    { pakai: "aturan", teks: "Lampu mati. *Jangan* bersuara.", bahaya: true, dur: 3.2 },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.4 },
  ],
};
