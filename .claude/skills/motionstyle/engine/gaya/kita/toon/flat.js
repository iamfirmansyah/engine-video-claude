// Rusun Blok C unit 412: living room seen from the sofa, the front door (lever, chain, deadbolt, peephole),
// light leaking under the door (plain / with two foot shadows), key rack MAMA·RAKA·NAYLA, kitchen counter,
// Nayla's floor mattress, rainy window, and the hallway outside (for the peephole shot).
import { THREE, RoundedBoxGeometry, canvasTex, rng } from "./core.js";
import { toonMat } from "./toonstage.js";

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
  const door = new THREE.Group();
  at(door, DOOR.x, 0, DOOR.z + 0.0);
  scene.add(door);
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

  // key rack MAMA · RAKA · NAYLA, all three keys hanging (Mama's has the yellow tag)
  const rack = new THREE.Group();
  at(rack, RACK.x, RACK.y, RACK.z);
  scene.add(rack);
  rack.add(box(0.5, 0.176, 0.025, toonMat("#ffffff", { map: rackTex() }), 0.006));
  const tags = ["#e7b623", "#5a77c9", "#d77e9a"];
  W.keys = [];
  [-0.155, 0, 0.155].forEach((x, i) => {
    const hook = mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.04, 8), steel);
    hook.rotation.x = Math.PI / 2;
    rack.add(at(hook, x, -0.06, 0.03));
    const key = new THREE.Group();
    at(key, x, -0.06, 0.045);
    const kr = mesh(new THREE.TorusGeometry(0.014, 0.003, 6, 16), steel);
    key.add(at(kr, 0, -0.014, 0));
    key.add(at(box(0.012, 0.055, 0.004, steel), 0.0, -0.055, 0));
    key.add(at(box(0.04, 0.05, 0.008, toonMat(tags[i], { raw: true }), 0.006), 0.022, -0.05, 0.006));
    rack.add(key);
    W.keys.push(key);
  });
  scene.add(at(box(0.2, 0.26, 0.004, toonMat("#ffffff", { map: noteTex() })), 0.78, 1.5, DOOR.z + 0.005));

  // shoe rack + jacket hook left of the door
  const shelf = toonMat("#6a4a34");
  scene.add(at(box(0.62, 0.36, 0.3, shelf, 0.01), -1.32, 0.18, DOOR.z + 0.2));
  const shoeCols = ["#b33a3f", "#2d3a73", "#dcd8cf", "#d77e9a"];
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
  const car = at(box(0.14, 0.06, 0.08, toonMat("#2f56c2", { raw: true }), 0.02), -0.6, 0.04, -0.6);
  car.rotation.y = 0.6;
  scene.add(car);
  const paper = mesh(new THREE.PlaneGeometry(0.3, 0.23), toonMat("#ffffff", { map: drawingTex() }), { cast: false });
  paper.rotation.set(-Math.PI / 2, 0, 0.4);
  scene.add(at(paper, -0.95, 0.009, 1.15));

  // sofa (camera sits on it)
  const sofaM = toonMat("#73303a");
  const sofa = new THREE.Group();
  at(sofa, 0.05, 0, 2.45);
  sofa.add(at(box(2.0, 0.24, 0.72, sofaM, 0.06), 0, 0.33, 0));
  sofa.add(at(box(2.0, 0.62, 0.22, sofaM, 0.07), 0, 0.72, 0.32));
  for (const x of [-1.08, 1.08]) sofa.add(at(box(0.22, 0.58, 0.86, sofaM, 0.08), x, 0.37, 0.04));
  sofa.add(at(box(2.1, 0.22, 0.8, toonMat("#4a1d24")), 0, 0.11, 0.02));
  scene.add(sofa);

  // Nayla's floor mattress + pillow, plant
  const matM = toonMat("#2b4aa0");
  scene.add(at(box(0.8, 0.12, 1.15, matM, 0.04), NAYLA.x, 0.06, NAYLA.z));
  scene.add(at(box(0.5, 0.09, 0.26, toonMat("#d7dbe8"), 0.04), NAYLA.x, 0.16, NAYLA.z + 0.38));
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
  const clock = mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.03, 28), toonMat("#e8e6df"));
  clock.rotation.z = Math.PI / 2;
  scene.add(at(clock, ROOM.x0 + 0.02, 2.2, -0.4));
  const pic = at(box(0.03, 0.34, 0.28, toonMat("#ffffff", { map: drawingTex() })), ROOM.x0 + 0.02, 1.55, -1.3);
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

  W.update = (t) => {
    rain.offset.y = -((t * 0.9) % 1); // rain slides down the glass
  };
  return W;
}
