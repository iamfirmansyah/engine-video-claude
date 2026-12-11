// The vibecoder, fully rigged: spine/neck/head, two-bone IK arms and legs, posable fingers,
// a phone prop, and a face with eye look, upper/lower lids, independent brows and a shaped mouth.
import { THREE, RoundedBoxGeometry, canvasTex, clay, skinMat, mesh, C, lerp, clamp01, knitBump, clothBump } from "./core.js";

// ---------- torso surface helpers ----------
const PROF = [
  [0.0, 0.0],
  [0.27, 0.0],
  [0.3, 0.1],
  [0.305, 0.25],
  [0.285, 0.37],
  [0.21, 0.445],
  [0.1, 0.475],
  [0.0, 0.48],
];
const TORSO_Z = 0.82;
function radiusAt(y) {
  for (let i = 1; i < PROF.length; i++) {
    const [r0, y0] = PROF[i - 1],
      [r1, y1] = PROF[i];
    if (y <= y1) return lerp(r0, r1, (y - y0) / Math.max(1e-6, y1 - y0));
  }
  return 0;
}
function onTorso(x, y, out = 0.006) {
  const r = radiusAt(y) + out;
  const ax = Math.min(0.999, Math.abs(x) / r);
  return new THREE.Vector3(x, y, Math.sqrt(1 - ax * ax) * r * TORSO_Z);
}
function jerseyTex() {
  return canvasTex(1024, 512, (ctx, w, h) => {
    ctx.fillStyle = C.jersey;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(43,45,82,0.07)";
    ctx.lineWidth = 2;
    for (let x = 0; x < w; x += 22) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    ctx.fillStyle = C.navy;
    ctx.font = "900 150px Nunito, 'Arial Black', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.save();
    ctx.scale(0.6, 1);
    ctx.fillText("9", (w * 0.45) / 0.6, 300);
    ctx.fillText("7", (w * 0.55) / 0.6, 300);
    ctx.restore();
  });
}
function tube(points, radius, mat) {
  return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), points.length * 12, radius, 8, false), mat);
}

// ---------- hand: palm + 4 two-segment fingers + thumb; fingers point -Y, palm faces +Z ----------
export function buildHand(skin, side) {
  const hand = new THREE.Group();
  const palm = mesh(new RoundedBoxGeometry(0.085, 0.08, 0.045, 4, 0.021), skin);
  palm.position.y = -0.04;
  hand.add(palm);
  const fingers = [];
  const xs = [-0.03, -0.01, 0.01, 0.03];
  const lens = [0.022, 0.026, 0.025, 0.019];
  xs.forEach((x, i) => {
    const k1 = new THREE.Group();
    k1.position.set(x * side, -0.078, 0.002);
    k1.userData.splay = x * side * -1.2;
    hand.add(k1);
    const s1 = mesh(new THREE.CapsuleGeometry(0.0115, lens[i], 4, 10), skin);
    s1.position.y = -lens[i] / 2 - 0.004;
    k1.add(s1);
    const k2 = new THREE.Group();
    k2.position.y = -lens[i] - 0.006;
    k1.add(k2);
    const s2 = mesh(new THREE.CapsuleGeometry(0.011, lens[i] * 0.55, 4, 10), skin);
    s2.position.y = -lens[i] * 0.3 - 0.006;
    k2.add(s2);
    fingers.push([k1, k2]);
  });
  const t1 = new THREE.Group();
  t1.position.set(-0.04 * side, -0.035, 0.012);
  hand.add(t1);
  const ts1 = mesh(new THREE.CapsuleGeometry(0.013, 0.02, 4, 10), skin);
  ts1.position.y = -0.016;
  t1.add(ts1);
  const t2 = new THREE.Group();
  t2.position.y = -0.03;
  t1.add(t2);
  const ts2 = mesh(new THREE.CapsuleGeometry(0.012, 0.012, 4, 10), skin);
  ts2.position.y = -0.012;
  t2.add(ts2);
  hand.userData = { fingers, thumb: [t1, t2], side };
  return hand;
}
// curl 0..1 for each finger [index, middle, ring, pinky]; thumb {out, bend}
export function poseHand(hand, curls, thumbOut = 0.5, thumbBend = 0.3) {
  const { fingers, thumb, side } = hand.userData;
  fingers.forEach(([k1, k2], i) => {
    const c = curls[i];
    k1.rotation.set(c * 1.35, 0, k1.userData.splay * (1 - c * 0.6));
    k2.rotation.x = c * 1.55;
  });
  thumb[0].rotation.set(0.25 + thumbBend * 0.5, 0, -side * (0.35 + thumbOut * 0.6));
  thumb[1].rotation.x = thumbBend * 1.1;
}

