// 29 · Survival Kotak — game sandbox blok berpiksel (Three.js): kubus bersudut tajam bertekstur piksel 16×16 (NearestFilter,
// digambar kode), sungai lebar, rumpun bambu, rumah panggung beratap sirap; sudut orang pertama dengan lengan kotak memukul blok
// (retak bertahap → pecah jadi item kecil berputar yang terbang ke hotbar), hotbar 6 slot berangka, item terbang menyusun rakit,
// menyeberang saat senja, lampu rumah menyala. Teks Silkscreen putih berbayang piksel + kata kuning.
// Desain sendiri: tanpa nama/logo/tokoh/tekstur game mana pun (tokoh bercaping, alam sungai Indonesia).
import { h, kata, rng, clamp, smooth } from "../lib/core.js";
import { panggung, THREE, jalurKamera, teksturKanvas } from "../lib/tiga.js";

export const info = {
  nama: "Survival Kotak",
  palet: { rumput: "#5FAE3E", tanah: "#8A5A34", pasir: "#E6D28C", air: "#3C8FD8", bambu: "#7DBA45", papan: "#B98A52", atap: "#8E3B2A", kulit: "#D9A06E", baju: "#E2722E", kuning: "#FFD84A", gelap: "#1B1F26" },
  font: ["Silkscreen (teks 62px + HUD)"],
  catatan: "Adegan bawaan dipilih lewat a.stasiun: luas | tambang (orang pertama memukul 3 blok bambu → 12 item) | rakit (item terbang menyusun rakit) | seberang (rakit menyeberang, senja) | tiba (naik ke tepi, lampu rumah menyala). tokohKotak() → {g, kepala, tL, tR, kL, kR}.",
};
const P = info.palet;
export const STASIUN = {
  luas: { kamera: [-10.6, 4.8, 2.6], lihat: [4, 3.1, -0.6] },
  tambang: { kamera: [-5.45, 3.98, 1.05], lihat: [-7, 5, -1] },
  rakit: { kamera: [-4.0, 5.2, 9.6], lihat: [-4.4, 2.5, 1.2] },
  seberang: { kamera: [0, 7, 13.5], lihat: [0, 2.2, 1.2] },
  tiba: { kamera: [3.4, 5.8, 13.4], lihat: [7.8, 4.4, 1.4] },
};
const SG = 4; // air sungai di |x| <= SG
const SARI = [-5.5, 2.5, 1.2]; // posisi tokoh di tepi kiri
const RX0 = -3.3, RX1 = 3.3, RZ = 1.2; // rakit: x awal/akhir, z
const T = [-7, -1]; // kolom bambu yang ditambang (y = 5, 4, 3)

// ---------- tekstur piksel ----------
function px(gbr, n = 16, seed = 1) {
  const r = rng(seed);
  const t = teksturKanvas(n, n, (c, w, hh) => gbr(c, w, hh, r));
  t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false;
  return t;
}
const acak = (c, r, warna, x0 = 0, y0 = 0, w = 16, hh = 16) => { for (let y = y0; y < y0 + hh; y++) for (let x = x0; x < x0 + w; x++) { c.fillStyle = warna[Math.floor(r() * warna.length)]; c.fillRect(x, y, 1, 1); } };
const mat = (map, o = {}) => new THREE.MeshStandardMaterial({ map, roughness: 0.95, metalness: 0, ...o });
const W = {
  rumput: ["#5FAE3E", "#6BBB47", "#539E36", "#74C24E"], tanah: ["#8A5A34", "#7A4E2C", "#9A6A3E", "#6E4426"],
  pasir: ["#E6D28C", "#D9C47E", "#EEDC9A", "#DCCB86"], daun: ["#3F8A2E", "#4C9A36", "#357A28", "#58A83E"],
  kulit: ["#D9A06E", "#CF9562", "#E0AA78"], rambut: ["#2A1A12", "#22150E", "#33201A"],
};
// Ikon piksel 16×16 untuk hotbar (data URL).
const ikon = (gbr) => { const c = document.createElement("canvas"); c.width = c.height = 16; gbr(c.getContext("2d")); return c.toDataURL(); };

