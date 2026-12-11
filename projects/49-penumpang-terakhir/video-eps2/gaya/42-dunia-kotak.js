// 42 · Dunia Kotak 3D — dunia voxel kotak membulat (Three.js), malam biru dengan bulan kubus, DOF lembut,
// rumah kotak berjendela menyala, benih di bukit yang tumbuh jadi pohon ajaib berbuah menyala, teks putih tebal + kata kuning.
import { h, kata, rng } from "../lib/core.js";
import { panggung, THREE, halus, kotak, voxel, jalurKamera, RoundedBoxGeometry, teksturKanvas } from "../lib/tiga.js";

export const info = {
  nama: "Dunia Kotak 3D",
  palet: { rumput: "#60B56F", rumput2: "#398647", rumput3: "#7CC77E", tanah: "#7A4A2C", langit: "#202E53", atap: "#7A2A36", kayu: "#8A5A3A", lampu: "#FFD27A", kuning: "#FFD23F" },
  font: ["Fredoka 700 (teks 68px)"],
};
const P = info.palet;
export const STASIUN = {
  luas: { kamera: [9, 8.5, 12], lihat: [0, 2.6, 0] },
  mata: { kamera: [2, 7.6, 9.5], lihat: [-3, 5.6, -3] },
  bukit: { kamera: [6, 9.5, 15.5], lihat: [-3, 7.2, -3] },
  rumah: { kamera: [9.5, 6, 10.5], lihat: [3.4, 3.2, 0] },
};
const V = 0.5; // ukuran voxel (meter)
// Tinggi medan dalam satuan voxel: dataran datar di tengah (4), teras berundak di sekelilingnya.
export function tinggi(x, z) {
  const d = Math.hypot(x * V, z * V);
  if (d < 8.5) return 4;
  const n = 4 + 2.2 * Math.sin(x * 0.18) + 1.8 * Math.cos(z * 0.15 + 1) + 1.2 * Math.sin((x + z) * 0.31);
  return Math.max(2, Math.min(9, Math.round(n)));
}
export const TANAH = tinggi(0, 0) * V + V / 2; // permukaan dataran tengah (meter)

// Tokoh blok (gaya game voxel): kepala kubus berambut, badan, lengan & kaki berengsel.
export function tokohBlok({ baju = "#E77E3B", celana = "#3C5A8C", kulit = "#E8B48A", rambut = "#2A1A12" } = {}) {
  const g = new THREE.Group(), K = halus(kulit), B = halus(baju), C = halus(celana);
  const kaki = (x) => { const p = new THREE.Group(); p.position.set(x, 0.62, 0); p.add(kotak(0.24, 0.6, 0.28, C, { pos: [0, -0.3, 0], bulat: 0.03 }), kotak(0.26, 0.1, 0.32, halus("#333"), { pos: [0, -0.58, 0.02] })); g.add(p); return p; };
  const lengan = (x) => { const p = new THREE.Group(); p.position.set(x, 1.18, 0); p.add(kotak(0.2, 0.5, 0.22, B, { pos: [0, -0.2, 0], bulat: 0.03 }), kotak(0.18, 0.14, 0.2, K, { pos: [0, -0.5, 0] })); g.add(p); return p; };
  g.add(kotak(0.56, 0.6, 0.32, B, { pos: [0, 0.92, 0], bulat: 0.04 }));
  const kepala = new THREE.Group(); kepala.position.y = 1.5; g.add(kepala);
  kepala.add(kotak(0.56, 0.54, 0.52, K, { pos: [0, 0, 0], bulat: 0.05 }), kotak(0.6, 0.18, 0.56, halus(rambut), { pos: [0, 0.24, -0.02], bulat: 0.04 }), kotak(0.6, 0.36, 0.14, halus(rambut), { pos: [0, 0.06, -0.24] }));
  [-0.12, 0.12].forEach((x) => kepala.add(kotak(0.09, 0.12, 0.02, halus("#111"), { pos: [x, 0.02, 0.27] })));
  kepala.add(kotak(0.14, 0.04, 0.02, halus("#8A3A2A"), { pos: [0, -0.13, 0.27] }));
  return { g, kepala, kakiL: kaki(-0.13), kakiR: kaki(0.13), tL: lengan(-0.39), tR: lengan(0.39) };
}

