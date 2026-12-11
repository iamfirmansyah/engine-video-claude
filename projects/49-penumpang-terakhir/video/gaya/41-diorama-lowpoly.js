// 41 · Diorama Low-Poly — pulau-pulau melayang flat-shaded (Three.js), langit pastel, kamera pindah antar pulau,
// tokoh blok kepala bulat beraktivitas, pill langkah bernomor di atas. Pola kit 3D: dunia dibangun di setup,
// tiap adegan = "stasiun" (posisi kamera + aksi tokoh) dan render(t) menggambar ulang dari waktu.
import { h, kata } from "../lib/core.js";
import { panggung, THREE, datar, halus, kotak, bola, silinder, m, pohon, orang, jalur, teksturKanvas } from "../lib/tiga.js";

export const info = {
  nama: "Diorama Low-Poly",
  palet: { langit: "#CFE3DA", rumput: "#8CC08F", rumput2: "#6FA875", tanah: "#A96452", tanah2: "#7E4A3C", air: "#7FB8D8", padi: "#9CCB5A", gabah: "#E8C25A", atap: "#C8553D", kayu: "#9C6B4A" },
  font: ["Rubik 700 (pill 36px)"],
  catatan: "STASIUN[nama] = {kamera:[x,y,z], lihat:[x,y,z]}; adegan memilih stasiun lewat a.stasiun.",
};
const P = info.palet;

