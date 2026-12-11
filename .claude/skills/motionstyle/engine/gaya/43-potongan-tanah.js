// 43 · Potongan Tanah 3D — diorama potongan tanah (lapisan tanah terlihat di sisi), pekerjaan bertahap dengan
// pekerja kecil. Contoh: menggali sumur di musim kemarau (gali → buis beton → air tanah → bibir + kerekan → timba);
// lubang sumur terlihat terpotong di sisi depan blok. Teks: kata besar huruf kecil di bawah + pita kapital
// "LANGKAH n/5" dengan titik progres.
import { h, kata, rng } from "../lib/core.js";
import { panggung, THREE, datar, kotak, silinder, jalurKamera, m, teksturKanvas } from "../lib/tiga.js";

export const info = {
  nama: "Potongan Tanah 3D",
  palet: { rumput: "#6E8F4E", kering: "#B9A05E", tanah1: "#A8563A", kerikil: "#B8AE96", batu: "#5E6066", beton: "#A9A9A2", air: "#3FA2D6", kuning: "#F2C230" },
  font: ["Fredoka 700 (kata besar 150px huruf kecil)", "Rubik 800 (pita langkah 22px)"],
  catatan: "a.tahap = 0..5 (gali, buis, air, bibir, timba); a.kering = true (rumput menguning + retak); a.air = 0..1 tinggi air di sumur.",
};
const P = info.palet;
export const STASIUN = {
  depan: { kamera: [3.4, 2.7, 10.2], lihat: [-0.45, -0.2, 1.4] },
  dekat: { kamera: [1.8, 2.4, 8.4], lihat: [-0.45, 0.1, 2.2] },
  potong: { kamera: [1.6, 0.4, 8.6], lihat: [-0.4, -0.9, 2.8] },
};