export function setup(ctx) {
  const S = panggung(ctx, { preset: "malam", fov: 38, dof: { fokus: 10, bukaan: 0.0025, maks: 0.008 }, ubah: { fog: ["#6A4E8A", 16, 46], hemi: ["#B9A2FF", "#2B3A2A", 0.9], sun: ["#FFD8B0", 1.6, [-6, 10, 6]] }, bayangLuas: 14 });
  const { scene, camera } = S;
  scene.background = teksturKanvas(16, 512, (c, w, hh) => { const gr = c.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, "#1E1A44"); gr.addColorStop(0.45, "#5B3F86"); gr.addColorStop(0.8, "#C9779A"); gr.addColorStop(1, "#F2B27A"); c.fillStyle = gr; c.fillRect(0, 0, w, hh); });
  const r = rng(46);
  // medan teras (cangkang 3 voxel dari permukaan)
  const vox = [], HIJ = ["#5DAE58", "#4E9E4C", "#6DBB5E", "#7FC468", "#46913F"], TEB = ["#3F7E3A", "#4A8A3E"], TNH = ["#8A5A36", "#7A4A2C", "#9A6A3E"];
  for (let x = -26; x < 26; x++) for (let z = -26; z < 26; z++) {
    const t = tinggi(x, z);
    for (let y = t - 3; y <= t; y++) vox.push([x, y, z, y === t ? HIJ[Math.floor(r() * HIJ.length)] : y === t - 1 ? TEB[Math.floor(r() * 2)] : TNH[Math.floor(r() * 3)]]);
  }
  scene.add(voxel(vox, V, { bulat: true }));
  // bunga & rumput kecil
  const bunga = []; for (let i = 0; i < 60; i++) { const x = -20 + Math.floor(r() * 40), z = -20 + Math.floor(r() * 40); bunga.push([x * V / 0.2, (tinggi(x, z) * V + V / 2 + 0.1) / 0.2, z * V / 0.2, ["#E5484D", "#FFD23F", "#FF7FB0", "#FFFFFF"][i % 4]]); }
  scene.add(voxel(bunga, 0.2, { bulat: true }));
  // pohon voxel di teras
  [[-16, -8], [14, -14], [-12, 12], [16, 6]].forEach(([x, z]) => { const b = tinggi(x, z) + 1, d = []; for (let y = 0; y < 4; y++) d.push([x, b + y, z, "#7A4A2C"]); for (let a = -2; a <= 2; a++) for (let c = -2; c <= 2; c++) for (let y = 4; y < 7; y++) if (Math.abs(a) + Math.abs(c) + (y - 4) < 5) d.push([x + a, b + y, z + c, (a + c + y) % 3 ? "#3E8A44" : "#57A653"]); scene.add(voxel(d, V, { bulat: true })); });
  // bukit kubah lumut (tempat benih ditanam)
  const bukit = new THREE.Group(), kb = [];
  for (let x = -6; x <= 6; x++) for (let z = -6; z <= 6; z++) { const d = Math.hypot(x, z); if (d > 6.2) continue; const hh = Math.round(Math.sqrt(Math.max(0, 38 - d * d)) * 0.85); for (let y = 0; y <= hh; y++) kb.push([x, y, z, y === hh ? (r() < 0.5 ? "#6DBB5E" : "#5DAE58") : (r() < 0.5 ? "#3F7E3A" : "#4A8A3E")]); }
  bukit.add(voxel(kb, V, { bulat: true }));
  // pohon ajaib voxel di puncak bukit: batang + tajuk bertingkat + buah menyala (tumbuh lewat skala)
  const pohonA = new THREE.Group(), pv = [], puncak = Math.round(Math.sqrt(38) * 0.85) + 1;
  for (let y = 0; y < 7; y++) pv.push([0, y, 0, y % 2 ? "#7A4A2C" : "#6A3E24"]);
  for (let a2 = -3; a2 <= 3; a2++) for (let c = -3; c <= 3; c++) for (let y = 6; y < 11; y++) if (Math.abs(a2) + Math.abs(c) + Math.abs(y - 8) * 1.2 < 5) pv.push([a2, y, c, (a2 * 3 + c + y) % 4 ? "#3E8A44" : "#6DBB5E"]);
  pohonA.add(voxel(pv, V, { bulat: true }));
  const buahMat = halus("#FFB84A", { emissive: "#FF9A2A", emissiveIntensity: 1.4 });
  const buah = [[-2, 7, 2], [2, 8, 2], [0, 9, 3], [3, 7, -1], [-3, 8, 0], [1, 10, -2]].map(([x, y, z]) => { const b2 = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.42, 0.42, 2, 0.08), buahMat); b2.position.set(x * V, y * V, z * V); pohonA.add(b2); return b2; });
  const sinarPohon = new THREE.PointLight("#FFB84A", 0, 9, 1.4); sinarPohon.position.set(0, 9 * V, 2 * V); pohonA.add(sinarPohon);
  pohonA.position.set(0, puncak * V, 0); pohonA.scale.setScalar(0.01); bukit.add(pohonA);
  // benih kecil di puncak
  const benih = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.3, 0.3, 2, 0.06), halus("#8A5A36")); benih.position.set(0, puncak * V, 0); bukit.add(benih);
  bukit.position.set(-3, TANAH + V / 2, -3);
  scene.add(bukit);
  // rumah bata voxel berjendela menyala
  const rmV = [], BATA = ["#B5482E", "#C9573A", "#A84028", "#D06A44"];
  for (let x = 0; x < 9; x++) for (let z = 0; z < 7; z++) for (let y = 0; y < 6; y++) {
    const tepi = x === 0 || x === 8 || z === 0 || z === 6; if (!tepi) continue;
    if (z === 6 && x >= 5 && x <= 6 && y >= 2 && y <= 3) continue; // jendela
    if (z === 6 && x >= 1 && x <= 2 && y <= 3) continue; // pintu
    rmV.push([x, y, z, BATA[(x * 7 + y * 3 + z) % 4]]);
  }
  for (let x = -1; x < 10; x++) for (let z = -1; z < 8; z++) rmV.push([x, 6, z, (x + z) % 2 ? "#6A2A36" : "#7A2A36"]);
  for (let x = 1; x < 8; x++) for (let z = 1; z < 6; z++) rmV.push([x, 7, z, "#5A2230"]);
  const rumah = voxel(rmV, V, { bulat: true });
  const kaca = new THREE.Mesh(new THREE.BoxGeometry(2 * V, 2 * V, 0.1), new THREE.MeshStandardMaterial({ color: "#332", emissive: P.lampu, emissiveIntensity: 0 }));
  kaca.position.set(5.5 * V, 2.5 * V, 6 * V); rumah.add(kaca);
  rumah.add(kotak(2 * V, 4 * V, 0.08, halus(P.kayu), { pos: [1.5 * V, 1.5 * V, 6 * V + 0.02] }));
  const lampu = new THREE.PointLight(P.lampu, 0, 7, 1.5); lampu.position.set(5.5 * V, 2.5 * V, 6 * V + 0.6); rumah.add(lampu);
  rumah.position.set(1.6, TANAH + V / 2, -1.6);
  scene.add(rumah);
  // bulan kubus
  const bulan = new THREE.Mesh(new RoundedBoxGeometry(2, 2, 2, 3, 0.2), new THREE.MeshStandardMaterial({ color: "#EEF2FF", emissive: "#DDE6FF", emissiveIntensity: 0.9 }));
  bulan.position.set(-8, 15, -22); bulan.rotation.set(0.4, 0.6, 0); scene.add(bulan);
  // tokoh
  const anak = tokohBlok(); anak.g.position.set(0.4, TANAH, 3); anak.g.scale.setScalar(1.1); scene.add(anak.g);
  const kn = [...Array(16)].map(() => { const k = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.08), new THREE.MeshBasicMaterial({ color: "#FFE58A" })); k.userData = { x: -6 + r() * 12, y: TANAH + 0.6 + r() * 2.5, z: -6 + r() * 12, o: r() * 6 }; scene.add(k); return k; });
  const kam = jalurKamera(ctx.A, STASIUN);
  ctx.render = (t) => {
    camera.position.set(...kam.kam(t)); camera.lookAt(...kam.lihat(t));
    if (S.bokeh) S.bokeh.uniforms.focus.value = camera.position.distanceTo(new THREE.Vector3(...kam.lihat(t)));
    const a = ctx.A.find((x) => x.stasiun === "mata") || ctx.A[1];
    const kumpul = Math.min(1, Math.max(0, (t - a.t0 - 0.3) / 1.6));
    const b = ctx.A.find((x) => x.bangkit);
    const nk = b ? Math.min(1, Math.max(0, (t - b.t0 - 0.3) / 1.4)) : 0;
    pohonA.scale.setScalar(0.01 + 0.99 * (1 - Math.pow(1 - nk, 3)));
    benih.visible = nk < 0.05;
    buah.forEach((b2, i) => (b2.scale.setScalar(nk > 0.6 ? Math.min(1, (nk - 0.6) / 0.3) * (1 + Math.sin(t * 4 + i) * 0.08) : 0.001)));
    sinarPohon.intensity = nk * 3;
    bukit.rotation.z = 0;
    const rm = ctx.A.find((x) => x.stasiun === "rumah");
    const ny = rm ? Math.min(1, Math.max(0, (t - rm.t0 - 0.6) / 0.2)) : 0;
    kaca.material.emissiveIntensity = 0.3 + 1.6 * ny; lampu.intensity = 0.5 + 3 * ny;
    const tx = bukit.position.x, ty = bukit.position.y + puncak * V + 0.6, tz = bukit.position.z;
    kn.forEach((k) => { const u = k.userData, w = kumpul * (1 - nk * 0.5); k.position.set(u.x + Math.sin(t * 0.7 + u.o) * 0.6 + (tx + Math.sin(u.o * 3) * 1.2 - u.x) * w, u.y + Math.sin(t * 1.3 + u.o) * 0.3 + (ty + Math.cos(u.o * 2) * 0.8 - u.y) * w, u.z + Math.cos(t * 0.6 + u.o) * 0.6 + (tz + Math.cos(u.o * 3) * 1.2 - u.z) * w); k.visible = Math.sin(t * 3 + u.o) > -0.6; });
    // tokoh: jalan di adegan pertama, kaget saat makhluk bangun, lari ke rumah
    const t1 = ctx.A[1]?.t0 ?? 3, tb = b ? b.t0 + 0.4 : 99, trm = rm ? rm.t0 : 99;
    let x = 0.4 + Math.min(t, t1) * 0.35, z = 3, lj = t < t1 ? t * 8 : 0;
    anak.g.rotation.y = 0;
    if (t > tb && t < trm) { anak.g.rotation.y = 2.4; anak.tL.rotation.x = anak.tR.rotation.x = -2.9; }
    else { anak.tL.rotation.x = Math.sin(lj) * 0.5; anak.tR.rotation.x = -Math.sin(lj) * 0.5; }
    if (t >= trm) { const u = Math.min(1, (t - trm) / 1.2); x += u * 1.6; z = 3 - u * 0.4; lj = t * 12; anak.g.rotation.y = 0.9; anak.tL.rotation.x = Math.sin(lj) * 0.8; anak.tR.rotation.x = -Math.sin(lj) * 0.8; }
    anak.g.position.set(x, TANAH + Math.abs(Math.sin(lj)) * 0.04, z);
    anak.kakiL.rotation.x = Math.sin(lj) * 0.6; anak.kakiR.rotation.x = -Math.sin(lj) * 0.6;
    bulan.rotation.y = 0.6 + t * 0.05;
    S.gambar();
  };
  h("div", { style: `position:absolute;top:150px;left:50%;transform:translateX(-50%);background:rgba(255,255,255,.92);border-radius:22px;padding:8px 22px;font:600 30px Fredoka;color:#333`, text: "◆ " + (ctx.N.merek || "MotionStyle") }, ctx.lapis("merek", 60));
  ctx.teksL = ctx.lapis("teks", 50);
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:${a.teksY || 240}px;left:70px;right:70px;text-align:${a.rata || "left"};font:700 78px/1.1 Fredoka;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.35),0 0 30px rgba(0,0,0,.4)` }, ctx.teksL);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "pop", sorot: P.kuning });
}
export const adegan = {
  default() {},
  cta(ctx, a, g) {
    const k = h("div", { style: `position:absolute;top:640px;left:80px;right:80px;text-align:center;font:700 70px/1.15 Fredoka;color:#fff;text-shadow:0 5px 0 rgba(0,0,0,.4)`, html: `Mau bikin video<br>kayak gini?<div style="margin-top:24px;display:inline-block;background:${P.kuning};color:#2A1A00;border-radius:40px;padding:16px 34px;font:700 40px Fredoka">Komen MAU, link aku kirim</div>` }, g);
    ctx.tl.fromTo(k, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)", immediateRender: false }, a.t0 + 0.1);
  },
};

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { stasiun: "luas", teks: "Bima menanam *satu biji* di bukit.", dur: 3.2 },
    { stasiun: "mata", teks: "Malamnya, kunang-kunang *berkumpul*...", dur: 2.8 },
    { stasiun: "bukit", bangkit: true, teks: "...pohonnya *tumbuh semalam!*", dur: 3.0 },
    { stasiun: "rumah", teks: "Lampu nyala. Besok *panen*.", dur: 2.8 },
    { stasiun: "luas", pakai: "cta", tanpaTeks: true, teks: "", dur: 2.6 },
  ],
};
