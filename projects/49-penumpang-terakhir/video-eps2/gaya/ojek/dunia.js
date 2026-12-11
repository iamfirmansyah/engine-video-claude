// Dunia "Penumpang Terakhir": jalan kampung → sawah (sumbu -Z, x=0), pangkalan + warung Bu Imah (kanan jalan, z 4–16),
// kamar warga (kiri jalan, z≈-60), gang rumah No. 12 (lokasi terpisah di x≈200), pertigaan sawah + jembatan tua
// (Eps 2, lokasi terpisah di x≈-200). Malam, bulan, kabut biru, toon + tinta.
import { THREE, RoundedBoxGeometry, canvasTex, rng } from "../kita/toon/core.js";
import { toonMat } from "../kita/toon/toonstage.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const KABUT = "#141c3c";
export const LOK = {
  lampu1: V(-2.5, 0, -10), // lampu jalan tempat Sari muncul / menunggu
  rumah: V(200, 0, 0), // pangkal gang rumah No. 12
  kamar: V(-9.6, 0, -60.5),
  jembatan: V(-200, 0, 0), // Eps 2: jalan sawah lurus ke -z, pertigaan di z=24 (cabang ke -x), jembatan z -8..-28
};

let R = rng(12);
const mats = new Map();
const M = (c, o = {}) => {
  const k = c + JSON.stringify(o);
  if (!mats.has(k)) mats.set(k, toonMat(c, { raw: true, ...o }));
  return mats.get(k);
};
function mk(geo, mat, x = 0, y = 0, z = 0, parent, o = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = o.cast ?? true;
  m.receiveShadow = true;
  if (parent) parent.add(m);
  return m;
}
const box = (w, h, d, c, x, y, z, p, o) => mk(new THREE.BoxGeometry(w, h, d), typeof c === "string" ? M(c) : c, x, y, z, p, o);
const rbox = (w, h, d, r, c, x, y, z, p) => mk(new RoundedBoxGeometry(w, h, d, 2, r), typeof c === "string" ? M(c) : c, x, y, z, p);
const cyl = (r0, r1, h, c, x, y, z, p, seg = 10) => mk(new THREE.CylinderGeometry(r0, r1, h, seg), typeof c === "string" ? M(c) : c, x, y, z, p);
function batang(a, b, r, c, p) {
  const d = b.clone().sub(a);
  const m = cyl(r, r, d.length(), c, 0, 0, 0, p, 8);
  m.position.copy(a).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
  return m;
}
// tanpa tinta, tanpa bayangan (cahaya, kilap, genangan)
const cahaya = (m) => {
  m.layers.set(1);
  m.castShadow = m.receiveShadow = false;
  return m;
};
// kerucut cahaya lembut: pudar di tepi & menjauhi sumber (puncak kerucut = sumber)
export function matKerucut(warna, op) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false,
    uniforms: { col: { value: new THREE.Color(warna) }, op: { value: op } },
    vertexShader: "varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
    fragmentShader: "uniform vec3 col; uniform float op; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ float f = abs(dot(normalize(vN), normalize(vV))); float a = op * pow(f, 2.0) * pow(vUv.y, 1.6); gl_FragColor = vec4(col, a); }",
  });
}
const glow = (c, op = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: op < 1, opacity: op, depthWrite: op >= 1, fog: true });

// ---------- tekstur ----------
function texAspal(ulang = 40) {
  return canvasTex(256, 512, (c, w, h) => {
    c.fillStyle = "#3a3c44";
    c.fillRect(0, 0, w, h);
    const r = rng(3);
    for (let i = 0; i < 900; i++) {
      c.fillStyle = r() < 0.5 ? "rgba(0,0,0,.18)" : "rgba(255,255,255,.06)";
      c.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 3);
    }
    c.strokeStyle = "rgba(10,10,14,.45)";
    c.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      let x = r() * w, y = r() * h;
      c.moveTo(x, y);
      for (let k = 0; k < 5; k++) c.lineTo((x += (r() - 0.5) * 40), (y += r() * 30));
      c.stroke();
    }
    c.fillStyle = "rgba(210,205,190,.5)";
    c.fillRect(w / 2 - 3, 0, 6, h * 0.45);
  }, { repeat: [1, ulang] });
}
function texSawah(ulang = [10, 60]) {
  return canvasTex(512, 512, (c, w, h) => {
    c.fillStyle = "#24402f";
    c.fillRect(0, 0, w, h);
    const r = rng(5);
    for (let y = 0; y < h; y += 16) {
      c.fillStyle = `rgba(${90 + r() * 30},${140 + r() * 30},${90},.35)`;
      for (let x = 0; x < w; x += 9) c.fillRect(x + r() * 3, y + r() * 4, 3, 9);
    }
  }, { repeat: ulang });
}
function texSeng() {
  return canvasTex(256, 64, (c, w, h) => {
    for (let x = 0; x < w; x += 16) {
      const g = c.createLinearGradient(x, 0, x + 16, 0);
      g.addColorStop(0, "#5d636c");
      g.addColorStop(0.5, "#9aa0a8");
      g.addColorStop(1, "#5d636c");
      c.fillStyle = g;
      c.fillRect(x, 0, 16, h);
    }
    const r = rng(9);
    for (let i = 0; i < 40; i++) {
      c.fillStyle = `rgba(${120 + r() * 40},${60 + r() * 20},30,${0.25 + r() * 0.35})`;
      c.beginPath();
      c.arc(r() * w, r() * h, 2 + r() * 8, 0, 7);
      c.fill();
    }
  }, { repeat: [3, 2] });
}
function texTembok(dasar, kotor = 0.4) {
  return canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = dasar;
    c.fillRect(0, 0, w, h);
    const r = rng(dasar.length * 7);
    for (let i = 0; i < 60; i++) {
      c.fillStyle = `rgba(30,25,20,${r() * 0.12 * kotor * 2})`;
      c.beginPath();
      c.ellipse(r() * w, r() * h, 4 + r() * 30, 3 + r() * 12, 0, 0, 7);
      c.fill();
    }
    const g = c.createLinearGradient(0, h * 0.7, 0, h);
    g.addColorStop(0, "rgba(40,30,20,0)");
    g.addColorStop(1, `rgba(40,30,20,${0.5 * kotor})`);
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
}
function texPapanKayu() {
  return canvasTex(256, 256, (c, w, h) => {
    const r = rng(31);
    for (let x = 0; x < w; x += 32) {
      const v = 0.85 + r() * 0.3;
      c.fillStyle = `rgb(${(112 * v) | 0},${(80 * v) | 0},${(54 * v) | 0})`;
      c.fillRect(x, 0, 32, h);
      c.strokeStyle = "rgba(40,25,15,.25)";
      c.lineWidth = 1.5;
      for (let k = 0; k < 4; k++) {
        c.beginPath();
        const xx = x + 5 + r() * 22;
        c.moveTo(xx, 0);
        c.bezierCurveTo(xx + 4, h * 0.3, xx - 4, h * 0.7, xx + 2, h);
        c.stroke();
      }
      c.fillStyle = "rgba(25,15,8,.75)";
      c.fillRect(x, 0, 3, h);
    }
  }, { repeat: [3, 1] });
}
function texPapan(baris, o = {}) {
  return canvasTex(o.w ?? 512, o.h ?? 256, (c, w, h) => {
    c.fillStyle = o.bg ?? "#e8e1cf";
    c.fillRect(0, 0, w, h);
    if (o.karat) {
      const r = rng(21);
      for (let i = 0; i < 160; i++) {
        c.fillStyle = `rgba(${110 + r() * 60},${50 + r() * 30},${20},${0.2 + r() * 0.5})`;
        c.beginPath();
        c.ellipse(r() * w, (r() < 0.6 ? r() * 0.25 + 0.75 : r()) * h, 3 + r() * 22, 2 + r() * 10, r() * 3, 0, 7);
        c.fill();
      }
      for (let i = 0; i < 14; i++) {
        const x = r() * w;
        const g = c.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, "rgba(120,55,20,.0)");
        g.addColorStop(1, "rgba(120,55,20,.55)");
        c.fillStyle = g;
        c.fillRect(x, r() * h * 0.4, 3 + r() * 5, h);
      }
    }
    c.textAlign = "center";
    c.textBaseline = "middle";
    for (const b of baris) {
      c.fillStyle = b.warna ?? "#b3241f";
      c.globalAlpha = b.alpha ?? 1;
      c.font = b.font;
      c.fillText(b.teks, w / 2, b.y * h);
    }
    c.globalAlpha = 1;
    c.strokeStyle = o.tepi ?? "#6b2a1e";
    c.lineWidth = 10;
    c.strokeRect(5, 5, w - 10, h - 10);
  });
}
function texJam(menit) {
  // muka jam dinding analog (jarum dibuat mesh terpisah)
  return canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = "#efe7d2";
    c.beginPath();
    c.arc(128, 128, 124, 0, 7);
    c.fill();
    c.strokeStyle = "#3b2a22";
    c.lineWidth = 10;
    c.stroke();
    c.fillStyle = "#2b211c";
    c.font = "700 34px Inter, Arial";
    c.textAlign = "center";
    c.textBaseline = "middle";
    for (let i = 1; i <= 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      c.fillText(String(i), 128 + Math.sin(a) * 92, 128 - Math.cos(a) * 92);
    }
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2, l = i % 5 ? 6 : 12;
      c.fillRect(128 + Math.sin(a) * (112 - l) - 1.5, 128 - Math.cos(a) * (112 - l) - 1.5, 3, 3);
    }
  });
}

