// Panggung Three.js bersama untuk gaya 3D (low-poly, voxel, kayu, origami, produk, denah, game).
// panggung(ctx, {preset}) -> {THREE, scene, camera, renderer, render(t)}; kit mengisi ctx.render.
import * as THREE from "./three/three.module.js";
import { RoomEnvironment } from "./three/addons/RoomEnvironment.js";
import { RoundedBoxGeometry } from "./three/addons/RoundedBoxGeometry.js";
import { EffectComposer } from "./three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "./three/addons/postprocessing/RenderPass.js";
import { GTAOPass } from "./three/addons/postprocessing/GTAOPass.js";
import { BokehPass } from "./three/addons/postprocessing/BokehPass.js";
import { UnrealBloomPass } from "./three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "./three/addons/postprocessing/OutputPass.js";
import { rng } from "./core.js";
export { THREE, RoundedBoxGeometry };

const PRESET = {
  // langit pastel siang, matahari hangat, bayangan lembut
  siang: { bg: "#CFE3DA", fog: ["#CFE3DA", 14, 40], hemi: ["#FFF6E5", "#7FA08F", 1.1], sun: ["#FFE7C4", 2.4, [6, 10, 5]], env: 0.25, exp: 1.0 },
  malam: { bg: "#1B2450", fog: ["#1B2450", 12, 36], hemi: ["#6F86D6", "#1E2A2A", 0.55], sun: ["#BFD0FF", 1.0, [-5, 9, 4]], env: 0.12, exp: 1.05, bloom: [0.5, 0.6, 0.85] },
  studio: { bg: "#9A0C1C", hemi: ["#FFFFFF", "#442222", 0.6], sun: ["#FFFFFF", 2.6, [3, 6, 5]], env: 1.0, exp: 1.0 },
  putih: { bg: "#F1F3ED", fog: ["#F1F3ED", 18, 50], hemi: ["#FFFFFF", "#D8D2C4", 1.3], sun: ["#FFF4E0", 2.0, [5, 9, 6]], env: 0.5, exp: 1.0 },
  hangat: { bg: "#E8DCC0", fog: ["#E8DCC0", 12, 34], hemi: ["#FFF3D6", "#9C7B55", 1.0], sun: ["#FFE2B0", 2.2, [-4, 8, 6]], env: 0.35, exp: 1.0 },
};

export function panggung(ctx, o = {}) {
  const p = { ...PRESET[o.preset || "siang"], ...(o.ubah || {}) };
  const canvas = ctx.root.querySelector("#gl");
  canvas.style.display = "block";
  canvas.style.zIndex = o.z ?? 5;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, alpha: !!o.transparan });
  renderer.setPixelRatio(1);
  renderer.setSize(1080, 1920, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = p.exp;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  if (!o.transparan) scene.background = new THREE.Color(p.bg);
  if (p.fog) scene.fog = new THREE.Fog(...p.fog);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = p.env;
  const hemi = new THREE.HemisphereLight(...p.hemi);
  const sun = new THREE.DirectionalLight(p.sun[0], p.sun[1]);
  sun.position.set(...p.sun[2]);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = o.bayangLuas || 8;
  Object.assign(sun.shadow.camera, { left: -sc, right: sc, top: sc, bottom: -sc, near: 0.5, far: 40 });
  sun.shadow.radius = o.bayangLembut ?? 4;
  sun.shadow.bias = -0.0005;
  scene.add(hemi, sun, sun.target);
  const camera = new THREE.PerspectiveCamera(o.fov || 30, 1080 / 1920, 0.05, 100);
  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(1);
  composer.setSize(1080, 1920);
  composer.addPass(new RenderPass(scene, camera));
  // o.ao: ambient occlusion lembut (sudut/celah menggelap) — dipakai gaya 3D "render halus".
  if (o.ao) { const ao = new GTAOPass(scene, camera, 1080, 1920); ao.output = GTAOPass.OUTPUT.Default; ao.blendIntensity = o.ao.kuat ?? 1; ao.updateGtaoMaterial({ radius: o.ao.radius ?? 0.35, distanceExponent: 1.5, thickness: 1.5, scale: 1.2, samples: 16 }); ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 }); composer.addPass(ao); }
  let bokeh = null;
  if (o.dof) { bokeh = new BokehPass(scene, camera, { focus: o.dof.fokus || 8, aperture: o.dof.bukaan || 0.0025, maxblur: o.dof.maks || 0.008 }); composer.addPass(bokeh); }
  if (p.bloom || o.bloom) { const b = o.bloom || p.bloom; composer.addPass(new UnrealBloomPass(new THREE.Vector2(1080, 1920), b[0], b[1], b[2])); }
  composer.addPass(new OutputPass());
  const S = { THREE, scene, camera, renderer, composer, sun, hemi, bokeh, gambar: () => composer.render() };
  return S;
}

