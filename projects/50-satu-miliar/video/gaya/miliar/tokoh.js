// Tokoh dewasa dari rig kid (kepala dikecilkan): Pak Rahmat, Sari, Bu Imah, dua ojek lain.
// Pose: berdiri, jalan (kaki menapak), naik motor (tangan di stang), bonceng menyamping (memeluk kantong obat), duduk.
import { THREE, canvasTex } from "../kita/toon/core.js";
import { buildKid, poseKid, handQuat, LEG, ARM } from "../kita/toon/kid.js";
import { toonMat } from "../kita/toon/toonstage.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const HS = 0.62; // skala kepala (proporsi dewasa ±3,8 kepala)
// tungkai & lengan dewasa (rig kid aslinya pendek); diubah sebelum rig mana pun dibangun
LEG.L1 = LEG.L2 = 0.5;
ARM.L1 = 0.31;
ARM.L2 = 0.2;

function warnai(kid, kulit) {
  const P = kid.userData.P;
  P.skin.color.set(kulit);
  const k = new THREE.Color(kulit);
  kid.traverse((o) => {
    if (!o.isMesh || !o.material?.color) return;
    const hex = o.material.color.getHexString();
    if (hex === "edb591") o.material.color.copy(k).offsetHSL(0, 0, -0.03); // kelopak
    if (hex === "eba184") o.material.color.copy(k).offsetHSL(0.0, 0.05, -0.06); // hidung
  });
  P.face.children.filter((o) => o.material?.opacity === 0.5).forEach((o) => (o.visible = false)); // tanpa blush
  P.eyes.forEach((e) => e.children.filter((c) => c.material?.isMeshBasicMaterial).forEach((c) => (c.visible = false))); // tanpa kilau mata
}
function rambutAtas(P, warna, o = {}) {
  P.head.children.filter((c) => c.material === P.hairM && c.geometry.parameters?.radius === 0.05).forEach((c) => (c.visible = !!o.poni));
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.35, 40, 24, 0, Math.PI * 2, 0, Math.PI * (o.tutup ?? 0.52)), P.hairM);
  dome.scale.set(1.05, o.tinggi ?? 1.0, 1.02);
  dome.position.set(0, 0.03, -0.04);
  dome.rotation.x = o.miring ?? -0.55;
  dome.castShadow = true;
  P.head.add(dome);
  return dome;
}
function aksesori(P, geo, mat, x, y, z, parent) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  (parent || P.head).add(m);
  return m;
}
function lenganPanjang(P, mat) {
  for (const tag of ["R", "L"]) {
    P["sh" + tag].children[3].material = mat;
    P["el" + tag].children[0].material = mat;
    P["el" + tag].children[1].material = mat;
  }
}
function kepalaDewasa(kid) {
  const P = kid.userData.P;
  for (const tag of ["R", "L"]) {
    const up = P["sh" + tag].children[3], fore = P["el" + tag].children[1];
    up.position.y = -ARM.L1 * 0.6;
    up.scale.y = ARM.L1 / 0.27;
    fore.position.y = -ARM.L2 * 0.5;
    fore.scale.y = ARM.L2 / 0.16;
  }
  P.head.scale.setScalar(HS);
  P.head.position.y = 0.33 * HS * 0.95 + 0.02;
  // leher sedikit lebih panjang dan ramping
  const lm = P.chest.children.find((c) => c.geometry?.type === "CylinderGeometry" && Math.abs(c.position.y - 0.48) < 1e-3);
  if (lm) { lm.scale.set(0.8, 1.3, 0.8); lm.position.y = 0.5; }
}
function helmRetro(warna) {
  const g = new THREE.Group();
  const m = toonMat(warna, { raw: true }), tali = toonMat("#3b2a20", { raw: true });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.385, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.56), m);
  dome.scale.set(1.04, 1.02, 1.08);
  dome.position.y = 0.04;
  const lis = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.022, 8, 40), tali);
  lis.rotation.x = Math.PI / 2;
  lis.position.y = -0.02;
  lis.scale.set(1.04, 1.08, 1);
  const pet = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.18), m);
  pet.scale.set(1.5, 0.5, 1.0);
  pet.position.set(0, 0.08, 0.36);
  pet.rotation.x = 1.3;
  g.add(dome, lis, pet);
  for (const s of [-1, 1]) {
    const t = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.2, 4, 8), tali);
    t.position.set(s * 0.33, -0.16, 0.02);
    g.add(t);
  }
  g.traverse((o) => o.isMesh && (o.castShadow = o.receiveShadow = true));
  return g;
}
function helmTutup(warna) {
  const g = new THREE.Group();
  const m = toonMat(warna, { raw: true });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.4, 32, 20), m);
  dome.scale.set(1.02, 1.0, 1.1);
  dome.position.y = 0.02;
  const kaca = new THREE.Mesh(new THREE.SphereGeometry(0.41, 28, 14, -1.0, 2.0, 1.15, 0.85), toonMat("#11131b", { raw: true }));
  kaca.scale.set(1.02, 1.0, 1.1);
  g.add(dome, kaca);
  g.traverse((o) => o.isMesh && (o.castShadow = o.receiveShadow = true));
  return g;
}
function kantongObat() {
  const g = new THREE.Group();
  const putih = toonMat("#e7e6e1", { raw: true });
  const b = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.22, 0.08), putih);
  b.castShadow = true;
  g.add(b);
  const lbl = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.1), new THREE.MeshBasicMaterial({
    map: canvasTex(64, 64, (c) => {
      c.fillStyle = "#e7e6e1";
      c.fillRect(0, 0, 64, 64);
      c.fillStyle = "#2f8a5a";
      c.fillRect(24, 8, 16, 48);
      c.fillRect(8, 24, 48, 16);
    }),
    color: new THREE.Color(0.8, 0.8, 0.8),
  }));
  lbl.position.z = 0.041;
  g.add(lbl);
  for (const s of [-1, 1]) {
    const h = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.006, 6, 12, Math.PI), putih);
    h.position.set(s * 0.05, 0.11, 0);
    g.add(h);
  }
  return g;
}
function texBatik() {
  return canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = "#6e4630";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#2f2a44";
    c.lineWidth = 6;
    for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) {
      c.beginPath();
      c.ellipse(x + 32, y + 32, 22, 12, 0.7, 0, 7);
      c.stroke();
      c.beginPath();
      c.ellipse(x + 32, y + 32, 22, 12, -0.7, 0, 7);
      c.stroke();
      c.fillStyle = "#d9b77a";
      c.beginPath();
      c.arc(x + 32, y + 32, 5, 0, 7);
      c.fill();
    }
  }, { repeat: [2, 2] });
}