// Pekerja bersegi: baju, celana, sepatu bot, kepala berwajah, helm proyek / caping / rambut, cangkul / palu.
export function pekerja({ baju = "#E77E3B", celana = "#3C4A5C", kepala = "helm", alat = "cangkul" } = {}) {
  const g = new THREE.Group(), K = datar("#C98B6A"), B = datar(baju), C = datar(celana);
  [-0.09, 0.09].forEach((x) => g.add(m(new THREE.CylinderGeometry(0.075, 0.07, 0.62, 6), C, { pos: [x, 0.42, 0] }), kotak(0.12, 0.14, 0.2, datar("#2E2620"), { pos: [x, 0.07, 0.03] })));
  g.add(m(new THREE.CylinderGeometry(0.2, 0.18, 0.56, 7), B, { pos: [0, 1.0, 0] }), kotak(0.38, 0.07, 0.3, datar("#3A2A20"), { pos: [0, 0.74, 0] }));
  const lengan = (sx) => { const p = new THREE.Group(); p.position.set(sx * 0.24, 1.22, 0); p.add(m(new THREE.CylinderGeometry(0.06, 0.055, 0.5, 6), B, { pos: [0, -0.25, 0] }), m(new THREE.IcosahedronGeometry(0.06, 0), K, { pos: [0, -0.54, 0] })); g.add(p); return p; };
  const tL = lengan(-1), tR = lengan(1);
  g.add(m(new THREE.CylinderGeometry(0.06, 0.07, 0.08, 6), K, { pos: [0, 1.32, 0] }));
  const kp = new THREE.Group(); kp.position.y = 1.5; g.add(kp);
  kp.add(m(new THREE.IcosahedronGeometry(0.17, 1), K, { skala: [0.95, 1.06, 0.95] }), m(new THREE.ConeGeometry(0.03, 0.07, 4), K, { pos: [0, -0.01, 0.17], rot: [Math.PI / 2, 0, 0] }));
  [-1, 1].forEach((sx) => kp.add(kotak(0.03, 0.04, 0.02, datar("#1E1A18"), { pos: [sx * 0.06, 0.03, 0.16], cast: false })));
  if (kepala === "helm") kp.add(m(new THREE.SphereGeometry(0.2, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), datar("#F2C230"), { pos: [0, 0.06, 0] }), m(new THREE.CylinderGeometry(0.24, 0.24, 0.025, 12), datar("#E0B020"), { pos: [0, 0.06, 0.03] }));
  else if (kepala === "caping") kp.add(m(new THREE.ConeGeometry(0.42, 0.2, 12), datar("#E0C080"), { pos: [0, 0.2, 0] }));
  else kp.add(m(new THREE.SphereGeometry(0.18, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.55), datar("#2A2220"), { pos: [0, 0.03, -0.01] }));
  if (alat === "cangkul") { const a = new THREE.Group(); a.add(silinder(0.018, 0.018, 1.0, datar("#B08458"), { pos: [0, -0.1, 0.2], rot: [1.1, 0, 0] }), kotak(0.22, 0.03, 0.18, datar("#8A8F96"), { pos: [0, -0.32, 0.64], rot: [0.4, 0, 0] })); tR.add(a); }
  if (alat === "palu") { const a = new THREE.Group(); a.add(silinder(0.016, 0.016, 0.32, datar("#B08458"), { pos: [0, -0.62, 0.1], rot: [1.3, 0, 0] }), kotak(0.14, 0.06, 0.06, datar("#5A5E66"), { pos: [0, -0.64, 0.26] })); tR.add(a); }
  if (alat === "ember") { const a = new THREE.Group(); a.add(m(new THREE.CylinderGeometry(0.13, 0.1, 0.2, 10), datar("#3E7BD1"), { pos: [0, -0.68, 0.05] })); tR.add(a); }
  g.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
  return { g, tL, tR };
}
// Rumah kampung di latar (menapak tanah): dinding krem, pintu, jendela, atap genteng dua sisi.
function rumahLatar(x, z, rot = 0, dinding = "#EDE2C8") {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  g.add(kotak(2.2, 1.3, 1.6, datar(dinding), { pos: [0, 0.65, 0] }), kotak(2.24, 0.18, 1.64, datar("#9A9088"), { pos: [0, 0.09, 0] }));
  g.add(kotak(0.4, 0.8, 0.04, datar("#6A4424"), { pos: [-0.4, 0.42, 0.81] }), kotak(0.5, 0.4, 0.04, datar("#3A4A5A"), { pos: [0.5, 0.75, 0.81] }));
  [-1, 1].forEach((sx) => { g.add(kotak(1.4, 0.07, 1.9, datar("#B4532E"), { pos: [sx * 0.55, 1.62, 0], rot: [0, 0, -sx * 0.62] })); for (let i = 0; i < 6; i++) g.add(kotak(1.42, 0.02, 0.03, datar("#8A3A20"), { pos: [sx * 0.55, 1.66, -0.8 + i * 0.32], rot: [0, 0, -sx * 0.62], cast: false })); });
  return g;
}