// ---------- benda ----------
function rumahKampung(p, o) {
  const g = new THREE.Group();
  const w = o.w, d = o.d, h = o.h;
  const dinding = toonMat("#ffffff", { map: texTembok(o.warna, o.kotor ?? 0.5) });
  const dx = -w * 0.18; // pintu
  if (o.lubang) {
    // dinding berlubang pintu + ruang dalam gelap (tokoh yang masuk "ditelan" gelap)
    box(w, h, 0.12, dinding, 0, h / 2, -d / 2 + 0.06, g);
    for (const s of [-1, 1]) box(0.12, h, d, dinding, s * (w / 2 - 0.06), h / 2, 0, g);
    const kiri = dx - 0.45 + w / 2, kanan = w / 2 - (dx + 0.45);
    box(kiri, h, 0.12, dinding, -w / 2 + kiri / 2, h / 2, d / 2 - 0.06, g);
    box(kanan, h, 0.12, dinding, w / 2 - kanan / 2, h / 2, d / 2 - 0.06, g);
    box(0.9, h - 1.95, 0.12, dinding, dx, (h + 1.95) / 2, d / 2 - 0.06, g);
    box(w - 0.3, h - 0.05, d - 0.4, glow("#010102"), 0, h / 2, -0.1, g, { cast: false });
    box(w, 0.06, d, dinding, 0, h, 0, g);
  } else box(w, h, d, dinding, 0, h / 2, 0, g);
  // atap pelana (bubungan sejajar sumbu x lokal)
  const pitch = 0.5, lebar = (d / 2 + 0.45) / Math.cos(pitch);
  for (const s of [-1, 1]) {
    const a = box(w + 0.7, 0.08, lebar, o.atap, 0, h + (Math.tan(pitch) * (d / 2 - 0.45)) / 2 + 0.05, (s * (d / 2 + 0.45)) / 2, g);
    a.rotation.x = s * pitch;
  }
  const seg = new THREE.Shape([new THREE.Vector2(-d / 2, 0), new THREE.Vector2(d / 2, 0), new THREE.Vector2(0, Math.tan(pitch) * (d / 2))]);
  for (const s of [-1, 1]) {
    const tri = mk(new THREE.ShapeGeometry(seg), dinding, (s * w) / 2, h, 0, g);
    tri.rotation.y = (s * Math.PI) / 2;
    tri.material = toonMat(o.warna, { raw: true, side: THREE.DoubleSide });
  }
  // depan (+z lokal): pintu, jendela, teras
  if (!o.lubang) box(0.9, 1.95, 0.06, "#3b2a20", dx, 0.98, d / 2 + 0.03, g);
  for (const x of [w * 0.15, w * 0.36]) {
    const terang = o.lampu && x > w * 0.2;
    const j = box(0.8, 0.9, 0.05, terang ? glow(new THREE.Color(1.6, 1.05, 0.5)) : "#11131c", x, 1.5, d / 2 + 0.03, g, { cast: false });
    if (terang) j.layers.set(1);
    box(0.92, 0.06, 0.12, "#4a3527", x, 1.98, d / 2 + 0.06, g);
  }
  box(w, 0.18, 1.4, "#4b4a4f", 0, 0.09, d / 2 + 0.7, g);
  for (const x of [-w / 2 + 0.2, w / 2 - 0.2]) box(0.12, h, 0.12, "#4a3527", x, h / 2, d / 2 + 1.3, g);
  box(w + 0.4, 0.06, 1.6, o.atap, 0, h + 0.05, d / 2 + 0.75, g).rotation.x = 0.18;
  g.position.copy(p);
  g.rotation.y = o.yaw;
  return g;
}
function bambu(p, n, r) {
  const g = new THREE.Group();
  const hijau = M("#465f3a"), daun = M("#26402b");
  for (let i = 0; i < n; i++) {
    const a = r() * 6.28, rr = r() * 0.5;
    const tinggi = 6 + r() * 4, condong = 0.06 + r() * 0.18;
    const c = cyl(0.045, 0.06, tinggi, hijau, Math.cos(a) * rr, tinggi / 2, Math.sin(a) * rr, g, 6);
    c.rotation.set(Math.sin(a) * condong, 0, -Math.cos(a) * condong);
    const ujung = V(Math.cos(a) * (rr + (condong * tinggi) / 2), tinggi * 0.97, Math.sin(a) * (rr + (condong * tinggi) / 2));
    for (let k = 0; k < 3; k++) {
      const b = mk(new THREE.SphereGeometry(0.7 + r() * 0.6, 7, 5), daun, ujung.x + (r() - 0.5) * 1.2, ujung.y - k * 1.1 - r(), ujung.z + (r() - 0.5) * 1.2, g);
      b.scale.set(1.4, 0.45, 1);
    }
  }
  g.position.copy(p);
  return g;
}
function pisang(p, r) {
  const g = new THREE.Group();
  cyl(0.1, 0.14, 2.2, "#5b5e3c", 0, 1.1, 0, g, 8);
  const daunM = toonMat("#3c6337", { raw: true, side: THREE.DoubleSide });
  for (let i = 0; i < 7; i++) {
    const piv = new THREE.Group();
    piv.position.y = 2.1;
    piv.rotation.y = (i / 7) * 6.28 + r();
    g.add(piv);
    const d = mk(new THREE.PlaneGeometry(0.5, 1.7, 1, 4), daunM, 0, 0, 0.8, piv);
    d.rotation.x = -Math.PI / 2 + 0.5 + r() * 0.5;
    d.position.y = 0.2;
  }
  g.position.copy(p);
  return g;
}
function pohon(p, r, s = 1) {
  const g = new THREE.Group();
  cyl(0.12 * s, 0.2 * s, 2.4 * s, "#3e3329", 0, 1.2 * s, 0, g, 7);
  for (let k = 0; k < 4; k++) {
    const b = mk(new THREE.SphereGeometry((1.2 + r() * 0.8) * s, 8, 6), M(r() < 0.5 ? "#1f3326" : "#243a2a"), (r() - 0.5) * 1.6 * s, (2.8 + r() * 1.4) * s, (r() - 0.5) * 1.6 * s, g);
    b.scale.y = 0.8;
  }
  g.position.copy(p);
  return g;
}
function tiangListrik(p, g) {
  cyl(0.09, 0.12, 8, "#7c7d82", p.x, 4, p.z, g, 8);
  box(1.4, 0.08, 0.08, "#55565c", p.x, 7.6, p.z, g);
  return [V(p.x - 0.6, 7.65, p.z), V(p.x + 0.6, 7.65, p.z), V(p.x, 7.3, p.z)];
}
function kabel(a, b, g) {
  const pts = [];
  for (let i = 0; i <= 10; i++) {
    const u = i / 10;
    pts.push(a.clone().lerp(b, u).add(V(0, -Math.sin(u * Math.PI) * 0.7, 0)));
  }
  const m = mk(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.012, 4), M("#111216"), 0, 0, 0, g, { cast: false });
  return m;
}
// lampu jalan: tiang + lengan + bohlam (layer 1) + genangan cahaya di tanah (layer 1, additive); spot asli opsional
export function lampuJalan(p, arah, g, nyata = false) {
  const L = new THREE.Group();
  L.position.copy(p);
  g.add(L);
  cyl(0.07, 0.09, 6.2, "#6f7076", 0, 3.1, 0, L, 8);
  batang(V(0, 5.9, 0), V(arah * 1.5, 6.25, 0), 0.035, "#5d5e64", L);
  rbox(0.42, 0.12, 0.26, 0.04, "#2b2c31", arah * 1.6, 6.22, 0, L);
  const bohlam = cahaya(mk(new THREE.SphereGeometry(0.11, 12, 8), glow(new THREE.Color(3.4, 2.2, 1.0)), arah * 1.6, 6.12, 0, L));
  bohlam.scale.y = 0.55;
  const kolam = cahaya(mk(new THREE.CircleGeometry(4.2, 36), new THREE.MeshBasicMaterial({ color: "#ffb46a", transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false }), arah * 1.6, 0.02, 0, L));
  kolam.rotation.x = -Math.PI / 2;
  const kerucut = cahaya(mk(new THREE.ConeGeometry(2.6, 6.0, 32, 1, true), matKerucut("#ffc58a", 0.16), arah * 1.6, 3.1, 0, L));
  let spot = null;
  if (nyata) {
    spot = new THREE.SpotLight("#ffb76e", 70, 16, 0.75, 0.65, 1.6);
    spot.position.set(arah * 1.6, 6.0, 0);
    spot.target.position.set(arah * 1.6, 0, 0);
    L.add(spot, spot.target);
  }
  L.userData = { bohlam, kolam, kerucut, spot, nyala: (k) => {
    bohlam.material.color.setRGB(3.4 * k + 0.15, 2.2 * k + 0.1, 1.0 * k + 0.08);
    kolam.material.opacity = 0.2 * k;
    kerucut.material.uniforms.op.value = 0.16 * k;
    if (spot) spot.intensity = 70 * k;
  } };
  return L;
}

