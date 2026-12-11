// Ep 50 "Satu Miliar, Tujuh Hari": unit rusun dari set kit 60 (flat.js), diubah untuk satu penghuni:
// barang adik & rak kunci dibuang, pintu berengsel (bisa dibuka), jam dinding bermuka, kotak + kartu aturan dan
// makanan di meja, lampu "terang" (hari 1–2) dan "gelap" (hari 3, jam dua pagi).
import { THREE, RoundedBoxGeometry, canvasTex, rng } from "../kita/toon/core.js";
import { toonMat } from "../kita/toon/toonstage.js";

export const DOOR = { x: -0.45, z: -2.2, w: 0.9, h: 2.05 };
export const HANDLE = new THREE.Vector3(DOOR.x + 0.34, 1.0, DOOR.z + 0.05);
export const PEEP = new THREE.Vector3(DOOR.x, 1.55, DOOR.z);
export const RACK = new THREE.Vector3(0.36, 1.56, DOOR.z + 0.02);
export const NAYLA = { x: -1.35, z: 1.55 };
const ROOM = { x0: -2.0, x1: 1.6, z1: 2.9, h: 2.6 };

function mesh(g, m, { cast = true, receive = true } = {}) {
  const o = new THREE.Mesh(g, m);
  o.castShadow = cast;
  o.receiveShadow = receive;
  return o;
}
const box = (w, h, d, m, r = 0) => mesh(r ? new RoundedBoxGeometry(w, h, d, 2, r) : new THREE.BoxGeometry(w, h, d), m);
const at = (o, x, y, z) => (o.position.set(x, y, z), o);