export function setup(ctx) {
  const S = panggung(ctx, { preset: "hangat", fov: 34, ao: { kuat: 0.8, radius: 0.3 }, ubah: { bg: "#CFDCE4", fog: ["#CFDCE4", 16, 40] } });
  const { scene, camera } = S;
  const blok = new THREE.Group(); scene.add(blok);
  const r = rng(43);
  // lapisan: rumput, tanah merah bertekstur, kerikil berpasir (lapisan air tanah), batuan dasar
  const texTanah = (c1, c2, bintik) => new THREE.MeshStandardMaterial({ map: teksturKanvas(256, 256, (g, w, hh) => { g.fillStyle = c1; g.fillRect(0, 0, w, hh); for (let i = 0; i < bintik; i++) { g.fillStyle = r() < 0.5 ? c2 : "rgba(0,0,0,.12)"; g.beginPath(); g.ellipse(r() * w, r() * hh, 2 + r() * 6, 2 + r() * 4, r() * 3, 0, 7); g.fill(); } }, [2, 1]), roughness: 0.95 });
  const rumputMat = datar(P.rumput), rumputHijau = new THREE.Color(P.rumput), rumputKering = new THREE.Color(P.kering);
  blok.add(kotak(6, 0.25, 6, rumputMat, { pos: [0, 0, 0] }));
  const helai = [];
  for (let i = 0; i < 80; i++) { const x = -2.9 + r() * 5.8, z = -2.9 + r() * 5.8; if (Math.abs(x) < 0.8 && z > 1.7) continue; const hm = datar(i % 2 ? "#7FA35E" : "#5E8A44"); helai.push(hm); blok.add(m(new THREE.ConeGeometry(0.04, 0.16, 3), hm, { pos: [x, 0.2, z], cast: false })); }
  // retak tanah kering (muncul saat a.kering)
  const retak = new THREE.Group();
  for (let i = 0; i < 14; i++) { const x = -2.6 + r() * 5.2, z = -2.6 + r() * 4.2; retak.add(kotak(0.5 + r() * 0.6, 0.01, 0.035, datar("#6A5428"), { pos: [x, 0.13, z], rot: [0, r() * 3, 0], cast: false })); }
  blok.add(retak);
  blok.add(kotak(6, 0.9, 6, texTanah("#A8563A", "#8E4630", 260), { pos: [0, -0.575, 0] }));
  blok.add(kotak(6, 0.9, 6, texTanah("#B8AE96", "#8E887A", 600), { pos: [0, -1.475, 0] }));
  blok.add(kotak(6, 0.9, 6, texTanah("#5E6066", "#4A4C52", 200), { pos: [0, -2.375, 0] }));
  for (let i = 0; i < 26; i++) { const x = -2.6 + (i % 13) * 0.43, side = i < 13; blok.add(m(new THREE.IcosahedronGeometry(0.18 + r() * 0.12, 0), datar("#6E7078"), { pos: side ? [x, -2.4 + r() * 0.5, 3.0] : [3.0, -2.4 + r() * 0.5, x], skala: [1.4, 0.7, 0.5] })); }
  for (let i = 0; i < 9; i++) { const x = -2.6 + i * 0.65; if (Math.abs(x) < 0.7) continue; const akar = new THREE.Group(); let y = 0, xx = 0; for (let k = 0; k < 4; k++) { const dx = (r() - 0.5) * 0.3; akar.add(silinder(0.02, 0.025, 0.25, datar("#E8D0A8"), { pos: [xx + dx / 2, y - 0.12, 0], rot: [0, 0, dx * 2], cast: false })); y -= 0.24; xx += dx; } akar.position.set(x, 0, 3.02); blok.add(akar); }
  // pita air tanah di sisi depan & kanan (garis biru putus-putus di lapisan kerikil), menyala saat air ditemukan
  const pitaMat = new THREE.MeshBasicMaterial({ color: P.air, transparent: true, opacity: 0.35 });
  const pitaAir = [kotak(6.02, 0.34, 0.02, pitaMat, { pos: [0, -1.75, 3.012], cast: false }), kotak(0.02, 0.34, 6.02, pitaMat, { pos: [3.012, -1.75, 0], cast: false })];
  pitaAir.forEach((p) => blok.add(p));
  for (let i = 0; i < 14; i++) blok.add(kotak(0.22, 0.025, 0.02, new THREE.MeshBasicMaterial({ color: "#DFF3FF" }), { pos: [-2.8 + i * 0.43, -1.62, 3.024], cast: false }));

  // ---- sumur: lubang di tepi depan, terlihat terpotong di sisi depan blok ----
  const Z = 2.62, T = { gali: [], buis: [], air: [], bibir: [], timba: [] };
  const hitam = datar("#1E140C");
  const lubangAtas = m(new THREE.CylinderGeometry(0.44, 0.44, 0.05, 20), hitam, { pos: [0, 0.11, Z], cast: false });
  const poros = kotak(0.86, 1, 0.03, hitam, { pos: [0, 0, 3.016], cast: false }); // dinding potong (tinggi diatur per tahap)
  blok.add(lubangAtas, poros);
  [[1.6, 2.2], [-1.7, 2.1], [0.9, 0.9]].forEach(([x, z], i) => T.gali.push(m(new THREE.ConeGeometry(0.34 - i * 0.06, 0.3 - i * 0.05, 7), datar("#8E4630"), { pos: [x, 0.27, z] })));
  // buis beton: cincin di dalam lubang + potongannya di sisi depan (dua dinding abu + garis sambungan)
  const beton = datar(P.beton), sambung = datar("#7E7E78");
  for (let i = 0; i < 6; i++) {
    const y = 0.02 - i * 0.33 - 0.16;
    T.buis.push(kotak(0.1, 0.31, 0.04, beton, { pos: [-0.38, y, 3.03], cast: false }), kotak(0.1, 0.31, 0.04, beton, { pos: [0.38, y, 3.03], cast: false }), kotak(0.86, 0.02, 0.045, sambung, { pos: [0, y - 0.165, 3.03], cast: false }));
  }
  T.buis.push(m(new THREE.TorusGeometry(0.4, 0.05, 6, 20), beton, { pos: [0, 0.14, Z], rot: [Math.PI / 2, 0, 0], cast: false }));
  // air di dasar sumur (naik lewat skala) + kilau
  const airMat = new THREE.MeshStandardMaterial({ color: P.air, transparent: true, opacity: 0.85, roughness: 0.05, emissive: "#1F6E9E", emissiveIntensity: 0.25 });
  const airSumur = kotak(0.66, 1, 0.05, airMat, { pos: [0, -1.9, 3.03], cast: false }); airSumur.scale.y = 0.001; blok.add(airSumur);
  const kilau = kotak(0.5, 0.02, 0.055, new THREE.MeshBasicMaterial({ color: "#E6F7FF" }), { pos: [0, -1.9, 3.03], cast: false }); blok.add(kilau);
  // bibir bata + kerekan beratap seng
  const bata = datar("#B85A3A"), nat = datar("#E2D6C2");
  T.bibir.push(m(new THREE.CylinderGeometry(0.56, 0.58, 0.5, 20, 1, true), bata, { pos: [0, 0.37, Z] }), m(new THREE.TorusGeometry(0.57, 0.05, 6, 22), nat, { pos: [0, 0.62, Z], rot: [Math.PI / 2, 0, 0] }));
  for (let i = 0; i < 3; i++) T.bibir.push(m(new THREE.TorusGeometry(0.575, 0.012, 4, 22), nat, { pos: [0, 0.24 + i * 0.13, Z], rot: [Math.PI / 2, 0, 0], cast: false }));
  const tiang = datar("#7A5136");
  [-0.7, 0.7].forEach((x) => T.bibir.push(kotak(0.08, 1.5, 0.08, tiang, { pos: [x, 0.87, Z] })));
  T.bibir.push(kotak(1.56, 0.07, 0.07, tiang, { pos: [0, 1.55, Z] }));
  [-1, 1].forEach((sz) => T.bibir.push(kotak(1.8, 0.04, 0.6, datar("#8E9AA4"), { pos: [0, 1.78, Z + sz * 0.24], rot: [sz * 0.5, 0, 0] })));
  const katrol = m(new THREE.TorusGeometry(0.1, 0.03, 6, 14), datar("#4A4A50"), { pos: [0, 1.46, Z] }); T.bibir.push(katrol);
  // timba bergantung di tali
  const timba = new THREE.Group(); timba.position.set(0, 1.0, Z);
  const tali = silinder(0.012, 0.012, 1, datar("#D8C49A"), { pos: [0, 0.5, 0], cast: false });
  const ember = new THREE.Group(); ember.add(m(new THREE.CylinderGeometry(0.15, 0.11, 0.24, 12, 1, true), datar("#3E7BD1"), {}), m(new THREE.CylinderGeometry(0.11, 0.11, 0.02, 12), datar("#2E5EA8"), { pos: [0, -0.12, 0] }), m(new THREE.TorusGeometry(0.15, 0.015, 4, 12, Math.PI), datar("#555"), { pos: [0, 0.12, 0] }));
  const isiEmber = m(new THREE.CylinderGeometry(0.135, 0.135, 0.02, 12), airMat, { pos: [0, 0.08, 0], cast: false }); ember.add(isiEmber);
  timba.add(tali, ember); T.timba.push(timba);
  Object.values(T).flat().forEach((o) => { blok.add(o); o.visible = false; });

  // latar: rumah kampung, pohon, jalan setapak
  [[-3.6, -4.6, 0.3, "#EDE2C8"], [3.4, -5.4, -0.2, "#DCE6D2"]].forEach(([x, z, rt, w]) => scene.add(rumahLatar(x, z, rt, w)));
  [[2.4, -2.6], [-2.6, -2.4]].forEach(([x, z]) => { const ph = new THREE.Group(); ph.add(silinder(0.1, 0.13, 1.1, datar("#7A5136"), { pos: [0, 0.55, 0] }), m(new THREE.IcosahedronGeometry(0.75, 1), datar("#4E8F4A"), { pos: [0, 1.5, 0] }), m(new THREE.IcosahedronGeometry(0.55, 1), datar("#5FA35A"), { pos: [0.3, 2.0, 0.1] })); ph.position.set(x, 0.12, z); blok.add(ph); });
  for (let i = 0; i < 7; i++) blok.add(kotak(0.5, 0.02, 0.36, datar("#C2A27A"), { pos: [-0.2 + Math.sin(i) * 0.25, 0.13, -2.6 + i * 0.6], rot: [0, i * 0.3, 0], cast: false }));
  scene.add(kotak(40, 0.1, 40, datar("#8FA86A"), { pos: [0, -2.9, 0], cast: false }));
  // pekerja di sekeliling sumur (menghadap lubang)
  const pk = [pekerja({ baju: "#E77E3B", kepala: "helm", alat: "cangkul" }), pekerja({ baju: "#4FA3D1", kepala: "caping", alat: "ember" }), pekerja({ baju: "#3E8E5A", kepala: "rambut", alat: "palu" })];
  pk[0].g.position.set(1.05, 0.12, 1.75); pk[0].g.rotation.y = -0.9; pk[1].g.position.set(-1.1, 0.12, 1.7); pk[1].g.rotation.y = 0.9; pk[2].g.position.set(0.1, 0.12, 1.05); pk[2].g.rotation.y = 0;
  pk.forEach((p) => blok.add(p.g));

  const kam = jalurKamera(ctx.A, STASIUN, { jarak: 1.0 });
  const urutan = ["gali", "buis", "air", "bibir", "timba"];
  const dalam = [0.02, 0.9, 1.75, 2.1, 2.1, 2.1]; // kedalaman lubang per tahap
  ctx.render = (t) => {
    camera.position.set(...kam.kam(t)); camera.lookAt(...kam.lihat(t));
    const a = ctx.A.find((x) => t >= x.t0 && t < x.t1) || ctx.A[ctx.A.length - 1];
    const tahap = a.tahap ?? 0, muncul = Math.min(1, Math.max(0, (t - a.t0) / 0.7));
    urutan.forEach((n, i) => T[n].forEach((o) => { o.visible = i < tahap; o.scale.y = 1; }));
    if (tahap > 0 && urutan[tahap - 1] !== "timba") T[urutan[tahap - 1]].forEach((o) => (o.scale.y = Math.max(0.01, muncul)));
    // lubang makin dalam
    const d0 = dalam[Math.max(0, tahap - 1)], d1 = dalam[tahap], d = tahap ? d0 + (d1 - d0) * muncul : 0;
    poros.visible = lubangAtas.visible = tahap > 0; poros.scale.y = Math.max(0.01, d); poros.position.y = 0.12 - d / 2;
    // air tanah
    const lvl = tahap >= 3 ? (a.air ?? 0.55) * (tahap === 3 ? muncul : 1) : 0;
    airSumur.visible = kilau.visible = lvl > 0.01; airSumur.scale.y = Math.max(0.001, lvl); airSumur.position.y = -1.98 + lvl / 2; kilau.position.y = -1.98 + lvl + Math.sin(t * 5) * 0.01;
    pitaMat.opacity = tahap >= 3 ? 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(t * 4)) : 0.22;
    // timba turun-naik; isi air terlihat saat naik
    const fase = tahap >= 5 ? ((t - a.t0) * 0.55) % 1 : 0, y = 1.0 - Math.sin(fase * Math.PI) * 1.3;
    const ye = y - 1.0, L = 0.46 - (ye + 0.12); // tali dari katrol (lokal 0.46) ke gagang ember
    ember.position.y = ye; tali.scale.y = Math.max(0.05, L); tali.position.y = 0.46 - L / 2; isiEmber.visible = tahap >= 5 && fase > 0.5;
    katrol.rotation.z = t * 3 * (fase < 0.5 ? 1 : -1);
    // kemarau: rumput menguning, retak muncul
    const kr = a.kering ? 1 : 0;
    rumputMat.color.copy(rumputHijau).lerp(rumputKering, kr * 0.85); helai.forEach((hm, i) => hm.color.set(kr ? (i % 2 ? "#C2A660" : "#A88E48") : i % 2 ? "#7FA35E" : "#5E8A44"));
    retak.visible = !!a.kering;
    const kerja = tahap >= 1 && tahap <= 4 && !a.diam;
    pk.forEach((p, i) => { const s = kerja ? Math.sin(t * 7 + i) : 0; p.tR.rotation.x = (kerja ? -0.9 : -0.1) + s * 0.7; p.tL.rotation.x = (kerja ? -0.6 : -0.1) + s * 0.4; p.g.position.y = 0.12 + Math.abs(s) * 0.03; });
    blok.rotation.y = -0.15 + Math.sin(t * 0.25) * 0.05;
    S.gambar();
  };
  ctx.teksL = ctx.lapis("teks", 50);
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;bottom:200px;left:0;right:0;text-align:center` }, ctx.teksL);
  if (a.pita) {
    const n = a.langkah || 0;
    h("div", { style: `display:inline-flex;gap:10px;align-items:center;background:#2A1A10;color:${P.kuning};font:800 22px Rubik;padding:6px 16px;border-radius:8px;margin-bottom:10px`, html: `${a.langkah ? `<span style="letter-spacing:3px">${"●".repeat(n)}<span style="opacity:.35">${"●".repeat(Math.max(0, 5 - n))}</span></span>` : ""}${a.pita.toUpperCase()}` }, b);
  }
  const k = h("div", { style: `font:700 150px/1 Fredoka;color:#fff;-webkit-text-stroke:6px #2A1A10;paint-order:stroke fill;text-shadow:0 8px 0 rgba(0,0,0,.3)` }, b);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(k, a, ctx.tl, { mode: "pop" });
}
export const adegan = { default() {} };

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { stasiun: "depan", tahap: 0, kering: true, pita: "Kemarau panjang", teks: "kering?", dur: 2.4 },
    { stasiun: "dekat", tahap: 1, langkah: 1, pita: "Langkah 1/5", teks: "gali", dur: 2.0 },
    { stasiun: "depan", tahap: 2, langkah: 2, pita: "Langkah 2/5", teks: "buis", dur: 2.0 },
    { stasiun: "potong", tahap: 3, langkah: 3, pita: "Langkah 3/5", teks: "air tanah", dur: 2.4 },
    { stasiun: "dekat", tahap: 5, langkah: 5, pita: "Langkah 5/5", teks: "timba", dur: 2.4 },
    { stasiun: "depan", tahap: 5, kering: true, pita: "Tetap ada air", teks: "aman", dur: 2.6 },
  ],
};