// ---------- set ----------
function setJalan(scene) {
  const g = new THREE.Group();
  scene.add(g);
  R = rng(12);
  const aspal = mk(new THREE.PlaneGeometry(4, 420), toonMat("#ffffff", { map: texAspal() }), 0, 0, -190, g, { cast: false });
  aspal.rotation.x = -Math.PI / 2;
  for (const s of [-1, 1]) {
    const bahu = mk(new THREE.PlaneGeometry(2.4, 420), M("#3b3428"), s * 3.2, -0.01, -190, g, { cast: false });
    bahu.rotation.x = -Math.PI / 2;
  }
  // tanah kampung (z 30..-125) & sawah (z -125..-400)
  for (const s of [-1, 1]) {
    const tanah = mk(new THREE.PlaneGeometry(60, 155), M("#2a2c22"), s * 34.4, -0.02, -47, g, { cast: false });
    tanah.rotation.x = -Math.PI / 2;
    const sawah = mk(new THREE.PlaneGeometry(120, 280), toonMat("#ffffff", { map: texSawah() }), s * 64.4, -0.25, -265, g, { cast: false });
    sawah.rotation.x = -Math.PI / 2;
    for (let z = -130; z > -400; z -= 14) box(120, 0.22, 0.5, "#3a3326", s * 64.4, -0.14, z, g, { cast: false });
    for (let x = 12; x < 120; x += 16) box(0.5, 0.22, 280, "#3a3326", s * (4.4 + x), -0.14, -265, g, { cast: false });
  }
  // kilap air sawah memantul bulan
  const kilapM = new THREE.MeshBasicMaterial({ color: "#7f95c9", transparent: true, opacity: 0.35, depthWrite: false });
  for (let i = 0; i < 60; i++) {
    const k = cahaya(mk(new THREE.PlaneGeometry(1 + R() * 4, 0.1 + R() * 0.25), kilapM, (R() < 0.5 ? -1 : 1) * (8 + R() * 60), -0.1, -140 - R() * 240, g));
    k.rotation.x = -Math.PI / 2;
  }
  // rumah kampung kiri-kanan (kiri z≈-60 = rumah warga, dikosongkan untuk kamar)
  const warna = ["#c9bfa6", "#a9b4a0", "#c7a98e", "#9aa7b4", "#bfb59a", "#b9a6a0"];
  const atap = ["#6a3b2c", "#5d4237", "#4f4a4a", "#6e4630"];
  for (const s of [-1, 1]) {
    for (let z = 24; z > -118; z -= 9 + R() * 5) {
      if (s > 0 && z > -2 && z < 22) continue; // pangkalan & warung
      if (s < 0 && z > -68 && z < -53) continue; // kamar warga
      if (s < 0 && z > -17 && z < -3) continue; // lampu 1 (ruang lega untuk Sari)
      const w = 6 + R() * 3, d = 5 + R() * 2;
      g.add(rumahKampung(V(s * (8.5 + R() * 3 + d / 2), 0, z), { w, d, h: 2.8 + R() * 0.5, warna: warna[(R() * warna.length) | 0], atap: atap[(R() * atap.length) | 0], yaw: s > 0 ? -Math.PI / 2 : Math.PI / 2, lampu: R() < 0.25 }));
      if (R() < 0.6) g.add(bambu(V(s * (6 + R() * 2), 0, z - 5 - R() * 2), 5 + ((R() * 5) | 0), R));
      if (R() < 0.5) g.add(pisang(V(s * (5.3 + R()), 0, z + 3), R));
    }
  }
  // rumpun bambu panjang di batas kampung–sawah (disapu lampu motor, shot 2)
  for (let z = -100; z > -128; z -= 4.5) for (const s of [-1, 1]) g.add(bambu(V(s * (5.2 + R() * 1.5), 0, z), 6 + ((R() * 4) | 0), R));
  // pohon & barisan pohon jauh
  for (let z = -130; z > -400; z -= 6 + R() * 10) for (const s of [-1, 1]) g.add(pohon(V(s * (70 + R() * 40), 0, z), R, 1.6 + R()));
  for (let z = -140; z > -390; z -= 45 + R() * 30) g.add(pohon(V((R() < 0.5 ? -1 : 1) * (6 + R() * 2), 0, z), R, 1));
  // gunung siluet (tanpa kabut)
  const gunungM = new THREE.MeshBasicMaterial({ color: "#121a36", fog: false });
  for (const [x, z, r, h] of [[-90, -420, 90, 55], [40, -440, 120, 70], [150, -380, 80, 40], [-200, -330, 100, 45]]) {
    const m = mk(new THREE.ConeGeometry(r, h, 6), gunungM, x, h / 2 - 4, z, g, { cast: false });
    m.layers.set(1);
  }
  // tiang listrik + kabel di kanan jalan
  let prev = null;
  for (let z = 26; z > -400; z -= 32) {
    const top = tiangListrik(V(3.6, 0, z), g);
    if (prev) for (let k = 0; k < 3; k++) kabel(prev[k], top[k], g);
    prev = top;
  }
  // lampu jalan
  const lampu = {
    l1: lampuJalan(LOK.lampu1, 1, g, true),
    l0: lampuJalan(V(-2.5, 0, 26), 1, g, false),
    lKamar: lampuJalan(V(-2.5, 0, -48), 1, g, false),
    lSawah: [-150, -215, -280, -345].map((z) => lampuJalan(V(3.0, 0, z), -1, g, false)),
  };
  return { g, lampu };
}