function bahan() {
  const tanah = mat(px((c, w, hh, r) => acak(c, r, W.tanah), 16, 2));
  const atasR = mat(px((c, w, hh, r) => acak(c, r, W.rumput), 16, 3));
  const sisiR = mat(px((c, w, hh, r) => { acak(c, r, W.tanah); acak(c, r, W.rumput, 0, 0, 16, 3); for (let x = 0; x < 16; x++) if (r() < 0.5) { c.fillStyle = W.rumput[2]; c.fillRect(x, 3, 1, 1 + Math.floor(r() * 2)); } }, 16, 4));
  const pasir = mat(px((c, w, hh, r) => acak(c, r, W.pasir), 16, 5));
  const daun = mat(px((c, w, hh, r) => { acak(c, r, W.daun); for (let i = 0; i < 10; i++) { c.fillStyle = "#2C6420"; c.fillRect(Math.floor(r() * 16), Math.floor(r() * 16), 1, 1); } }, 16, 6));
  const sisiB = mat(px((c, w, hh, r) => { for (let x = 0; x < 16; x++) { c.fillStyle = x < 3 || x > 12 ? "#5E9A32" : x < 6 ? "#8CC954" : "#7DBA45"; c.fillRect(x, 0, 1, 16); } c.fillStyle = "#4E8A2C"; c.fillRect(0, 4, 16, 1); c.fillRect(0, 12, 16, 1); c.fillStyle = "#B7DE7E"; c.fillRect(4, 5, 1, 6); }, 16, 7));
  const ujungB = mat(px((c) => { c.fillStyle = "#5E9A32"; c.fillRect(0, 0, 16, 16); c.fillStyle = "#D8E6A0"; c.fillRect(3, 3, 10, 10); c.fillStyle = "#9AB868"; c.fillRect(6, 6, 4, 4); }, 16, 8));
  const sisiK = mat(px((c, w, hh, r) => { for (let x = 0; x < 16; x++) { c.fillStyle = ["#6B4428", "#5A381F", "#7A5030"][Math.floor(r() * 3)]; c.fillRect(x, 0, 1, 16); } for (let i = 0; i < 8; i++) { c.fillStyle = "#4A2E18"; c.fillRect(Math.floor(r() * 16), Math.floor(r() * 16), 1, 2); } }, 16, 9));
  const ujungK = mat(px((c) => { c.fillStyle = "#6B4428"; c.fillRect(0, 0, 16, 16); c.fillStyle = "#C9A06A"; c.fillRect(2, 2, 12, 12); c.fillStyle = "#A9804E"; c.fillRect(5, 5, 6, 6); c.fillStyle = "#C9A06A"; c.fillRect(7, 7, 2, 2); }, 16, 10));
  const papan = mat(px((c, w, hh, r) => { for (let y = 0; y < 16; y += 4) { acak(c, r, ["#B98A52", "#A97A44", "#C99A5E"], 0, y, 16, 3); c.fillStyle = "#6E4A28"; c.fillRect(0, y + 3, 16, 1); c.fillRect((y * 5) % 16, y, 1, 3); } }, 16, 11));
  const atap = mat(px((c, w, hh, r) => { for (let y = 0; y < 16; y += 4) for (let x = (y / 4) % 2 ? -2 : 0; x < 16; x += 4) { acak(c, r, ["#8E3B2A", "#7E3222", "#9E4632"], Math.max(0, x), y, Math.min(4, 16 - Math.max(0, x)), 3); c.fillStyle = "#5A2016"; c.fillRect(0, y + 3, 16, 1); c.fillRect(Math.max(0, x + 3), y, 1, 3); } }, 16, 12));
  const airT = px((c, w, hh, r) => { acak(c, r, ["#3C8FD8", "#3584CC", "#4598DE"]); for (let i = 0; i < 6; i++) { c.fillStyle = "#8CC8F2"; c.fillRect(Math.floor(r() * 12), Math.floor(r() * 16), 3 + Math.floor(r() * 3), 1); } }, 16, 13);
  airT.wrapS = airT.wrapT = THREE.RepeatWrapping;
  const air = mat(airT, { transparent: true, opacity: 0.8, roughness: 0.4 });
  return {
    M: { rumput: [sisiR, sisiR, atasR, tanah, sisiR, sisiR], tanah, pasir, daun, bambu: [sisiB, sisiB, ujungB, ujungB, sisiB, sisiB], kayu: [sisiK, sisiK, ujungK, ujungK, sisiK, sisiK], papan, atap, air },
    airT, sisiB, ujungB,
  };
}
// Kumpulan blok [x,y,z,jenis] → InstancedMesh per jenis (kubus 1 m).
function bangun(daftar, M) {
  const g = new THREE.Group(), per = {}, geo = new THREE.BoxGeometry(1, 1, 1), d = new THREE.Object3D();
  for (const [x, y, z, j] of daftar) (per[j] ||= []).push([x, y, z]);
  for (const [j, list] of Object.entries(per)) {
    const im = new THREE.InstancedMesh(geo, M[j], list.length);
    im.castShadow = j !== "air"; im.receiveShadow = true;
    list.forEach(([x, y, z], i) => { d.position.set(x, y, z); d.updateMatrix(); im.setMatrixAt(i, d.matrix); });
    g.add(im);
  }
  return g;
}