// ---------- phone prop (screen faces +Z) ----------
export function buildPhone() {
  const g = new THREE.Group();
  const body = mesh(new RoundedBoxGeometry(0.075, 0.15, 0.011, 3, 0.008), clay("#24232b", { rough: 0.3, bump: 0.1 }));
  g.add(body);
  const tex = canvasTex(256, 512, () => {});
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.068, 0.142), new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(0.95, 0.95, 0.95) }));
  scr.position.z = 0.0058;
  g.add(scr);
  const cam = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.004, 12), clay("#111", { rough: 0.2 }));
  cam.rotation.x = Math.PI / 2;
  cam.position.set(-0.02, 0.055, -0.007);
  g.add(cam);
  g.userData.tex = tex;
  return g;
}

// ---------- two-bone IK ----------
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const V = () => new THREE.Vector3();
// root/mid are bone groups whose child chain points along local -Y; mid.position = (0,-L1,0).
// target and pole are world positions. Rotates root (in its parent's space) and mid about X.
function solveTwoBone(root, mid, L1, L2, targetW, poleW) {
  const parent = root.parent;
  parent.updateMatrixWorld(true);
  const S = root.position.clone();
  const T = parent.worldToLocal(targetW.clone());
  const Pp = parent.worldToLocal(poleW.clone());
  const ST = T.clone().sub(S);
  const d = Math.min(L1 + L2 - 1e-4, Math.max(Math.abs(L1 - L2) + 1e-4, ST.length()));
  const dir = ST.normalize();
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const n = Pp.clone().sub(S);
  n.sub(dir.clone().multiplyScalar(n.dot(dir)));
  if (n.lengthSq() < 1e-8) n.set(0, 0, 1);
  n.normalize();
  const E = S.clone().add(dir.clone().multiplyScalar(a)).add(n.clone().multiplyScalar(h));
  const Tc = S.clone().add(dir.clone().multiplyScalar(d));
  const Y = S.clone().sub(E).normalize(); // local +Y points back up the bone
  let Z = Tc.clone().sub(E);
  Z.sub(Y.clone().multiplyScalar(Z.dot(Y)));
  if (Z.lengthSq() < 1e-8) Z = n.clone().negate();
  Z.normalize();
  const X = V().crossVectors(Y, Z).normalize();
  _m.makeBasis(X, Y, Z);
  root.quaternion.setFromRotationMatrix(_m);
  const up = E.clone().sub(S).normalize();
  const lo = Tc.clone().sub(E).normalize();
  mid.rotation.set(-Math.acos(Math.max(-1, Math.min(1, up.dot(lo)))), 0, 0);
  root.updateMatrixWorld(true);
}
// orient a joint so its world rotation equals qW
function setWorldQuat(obj, qW) {
  obj.parent.updateMatrixWorld(true);
  obj.parent.getWorldQuaternion(_q);
  obj.quaternion.copy(_q.invert().multiply(qW));
  obj.updateMatrixWorld(true);
}
// quaternion from hand basis: fingers point along f, palm faces n (both world, roughly orthogonal)
export function handQuat(f, n) {
  const Y = f.clone().normalize().negate();
  const Z = n.clone().sub(Y.clone().multiplyScalar(n.dot(Y))).normalize();
  const X = V().crossVectors(Y, Z).normalize();
  return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z));
}

export const ARM = { L1: 0.27, L2: 0.16 };
export const LEG = { L1: 0.4, L2: 0.4 };