// jam dinding analog kecil (dipakai di pos ojek Eps 2); r = jari-jari muka
function buatJam(parent, p, rotY, r = 0.21) {
  const jam = new THREE.Group();
  jam.position.copy(p);
  jam.rotation.y = rotY;
  parent.add(jam);
  const k = r / 0.21;
  mk(new THREE.CircleGeometry(r, 36), new THREE.MeshBasicMaterial({ map: texJam(), color: new THREE.Color(0.95, 0.85, 0.7) }), 0, 0, 0.012, jam, { cast: false });
  mk(new THREE.TorusGeometry(r + 0.005, 0.02 * k, 8, 36), M("#3b2a22"), 0, 0, 0.012, jam);
  const jarum = (pj, lb, c) => {
    const piv = new THREE.Group();
    piv.position.z = 0.02;
    jam.add(piv);
    mk(new THREE.BoxGeometry(lb, pj, 0.006), new THREE.MeshBasicMaterial({ color: c }), 0, pj / 2 - 0.02 * k, 0, piv, { cast: false });
    return piv;
  };
  const jamJ = jarum(0.11 * k, 0.018 * k, "#1d1713"), menitJ = jarum(0.17 * k, 0.012 * k, "#1d1713"), detikJ = jarum(0.18 * k, 0.005 * k, "#b3241f");
  jam.userData.set = (jj, mm, ss) => {
    menitJ.rotation.z = -((mm + ss / 60) / 60) * Math.PI * 2;
    jamJ.rotation.z = -(((jj % 12) + mm / 60) / 12) * Math.PI * 2;
    detikJ.rotation.z = -(Math.floor(ss) / 60) * Math.PI * 2;
  };
  return jam;
}
function setPangkalan(scene) {
  const g = new THREE.Group();
  scene.add(g);
  const kayu = "#5a3f2a", kayuTua = "#3f2c1f";
  const dasar = mk(new THREE.PlaneGeometry(9, 16), M("#3d362c"), 6.4, 0.005, 10, g, { cast: false });
  dasar.rotation.x = -Math.PI / 2;
  // pos ojek: 4 tiang, atap seng, bangku, papan nama
  for (const [x, z] of [[3.6, 5.6], [7.2, 5.6], [3.6, 10], [7.2, 10]]) box(0.14, 2.6, 0.14, kayu, x, 1.3, z, g);
  const seng = toonMat("#ffffff", { map: texSeng() });
  const atap = box(4.6, 0.05, 5.4, seng, 5.4, 2.66, 7.8, g);
  atap.rotation.z = -0.08;
  box(2.6, 0.08, 0.42, kayu, 5.6, 0.48, 9.4, g);
  for (const x of [4.5, 6.7]) box(0.08, 0.46, 0.36, kayuTua, x, 0.23, 9.4, g);
  const papan = box(1.9, 0.5, 0.05, toonMat("#ffffff", { map: texPapan([{ teks: "PANGKALAN OJEK", font: "900 64px 'Archivo Black', Arial", y: 0.52, warna: "#f1e6c8" }], { bg: "#2e4a6b", tepi: "#1b2a3d" }) }), 3.5, 2.35, 7.8, g);
  papan.rotation.y = -Math.PI / 2;
  // bohlam pos (cahaya hangat asli)
  batang(V(5.4, 2.62, 7.8), V(5.4, 2.25, 7.8), 0.006, "#111", g);
  const bohlamPos = cahaya(mk(new THREE.SphereGeometry(0.07, 12, 8), glow(new THREE.Color(3.5, 2.4, 1.1)), 5.4, 2.2, 7.8, g));
  const lampuPos = new THREE.PointLight("#ffc576", 9, 11, 1.6);
  lampuPos.position.set(5.4, 2.15, 7.8);
  g.add(lampuPos);

  // warung Bu Imah (muka menghadap jalan, -x): dinding belakang x=8.4, meja x=5.9, jam di dinding belakang
  const papanKayu = toonMat("#ffffff", { map: texPapanKayu() });
  box(0.12, 2.5, 5.6, papanKayu, 8.4, 1.25, 13.6, g);
  for (const z of [10.8, 16.4]) box(2.6, 2.5, 0.1, papanKayu, 7.1, 1.25, z, g);
  const atapW = box(3.6, 0.05, 6.2, seng, 6.9, 2.6, 13.6, g);
  atapW.rotation.z = 0.12;
  for (const z of [11, 16.2]) box(0.12, 2.3, 0.12, kayu, 5.4, 1.15, z, g);
  // meja + toples + gelas + rak
  box(0.7, 0.75, 4.4, "#6b4b33", 6.1, 0.375, 13.6, g);
  box(0.84, 0.05, 4.6, "#8c6a4a", 6.1, 0.775, 13.6, g);
  const tutup = M("#b8362f"), kaca = toonMat("#c9d6d9", { raw: true, transparent: true, opacity: 0.55 });
  const isiToples = ["#c99a4a", "#d9c27a", "#8a4b2f", "#e0d6b8"];
  [11.7, 12.1, 15.1, 15.5].forEach((z, i) => {
    cyl(0.12, 0.12, 0.28, kaca, 6.25, 0.94, z, g, 14);
    cyl(0.1, 0.1, 0.18, isiToples[i % 4], 6.25, 0.9, z, g, 12);
    cyl(0.125, 0.125, 0.05, tutup, 6.25, 1.1, z, g, 14);
  });
  // gelas kopi (kopi hitam dalam gelas belimbing)
  const gelasM = toonMat("#cfd8db", { raw: true, transparent: true, opacity: 0.6 }), kopiM = M("#2a1a12");
  const gelas = {};
  for (const [nama, z, isi] of [["rahmat", 13.3, 0], ["tamu", 14.3, 1], ["cadang", 15.6, 1]]) {
    const gg = new THREE.Group();
    gg.position.set(5.95, 0.8, z);
    g.add(gg);
    cyl(0.045, 0.036, 0.11, gelasM, 0, 0.055, 0, gg, 12);
    const k = cyl(0.041, 0.034, 0.08, kopiM, 0, 0.042, 0, gg, 12);
    k.visible = !!isi;
    gelas[nama] = { g: gg, kopi: k };
  }
  // receh Rahmat (didorong balik)
  const receh = new THREE.Group();
  receh.position.set(6.3, 0.805, 13.05);
  g.add(receh);
  [[0, 0], [0.03, 0.02], [-0.02, 0.035], [0.01, -0.03]].forEach(([x, z], i) => {
    const c = cyl(0.022, 0.022, 0.006, i % 2 ? "#c9b26a" : "#a7abb3", x, 0.003 + i * 0.002, z, receh, 14);
    c.castShadow = false;
  });
  // sendok untuk mendorong receh / mengaduk
  const sendok = new THREE.Group();
  g.add(sendok);
  batang(V(0, 0, 0), V(0, 0.16, 0), 0.006, "#b9bcc4", sendok);
  // rak belakang + toples + termos + kompor
  box(0.36, 0.05, 3.6, "#6b4b33", 8.15, 1.55, 13.6, g);
  for (let i = 0; i < 7; i++) cyl(0.07, 0.07, 0.22, ["#3e6b8a", "#c9a04a", "#8a3e3e", "#e0d6b8"][i % 4], 8.15, 1.69, 12.1 + i * 0.48, g, 10);
  cyl(0.11, 0.11, 0.36, "#9a3b34", 7.9, 1.13, 15.6, g, 14);
  box(0.5, 0.06, 0.4, "#2c2c31", 7.95, 0.95, 11.8, g);
  box(0.5, 0.9, 0.5, "#4a4a50", 7.95, 0.45, 11.8, g);
  const ceret = cyl(0.12, 0.15, 0.22, "#a4a8ae", 7.95, 1.1, 11.8, g, 14);
  // renteng sachet (warna saja, tanpa merek)
  const sachetTex = canvasTex(64, 512, (c, w, h) => {
    const war = ["#c9352f", "#e0b23a", "#3b6fb0", "#6d4a2f", "#e8e0c8"];
    for (let y = 0; y < h; y += 46) {
      c.fillStyle = war[(y / 46) % war.length];
      c.fillRect(4, y + 2, w - 8, 42);
      c.fillStyle = "rgba(255,255,255,.35)";
      c.fillRect(10, y + 10, w - 20, 6);
    }
  });
  for (let i = 0; i < 5; i++) {
    const s = mk(new THREE.PlaneGeometry(0.16, 0.7), toonMat("#ffffff", { map: sachetTex, side: THREE.DoubleSide }), 5.45, 2.08, 11.6 + i * 0.9, g, { cast: false });
    s.rotation.y = Math.PI / 2;
  }
  // bangku tamu panjang di depan meja
  box(0.4, 0.06, 4.2, kayu, 5.05, 0.44, 13.6, g);
  for (const z of [11.8, 15.4]) box(0.32, 0.42, 0.08, kayuTua, 5.05, 0.21, z, g);
  // jam dinding analog di dinding belakang (menghadap -x)
  const jam = new THREE.Group();
  jam.position.set(8.33, 2.06, 13.6);
  jam.rotation.y = -Math.PI / 2;
  g.add(jam);
  const muka = mk(new THREE.CircleGeometry(0.21, 36), new THREE.MeshBasicMaterial({ map: texJam(), color: new THREE.Color(0.95, 0.85, 0.7) }), 0, 0, 0.012, jam, { cast: false });
  mk(new THREE.TorusGeometry(0.215, 0.02, 8, 36), M("#3b2a22"), 0, 0, 0.012, jam);
  const jarum = (pj, lb, c) => {
    const piv = new THREE.Group();
    piv.position.z = 0.02;
    jam.add(piv);
    mk(new THREE.BoxGeometry(lb, pj, 0.006), new THREE.MeshBasicMaterial({ color: c }), 0, pj / 2 - 0.02, 0, piv, { cast: false });
    return piv;
  };
  const jamJ = jarum(0.11, 0.018, "#1d1713"), menitJ = jarum(0.17, 0.012, "#1d1713"), detikJ = jarum(0.18, 0.005, "#b3241f");
  jam.userData.set = (jj, mm, ss) => {
    menitJ.rotation.z = -((mm + ss / 60) / 60) * Math.PI * 2;
    jamJ.rotation.z = -(((jj % 12) + mm / 60) / 12) * Math.PI * 2;
    detikJ.rotation.z = -(Math.floor(ss) / 60) * Math.PI * 2;
  };
  const bohlamW = cahaya(mk(new THREE.SphereGeometry(0.07, 12, 8), glow(new THREE.Color(3.5, 2.4, 1.1)), 6.9, 2.25, 13.2, g));
  const lampuW = new THREE.PointLight("#ffbf6e", 8, 9, 1.6);
  lampuW.position.set(6.8, 2.15, 13.2);
  g.add(lampuW);
  batang(V(6.9, 2.6, 13.2), V(6.9, 2.3, 13.2), 0.006, "#111", g);
  // pengisi hangat di wajah pelanggan (dari arah lampu warung)
  // Eps 2: jam kecil di tiang pos ojek (menghadap jalan) + rolling door warung (turun dari atap depan)
  const jamPos = buatJam(g, V(3.515, 1.92, 10), -Math.PI / 2, 0.17);
  const pintu = new THREE.Group();
  pintu.position.set(5.32, 2.3, 13.6);
  g.add(pintu);
  const sengPintu = toonMat("#8f97a3", { map: texSeng() });
  const daun = box(0.035, 1, 5.5, sengPintu, 0, -0.5, 0, pintu);
  const bawah = box(0.06, 0.05, 5.5, "#4b4f57", 0, -1, 0, pintu);
  cyl(0.16, 0.16, 5.6, "#5f6670", 0.06, 0.02, 0, pintu, 14).rotation.x = Math.PI / 2;
  pintu.userData.turun = (u) => {
    const tinggi = 0.06 + 2.22 * u;
    daun.scale.y = tinggi;
    daun.position.y = -tinggi / 2;
    bawah.position.y = -tinggi;
    return pintu.localToWorld(V(-0.05, -tinggi, 0));
  };
  pintu.userData.turun(0);
  return { g, jam, jamPos, pintu, gelas, receh, sendok, lampuPos, lampuW, bohlamPos, bohlamW, ceret };
}

