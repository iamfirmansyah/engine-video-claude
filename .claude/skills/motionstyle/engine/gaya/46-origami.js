// 46 · Origami — desa kertas lipat (Three.js flat-shaded, kertas berserat): gunung kertas berlapis bertepi putih,
// rumah atap pelana berjendela, kios atap belang, cemara bertingkat, pohon kipas berlipat, sungai pita biru berkelok
// + riak, jembatan kayu; orang kertas berlipat (kepala bersegi, rambut, jas kerucut, lengan berpivot).
// Contoh: anak menghanyutkan perahu kertas; kamera mengikuti perahu lewat jembatan & pasar sampai rumah Nenek.
import { h, kata, rng } from "../lib/core.js";
import { panggung, THREE, kotak, m, jalurKamera, jalur, teksturKanvas } from "../lib/tiga.js";

export const info = {
  nama: "Origami",
  palet: { tanah: "#B9CFA0", jalan: "#EFE6CF", krem: "#EDE4CF", dinding: "#DCD6CC", hijau: "#3F8E55", hijau2: "#6DAE66", merah: "#E0614A", biru: "#6C8FBF", kuning: "#E9C46A", ungu: "#9C86B8", langit: "#D3E4E2" },
  font: ["Rubik 600 (label kertas putih 40px)"],
};
const P = info.palet;
export const STASIUN = {
  anak: { kamera: [0.5, 1.25, 3.7], lihat: [-0.72, 0.85, 1.0] },
  hanyut: { kamera: [1.8, 1.6, 0.8], lihat: [0, 0.3, -3] },
  pasar: { kamera: [-1.6, 3.0, -3.6], lihat: [0.2, 0.2, -8.8] },
  nenek: { kamera: [-0.3, 1.5, -10.4], lihat: [-1.35, 0.7, -13.4] },
};

