// HP 3D (titanium) + ikon app 3D, dirender Three.js (dari project preview-showreel-hp). Layar = DOM asli yang dipin
// ke 4 sudut layar HP tiap frame lewat homografi (onQuad). Ikon app = THREE.Texture yang diberikan kit.
import * as THREE from "../../lib/three/three.module.js";
import { RoomEnvironment } from "../../lib/three/addons/RoomEnvironment.js";
import { RoundedBoxGeometry } from "../../lib/three/addons/RoundedBoxGeometry.js";
export { THREE };

export const PH = { W: 0.75, H: 1.62, D: 0.085, R: 0.115, B: 0.026 };
export const SCR = { W: PH.W - 2 * PH.B, H: PH.H - 2 * PH.B }; // area layar (lokal)

function rrect(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}

export function createPhone(canvas, S, onQuad, canvas2, iconTex, warna = {}) {
  const Wd = 1080, Ht = 1920;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(Wd, Ht, false);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = 1.6; // titanium perak terang

  const key = new THREE.DirectionalLight("#ffffff", 2.4);
  key.position.set(1.5, 2.5, 3);
  const rimG = new THREE.DirectionalLight(warna.rim1 || "#ffc81f", 3.0); // rim warna aksen
  rimG.position.set(-3, 1.5, -2);
  const rimT = new THREE.DirectionalLight(warna.rim2 || "#f4e7d3", 1.6); // rim krem
  rimT.position.set(3, -1, -2.5);
  const sweep = new THREE.PointLight("#fff4dc", 0, 2.2, 1.6); // sapuan cahaya
  scene.add(key, rimG, rimT, sweep, new THREE.AmbientLight("#ffffff", 0.08));

  // ---------- HP ----------
  const phone = new THREE.Group();
  scene.add(phone);
  const b = 0.012;
  const bodyGeo = new THREE.ExtrudeGeometry(rrect(PH.W - 2 * b, PH.H - 2 * b, PH.R - b), {
    depth: PH.D - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 10, curveSegments: 40,
  });
  bodyGeo.translate(0, 0, -(PH.D - 2 * b) / 2);
  const metal = new THREE.MeshPhysicalMaterial({ color: "#9a968f", metalness: 1, roughness: 0.3, clearcoat: 0.4 });
  phone.add(new THREE.Mesh(bodyGeo, metal));

  const glass = new THREE.MeshPhysicalMaterial({ color: "#030304", roughness: 0.05, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03 });
  const front = new THREE.Mesh(new THREE.ShapeGeometry(rrect(PH.W - 0.014, PH.H - 0.014, PH.R - 0.007), 40), glass);
  front.position.z = PH.D / 2 + 0.0006;
  phone.add(front);

  // punggung kaca buram putih titanium (gaya iPhone Pro, seperti HP di reel referensi)
  const backMat = new THREE.MeshPhysicalMaterial({ color: "#c4c2bd", roughness: 0.42, metalness: 0.1, clearcoat: 0.5, clearcoatRoughness: 0.35 });
  const back = new THREE.Mesh(new THREE.ShapeGeometry(rrect(PH.W - 0.02, PH.H - 0.02, PH.R - 0.01), 40), backMat);
  back.rotation.y = Math.PI;
  back.position.z = -PH.D / 2 - 0.0006;
  phone.add(back);

  // plato kamera iPhone Pro: kaca mengilap senada punggung, 3 lensa segitiga, flash, LiDAR, mikrofon (tampak kiri-atas dari belakang)
  const CX = PH.W / 2 - 0.21, CY = PH.H / 2 - 0.21, Z0 = -PH.D / 2;
  const bumpMat = new THREE.MeshPhysicalMaterial({ color: "#cfcdc8", roughness: 0.08, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05 });
  const bump = new THREE.Mesh(
    new THREE.ExtrudeGeometry(rrect(0.37, 0.37, 0.1), { depth: 0.006, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.008, bevelSegments: 6, curveSegments: 32 }),
    bumpMat,
  );
  bump.rotation.y = Math.PI;
  bump.position.set(CX, CY, Z0 - 0.002);
  phone.add(bump);
  const ringMat = new THREE.MeshPhysicalMaterial({ color: "#c9c6c0", metalness: 1, roughness: 0.22 }); // cincin titanium luar
  const housMat = new THREE.MeshPhysicalMaterial({ color: "#121214", metalness: 0.6, roughness: 0.35 }); // rumah lensa gelap
  const lensMat = new THREE.MeshPhysicalMaterial({ color: "#05060c", roughness: 0.02, clearcoat: 1, metalness: 0.2, iridescence: 0.5, iridescenceIOR: 1.6, iridescenceThicknessRange: [200, 600] });
  const disc = (r, mat, x, y, z, h = 0.004) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 48), mat);
    m.rotation.x = Math.PI / 2;
    m.position.set(x, y, z);
    phone.add(m);
    return m;
  };
  [[0.083, 0.083], [0.083, -0.083], [-0.083, 0]].forEach(([dx, dy]) => {
    const x = CX + dx, y = CY + dy;
    disc(0.078, ringMat, x, y, Z0 - 0.022, 0.026);
    disc(0.068, housMat, x, y, Z0 - 0.0265, 0.026);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.047, 48), lensMat);
    lens.rotation.y = Math.PI;
    lens.position.set(x, y, Z0 - 0.0402);
    phone.add(lens);
  });
  disc(0.022, new THREE.MeshPhysicalMaterial({ color: "#f3ead2", roughness: 0.4, emissive: "#3a3426" }), CX - 0.083, CY + 0.128, Z0 - 0.012); // flash
  disc(0.019, housMat, CX - 0.083, CY - 0.128, Z0 - 0.012); // LiDAR
  disc(0.006, housMat, CX - 0.012, CY + 0.15, Z0 - 0.011); // mikrofon
  // garis antena di bingkai + port USB-C & lubang speaker di bawah
  const dark = new THREE.MeshPhysicalMaterial({ color: "#3a3936", roughness: 0.6 });
  [[PH.W / 2, 1], [-PH.W / 2, 1], [PH.W / 2, -1], [-PH.W / 2, -1]].forEach(([x, s]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.012, PH.D * 0.86), dark);
    m.position.set(x + Math.sign(x) * 0.0005, s * (PH.H / 2 - 0.15), 0);
    phone.add(m);
  });
  const port = new THREE.Mesh(new RoundedBoxGeometry(0.11, 0.008, 0.032, 3, 0.004), housMat);
  port.position.set(0, -PH.H / 2 - 0.001, 0);
  phone.add(port);
  [-1, 1].forEach((s) => { for (let i = 0; i < 5; i++) { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.004, 12), housMat); h.position.set(s * (0.11 + i * 0.022), -PH.H / 2 - 0.001, 0); phone.add(h); } });
  // tombol samping
  const btn = (x, y, h) => {
    const m = new THREE.Mesh(new RoundedBoxGeometry(0.014, h, 0.03, 3, 0.006), metal);
    m.position.set(x, y, 0);
    phone.add(m);
  };
  btn(PH.W / 2 + 0.004, 0.28, 0.2);
  btn(-PH.W / 2 - 0.004, 0.42, 0.07);
  btn(-PH.W / 2 - 0.004, 0.27, 0.13);
  btn(-PH.W / 2 - 0.004, 0.1, 0.13);

  // ---------- ikon app 3D ----------
  iconTex.colorSpace = THREE.SRGBColorSpace;
  const side = new THREE.MeshPhysicalMaterial({ color: warna.sisiIkon || "#2a1a10", roughness: 0.25, clearcoat: 1 });
  const face = new THREE.MeshPhysicalMaterial({ map: iconTex, roughness: 0.18, clearcoat: 1, emissive: "#ffffff", emissiveMap: iconTex, emissiveIntensity: 0.25 });
  const icon = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.5, 0.16, 6, 0.08), [side, side, side, side, face, face]);
  // ikon dirender di kanvas kedua (di atas layar DOM), supaya bisa "berdiri" di atas profil seperti di referensi
  const r2 = new THREE.WebGLRenderer({ canvas: canvas2, antialias: true, alpha: true, preserveDrawingBuffer: true });
  r2.setPixelRatio(1);
  r2.setSize(Wd, Ht, false);
  r2.setClearColor(0x000000, 0);
  r2.outputColorSpace = THREE.SRGBColorSpace;
  r2.toneMapping = THREE.ACESFilmicToneMapping;
  const scene2 = new THREE.Scene();
  scene2.environment = new THREE.PMREMGenerator(r2).fromScene(new RoomEnvironment(), 0.03).texture;
  scene2.environmentIntensity = 1.2;
  scene2.add(key.clone(), rimG.clone(), rimT.clone(), new THREE.AmbientLight("#ffffff", 0.15), icon);

  const camera = new THREE.PerspectiveCamera(30, Wd / Ht, 0.01, 50);
  const clay = new THREE.Color("#e8e6e2"), ti = new THREE.Color("#eeeeec"); // titanium perak terang seperti referensi
  const v = new THREE.Vector3(), n = new THREE.Vector3(), toCam = new THREE.Vector3();

  // titik uji untuk motion blur otomatis: pusat, atas, bawah, sisi HP + pusat ikon (piksel layar)
  const probes = [[0, 0, 0], [0, PH.H / 2, 0], [0, -PH.H / 2, 0], [PH.W / 2, 0, 0], [-PH.W / 2, 0, 0]].map((a) => new THREE.Vector3(...a));
  for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) probes.push(new THREE.Vector3((i / 2 - 0.5) * SCR.W, (0.5 - j / 4) * SCR.H, PH.D / 2));
  const proj = (obj, p) => {
    v.copy(p).applyMatrix4(obj.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
    if (v.z > -0.05) return null;
    v.applyMatrix4(camera.projectionMatrix);
    return [(v.x + 1) * 0.5 * Wd, (1 - v.y) * 0.5 * Ht];
  };
  return function render(draw = true) {
    phone.visible = S.phone > 0;
    phone.position.set(S.px, S.py, S.pz);
    phone.rotation.set(S.rx, S.ry, S.rz);
    phone.scale.setScalar(S.ps);
    // 0 = clay putih, 1 = titanium
    metal.color.copy(clay).lerp(ti, S.mat);
    metal.metalness = S.mat;
    metal.roughness = 0.85 - 0.62 * S.mat;
    backMat.color.copy(clay).lerp(new THREE.Color("#c4c2bd"), S.mat);
    glass.color.set(S.mat < 0.5 ? "#dcdad6" : "#030304");
    glass.roughness = S.mat < 0.5 ? 0.8 : 0.05;
    sweep.intensity = S.sweep * 6;
    renderer.toneMappingExposure = S.expo ?? 1;
    sweep.position.set(S.sweepX, 0.2, 0.6);

    icon.visible = S.icon > 0;
    icon.position.set(S.ix, S.iy, S.iz);
    icon.rotation.set(S.irx, S.iry, 0);
    icon.scale.setScalar(S.is);

    camera.fov = S.fov;
    camera.position.set(S.cx, S.cy, S.cz);
    camera.up.set(Math.sin(S.roll), Math.cos(S.roll), S.upz || 0); // upz: arah atas condong ke normal layar (sudut rendah, horizon natural)
    camera.lookAt(S.tx, S.ty, S.tz);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(); // kamera tidak ada di scene: matriksnya harus diperbarui sendiri sebelum proyeksi
    scene.updateMatrixWorld();
    if (!draw) return [...(phone.visible ? probes.map((p) => proj(phone, p)) : []), ...(icon.visible ? [proj(icon, new THREE.Vector3())] : [])];
    renderer.render(scene, camera);
    scene2.updateMatrixWorld();
    r2.toneMappingExposure = S.expo ?? 1;
    r2.render(scene2, camera);

    // 4 titik layar (u,v 0..1) yang ada di depan kamera -> piksel. Kamera boleh "masuk" di atas layar:
    // homografi dari sub-persegi yang terlihat tetap benar untuk seluruh bidang, sisanya di-clip browser.
    let quad = null;
    if (phone.visible) {
      n.set(0, 0, 1).transformDirection(phone.matrixWorld);
      toCam.copy(camera.position).sub(v.set(0, 0, 0).applyMatrix4(phone.matrixWorld));
      if (n.dot(toCam) > 0) {
        const P = (u, w) => {
          v.set((u - 0.5) * SCR.W, (0.5 - w) * SCR.H, PH.D / 2 + 0.001).applyMatrix4(phone.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
          if (v.z > -0.04) return null;
          v.applyMatrix4(camera.projectionMatrix);
          return [(v.x + 1) * 0.5 * Wd, (1 - v.y) * 0.5 * Ht];
        };
        const K = [0, 0.25, 0.5, 0.75, 1];
        let best = 0;
        for (let a = 0; a < 5; a++) for (let b2 = a + 1; b2 < 5; b2++) for (let c = 0; c < 5; c++) for (let d = c + 1; d < 5; d++) {
          const area = (K[b2] - K[a]) * (K[d] - K[c]);
          if (area <= best) continue;
          const src = [[K[a], K[c]], [K[b2], K[c]], [K[b2], K[d]], [K[a], K[d]]];
          const dst = src.map(([u, w]) => P(u, w));
          if (dst.every(Boolean)) { best = area; quad = { src, dst }; }
        }
      }
    }
    onQuad(quad);
    return [...(phone.visible ? probes.map((p) => proj(phone, p)) : []), ...(icon.visible ? [proj(icon, new THREE.Vector3())] : [])];
  };
}