// ---------- textures ----------
function brushTex(base, seed, rep) {
  return canvasTex(
    512,
    512,
    (c, w, h) => {
      const r = rng(seed);
      c.fillStyle = base;
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 160; i++) {
        const x = r() * w,
          wd = 6 + r() * 30;
        c.fillStyle = r() > 0.5 ? "rgba(255,255,255,0.018)" : "rgba(0,0,10,0.025)";
        c.fillRect(x, 0, wd, h);
      }
    },
    { repeat: rep },
  );
}
function woodTex() {
  return canvasTex(
    512,
    1024,
    (c, w, h) => {
      const r = rng(4);
      const pw = w / 4;
      for (let i = 0; i < 4; i++) {
        let y = -r() * 300;
        while (y < h) {
          const len = 220 + r() * 260;
          const v = 0.85 + r() * 0.2;
          c.fillStyle = `rgb(${Math.round(150 * v)},${Math.round(104 * v)},${Math.round(70 * v)})`;
          c.fillRect(i * pw, y, pw, len);
          c.fillStyle = "rgba(40,22,12,0.75)";
          c.fillRect(i * pw, y, pw, 3);
          y += len;
        }
        c.fillStyle = "rgba(40,22,12,0.8)";
        c.fillRect(i * pw, 0, 3, h);
      }
    },
    { repeat: [2.2, 2.4] },
  );
}
function rugTex() {
  return canvasTex(1024, 1280, (c, w, h) => {
    const r = rng(9);
    c.fillStyle = "#7f86a0";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#8e2a2e";
    c.lineWidth = 16;
    c.strokeRect(40, 40, w - 80, h - 80);
    c.strokeStyle = "#2c3566";
    c.lineWidth = 8;
    c.strokeRect(78, 78, w - 156, h - 156);
    for (let y = 170; y < h - 120; y += 150)
      for (let x = 150; x < w - 100; x += 170) {
        const jx = x + (r() - 0.5) * 50,
          jy = y + (r() - 0.5) * 40,
          s = 20 + r() * 12;
        c.fillStyle = "#9b3236";
        c.beginPath();
        c.moveTo(jx, jy - s);
        c.lineTo(jx + s, jy);
        c.lineTo(jx, jy + s);
        c.lineTo(jx - s, jy);
        c.closePath();
        c.fill();
      }
  });
}
function rackTex() {
  return canvasTex(512, 180, (c, w, h) => {
    c.fillStyle = "#8a5a36";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "rgba(50,28,14,0.35)";
    for (let i = 0; i < 9; i++) c.fillRect(0, 12 + i * 19, w, 2);
    c.fillStyle = "#f3ead8";
    c.fillRect(18, 18, w - 36, 64);
    c.fillStyle = "#1b1712";
    c.font = "700 46px 'JetBrains Mono', monospace";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("MAMA  RAKA  NAYLA", w / 2, 51);
  });
}
function noteTex() {
  return canvasTex(256, 320, (c, w, h) => {
    c.fillStyle = "#efe9dc";
    c.fillRect(0, 0, w, h);
    c.fillStyle = "#c2272d";
    c.fillRect(0, 0, w, 64);
    c.fillStyle = "#fff";
    c.font = "700 30px 'JetBrains Mono', monospace";
    c.textAlign = "center";
    c.fillText("PENGUMUMAN", w / 2, 44);
    c.fillStyle = "#333";
    for (let i = 0; i < 7; i++) c.fillRect(30, 100 + i * 28, w - 60 - (i % 3) * 30, 8);
  });
}
function fotoTex() {
  return canvasTex(256, 320, (c, w, h) => {
    c.fillStyle = "#e9e2d2"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#8fa6c4"; c.fillRect(18, 18, w - 36, h - 36);
    const orang = (x, baju, rambut) => {
      c.fillStyle = baju; c.beginPath(); c.ellipse(x, 250, 46, 70, 0, Math.PI, 0); c.fill(); c.fillRect(x - 46, 250, 92, 60);
      c.fillStyle = "#c79a76"; c.beginPath(); c.arc(x, 150, 34, 0, Math.PI * 2); c.fill();
      c.fillStyle = rambut; c.beginPath(); c.arc(x, 140, 35, Math.PI, 0); c.fill();
    };
    orang(90, "#5a4434", "#9a9894");
    orang(166, "#7a3f5c", "#1e1a1c");
  });
}
function drawingTex() {
  return canvasTex(256, 200, (c, w, h) => {
    c.fillStyle = "#f2efe6";
    c.fillRect(0, 0, w, h);
    c.lineWidth = 7;
    c.strokeStyle = "#d9a21b";
    c.beginPath();
    c.arc(60, 60, 28, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = "#b8343b";
    c.beginPath();
    c.moveTo(120, 160);
    c.lineTo(160, 90);
    c.lineTo(200, 160);
    c.closePath();
    c.stroke();
    c.strokeStyle = "#2f4aa0";
    c.beginPath();
    c.moveTo(20, 180);
    c.lineTo(236, 180);
    c.stroke();
  });
}
function cityTex() {
  return canvasTex(512, 512, (c, w, h) => {
    const r = rng(12);
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#0b1230");
    g.addColorStop(1, "#1d2550");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9; i++) {
      const x = r() * w,
        bw = 50 + r() * 90,
        bh = 140 + r() * 260;
      c.fillStyle = "#0a0d1e";
      c.fillRect(x, h - bh, bw, bh);
      for (let k = 0; k < 14; k++) {
        if (r() > 0.25) continue; // most windows dark: power cut
        c.fillStyle = "rgba(255,214,140,0.8)";
        c.fillRect(x + 6 + r() * (bw - 16), h - bh + 10 + r() * (bh - 20), 7, 9);
      }
    }
  });
}
function rainTex() {
  return canvasTex(
    256,
    512,
    (c, w, h) => {
      const r = rng(31);
      c.clearRect(0, 0, w, h);
      c.strokeStyle = "rgba(190,210,255,0.55)";
      c.lineWidth = 1.5;
      for (let i = 0; i < 140; i++) {
        const x = r() * w,
          y = r() * h,
          l = 14 + r() * 26;
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x - 3, y + l);
        c.stroke();
      }
    },
    { repeat: [1, 1] },
  );
}
// light under the door, fanning into the room; feet=true cuts two dark wedges (someone standing outside)
function streakTex(feet) {
  return canvasTex(
    512,
    512,
    (c, w, h) => {
      c.clearRect(0, 0, w, h);
      const x0 = w * 0.225,
        x1 = w * 0.775;
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "rgba(225,235,255,0.95)");
      g.addColorStop(0.35, "rgba(200,215,255,0.45)");
      g.addColorStop(1, "rgba(200,215,255,0)");
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(x0, 0);
      c.lineTo(x1, 0);
      c.lineTo(w * 0.98, h);
      c.lineTo(w * 0.02, h);
      c.closePath();
      c.fill();
      if (feet) {
        c.globalCompositeOperation = "destination-out";
        for (const fx of [0.4, 0.6]) {
          const a = w * fx,
            spread = (fx - 0.5) * 1.9;
          c.fillStyle = "rgba(0,0,0,0.93)";
          c.beginPath();
          c.moveTo(a - 20, 0);
          c.lineTo(a + 20, 0);
          c.lineTo(a + 70 + spread * w * 0.5, h);
          c.lineTo(a - 70 + spread * w * 0.5, h);
          c.closePath();
          c.fill();
        }
        c.globalCompositeOperation = "source-over";
      }
    },
    { srgb: true },
  );
}

