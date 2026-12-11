// 13 · Bikin dari Nol (explainer rekayasa) — seri "BIKIN <X> DARI NOL":
// kamu si pembangun, Versi 1 primitif → ● MASALAH gagal dramatis (kata komik "KREK!") → ● SOLUSI elemen teknik bernama →
// skala naik → … → ● SELESAI "SELAMAT!". Visual 3D lembut (Three.js, tanpa gambar AI): potongan melintang tanah berlapis,
// sawah di belakang, boneka kotak "kamu" (kaos garis oranye), header kiri atas (label abu + judul dengan SATU kata di kotak
// biru), caption kotak biru, callout pil putih terproyeksi, adegan cover thumbnail. Contoh: bikin jembatan.
import { h, masuk } from "../lib/core.js";
import { panggung, THREE, RoundedBoxGeometry, datar, halus, kotak, silinder, m, teksturKanvas } from "../lib/tiga.js";

export const info = {
  nama: "Bikin dari Nol",
  palet: { biru: "#1f5eff", tinta: "#1d1f24", abu: "#6b6f78", krem: "#f4efe6", rumput: "#7fae55", tanah1: "#c98a55", tanah2: "#b0663f", tanah3: "#8c4f33", air: "#5aa7c9", baja: "#7d8ea6", oranye: "#e8743b" },
  font: ["Inter 800 (judul header 64px, caption 60px)", "Inter 700 kapital (label ● 26px)", "Archivo Black miring (kata komik)"],
  catatan: "a.versi = bambu | patah | gelagar | pilar | selesai | cover. a.label = '● MASALAH: …'; teks header = a.judul (*kata* = kotak biru); a.teks = caption. a.sfx = kata komik; a.callout = [{teks, di:[x,y,z]}].",
};
const P = info.palet;
const BOX = `background:${P.biru};color:#fff;border-radius:10px;padding:0 .16em;box-decoration-break:clone;-webkit-box-decoration-break:clone`;