function setRumah12(scene) {
  const g = new THREE.Group();
  scene.add(g);
  const o = LOK.rumah;
  g.position.copy(o);
  const r = rng(44);
  const jalanG = mk(new THREE.PlaneGeometry(3, 80), M("#4a4a4c"), 0, 0, -30, g, { cast: false });
  jalanG.rotation.x = -Math.PI / 2;
  const tanah = mk(new THREE.PlaneGeometry(40, 80), M("#2b2a22"), 0, -0.01, -30, g, { cast: false });
  tanah.rotation.x = -Math.PI / 2;
  // tembok tetangga kiri (gelap) + rumah-rumah lain
  box(0.25, 2.2, 30, toonMat("#ffffff", { map: texTembok("#8b8f8a", 0.9) }), -2.2, 1.1, -12, g);
  g.add(rumahKampung(V(-7.5, 0, -6), { w: 7, d: 6, h: 3, warna: "#9aa7a0", atap: "#4f4a4a", yaw: Math.PI / 2, lampu: false }));
  g.add(rumahKampung(V(7.5, 0, -6), { w: 7, d: 6, h: 3, warna: "#b3a98f", atap: "#5d4237", yaw: -Math.PI / 2, lampu: true }));
  g.add(rumahKampung(V(-7.5, 0, -34), { w: 7, d: 6, h: 3, warna: "#a39a8a", atap: "#5d4237", yaw: Math.PI / 2, lampu: false }));
  // rumah tua No. 12 (kanan gang, muka ke -x), pagar di x=2.4
  const rumah = rumahKampung(V(7.6, 0, -20), { w: 8, d: 6, h: 3.1, warna: "#a79f88", kotor: 1, atap: "#4a3a33", yaw: -Math.PI / 2, lampu: false, lubang: true });
  g.add(rumah);
  // genteng hilang: beberapa kotak gelap di atap
  for (let i = 0; i < 5; i++) box(0.5, 0.1, 0.4, "#0e0f14", 6.4 + r() * 1.5, 3.85 + r() * 0.3, -22.5 + r() * 5, g, { cast: false });
  // rumput liar tinggi di halaman
  const rumputM = M("#3e5530"), rumputM2 = M("#566b3a");
  for (let i = 0; i < 260; i++) {
    const x = 2.65 + r() * (r() < 0.7 ? 0.65 : 4.4), z = -25.2 + r() * 10.4;
    if (x > 3.25 && z > -24.1 && z < -15.9) continue; // teras & rumah
    if (z > -21.3 && z < -19.5 && x > 2.6 && x < 3.3 && r() < 0.8) continue; // jalan setapak dari gerbang
    const c = mk(new THREE.ConeGeometry(0.05 + r() * 0.05, 0.5 + r() * 0.9, 4), r() < 0.5 ? rumputM : rumputM2, x, 0.3, z, g, { cast: false });
    c.rotation.set((r() - 0.5) * 0.5, r() * 3, (r() - 0.5) * 0.5);
  }
  // pagar besi berkarat + gerbang + tiang bata
  const karat = M("#5b3524"), karat2 = M("#7a4329");
  const tiangB = toonMat("#ffffff", { map: texTembok("#8a7f72", 1) });
  for (const z of [-24.8, -21.1, -18.9, -15.2]) box(0.34, 1.5, 0.34, tiangB, 2.4, 0.75, z, g);
  const pagarBar = (z0, z1, p) => {
    for (let z = z0; z <= z1; z += 0.16) box(0.03, 1.15, 0.03, (Math.round(z * 10) % 3) ? karat : karat2, 0, 0.62, z, p);
    for (const y of [0.15, 1.1]) box(0.05, 0.05, z1 - z0, karat, 0, y, (z0 + z1) / 2, p);
  };
  const pagarG = new THREE.Group();
  pagarG.position.x = 2.4;
  g.add(pagarG);
  pagarBar(-24.6, -21.3, pagarG);
  pagarBar(-18.7, -15.4, pagarG);
  const gerbang = new THREE.Group();
  gerbang.position.set(2.4, 0, -21.0);
  g.add(gerbang);
  for (let z = 0.15; z <= 1.95; z += 0.15) box(0.03, 1.2, 0.03, karat, 0, 0.65, z, gerbang);
  for (const y of [0.15, 1.2]) box(0.05, 0.05, 1.9, karat, 0, y, 1.0, gerbang);
  // papan DIJUAL berkarat (diikat kawat di gerbang, menghadap jalan)
  const papan = mk(new THREE.PlaneGeometry(0.9, 0.55), new THREE.MeshBasicMaterial({
    map: texPapan([
      { teks: "DIJUAL", font: "900 116px 'Archivo Black', Arial", y: 0.42, warna: "#a8231d" },
      { teks: "HUB. 08•• ••• ••12", font: "700 40px Inter, Arial", y: 0.82, warna: "#3a2a24", alpha: 0.5 },
    ], { karat: true, bg: "#d9cfb6", tepi: "#6b2a1e" }),
    color: new THREE.Color(0.8, 0.76, 0.7),
  }), -0.05, 0.85, 0.95, gerbang, { cast: false });
  papan.rotation.y = -Math.PI / 2;
  papan.rotation.z = 0.04;
  // pelat nomor rumah "12" di tiang
  const pelat = mk(new THREE.PlaneGeometry(0.26, 0.2), new THREE.MeshBasicMaterial({
    map: texPapan([{ teks: "12", font: "900 170px 'Archivo Black', Arial", y: 0.55, warna: "#e9e2cf" }], { w: 256, h: 196, bg: "#28406a", tepi: "#18263f" }),
    color: new THREE.Color(0.75, 0.75, 0.8),
  }), 2.22, 1.22, -18.9, g, { cast: false });
  pelat.rotation.y = -Math.PI / 2;
  // pintu rumah (bisa menutup) — engsel di sisi kiri, rumah muka ke -x
  // pintu (engsel di z=-21.89; membuka ke luar = rotasi negatif). Lubang pintu: z -21.89..-20.99 di x=4.6
  const pintuPiv = new THREE.Group();
  pintuPiv.position.set(4.6, 0, -21.89);
  g.add(pintuPiv);
  const daun = box(0.05, 1.93, 0.88, "#3b2a20", -0.03, 0.97, 0.45, pintuPiv);
  // lampu jalan gang (redup, berkedip)
  const lampuG = lampuJalan(V(-1.9, 0, -14), 1, g, true);
  lampuG.userData.spot.intensity = 30;
  // dicerminkan: rumah di KIRI gang (sisi turun Sari yang membonceng menyamping); teks dibalik lagi agar terbaca
  g.scale.x = -1;
  papan.scale.x = -1;
  pelat.scale.x = -1;
  return { g, gerbang, papan, pelat, pintuPiv, daun, lampuG };
}