// jenis: rahmat | sari | imah | ojekA | ojekB
export function buatTokoh(jenis) {
  let kid, S = 0.86;
  const prop = {};
  if (jenis === "rahmat") {
    kid = buildKid({ beanie: false, glasses: false, shirt: "#6a4a33", trim: "#3d2a1d", pants: "#3a3a42", shoe: "#2e2520", hair: "#a3a29f" });
    S = 0.84;
    warnai(kid, "#b9825c");
    const P = kid.userData.P;
    rambutAtas(P, null, { tutup: 0.45, miring: -0.75 });
    // kumis abu
    const kumis = aksesori(P, new THREE.CapsuleGeometry(0.022, 0.1, 4, 10), P.hairM, 0, -0.07, 0.03, P.face);
    kumis.rotation.z = Math.PI / 2;
    // kerah jaket parasut + resleting
    const kerah = aksesori(P, new THREE.TorusGeometry(0.13, 0.03, 8, 24), toonMat("#5a3d2a", { raw: true }), 0, 0.47, 0.0, P.chest);
    kerah.rotation.x = Math.PI / 2;
    aksesori(P, new THREE.BoxGeometry(0.012, 0.4, 0.01), toonMat("#2a1d14", { raw: true }), 0.0, 0.22, 0.232, P.chest);
    P.chest.children[0].scale.x = 0.9; // badan kurus
    lenganPanjang(P, toonMat("#6a4a33"));
    prop.helm = helmRetro("#cfc6ad");
    P.head.add(prop.helm);
    prop.helmTangan = helmRetro("#cfc6ad");
    prop.lap = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.02, 0.12), toonMat("#8a8f9c", { raw: true }));
  } else if (jenis === "sari") {
    kid = buildKid({ beanie: false, glasses: false, shirt: "#ebe8e1", trim: "#d8cdb5", pants: "#d3ccbc", shoe: "#4a3a30", hair: "#16121a" });
    S = 0.8;
    warnai(kid, "#dcbaa2");
    const P = kid.userData.P;
    rambutAtas(P, null, { tutup: 0.56, miring: -0.35 });
    // ikat rambut rendah: sanggul kecil + ujung ekor (bergoyang, meneteskan air)
    aksesori(P, new THREE.SphereGeometry(0.12, 18, 14), P.hairM, 0, -0.08, -0.33);
    const ekor = new THREE.Group();
    ekor.position.set(0, -0.12, -0.36);
    P.head.add(ekor);
    const ek = aksesori(P, new THREE.CapsuleGeometry(0.05, 0.28, 6, 12), P.hairM, 0, -0.17, -0.02, ekor);
    ek.rotation.x = 0.15;
    aksesori(P, new THREE.TorusGeometry(0.05, 0.013, 6, 14), toonMat("#d8cdb5", { raw: true }), 0, -0.02, 0, ekor).rotation.x = Math.PI / 2;
    prop.ekor = ekor;
    // kardigan krem: lengan + dua panel depan terbuka
    const kard = toonMat("#d8cdb5", { raw: true });
    for (const tag of ["R", "L"]) P["sh" + tag].children.slice(0, 3).forEach((m) => (m.material = kard));
    lenganPanjang(P, kard);
    // kardigan terbuka: kulit lathe mengikuti badan, celah di depan
    const prof = [[0.0, -0.01], [0.285, -0.01], [0.315, 0.1], [0.32, 0.25], [0.3, 0.37], [0.225, 0.445]].map(([x, y]) => new THREE.Vector2(x, y));
    const kg = new THREE.Mesh(new THREE.LatheGeometry(prof, 48, 0.42, Math.PI * 2 - 0.84), toonMat("#d8cdb5", { raw: true, side: THREE.DoubleSide }));
    kg.scale.z = 0.84;
    kg.castShadow = true;
    P.chest.add(kg);
    // tetes air dari ujung rambut (layer 1)
    const tetesM = new THREE.MeshBasicMaterial({ color: "#b9d4ff", transparent: true, opacity: 0.9 });
    prop.tetes = [0, 1, 2].map(() => {
      const d = new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 6), tetesM);
      d.scale.set(1, 1.8, 1);
      d.layers.set(1);
      return d;
    });
    prop.kantong = kantongObat();
  } else if (jenis === "imah") {
    kid = buildKid({ beanie: false, glasses: false, shirt: "#ffffff", trim: "#4a2f22", pants: "#6e4630", shoe: "#3a2c22", hair: "#221b1c" });
    S = 0.78;
    warnai(kid, "#c4906c");
    const P = kid.userData.P;
    const batik = texBatik();
    P.chest.children[0].material = toonMat("#ffffff", { map: batik });
    for (const tag of ["R", "L"]) P["sh" + tag].children.slice(0, 2).forEach((m) => (m.material = P.chest.children[0].material));
    rambutAtas(P, null, { tutup: 0.55, miring: -0.4 });
    aksesori(P, new THREE.SphereGeometry(0.15, 18, 14), P.hairM, 0, 0.18, -0.3);
    // daster panjang: rok tabung dari pinggang ke betis
    const rok = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.36, 0.62, 24, 1, true), toonMat("#ffffff", { map: batik, side: THREE.DoubleSide }));
    rok.position.set(0, -0.28, 0.02);
    rok.castShadow = true;
    P.hips.add(rok);
    prop.rok = rok;
    prop.sendokTangan = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.17, 6), toonMat("#b9bcc4", { raw: true }));
  } else if (jenis === "ibu") {
    // Ep 50: Ibu ±55 tahun, daster polos ungu pudar, rambut digelung seadanya, tanpa sandal (kaki = kulit)
    kid = buildKid({ beanie: false, glasses: false, shirt: "#8d5d7b", trim: "#5c3a50", pants: "#c4906c", shoe: "#b8805e", hair: "#2b2325" });
    S = 0.79;
    warnai(kid, "#c4906c");
    const P = kid.userData.P;
    const daster = toonMat("#8d5d7b", { raw: true });
    P.chest.children[0].material = daster;
    for (const tag of ["R", "L"]) P["sh" + tag].children.slice(0, 2).forEach((m) => (m.material = daster));
    rambutAtas(P, null, { tutup: 0.55, miring: -0.25 });
    aksesori(P, new THREE.SphereGeometry(0.13, 16, 12), P.hairM, 0.04, 0.1, -0.31); // gelung miring
    aksesori(P, new THREE.CapsuleGeometry(0.025, 0.16, 4, 8), P.hairM, 0.2, -0.05, -0.12).rotation.z = 0.3; // anak rambut lepas
    const rok = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.34, 0.4, 24, 1, true), toonMat("#8d5d7b", { raw: true, side: THREE.DoubleSide }));
    rok.position.set(0, -0.17, 0.02);
    rok.castShadow = true;
    P.hips.add(rok);
    // motif titik kecil di daster
    const titik = toonMat("#c9a3bb", { raw: true });
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + (i % 3) * 0.7, y = 0.12 - (i % 3) * 0.12, r = 0.317 - 0.12 * y;
      const d = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), titik);
      d.position.set(Math.sin(a) * r, y, Math.cos(a) * r);
      d.scale.set(1, 1, 0.35);
      d.rotation.y = a;
      rok.add(d);
    }
    prop.rok = rok;
    prop.daster = daster;
  } else {
    const A = jenis === "ojekA";
    kid = buildKid({ beanie: false, glasses: false, shirt: A ? "#2f3d5c" : "#4b4d55", trim: A ? "#1f2840" : "#2c2d33", pants: "#24252c", shoe: "#1d1d22", hair: "#1c1715" });
    S = A ? 0.85 : 0.84;
    warnai(kid, A ? "#a8754f" : "#b88660");
    const P = kid.userData.P;
    rambutAtas(P, null, { tutup: 0.5, miring: -0.5 });
    lenganPanjang(P, toonMat(A ? "#2f3d5c" : "#4b4d55"));
    prop.helm = helmTutup(A ? "#2b2d36" : "#7a1f22");
    P.head.add(prop.helm);
  }
  kid.scale.setScalar(S);
  kepalaDewasa(kid);
  const T = { jenis, kid, P: kid.userData.P, S, prop };
  return T;
}

