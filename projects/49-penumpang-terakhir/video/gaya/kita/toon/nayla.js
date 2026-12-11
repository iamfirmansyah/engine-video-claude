// Nayla (6): the reused kid rig with pyjamas, pigtails and no beanie/glasses, plus "Si Wortel" the bunny.
import { THREE } from "./core.js";
import { buildKid, poseKid, handQuat } from "./kid.js";
import { toonMat } from "./toonstage.js";

const S = 0.58; // kid rig is ~1.7 units tall; Nayla ~1 m

function bunny() {
  const g = new THREE.Group();
  const fur = toonMat("#d9d2c8");
  const add = (geo, m, x, y, z, sx = 1, sy = 1, sz = 1) => {
    const o = new THREE.Mesh(geo, m);
    o.position.set(x, y, z);
    o.scale.set(sx, sy, sz);
    o.castShadow = o.receiveShadow = true;
    g.add(o);
    return o;
  };
  add(new THREE.SphereGeometry(0.1, 20, 16), fur, 0, 0, 0, 1, 1.15, 0.85);
  add(new THREE.SphereGeometry(0.085, 20, 16), fur, 0, 0.17, 0.01);
  for (const s of [-1, 1]) {
    const ear = add(new THREE.CapsuleGeometry(0.026, 0.13, 4, 10), fur, s * 0.04, 0.3, -0.01);
    ear.rotation.z = -s * 0.25;
    add(new THREE.SphereGeometry(0.011, 8, 8), toonMat("#141218", { raw: true }), s * 0.032, 0.19, 0.078);
    add(new THREE.SphereGeometry(0.035, 10, 8), fur, s * 0.07, -0.1, 0.05);
  }
  // the carrot stitched on its belly: why she's "Si Wortel"
  const carrot = add(new THREE.ConeGeometry(0.022, 0.08, 10), toonMat("#d9702a", { raw: true }), 0, -0.01, 0.087);
  carrot.rotation.z = Math.PI;
  add(new THREE.SphereGeometry(0.012, 8, 8), toonMat("#3f7d3a"), 0, 0.035, 0.087);
  return g;
}

export function buildNayla(scene) {
  const kid = buildKid({ beanie: false, glasses: false, shirt: "#8d93c9", trim: "#5d64a3", pants: "#8d93c9", shoe: "#d9d6e6", hair: "#241813" });
  kid.scale.setScalar(S);
  const P = kid.userData.P;
  // top of the hair + two pigtails with ties
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.345, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.52), P.hairM);
  dome.scale.set(1.04, 1.0, 1.0);
  dome.position.set(0, 0.03, -0.05);
  dome.rotation.x = -0.6;
  P.head.children.filter((o) => o.material === P.hairM && o.geometry.parameters?.radius === 0.05).forEach((o) => (o.visible = false));
  P.head.add(dome);
  for (const s of [-1, 1]) {
    const tail = new THREE.Mesh(new THREE.SphereGeometry(0.12, 18, 14), P.hairM);
    tail.scale.set(0.8, 1.15, 0.8);
    tail.position.set(s * 0.37, 0.02, -0.08);
    P.head.add(tail);
    const tie = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.016, 8, 16), toonMat("#c94f6a", { raw: true }));
    tie.rotation.y = Math.PI / 2;
    tie.position.set(s * 0.31, 0.06, -0.06);
    P.head.add(tie);
  }
  // no cheek blush: keeps her from reading as a cute toy
  P.face.children.filter((o) => o.material?.opacity === 0.5).forEach((o) => (o.visible = false));
  scene.add(kid);
  const doll = bunny();
  scene.add(doll);
  return { kid, doll };
}

const V = (x, y, z) => new THREE.Vector3(x, y, z);
// q: { x, z, yaw, sit (1 seated on the mattress / 0 standing), hug (doll at chest) / raise (doll held up),
//      turn, nod, face params passed to poseKid }
export function poseNayla(N, q, t) {
  const { kid, doll } = N;
  const sit = q.sit ?? 1;
  kid.position.set(q.x, sit ? 0.12 + 0.06 - 0.52 * S : 0.38 * S, q.z); // standing: hips raised so the 0.8 legs reach the floor
  kid.rotation.set(0, q.yaw, 0);
  kid.updateMatrixWorld(true);
  const L = (x, y, z) => kid.localToWorld(V(x, y, z));
  const fwd = V(Math.sin(q.yaw), 0, Math.cos(q.yaw));
  const right = V(Math.cos(q.yaw), 0, -Math.sin(q.yaw));
  const raise = q.raise ?? 0;
  // doll position in kid space: on the lap/chest, or lifted up in front of her face
  const dl = V(raise * -0.2, 0.72 + raise * 0.32, 0.32 + raise * 0.12);
  const p = { ...q.face, lean: q.lean ?? (sit ? 0.12 : 0), turn: q.turn ?? 0, nod: q.nod ?? 0, tilt: q.tilt ?? 0, phone: 0 };
  const legs = {};
  for (const s of [-1, 1]) {
    const tag = s < 0 ? "R" : "L";
    if (sit) legs["leg" + tag] = { pos: L(s * 0.17, 0.12, 0.72), quat: handQuat(fwd, V(0, 1, 0)), pole: L(s * 0.2, 0.9, 0.4) };
    else legs["leg" + tag] = { pos: L(s * 0.15, -0.27, 0.04), quat: handQuat(V(0, -1, 0), fwd), pole: L(s * 0.15, 0.2, 1.2) };
    // hands hold the doll from both sides, palms facing it
    p["arm" + tag] = { pos: L(dl.x + s * 0.135, dl.y - 0.04, dl.z), quat: handQuat(fwd.clone().addScaledVector(V(0, 1, 0), 0.4), right.clone().multiplyScalar(-s)), pole: L(s * 0.6, 0.35 + raise * 0.4, -0.1) };
    p["fingers" + tag] = [0.55, 0.6, 0.65, 0.7];
  }
  Object.assign(p, legs);
  poseKid(kid, p, t);
  doll.position.copy(L(dl.x, dl.y, dl.z + 0.02));
  doll.rotation.set(0, q.yaw + (q.dollYaw ?? 0), raise * 0.15 * Math.sin(t * 6));
  doll.scale.setScalar(S * 1.25);
  doll.visible = q.doll ?? true;
}
