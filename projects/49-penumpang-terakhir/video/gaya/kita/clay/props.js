// Robot costumes and effects: chef hat, peci + batik shirt, receipt of questions, sparkles, steam.
import { THREE, RoundedBoxGeometry, canvasTex, clay, mesh, rng, clothBump } from "./core.js";

export function chefHat() {
  const g = new THREE.Group();
  const m = clay("#f6f4ef", { rough: 0.85, bump: 1.2, bumpMap: clothBump, sheen: 0.5 });
  const band = mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.08, 32), m);
  band.position.y = 0.04;
  g.add(band);
  const r = rng(4);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const puff = mesh(new THREE.SphereGeometry(0.085, 20, 14), m);
    puff.position.set(Math.cos(a) * 0.08, 0.15 + r() * 0.03, Math.sin(a) * 0.08);
    g.add(puff);
  }
  const top = mesh(new THREE.SphereGeometry(0.1, 20, 14), m);
  top.position.y = 0.19;
  g.add(top);
  g.rotation.z = -0.12;
  return g;
}

export function hardHat() {
  const g = new THREE.Group();
  const m = clay("#f2b51f", { rough: 0.35, bump: 0.2, sheen: 0.1 });
  const shell = mesh(new THREE.SphereGeometry(0.15, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), m);
  shell.scale.set(1, 0.85, 0.95);
  g.add(shell);
  const brim = mesh(new THREE.CylinderGeometry(0.17, 0.175, 0.018, 40), m);
  brim.scale.set(1, 1, 1.1);
  brim.position.set(0, 0.005, 0.02);
  g.add(brim);
  const ridge = mesh(new RoundedBoxGeometry(0.03, 0.03, 0.26, 2, 0.012), m);
  ridge.position.y = 0.11;
  g.add(ridge);
  g.rotation.z = -0.1;
  return g;
}

export function peci() {
  const g = new THREE.Group();
  const m = new THREE.MeshPhysicalMaterial({ color: "#2a2430", roughness: 0.8, sheen: 1, sheenRoughness: 0.4, sheenColor: new THREE.Color("#9a8fb0") });
  const cap = mesh(new THREE.CylinderGeometry(0.135, 0.15, 0.13, 40, 1), m);
  cap.scale.z = 0.72;
  cap.position.y = 0.06;
  g.add(cap);
  const top = mesh(new THREE.SphereGeometry(0.135, 32, 10, 0, Math.PI * 2, 0, Math.PI * 0.18), m);
  top.scale.set(1, 0.6, 0.72);
  top.position.y = 0.1;
  g.add(top);
  g.rotation.z = 0.04;
  return g;
}

function batikTex() {
  return canvasTex(512, 256, (c, w, h) => {
    c.fillStyle = "#6b3f1f";
    c.fillRect(0, 0, w, h);
    // parang-like diagonal bands with dots
    for (let k = -h; k < w + h; k += 46) {
      c.strokeStyle = "#e3c27a";
      c.lineWidth = 10;
      c.beginPath();
      c.moveTo(k, 0);
      c.lineTo(k + h, h);
      c.stroke();
      c.strokeStyle = "#2b1a10";
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(k + 16, 0);
      c.lineTo(k + 16 + h, h);
      c.stroke();
      c.fillStyle = "#f1dfb0";
      for (let y = 10; y < h; y += 24) {
        c.beginPath();
        c.arc(k + 30 + y, y, 4, 0, 7);
        c.fill();
      }
    }
  });
}

export function batikShirt() {
  const g = new THREE.Group();
  const m = clay("#ffffff", { map: batikTex(), rough: 0.8, bump: 0.8, bumpMap: clothBump, sheen: 0.4 });
  const shirt = mesh(new RoundedBoxGeometry(0.455, 0.15, 0.375, 6, 0.07), m);
  shirt.position.y = 0.145;
  g.add(shirt);
  return g;
}

function questionsTex() {
  const qs = [
    "PERTANYAAN SINGKAT",
    "1. Jualan apa?",
    "2. Target pasar?",
    "3. Budget berapa?",
    "4. Warna apa?",
    "5. Target umur?",
    "6. Mau ada blog?",
    "7. Font apa?",
    "8. Dark mode?",
    "9. Logo ada?",
    "10. Mau pakai AI?",
    "11. Login Google?",
    "12. Bayar pakai apa?",
    "13. Ada promo?",
    "14. Yakin?",
    "15. Beneran yakin?",
    "16. Kalau error?",
    "17. Deadline kapan?",
    "18. Boleh tanya lagi?",
  ];
  return canvasTex(256, 2048, (c, w, h) => {
    c.fillStyle = "#fbfaf6";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#3a352c";
    c.textAlign = "left";
    qs.forEach((q, i) => {
      c.font = i ? "700 19px Nunito" : "900 20px Nunito";
      c.fillText(q, 18, 50 + i * 104);
      c.strokeStyle = "rgba(0,0,0,0.12)";
      c.strokeRect(18, 68 + i * 104, 18, 18);
    });
    c.fillStyle = "rgba(0,0,0,0.06)";
    for (let y = 0; y < h; y += 6) c.fillRect(0, y, w, 1);
  });
}