// Boneka kotak "kamu" (mainan 3D): tinggi ±1,0. Kembalikan {g, kepala, tL, tR, kL, kR}.
export function bonekaKotak({ kaos = P.oranye, rambut = "#5a3a26", kulit = "#f0c9a6", celana = "#3e5a86" } = {}) {
  const g = new THREE.Group();
  const rb = (w, hh, d, mat, r = 0.04) => { const x = new THREE.Mesh(new RoundedBoxGeometry(w, hh, d, 3, r), mat); x.castShadow = x.receiveShadow = true; return x; };
  const garis = teksturKanvas(64, 64, (c, w, hh) => { c.fillStyle = "#fbf6ee"; c.fillRect(0, 0, w, hh); c.fillStyle = kaos; for (let y = 0; y < hh; y += 16) c.fillRect(0, y, w, 8); });
  const mKaos = new THREE.MeshStandardMaterial({ map: garis, roughness: 0.7 }), mKulit = halus(kulit), mCel = halus(celana, { roughness: 0.8 });
  const badan = rb(0.34, 0.36, 0.2, mKaos); badan.position.y = 0.6; g.add(badan);
  const kaki = [-1, 1].map((s) => { const p = new THREE.Group(); p.position.set(s * 0.085, 0.42, 0); const k = rb(0.14, 0.42, 0.16, mCel, 0.03); k.position.y = -0.21; p.add(k); const sp = rb(0.15, 0.06, 0.2, halus("#f3f3ef"), 0.02); sp.position.set(0, -0.41, 0.02); p.add(sp); g.add(p); return p; });
  const tangan = [-1, 1].map((s) => { const p = new THREE.Group(); p.position.set(s * 0.22, 0.76, 0); const l = rb(0.1, 0.3, 0.12, mKaos, 0.03); l.position.y = -0.15; p.add(l); const tg = rb(0.09, 0.08, 0.1, mKulit, 0.03); tg.position.y = -0.33; p.add(tg); g.add(p); return p; });
  const kepala = new THREE.Group(); kepala.position.y = 0.98; g.add(kepala);
  kepala.add(rb(0.36, 0.34, 0.32, mKulit, 0.08));
  const r1 = rb(0.39, 0.12, 0.35, halus(rambut), 0.05); r1.position.set(0, 0.14, -0.01); kepala.add(r1);
  const r2 = rb(0.39, 0.3, 0.1, halus(rambut), 0.04); r2.position.set(0, 0.02, -0.14); kepala.add(r2);
  const wajah = teksturKanvas(256, 256, (c) => {
    c.fillStyle = "#2a1d18"; [[88, 120], [168, 120]].forEach(([x, y]) => { c.beginPath(); c.ellipse(x, y, 13, 17, 0, 0, 7); c.fill(); });
    c.fillStyle = "#fff"; [[92, 113], [172, 113]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 4, 0, 7); c.fill(); });
    c.strokeStyle = "#5a3a26"; c.lineWidth = 7; c.lineCap = "round"; [[70, 88, 104, 84], [152, 84, 186, 88]].forEach(([a, b, d, e]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); });
    c.strokeStyle = "#7a3a2a"; c.lineWidth = 6; c.beginPath(); c.arc(128, 160, 22, 0.2, Math.PI - 0.2); c.stroke();
    c.fillStyle = "rgba(230,120,110,.35)"; [[70, 165], [186, 165]].forEach(([x, y]) => { c.beginPath(); c.ellipse(x, y, 18, 10, 0, 0, 7); c.fill(); });
  });
  const muka = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), new THREE.MeshStandardMaterial({ map: wajah, transparent: true, roughness: 0.8 }));
  muka.position.set(0, -0.02, 0.162); kepala.add(muka);
  return { g, kepala, tL: tangan[0], tR: tangan[1], kL: kaki[0], kR: kaki[1] };
}
// Tekstur tanah: bintik + guratan halus (render lebih "lukisan 3D", bukan warna rata).
const _tex = {};
const POTONG = []; // bidang potong z<=0 untuk tabung/bukit (diisi di setup)
function tanahMat(c) {
  if (_tex[c]) return _tex[c];
  const t = teksturKanvas(256, 256, (g, w, hh) => {
    g.fillStyle = c; g.fillRect(0, 0, w, hh);
    let r = 7; const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 900; i++) { const v = rnd() < 0.5 ? 0 : 255; g.fillStyle = `rgba(${v},${v},${v},${0.04 + rnd() * 0.06})`; g.fillRect(rnd() * w, rnd() * hh, 1 + rnd() * 3, 1 + rnd() * 2); }
    for (let i = 0; i < 10; i++) { g.strokeStyle = "rgba(0,0,0,.06)"; g.lineWidth = 2; g.beginPath(); const y = rnd() * hh; g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + 6, w * 0.6, y - 6, w, y + 3); g.stroke(); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 1.5);
  return (_tex[c] = new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }));
}
const LAPIS = [[0, -0.06, P.rumput], [-0.06, -0.56, P.tanah1], [-0.56, -1.26, P.tanah2], [-1.26, -2.46, P.tanah3], [-2.46, -6, "#74402b"]];
// Blok tanah berlapis, hanya rentang y [yb, ya] (untuk menyisakan lubang terowongan/lorong).
function lapisan(x0, x1, z0, z1, ya = 0, yb = -6, batu = true) {
  const g = new THREE.Group(), w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  for (const [a, b, c] of LAPIS) { const top = Math.min(a, ya), bot = Math.max(b, yb); if (top - bot <= 0.001) continue; g.add(kotak(w, top - bot, d, c === P.rumput ? halus(c, { roughness: 0.9 }) : tanahMat(c), { pos: [cx, (top + bot) / 2, cz] })); }
  if (batu) for (let i = 0; i < Math.max(4, w * 2.4); i++) { const y = -0.25 - ((i * 0.53) % 2.1); if (y > ya || y < yb) continue; g.add(m(new THREE.DodecahedronGeometry(0.025 + (i % 4) * 0.014, 1), halus("#a89c92", { roughness: 0.8 }), { pos: [x0 + ((i * 0.37) % w), y, z1 + 0.004] })); }
  return g;
}
const tebing = (x0, x1, z0 = -3, z1 = 0.6) => lapisan(x0, x1, z0, z1);
// Rumput di permukaan (bilah kecil rapat).
function rumput(x0, x1, z0, z1, n = 500, warna = "#7aa84e") {
  const im = new THREE.InstancedMesh(new THREE.ConeGeometry(0.012, 0.07, 3), halus(warna, { roughness: 0.9 }), n), o = new THREE.Object3D();
  let r = 3; const rnd = () => ((r = (r * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < n; i++) { o.position.set(x0 + rnd() * (x1 - x0), 0.03, z0 + rnd() * (z1 - z0)); o.rotation.set((rnd() - 0.5) * 0.4, 0, (rnd() - 0.5) * 0.4); o.scale.setScalar(0.6 + rnd() * 0.9); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }
  return im;
}
// Balok profil I (gelagar) sepanjang x.
function gelagarI(pj, mat) {
  const s = new THREE.Shape(), a = 0.09, b = 0.12, t = 0.022;
  s.moveTo(-a, -b); s.lineTo(a, -b); s.lineTo(a, -b + t); s.lineTo(t / 2, -b + t); s.lineTo(t / 2, b - t); s.lineTo(a, b - t); s.lineTo(a, b); s.lineTo(-a, b); s.lineTo(-a, b - t); s.lineTo(-t / 2, b - t); s.lineTo(-t / 2, -b + t); s.lineTo(-a, -b + t); s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, { depth: pj, bevelEnabled: false }); geo.translate(0, 0, -pj / 2); geo.rotateY(Math.PI / 2);
  const x = new THREE.Mesh(geo, mat); x.castShadow = x.receiveShadow = true; return x;
}
export const STASIUN = {
  sungai: { kamera: [0.2, 0.6, 4.4], lihat: [0, 0.3, 0] },
  dekat: { kamera: [-0.7, 0.85, 3.0], lihat: [-0.85, 0.5, 0] },
  lebar: { kamera: [40.5, 0.75, 7.2], lihat: [40, -0.25, 0] },
  jadi: { kamera: [41.3, 1.2, 4.6], lihat: [40, 0.75, 0] },
  cover: { kamera: [2.3, 1.55, 3.9], lihat: [0, 0.55, 0] },
  bukit: { kamera: [-79.0, -0.3, 2.3], lihat: [-79.0, -0.45, 0] },
  kota: { kamera: [-39.0, 0.9, 6.4], lihat: [-39.6, -0.75, 0] },
  bor: { kamera: [-34.6, -0.95, 2.3], lihat: [-36.5, -1.5, 0] },
  cincin: { kamera: [-41.2, -1.2, 2.5], lihat: [-41.5, -1.55, 0] },
  mrt: { kamera: [-2, -50.15, 0.15], lihat: [-30, -50.1, 0] },
  coverKota: { kamera: [-36.9, 0.6, 5.4], lihat: [-38.8, -0.55, 0] },
};

export function setup(ctx) {
  const S = panggung(ctx, { preset: "putih", fov: 55, bayangLuas: 9, bayangLembut: 7, ao: { radius: 0.3, kuat: 1 }, dof: { fokus: 5, bukaan: 0.0009, maks: 0.004 }, ubah: { bg: "#dfe6e6", fog: ["#e6ebe8", 9, 30], hemi: ["#ffffff", "#b7a58c", 1.2], sun: ["#fff1dc", 2.4, [4, 8, 6]], exp: 1.05 } });
  const { scene, camera, renderer } = S;
  renderer.localClippingEnabled = true;
  POTONG.length = 0; POTONG.push(new THREE.Plane(new THREE.Vector3(0, 0, -1), 0)); // simpan hanya z<=0 (potongan melintang)
  const W0 = {};
  // sungai kecil (x -1.4..1.4) + sawah/bukit belakang
  scene.add(tebing(-6, -1.0), tebing(1.0, 6));
  const riak = teksturKanvas(256, 256, (g, w, hh) => { g.fillStyle = "rgb(128,128,255)"; g.fillRect(0, 0, w, hh); for (let y = 0; y < hh; y += 6) { g.fillStyle = `rgba(${y % 12 ? 150 : 106},128,255,.5)`; g.fillRect(0, y + Math.sin(y) * 2, w, 3); } });
  riak.wrapS = riak.wrapT = THREE.RepeatWrapping; riak.repeat.set(3, 3); W0.riak = riak;
  const mAir = new THREE.MeshStandardMaterial({ color: "#4f9bbd", transparent: true, opacity: 0.9, roughness: 0.12, metalness: 0.05, normalMap: riak, normalScale: new THREE.Vector2(0.4, 0.4) });
  scene.add(kotak(2.0, 0.9, 3.6, mAir, { pos: [0, -1.45, -1.2], cast: false }));
  scene.add(kotak(2.0, 1.8, 0.02, datar(P.tanah3), { pos: [0, -1.5, -2.95] }));
  scene.add(kotak(40, 0.1, 30, datar("#8fb86a"), { pos: [0, -0.05, -18], cast: false }));
  const padi = new THREE.InstancedMesh(new THREE.ConeGeometry(0.035, 0.36, 5), halus("#ffffff", { roughness: 0.85 }), 2400), d = new THREE.Object3D(), cc = new THREE.Color();
  for (let i = 0; i < 2400; i++) { const gx = i % 80, gz = Math.floor(i / 80); d.position.set(-7 + gx * 0.18 + (gz % 2) * 0.09, 0.16, -3.3 - gz * 0.22); d.rotation.set((((i * 37) % 10) - 5) * 0.03, 0, (((i * 53) % 10) - 5) * 0.03); d.scale.set(1, 0.8 + ((i * 29) % 10) * 0.04, 1); d.updateMatrix(); padi.setMatrixAt(i, d.matrix); padi.setColorAt(i, cc.set(["#9cc46a", "#8fbb5c", "#a9cd74", "#86b257"][i % 4])); } scene.add(padi);
  [[-5, -14, 4], [3, -16, 5], [9, -12, 3.5]].forEach(([x, z, r]) => scene.add(m(new THREE.SphereGeometry(r, 40, 24), halus("#86ad6a", { roughness: 0.95 }), { pos: [x, -r * 0.55, z], cast: false })));
  scene.add(rumput(-6, -1.0, -3, 0.6, 900), rumput(1.0, 6, -3, 0.6, 900));
  // objek jembatan sungai kecil
  const W = {};
  const mBambu = halus("#c9b26a", { roughness: 0.6 });
  W.bambuL = new THREE.Group(); W.bambuL.position.set(-1.05, 0.05, 0.1); W.bambuL.add(silinder(0.05, 0.05, 1.05, mBambu, { pos: [0.525, 0, 0], rot: [0, 0, Math.PI / 2], seg: 12 })); scene.add(W.bambuL);
  W.bambuR = new THREE.Group(); W.bambuR.position.set(1.05, 0.05, 0.1); W.bambuR.add(silinder(0.05, 0.05, 1.05, mBambu, { pos: [-0.525, 0, 0], rot: [0, 0, Math.PI / 2], seg: 12 })); scene.add(W.bambuR);
  W.gelagar = new THREE.Group(); W.gelagar.position.set(0, -0.12, 0.1); W.gelagar.add(gelagarI(2.5, halus(P.baja, { metalness: 0.4, roughness: 0.4 })));
  W.gelagar.add(kotak(2.5, 0.03, 0.42, datar("#b9b2a6"), { pos: [0, 0.135, 0] })); scene.add(W.gelagar);
  // sungai lebar (z -30): dek panjang + pilar
  const L = new THREE.Group(); L.position.x = 40; scene.add(L);
  L.add(kotak(40, 0.1, 30, datar("#8fb86a"), { pos: [0, -0.05, -18], cast: false }));
  const padi2 = padi.clone(); padi2.position.x = 40; scene.add(padi2);
  [[-8, -14, 5], [6, -17, 6]].forEach(([x, z, r]) => L.add(m(new THREE.SphereGeometry(r, 18, 12), datar("#86ad6a"), { pos: [x, -r * 0.55, z], cast: false })));
  L.add(tebing(-14, -6, -3, 0.6), tebing(6, 14, -3, 0.6));
  L.add(kotak(12, 1.0, 4, halus("#4f9bbd", { transparent: true, opacity: 0.9, roughness: 0.2 }), { pos: [0, -1.5, -1.2], cast: false }));
  L.add(kotak(12, 1.6, 3.6, datar(P.tanah3), { pos: [0, -2.8, -1.6] }));
  W.dek = kotak(12.4, 0.16, 0.7, datar("#c4bdb2"), { pos: [0, 0.02, 0.1] }); L.add(W.dek);
  W.pagar = new THREE.Group(); for (let x = -6; x <= 6; x += 0.5) W.pagar.add(kotak(0.03, 0.3, 0.03, datar("#eee"), { pos: [x, 0.25, 0.42] })); W.pagar.add(kotak(12.4, 0.03, 0.03, datar("#eee"), { pos: [0, 0.4, 0.42] })); L.add(W.pagar);
  W.pilar = [-4, -1.33, 1.33, 4].map((x) => { const p = kotak(0.35, 2.1, 0.5, datar("#b8b1a6"), { pos: [x, -1.05, 0.1] }); L.add(p); return p; });
  // ===== Set KOTA + TEROWONGAN (x≈-40): jalan, gedung kaca, tanah potongan, tabung terowongan, mesin bor =====
  const KX = -40, TY = -1.5, TR = 0.55;
  const C = new THREE.Group(); scene.add(C);
  C.add(lapisan(KX - 8, KX + 8, -3, -0.6));
  C.add(lapisan(KX - 8, KX + 8, -0.6, 0, 0, TY + TR));
  C.add(lapisan(KX - 8, KX + 8, -0.6, 0, TY - TR, -6));
  W.tanahDepan = lapisan(KX + 3.24, KX + 8.5, -0.6, 0, TY + TR, TY - TR, false); C.add(W.tanahDepan); // tanah yang belum dibor
  C.add(kotak(16, 0.04, 1.3, halus("#4a4d55", { roughness: 0.9 }), { pos: [KX, 0.02, -0.65] }));
  for (let x = -7.5; x < 8; x += 0.8) C.add(kotak(0.4, 0.005, 0.05, halus("#f2efe6"), { pos: [KX + x, 0.045, -0.65] }));
  C.add(kotak(16, 0.09, 0.5, halus("#c9c2b6"), { pos: [KX, 0.045, -1.55], bulat: 0.02 }));
  const kaca = teksturKanvas(128, 256, (g, w, hh) => { g.fillStyle = "#cfd9e3"; g.fillRect(0, 0, w, hh); for (let y = 6; y < hh; y += 22) for (let x = 6; x < w; x += 20) { g.fillStyle = (x * y) % 7 ? "#7fa6c8" : "#a9c6de"; g.fillRect(x, y, 14, 16); } });
  [[-6, 3.2, 1.6], [-3.8, 4.6, 1.4], [-1.6, 2.6, 1.8], [0.8, 5.4, 1.5], [3, 3.6, 1.7], [5.4, 2.8, 1.6]].forEach(([x, hh, w], i) => {
    const t = kaca.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 1.2, hh / 2.4); t.needsUpdate = true;
    C.add(kotak(w, hh, 1.4, new THREE.MeshStandardMaterial({ map: t, roughness: 0.35, metalness: 0.15 }), { pos: [KX + x, hh / 2 + 0.09, -2.6 - (i % 2) * 0.6], bulat: 0.04 }));
  });
  [-5.2, -2.6, 0, 2.2, 4.4].forEach((x) => { C.add(silinder(0.03, 0.04, 0.4, halus("#7a5a3e"), { pos: [KX + x, 0.29, -1.55] })); C.add(m(new THREE.SphereGeometry(0.22, 20, 14), halus("#6f9d4e", { roughness: 0.9 }), { pos: [KX + x, 0.62, -1.55] })); });
  // tabung terowongan (dipotong z<=0: isinya kelihatan), cincin beton, kereta
  const mBeton = new THREE.MeshStandardMaterial({ color: "#d9d6cf", roughness: 0.8, side: THREE.DoubleSide, clippingPlanes: POTONG });
  W.tabung = m(new THREE.CylinderGeometry(TR, TR, 11.2, 48, 1, true), mBeton, { pos: [KX - 2.4, TY, 0], rot: [0, 0, Math.PI / 2] }); C.add(W.tabung);
  const mCincin = new THREE.MeshStandardMaterial({ color: "#b9b4aa", roughness: 0.7, clippingPlanes: POTONG });
  W.cincin = []; for (let x = -7.8; x < 3.1; x += 0.36) { const r = m(new THREE.TorusGeometry(TR - 0.01, 0.022, 8, 48), mCincin, { pos: [KX + x, TY, 0], rot: [0, Math.PI / 2, 0] }); C.add(r); W.cincin.push(r); }
  // mesin bor (TBM): pelindung baja + kepala pemotong berputar
  const TB = new THREE.Group(); TB.position.set(KX + 2.4, TY, 0); C.add(TB); W.tbm = TB;
  TB.add(m(new THREE.CylinderGeometry(TR + 0.02, TR + 0.02, 1.6, 48, 1, true), new THREE.MeshStandardMaterial({ color: "#e0a83a", roughness: 0.45, metalness: 0.4, side: THREE.DoubleSide, clippingPlanes: POTONG }), { rot: [0, 0, Math.PI / 2] }));
  const kp = new THREE.Group(); kp.position.x = 0.84; TB.add(kp); W.kepala = kp;
  kp.add(m(new THREE.CylinderGeometry(TR + 0.02, TR + 0.02, 0.08, 48), halus("#c9572e", { metalness: 0.3, roughness: 0.4 }), { rot: [0, 0, Math.PI / 2] }));
  for (let i = 0; i < 6; i++) { const sp = new THREE.Group(); sp.rotation.x = (i / 6) * Math.PI * 2; kp.add(sp); sp.add(kotak(0.05, TR * 1.9, 0.07, halus("#3a3a40", { metalness: 0.5, roughness: 0.4 }), { pos: [0.05, 0, 0] })); for (let j = -3; j <= 3; j++) sp.add(m(new THREE.ConeGeometry(0.02, 0.05, 6), halus("#d8d8d8", { metalness: 0.7, roughness: 0.3 }), { pos: [0.1, j * 0.14, 0], rot: [0, 0, -Math.PI / 2] })); }
  kp.add(m(new THREE.SphereGeometry(0.08, 20, 14), halus("#3a3a40", { metalness: 0.5 }), { pos: [0.06, 0, 0] }));
  // kereta di dalam terowongan
  const KR = new THREE.Group(); KR.position.set(KX - 5, TY - 0.12, 0); C.add(KR); W.kereta = KR;
  const mKr = new THREE.MeshStandardMaterial({ color: "#f3f3f0", roughness: 0.4, clippingPlanes: POTONG });
  KR.add(kotak(3.2, 0.5, 0.56, mKr, { pos: [0, 0.05, -0.05], bulat: 0.06 }), kotak(3.2, 0.07, 0.57, new THREE.MeshStandardMaterial({ color: P.biru, clippingPlanes: POTONG }), { pos: [0, -0.07, -0.05] }));
  const mJendela = new THREE.MeshStandardMaterial({ color: "#2b3a4c", roughness: 0.2, clippingPlanes: POTONG });
  for (let x = -1.4; x <= 1.4; x += 0.35) KR.add(kotak(0.24, 0.16, 0.58, mJendela, { pos: [x, 0.14, -0.05] }));
  // ===== Set BUKIT + LORONG kecil (x≈-80) =====
  const BX = -80, LY0 = -0.18, LY1 = -0.78, LX0 = BX - 1.0, LX1 = BX + 1.6;
  const B = new THREE.Group(); scene.add(B);
  B.add(lapisan(BX - 6, BX + 6, -3, -0.5));
  B.add(lapisan(BX - 6, BX + 6, -0.5, 0, 0, LY0), lapisan(BX - 6, BX + 6, -0.5, 0, LY1, -6), lapisan(BX - 6, LX0, -0.5, 0, LY0, LY1), lapisan(LX1, BX + 6, -0.5, 0, LY0, LY1));
  B.add(m(new THREE.SphereGeometry(2.4, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: "#8fb86a", roughness: 0.95, clippingPlanes: POTONG }), { pos: [BX - 0.6, -0.05, -1.4], skala: [1.4, 0.45, 1] }));
  B.add(rumput(BX - 6, BX + 6, -3, 0, 900));
  [[-3, -1.6], [2.4, -1.2], [3.8, -2.2]].forEach(([x, z]) => { B.add(silinder(0.04, 0.05, 0.5, halus("#7a5a3e"), { pos: [BX + x, 0.25, z] })); B.add(m(new THREE.SphereGeometry(0.32, 20, 14), halus("#6f9d4e", { roughness: 0.9 }), { pos: [BX + x, 0.68, z] })); });
  W.batu = []; for (let i = 0; i < 14; i++) { const b = m(new THREE.DodecahedronGeometry(0.04 + (i % 4) * 0.025, 0), tanahMat(i % 2 ? P.tanah1 : P.tanah2), { pos: [LX0 + 0.3 + ((i * 0.17) % 2.2), LY0 - 0.04, -0.25 + (i % 3) * 0.1] }); B.add(b); W.batu.push(b); }
  W.penyangga = new THREE.Group(); B.add(W.penyangga);
  for (let x = LX0 + 0.2; x < LX1; x += 0.5) W.penyangga.add(kotak(0.06, LY0 - LY1, 0.06, halus("#a8773d"), { pos: [x, (LY0 + LY1) / 2, -0.25] }), kotak(0.5, 0.05, 0.4, halus("#a8773d"), { pos: [x + 0.2, LY0 - 0.03, -0.25] }));
  // ===== Interior MRT (y=-50): tabung utuh bergaris sambungan =====
  const sambung = teksturKanvas(64, 512, (g, w, hh) => { g.fillStyle = "#d8d5ce"; g.fillRect(0, 0, w, hh); g.fillStyle = "#8f8a82"; for (let y = 0; y < hh; y += 32) g.fillRect(0, y, w, 3); g.fillStyle = "rgba(0,0,0,.05)"; for (let x = 0; x < w; x += 16) g.fillRect(x, 0, 1, hh); });
  sambung.wrapS = sambung.wrapT = THREE.RepeatWrapping; sambung.repeat.set(6, 8);
  scene.add(m(new THREE.CylinderGeometry(1, 1, 40, 64, 1, true), new THREE.MeshStandardMaterial({ map: sambung, side: THREE.BackSide, roughness: 0.8 }), { pos: [-20, -50, 0], rot: [0, 0, Math.PI / 2] }));
  scene.add(kotak(40, 0.05, 1.2, halus("#7c7a76"), { pos: [-20, -50.75, 0] }));
  for (let x = -38; x < 0; x += 2) { const l = new THREE.PointLight("#fff1d6", 1.2, 3); l.position.set(x, -49.2, 0.6); scene.add(l); scene.add(kotak(0.6, 0.03, 0.08, new THREE.MeshBasicMaterial({ color: "#fff6e0" }), { pos: [x, -49.15, 0.62] })); }
  // tokoh
  const K = bonekaKotak(); K.g.scale.setScalar(0.85); scene.add(K.g);
  // DOM: kabut atas, header, kata komik, callout
  const hud = ctx.lapis("hud", 45);
  h("div", { style: "position:absolute;left:0;right:0;top:0;height:520px;background:linear-gradient(180deg,rgba(244,239,230,.96) 0%,rgba(244,239,230,.7) 55%,rgba(244,239,230,0) 100%)" }, hud);
  const sfx = h("div", { style: `position:absolute;left:0;top:0;font:400 120px 'Archivo Black';font-style:italic;color:${P.biru};-webkit-text-stroke:12px #fff;paint-order:stroke fill;text-shadow:0 10px 24px rgba(0,0,0,.25);transform-origin:50% 50%;opacity:0;white-space:nowrap` }, hud);
  const call = [];
  ctx.A.forEach((a) => (a.callout || []).forEach((c) => { const el = h("div", { style: `position:absolute;left:0;top:0;transform:translate(-50%,-100%);white-space:nowrap;background:#fff;color:${P.tinta};font:800 30px Inter;padding:8px 18px;border-radius:30px;box-shadow:0 6px 18px rgba(0,0,0,.18);opacity:0`, text: c.teks }, hud); call.push({ el, di: new THREE.Vector3(...c.di), t0: a.t0 + (c.at ?? 0.5), t1: a.t1 }); }));
  ctx.header = h("div", { style: "position:absolute;left:64px;right:64px;top:170px" }, ctx.lapis("header", 48));
  const BAWAAN = { pilar: "lebar", selesai: "jadi", cover: "cover", runtuh: "bukit", penyangga: "bukit", kota: "kota", bor: "bor", cincin: "cincin", mrt: "mrt", coverKota: "coverKota" };
  const kam = (a) => STASIUN[a.stasiun || BAWAAN[a.versi] || "sungai"];
  const sm = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
  const v = new THREE.Vector3();
  ctx.render = (t) => {
    const a = ctx.A.find((x) => t >= x.t0 && t < x.t1) || ctx.A[ctx.A.length - 1], k = (t - a.t0) / a.dur, st = kam(a);
    // kamera: dorong pelan + goyang saat gagal
    const c = st.kamera.map((q, i) => q + (st.lihat[i] - q) * 0.08 * sm(k));
    const gt = (a.versi === "patah" && k > 0.45 && k < 0.6) || (a.versi === "runtuh" && k > 0.45 && k < 0.62) ? Math.sin(t * 90) * 0.03 : 0;
    camera.position.set(c[0] + gt, c[1] + gt, c[2]); camera.lookAt(...st.lihat);
    if (S.bokeh) S.bokeh.uniforms.focus.value = camera.position.distanceTo(new THREE.Vector3(...st.lihat));
    const ver = a.versi || "bambu";
    // objek per versi
    const bambu = ver === "bambu" || ver === "patah";
    W.bambuL.visible = W.bambuR.visible = bambu; W.gelagar.visible = ver === "gelagar" || ver === "cover";
    let patah = 0; if (ver === "patah") patah = sm((k - 0.48) / 0.22);
    const lentur = ver === "patah" ? Math.min(1, k / 0.48) * 0.12 : 0;
    W.bambuL.rotation.z = -lentur - patah * 0.9; W.bambuR.rotation.z = lentur + patah * 0.9;
    W.pilar.forEach((p, i) => { const tumbuh = ver === "pilar" ? sm((k - 0.25 - i * 0.1) / 0.25) : ver === "selesai" ? 1 : 0; p.scale.y = Math.max(0.001, tumbuh); p.position.y = -2.1 + 1.05 * tumbuh; });
    W0.riak.offset.x = t * 0.05;
    // terowongan: mesin bor maju & kepala berputar; cincin terpasang di belakangnya; kereta lewat
    const maju = ver === "bor" ? sm(k) * 0.5 : ver === "cincin" || ver === "kota" || ver === "coverKota" ? 0.5 : 0;
    W.tbm.position.x = -40 + 2.4 + maju; W.kepala.rotation.x = t * 2.2;
    W.tanahDepan.position.x = maju;
    W.cincin.forEach((r, i) => { const muncul = ver === "cincin" ? sm((k - (i / W.cincin.length) * 0.6) / 0.2) : 1; r.scale.setScalar(Math.max(0.001, muncul)); });
    W.kereta.visible = ver === "kota" || ver === "coverKota"; W.kereta.position.x = -40 - 5 + (ver === "kota" ? k * 2.2 : 1);
    // bukit: lorong runtuh / dipasang penyangga
    const runtuh = ver === "runtuh" ? sm((k - 0.45) / 0.2) : 0;
    W.batu.forEach((b, i) => { b.visible = ver === "runtuh" && k > 0.42; b.position.y = -0.22 - runtuh * (0.5 + (i % 3) * 0.02); b.rotation.set(runtuh * i, runtuh * 2, 0); });
    W.penyangga.visible = ver === "penyangga";
    // tokoh: posisi & gerak per versi
    let x = -1.9, y = 0.02, z = 0.1, jalan = 0, ry = Math.PI / 2, angkat = 0, lebar = false;
    if (ver === "bambu") { x = -1.35; ry = 0.4; angkat = 0.3; }
    if (ver === "patah") { const p = Math.min(1, k / 0.45); x = -1.3 + 1.3 * p; jalan = p < 1 ? 1 : 0; y = 0.1 - lentur * Math.min(1, (x + 1.05) / 1.05) * 0.9; if (patah > 0) { y -= patah * 1.3; x += patah * 0.1; } }
    if (ver === "gelagar") { const p = sm(k / 0.85); x = -1.3 + 2.4 * p; jalan = p < 1 ? 1 : 0; y = 0.04; }
    if (ver === "pilar") { x = 34.5 + 5.5 * sm(k); jalan = k < 1 ? 1 : 0; y = 0.1; z = 0.1; lebar = true; }
    if (ver === "selesai") { x = 40; y = 0.1; z = 0.1; ry = 0.15; angkat = 1; lebar = true; }
    if (ver === "cover") { x = 0.1; y = 0.04; ry = 0.7; angkat = 0.5; }
    let skala = lebar ? 1.5 : 0.85;
    if (ver === "runtuh") { skala = 0.48; z = -0.22; if (k < 0.42) { x = -78.6 - 0.8 * sm(k / 0.42); jalan = 1; ry = -Math.PI / 2; y = -0.77; } else { x = -79.4 + 0.75 * sm((k - 0.5) / 0.3); jalan = k > 0.5 && k < 0.8 ? 1 : 0; ry = Math.PI / 2; y = -0.77; angkat = 1; } }
    if (ver === "penyangga") { skala = 0.48; z = -0.22; x = -79.5 + 0.6 * sm(k); jalan = k < 1 ? 1 : 0; ry = Math.PI / 2; y = -0.77; }
    if (ver === "kota" || ver === "coverKota") { skala = 0.42; x = -41.6; y = 0.09; z = -1.5; ry = 0.4; }
    if (ver === "bor" || ver === "cincin") { skala = 0.4; x = ver === "bor" ? -38.0 : -41.8 + k * 0.6; y = -2.03; z = -0.18; ry = Math.PI / 2; jalan = ver === "cincin" ? 1 : 0; }
    if (ver === "mrt") { skala = 0.001; }
    K.g.position.set(x, y, z); K.g.rotation.y = ry; K.g.scale.setScalar(skala);
    const ay = jalan ? Math.sin(t * 11) : 0;
    K.kL.rotation.x = ay * 0.6; K.kR.rotation.x = -ay * 0.6;
    K.tL.rotation.x = -ay * 0.5; K.tR.rotation.x = ay * 0.5;
    K.tL.rotation.z = -angkat * (2.6 + Math.sin(t * 8) * 0.15) * (ver === "selesai" ? 1 : 0.4); K.tR.rotation.z = angkat * (ver === "selesai" ? 2.6 : 0.3);
    if (patah > 0) { K.tL.rotation.z = -2.4; K.tR.rotation.z = 2.4; K.g.rotation.z = patah * 0.6; } else K.g.rotation.z = 0;
    if (ver === "runtuh" && k > 0.45) { K.tL.rotation.z = -2.6; K.tR.rotation.z = 2.6; }
    K.kepala.rotation.y = jalan ? 0 : Math.sin(t * 1.3) * 0.15;
    S.gambar();
    // kata komik di titik kejadian
    const on = a.sfx && k >= (a.sfxAt ?? 0.5) && k < (a.sfxAt ?? 0.5) + 0.35;
    sfx.style.opacity = on ? 1 : 0;
    if (on) { sfx.textContent = a.sfx; v.set(...(a.sfxDi || [x, y + 0.9, z])).project(camera); const s = 1 + 0.6 * Math.max(0, 1 - (k - (a.sfxAt ?? 0.5)) / 0.06); sfx.style.transform = `translate(${((v.x + 1) / 2) * 1080 - 200}px,${((1 - v.y) / 2) * 1920 - 80}px) rotate(-8deg) scale(${s})`; }
    camera.updateMatrixWorld();
    for (const C of call) { const o = t >= C.t0 && t < C.t1; C.el.style.opacity = o ? Math.min(1, (t - C.t0) / 0.25) : 0; if (!o) continue; v.copy(C.di).project(camera); C.el.style.left = ((v.x + 1) / 2) * 1080 + "px"; C.el.style.top = ((1 - v.y) / 2) * 1920 - 14 + "px"; }
  };
  ctx.cap = ctx.lapis("cap", 50);
}
// Header (label ● + judul, *kata* = kotak biru) + caption tengah (kata kunci kotak biru).
export function teks(ctx, a) {
  const tl = ctx.tl;
  const hd = h("div", { style: "position:absolute;left:0;right:0;top:0" }, ctx.header);
  h("div", { style: `font:700 30px Inter;letter-spacing:.08em;color:${P.abu};text-transform:uppercase;margin-bottom:10px`, text: "● " + (a.label || "BIKIN JEMBATAN") }, hd);
  if (a.judul) h("div", { style: `font:800 76px/1.12 Inter;letter-spacing:-1.5px;color:${P.tinta}`, html: a.judul.replace(/\*(.+?)\*/g, `<span style="${BOX}">$1</span>`) }, hd);
  hd.style.opacity = 0;
  tl.fromTo(hd, { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 0.25, ease: "power2.out", immediateRender: false }, a.t0);
  tl.set(hd, { opacity: 0 }, a.t1);
  if (!a.kata.length) return;
  const b = h("div", { style: `position:absolute;left:80px;right:80px;top:${a.capY || 1180}px;text-align:center;font:800 62px/1.35 Inter;color:#fff;-webkit-text-stroke:3px rgba(20,22,28,.55);paint-order:stroke fill;text-shadow:0 3px 12px rgba(0,0,0,.35)` }, ctx.cap);
  b.style.opacity = 0;
  tl.set(b, { opacity: 1 }, a.t0); tl.set(b, { opacity: 0 }, a.t1);
  a.kata.forEach((k) => {
    const w = h("span", { text: k.w, style: `display:inline-block;margin:0 .14em;${k.hl ? BOX + ";-webkit-text-stroke:0;padding:0 .2em" : ""}` }, b);
    tl.fromTo(w, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.14, ease: "power2.out", immediateRender: false }, k.t);
    w.style.opacity = 0;
  });
}
export function transisi(ctx, prev, a) {
  const f = h("div", { style: "position:absolute;inset:0;background:#f4efe6;opacity:0" }, ctx.cap);
  ctx.tl.fromTo(f, { opacity: 0.6 }, { opacity: 0, duration: 0.25, immediateRender: false }, a.t0);
}
export const adegan = {
  default() {},
  // Cover/thumbnail: krem, "<Subjek>," hitam tebal + pil biru "kok …?" + objek 3D di bawah + panah biru.
  cover(ctx, a, g) {
    g.style.zIndex = 49;
    const c = h("div", { style: `position:absolute;left:0;right:0;top:0;height:760px;background:linear-gradient(180deg,${P.krem} 66%,rgba(244,239,230,0))` }, g);
    h("div", { style: `position:absolute;left:0;right:0;top:170px;text-align:center;font:900 170px/1 Inter;letter-spacing:-6px;color:${P.tinta}`, text: a.subjek || "Jembatan," }, c);
    const pil = h("div", { style: `position:absolute;left:50%;top:340px;transform:translateX(-50%) rotate(-2deg);white-space:nowrap;background:${P.biru};color:#fff;border-radius:40px;padding:14px 48px 22px;font:900 104px/1.05 Inter;letter-spacing:-3px;text-align:center`, html: a.tanya || "kok bisa<br>kuat?" }, c);
    masuk(ctx.tl, pil, a.t0 + 0.2, "pop");
    const ar = h("div", { style: "position:absolute;left:660px;top:1180px;width:220px;height:160px", html: `<svg viewBox="0 0 220 160"><path d="M20 30 Q120 10 170 110" fill="none" stroke="${P.biru}" stroke-width="22" stroke-linecap="round"/><path d="M130 112 L178 124 L190 74" fill="none" stroke="${P.biru}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/></svg>` }, g);
    masuk(ctx.tl, ar, a.t0 + 0.5, "pop");
  },
};