function setKamar(scene) {
  // kamar gelap warga; jendela menghadap jalan (+x); dua siluet; gorden geser
  const g = new THREE.Group();
  scene.add(g);
  const o = LOK.kamar;
  g.position.copy(o);
  const dind = toonMat("#ffffff", { map: texTembok("#5a5f73", 0.7) });
  const W = 5, D = 6, H = 2.8, xj = 2.5; // dinding jendela di x=+2.5 lokal
  box(W, 0.05, D, "#2a2622", 0, 0, 0, g);
  box(W, 0.05, D, "#24252c", 0, H, 0, g);
  box(0.1, H, D, dind, -W / 2, H / 2, 0, g);
  for (const s of [-1, 1]) box(W, H, 0.1, dind, 0, H / 2, (s * D) / 2, g);
  // dinding jendela dengan lubang (z -1.2..1.2, y 0.9..2.1)
  box(0.12, 0.9, D, dind, xj, 0.45, 0, g);
  box(0.12, H - 2.1, D, dind, xj, (H + 2.1) / 2, 0, g);
  for (const s of [-1, 1]) box(0.12, 1.2, D / 2 - 1.2, dind, xj, 1.5, s * (1.2 + (D / 2 - 1.2) / 2), g);
  box(0.16, 0.06, 2.5, "#3b2a20", xj, 0.9, 0, g);
  box(0.16, 0.06, 2.5, "#3b2a20", xj, 2.1, 0, g);
  box(0.06, 1.2, 0.06, "#3b2a20", xj, 1.5, 0, g);
  // atap pelana di atas kamar (bubungan sejajar z)
  for (const s of [-1, 1]) {
    const a = box(W / 2 + 0.7, 0.08, D + 0.8, "#5d4237", (s * (W / 2 + 0.6)) / 2, H + 0.62, 0, g);
    a.rotation.z = -s * 0.45;
  }
  // gorden kain bermotif pudar
  const kainTex = canvasTex(128, 256, (c, w, h) => {
    c.fillStyle = "#6e5a7a";
    c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) {
      c.fillStyle = "rgba(0,0,0,.18)";
      c.fillRect(x, 0, 7, h);
    }
    c.fillStyle = "rgba(230,200,150,.35)";
    for (let y = 20; y < h; y += 46) for (let x = 12; x < w; x += 40) {
      c.beginPath();
      c.arc(x + (y % 2) * 20, y, 7, 0, 7);
      c.fill();
    }
  });
  const kainM = toonMat("#ffffff", { map: kainTex, side: THREE.DoubleSide });
  const gorden = [-1, 1].map((s) => {
    const p = mk(new THREE.PlaneGeometry(1.3, 1.45, 6, 1), kainM, xj - 0.12, 1.5, 0, g);
    p.rotation.y = -Math.PI / 2;
    p.userData.s = s;
    return p;
  });
  // dua siluet warga (kepala + bahu), membelakangi kamera
  const silM = M("#0d0e14");
  const siluet = [[-0.55, 1.38], [0.5, 1.5]].map(([z, y]) => {
    const s = new THREE.Group();
    s.position.set(xj - 0.55, 0, z);
    g.add(s);
    const badan = mk(new THREE.CapsuleGeometry(0.24, 0.7, 6, 16), silM, 0, y - 0.82, 0, s);
    badan.scale.set(0.62, 1, 1.15);
    mk(new THREE.CylinderGeometry(0.06, 0.07, 0.14, 10), silM, 0.01, y - 0.17, 0, s);
    mk(new THREE.SphereGeometry(0.135, 16, 12), silM, 0.02, y, 0, s);
    const sang = mk(new THREE.SphereGeometry(0.145, 16, 12, 0, 6.29, 0, 1.6), M("#141016"), 0.02, y + 0.03, 0, s);
    sang.rotation.z = 0.15;
    return s;
  });
  // cahaya bulan masuk jendela
  const masuk = new THREE.SpotLight("#9fb3ff", 25, 9, 0.5, 0.8, 1.5);
  masuk.position.set(xj + 3, 3.0, 0);
  masuk.target.position.set(-1, 0.5, 0);
  g.add(masuk, masuk.target);
  return { g, gorden, siluet };
}