// ---------- pose ----------
// semua pose: q.parent (Object3D tempat tokoh menempel; default scene), q.x/q.z/q.yaw (dalam ruang parent),
// q.face {..}, q.turn, q.nod, q.tilt, q.lean
const tmpQ = new THREE.Quaternion();
function siapkan(T, q) {
  const { kid } = T;
  const parent = q.parent;
  if (kid.parent !== parent) parent.add(kid);
  kid.visible = true;
  return parent;
}
function wajah(q) {
  return { lid: 0.55, low: 0.12, ...q.face, lean: q.lean ?? 0, turn: q.turn ?? 0, nod: q.nod ?? 0, tilt: q.tilt ?? 0, twist: q.twist ?? 0, slump: q.slump ?? 0, shrug: q.shrug ?? 0, phone: 0 };
}
// bicara: mulut membuka-tutup selama aktif (fungsi waktu, deterministik)
export function mulut(t, aktif, kuat = 1) {
  if (!aktif) return 0;
  const v = 0.5 + 0.5 * Math.sin(t * 17) * Math.sin(t * 6.3 + 1);
  return Math.max(0, v) * 0.55 * kuat;
}

// berdiri / jalan. q.jarak = meter yang ditempuh (untuk fase langkah), q.jalan 0..1 (amplitudo)
export function poseBerdiri(T, q, t) {
  const parent = siapkan(T, q);
  const { kid, S } = T;
  const jalan = q.jalan ?? 0, D = 1.1; // panjang satu siklus (2 langkah), meter
  const fase = (((q.jarak ?? 0) / D) % 1 + 1) % 1;
  const bob = jalan * 0.02 * Math.cos(fase * Math.PI * 4);
  const akar = 0.535 - 0.085 * jalan; // pinggul turun sedikit saat melangkah agar kaki menapak
  kid.position.set(q.x, akar * S + bob + (q.y ?? 0), q.z);
  kid.rotation.set(0, q.yaw, 0);
  kid.updateMatrixWorld(true);
  const L = (x, y, z) => kid.localToWorld(V(x, y, z));
  const yawW = new THREE.Euler().setFromQuaternion(kid.getWorldQuaternion(tmpQ), "YXZ").y;
  const fwd = V(Math.sin(yawW), 0, Math.cos(yawW)), right = V(Math.cos(yawW), 0, -Math.sin(yawW));
  const p = wajah(q);
  const half = (0.3 * D) / S, yA = 0.095 - akar;
  for (const s of [-1, 1]) {
    const tag = s < 0 ? "R" : "L";
    const c = (fase + (s > 0 ? 0.5 : 0)) % 1;
    let zf = 0, yf = 0;
    if (jalan > 0) {
      if (c < 0.6) zf = half - (2 * half * c) / 0.6;
      else { const u = (c - 0.6) / 0.4; zf = -half + 2 * half * (u * u * (3 - 2 * u)); yf = Math.sin(u * Math.PI) * 0.14; }
    }
    p["leg" + tag] = { pos: L(s * 0.15, yA + yf * jalan - bob / S, 0.04 + zf * jalan), quat: handQuat(V(0, -1, 0), fwd), pole: L(s * 0.15, 0.3, 1.4) };
    const ayun = -zf * jalan * 0.55;
    const tangan = q["tangan" + tag];
    if (tangan) Object.assign(p, tangan(L, fwd, right, s));
    else {
      p["arm" + tag] = { pos: L(s * 0.34, 0.44, 0.04 + ayun), quat: handQuat(V(0, -1, 0).addScaledVector(fwd, ayun * 0.6), right.clone().multiplyScalar(-s)), pole: L(s * 0.45, 0.75, -0.6) };
      p["fingers" + tag] = [0.35, 0.4, 0.45, 0.5];
    }
  }
  poseKid(kid, p, t);
  return { L, fwd, right };
}