export const contohJembatan = {
  adegan: [
    { versi: "cover", pakai: "cover", subjek: "Jembatan,", tanya: "kok bisa<br>kuat?", teks: "", tanpaTeks: true, dur: 1.6 },
    { versi: "patah", label: "Masalah: bambunya patah", judul: "Versi 1: *bambu*", teks: "Baru jalan ke tengah... bambunya *patah*.", sfx: "KREK!", sfxAt: 0.5, sfxDi: [0, 0.6, 0.1], dur: 3.6 },
    { versi: "bambu", stasiun: "dekat", label: "Kenapa patah?", judul: "Bambu itu *kurus*", teks: "Ditekan dari atas, dia *melengkung*.", capY: 1450, callout: [{ teks: "BAMBU", di: [-0.6, 0.12, 0.15] }], dur: 3.0 },
    { versi: "gelagar", label: "Solusi", judul: "Pakai *gelagar* huruf I", teks: "Bentuk I tinggi, jadi *susah* ditekuk.", callout: [{ teks: "GELAGAR I", di: [0.4, -0.05, 0.2], at: 0.4 }], dur: 3.4 },
    { versi: "pilar", label: "Masalah: kepanjangan", judul: "Pasang *pilar*", teks: "Sungainya lebar? Tambah *pilar* di tengah.", callout: [{ teks: "PILAR", di: [38.67, -0.7, 0.4], at: 0.6 }], dur: 3.4 },
    { versi: "selesai", label: "Selesai", judul: "Kamu bikin *jembatan*!", teks: "", sfx: "SELAMAT!", sfxAt: 0.15, sfxDi: [39.4, 2.4, 0.1], dur: 2.8 },
  ],
};

