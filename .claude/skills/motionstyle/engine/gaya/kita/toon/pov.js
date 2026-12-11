// Raka's first-person body: two hands cradling the phone (screen = chat canvas), sweater sleeves,
// jeans legs while seated, phone-screen glow and the phone flashlight.
import { THREE, canvasTex, skinMat } from "./core.js";
import { buildHand, poseHand, handQuat, buildPhone } from "./kid.js";
import { toonMat } from "./toonstage.js";

const UP = new THREE.Vector3(0, 1, 0);
function limb(r, m) {
  const o = new THREE.Mesh(new THREE.CapsuleGeometry(r, 1, 6, 14), m);
  o.castShadow = o.receiveShadow = true;
  o.userData.r = r;
  return o;
}
// stretch a unit capsule between a and b (same parent space)
function span(o, a, b) {
  const d = b.clone().sub(a);
  const len = d.length();
  o.position.copy(a).addScaledVector(d, 0.5);
  o.quaternion.setFromUnitVectors(UP, d.normalize());
  o.scale.set(1, Math.max(0.01, len - o.userData.r * 2) / 1, 1);
}

export function buildPov(scene) {
  const body = new THREE.Group(); // follows the eye position + yaw (not pitch)
  scene.add(body);
  const grip = new THREE.Group(); // the phone; hands are children so they move with it
  body.add(grip);

  const phone = buildPhone();
  phone.scale.setScalar(1.3);
  grip.add(phone);
  const scr = phone.children[1];
  const screen = canvasTex(512, 1070, () => {});
  scr.material = new THREE.MeshBasicMaterial({ map: screen, color: new THREE.Color(0.9, 0.9, 0.95) });

  const skin = skinMat();
  const hands = [];
  for (const side of [1, -1]) {
    // side 1 = viewer's right hand (phone +x edge)
    const h = buildHand(skin, -side);
    h.scale.setScalar(0.7);
    h.position.set(side * 0.04, -0.05, -0.028);
    h.quaternion.copy(handQuat(new THREE.Vector3(-side * 0.45, 1, 0), new THREE.Vector3(-side * 0.25, 0, 1)));
    poseHand(h, [0.12, 0.1, 0.14, 0.2], 1.0, 0.1);
    phone.add(h);
    hands.push(h);
  }
  // forearms (skin wrist) + sweater sleeves, re-spanned each frame in body space
  const sweater = toonMat("#2d3b6c");
  // sweater sleeve from the wrist to the elbow: a plain cylinder (a scaled capsule squashes its caps into discs)
  const arms = [1, -1].map(() => {
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.05, 1, 18), sweater);
    s.castShadow = s.receiveShadow = true;
    body.add(s);
    return s;
  });

  // seated legs (jeans)
  const jeans = toonMat("#1d2852");
  const legs = new THREE.Group();
  body.add(legs);
  for (const s of [-1, 1]) {
    const hip = new THREE.Vector3(s * 0.12, -0.7, 0.12),
      knee = new THREE.Vector3(s * 0.14, -0.64, -0.4),
      foot = new THREE.Vector3(s * 0.15, -1.12, -0.48);
    const th = limb(0.07, jeans),
      sh = limb(0.06, jeans);
    span(th, hip, knee);
    span(sh, knee, foot);
    const kn = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), jeans);
    kn.position.copy(knee);
    legs.add(th, sh, kn);
  }

  const glow = new THREE.PointLight("#a9c1ff", 0.035, 0.5, 2);
  glow.position.set(0, 0, 0.08);
  phone.add(glow);
  const torch = new THREE.SpotLight("#fff4e2", 0, 9, 0.5, 0.5, 1.4);
  torch.position.set(0, 0.055, -0.01);
  torch.castShadow = true;
  torch.shadow.mapSize.set(1024, 1024);
  torch.shadow.bias = -0.0005;
  torch.target.position.set(0, 0.6, -1.2);
  phone.add(torch, torch.target);
  // the lens itself
  const lens = new THREE.Mesh(new THREE.CircleGeometry(0.006, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 3, 3) }));
  lens.position.set(0.02, 0.06, -0.0075);
  lens.rotation.y = Math.PI;
  phone.add(lens);

  const elbows = [new THREE.Vector3(0.3, -0.78, 0.12), new THREE.Vector3(-0.3, -0.78, 0.12)];
  const _a = new THREE.Vector3();
  // p: { eye (Vector3), yaw, lift 0..1, seated, torch 0..1, sway }
  const pose = (p) => {
    body.position.copy(p.eye);
    body.rotation.set(0, p.yaw, 0);
    const lift = p.lift ?? 0;
    // low (resting in lap) -> raised in front of the eye for reading
    grip.position.set(0.03 - lift * 0.01, -0.46 + lift * 0.18, -0.36 + lift * 0.11);
    grip.rotation.set(-0.25 - lift * 0.6 + (p.tilt ?? 0), (p.gyaw ?? 0) - 0.05, -0.04);
    legs.visible = !!p.seated;
    torch.intensity = (p.torch ?? 0) * 1.6;
    lens.visible = (p.torch ?? 0) > 0.5;
    body.updateMatrixWorld(true);
    hands.forEach((h, i) => {
      const w = h.getWorldPosition(_a.set(0, 0, 0)).clone();
      body.worldToLocal(w);
      const e = elbows[i];
      const d = e.clone().sub(w);
      arms[i].position.copy(w).addScaledVector(d, 0.5);
      arms[i].quaternion.setFromUnitVectors(UP, d.clone().normalize());
      arms[i].scale.set(1, d.length(), 1);
    });
  };
  return { body, grip, phone, screen, pose, torch };
}