// pengendara: duduk di jok depan motor, tangan di stang, kaki di pijakan
export function poseNaik(T, motor, q, t) {
  const { kid, S } = T;
  if (kid.parent !== motor) motor.add(kid);
  kid.visible = true;
  const u = motor.userData;
  kid.position.set(0, u.jokDepan.y + (0.08 - 0.52) * S, u.jokDepan.z + (q.mundur ?? 0));
  kid.rotation.set(0, 0, 0);
  motor.updateMatrixWorld(true);
  const W = (v) => motor.localToWorld(v.clone());
  const L = (x, y, z) => kid.localToWorld(V(x, y, z));
  const fwd = motor.getWorldDirection(V()).setY(0).normalize();
  const right = V().crossVectors(UP, fwd).normalize(); // kiri pengendara (+x lokal)
  const p = wajah({ lean: 0.28, ...q });
  for (const s of [-1, 1]) {
    const tag = s < 0 ? "R" : "L";
    const g = u.grip[s < 0 ? 0 : 1];
    p["leg" + tag] = q.kakiTanah
      ? { pos: W(V(s * 0.4, 0.1, 0.0)), quat: handQuat(V(0, -1, 0), fwd), pole: W(V(s * 0.6, 1.0, 1.2)) }
      : { pos: W(V(s * 0.2, 0.43, 0.1)), quat: handQuat(V(0, -1, 0), fwd), pole: W(V(s * 0.3, 1.2, 1.4)) };
    const lepas = q["lepas" + tag];
    if (lepas) Object.assign(p, lepas(L, W, fwd, right, s));
    else {
      p["arm" + tag] = { pos: W(V(g.x * 0.92, g.y + 0.045, g.z - 0.07)), quat: handQuat(fwd.clone().addScaledVector(right, -s * 0.25), UP.clone().negate().addScaledVector(fwd, 0.15)), pole: L(s * 0.75, 0.35, -0.45) };
      p["fingers" + tag] = [0.85, 0.9, 0.92, 0.95];
      p["thumb" + tag] = [0.4, 0.6];
    }
  }
  poseKid(kid, p, t);
  return { L, W };
}