// ---------- build ----------
export function buildKid(o = {}) {
  const root = new THREE.Group();
  const P = {};
  const skin = skinMat();
  // o: { trim, shirt, pants, shoe, hair } colors; beanie/glasses false to drop them (Nayla)
  const navyM = clay(o.trim ?? C.navy, { rough: 0.55, bump: 0.4 });
  const jerseyM = o.shirt ? clay(o.shirt, { bump: 1.2, bumpMap: clothBump, rough: 0.75 }) : clay("#ffffff", { map: jerseyTex(), bump: 1.2, bumpMap: clothBump, rough: 0.75, sheen: 0.4 });
  const sleeveM = clay(o.shirt ?? C.jersey, { bump: 1.2, bumpMap: clothBump, rough: 0.75, sheen: 0.4 });
  const pantsM = clay(o.pants ?? C.pants, { rough: 0.8, bump: 1.4, bumpMap: clothBump });
  const shoeM = clay(o.shoe ?? C.shoe, { rough: 0.5, bump: 0.4 });
  const hairM = clay(o.hair ?? C.hair, { rough: 0.6, bump: 0.6 });

  const hips = new THREE.Group();
  hips.position.y = 0.52;
  root.add(hips);
  P.hips = hips;
  const seatBlob = mesh(new THREE.SphereGeometry(0.28, 24, 16), pantsM);
  seatBlob.scale.set(1.05, 0.45, 0.85);
  seatBlob.position.set(0, 0.03, 0.0);
  hips.add(seatBlob);
  const chest = new THREE.Group();
  hips.add(chest);
  P.chest = chest;

  const torso = mesh(new THREE.LatheGeometry(PROF.map(([x, y]) => new THREE.Vector2(x, y)), 64, Math.PI, Math.PI * 2), jerseyM);
  torso.scale.z = TORSO_Z;
  chest.add(torso);
  const vL = [onTorso(-0.12, 0.46, 0.004), onTorso(-0.07, 0.435), onTorso(-0.025, 0.41), onTorso(0, 0.4)];
  const vR = [onTorso(0, 0.4), onTorso(0.025, 0.41), onTorso(0.07, 0.435), onTorso(0.12, 0.46, 0.004)];
  chest.add(tube([...vL, ...vR.slice(1)], 0.011, navyM));
  const plk = [];
  for (let y = 0.4; y >= 0.01; y -= 0.05) plk.push(onTorso(0.004, y));
  chest.add(tube(plk, 0.007, navyM));
  const hem = mesh(new THREE.TorusGeometry(0.272, 0.011, 8, 64), navyM);
  hem.rotation.x = Math.PI / 2;
  hem.scale.y = TORSO_Z;
  hem.position.y = 0.012;
  chest.add(hem);
  const btnM = clay("#d8ccb2", { rough: 0.4, bump: 0.2 });
  for (let y = 0.31; y > 0.03; y -= 0.075) {
    const b = mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.006, 16), btnM);
    b.rotation.x = Math.PI / 2;
    b.position.copy(onTorso(0.022, y, 0.004));
    chest.add(b);
  }
  const neckMesh = mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.08, 20), skin);
  neckMesh.position.y = 0.48;
  chest.add(neckMesh);

  // legs: hip -> thigh -> knee -> shin -> ankle -> shoe
  for (const s of [-1, 1]) {
    const tag = s < 0 ? "R" : "L";
    const hip = new THREE.Group();
    hip.position.set(s * 0.135, 0.02, 0.04);
    hips.add(hip);
    const thigh = mesh(new THREE.CapsuleGeometry(0.105, LEG.L1 - 0.12, 8, 18), pantsM);
    thigh.position.y = -LEG.L1 / 2;
    hip.add(thigh);
    const flap = mesh(new RoundedBoxGeometry(0.04, 0.12, 0.13, 2, 0.012), clay("#1d1e28", { rough: 0.85, bumpMap: clothBump }));
    flap.position.set(s * 0.1, -LEG.L1 / 2, 0.0);
    hip.add(flap);
    const knee = new THREE.Group();
    knee.position.y = -LEG.L1;
    hip.add(knee);
    const kneeCap = mesh(new THREE.SphereGeometry(0.1, 16, 12), pantsM);
    knee.add(kneeCap);
    const shin = mesh(new THREE.CapsuleGeometry(0.093, LEG.L2 - 0.14, 8, 18), pantsM);
    shin.position.y = -LEG.L2 / 2;
    knee.add(shin);
    const cuff = mesh(new THREE.TorusGeometry(0.094, 0.02, 8, 24), pantsM);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = -LEG.L2 + 0.07;
    knee.add(cuff);
    const ankle = new THREE.Group();
    ankle.position.y = -LEG.L2;
    knee.add(ankle);
    const shoe = new THREE.Group();
    shoe.position.set(0, -0.02, 0.05);
    ankle.add(shoe);
    const upper = mesh(new RoundedBoxGeometry(0.17, 0.11, 0.27, 5, 0.05), shoeM);
    shoe.add(upper);
    const toe = mesh(new THREE.SphereGeometry(0.085, 20, 14), shoeM);
    toe.scale.set(1, 0.6, 0.9);
    toe.position.set(0, -0.015, 0.09);
    shoe.add(toe);
    const sole = mesh(new RoundedBoxGeometry(0.18, 0.035, 0.29, 3, 0.014), clay("#cfcfd6", { rough: 0.7, bump: 0.3 }));
    sole.position.y = -0.058;
    shoe.add(sole);
    for (let k = 0; k < 3; k++) {
      const lace = mesh(new RoundedBoxGeometry(0.08, 0.012, 0.016, 2, 0.005), clay("#ffffff", { bump: 0.2 }));
      lace.position.set(0, 0.057 - k * 0.004, -k * 0.035);
      lace.rotation.x = -0.25;
      shoe.add(lace);
    }
    P["hip" + tag] = hip;
    P["knee" + tag] = knee;
    P["ankle" + tag] = ankle;
  }

  // arms
  for (const s of [-1, 1]) {
    const tag = s < 0 ? "R" : "L";
    const sh = new THREE.Group();
    sh.position.set(s * 0.27, 0.37, 0);
    chest.add(sh);
    const cap = mesh(new THREE.SphereGeometry(0.105, 24, 16), sleeveM);
    cap.position.set(-s * 0.015, -0.01, 0);
    sh.add(cap);
    const sleeve = mesh(new THREE.CylinderGeometry(0.1, 0.115, 0.17, 28), sleeveM);
    sleeve.position.y = -0.085;
    sh.add(sleeve);
    const band = mesh(new THREE.TorusGeometry(0.113, 0.012, 8, 28), navyM);
    band.rotation.x = Math.PI / 2;
    band.position.y = -0.165;
    sh.add(band);
    const upperArm = mesh(new THREE.CapsuleGeometry(0.058, 0.12, 6, 14), skin);
    upperArm.position.y = -0.18;
    sh.add(upperArm);
    const elbow = new THREE.Group();
    elbow.position.y = -ARM.L1;
    sh.add(elbow);
    const elbowBall = mesh(new THREE.SphereGeometry(0.057, 14, 10), skin);
    elbow.add(elbowBall);
    const fore = mesh(new THREE.CapsuleGeometry(0.054, 0.1, 6, 14), skin);
    fore.position.y = -0.08;
    elbow.add(fore);
    const wrist = new THREE.Group();
    wrist.position.y = -ARM.L2;
    elbow.add(wrist);
    const hand = buildHand(skin, s);
    wrist.add(hand);
    P["sh" + tag] = sh;
    P["el" + tag] = elbow;
    P["wr" + tag] = wrist;
    P["hand" + tag] = hand;
  }
  // phone in the left hand, screen toward the palm side (+Z)
  const phone = buildPhone();
  phone.position.set(0.0, -0.075, 0.034);
  P.handL.add(phone);
  P.phone = phone;

  // head
  const neck = new THREE.Group();
  neck.position.y = 0.48;
  chest.add(neck);
  P.neck = neck;
  const head = new THREE.Group();
  head.position.y = 0.3;
  neck.add(head);
  P.head = head;
  const skull = mesh(new THREE.SphereGeometry(0.33, 64, 48), skin);
  skull.scale.set(1.05, 0.95, 0.95);
  head.add(skull);
  for (const s of [-1, 1]) {
    const ear = mesh(new THREE.SphereGeometry(0.07, 20, 14), skin);
    ear.scale.set(0.55, 1, 0.8);
    ear.position.set(s * 0.345, -0.05, 0);
    head.add(ear);
    const inner = mesh(new THREE.TorusGeometry(0.03, 0.009, 8, 16), skin);
    inner.rotation.y = (s * Math.PI) / 2;
    inner.position.set(s * 0.375, -0.05, 0.005);
    head.add(inner);
    const side = mesh(new THREE.SphereGeometry(0.09, 16, 12), hairM);
    side.scale.set(0.45, 0.95, 0.9);
    side.position.set(s * 0.315, 0.03, -0.02);
    head.add(side);
  }
  for (let i = 0; i < 7; i++) {
    const x = -0.21 + i * 0.07;
    const z = Math.sqrt(Math.max(0, 0.33 * 0.33 - x * x - 0.04 * 0.04)) * 0.95;
    const h = mesh(new THREE.SphereGeometry(0.05, 14, 10), hairM);
    h.scale.set(0.9, 0.55, 0.45);
    h.position.set(x, 0.045 - Math.abs(x) * 0.08, z - 0.012);
    h.rotation.z = -x * 1.2 + (i % 2 ? 0.25 : -0.15);
    head.add(h);
  }
  const knitM = new THREE.MeshPhysicalMaterial({ color: C.beanie, roughness: 0.95, bumpMap: knitBump, bumpScale: 5, sheen: 0.8, sheenRoughness: 0.8, sheenColor: new THREE.Color("#ffe1a0") });
  const beanie = new THREE.Group();
  if (o.beanie !== false) head.add(beanie);
  P.beanie = beanie;
  const dome = mesh(new THREE.SphereGeometry(0.36, 64, 32, 0, Math.PI * 2, 0, Math.PI * 0.55), knitM);
  dome.scale.set(1.03, 1.15, 0.99);
  dome.position.y = 0.09;
  beanie.add(dome);
  const cuffB = mesh(new THREE.CylinderGeometry(0.372, 0.378, 0.13, 64, 1, true), knitM);
  cuffB.scale.set(1.03, 1, 0.99);
  cuffB.position.y = 0.135;
  beanie.add(cuffB);
  for (const [y, r] of [
    [0.2, 0.026],
    [0.075, 0.03],
  ]) {
    const edge = mesh(new THREE.TorusGeometry(0.374, r, 14, 64), knitM);
    edge.rotation.x = Math.PI / 2;
    edge.scale.set(1.03, 0.99, 1);
    edge.position.y = y;
    beanie.add(edge);
  }

  // face
  const face = new THREE.Group();
  face.position.set(0, -0.08, 0.288);
  head.add(face);
  P.face = face;
  P.eyes = [];
  P.lids = [];
  P.lows = [];
  P.brows = [];
  const eyeM = new THREE.MeshPhysicalMaterial({ color: "#1a1720", roughness: 0.15, clearcoat: 1 });
  const lidM = new THREE.MeshPhysicalMaterial({ color: "#EDB591", roughness: 0.5, sheen: 0.5, sheenColor: new THREE.Color("#ff9c84") });
  for (const s of [-1, 1]) {
    const socket = new THREE.Group();
    socket.position.set(s * 0.112, 0.02, 0.0);
    face.add(socket);
    const ball = new THREE.Group();
    socket.add(ball);
    const iris = mesh(new THREE.SphereGeometry(0.044, 24, 18), eyeM, { cast: false });
    iris.scale.set(1, 1.12, 0.62);
    ball.add(iris);
    const glint = mesh(new THREE.SphereGeometry(0.0085, 8, 8), new THREE.MeshBasicMaterial({ color: "#fff" }), { cast: false });
    glint.position.set(0.013 * s, 0.008, 0.027);
    ball.add(glint);
    const lidPivot = new THREE.Group();
    socket.add(lidPivot);
    const lid = mesh(new THREE.SphereGeometry(0.052, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), lidM, { cast: false });
    lid.scale.set(1.06, 1.15, 0.78);
    lidPivot.add(lid);
    const lash = mesh(new THREE.TorusGeometry(0.052, 0.0075, 6, 24, Math.PI), eyeM, { cast: false });
    lash.rotation.x = Math.PI / 2;
    lash.scale.set(1.06, 0.78, 1);
    lidPivot.add(lash);
    const lowPivot = new THREE.Group();
    socket.add(lowPivot);
    const low = mesh(new THREE.SphereGeometry(0.051, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), lidM, { cast: false });
    low.scale.set(1.05, 1.1, 0.77);
    lowPivot.add(low);
    P.eyes.push(ball);
    P.lids.push(lidPivot);
    P.lows.push(lowPivot);
    const brow = mesh(new THREE.CapsuleGeometry(0.016, 0.06, 4, 10), hairM);
    brow.rotation.z = Math.PI / 2;
    brow.position.set(s * 0.115, 0.09, 0.005);
    face.add(brow);
    P.brows.push(brow);
    const cheek = mesh(
      new THREE.SphereGeometry(0.06, 16, 12),
      new THREE.MeshStandardMaterial({ color: C.blush, roughness: 0.9, transparent: true, opacity: 0.5, depthWrite: false }),
      { cast: false },
    );
    cheek.scale.set(1.2, 0.7, 0.3);
    cheek.position.set(s * 0.19, -0.065, -0.012);
    face.add(cheek);
  }
  const nose = mesh(new THREE.SphereGeometry(0.03, 18, 14), new THREE.MeshPhysicalMaterial({ color: "#EBA184", roughness: 0.45, sheen: 0.5, sheenColor: new THREE.Color("#ff9c84") }));
  nose.scale.set(1.1, 0.9, 1);
  nose.position.set(0, -0.045, 0.03);
  face.add(nose);
  // mouth: a curve (rebuilt when its shape key changes) + an open cavity
  P.mouthMat = eyeM;
  P.mouthLine = mesh(new THREE.BufferGeometry(), eyeM, { cast: false });
  P.mouthLine.position.set(0, -0.1, 0.006);
  face.add(P.mouthLine);
  P.mouthO = mesh(new THREE.SphereGeometry(0.028, 18, 12), new THREE.MeshStandardMaterial({ color: "#5a2420", roughness: 0.6 }), { cast: false });
  P.mouthO.position.set(0, -0.108, 0.0);
  face.add(P.mouthO);
  P.mouthKey = "";

  const glassM = new THREE.MeshPhysicalMaterial({ color: "#16161c", roughness: 0.3, clearcoat: 0.8 });
  const glasses = new THREE.Group();
  glasses.position.set(0, 0.02, 0.058);
  if (o.glasses !== false) face.add(glasses);
  for (const s of [-1, 1]) {
    const ring = mesh(new THREE.TorusGeometry(0.088, 0.0125, 12, 48), glassM);
    ring.position.x = s * 0.112;
    glasses.add(ring);
    const lens = mesh(new THREE.CircleGeometry(0.087, 40), new THREE.MeshPhysicalMaterial({ color: "#dfe8ff", roughness: 0.02, transparent: true, opacity: 0.1, clearcoat: 1, depthWrite: false }), { cast: false });
    lens.position.set(s * 0.112, 0, 0.002);
    glasses.add(lens);
    const arm = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.32, 8), glassM);
    arm.rotation.x = Math.PI / 2;
    arm.position.set(s * 0.205, 0.005, -0.16);
    glasses.add(arm);
  }
  const bridge = mesh(new THREE.TorusGeometry(0.026, 0.009, 8, 14, Math.PI), glassM);
  bridge.position.y = 0.008;
  glasses.add(bridge);

  Object.assign(P, { skin, hairM });
  root.userData.P = P;
  return root;
}