// Pulau melayang: puncak rumput segi-8 + kerucut tanah terbalik.
export function pulau(r = 3, o = {}) {
  const g = new THREE.Group();
  g.add(m(new THREE.CylinderGeometry(r, r * 0.96, 0.35, o.sisi || 9), datar(o.rumput || P.rumput), { pos: [0, -0.175, 0] }));
  g.add(m(new THREE.CylinderGeometry(r * 0.96, r * 0.3, r * 1.1, o.sisi || 9, 2), datar(o.tanah || P.tanah), { pos: [0, -0.35 - r * 0.55, 0] }));
  g.add(m(new THREE.CylinderGeometry(r * 0.3, 0.05, r * 0.6, 6), datar(P.tanah2), { pos: [0, -0.35 - r * 1.1 - r * 0.3, 0] }));
  return g;
}
// Tokoh low-poly bersegi dengan wajah (mata, alis, hidung), rambut/kerudung/caping, baju berlengan, rok/celana, sepatu.
// o: {baju, bawah, kulit, rambut, kerudung, caping, rok}. Kembalikan {g, tL, tR, kepala} (pivot bahu).
export function insan(o = {}) {
  const g = new THREE.Group(), K = datar(o.kulit || "#C98B6A"), B = datar(o.baju || "#7FC2A6"), Bw = datar(o.bawah || "#6E6AA8");
  if (o.rok) g.add(m(new THREE.CylinderGeometry(0.2, 0.34, 0.86, 7), Bw, { pos: [0, 0.48, 0] }));
  else [-0.1, 0.1].forEach((x) => g.add(m(new THREE.CylinderGeometry(0.085, 0.075, 0.8, 6), Bw, { pos: [x, 0.46, 0] })));
  [-0.1, 0.1].forEach((x) => g.add(kotak(0.13, 0.08, 0.24, datar("#5A3A2A"), { pos: [x, 0.04, 0.04] })));
  g.add(m(new THREE.CylinderGeometry(0.23, 0.2, 0.62, 7), B, { pos: [0, 1.15, 0] }));
  g.add(m(new THREE.CylinderGeometry(0.07, 0.08, 0.1, 6), K, { pos: [0, 1.5, 0] }));
  const lengan = (sx) => { const p = new THREE.Group(); p.position.set(sx * 0.27, 1.4, 0); p.add(m(new THREE.CylinderGeometry(0.07, 0.06, 0.58, 6), B, { pos: [0, -0.29, 0] }), m(new THREE.IcosahedronGeometry(0.065, 0), K, { pos: [0, -0.62, 0] })); g.add(p); return p; };
  const tL = lengan(-1), tR = lengan(1);
  const kepala = new THREE.Group(); kepala.position.y = 1.72; g.add(kepala);
  kepala.add(m(new THREE.IcosahedronGeometry(0.19, 1), K, { skala: [0.95, 1.08, 0.95] }));
  kepala.add(m(new THREE.ConeGeometry(0.035, 0.08, 4), K, { pos: [0, -0.01, 0.19], rot: [Math.PI / 2, 0, 0] }));
  const hitam = datar("#2A2220"), putih = datar("#F4F0E8");
  [-1, 1].forEach((sx) => { kepala.add(bola(0.026, hitam, { pos: [sx * 0.07, 0.02, 0.172], detail: 1, skala: [1, 1.25, 0.55], cast: false }), bola(0.008, putih, { pos: [sx * 0.07 - 0.008, 0.032, 0.186], detail: 0, cast: false }), kotak(0.055, 0.014, 0.014, hitam, { pos: [sx * 0.07, 0.085, 0.168], rot: [0, 0, sx * -0.12], cast: false }), bola(0.032, datar("#F0948C"), { pos: [sx * 0.112, -0.045, 0.148], detail: 0, skala: [1, 0.6, 0.4], cast: false })); });
  kepala.add(m(new THREE.TorusGeometry(0.034, 0.008, 4, 10, Math.PI), hitam, { pos: [0, -0.07, 0.168], rot: [0, 0, Math.PI], cast: false }));
  kepala.scale.setScalar(o.kepala || 1.22);
  if (o.kerudung) { const kr = datar(o.kerudung); kepala.add(m(new THREE.SphereGeometry(0.23, 8, 6, Math.PI / 2 + 0.7, Math.PI * 2 - 1.4, 0, Math.PI * 0.8), kr, { pos: [0, 0.02, -0.01] })); g.add(m(new THREE.CylinderGeometry(0.17, 0.36, 0.34, 8, 1, true), kr, { pos: [0, 1.46, 0] })); }
  else if (o.rambut && !o.caping) kepala.add(m(new THREE.SphereGeometry(0.2, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.55), datar(o.rambut), { pos: [0, 0.03, -0.02], skala: [1.02, 1.1, 1.08] }));
  if (o.caping) kepala.add(m(new THREE.ConeGeometry(0.44, 0.2, 10), datar("#E0B86A"), { pos: [0, 0.31, -0.02] }));
  g.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
  return { g, tL, tR, kepala };
}
// Pohon kopi/rumpun berbuah merah-hijau.
function pohonBuah(tinggi = 2.2) {
  const g = new THREE.Group();
  g.add(silinder(0.06, 0.09, tinggi, datar("#6B4A32"), { pos: [0, tinggi / 2, 0], seg: 6 }));
  for (let i = 0; i < 6; i++) { const y = 0.7 + i * (tinggi - 0.7) / 6, a = i * 2.1; const c = new THREE.Group(); c.position.set(Math.cos(a) * 0.35, y, Math.sin(a) * 0.35); c.add(m(new THREE.IcosahedronGeometry(0.3 - i * 0.02, 0), datar(i % 2 ? "#5FA35A" : "#4E8F4A"), { skala: [1.3, 0.6, 1] })); for (let k = 0; k < 4; k++) c.add(bola(0.05, datar(k % 3 ? "#D23B3B" : "#8CC04A"), { pos: [Math.cos(k * 1.6) * 0.22, -0.12, Math.sin(k * 1.6) * 0.22], detail: 1 })); g.add(c); }
  return g;
}
function bakul(r = 0.25) { const g = new THREE.Group(); g.add(m(new THREE.CylinderGeometry(r, r * 0.8, r * 1.2, 8, 3, true), datar("#B88A4E", { side: THREE.DoubleSide }), { pos: [0, r * 0.6, 0] })); [0.2, 0.6, 1.0].forEach((k) => g.add(m(new THREE.TorusGeometry(r * (1 - k * 0.15), 0.015, 4, 12), datar("#8A6234"), { pos: [0, r * 1.2 * k, 0], rot: [Math.PI / 2, 0, 0] }))); return g; }
function bunga(pulauEl, n, R, seed) { let rr = seed; for (let i = 0; i < n; i++) { rr = (rr * 16807) % 2147483647; const a = (rr / 2147483647) * 6.28; rr = (rr * 16807) % 2147483647; const d = 0.5 + (rr / 2147483647) * (R - 0.7); pulauEl.add(bola(0.05, datar(["#F4A6C6", "#FFFFFF", "#C9A6F4", "#F2D35E"][i % 4]), { pos: [Math.cos(a) * d, 0.06, Math.sin(a) * d], detail: 0, cast: false })); } }
export const STASIUN = {
  sawah: { pos: [0, 0, 0], kamera: [2.7, 2.2, 4.4], lihat: [0.9, 1.4, 1.0] },
  jemur: { pos: [9, 1.2, -4], kamera: [11.4, 3.5, -0.8], lihat: [9.1, 1.9, -3.7] },
  giling: { pos: [-8, 2, -6], kamera: [-6.2, 3.9, -3.0], lihat: [-8, 2.8, -5.8] },
  dapur: { pos: [2, 3.5, -14], kamera: [3.6, 5.6, -11.0], lihat: [2.1, 4.6, -14.0] },
  jauh: { kamera: [0, 12, 22], lihat: [0, 1, -6] },
};