// bonceng menyamping (kaki di sisi kiri motor), dua tangan memeluk kantong obat di pangkuan
export function poseBonceng(T, motor, q, t) {
  const { kid, S, prop } = T;
  if (kid.parent !== motor) motor.add(kid);
  kid.visible = true;
  const u = motor.userData;
  kid.position.set(0.04, u.jokBelakang.y + (0.08 - 0.52) * S, u.jokBelakang.z);
  kid.rotation.set(0, Math.PI / 2, 0);
  motor.updateMatrixWorld(true);
  const L = (x, y, z) => kid.localToWorld(V(x, y, z));
  const yawW = new THREE.Euler().setFromQuaternion(kid.getWorldQuaternion(tmpQ), "YXZ").y;
  const fwd = V(Math.sin(yawW), 0, Math.cos(yawW)), right = V(Math.cos(yawW), 0, -Math.sin(yawW));
  const p = wajah({ lean: 0.06, ...q });
  const dl = V(0, 0.68, 0.3);
  for (const s of [-1, 1]) {
    const tag = s < 0 ? "R" : "L";
    p["leg" + tag] = { pos: L(s * 0.13, -0.15, 0.55), quat: handQuat(V(0, -1, 0), fwd), pole: L(s * 0.14, 0.9, 1.2) };
    p["arm" + tag] = { pos: L(dl.x + s * 0.13, dl.y - 0.02, dl.z), quat: handQuat(fwd.clone().addScaledVector(UP, 0.3), right.clone().multiplyScalar(-s)), pole: L(s * 0.6, 0.4, -0.1) };
    p["fingers" + tag] = [0.6, 0.65, 0.7, 0.75];
    const tangan = q["tangan" + tag];
    if (tangan) Object.assign(p, tangan(L, fwd, right, s));
  }
  poseKid(kid, p, t);
  if (prop.kantong) {
    if (prop.kantong.parent !== kid) kid.add(prop.kantong);
    prop.kantong.position.set(dl.x, dl.y + 0.02, dl.z + 0.02);
    prop.kantong.rotation.set(0, 0, 0);
    prop.kantong.scale.setScalar(1 / S);
    prop.kantong.visible = true;
  }
}