// ---------- Eps 2: pertigaan sawah + jembatan tua ----------
// Lokal (g.position = LOK.jembatan): jalan lurus x=0 ke -z; pertigaan z=24 (cabang ke -x, belok kiri); sungai z -8..-28
// mengalir sepanjang x; jembatan beton + pagar besi; satu bagian pagar kanan lebih baru + plakat "DIPERBAIKI 2014".
function texPapanArah() {
  return canvasTex(512, 160, (c, w, h) => {
    const r = rng(44);
    for (let y = 0; y < h; y += 40) {
      const v = 0.8 + r() * 0.25;
      c.fillStyle = `rgb(${(122 * v) | 0},${(92 * v) | 0},${(60 * v) | 0})`;
      c.fillRect(0, y, w, 40);
      c.fillStyle = "rgba(30,18,10,.6)";
      c.fillRect(0, y, w, 3);
    }
    c.fillStyle = "rgba(240,232,210,.95)";
    c.font = "900 78px 'Archivo Black', Arial";
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.fillText("JEMBATAN", 34, h / 2 + 4);
    // panah lurus ke depan
    c.beginPath();
    c.moveTo(452, 26); c.lineTo(492, 78); c.lineTo(466, 78); c.lineTo(466, 136); c.lineTo(438, 136); c.lineTo(438, 78); c.lineTo(412, 78);
    c.closePath();
    c.fill();
    c.strokeStyle = "#2a1c12";
    c.lineWidth = 8;
    c.strokeRect(4, 4, w - 8, h - 8);
  });
}
function setJembatan(scene) {
  const g = new THREE.Group();
  g.position.copy(LOK.jembatan);
  scene.add(g);
  R = rng(77);
  const jalanLurus = (lebar, panjang, x, z, ulang, parent = g, y = 0) => {
    const a = mk(new THREE.PlaneGeometry(lebar, panjang), toonMat("#ffffff", { map: texAspal(ulang) }), x, y, z, parent, { cast: false });
    a.rotation.x = -Math.PI / 2;
    for (const s of [-1, 1]) {
      const b = mk(new THREE.PlaneGeometry(2.4, panjang), M("#3b3428"), x + s * 3.2, y - 0.01, z, parent, { cast: false });
      b.rotation.x = -Math.PI / 2;
      box(0.9, 0.3, panjang, "#2f2a21", x + s * 4.85, y - 0.16, z, parent, { cast: false });
    }
    return a;
  };
  jalanLurus(4, 108, 0, 46, 11); // pendekat z 100..-8
  jalanLurus(4, 62, 0, -59, 6); // seberang z -28..-90
  const cab = new THREE.Group();
  cab.position.set(-31.3, 0.003, 24);
  cab.rotation.y = Math.PI / 2;
  g.add(cab);
  jalanLurus(4, 57.4, 0, 0, 6, cab); // cabang kiri x -2.6..-60
  // sawah kiri-kanan (turun 0.25), terpotong sungai
  const sawahM = toonMat("#ffffff", { map: texSawah([10, 17]) });
  for (const s of [-1, 1]) {
    for (const [z, pj] of [[46, 108], [-69, 82]]) {
      const sw = mk(new THREE.PlaneGeometry(120, pj), sawahM, s * 64.4, -0.25, z, g, { cast: false });
      sw.rotation.x = -Math.PI / 2;
      for (let zz = z + pj / 2 - 6; zz > z - pj / 2; zz -= 14) box(120, 0.22, 0.5, "#3a3326", s * 64.4, -0.14, zz, g, { cast: false });
    }
  }
  const kilapM = new THREE.MeshBasicMaterial({ color: "#7f95c9", transparent: true, opacity: 0.3, depthWrite: false });
  for (let i = 0; i < 40; i++) {
    const zz = R() < 0.6 ? 2 + R() * 66 : -32 - R() * 70;
    const k = cahaya(mk(new THREE.PlaneGeometry(1 + R() * 4, 0.1 + R() * 0.25), kilapM, (R() < 0.5 ? -1 : 1) * (8 + R() * 50), -0.1, zz, g));
    k.rotation.x = -Math.PI / 2;
  }
  // sungai: talud batu, air gelap, kilap bulan mengalir, kabut tipis
  const batuM = toonMat("#ffffff", { map: texTembok("#55544c", 0.8) });
  for (const z of [-8.1, -27.9]) box(300, 2.6, 0.4, batuM, 0, -1.3, z, g, { cast: false });
  const air = mk(new THREE.PlaneGeometry(300, 19.4), M("#0c1428"), 0, -2.3, -18, g, { cast: false });
  air.rotation.x = -Math.PI / 2;
  const arusM = new THREE.MeshBasicMaterial({ color: "#8ea4d8", transparent: true, opacity: 0.42, depthWrite: false });
  const arus = [];
  for (let i = 0; i < 70; i++) {
    const k = cahaya(mk(new THREE.PlaneGeometry(0.8 + R() * 3, 0.05 + R() * 0.12), arusM, 0, -2.28, -9 - R() * 18, g));
    k.rotation.x = -Math.PI / 2;
    k.userData.x0 = (R() - 0.5) * 120;
    k.userData.v = 0.6 + R() * 0.8;
    arus.push(k);
  }
  const kabutM = new THREE.MeshBasicMaterial({ color: "#6f7fb3", transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide });
  const kabut = [];
  for (let i = 0; i < 5; i++) {
    const k = cahaya(mk(new THREE.PlaneGeometry(60, 14), kabutM, 0, -1.9 + i * 0.32, -18 + (R() - 0.5) * 3, g));
    k.rotation.x = -Math.PI / 2;
    k.userData.x0 = (R() - 0.5) * 20;
    kabut.push(k);
  }
  // jembatan: dek beton, aspal tipis, kerb, dua pilar, pagar besi bertiang beton
  const beton = "#6e6c65", betonBaru = "#a9aaa5";
  box(4.9, 0.5, 20.4, beton, 0, -0.25, -18, g);
  const dekAspal = mk(new THREE.PlaneGeometry(4, 20.4), toonMat("#ffffff", { map: texAspal(3) }), 0, 0.006, -18, g, { cast: false });
  dekAspal.rotation.x = -Math.PI / 2;
  for (const s of [-1, 1]) box(0.36, 0.2, 20.4, "#7d7b73", s * 2.27, 0.1, -18, g);
  for (const z of [-14.6, -21.4]) {
    box(1.1, 2.3, 3.6, beton, 0, -1.35, z, g);
    box(4.6, 0.3, 0.6, "#5f5d57", 0, -0.62, z, g);
  }
  const pagar = { lama: [], baru: [] };
  const tiangZ = [];
  for (let z = -8.4; z >= -27.7; z -= 2.15) tiangZ.push(z);
  const bagianBaru = (s, z) => s > 0 && z <= -14.8 && z >= -21.2;
  for (const s of [-1, 1]) {
    tiangZ.forEach((z, i) => {
      const baru = bagianBaru(s, z);
      box(0.2, 0.92, 0.2, baru ? betonBaru : "#87847b", s * 2.27, 0.66, z, g);
      if (i < tiangZ.length - 1) {
        const z2 = tiangZ[i + 1], segBaru = baru && bagianBaru(s, z2);
        for (const y of [0.62, 1.0]) {
          const r = batang(V(s * 2.27, y, z - 0.1), V(s * 2.27, y, z2 + 0.1), 0.035, segBaru ? "#e6e8ea" : "#a29a86", g);
          (segBaru ? pagar.baru : pagar.lama).push(r);
        }
      }
    });
  }
  // pilar ujung + plakat di pilar kanan sisi pendekat (menghadap +z)
  for (const s of [-1, 1]) for (const z of [-7.85, -28.15]) box(0.52, 1.35, 0.52, "#7a776e", s * 2.32, 0.675, z, g);
  const plakatTex = texPapan([
    { teks: "DIPERBAIKI", font: "900 74px 'Archivo Black', Arial", y: 0.36, warna: "#26241f" },
    { teks: "2014", font: "900 104px 'Archivo Black', Arial", y: 0.72, warna: "#26241f" },
  ], { bg: "#b9b5a6", tepi: "#5e5a50" });
  const plakat = mk(new THREE.PlaneGeometry(0.46, 0.23), new THREE.MeshBasicMaterial({ map: plakatTex, color: new THREE.Color(0.62, 0.6, 0.56) }), 2.32, 0.95, -7.585, g, { cast: false });
  // papan penunjuk arah di pertigaan (menghadap motor yang datang dari +z)
  cyl(0.06, 0.07, 2.4, "#4a3828", 2.95, 1.2, 27.4, g, 8);
  const papanArah = mk(new THREE.PlaneGeometry(1.7, 0.53), new THREE.MeshBasicMaterial({ map: texPapanArah(), color: new THREE.Color(0.62, 0.58, 0.52) }), 2.95, 2.1, 27.46, g, { cast: false });
  // lampu jalan redup di sudut pertigaan (kanan)
  const lampuPertigaan = lampuJalan(V(3.5, 0, 31.8), -1, g, true);
  // penanda yang berulang di montase belok: rumpun bambu + tiang listrik di sudut pertigaan
  g.add(bambu(V(-4.9, 0, 29.8), 8, R));
  g.add(bambu(V(-5.6, 0, 18.6), 6, R));
  g.add(pisang(V(4.9, 0, 31.5), R));
  let prev = null;
  for (let z = 88; z > -100; z -= 32) {
    const top = tiangListrik(V(3.6, 0, z), g);
    if (prev) for (let k = 0; k < 3; k++) kabel(prev[k], top[k], g);
    prev = top;
  }
  for (let z = 100; z > -110; z -= 9 + R() * 14) for (const s of [-1, 1]) if (Math.abs(z - 24) > 8 && (z > -6 || z < -30)) g.add(pohon(V(s * (14 + R() * 50), 0, z), R, 1.2 + R() * 0.8));
  for (let x = -14; x > -62; x -= 11 + R() * 8) g.add(pohon(V(x, 0, 30 + R() * 6), R, 1.2 + R() * 0.6));
  // lampu jalan redup di ujung jembatan (kiri)
  const lampu = lampuJalan(V(-2.7, 0, -5.2), 1, g, true);
  // gunung siluet
  const gunungM = new THREE.MeshBasicMaterial({ color: "#121a36", fog: false });
  for (const [x, z, r, h] of [[-80, -260, 90, 55], [70, -300, 120, 70], [-170, -160, 80, 40], [160, -120, 90, 45]]) {
    const m = mk(new THREE.ConeGeometry(r, h, 6), gunungM, x, h / 2 - 4, z, g, { cast: false });
    m.layers.set(1);
  }
  const update = (t) => {
    arus.forEach((k) => (k.position.x = ((k.userData.x0 + t * k.userData.v + 60) % 120) - 60));
    kabut.forEach((k, i) => (k.position.x = k.userData.x0 + Math.sin(t * 0.07 + i) * 4 + t * 0.25));
  };
  return { g, lampu, lampuPertigaan, plakat, papanArah, pagar, update };
}