// ribbon along a curve: from the bot's front, across the desk, over the edge, onto the floor
export function receipt(path) {
  const curve = new THREE.CatmullRomCurve3(path);
  const N = 160,
    W = 0.11;
  const pos = [],
    uv = [],
    idx = [];
  const len = curve.getLength();
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const p = curve.getPointAt(u);
    const wob = Math.sin(u * 40) * 0.004;
    pos.push(p.x - W / 2, p.y + wob, p.z, p.x + W / 2, p.y + wob, p.z);
    uv.push(0, 1 - (u * len) / 1.6, 1, 1 - (u * len) / 1.6);
    if (i < N) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const tex = questionsTex();
  tex.wrapT = THREE.RepeatWrapping;
  const m = mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8, side: THREE.DoubleSide }));
  m.userData.setProgress = (k) => geo.setDrawRange(0, Math.round(Math.max(0, Math.min(1, k)) * N) * 6);
  m.userData.setProgress(0);
  return m;
}

const starTex = canvasTex(128, 128, (c, w) => {
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,230,1)");
  g.addColorStop(0.25, "rgba(255,240,170,0.6)");
  g.addColorStop(1, "rgba(255,240,170,0)");
  c.fillStyle = g;
  c.fillRect(0, 0, w, w);
  c.fillStyle = "#fffbe0";
  c.beginPath();
  c.moveTo(64, 4);
  c.quadraticCurveTo(70, 58, 124, 64);
  c.quadraticCurveTo(70, 70, 64, 124);
  c.quadraticCurveTo(58, 70, 4, 64);
  c.quadraticCurveTo(58, 58, 64, 4);
  c.fill();
});
const puffTex = canvasTex(128, 128, (c, w) => {
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,0.9)");
  g.addColorStop(0.6, "rgba(235,235,245,0.45)");
  g.addColorStop(1, "rgba(235,235,245,0)");
  c.fillStyle = g;
  c.fillRect(0, 0, w, w);
});

// camera-facing quads (the group is turned to face the camera each frame)
const PLANE = new THREE.PlaneGeometry(1, 1);
// placed around an anchor; update(k, t) drives them from timeline time
export function sparkles(n = 7, seed = 3) {
  const g = new THREE.Group();
  const r = rng(seed);
  const items = [];
  for (let i = 0; i < n; i++) {
    const s = new THREE.Mesh(PLANE, new THREE.MeshBasicMaterial({ map: starTex, color: new THREE.Color(1.6, 1.5, 1.0), transparent: true, depthWrite: false }));
    const a = r() * Math.PI * 2;
    items.push({ s, x: Math.cos(a) * (0.28 + r() * 0.15), y: 0.15 + r() * 0.45, z: 0.2 + r() * 0.05, ph: r() * 6, size: 0.12 + r() * 0.12 });
    g.add(s);
  }
  g.userData.update = (k, t) => {
    for (const it of items) {
      const tw = 0.6 + 0.4 * Math.sin(t * 9 + it.ph);
      it.s.scale.setScalar(it.size * k * tw);
      it.s.position.set(it.x, it.y + k * 0.05, it.z);
      it.s.material.opacity = k;
      it.s.visible = k > 0.01;
    }
  };
  g.userData.update(0, 0);
  return g;
}

export function steam(n = 6, seed = 8) {
  const g = new THREE.Group();
  const r = rng(seed);
  const items = [];
  for (let i = 0; i < n; i++) {
    const s = new THREE.Mesh(PLANE, new THREE.MeshBasicMaterial({ map: puffTex, transparent: true, depthWrite: false }));
    items.push({ s, x: (r() - 0.5) * 0.3, ph: r(), sp: 0.7 + r() * 0.5 });
    g.add(s);
  }
  g.userData.update = (k, t) => {
    for (const it of items) {
      const life = (t * it.sp + it.ph) % 1;
      it.s.position.set(it.x + Math.sin(life * 6 + it.ph * 9) * 0.04, 0.4 + life * 0.5, 0.25);
      it.s.scale.setScalar((0.08 + life * 0.18) * k);
      it.s.material.opacity = k * (1 - life) * 0.9;
      it.s.visible = k > 0.01;
    }
  };
  g.userData.update(0, 0);
  return g;
}