function setMouth(P, smile, smirk, width) {
  const key = [smile, smirk, width].map((v) => Math.round(v * 40)).join(",");
  if (key === P.mouthKey) return;
  P.mouthKey = key;
  const pts = [];
  for (let i = 0; i <= 10; i++) {
    const u = i / 5 - 1;
    const x = u * width;
    const y = smile * 0.02 * (u * u - 0.35) + smirk * 0.012 * (u + 1) * 0.5 * (u > 0 ? 1.4 : 0.4);
    pts.push(new THREE.Vector3(x, y, 0.004 * (1 - u * u)));
  }
  P.mouthLine.geometry.dispose();
  P.mouthLine.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.0065, 6, false);
}

// ---------- pose ----------
// p: spine {lean, twist, slump}, head {nod, turn, tilt}, face {lidL, lidR, low, browYL, browYR, browAL, browAR,
//    lookX, lookY, smile, smirk, open, mouthW}, hands: world targets/orientations from the director
//    {armR:{pos,quat,pole}, armL:{...}, fingersR:[4], fingersL:[4], thumbR:[out,bend], thumbL},
//    legs: {legR:{pos,quat,pole}, legL}, phone (0/1)
export function poseKid(kid, p, t) {
  const P = kid.userData.P;
  const breath = Math.sin(t * 2.1) * 0.012;
  P.chest.scale.set(1 + breath * 0.4, 1 + breath, 1 + breath * 0.4);
  P.hips.rotation.set((p.lean ?? 0) * 0.35, 0, 0);
  P.chest.rotation.set((p.lean ?? 0) * 0.65 + (p.slump ?? 0), p.twist ?? 0, 0);
  P.neck.rotation.set((p.nod ?? 0) + Math.sin(t * 1.3) * 0.012, p.turn ?? 0, p.tilt ?? 0);
  P.head.rotation.set((p.nod2 ?? 0), 0, 0);
  // shrug lifts both shoulders
  P.shR.position.y = 0.37 + (p.shrug ?? 0) * 0.055;
  P.shL.position.y = 0.37 + (p.shrug ?? 0) * 0.055;

  // face
  const bp = (t + 0.37) % 3.7;
  const blink = bp < 0.16 && !p.noBlink ? Math.abs(bp - 0.08) / 0.08 : 1;
  const lids = [p.lidR ?? p.lid ?? 0.5, p.lidL ?? p.lid ?? 0.5];
  P.lids.forEach((lid, i) => {
    lid.rotation.set(lerp(1.5, -1.25, lids[i] * blink), 0, (i ? -1 : 1) * (p.lidTilt ?? 0));
  });
  P.lows.forEach((lw) => lw.rotation.set(lerp(1.3, -0.55, p.low ?? 0.1), 0, 0));
  P.eyes.forEach((e) => e.position.set((p.lookX ?? 0) * 0.014, (p.lookY ?? 0) * 0.012, 0));
  const by = [p.browYR ?? p.browY ?? 0, p.browYL ?? p.browY ?? 0];
  const ba = [p.browAR ?? p.browA ?? 0, p.browAL ?? p.browA ?? 0];
  P.brows.forEach((b, i) => {
    b.position.y = 0.09 + by[i] * 0.03;
    // positive browA = angry (inner ends down)
    b.rotation.z = Math.PI / 2 + (i ? 1 : -1) * ba[i] * 0.5;
  });
  setMouth(P, p.smile ?? 0, p.smirk ?? 0, p.mouthW ?? 0.03);
  const op = p.open ?? 0;
  P.mouthO.visible = op > 0.05;
  P.mouthO.scale.set(1 + (p.mouthW ?? 0.03) * 4, 0.25 + op * 1.0, 0.35);
  P.mouthLine.visible = op < 0.5;

  // limbs (IK) — needs current world matrices
  kid.updateMatrixWorld(true);
  // targets may depend on the posed spine, so the director can pass a callback
  if (p.targets) Object.assign(p, p.targets(P));
  for (const tag of ["R", "L"]) {
    const leg = p["leg" + tag];
    if (leg) {
      solveTwoBone(P["hip" + tag], P["knee" + tag], LEG.L1, LEG.L2, leg.pos, leg.pole);
      setWorldQuat(P["ankle" + tag], leg.quat);
    }
    const arm = p["arm" + tag];
    if (arm) {
      solveTwoBone(P["sh" + tag], P["el" + tag], ARM.L1, ARM.L2, arm.pos, arm.pole);
      setWorldQuat(P["wr" + tag], arm.quat);
    }
    poseHand(P["hand" + tag], p["fingers" + tag] ?? [0.5, 0.5, 0.5, 0.5], ...(p["thumb" + tag] ?? [0.5, 0.3]));
  }
  P.phone.visible = (p.phone ?? 0) > 0.5;
}