// ---------- material ----------
export const datar = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, flatShading: true, roughness: 0.85, metalness: 0, ...o });
export const halus = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0, ...o });
export const plastik = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.28, clearcoat: 0.6, clearcoatRoughness: 0.2, ...o });
export const kaca = (c = "#ffffff", o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.05, transmission: 1, thickness: 0.4, ior: 1.45, ...o });
export const toon = (c) => {
  const g = new THREE.DataTexture(new Uint8Array([90, 90, 90, 255, 170, 170, 170, 255, 255, 255, 255, 255]), 3, 1);
  g.needsUpdate = true; g.minFilter = g.magFilter = THREE.NearestFilter;
  return new THREE.MeshToonMaterial({ color: c, gradientMap: g });
};
export function teksturKanvas(w, h, gambar, ulang = null) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  gambar(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  if (ulang) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...ulang); }
  return t;
}
// Serat kayu (dipakai Mainan Kayu, lantai, meja).
export function kayu(c = "#D6BD86", o = {}) {
  const r = rng(o.seed || 5);
  const map = teksturKanvas(256, 256, (g, w, h) => {
    g.fillStyle = c; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 46; i++) { g.strokeStyle = `rgba(90,55,25,${0.05 + r() * 0.12})`; g.lineWidth = 1 + r() * 3; g.beginPath(); const y = r() * h; g.moveTo(0, y); g.bezierCurveTo(w * 0.3, y + (r() - 0.5) * 20, w * 0.7, y + (r() - 0.5) * 20, w, y + (r() - 0.5) * 8); g.stroke(); }
  }, o.ulang || [1, 1]);
  return new THREE.MeshStandardMaterial({ map, roughness: 0.7, ...o.mat });
}
// Kertas (origami): sedikit serat, sisi depan/belakang sama.
export function kertas3(c = "#E1DBC9") {
  const r = rng(3);
  const map = teksturKanvas(128, 128, (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(0,0,0,${r() * 0.05})`; g.fillRect(r() * w, r() * h, 1, 1 + r() * 3); } }, [2, 2]);
  return new THREE.MeshStandardMaterial({ map, flatShading: true, roughness: 0.95, side: THREE.DoubleSide });
}

// ---------- geometri ----------
export function m(geo, mat, o = {}) {
  const x = new THREE.Mesh(geo, mat);
  x.castShadow = o.cast !== false; x.receiveShadow = o.receive !== false;
  if (o.pos) x.position.set(...o.pos);
  if (o.rot) x.rotation.set(...o.rot);
  if (o.skala) Array.isArray(o.skala) ? x.scale.set(...o.skala) : x.scale.setScalar(o.skala);
  return x;
}
export const kotak = (w, h, d, mat, o = {}) => m(o.bulat ? new RoundedBoxGeometry(w, h, d, 3, o.bulat) : new THREE.BoxGeometry(w, h, d), mat, o);
export const bola = (r, mat, o = {}) => m(new THREE.IcosahedronGeometry(r, o.detail ?? 1), mat, o);
export const silinder = (r1, r2, h, mat, o = {}) => m(new THREE.CylinderGeometry(r1, r2, h, o.seg || 8), mat, o);
// Pohon low-poly (kerucut bertumpuk atau bola).
export function pohon(o = {}) {
  const g = new THREE.Group();
  g.add(silinder(0.08, 0.11, 0.6, datar(o.batang || "#7A5136"), { pos: [0, 0.3, 0] }));
  if (o.jenis === "bulat") g.add(bola(0.45, datar(o.daun || "#5E9E5A"), { pos: [0, 0.95, 0], detail: 0 }));
  else for (let i = 0; i < 3; i++) g.add(m(new THREE.ConeGeometry(0.55 - i * 0.13, 0.6, 7), datar(o.daun || "#4F8E58"), { pos: [0, 0.75 + i * 0.32, 0] }));
  return g;
}
// Orang blok sederhana (low-poly/voxel). Kembalikan group + bagian untuk dianimasikan.
export function orang(o = {}) {
  const g = new THREE.Group();
  const kulit = datar(o.kulit || "#CF8C72"), baju = datar(o.baju || "#E77E6B"), celana = datar(o.celana || "#3C5A8C");
  const badan = kotak(0.42, 0.5, 0.26, baju, { pos: [0, 0.85, 0], bulat: o.bulat ? 0.05 : 0 });
  const kepala = o.bulat ? bola(0.2, halus(o.kulit || "#CF8C72"), { pos: [0, 1.32, 0], detail: 3 }) : kotak(0.32, 0.32, 0.3, kulit, { pos: [0, 1.3, 0] });
  const kakiL = kotak(0.16, 0.6, 0.18, celana, { pos: [-0.11, 0.3, 0] }), kakiR = kotak(0.16, 0.6, 0.18, celana, { pos: [0.11, 0.3, 0] });
  const tangan = (s) => { const p = new THREE.Group(); p.position.set(s * 0.29, 1.07, 0); p.add(kotak(0.12, 0.48, 0.14, baju, { pos: [0, -0.22, 0] })); return p; };
  const tL = tangan(-1), tR = tangan(1);
  g.add(badan, kepala, kakiL, kakiR, tL, tR);
  if (o.topi) g.add(m(new THREE.ConeGeometry(0.42, 0.18, 12), datar(o.topi), { pos: [0, 1.5, 0] }));
  if (o.mata !== false) { const mm = datar("#1b1b1b"); g.add(bola(0.025, mm, { pos: [-0.07, 1.34, o.bulat ? 0.19 : 0.16], detail: 1 }), bola(0.025, mm, { pos: [0.07, 1.34, o.bulat ? 0.19 : 0.16], detail: 1 })); }
  return { g, kepala, tL, tR, kakiL, kakiR, badan };
}
// Peta voxel dari daftar [x,y,z,warna]. Pakai InstancedMesh per warna (cepat).
export function voxel(daftar, ukuran = 1, o = {}) {
  const grup = new THREE.Group();
  const perWarna = {};
  for (const [x, y, z, c] of daftar) (perWarna[c] ||= []).push([x, y, z]);
  const geo = o.bulat ? new RoundedBoxGeometry(ukuran * 0.98, ukuran * 0.98, ukuran * 0.98, 2, ukuran * 0.12) : new THREE.BoxGeometry(ukuran, ukuran, ukuran);
  const d = new THREE.Object3D();
  for (const [c, list] of Object.entries(perWarna)) {
    const im = new THREE.InstancedMesh(geo, halus(c, { roughness: 0.6 }), list.length);
    im.castShadow = im.receiveShadow = true;
    list.forEach(([x, y, z], i) => { d.position.set(x * ukuran, y * ukuran, z * ukuran); d.updateMatrix(); im.setMatrixAt(i, d.matrix); });
    grup.add(im);
  }
  return grup;
}
// Track keyframe sederhana untuk nilai kamera/objek: k = [[t, nilai], ...] dengan ease smoothstep.
export function jalur(k, t) {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (t <= k[i][0]) {
    const [t0, a] = k[i - 1], [t1, b] = k[i];
    let u = (t - t0) / (t1 - t0); u = u * u * (3 - 2 * u);
    return Array.isArray(a) ? a.map((v, j) => v + (b[j] - v) * u) : a + (b - a) * u;
  }
  return k[k.length - 1][1];
}

// Jalur kamera dari daftar adegan: tiap adegan menunjuk stasiun {kamera:[x,y,z], lihat:[x,y,z]} (a.stasiun).
// Transisi `transisi` dtk ke stasiun baru, lalu dorong pelan `dorong` (0..1) ke arah titik lihat.
export function jalurKamera(A, STASIUN, { transisi = 1.1, dorong = 0.1, jarak = 1, bawaan } = {}) {
  const kam = [], lihat = [];
  const ambil = (a) => { const st = STASIUN[a.stasiun || bawaan || Object.keys(STASIUN)[0]]; return { k: st.kamera.map((v, i) => st.lihat[i] + (v - st.lihat[i]) * jarak), l: st.lihat }; };
  A.forEach((a, i) => {
    const { k, l } = ambil(a);
    kam.push([i === 0 ? a.t0 : a.t0 + Math.min(transisi, a.dur * 0.5), k]); lihat.push([i === 0 ? a.t0 : a.t0 + Math.min(transisi, a.dur * 0.5), l]);
    kam.push([a.t1, k.map((v, j) => v + (l[j] - v) * dorong)]); lihat.push([a.t1, l]);
  });
  return { kam: (t) => jalur(kam, t), lihat: (t) => jalur(lihat, t) };
}
// Adegan aktif pada waktu t (untuk render 3D).
export const aktif = (A, t) => A.find((x) => t >= x.t0 && t < x.t1) || A[A.length - 1];
