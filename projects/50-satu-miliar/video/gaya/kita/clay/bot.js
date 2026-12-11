// The AI helper: a terracotta clay cube on four stubby legs; all acting is in the eyes.
import { THREE, RoundedBoxGeometry, clay, mesh, C } from "./core.js";

export function buildBot({ color = C.bot, eye = C.ink } = {}) {
  const root = new THREE.Group();
  const P = {};
  const botM = clay(color, { rough: 0.6, bump: 1.6, sheen: 0.35 });
  const body = new THREE.Group();
  root.add(body);
  P.body = body;
  const box = mesh(new RoundedBoxGeometry(0.44, 0.38, 0.36, 8, 0.085), botM);
  box.position.y = 0.27;
  body.add(box);
  P.legs = [];
  for (const [x, z] of [
    [-0.13, 0.1],
    [0.13, 0.1],
    [-0.13, -0.1],
    [0.13, -0.1],
  ]) {
    const leg = mesh(new THREE.CapsuleGeometry(0.036, 0.07, 6, 14), botM);
    leg.position.set(x, 0.06, z);
    root.add(leg);
    P.legs.push(leg);
  }
  P.arms = [];
  for (const s of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(s * 0.215, 0.25, 0.02);
    body.add(pivot);
    const nub = mesh(new THREE.CapsuleGeometry(0.034, 0.05, 6, 14), botM);
    nub.rotation.z = (s * Math.PI) / 2;
    nub.position.x = s * 0.035;
    pivot.add(nub);
    P.arms.push(pivot);
  }
  const ink = new THREE.MeshPhysicalMaterial({ color: eye, roughness: 0.3, clearcoat: 0.6, emissive: eye === C.ink ? "#000" : eye, emissiveIntensity: eye === C.ink ? 0 : 0.6 });
  const face = new THREE.Group();
  face.position.set(0, 0.3, 0.181);
  body.add(face);
  P.face = face;
  const sets = {};
  const mk = (name, build) => {
    const g = new THREE.Group();
    build(g);
    face.add(g);
    sets[name] = g;
  };
  const pill = (w, h) => {
    const m = mesh(new THREE.CapsuleGeometry(Math.min(w, h) / 2, Math.abs(w - h), 4, 12), ink, { cast: false });
    if (w > h) m.rotation.z = Math.PI / 2;
    m.scale.z = 0.35;
    return m;
  };
  const arc = (r, flip) => {
    const m = mesh(new THREE.TorusGeometry(r, 0.0095, 8, 20, Math.PI), ink, { cast: false });
    if (flip) m.rotation.z = Math.PI;
    m.scale.z = 0.35;
    return m;
  };
  const at = (m, x, y) => (m.position.set(x, y, 0), m);
  mk("dot", (g) => [-1, 1].forEach((s) => g.add(at(pill(0.03, 0.062), s * 0.08, 0))));
  mk("line", (g) => [-1, 1].forEach((s) => g.add(at(pill(0.075, 0.018), s * 0.085, 0))));
  mk("happy", (g) => [-1, 1].forEach((s) => g.add(at(arc(0.03, false), s * 0.08, -0.012))));
  mk("sad", (g) => [-1, 1].forEach((s) => g.add(at(arc(0.028, true), s * 0.08, 0.015))));
  mk("squint", (g) => {
    for (const s of [-1, 1])
      for (const k of [-1, 1]) {
        const e = pill(0.052, 0.015);
        e.rotation.z = k * 0.5 * -s;
        e.position.set(s * 0.08, k * 0.013, 0);
        g.add(e);
      }
  });
  mk("wide", (g) => [-1, 1].forEach((s) => g.add(at(pill(0.042, 0.075), s * 0.08, 0.005))));
  P.sets = sets;
  // worried brows (used with sad/line)
  P.brows = [];
  for (const s of [-1, 1]) {
    const b = pill(0.05, 0.013);
    b.position.set(s * 0.08, 0.06, 0);
    face.add(b);
    P.brows.push(b);
  }
  const drop = mesh(
    new THREE.SphereGeometry(0.03, 18, 14),
    new THREE.MeshPhysicalMaterial({ color: "#8fcbff", roughness: 0.05, transparent: true, opacity: 0.85, clearcoat: 1 }),
    { cast: false },
  );
  drop.scale.set(1, 1.4, 0.6);
  drop.position.set(0.17, 0.42, 0.17);
  body.add(drop);
  P.drop = drop;
  // accessory slots (filled per scene)
  P.hat = new THREE.Group();
  P.hat.position.y = 0.46;
  body.add(P.hat);
  P.wear = new THREE.Group();
  body.add(P.wear);
  root.userData.P = P;
  root.userData.mat = botM;
  return root;
}

// pose keys: eyes, brows(0..1 worried), hop, squash, tilt, turn, armWave, armUp, sweat, glow, walk
export function poseBot(bot, p, t) {
  const P = bot.userData.P;
  for (const [k, g] of Object.entries(P.sets)) g.visible = k === (p.eyes ?? "dot");
  const worried = p.brows ?? 0;
  P.brows.forEach((b, i) => {
    b.visible = worried > 0.01;
    b.rotation.z = Math.PI / 2 + (i ? 1 : -1) * 0.45 * worried;
  });
  // squash (+) / stretch (-) keeps volume; idle breathing; body bob while walking
  const sq = (p.squash ?? 0) + Math.sin(t * 2.6 + (p.phase ?? 0)) * 0.012;
  P.body.scale.set(1 + sq * 0.5, 1 - sq, 1 + sq * 0.5);
  P.body.position.y = (p.hop ?? 0) + (p.walk ?? 0) * Math.abs(Math.sin(t * 16)) * 0.012;
  P.body.rotation.set(p.lean ?? 0, p.turn ?? 0, p.tilt ?? 0);
  // eyes look around: shift the face on the box front
  P.face.position.x = (p.lookX ?? 0) * 0.05;
  P.face.position.y = 0.3 + (p.lookY ?? 0) * 0.04;
  const wave = p.armWave ?? 0;
  const up = p.armUp ?? 0;
  P.arms[0].rotation.z = -0.2 - up * 1.6 - wave * (0.8 + Math.sin(t * 14) * 0.45);
  P.arms[1].rotation.z = 0.2 + up * 1.6 + wave * (0.8 + Math.sin(t * 14 + 1) * 0.45);
  const walk = p.walk ?? 0;
  P.legs.forEach((l, i) => (l.position.y = 0.06 + walk * Math.max(0, Math.sin(t * 16 + (i % 2) * Math.PI)) * 0.03));
  P.drop.visible = (p.sweat ?? 0) > 0;
  P.drop.position.y = 0.42 - (p.sweat ?? 0) * 0.1;
  const m = bot.userData.mat;
  m.emissive = new THREE.Color(p.glowColor ?? "#ff3b1a");
  m.emissiveIntensity = p.glow ?? 0;
}