// Tokoh kotak bercaping: kepala kubus berwajah piksel, kaos oranye bergaris, celana biru; lengan & kaki berengsel di atas.
export function tokohKotak() {
  const g = new THREE.Group();
  const kulit = mat(px((c, w, hh, r) => acak(c, r, W.kulit, 0, 0, 8, 8), 8, 20));
  const sisiKep = mat(px((c, w, hh, r) => { acak(c, r, W.kulit, 0, 0, 8, 8); acak(c, r, W.rambut, 0, 0, 8, 3); acak(c, r, W.rambut, 0, 3, 3, 2); }, 8, 21));
  const blkKep = mat(px((c, w, hh, r) => acak(c, r, W.rambut, 0, 0, 8, 8), 8, 22));
  const muka = mat(px((c, w, hh, r) => { acak(c, r, W.kulit, 0, 0, 8, 8); acak(c, r, W.rambut, 0, 0, 8, 2); c.fillStyle = "#22150E"; c.fillRect(0, 2, 1, 2); c.fillRect(7, 2, 1, 2); c.fillStyle = "#FFFFFF"; c.fillRect(1, 4, 2, 1); c.fillRect(5, 4, 2, 1); c.fillStyle = "#3A2416"; c.fillRect(2, 4, 1, 1); c.fillRect(5, 4, 1, 1); c.fillStyle = "#C98458"; c.fillRect(3, 5, 2, 1); c.fillStyle = "#9E3E30"; c.fillRect(3, 6, 2, 1); }, 8, 23));
  const baju = mat(px((c, w, hh, r) => { acak(c, r, ["#E2722E", "#D8682A", "#EA7E38"], 0, 0, 8, 8); c.fillStyle = P.kuning; c.fillRect(0, 3, 8, 1); }, 8, 24));
  const celana = mat(px((c, w, hh, r) => { acak(c, r, ["#2F4A7A", "#294370", "#36528A"], 0, 0, 8, 8); c.fillStyle = "#3A2A1E"; c.fillRect(0, 6, 8, 2); }, 8, 25));
  const anyam = mat(px((c) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.fillStyle = (x + y) % 2 ? "#D8B46A" : "#C49A50"; c.fillRect(x, y, 1, 1); } }, 8, 26));
  const kotak = (w, hh, d, m, pos) => { const x = new THREE.Mesh(new THREE.BoxGeometry(w, hh, d), m); x.position.set(...pos); x.castShadow = x.receiveShadow = true; return x; };
  const sendi = (pos, isi) => { const p = new THREE.Group(); p.position.set(...pos); isi.forEach((x) => p.add(x)); g.add(p); return p; };
  const kL = sendi([-0.19, 0.75, 0], [kotak(0.36, 0.75, 0.4, celana, [0, -0.375, 0])]);
  const kR = sendi([0.19, 0.75, 0], [kotak(0.36, 0.75, 0.4, celana, [0, -0.375, 0])]);
  g.add(kotak(0.76, 0.75, 0.42, baju, [0, 1.125, 0]));
  const lengan = (s) => sendi([s * 0.56, 1.46, 0], [kotak(0.34, 0.4, 0.38, baju, [0, -0.17, 0]), kotak(0.32, 0.36, 0.36, kulit, [0, -0.55, 0])]);
  const tL = lengan(-1), tR = lengan(1);
  const kepala = new THREE.Group(); kepala.position.y = 1.5; g.add(kepala);
  const kp = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.8), [sisiKep, sisiKep, blkKep, kulit, muka, blkKep]);
  kp.position.y = 0.4; kp.castShadow = true; kepala.add(kp);
  kepala.add(kotak(1.15, 0.1, 1.15, anyam, [0, 0.85, 0]), kotak(0.75, 0.12, 0.75, anyam, [0, 0.96, 0]), kotak(0.38, 0.12, 0.38, anyam, [0, 1.08, 0]));
  return { g, kepala, tL, tR, kL, kR, baju, kulit };
}