// duduk di bangku (tinggi dudukan q.tinggi meter), tangan lewat q.tanganR/L atau di paha
export function poseDuduk(T, q, t) {
  const parent = siapkan(T, q);
  const { kid, S } = T;
  kid.position.set(q.x, (q.tinggi ?? 0.47) + (0.08 - 0.52) * S, q.z);
  kid.rotation.set(0, q.yaw, 0);
  kid.updateMatrixWorld(true);
  const L = (x, y, z) => kid.localToWorld(V(x, y, z));
  const yawW = new THREE.Euler().setFromQuaternion(kid.getWorldQuaternion(tmpQ), "YXZ").y;
  const fwd = V(Math.sin(yawW), 0, Math.cos(yawW)), right = V(Math.cos(yawW), 0, -Math.sin(yawW));
  const p = wajah({ lean: 0.12, ...q });
  const yA = 0.44 + (0.08 - (q.tinggi ?? 0.47)) / S;
  for (const s of [-1, 1]) {
    const tag = s < 0 ? "R" : "L";
    p["leg" + tag] = { pos: L(s * 0.16, yA, 0.62), quat: handQuat(V(0, -1, 0), fwd), pole: L(s * 0.18, 0.9, 1.4) };
    const tangan = q["tangan" + tag];
    if (tangan) Object.assign(p, tangan(L, fwd, right, s));
    else {
      p["arm" + tag] = { pos: L(s * 0.2, 0.6, 0.42), quat: handQuat(fwd.clone().addScaledVector(UP, -0.6), UP.clone().negate().addScaledVector(right, -s * 0.2)), pole: L(s * 0.6, 0.6, -0.3) };
      p["fingers" + tag] = [0.3, 0.35, 0.4, 0.45];
    }
  }
  poseKid(kid, p, t);
  return { L, fwd, right };
}

// tetes air dari ujung rambut Sari (dipanggil setelah pose)
export function tetesRambut(T, scene, t, aktif) {
  const { prop } = T;
  if (!prop.tetes) return;
  const ujung = prop.ekor.localToWorld(V(0, -0.36, 0));
  prop.tetes.forEach((d, i) => {
    if (d.parent !== scene) scene.add(d);
    const per = 0.7 + i * 0.21, u = ((t + i * 0.29) % per) / per;
    d.visible = aktif && u < 0.9;
    d.position.copy(ujung).add(V(0, -u * u * 1.3, 0));
  });
}