// ---------- langit ----------
function langit(scene) {
  const geo = new THREE.SphereGeometry(190, 32, 16);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: { atas: { value: new THREE.Color("#04060e") }, ufuk: { value: new THREE.Color("#141c3c") } },
    vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader: `uniform vec3 atas, ufuk; varying vec3 vP;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      void main(){ float y = clamp(vP.y, 0.0, 1.0); vec3 c = mix(ufuk, atas, pow(y, 0.45));
        vec2 q = floor(vec2(atan(vP.z, vP.x) * 260.0, vP.y * 260.0)); float s = step(0.9975, h(q)) * smoothstep(0.08, 0.4, y);
        gl_FragColor = vec4(c + s * 0.55, 1.0); }`,
  });
  const sky = new THREE.Mesh(geo, mat);
  sky.layers.set(1);
  sky.frustumCulled = false;
  scene.add(sky);
  const arah = V(-0.42, 0.5, -1).normalize();
  const bulan = new THREE.Mesh(new THREE.CircleGeometry(5.2, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.4, 2.1), fog: false }));
  bulan.layers.set(1);
  scene.add(bulan);
  const halo = new THREE.Mesh(new THREE.CircleGeometry(14, 40), new THREE.MeshBasicMaterial({ color: "#3a4a86", transparent: true, opacity: 0.35, fog: false, depthWrite: false }));
  halo.layers.set(1);
  scene.add(halo);
  return { sky, bulan, halo, arah };
}

export function buildDunia(scene) {
  scene.fog = new THREE.Fog(KABUT, 18, 95);
  const L = langit(scene);
  const jalan = setJalan(scene);
  const pangkalan = setPangkalan(scene);
  const rumah = setRumah12(scene);
  const kamar = setKamar(scene);
  const jembatan = setJembatan(scene);
  const hemi = new THREE.HemisphereLight("#4a5c9c", "#1a1622", 1.7);
  scene.add(hemi);
  const bulanL = new THREE.DirectionalLight("#a9bcff", 1.5);
  bulanL.castShadow = true;
  bulanL.shadow.mapSize.set(2048, 2048);
  Object.assign(bulanL.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 120 });
  bulanL.shadow.bias = -0.0006;
  bulanL.shadow.normalBias = 0.02;
  scene.add(bulanL, bulanL.target);
  // pengisi dingin lemah dari depan kamera (agar wajah terbaca di bayangan)
  const isi = new THREE.DirectionalLight("#8f9fe0", 0.85);
  scene.add(isi, isi.target);
  // cahaya lampu jalan yang lewat di wajah (shot 15)
  const lewat = new THREE.PointLight("#ffb46a", 0, 6, 1.8);
  scene.add(lewat);
  const D = { L, jalan, pangkalan, rumah, kamar, jembatan, hemi, bulanL, isi, lewat };
  // fokus: titik pusat aksi shot (bayangan bulan mengikuti), kamera untuk langit/bulan
  D.fokus = (p, cam) => {
    bulanL.target.position.copy(p);
    bulanL.position.copy(p).addScaledVector(L.arah, 60);
    bulanL.target.updateMatrixWorld();
    L.sky.position.copy(cam.position);
    L.bulan.position.copy(cam.position).addScaledVector(L.arah, 170);
    L.bulan.lookAt(cam.position);
    L.halo.position.copy(cam.position).addScaledVector(L.arah, 172);
    L.halo.lookAt(cam.position);
    isi.position.copy(cam.position).add(V(0, 1.5, 0));
    isi.target.position.copy(p);
    isi.target.updateMatrixWorld();
  };
  D.tampil = (nama) => {
    jalan.g.visible = nama === "jalan" || nama === "kamar";
    pangkalan.g.visible = nama === "jalan" || nama === "warung";
    rumah.g.visible = nama === "rumah";
    kamar.g.visible = nama === "kamar";
    jembatan.g.visible = nama === "jembatan";
  };
  return D;
}