// Contoh bawaan: terowongan di bawah kota (topik terbesar referensi, 2,5 jt). Buka di kegagalan (Modern Story Arc).
export const contoh = {
  adegan: [
    { versi: "coverKota", pakai: "cover", subjek: "Terowongan,", tanya: "kok nggak<br>runtuh?", teks: "", tanpaTeks: true, dur: 1.6 },
    { versi: "runtuh", label: "Masalah: lorongnya runtuh", judul: "Lorong di *bukit*", teks: "Baru gali sedikit... atapnya *runtuh*.", sfx: "BRUK!", sfxAt: 0.48, sfxDi: [-79.2, -0.05, 0], capY: 1560, dur: 3.4 },
    { versi: "penyangga", label: "Solusi", judul: "Pasang *penyangga*", teks: "Kayu nahan atap biar *nggak* jatuh.", callout: [{ teks: "PENYANGGA", di: [-79.35, -0.12, 0.05], at: 0.3 }], capY: 1560, dur: 3.0 },
    { versi: "kota", label: "Masalah: harus lewat bawah kota", judul: "Lewat di bawah *kota*", teks: "Di atasnya ada *gedung* dan jalan.", callout: [{ teks: "TEROWONGAN", di: [-43, -1.0, 0.05], at: 0.4 }], capY: 1500, dur: 3.4 },
    { versi: "bor", label: "Solusi", judul: "Mesin *bor* terowongan", teks: "Kepala bornya *muter*, makan tanah.", callout: [{ teks: "KEPALA BOR", di: [-36.2, -0.9, 0.5], at: 0.3 }], capY: 1300, dur: 3.2 },
    { versi: "cincin", label: "Solusi", judul: "Pasang *cincin* beton", teks: "Tiap maju, dinding dipasang *cincin*.", capY: 1300, dur: 3.2 },
    { versi: "mrt", label: "Makanya kalau naik MRT…", judul: "Dindingnya *bergaris*", teks: "Itu *sambungan* cincin betonnya.", capY: 1300, dur: 3.0 },
  ],
};