export function setup(ctx) {
  const S = panggung(ctx, { preset: "siang", fov: 32, dof: { fokus: 8, bukaan: 0.0018, maks: 0.006 } });
  const { scene, camera } = S;
  scene.background = teksturKanvas(16, 512, (c, w, hh) => { const g = c.createLinearGradient(0, 0, 0, hh); g.addColorStop(0, "#86BEE6"); g.addColorStop(0.55, "#CFE2EE"); g.addColorStop(1, "#F4D6C6"); c.fillStyle = g; c.fillRect(0, 0, w, hh); });
  scene.fog = new THREE.Fog("#E6DCD8", 20, 52);
  const W = {}; // objek yang dianimasikan
  // --- sawah: petak air + rumpun padi + petani
  const sw = pulau(3.4); sw.position.set(...STASIUN.sawah.pos); scene.add(sw);
  sw.add(kotak(4.2, 0.06, 3.2, new THREE.MeshStandardMaterial({ color: P.air, roughness: 0.15, metalness: 0.1 }), { pos: [0, 0.02, 0] }));
  const hijau = [datar("#8CC04A"), datar("#A8CC58"), datar("#C2CF62")], bulir = datar("#E2C35A");
  for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) { const p = new THREE.Group(); p.position.set(-1.7 + i * 0.55, 0.05, -1.2 + j * 0.6); for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; p.add(m(new THREE.ConeGeometry(0.03, 0.62, 3), hijau[(i + j + k) % 3], { pos: [Math.cos(a) * 0.04, 0.3, Math.sin(a) * 0.04], rot: [Math.sin(a) * 0.28, 0, -Math.cos(a) * 0.28], cast: false })); } [0, 2, 4].forEach((k) => { const a = (k / 6) * Math.PI * 2; p.add(bola(0.035, bulir, { pos: [Math.cos(a) * 0.16, 0.56, Math.sin(a) * 0.16], detail: 0, skala: [0.7, 1.4, 0.7], cast: false })); }); sw.add(p); (W.padi ||= []).push(p); }
  [[0, -1.65, 4.4, 0.18], [0, 1.65, 4.4, 0.18]].forEach(([x, z, w, d]) => sw.add(kotak(w, 0.14, d, datar("#7FAE5E"), { pos: [x, 0.07, z] })));
  [-2.2, 2.2].forEach((x) => sw.add(kotak(0.18, 0.14, 3.3, datar("#7FAE5E"), { pos: [x, 0.07, 0] })));
  const petani = insan({ baju: "#F2A0B8", bawah: "#6E6AA8", kerudung: "#F2A0B8", rok: true }); petani.g.position.set(1.0, 0, 1.4); petani.g.scale.setScalar(1.1); petani.g.rotation.y = 0.55; sw.add(petani.g); W.petani = petani;
  const bk = bakul(0.22); bk.position.set(0, -0.95, 0.08); petani.tR.add(bk);
  [[-2.6, 1.8], [-2.4, -1.6], [2.6, -1.4]].forEach(([x, z]) => { const p = pohonBuah(2.4); p.position.set(x, 0, z); sw.add(p); });
  const bk2 = bakul(0.3); bk2.position.set(2.4, 0, 2.2); sw.add(bk2); bunga(sw, 18, 3.4, 7);
  // --- jemur: terpal + gabah + penggaruk
  const jm = pulau(2.6); jm.position.set(...STASIUN.jemur.pos); scene.add(jm);
  jm.add(kotak(2.8, 0.04, 2, datar("#5C88C8"), { pos: [0, 0.02, 0] }));
  const gab = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.05, 0), datar(P.gabah), 260);
  const d = new THREE.Object3D(); let rr = 1;
  for (let i = 0; i < 260; i++) { rr = (rr * 16807) % 2147483647; const u = rr / 2147483647; rr = (rr * 16807) % 2147483647; const v = rr / 2147483647; d.position.set(-1.3 + u * 2.6, 0.07, -0.9 + v * 1.8); d.updateMatrix(); gab.setMatrixAt(i, d.matrix); }
  gab.castShadow = true; jm.add(gab);
  const penjemur = insan({ baju: "#E77E6B", bawah: "#3C5A8C", rambut: "#2A2220", caping: true }); penjemur.g.position.set(0.5, 0, 1.2); penjemur.g.scale.setScalar(1.1); penjemur.g.rotation.y = 0.6; jm.add(penjemur.g); W.penjemur = penjemur;
  const garu = new THREE.Group(); garu.add(silinder(0.025, 0.025, 1.4, datar(P.kayu), { pos: [0, 0.7, 0] })); garu.add(kotak(0.5, 0.06, 0.06, datar(P.kayu), { pos: [0, 0.02, 0] })); garu.position.set(0.35, 0, 0.95); garu.rotation.x = 0.5; jm.add(garu); W.garu = garu;
  // --- penggilingan: gudang kecil
  const gl = pulau(2.4, { rumput: P.rumput2 }); gl.position.set(...STASIUN.giling.pos); scene.add(gl);
  [[-0.9, -0.7], [0.9, -0.7], [-0.9, 0.7], [0.9, 0.7]].forEach(([x, z]) => gl.add(silinder(0.05, 0.05, 2.15, datar(P.kayu), { pos: [x, 1.07, z], seg: 6 })));
  const ms = new THREE.Group(); ms.position.set(0.1, 0, -0.1); gl.add(ms);
  ms.add(kotak(0.7, 0.55, 0.5, datar("#4F7FB0"), { pos: [0, 0.42, 0] }), kotak(0.74, 0.08, 0.54, datar("#3A5F88"), { pos: [0, 0.16, 0] }), m(new THREE.ConeGeometry(0.34, 0.45, 4, 1, true), datar("#7FA6C8", { side: THREE.DoubleSide }), { pos: [0, 0.92, 0], rot: [Math.PI, Math.PI / 4, 0] }), kotak(0.14, 0.14, 0.4, datar("#3A5F88"), { pos: [0.22, 0.42, 0.42], rot: [-0.5, 0, 0] }));
  [[0.3, 0.75], [-0.35, 0.8]].forEach(([x, z], i) => { gl.add(kotak(0.36, 0.48, 0.3, datar("#E8DCC0"), { pos: [x, 0.24, z], bulat: 0 }), bola(0.17, datar("#FAF6EC"), { pos: [x, 0.5, z], detail: 1, skala: [1, 0.5, 0.85] })); });
  const butirBeras = new THREE.Group(); for (let k = 0; k < 8; k++) butirBeras.add(bola(0.025, datar("#FAF6EC"), { pos: [0, 0, 0], detail: 0, cast: false })); butirBeras.position.set(0.25, 0.3, 0.6); gl.add(butirBeras); W.beras = butirBeras;
  const pg = insan({ baju: "#6FA8C8", bawah: "#4A4038", rambut: "#2A2220" }); pg.g.position.set(0.95, 0, 0.45); pg.g.rotation.y = -0.6; gl.add(pg.g); W.pg = pg;
  [[-1.4, -0.6], [1.5, -0.8]].forEach(([x, z]) => { const k = kotak(0.5, 0.36, 0.36, datar("#E2CFA0"), { pos: [x, 0.18, z] }); gl.add(k); }); bunga(gl, 12, 2.4, 9);
  [-1, 1].forEach((sx) => gl.add(kotak(1.25, 0.06, 1.8, datar(P.atap), { pos: [sx * 0.52, 2.37, 0], rot: [0, 0, -sx * 0.5] })));
  const roda = silinder(0.32, 0.32, 0.08, datar("#6E6E72"), { pos: [-0.55, 0.45, 0.05], rot: [0, 0, Math.PI / 2], seg: 10 }); gl.add(roda); W.roda = roda;
  gl.add(kotak(0.03, 0.05, 0.62, datar("#2A2A2A"), { pos: [-0.5, 0.45, 0.05] }));
  // --- dapur: meja + panci + uap
  const dp = pulau(2.2); dp.position.set(...STASIUN.dapur.pos); scene.add(dp);
  dp.add(kotak(1.1, 0.9, 0.8, datar("#C8643B"), { pos: [0, 0.45, 0] }));
  [0.2, 0.42, 0.64].forEach((y) => dp.add(kotak(1.12, 0.03, 0.82, datar("#A84E2C"), { pos: [0, y, 0] })));
  dp.add(kotak(0.42, 0.32, 0.05, new THREE.MeshBasicMaterial({ color: "#FFB35A" }), { pos: [0, 0.26, 0.41], cast: false }));
  const nyala = new THREE.PointLight("#FFB35A", 3, 3); nyala.position.set(0, 0.3, 0.8); dp.add(nyala); W.nyala = nyala;
  dp.add(m(new THREE.CylinderGeometry(0.34, 0.38, 0.62, 12), halus("#B8BEC4", { metalness: 0.6, roughness: 0.35 }), { pos: [0, 1.21, 0] }), m(new THREE.SphereGeometry(0.35, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), halus("#C9CED4", { metalness: 0.6, roughness: 0.3 }), { pos: [0, 1.52, 0], skala: [1, 0.4, 1] }), bola(0.05, datar("#2A2A2A"), { pos: [0, 1.67, 0], detail: 0 }));
  const meja = new THREE.Group(); meja.position.set(1.15, 0, -0.55); dp.add(meja);
  meja.add(kotak(0.9, 0.06, 0.6, datar(P.kayu), { pos: [0, 0.55, 0] }), ...[[-0.38, -0.24], [0.38, -0.24], [-0.38, 0.24], [0.38, 0.24]].map(([x, z]) => kotak(0.05, 0.55, 0.05, datar("#7A5236"), { pos: [x, 0.27, z] })));
  [[-0.22, 0], [0.18, 0.08]].forEach(([x, z]) => meja.add(m(new THREE.CylinderGeometry(0.15, 0.09, 0.08, 10), datar("#F2F0EA"), { pos: [x, 0.62, z] }), bola(0.12, datar("#FFFDF6"), { pos: [x, 0.66, z], detail: 1, skala: [1, 0.6, 1] })));
  dp.add(kotak(0.9, 0.12, 0.12, datar("#7A4A2A"), { pos: [-0.9, 0.06, 0.7], rot: [0, 0.4, 0] }), kotak(0.9, 0.12, 0.12, datar("#8A5A34"), { pos: [-0.9, 0.18, 0.7], rot: [0, 0.2, 0] }));
  const kar = kotak(0.5, 0.6, 0.5, datar("#D9A86A"), { pos: [1.3, 0.3, 0.5] }); dp.add(kar); bunga(dp, 10, 2.2, 13);
  W.uap = [0, 1, 2].map((i) => { const u = bola(0.12, new THREE.MeshStandardMaterial({ color: "#fff", transparent: true, opacity: 0.7, flatShading: true }), { pos: [0, 1.7, 0], detail: 0 }); dp.add(u); return u; });
  const ibu = insan({ baju: "#F2C46A", bawah: "#8A5A9A", kerudung: "#9B7FCF", rok: true }); ibu.g.position.set(-0.75, 0, -0.55); ibu.g.rotation.y = 0.5; ibu.g.scale.setScalar(1.0); dp.add(ibu.g); W.ibu = ibu;
  
  // pohon & awan hiasan
  [[5, 0, 5], [-6, 0.5, 2], [12, 0, -12]].forEach(([x, y, z]) => { const p = pulau(1.1); p.position.set(x, y, z); p.add(pohon()); scene.add(p); });
  W.awan = [[-10, 7, -10], [8, 8, -16], [0, 9, -24]].map(([x, y, z]) => { const a = new THREE.Group(); [0, 0.7, 1.3].forEach((dx, i) => a.add(bola(0.7 - i * 0.12, datar("#FFFFFF"), { pos: [dx, 0, 0], detail: 0, cast: false }))); a.position.set(x, y, z); scene.add(a); return a; });

  // kamera: transisi 1,1 dtk ke stasiun adegan, lalu dorong pelan
  const kamK = [], lihatK = [];
  const JARAK = ctx.N.jarakKamera || 2.35; // >1 = kamera lebih jauh dari stasiun (diorama terlihat utuh)
  for (const st of Object.values(STASIUN)) if (!st._j) { st.kamera = st.kamera.map((v, k) => st.lihat[k] + (v - st.lihat[k]) * JARAK); st._j = 1; }
  ctx.A.forEach((a, i) => {
    const st = STASIUN[a.stasiun || "sawah"];
    const dorong = st.kamera.map((v, k) => v + (st.lihat[k] - v) * 0.12);
    if (i === 0) { kamK.push([a.t0, st.kamera]); lihatK.push([a.t0, st.lihat]); }
    else { kamK.push([a.t0 + 1.1, st.kamera]); lihatK.push([a.t0 + 1.1, st.lihat]); }
    kamK.push([a.t1, dorong]); lihatK.push([a.t1, st.lihat]);
  });
  ctx.render = (t) => {
    camera.position.set(...jalur(kamK, t));
    camera.lookAt(...jalur(lihatK, t));
    if (S.bokeh) S.bokeh.uniforms.focus.value = camera.position.distanceTo(new THREE.Vector3(...jalur(lihatK, t)));
    W.padi.forEach((p, i) => (p.rotation.z = Math.sin(t * 2 + i * 0.7) * 0.08));
    const ay = Math.sin(t * 6);
    W.petani.tR.rotation.x = -0.6 + ay * 0.5; W.petani.tL.rotation.x = -0.4 - ay * 0.3; W.petani.g.position.y = Math.abs(Math.sin(t * 6)) * 0.03;
    W.penjemur.tR.rotation.x = -0.9 + Math.sin(t * 4) * 0.4; W.penjemur.tL.rotation.x = -0.9 + Math.sin(t * 4) * 0.4;
    W.garu.position.x = 0.35 + Math.sin(t * 4) * 0.25;
    W.roda.rotation.x = t * 6;
    W.beras.children.forEach((b, i) => { const k = (t * 1.4 + i / 8) % 1; b.position.set((i % 3 - 1) * 0.03, -k * 0.3, k * 0.08); });
    W.uap.forEach((u, i) => { const k = (t * 0.6 + i / 3) % 1; u.position.y = 1.7 + k * 1.2; u.position.x = Math.sin(k * 6 + i) * 0.12; u.scale.setScalar(0.6 + k * 0.9); u.material.opacity = 0.7 * (1 - k); });
    W.ibu.tR.rotation.x = -1.0 + Math.sin(t * 4) * 0.25; W.ibu.tL.rotation.x = -0.9;
    W.nyala.intensity = 2.5 + Math.sin(t * 13) * 0.6;
    W.pg.tR.rotation.x = -0.8 + Math.sin(t * 3) * 0.3; W.pg.tL.rotation.x = -0.8 + Math.sin(t * 3) * 0.3;
    W.awan.forEach((a, i) => (a.position.x += 0) || (a.position.x = [-10, 8, 0][i] + Math.sin(t * 0.2 + i) * 1.5));
    S.gambar();
  };
  ctx.pill = ctx.lapis("pill", 50);
}
// Pill langkah: nomor lingkaran warna + judul + sub abu.
const WARNA_NO = ["#E5484D", "#F2994A", "#E9B949", "#4FB286", "#5B8DEF", "#8B7CF6"];
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:150px;left:50%;transform:translateX(-50%);white-space:nowrap;background:rgba(255,255,255,.95);border-radius:40px;padding:14px 30px 14px ${a.langkah ? 16 : 30}px;display:flex;gap:16px;align-items:center;box-shadow:0 10px 24px rgba(0,0,0,.15)` }, ctx.pill);
  if (a.langkah) h("div", { style: `width:64px;height:64px;border-radius:50%;background:${WARNA_NO[(a.langkah - 1) % 6]};color:#fff;display:grid;place-items:center;font:800 30px Rubik`, text: a.langkah }, b);
  const k = h("div", {}, b);
  const j = h("div", { style: `font:700 46px Rubik;color:#2A2A2A` }, k);
  if (a.sub) h("div", { style: `font:500 22px Rubik;color:#8A8A8A`, text: a.sub }, k);
  ctx.tl.fromTo(b, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3, immediateRender: false }, a.t0 + 0.15);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(j, a, ctx.tl, { mode: "muncul" });
}
export const adegan = { default() {} };

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { stasiun: "sawah", teks: "Sepiring nasi, *dari mana?*", dur: 3.0 },
    { stasiun: "sawah", langkah: 1, teks: "Ditanam di sawah berair", sub: "3–4 bulan sampai menguning", dur: 2.8 },
    { stasiun: "jemur", langkah: 2, teks: "Gabah dijemur sampai kering", sub: "dibalik tiap jam", dur: 3.0 },
    { stasiun: "giling", langkah: 3, teks: "Digiling, kulitnya lepas", sub: "jadi beras putih", dur: 3.0 },
    { stasiun: "dapur", langkah: 4, teks: "Ditanak, siap disantap", dur: 3.0 },
  ],
};