export function setup(ctx) {
  const S = panggung(ctx, { preset: "siang", fov: 44, ubah: { fog: ["#CDEBFA", 26, 62], hemi: ["#EAF6FF", "#7A9A5A", 1.05], sun: ["#FFF1D6", 2.6, [9, 18, 11]] }, bayangLuas: 18 });
  const { scene, camera } = S;
  // langit = bola besar mengikuti kamera; langit senja memudar di atas langit siang
  const langit = (warna, o) => { const tx = teksturKanvas(16, 512, (c, w, hh) => { const gr = c.createLinearGradient(0, 0, 0, hh); warna.forEach(([k, w2]) => gr.addColorStop(k, w2)); c.fillStyle = gr; c.fillRect(0, 0, w, hh); }); const s = new THREE.Mesh(new THREE.SphereGeometry(80, 24, 16), new THREE.MeshBasicMaterial({ map: tx, side: THREE.BackSide, fog: false, depthWrite: false, transparent: true, opacity: o })); s.renderOrder = -2 + o; scene.add(s); return s; };
  const langitSiang = langit([[0, "#4E9FE8"], [0.5, "#9FD3F6"], [0.62, "#E4F4FC"], [1, "#E4F4FC"]], 1), langitSenja = langit([[0, "#3E4F9A"], [0.45, "#E58A6A"], [0.6, "#FFD08A"], [1, "#FFD08A"]], 0);
  const kabutSiang = new THREE.Color("#CDEBFA"), kabutSenja = new THREE.Color("#F0B08A");
  const { M, airT, sisiB, ujungB } = bahan();
  const r = rng(29), B = [];
  // medan: dua tepi rumput, pinggir pasir, sungai berdasar pasir
  for (let x = -24; x < 24; x++) for (let z = -20; z < 20; z++) {
    const ax = Math.abs(x);
    if (ax <= SG) { B.push([x, 0, z, "pasir"], [x, 1, z, "air"]); continue; }
    const t = 2 + (ax > 14 && Math.sin(x * 0.7) + Math.cos(z * 0.5) > 0.9 ? 1 : 0);
    for (let y = 0; y <= t; y++) B.push([x, y, z, y === t && ax > SG + 2 ? "rumput" : ax <= SG + 2 ? "pasir" : "tanah"]);
  }
  // rumpun bambu di tepi kiri (kolom T ditambang terpisah)
  [[-9, -3, 6], [-8, -6, 7], [-11, -2, 6], [-10, -5, 5], [-13, -4, 6], [-9, -9, 6], [-12, -8, 7], [-15, 4, 6], [-11, -11, 5], [-8, 5, 6]].forEach(([x, z, n]) => {
    for (let y = 3; y < 3 + n; y++) B.push([x, y, z, "bambu"]);
    const p = 2 + n;
    [[1, 0], [-1, 0], [0, 1], [0, -1], [0, 0]].forEach(([a, c]) => B.push([x + a, p + (a || c ? 0 : 1), z + c, "daun"]));
  });
  // pohon di tepi kanan
  [[16, -5], [14, 7], [19, 2], [-17, 9], [-16, -11]].forEach(([x, z]) => {
    for (let y = 3; y < 7; y++) B.push([x, y, z, "kayu"]);
    for (let a = -2; a <= 2; a++) for (let c = -2; c <= 2; c++) for (let y = 6; y < 8; y++) if (Math.abs(a) + Math.abs(c) < 4 && !(a === 0 && c === 0 && y === 6)) B.push([x + a, y, z + c, "daun"]);
    B.push([x, 8, z, "daun"]);
  });
  // rumah panggung: tiang, lantai, dinding papan (pintu menghadap sungai, jendela menghadap kamera), atap sirap berundak
  [[8, -2], [12, -2], [8, 2], [12, 2]].forEach(([x, z]) => B.push([x, 3, z, "kayu"], [x, 4, z, "kayu"]));
  for (let x = 8; x <= 12; x++) for (let z = -2; z <= 2; z++) {
    B.push([x, 5, z, "papan"]);
    const tepi = x === 8 || x === 12 || z === -2 || z === 2; if (!tepi) continue;
    for (let y = 6; y <= 7; y++) { if (x === 8 && z === 0) continue; if (z === 2 && x === 10) continue; B.push([x, y, z, "papan"]); }
  }
  [[8, 7, 13, -3, 3], [9, 8, 12, -2, 2], [10, 9, 11, -1, 1], [11, 10, 10, 0, 0]].forEach(([y, x0, x1, z0, z1]) => { for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) B.push([x, y, z, "atap"]); });
  scene.add(bangun(B, M));
  // tangga bambu ke pintu
  const tangga = new THREE.Group();
  [-0.4, 0.4].forEach((z) => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.14, 3.2, 0.14), M.kayu); s.position.set(0, 0, z); tangga.add(s); });
  for (let i = 0; i < 5; i++) { const a = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.8), M.papan); a.position.set(0, -1.2 + i * 0.6, 0); tangga.add(a); }
  tangga.position.set(7.1, 4.1, 0); tangga.rotation.z = -0.35; scene.add(tangga);
  const kaca = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.9, 0.1), new THREE.MeshStandardMaterial({ color: "#2A2A33", emissive: "#FF9F2E", emissiveIntensity: 0 }));
  kaca.position.set(10, 6.5, 2.45); scene.add(kaca);
  [[0.1, 1.9, 0], [0.9, 0.1, 0]].forEach(([w, hh]) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, hh, 0.14), M.kayu); b.position.set(10, 6.5, 2.48); scene.add(b); });
  const lampu = new THREE.PointLight("#FFC861", 0, 9, 1.4); lampu.position.set(10, 6.5, 3.3); scene.add(lampu);
  // awan kotak pipih
  const awan = [...Array(7)].map((_, i) => { const a = new THREE.Group(), mw = new THREE.MeshStandardMaterial({ color: "#FFFFFF", transparent: true, opacity: 0.88, roughness: 1 }); for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(new THREE.BoxGeometry(3 + r() * 3, 1, 2 + r() * 2), mw); b.position.set(k * 2 - 3, 0, (r() - 0.5) * 2); a.add(b); } a.userData = { x: -30 + i * 10 + r() * 4, y: 17 + r() * 4, z: -22 + r() * 20 }; scene.add(a); return a; });
  // kolom bambu target: 3 blok terpisah + lapisan retak
  const targ = [5, 4, 3].map((y) => { const b = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), M.bambu); b.position.set(T[0], y, T[1]); b.castShadow = b.receiveShadow = true; scene.add(b); return b; });
  const retak = [...Array(5)].map((_, k) => px((c, w, hh, rr) => { c.clearRect(0, 0, 16, 16); c.fillStyle = "rgba(30,40,22,.75)"; for (let b = 0; b < (k + 1) * 2; b++) { const a = b * 2.4 + rr() * 0.6; let x = 7.5 + Math.cos(a) * 1.5, y = 7.5 + Math.sin(a) * 1.5; for (let i = 0; i < 4 + k; i++) { c.fillRect(Math.round(x), Math.round(y), 1, 1); x += Math.cos(a) + (rr() - 0.5) * 0.8; y += Math.sin(a) + (rr() - 0.5) * 0.8; } } }, 16, 50));
  const lapRetak = new THREE.Mesh(new THREE.BoxGeometry(1.02, 1.02, 1.02), new THREE.MeshBasicMaterial({ map: retak[0], transparent: true, depthWrite: false }));
  lapRetak.visible = false; scene.add(lapRetak);
  // item kecil (bambu) yang lepas saat blok pecah
  const item = [...Array(12)].map(() => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.24), [sisiB, sisiB, ujungB, ujungB, sisiB, sisiB]); b.visible = false; scene.add(b); return b; });
  // batang rakit (4 batang bambu memanjang z)
  const batang = [...Array(4)].map(() => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.36, 2.6), M.bambu); b.castShadow = true; b.visible = false; scene.add(b); return b; });
  // tokoh + lengan orang pertama (menempel di kamera)
  const sari = tokohKotak(); sari.g.scale.setScalar(0.75); scene.add(sari.g);
  scene.add(camera);
  const fp = new THREE.Group();
  const lgn = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.34), sari.baju), tgn = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.19, 0.4), sari.kulit);
  lgn.position.z = 0.12; tgn.position.z = -0.24; fp.add(lgn, tgn);
  fp.position.set(0.14, -0.13, -0.28); fp.scale.setScalar(0.55); camera.add(fp); fp.visible = false;

  // jadwal dari adegan
  const cari = (s) => ctx.A.find((x) => x.stasiun === s);
  const aT = cari("tambang"), aR = cari("rakit"), aS = cari("seberang"), aB = cari("tiba");
  const m0 = aT ? aT.t0 + 1.15 : 99; // mulai menambang
  const pecah = [0, 1, 2].map((k) => m0 + 0.78 + k * 0.98); // waktu tiap blok pecah
  const tiba = (k) => pecah[k] + 0.6; // item sampai di hotbar
  const tr = (i) => (aR ? aR.t0 + 0.95 + i * 0.36 : 99); // batang ke-i mulai terbang
  const tLompat = aR ? aR.t0 + 2.55 : 99;
  const rx = (t) => (aS ? RX0 + (RX1 - RX0) * smooth((t - aS.t0 - 0.25) / (aS.dur - 0.35)) : RX0);

  // HUD hotbar
  const hud = h("div", { style: `position:absolute;left:50%;bottom:170px;transform:translateX(-50%);display:flex;gap:8px;padding:10px;background:rgba(27,31,38,.62);border:4px solid ${P.gelap};opacity:0` }, ctx.lapis("hud", 55));
  const slot = [...Array(6)].map((_, i) => h("div", { style: `position:relative;width:116px;height:116px;background:rgba(255,255,255,.14);border:5px solid #8C939E;box-sizing:border-box` }, hud));
  const iBambu = ikon((c) => { c.fillStyle = "#4E8A2C"; for (let i = 0; i < 12; i++) c.fillRect(2 + i, 13 - i, 2, 2); c.fillStyle = "#8CC954"; for (let i = 0; i < 12; i++) c.fillRect(3 + i, 13 - i, 1, 1); c.fillStyle = "#2C5A18"; c.fillRect(6, 9, 2, 2); c.fillRect(10, 5, 2, 2); });
  const iRakit = ikon((c) => { for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? "#6AA83A" : "#7DBA45"; c.fillRect(2, 3 + i * 3, 12, 2); c.fillStyle = "#4E8A2C"; c.fillRect(2, 5 + i * 3, 12, 1); } c.fillStyle = "#8A5A34"; c.fillRect(4, 3, 1, 11); c.fillRect(11, 3, 1, 11); });
  const isi = (s, src) => { const im = h("img", { src, style: "position:absolute;inset:16px;width:74px;height:74px;image-rendering:pixelated;opacity:0" }, s); const n = h("div", { style: `position:absolute;right:6px;bottom:0;font:400 34px Silkscreen;color:#fff;text-shadow:3px 3px 0 ${P.gelap}` }, s); return { im, n }; };
  const s1 = isi(slot[0], iBambu), s2 = isi(slot[1], iRakit);
  const tHud0 = aT ? aT.t0 + 0.9 : 99, tHud1 = aR ? aR.t1 : -1;

  const kam = jalurKamera(ctx.A, STASIUN);
  const v = new THREE.Vector3();
  ctx.render = (t) => {
    const lihat = kam.lihat(t);
    const ck = kam.kam(t);
    // menyeberang: kamera ikut menggeser mengikuti rakit
    if (aS && t > aS.t0 && t < aS.t1) { const w = smooth((t - aS.t0) / 1.1), o = rx(t) * w * 0.85; ck[0] += o; lihat[0] += o; }
    camera.position.set(...ck);
    // orang pertama: bidikan turun ke blok yang sedang dipukul
    if (aT && t > aT.t0 + 0.9 && t < aT.t1) { const k = t < pecah[0] + 0.1 ? 0 : t < pecah[1] + 0.1 ? 1 : 2, ay = 5 - k + (k > 0 ? (1 - smooth((t - pecah[k - 1] - 0.1) / 0.25)) : 0); lihat[0] = T[0]; lihat[1] = ay - 0.05; lihat[2] = T[1]; }
    camera.lookAt(...lihat);
    // blok target, retak, item
    let nb = 0;
    targ.forEach((b, k) => (b.visible = t < pecah[k]));
    const k = pecah.findIndex((p) => t < p);
    const mulai = k >= 0 ? (k === 0 ? m0 : pecah[k - 1] + 0.2) : 99;
    const u = k >= 0 ? (t - mulai) / (pecah[k] - mulai) : -1;
    lapRetak.visible = u > 0 && u < 1;
    if (lapRetak.visible) { lapRetak.material.map = retak[Math.min(4, Math.floor(u * 5))]; lapRetak.position.set(T[0], 5 - k, T[1]); }
    item.forEach((it, i) => {
      const b = Math.floor(i / 4), tb = pecah[b], q = (t - tb) / 0.6;
      it.visible = q > 0 && q < 1;
      if (!it.visible) return;
      const asal = [T[0] + ((i % 2) - 0.5) * 0.3, 5 - b, T[1] + ((i % 4 < 2 ? 0 : 1) - 0.5) * 0.3];
      if (q < 0.4) { const w = q / 0.4; it.position.set(asal[0] + w * 0.2, asal[1] + Math.sin(w * Math.PI) * 0.35, asal[2]); }
      else { const w = smooth((q - 0.4) / 0.6); v.set(0, -0.75, -1.8).applyQuaternion(camera.quaternion).add(camera.position); it.position.set(asal[0] + 0.2 + (v.x - asal[0] - 0.2) * w, asal[1] + (v.y - asal[1]) * w, asal[2] + (v.z - asal[2]) * w); }
      it.scale.setScalar(1 - smooth((q - 0.4) / 0.6) * 0.6);
      it.rotation.set(t * 3 + i, t * 4 + i * 2, 0);
    });
    pecah.forEach((p, b) => { if (t >= tiba(b)) nb += 4; });
    // lengan orang pertama memukul
    fp.visible = !!aT && t > aT.t0 + 0.85 && t < aT.t1;
    const memukul = k >= 0 && t > mulai && t < pecah[k];
    fp.rotation.set(0.25 - (memukul ? Math.abs(Math.sin(t * 15)) * 0.8 : 0), 0.35, memukul ? -Math.abs(Math.sin(t * 15)) * 0.25 : 0);
    // rakit: batang terbang dari tangan → posisi, lalu bergerak menyeberang
    const x0 = rx(t), apung = Math.sin(t * 2.6) * 0.04;
    let dipasang = 0;
    batang.forEach((b, i) => {
      const q = (t - tr(i)) / 0.4, tuju = [x0 - 0.75 + i * 0.5, 1.62 + apung, RZ];
      b.visible = q > 0;
      if (!b.visible) return;
      if (q >= 1) dipasang++;
      const w = smooth(q), dari = [SARI[0] + 0.5, 3.6, SARI[2]];
      b.position.set(dari[0] + (tuju[0] - dari[0]) * w, dari[1] + (tuju[1] - dari[1]) * w + Math.sin(Math.min(1, q) * Math.PI) * 0.9, dari[2]);
      b.rotation.set(0, (1 - Math.min(1, q)) * 2.5, aS && t > aS.t0 ? Math.sin(t * 2.1) * 0.03 : 0);
    });
    // tokoh: menghadap sungai, berbalik ke bambu saat menambang, melompat ke rakit, ikut menyeberang, naik ke tepi kanan
    const sg = sari.g; let px_ = SARI[0], py = SARI[1], pz = SARI[2], hadap = Math.PI / 2, jalan = 0;
    sg.visible = !(aT && t > aT.t0 + 0.6 && t < aT.t1 + 0.05);
    if (aR && t > aR.t0 && t < tLompat) { hadap = Math.PI / 2; sari.tR.rotation.x = t > tr(0) - 0.1 && t < tr(3) + 0.3 ? -1.6 + Math.sin(t * 9) * 0.3 : 0; }
    if (t >= tLompat) {
      const q = clamp((t - tLompat) / 0.5);
      px_ = SARI[0] + (x0 - SARI[0]) * q; py = SARI[1] + (1.8 + apung - SARI[1]) * q + Math.sin(q * Math.PI) * 0.9;
      if (aB && t > aB.t0 + 0.25) {
        const q2 = clamp((t - aB.t0 - 0.25) / 0.45), q3 = clamp((t - aB.t0 - 0.75) / 1.6);
        px_ = RX1 + (5.6 - RX1) * q2 + (7.2 - 5.6) * q3; py = 1.8 + (2.5 - 1.8) * q2 + Math.sin(q2 * Math.PI) * 0.8; jalan = q3 > 0 && q3 < 1 ? t * 10 : 0;
      }
    }
    sg.position.set(px_, py, pz); sg.rotation.y = hadap;
    if (!(aR && t > aR.t0 && t < tLompat)) sari.tR.rotation.x = Math.sin(jalan) * 0.6 + (jalan ? 0 : Math.sin(t * 1.6) * 0.06);
    sari.tL.rotation.x = -Math.sin(jalan) * 0.6 - (jalan ? 0 : Math.sin(t * 1.6) * 0.06);
    sari.kL.rotation.x = Math.sin(jalan) * 0.6; sari.kR.rotation.x = -Math.sin(jalan) * 0.6;
    sari.kepala.rotation.y = aS && t > aS.t0 && t < aS.t1 ? Math.sin(t * 1.3) * 0.25 : 0;
    // air beriak (bergeser per piksel), awan, senja, lampu
    airT.offset.set(Math.floor(t * 6) / 16, Math.floor(t * 2) / 16);
    awan.forEach((a) => a.position.set(a.userData.x + t * 0.6, a.userData.y, a.userData.z));
    const senja = aS ? smooth((t - aS.t0) / (aS.dur + 1.2)) : 0;
    langitSiang.position.copy(camera.position); langitSenja.position.copy(camera.position); langitSenja.material.opacity = senja;
    S.sun.color.setRGB(1, 0.94 - senja * 0.3, 0.84 - senja * 0.45); S.sun.intensity = 2.6 - senja * 0.9; S.hemi.intensity = 1.05 - senja * 0.4;
    scene.fog.color.lerpColors(kabutSiang, kabutSenja, senja);
    const ny = aB ? smooth((t - aB.t0 - 1.0) / 0.25) : 0;
    kaca.material.emissiveIntensity = ny * 1.1; lampu.intensity = ny * 6;
    // HUD
    hud.style.opacity = t > tHud0 && t < tHud1 ? 1 : 0;
    const sisa = nb - 3 * dipasang;
    s1.im.style.opacity = sisa > 0 ? 1 : 0; s1.n.textContent = sisa > 1 ? sisa : "";
    s2.im.style.opacity = dipasang === 4 ? 1 : 0; s2.n.textContent = dipasang === 4 ? "1" : "";
    slot[0].style.borderColor = dipasang === 4 ? "#8C939E" : P.kuning; slot[1].style.borderColor = dipasang === 4 ? P.kuning : "#8C939E";
    S.gambar();
  };
  h("div", { style: `position:absolute;top:140px;left:60px;background:rgba(27,31,38,.7);border:3px solid #fff;padding:6px 16px;font:400 28px Silkscreen;color:#fff`, text: "▣ " + (ctx.N.merek || "MotionStyle") }, ctx.lapis("merek", 60));
  ctx.teksL = ctx.lapis("teks", 50);
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:${a.teksY || 250}px;left:60px;right:60px;text-align:${a.rata || "left"};font:400 62px/1.25 Silkscreen;color:#fff;text-shadow:5px 5px 0 ${P.gelap},-2px -2px 0 ${P.gelap},2px -2px 0 ${P.gelap},-2px 2px 0 ${P.gelap}` }, ctx.teksL);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "pop", sorot: P.kuning });
}
export const adegan = {
  default() {},
  cta(ctx, a, g) {
    const k = h("div", { style: `position:absolute;top:640px;left:70px;right:70px;text-align:center;font:400 66px/1.25 Silkscreen;color:#fff;text-shadow:5px 5px 0 ${P.gelap}`, html: `Mau bikin video<br>kayak gini?<div style="margin-top:28px;display:inline-block;background:${P.kuning};color:${P.gelap};border:5px solid ${P.gelap};padding:16px 30px;font:400 36px Silkscreen;text-shadow:none">Komen MAU, link aku kirim</div>` }, g);
    ctx.tl.fromTo(k, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.35, ease: "steps(5)", immediateRender: false }, a.t0 + 0.1);
  },
};

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { stasiun: "luas", teks: "Sari terjebak *di seberang sungai*.", dur: 3.0 },
    { stasiun: "tambang", teks: "Pukul bambunya *sampai patah*.", dur: 4.2 },
    { stasiun: "rakit", teks: "Dua belas batang *jadi rakit*.", dur: 3.4 },
    { stasiun: "seberang", teks: "Matahari turun, *dia menyeberang*.", dur: 3.0 },
    { stasiun: "tiba", teks: "Lampu rumah *sudah menyala*.", dur: 2.8 },
    { stasiun: "luas", pakai: "cta", tanpaTeks: true, teks: "", dur: 2.6 },
  ],
};