// ---------- build ----------
export function buildFlat(scene) {
  const W = {};
  const wallBlue = toonMat("#3d4878");
  const wallDeep = toonMat("#2e3762");
  const trim = toonMat("#1f2448");
  const ceil = toonMat("#222b55");
  const wood = toonMat("#ffffff", { map: woodTex() });

  // floor, rug, ceiling
  const floor = mesh(new THREE.PlaneGeometry(ROOM.x1 - ROOM.x0, ROOM.z1 - DOOR.z), wood, { cast: false });
  floor.rotation.x = -Math.PI / 2;
  at(floor, (ROOM.x0 + ROOM.x1) / 2, 0, (ROOM.z1 + DOOR.z) / 2);
  scene.add(floor);
  const rug = mesh(new THREE.PlaneGeometry(2.3, 2.9), toonMat("#ffffff", { map: rugTex() }), { cast: false });
  rug.rotation.x = -Math.PI / 2;
  at(rug, -0.25, 0.006, 0.15);
  scene.add(rug);
  const c = mesh(new THREE.PlaneGeometry(ROOM.x1 - ROOM.x0, ROOM.z1 - DOOR.z), ceil, { cast: false });
  c.rotation.x = Math.PI / 2;
  at(c, (ROOM.x0 + ROOM.x1) / 2, ROOM.h, (ROOM.z1 + DOOR.z) / 2);
  scene.add(c);

  // door wall (thick, with the opening) + side and back walls
  const T = 0.12,
    zw = DOOR.z - T / 2;
  const dl = DOOR.x - DOOR.w / 2,
    dr = DOOR.x + DOOR.w / 2;
  scene.add(at(box(dl - ROOM.x0, ROOM.h, T, wallBlue), (ROOM.x0 + dl) / 2, ROOM.h / 2, zw));
  scene.add(at(box(ROOM.x1 - dr, ROOM.h, T, wallBlue), (ROOM.x1 + dr) / 2, ROOM.h / 2, zw));
  scene.add(at(box(DOOR.w, ROOM.h - DOOR.h, T, wallBlue), DOOR.x, (ROOM.h + DOOR.h) / 2, zw));
  const side = (x, rot, m) => {
    const p = mesh(new THREE.PlaneGeometry(ROOM.z1 - DOOR.z, ROOM.h), m, { cast: false });
    p.rotation.y = rot;
    return at(p, x, ROOM.h / 2, (ROOM.z1 + DOOR.z) / 2);
  };
  scene.add(side(ROOM.x0, Math.PI / 2, wallDeep), side(ROOM.x1, -Math.PI / 2, wallBlue));
  const back = mesh(new THREE.PlaneGeometry(ROOM.x1 - ROOM.x0, ROOM.h), wallDeep, { cast: false });
  back.rotation.y = Math.PI;
  scene.add(at(back, (ROOM.x0 + ROOM.x1) / 2, ROOM.h / 2, ROOM.z1));
  // baseboards (ink lines read the room's corners)
  scene.add(at(box(dl - ROOM.x0, 0.09, 0.02, trim), (ROOM.x0 + dl) / 2, 0.045, DOOR.z + 0.01));
  scene.add(at(box(ROOM.x1 - dr, 0.09, 0.02, trim), (ROOM.x1 + dr) / 2, 0.045, DOOR.z + 0.01));
  const bbL = box(0.02, 0.09, ROOM.z1 - DOOR.z, trim);
  scene.add(at(bbL, ROOM.x0 + 0.01, 0.045, (ROOM.z1 + DOOR.z) / 2));

  // ---- door ----
  const jamb = toonMat("#c9cfdc");
  scene.add(at(box(0.06, DOOR.h + 0.06, 0.15, jamb), dl - 0.03, (DOOR.h + 0.06) / 2, DOOR.z + 0.0));
  scene.add(at(box(0.06, DOOR.h + 0.06, 0.15, jamb), dr + 0.03, (DOOR.h + 0.06) / 2, DOOR.z + 0.0));
  scene.add(at(box(DOOR.w + 0.12, 0.06, 0.15, jamb), DOOR.x, DOOR.h + 0.03, DOOR.z));
  const leafM = toonMat("#7b8ab4");
  const hinge = new THREE.Group();
  at(hinge, DOOR.x - DOOR.w / 2 + 0.01, 0, DOOR.z);
  scene.add(hinge);
  const door = new THREE.Group();
  at(door, DOOR.w / 2 - 0.01, 0, 0);
  hinge.add(door);
  W.hinge = hinge;
  const leaf = at(box(DOOR.w - 0.02, DOOR.h - 0.025, 0.045, leafM), 0, DOOR.h / 2 + 0.012, 0);
  door.add(leaf);
  for (const [y, hh] of [
    [1.48, 0.8],
    [0.5, 0.62],
  ])
    door.add(at(box(DOOR.w - 0.24, hh, 0.012, toonMat("#7385b0")), 0, y, 0.027));
  W.leaf = leaf;
  // lever handle (pivot rotates +z when pressed)
  const steel = toonMat("#b9c0cf");
  const rose = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 20), steel);
  rose.rotation.x = Math.PI / 2;
  door.add(at(rose, 0.34, 1.0, 0.03));
  const lever = new THREE.Group();
  at(lever, 0.34, 1.0, 0.055);
  const bar = at(box(0.13, 0.022, 0.024, steel, 0.008), -0.055, 0, 0.0);
  lever.add(bar, at(box(0.02, 0.022, 0.03, steel), 0, 0, -0.012));
  door.add(lever);
  W.lever = lever;
  door.add(at(box(0.05, 0.13, 0.012, steel, 0.004), 0.34, 0.93, 0.028)); // lock plate
  // deadbolt thumb turn + chain lock
  door.add(at(box(0.045, 0.07, 0.03, steel, 0.008), 0.34, 1.22, 0.035));
  door.add(at(box(0.12, 0.025, 0.02, steel), 0.3, 1.42, 0.032));
  const chain = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const l = mesh(new THREE.TorusGeometry(0.012, 0.0035, 6, 12), steel, { cast: false });
    l.rotation.y = i % 2 ? Math.PI / 2 : 0;
    chain.add(at(l, 0.25 + i * 0.022, 1.42 - Math.sin((i / 5) * Math.PI) * 0.05, 0.04));
  }
  door.add(chain);
  // peephole: lens glows faintly from the hallway light
  const ring = mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.012, 20), steel);
  ring.rotation.x = Math.PI / 2;
  door.add(at(ring, 0, PEEP.y, 0.026));
  const lens = mesh(new THREE.CircleGeometry(0.008, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.3, 2.6) }), { cast: false });
  door.add(at(lens, 0, PEEP.y, 0.0335));
  W.door = door;

  // light leaking under the door: bright line + streak decals (layer 1, no ink)
  const glow = mesh(new THREE.PlaneGeometry(DOOR.w - 0.04, 0.05), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 3.2, 3.6) }), { cast: false, receive: false });
  glow.rotation.x = -Math.PI / 2;
  scene.add(at(glow, DOOR.x, 0.002, DOOR.z + 0.035));
  W.glow = glow;
  const mkStreak = (feet) => {
    const m = new THREE.MeshBasicMaterial({ map: streakTex(feet), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 });
    const p = mesh(new THREE.PlaneGeometry(1.6, 1.5), m, { cast: false, receive: false });
    p.rotation.x = -Math.PI / 2;
    p.layers.set(1);
    return at(p, DOOR.x, 0.02, DOOR.z + 0.06 + 0.75);
  };
  W.streak = mkStreak(false);
  W.streakFeet = mkStreak(true);
  scene.add(W.streak, W.streakFeet);
  // floor light from the gap (real light, so the doormat and shoes catch it)
  const gap = new THREE.SpotLight("#d8e4ff", 3.2, 3.2, 1.15, 0.7, 1.6);
  at(gap, DOOR.x, 0.04, DOOR.z + 0.05);
  gap.target.position.set(DOOR.x, 0, DOOR.z + 1.6);
  scene.add(gap, gap.target);
  W.gapLight = gap;
  const mat = mesh(new RoundedBoxGeometry(0.62, 0.012, 0.36, 2, 0.005), toonMat("#4a4248"), { cast: false });
  scene.add(at(mat, DOOR.x, 0.008, DOOR.z + 0.4));

  // shoe rack + jacket hook left of the door
  const shelf = toonMat("#6a4a34");
  scene.add(at(box(0.62, 0.36, 0.3, shelf, 0.01), -1.32, 0.18, DOOR.z + 0.2));
  const shoeCols = ["#2d3a73", "#2d3a73"];
  shoeCols.forEach((col, i) => scene.add(at(box(0.11, 0.07, 0.24, toonMat(col), 0.03), -1.55 + i * 0.15, 0.4, DOOR.z + 0.2)));
  scene.add(at(box(0.04, 0.04, 0.06, steel), -1.1, 1.72, DOOR.z + 0.03));
  const jacket = at(box(0.3, 0.62, 0.1, toonMat("#2f3f78"), 0.05), -1.1, 1.38, DOOR.z + 0.08);
  jacket.rotation.z = 0.04;
  scene.add(jacket);

  // kitchen counter on the right (teal cabinets, microwave, kettle)
  const teal = toonMat("#2c6266");
  const kz0 = DOOR.z + 0.25,
    kz1 = -0.35;
  scene.add(at(box(0.62, 0.86, kz1 - kz0, teal), ROOM.x1 - 0.31, 0.43, (kz0 + kz1) / 2));
  scene.add(at(box(0.66, 0.04, kz1 - kz0 + 0.04, toonMat("#a9b0bd")), ROOM.x1 - 0.33, 0.88, (kz0 + kz1) / 2));
  for (let z = kz0 + 0.3; z < kz1; z += 0.6) scene.add(at(box(0.012, 0.7, 0.012, trim), ROOM.x1 - 0.625, 0.45, z));
  scene.add(at(box(0.38, 0.62, kz1 - kz0, teal), ROOM.x1 - 0.19, 1.95, (kz0 + kz1) / 2));
  scene.add(at(box(0.42, 0.26, 0.5, toonMat("#1b1d26"), 0.02), ROOM.x1 - 0.3, 1.03, kz0 + 0.45));
  const kettle = mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.2, 18), toonMat("#c7cbd6"));
  scene.add(at(kettle, ROOM.x1 - 0.35, 1.0, kz1 - 0.35));

  // coffee table, mugs, remote, toy car, Nayla's drawing
  const tableM = toonMat("#5d4230");
  const tbl = new THREE.Group();
  at(tbl, -0.3, 0, 0.85);
  tbl.add(at(box(1.0, 0.05, 0.56, tableM, 0.012), 0, 0.42, 0));
  for (const [x, z] of [
    [-0.44, -0.23],
    [0.44, -0.23],
    [-0.44, 0.23],
    [0.44, 0.23],
  ])
    tbl.add(at(box(0.05, 0.4, 0.05, tableM), x, 0.2, z));
  for (const x of [-0.18, 0.12]) tbl.add(at(mesh(new THREE.CylinderGeometry(0.035, 0.032, 0.09, 16), toonMat("#8c96b8")), x, 0.49, -0.05));
  tbl.add(at(box(0.05, 0.02, 0.17, toonMat("#1c1d24"), 0.006), 0.32, 0.455, 0.08));
  scene.add(tbl);
  // sofa (camera sits on it)
  const sofaM = toonMat("#73303a");
  const sofa = new THREE.Group();
  at(sofa, 0.05, 0, 2.45);
  sofa.add(at(box(2.0, 0.24, 0.72, sofaM, 0.06), 0, 0.33, 0));
  sofa.add(at(box(2.0, 0.62, 0.22, sofaM, 0.07), 0, 0.72, 0.32));
  for (const x of [-1.08, 1.08]) sofa.add(at(box(0.22, 0.58, 0.86, sofaM, 0.08), x, 0.37, 0.04));
  sofa.add(at(box(2.1, 0.22, 0.8, toonMat("#4a1d24")), 0, 0.11, 0.02));
  scene.add(sofa);

  // plant
  const pot = mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.26, 16), toonMat("#8a4b33"));
  scene.add(at(pot, ROOM.x0 + 0.25, 0.13, 0.6));
  for (let i = 0; i < 7; i++) {
    const leafG = mesh(new THREE.SphereGeometry(0.1, 10, 8), toonMat("#2f6b45"));
    leafG.scale.set(0.5, 1.6, 0.3);
    leafG.rotation.set((i - 3) * 0.25, i * 0.9, (i % 2 ? 1 : -1) * 0.35);
    scene.add(at(leafG, ROOM.x0 + 0.25 + Math.sin(i * 0.9) * 0.08, 0.42 + (i % 3) * 0.06, 0.6 + Math.cos(i * 0.9) * 0.08));
  }

  // left wall: rainy window (behind Nayla), clock, picture
  const win = new THREE.Group();
  at(win, ROOM.x0 + 0.015, 1.45, 1.35);
  win.rotation.y = Math.PI / 2;
  win.add(mesh(new THREE.PlaneGeometry(1.1, 1.0), new THREE.MeshBasicMaterial({ map: cityTex(), color: new THREE.Color(0.55, 0.58, 0.75) }), { cast: false, receive: false }));
  const rain = rainTex();
  const rainP = mesh(new THREE.PlaneGeometry(1.1, 1.0), new THREE.MeshBasicMaterial({ map: rain, transparent: true, opacity: 0.6, depthWrite: false }), { cast: false, receive: false });
  rainP.position.z = 0.004;
  rainP.layers.set(1);
  win.add(rainP);
  const frameM = toonMat("#d4d8e2");
  win.add(at(box(1.18, 0.05, 0.05, frameM), 0, 0.52, 0.02), at(box(1.18, 0.05, 0.05, frameM), 0, -0.52, 0.02));
  win.add(at(box(0.05, 1.08, 0.05, frameM), -0.57, 0, 0.02), at(box(0.05, 1.08, 0.05, frameM), 0.57, 0, 0.02), at(box(0.035, 1.0, 0.04, frameM), 0, 0, 0.02));
  scene.add(win);
  W.rain = rain;
  const clock = mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 28), toonMat("#2a2c36"));
  clock.rotation.z = Math.PI / 2;
  scene.add(at(clock, ROOM.x0 + 0.02, 2.05, -0.4));
  const jamTex = canvasTex(256, 256, () => {});
  const muka = mesh(new THREE.CircleGeometry(0.13, 40), new THREE.MeshBasicMaterial({ map: jamTex, color: new THREE.Color(0.95, 0.94, 0.9) }), { cast: false, receive: false });
  muka.rotation.y = Math.PI / 2;
  scene.add(at(muka, ROOM.x0 + 0.037, 2.05, -0.4));
  W.JAM = new THREE.Vector3(ROOM.x0 + 0.04, 2.05, -0.4);
  let jamKey = "";
  W.setJam = (hh, mm) => {
    const key = hh + ":" + mm;
    if (key === jamKey) return;
    jamKey = key;
    const c = jamTex.userData.ctx, w = 256;
    c.fillStyle = "#efece4"; c.fillRect(0, 0, w, w);
    c.fillStyle = "#1c1d24";
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; c.fillRect(w / 2 + Math.sin(a) * 104 - 5, w / 2 - Math.cos(a) * 104 - 5, 10, 10); }
    const jarum = (a, len, lw) => { c.lineWidth = lw; c.lineCap = "round"; c.strokeStyle = "#14151c"; c.beginPath(); c.moveTo(w / 2, w / 2); c.lineTo(w / 2 + Math.sin(a) * len, w / 2 - Math.cos(a) * len); c.stroke(); };
    jarum(((hh % 12) + mm / 60) / 12 * Math.PI * 2, 62, 14);
    jarum((mm / 60) * Math.PI * 2, 92, 9);
    c.fillStyle = "#c2272d"; c.beginPath(); c.arc(w / 2, w / 2, 10, 0, Math.PI * 2); c.fill();
    jamTex.needsUpdate = true;
  };
  W.setJam(13, 10);
  const pic = at(box(0.03, 0.34, 0.28, toonMat("#ffffff", { map: fotoTex() })), ROOM.x0 + 0.02, 1.55, -1.3);
  scene.add(pic);

  // ---- hallway outside (self-lit: no light may leak into the room except through the gap) ----
  const hallLit = (col, o = {}) => {
    const m = toonMat(col, o);
    m.emissive = new THREE.Color(col).multiplyScalar(0.2);
    return m;
  };
  const hz0 = DOOR.z - T,
    hz1 = -4.0;
  const hf = mesh(new THREE.PlaneGeometry(6, hz0 - hz1), hallLit("#6a2026"), { cast: false });
  hf.rotation.x = -Math.PI / 2;
  scene.add(at(hf, DOOR.x, 0, (hz0 + hz1) / 2));
  const cream = hallLit("#b9ad92");
  const opp = mesh(new THREE.PlaneGeometry(6, ROOM.h), cream);
  scene.add(at(opp, DOOR.x, ROOM.h / 2, hz1));
  const hc = mesh(new THREE.PlaneGeometry(6, hz0 - hz1), hallLit("#8d8370"), { cast: false });
  hc.rotation.x = Math.PI / 2;
  scene.add(at(hc, DOOR.x, ROOM.h - 0.1, (hz0 + hz1) / 2));
  const outer = mesh(new THREE.PlaneGeometry(6, ROOM.h), cream);
  outer.rotation.y = Math.PI;
  scene.add(at(outer, DOOR.x, ROOM.h / 2, hz0 - 0.001));
  // wainscot stripe, neighbour door 411, emergency lamp
  scene.add(at(box(6, 0.85, 0.02, hallLit("#7d5a44")), DOOR.x, 0.425, hz1 + 0.01));
  const nd = at(box(0.9, 2.02, 0.05, hallLit("#2a3566")), DOOR.x - 0.9, 1.01, hz1 + 0.03);
  scene.add(nd);
  scene.add(at(box(0.12, 0.07, 0.02, hallLit("#d8b33a")), DOOR.x - 0.9, 1.75, hz1 + 0.065));
  scene.add(at(box(0.34, 0.08, 0.14, new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 1.35, 1.45) })), DOOR.x + 0.4, ROOM.h - 0.16, -3.3));
  for (const x of [-2.4, 1.6]) {
    const sw = mesh(new THREE.PlaneGeometry(hz0 - hz1, ROOM.h), cream);
    sw.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2;
    scene.add(at(sw, DOOR.x + x, ROOM.h / 2, (hz0 + hz1) / 2));
  }

  // ---- lights (power cut: moonlight + blue ambient only) ----
  const hemi = new THREE.HemisphereLight("#41508f", "#120e16", 1.25);
  scene.add(hemi);
  const moon = new THREE.DirectionalLight("#9db2ff", 1.0);
  at(moon, -4.5, 3.2, 1.6);
  moon.target.position.set(0, 0, 0.2);
  moon.castShadow = true;
  moon.shadow.mapSize.set(2048, 2048);
  Object.assign(moon.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.5, far: 12 });
  moon.shadow.bias = -0.0008;
  scene.add(moon, moon.target);
  const fill = new THREE.DirectionalLight("#8f9fe0", 0.8);
  at(fill, 2, 2.5, 4.5);
  scene.add(fill);
  W.lights = { hemi, moon, gap, fill };

  // ---- Ep 50: kotak + kartu aturan, makanan, lampu plafon, mode cahaya ----
  const kartuTex = canvasTex(512, 360, () => {});
  // digambar setelah font siap (dipanggil kit dari setup)
  W.gambarKartu = () => { const c = kartuTex.userData.ctx, w = 512, h = 360;
    c.fillStyle = "#f3efe6"; c.fillRect(0, 0, w, h);
    c.strokeStyle = "#1b1c24"; c.lineWidth = 6; c.strokeRect(14, 14, w - 28, h - 28);
    c.fillStyle = "#1b1c24"; c.textAlign = "center";
    c.font = "400 92px 'Archivo Black', sans-serif"; c.fillText("7 HARI", w / 2, 128);
    c.fillStyle = "#c2272d"; c.font = "400 44px 'Archivo Black', sans-serif"; c.fillText("JANGAN KELUAR", w / 2, 196);
    c.fillText("RUMAH", w / 2, 246);
    c.fillStyle = "#4a4c58"; c.font = "700 22px 'JetBrains Mono', monospace";
    c.fillText("Uang dikunci sampai hari ke-7.", w / 2, 300);
    c.fillText("Lewat pintu = uang ditarik.", w / 2, 330);
    kartuTex.needsUpdate = true;
  };
  const meja = new THREE.Group();
  at(meja, -0.3, 0.445, 0.85);
  scene.add(meja);
  const hitam = toonMat("#1b1b22", { raw: true });
  const kotak = new THREE.Group();
  at(kotak, -0.3, 0, -0.08);
  kotak.add(at(box(0.22, 0.08, 0.16, hitam, 0.006), 0, 0.04, 0));
  const tutup = at(box(0.23, 0.02, 0.17, hitam, 0.006), -0.02, 0.012, 0.17);
  tutup.rotation.y = 0.25;
  kotak.add(tutup);
  kotak.add(at(box(0.18, 0.012, 0.12, toonMat("#7a2230", { raw: true })), 0, 0.075, 0)); // alas beludru
  meja.add(kotak);
  const kartu = mesh(new THREE.PlaneGeometry(0.26, 0.183), new THREE.MeshBasicMaterial({ map: kartuTex, color: new THREE.Color(0.92, 0.9, 0.86) }), { cast: false });
  kartu.rotation.set(-Math.PI / 2, 0, -0.18);
  meja.add(at(kartu, 0.02, 0.004, 0.02));
  W.kotak = kotak; W.kartu = kartu;
  W.KARTU = new THREE.Vector3(-0.3 + 0.02, 0.449, 0.85 + 0.02);
  // makanan antar (hari pertama): kotak sterofoam, gelas es, kantong
  const makan = new THREE.Group();
  makan.add(at(box(0.2, 0.07, 0.16, toonMat("#f1efe9"), 0.015), 0.12, 0.035, 0.08));
  makan.add(at(mesh(new THREE.CylinderGeometry(0.04, 0.032, 0.14, 16), toonMat("#d9a55b")), 0.33, 0.07, 0.0));
  const kantong = at(box(0.2, 0.2, 0.1, toonMat("#3c8f5a"), 0.03), 0.36, 0.1, 0.17);
  kantong.rotation.y = -0.4;
  makan.add(kantong);
  meja.add(makan);
  W.makan = makan;
  // puf di depan sofa (kaki selonjor di hari pertama)
  const puf = new THREE.Group();
  puf.add(at(mesh(new THREE.CylinderGeometry(0.26, 0.24, 0.38, 28), toonMat("#c08a3e")), 0, 0.19, 0));
  puf.add(at(mesh(new THREE.CylinderGeometry(0.262, 0.262, 0.03, 28), toonMat("#8a5f28")), 0, 0.385, 0));
  scene.add(at(puf, 0.12, 0, 1.5));
  W.puf = puf;
  // lampu plafon (hanya mode terang)
  const lampu = new THREE.PointLight("#ffd6a1", 0, 7, 1.6);
  at(lampu, -0.2, ROOM.h - 0.25, 0.2);
  lampu.castShadow = true;
  lampu.shadow.mapSize.set(1024, 1024);
  lampu.shadow.bias = -0.002;
  scene.add(lampu);
  const kap = mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.1, 24), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.45, 1.2) }), { cast: false, receive: false });
  scene.add(at(kap, -0.2, ROOM.h - 0.06, 0.2));
  W.mode = (m) => {
    const terang = m === "terang";
    lampu.intensity = terang ? 9 : 0;
    kap.material.color.setRGB(...(terang ? [1.6, 1.45, 1.2] : [0.25, 0.25, 0.3]));
    hemi.color.set(terang ? "#7d6f86" : "#41508f");
    hemi.intensity = terang ? 1.5 : 1.25;
    moon.intensity = terang ? 0.35 : 1.0;
    fill.color.set(terang ? "#c9a98a" : "#8f9fe0");
    fill.intensity = terang ? 0.55 : 0.8;
    gap.intensity = terang ? 1.2 : 3.2;
    glow.material.color.setRGB(...(terang ? [1.1, 1.12, 1.18] : [3, 3.2, 3.6]));
  };
  W.mode("gelap");

  W.update = (t) => {
    rain.offset.y = -((t * 0.9) % 1); // rain slides down the glass
  };
  return W;
}