// Material kertas berserat (cache per warna).
const _k = {};
export function kertas(c, o = {}) {
  const kunci = c + (o.dasar ? "b" : "");
  if (_k[kunci]) return _k[kunci];
  const r = rng(c.length * 7 + c.charCodeAt(1));
  const map = teksturKanvas(256, 256, (g, w, hh) => {
    g.fillStyle = c; g.fillRect(0, 0, w, hh);
    for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,255" : "0,0,0"},${0.02 + r() * 0.035})`; g.beginPath(); g.ellipse(r() * w, r() * hh, 10 + r() * 30, 6 + r() * 20, r() * 3, 0, 7); g.fill(); }
    for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(0,0,0,${0.03 + r() * 0.06})`; g.lineWidth = 0.6; g.beginPath(); const x = r() * w, y = r() * hh; g.moveTo(x, y); g.quadraticCurveTo(x + (r() - 0.5) * 8, y + (r() - 0.5) * 8, x + (r() - 0.5) * 14, y + (r() - 0.5) * 14); g.stroke(); }
  }, [1, 1]);
  return (_k[kunci] = o.dasar ? new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide, fog: true }) : new THREE.MeshStandardMaterial({ map, flatShading: true, roughness: 1, side: THREE.DoubleSide }));
}
const garisLipat = new Map();
// Garis lipatan tipis di tepi bidang (ciri kertas dilipat).
export function lipatan(g, warna = "#3E3A30", op = 0.35) {
  const k = warna + op;
  if (!garisLipat.has(k)) garisLipat.set(k, new THREE.LineBasicMaterial({ color: warna, transparent: true, opacity: op }));
  g.traverse((o) => { if (o.isMesh && !o.userData.tanpaGaris) o.add(new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, 20), garisLipat.get(k))); });
  return g;
}
const sisi = (pts) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return new THREE.ShapeGeometry(s); };

// Rumah atap pelana: badan, dua bidang atap, segitiga ujung, jendela, pintu.
export function rumahLipat({ w = 1.4, d = 1.2, t = 1.0, dinding = P.dinding, atap = P.kuning, cerobong = false } = {}) {
  const g = new THREE.Group(), tinggiAtap = 0.55, mat = kertas(dinding);
  g.add(kotak(w, t, d, mat, { pos: [0, t / 2, 0] }));
  const seg = sisi([[-w / 2, 0], [w / 2, 0], [0, tinggiAtap]]);
  for (const z of [d / 2, -d / 2]) { const s = m(seg, mat, { pos: [0, t, z] }); g.add(s); }
  const miring = Math.hypot(w / 2 + 0.12, tinggiAtap), sudut = Math.atan2(tinggiAtap, w / 2 + 0.12);
  for (const sx of [-1, 1]) g.add(kotak(miring, 0.05, d + 0.24, kertas(atap), { pos: [(sx * (w / 2 + 0.12)) / 2, t + tinggiAtap / 2, 0], rot: [0, 0, -sx * sudut] }));
  const kaca = kertas("#5D6B7A");
  for (const x of [-w * 0.26, w * 0.26]) g.add(kotak(0.24, 0.3, 0.02, kaca, { pos: [x, t * 0.62, d / 2 + 0.01], cast: false }));
  g.add(kotak(0.26, 0.46, 0.02, kertas("#8A5A3C"), { pos: [0, 0.23, d / 2 + 0.01], cast: false }));
  for (const x of [-0.25, 0.25]) g.add(kotak(0.02, 0.3, 0.22, kaca, { pos: [w / 2 + 0.01, t * 0.62, x], cast: false }));
  if (cerobong) g.add(kotak(0.18, 0.4, 0.18, kertas("#C9C2B5"), { pos: [w * 0.25, t + 0.45, -d * 0.15] }));
  return lipatan(g);
}
// Kios pasar beratap belang.
export function kios(warna = P.merah) {
  const g = new THREE.Group();
  const belang = teksturKanvas(128, 32, (c, w, hh) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#F4EEE2" : warna; c.fillRect((i * w) / 8, 0, w / 8, hh); } });
  const matB = new THREE.MeshStandardMaterial({ map: belang, flatShading: true, roughness: 1, side: THREE.DoubleSide });
  g.add(kotak(1.5, 0.6, 0.6, kertas("#9B6A45"), { pos: [0, 0.3, 0.1] }));
  for (const x of [-0.72, 0.72]) for (const z of [-0.3, 0.35]) g.add(kotak(0.05, 1.3, 0.05, kertas("#7A5236"), { pos: [x, 0.65, z] }));
  const aw = m(new THREE.PlaneGeometry(1.7, 1.0), matB, { pos: [0, 1.38, 0.05], rot: [-1.2, 0, 0] }); g.add(aw);
  g.add(kotak(0.5, 0.18, 0.4, kertas(P.kuning), { pos: [-0.35, 0.7, 0.1] }), kotak(0.4, 0.14, 0.35, kertas("#E58A5A"), { pos: [0.35, 0.68, 0.1] }));
  return lipatan(g);
}
// Cemara bertingkat (kerucut 6 sisi).
export function cemara(s = 1) {
  const g = new THREE.Group();
  g.add(kotak(0.1, 0.4, 0.1, kertas("#7A4E2E"), { pos: [0, 0.2, 0] }));
  [[0.55, 0.7, 0.6], [0.42, 0.6, 1.0], [0.28, 0.5, 1.35]].forEach(([r, t, y], i) => g.add(m(new THREE.ConeGeometry(r, t, 6), kertas(i % 2 ? P.hijau2 : P.hijau), { pos: [0, y, 0], rot: [0, i * 0.4, 0] })));
  g.scale.setScalar(s);
  return lipatan(g, "#1E4A2A", 0.4);
}
// Pohon kipas: setengah lingkaran berlipat (lipatan gunung-lembah).
export function pohonKipas(s = 1) {
  const g = new THREE.Group(), n = 11, R = 0.85;
  g.add(kotak(0.1, 0.7, 0.1, kertas("#7A4E2E"), { pos: [0, 0.35, 0] }));
  const pos = [];
  for (let i = 0; i < n; i++) {
    const a0 = Math.PI * (i / n), a1 = Math.PI * ((i + 1) / n), z0 = i % 2 ? 0.08 : -0.08, z1 = -z0;
    pos.push(0, 0, 0, Math.cos(a0) * R, Math.sin(a0) * R, z0, Math.cos(a1) * R, Math.sin(a1) * R, z1);
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals();
  const k = m(geo, kertas("#4F9A5C"), { pos: [0, 0.62, 0] });
  g.add(k); g.scale.setScalar(s);
  return lipatan(g, "#1E4A2A", 0.4);
}
// Perahu kertas klasik: lambung V (dua sisi miring + ujung segitiga) + layar segitiga tengah.
export function perahu(warna = "#F6F1E6") {
  const v = [[-0.42, 0, 0], [0.42, 0, 0], [0.62, 0.2, 0.17], [-0.62, 0.2, 0.17], [0.62, 0.2, -0.17], [-0.62, 0.2, -0.17], [-0.3, 0.2, 0], [0.3, 0.2, 0], [0, 0.6, 0]];
  const f = [[0, 1, 2], [0, 2, 3], [1, 0, 5], [1, 5, 4], [0, 3, 5], [1, 4, 2], [6, 7, 8]];
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(f.flatMap((x) => x.flatMap((k) => v[k])), 3)); geo.computeVertexNormals();
  const g = new THREE.Group(); g.add(m(geo, kertas(warna)));
  return lipatan(g, "#6B5E50", 0.6);
}
// Orang kertas lipat (tinggi ±1,6): kaki tabung bersegi + sepatu, jas/gaun kerucut berlipat 8 sisi + kerah, lengan berpivot
// bahu (userData.lenganK/N) + tangan, kepala bersegi (ikosahedron) + wajah (mata, pipi, mulut), rambut "bob" | "sanggul".
export function orangKertas({ baju = "#E9B949", kulit = "#F2CDA6", rambut = "#4A3226", gaya = "bob", celana = "#3E5C8A", sepatu = "#C0453A", tua = false } = {}) {
  const g = new THREE.Group(), K = kertas(kulit);
  for (const x of [-0.09, 0.09]) { g.add(m(new THREE.CylinderGeometry(0.055, 0.05, 0.5, 6), kertas(celana), { pos: [x, 0.3, 0] }), kotak(0.12, 0.08, 0.2, kertas(sepatu), { pos: [x, 0.04, 0.04] })); }
  g.add(m(new THREE.ConeGeometry(0.4, 0.82, 8, 1), kertas(baju), { pos: [0, 0.86, 0], rot: [0, Math.PI / 8, 0] }));
  g.add(m(new THREE.CylinderGeometry(0.12, 0.2, 0.1, 8), kertas("#F6F1E6"), { pos: [0, 1.22, 0], rot: [0, Math.PI / 8, 0] }));
  for (let i = 0; i < 3; i++) { const b = m(new THREE.IcosahedronGeometry(0.025, 0), kertas("#F6F1E6"), { pos: [0, 1.08 - i * 0.14, 0.19 + i * 0.055] }); b.userData.tanpaGaris = true; g.add(b); }
  const lengan = (sx) => { const p = new THREE.Group(); p.position.set(sx * 0.17, 1.17, 0); p.add(m(new THREE.CylinderGeometry(0.06, 0.07, 0.42, 6), kertas(baju), { pos: [0, -0.2, 0] }), m(new THREE.IcosahedronGeometry(0.058, 0), K, { pos: [0, -0.45, 0] })); p.rotation.z = sx * 0.28; g.add(p); return p; };
  g.userData.lenganK = lengan(-1); g.userData.lenganN = lengan(1);
  const kp = new THREE.Group(); kp.position.y = 1.47; g.add(kp); g.userData.kepala = kp;
  kp.add(m(new THREE.CylinderGeometry(0.06, 0.07, 0.12, 6), K, { pos: [0, -0.16, 0] }), m(new THREE.IcosahedronGeometry(0.22, 1), K, { skala: [1, 1.08, 0.94] }));
  const R = kertas(rambut);
  if (gaya === "bob") { kp.add(m(new THREE.SphereGeometry(0.245, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.56), R, { pos: [0, 0.02, -0.02] }), kotak(0.34, 0.09, 0.08, R, { pos: [0, 0.14, 0.19], rot: [-0.35, 0, 0] })); for (const sx of [-1, 1]) kp.add(kotak(0.07, 0.26, 0.26, R, { pos: [sx * 0.21, -0.03, -0.03] })); }
  else { kp.add(m(new THREE.SphereGeometry(0.235, 8, 5, 0, Math.PI * 2, 0, Math.PI * 0.42), R, { pos: [0, 0.03, -0.01] }), m(new THREE.IcosahedronGeometry(0.11, 0), R, { pos: [0, 0.12, -0.22] })); }
  const gelap = kertas("#2A2420"), pipi = kertas("#EE9C8A");
  for (const sx of [-1, 1]) {
    const e = m(new THREE.IcosahedronGeometry(0.028, 0), gelap, { pos: [sx * 0.075, 0.0, 0.2], skala: [1, tua ? 0.35 : 1.15, 0.5], cast: false }); e.userData.tanpaGaris = true; kp.add(e);
    const c = m(new THREE.IcosahedronGeometry(0.034, 0), pipi, { pos: [sx * 0.12, -0.07, 0.17], skala: [1.2, 0.6, 0.4], cast: false }); c.userData.tanpaGaris = true; kp.add(c);
  }
  const mul = m(new THREE.TorusGeometry(0.03, 0.009, 4, 8, Math.PI), gelap, { pos: [0, -0.09, 0.2], rot: [0, 0, Math.PI], cast: false }); mul.userData.tanpaGaris = true; kp.add(mul);
  if (tua) kp.add(kotak(0.26, 0.012, 0.012, kertas("#8A8A8A"), { pos: [0, 0.03, 0.205], cast: false }));
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return lipatan(g, "#3E3A30", 0.3);
}

// Gunung kertas berlapis bertepi putih + awan pita (latar).
function latar(scene) {
  const r = rng(31);
  const lapis = [[-34, "#5E8A94", 11, 4], [-30, "#7FA59A", 9, 3.5], [-26, "#9CB9A1", 6.5, 3], [-22, "#A9C48E", 3.6, 2.4]];
  const lipat = new THREE.LineBasicMaterial({ color: "#FFFFFF", transparent: true, opacity: 0.35, fog: true });
  lapis.forEach(([z, c, tinggi, lebarPuncak]) => {
    const pts = [[-50, -1]]; const puncak = [];
    for (let x = -50; x <= 50; x += lebarPuncak + r() * lebarPuncak) { const y = tinggi * (0.55 + r() * 0.5); pts.push([x, y]); puncak.push([x, y]); pts.push([x + lebarPuncak * 0.55, y * (0.35 + r() * 0.25)]); }
    pts.push([50, -1]);
    const tepi = m(sisi(pts.map(([x, y]) => [x, y + 0.22])), kertas("#F6F2E8", { dasar: true }), { pos: [0, 0, z - 0.05], cast: false, receive: false });
    const gn = m(sisi(pts), kertas(c, { dasar: true }), { pos: [0, 0, z], cast: false, receive: false });
    const ls = []; puncak.forEach(([x, y]) => ls.push(x, y, z + 0.02, x + (r() - 0.5) * 1.5, -0.5, z + 0.02));
    const lg = new THREE.BufferGeometry(); lg.setAttribute("position", new THREE.Float32BufferAttribute(ls, 3));
    scene.add(tepi, gn, new THREE.LineSegments(lg, lipat));
  });
  for (let i = 0; i < 5; i++) {
    const w = 8 + r() * 8, x = -24 + i * 11 + r() * 4, y = 13 + r() * 5;
    const s = new THREE.Shape(); s.moveTo(x, y); s.lineTo(x + w, y); s.absarc(x + w, y + 0.6, 0.6, -Math.PI / 2, Math.PI / 2); s.lineTo(x, y + 1.2); s.absarc(x, y + 0.6, 0.6, Math.PI / 2, Math.PI * 1.5);
    scene.add(m(new THREE.ShapeGeometry(s), kertas("#F4F1E8", { dasar: true }), { pos: [0, 0, -36], cast: false, receive: false }));
  }
}

// Garis tengah sungai berkelok (x menurut z).
const sungaiX = (z) => Math.sin((2 - z) * 0.32) * 0.75;
export function setup(ctx) {
  const S = panggung(ctx, { preset: "siang", fov: 42, ubah: { bg: P.langit, fog: [P.langit, 24, 70], sun: ["#FFF1DC", 2.2, [7, 11, 6]] }, bayangLuas: 16, bayangLembut: 6 });
  const { scene, camera } = S;
  scene.add(kotak(80, 0.1, 80, kertas(P.tanah), { pos: [0, -0.05, -10], cast: false }));
  // sungai pita kertas biru berkelok + tepi krem + garis riak putih
  const pita = (lebar, y, mat, z0 = 3, n = 40) => { const jp = [], uv = []; for (let i = 0; i < n; i++) { const za = z0 - i * 0.45, zb = za - 0.45, xa = sungaiX(za), xb = sungaiX(zb); const q = [[xa - lebar, za], [xa + lebar, za], [xb - lebar, zb], [xb + lebar, zb]]; [[0, 2, 1], [1, 2, 3]].forEach((tr) => tr.forEach((k) => { jp.push(q[k][0], y, q[k][1]); uv.push(q[k][0] * 0.4, q[k][1] * 0.4); })); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(jp, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return m(g, mat, { cast: false }); };
  scene.add(pita(1.05, 0.006, kertas(P.jalan)), pita(0.8, 0.012, kertas("#7FAFD0")));
  const riak = new THREE.Group(); for (let i = 0; i < 26; i++) { const z = 2.6 - i * 0.68, x = sungaiX(z) + (((i * 37) % 9) - 4) * 0.12; const p = kotak(0.32, 0.004, 0.03, kertas("#E9F3F8"), { pos: [x, 0.02, z], rot: [0, ((i % 3) - 1) * 0.2, 0], cast: false }); p.userData.tanpaGaris = true; riak.add(p); } scene.add(riak);
  latar(scene);
  // jembatan kayu lipat
  const zj = -4.6, jb = new THREE.Group(); jb.position.set(sungaiX(zj), 0, zj); jb.rotation.y = 0.25;
  jb.add(kotak(2.6, 0.08, 0.6, kertas("#B07A4E"), { pos: [0, 0.42, 0] }), ...[-1, 1].map((sz) => kotak(2.6, 0.05, 0.05, kertas("#8A5A3C"), { pos: [0, 0.7, sz * 0.28] })));
  for (let k = 0; k < 6; k++) for (const sz of [-1, 1]) jb.add(kotak(0.05, 0.3, 0.05, kertas("#8A5A3C"), { pos: [-1.2 + k * 0.48, 0.56, sz * 0.28] }));
  for (const sx of [-1.1, 1.1]) jb.add(kotak(0.12, 0.42, 0.5, kertas("#9C9488"), { pos: [sx, 0.21, 0] }));
  scene.add(lipatan(jb));
  const r = rng(18);
  const atap = [P.kuning, P.merah, P.biru, P.ungu, "#E58A5A"], dd = [P.dinding, "#E6E1D6", "#D3DCE2", "#E9DCCB"];
  for (let i = 0; i < 6; i++) for (const sx of [-1, 1]) {
    const z = -1.4 - i * 2.4 + (sx > 0 ? 1.1 : 0); if (i === 5 && sx < 0) continue;
    const x = sungaiX(z) + sx * (2.0 + r() * 0.5);
    const rm = i >= 2 && i <= 3 ? kios([P.merah, P.biru, "#4FA39A"][(i + (sx > 0 ? 1 : 0)) % 3]) : rumahLipat({ w: 1.2 + r() * 0.5, d: 1.1 + r() * 0.3, t: 0.9 + r() * 0.4, dinding: dd[(i + sx) & 3], atap: atap[(i * 2 + (sx > 0 ? 1 : 0)) % 5], cerobong: r() < 0.4 });
    rm.position.set(x, 0, z); rm.rotation.y = -sx * (Math.PI / 2) * 0.95 + (r() - 0.5) * 0.2; scene.add(rm);
  }
  // rumah Nenek (atap merah, cerobong) di tepi kiri hilir
  const zn = -13.3, rn = rumahLipat({ w: 1.6, d: 1.3, t: 1.1, dinding: "#F1E7D2", atap: P.merah, cerobong: true }); rn.position.set(sungaiX(zn) - 2.4, 0, zn - 0.4); rn.rotation.y = (Math.PI / 2) * 0.9; scene.add(rn);
  for (let i = 0; i < 26; i++) {
    const sx = r() < 0.5 ? -1 : 1, z = 1 - r() * 18, x = sungaiX(z) + sx * (3.4 + r() * 5);
    const p = r() < 0.7 ? cemara(0.8 + r() * 0.6) : pohonKipas(0.9 + r() * 0.4); p.position.set(x, 0, z); p.rotation.y = r() * 0.6 - 0.3; scene.add(p);
  }
  for (const [x, z, s] of [[-2.0, 1.6, 1.1], [2.3, 0.2, 0.9], [-2.6, -1.0, 1.3]]) { const p = x > 0 ? pohonKipas(s) : cemara(s); p.position.set(x, 0, z); scene.add(p); }
  // tokoh: anak di tepi kiri hulu, Nenek di tepi kiri hilir
  const za = 1.0, anak = orangKertas({ baju: "#E9B949", rambut: "#4A3226", gaya: "bob" }); anak.position.set(sungaiX(za) - 1.05, 0, za); anak.rotation.y = 1.0; scene.add(anak);
  const nenek = orangKertas({ baju: P.ungu, rambut: "#D8D4CC", gaya: "sanggul", celana: "#6B5A7A", sepatu: "#5A4636", tua: true }); nenek.position.set(sungaiX(zn) - 1.15, 0, zn); nenek.rotation.y = 0.9; scene.add(nenek);
  const ph = perahu(); ph.scale.setScalar(0.42); scene.add(ph);
  const cincin = [0, 1].map(() => { const c = m(new THREE.RingGeometry(0.2, 0.235, 24), new THREE.MeshBasicMaterial({ color: "#F4FAFC", transparent: true, opacity: 0.8 }), { rot: [-Math.PI / 2, 0, 0], cast: false }); scene.add(c); return c; });
  const kam = jalurKamera(ctx.A, STASIUN, { transisi: 1.0, dorong: 0.08 });
  const lepas = ctx.A[1] ? ctx.A[1].t0 : 2.6, zAkhir = zn + 0.25, mulus = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
  const pHanyut = ctx.A.find((a) => a.stasiun === "hanyut");
  ctx.render = (t) => {
    // anak: membungkuk menaruh perahu, lalu melambai
    const lk = anak.userData.lenganK, ln = anak.userData.lenganN, turun = mulus((t - lepas + 0.9) / 0.8);
    lk.rotation.x = ln.rotation.x = t < lepas ? -1.0 - turun * 0.3 : -0.2; anak.rotation.x = t < lepas ? turun * 0.25 : 0;
    if (t >= lepas) { ln.rotation.x = 0; ln.rotation.z = 2.5 + Math.sin(t * 8) * 0.25; } else ln.rotation.z = 0.28;
    anak.userData.kepala.rotation.y = Math.sin(t * 1.5) * 0.12;
    // perahu: di tangan → air → hanyut ke rumah Nenek
    let px, py, pz;
    if (t < lepas) { anak.updateMatrixWorld(true); [px, py, pz] = new THREE.Vector3(0.12, -0.45, 0.25).applyMatrix4(lk.matrixWorld).toArray(); py = Math.max(0.03, py - turun * 0.2); }
    else { const k = mulus((t - lepas) / (ctx.total - lepas - 0.8)); pz = za - 0.1 - k * (za - 0.1 - zAkhir); px = sungaiX(pz) - (1 - Math.min(1, (t - lepas) / 0.8)) * 0.6 + Math.sin(t * 1.3) * 0.08; py = 0.03 + Math.sin(t * 3) * 0.015; }
    ph.position.set(px, py, pz); ph.rotation.set(Math.sin(t * 2.2) * 0.06, Math.PI / 2 + Math.atan(Math.cos((2 - pz) * 0.32) * 0.24) + Math.sin(t * 1.1) * 0.12, Math.sin(t * 2.7) * 0.08);
    cincin.forEach((c, i) => { const f = (t * 0.7 + i * 0.5) % 1; c.visible = t >= lepas; c.position.set(px, 0.02, pz); c.scale.setScalar(0.6 + f * 2.2); c.material.opacity = 0.7 * (1 - f); });
    // Nenek melambai ketika perahu sampai
    const sampai = mulus((t - (ctx.total - 2.4)) / 0.5); nenek.userData.lenganN.rotation.z = 0.28 + sampai * (2.2 + Math.sin(t * 7) * 0.25); nenek.userData.kepala.rotation.x = 0.15;
    // kamera: stasiun; selama adegan hanyut mengikuti perahu dari belakang-atas
    const c = new THREE.Vector3(...kam.kam(t)), l = new THREE.Vector3(...kam.lihat(t));
    if (pHanyut) { const w = mulus((t - pHanyut.t0 - 0.1) / 0.6) * (1 - mulus((t - pHanyut.t1 + 0.2) / 0.8)); if (w > 0) { const pv = new THREE.Vector3(px, py, pz); c.lerp(pv.clone().add(new THREE.Vector3(0.7, 1.05, 2.3)), w); l.lerp(pv.clone().add(new THREE.Vector3(-0.1, 0.1, -1.4)), w); } }
    camera.position.copy(c); camera.lookAt(l);
    S.gambar();
  };
  ctx.label = ctx.lapis("label", 50);
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:${a.teksY || 230}px;left:50%;transform:translateX(-50%) rotate(-2deg);white-space:nowrap;background:#FBF8F1;border:3px solid #3A342C;border-radius:4px;padding:14px 30px;font:600 46px Rubik;color:#2A2620;box-shadow:6px 8px 0 rgba(42,38,32,.25)` }, ctx.label);
  ctx.tl.fromTo(b, { opacity: 0, rotationX: -90 }, { opacity: 1, rotationX: 0, duration: 0.45, ease: "back.out(1.6)", immediateRender: false }, a.t0 + 0.1);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "muncul" });
}
export const adegan = { default() {} };

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { stasiun: "anak", teks: "Perahu kertas buat Nenek", dur: 2.8 },
    { stasiun: "hanyut", teks: "Hanyut lewat jembatan...", dur: 3.0 },
    { stasiun: "pasar", teks: "...melewati kampung...", dur: 2.6 },
    { stasiun: "nenek", teks: "Sampai juga di rumah Nenek.", dur: 3.0 },
  ],
};
