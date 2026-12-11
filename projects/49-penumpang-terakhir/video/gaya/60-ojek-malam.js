// 60 · Ojek Malam — turunan proyek dari kit 60 Horor 3D Cel-Shaded untuk serial "Penumpang Terakhir Ojek Malam".
// Dunia luar ruang (jalan kampung → sawah, pangkalan + warung, rumah No. 12, kamar warga), tokoh badan penuh dari rig kid,
// 31 shot terkunci (a.s = nomor shot). Caption dua lapis (subtitle atas + satu kata besar tengah), pil seri, "Cerita fiksi.".
// Pustaka: gaya/kita/toon/{core,toonstage,kid}.js + gaya/ojek/{dunia,motor,tokoh}.js (diimpor dinamis di setup).
import { h } from "../lib/core.js";

let THREE, createStage, toonify, buildDunia, LOK, matKerucut, buildMotor, buatTokoh, poseBerdiri, poseNaik, poseBonceng, poseDuduk, tetesRambut, mulut, handQuat;
async function muat() {
  if (THREE) return;
  const [c, ts, d, m, tk, kd] = await Promise.all(["./kita/toon/core.js", "./kita/toon/toonstage.js", "./ojek/dunia.js", "./ojek/motor.js", "./ojek/tokoh.js", "./kita/toon/kid.js"].map((n) => import(n)));
  ({ THREE } = c);
  ({ createStage, toonify } = ts);
  ({ buildDunia, LOK, matKerucut } = d);
  ({ buildMotor } = m);
  ({ buatTokoh, poseBerdiri, poseNaik, poseBonceng, poseDuduk, tetesRambut, mulut } = tk);
  ({ handQuat } = kd);
}

export const info = {
  nama: "Ojek Malam (turunan 60 Horor Cel)",
  palet: { malam: "#141c3c", hangat: "#ffc576", merah: "#ff4b4b", kuning: "#ffd23f", biru: "#cfe0ff", putih: "#f4f2ea" },
  font: ["Archivo Black miring -9° bertepi hitam (kata besar)", "Inter 800 (subtitle)", "JetBrains Mono 700 (label penutur, pil seri)"],
  catatan: "a.s = nomor shot 1–31 (lihat SHOT). a.siapa = R|S|I (label penutur). *kata* = kata besar; a.besar = teks kata besar khusus; a.merah = kata besar merah; a.atas = baris mono di atas kata besar.",
};
const PENUTUR = { R: ["PAK RAHMAT", "#ffd23f"], S: ["SARI", "#cfe0ff"], I: ["BU IMAH", "#ff9a6b"] };
const KOMIK = `font-family:'Archivo Black';text-transform:uppercase;display:inline-block;transform:skewX(-9deg);text-shadow:-5px -5px 0 #08070c,5px -5px 0 #08070c,-5px 5px 0 #08070c,5px 5px 0 #08070c,0 -6px 0 #08070c,0 6px 0 #08070c,-6px 0 0 #08070c,6px 0 0 #08070c,0 10px 18px rgba(0,0,0,.6)`;

const sm = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const cl = (x) => Math.min(1, Math.max(0, x));
const lerp = (a, b, k) => a + (b - a) * k;
const rayap = (k) => 0.65 * cl(k) + 0.35 * sm(k); // kamera merayap: hampir linear, lembut di ujung

export async function setup(ctx) {
  await muat();
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const UP = V(0, 1, 0);
  const canvas = ctx.root.querySelector("#gl");
  canvas.style.display = "block";
  const st = createStage(canvas, { width: 1080, height: 1920 });
  const { scene, camera } = st;
  camera.near = 0.06;
  camera.far = 420;
  st.ink.grain.value = 0.07;
  st.bloom.strength = 0.42;
  st.bloom.threshold = 0.9;
  scene.add(camera);
  const D = buildDunia(scene);
  const { jalan, pangkalan: PK, rumah: RM, kamar: KM } = D;
  // motor
  const mR = buildMotor({ warna: "#9b2a26", tag: "12", terang: 60, matKerucut });
  const mA = buildMotor({ warna: "#2d4a73", terang: 50, matKerucut });
  const mB = buildMotor({ warna: "#2a2a30", terang: 50, matKerucut });
  const MOTOR = [mR, mA, mB];
  MOTOR.forEach((m) => scene.add(m));
  // tokoh
  const TR = buatTokoh("rahmat"), TS = buatTokoh("sari"), TI = buatTokoh("imah"), TA = buatTokoh("ojekA"), TB = buatTokoh("ojekB");
  const TOKOH = [TR, TS, TI, TA, TB];
  TOKOH.forEach((T) => scene.add(T.kid));
  const helmT = TR.prop.helmTangan, lap = TR.prop.lap, sendok = TI.prop.sendokTangan;
  scene.add(helmT, lap, sendok);
  helmT.scale.setScalar(0.7 * TR.S);
  toonify(scene);

  // ---------- pembantu ----------
  const kam = (e, l, fov, roll = 0) => {
    camera.position.copy(e);
    camera.up.copy(UP);
    camera.lookAt(l);
    if (roll) camera.rotateZ(roll);
    camera.fov = fov;
    camera.updateProjectionMatrix();
  };
  const lv = (a, b, k) => V(lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k));
  // kamera dari-ke (dunia), merayap
  const jalur = (e0, l0, e1, l1, f0, f1, k, roll = 0) => {
    const u = rayap(k);
    kam(lv(e0, e1, u), lv(l0, l1, u), lerp(f0, f1, u), roll);
  };
  // kamera relatif motor (ruang lokal motor), merayap
  const jalurM = (m, e0, l0, e1, l1, f0, f1, k, roll = 0) => {
    const u = rayap(k);
    m.updateMatrixWorld(true);
    kam(m.localToWorld(lv(e0, e1, u)), m.localToWorld(lv(l0, l1, u)), lerp(f0, f1, u), roll);
  };
  const taruh = (m, x, z, yaw, t, s = {}, jarak = 0) => {
    m.visible = true;
    m.position.set(x, s.goyang ? 0.006 * Math.sin(t * 13) : 0, z);
    m.rotation.set(0, yaw, s.miring ?? 0);
    m.updateMatrixWorld(true);
    m.userData.update(t, jarak, s);
  };
  // motor melaju ke -z: posisi z dan jarak tempuh
  const laju = (z0, v, t0, t) => ({ z: z0 - v * (t - t0), jarak: v * (t - t0) + 30 });
  const W = (m, x, y, z) => m.localToWorld(V(x, y, z));
  const R0 = { x: 2.6, z: 9.1 }; // posisi parkir motor Rahmat di pangkalan (menghadap -z)
  const jam = PK.jam.userData.set;

  // pose Rahmat di motor parkir sambil mengelap helm (shot 5, 6)
  const rahmatLapHelm = (t, face = {}, nod = 0.35) => {
    const r = poseNaik(TR, mR, {
      kakiTanah: true, lean: 0.18, nod, turn: 0.05, face: { lid: 0.45, smile: 0.15, lookY: -0.6, ...face },
      lepasL: (L, Wm, fwd, right, s) => ({ armL: { pos: Wm(V(0.16, 0.98, 0.16)), quat: handQuat(fwd.clone().addScaledVector(right, -0.6), right.clone().negate()), pole: L(0.7, 0.3, -0.3) }, fingersL: [0.55, 0.6, 0.65, 0.7] }),
      lepasR: (L, Wm, fwd, right, s) => {
        const a = t * 5.2;
        return { armR: { pos: Wm(V(-0.04 + 0.06 * Math.cos(a), 1.14 + 0.02 * Math.sin(a * 2), 0.14 + 0.05 * Math.sin(a))), quat: handQuat(fwd.clone().addScaledVector(UP, -0.3), UP.clone().negate()), pole: L(-0.7, 0.4, -0.3) }, fingersR: [0.3, 0.3, 0.35, 0.4] };
      },
    }, t);
    TR.prop.helm.visible = false;
    helmT.visible = true;
    helmT.position.copy(W(mR, 0.0, 1.0, 0.16));
    helmT.rotation.set(0.3, mR.rotation.y, 0.1);
    lap.visible = true;
    TR.P.handR.getWorldPosition(lap.position);
    lap.position.y -= 0.03;
    lap.rotation.set(0.2, t * 0.5, 0);
    return r;
  };
  // Rahmat di bangku warung (menghadap meja, +x)
  const rahmatWarung = (t, q = {}) => poseDuduk(TR, {
    parent: scene, x: 5.05, z: 13.3, yaw: Math.PI / 2, tinggi: 0.47, lean: 0.22, ...q,
    face: { lid: 0.55, smile: 0.2, ...(q.face || {}) },
    tanganR: (L, fwd, right, s) => ({ armR: { pos: V(5.82, 0.85, 13.18), quat: handQuat(fwd.clone().addScaledVector(UP, -0.4), UP.clone().negate()), pole: L(-0.6, 0.3, -0.3) }, fingersR: [0.4, 0.45, 0.5, 0.55] }),
    tanganL: q.tanganL || ((L, fwd, right, s) => ({ armL: { pos: V(5.8, 0.85, 13.45), quat: handQuat(fwd.clone().addScaledVector(UP, -0.4), UP.clone().negate()), pole: L(0.6, 0.3, -0.3) }, fingersL: [0.4, 0.45, 0.5, 0.55] })),
  }, t);
  // Bu Imah di balik meja (menghadap -x)
  const imahDiMeja = (t, q = {}) => poseBerdiri(TI, {
    parent: scene, x: q.x ?? 6.95, z: q.z ?? 13.6, yaw: -Math.PI / 2, lean: 0.1, ...q,
    face: { lid: 0.6, ...(q.face || {}) },
  }, t);
  // pelanggan lain (ojek A, helm dilepas) di bangku
  const tamu = (t) => {
    TA.prop.helm.visible = false;
    poseDuduk(TA, { parent: scene, x: 5.05, z: 14.6, yaw: Math.PI / 2, tinggi: 0.47, lean: 0.25, turn: 0.15, face: { lid: 0.5, smile: 0.1 },
      tanganL: (L, fwd) => ({ armL: { pos: V(5.85, 0.86, 14.5), quat: handQuat(fwd.clone().addScaledVector(UP, -0.3), UP.clone().negate()), pole: L(0.6, 0.3, -0.3) }, fingersL: [0.5, 0.5, 0.55, 0.6] }),
      tanganR: (L, fwd) => ({ armR: { pos: V(5.9, 0.86, 14.3), quat: handQuat(fwd.clone().addScaledVector(UP, -0.3), UP.clone().negate()), pole: L(-0.6, 0.3, -0.3) }, fingersR: [0.6, 0.65, 0.7, 0.75] }) }, t);
  };
  const warungDasar = (t) => {
    D.tampil("warung");
    TR.prop.helm.visible = false;
    helmT.visible = true;
    helmT.position.set(5.05, 0.47 + 0.11 * TR.S, 12.72);
    helmT.rotation.set(0, 0.6, 0);
    jam(23, 59, Math.floor(60 - (SHOT_T0(31) - t) + 1e-4)); // detik melompat tiap detak; tepat 00.00 saat shot 31
    taruh(mR, R0.x, R0.z, Math.PI, t, { miring: 0.06 });
  };

  // ---------- 31 shot ----------
  // tiap shot: (k 0..1 dalam adegan, t absolut, a adegan) → menata set, tokoh, kamera; mengembalikan titik fokus bayangan
  const SHOT = {
    1(k, t) { // jalan kampung, motor melintas; Rahmat menoleh ke jok kosong
      D.tampil("jalan");
      const { z, jarak } = laju(-20, 6.8, 0, t);
      taruh(mR, -0.9, z, Math.PI, t, { lampu: 1, goyang: 1, berkas: 1 }, jarak);
      poseNaik(TR, mR, { turn: -1.05, nod: 0.12, face: { smile: 0.7, open: mulut(t, true, 0.8), lookX: -1 } }, t);
      const m = V(-0.9, 0.7, z);
      const u = rayap(k);
      kam(V(lerp(2.2, 2.05, u), lerp(0.6, 0.64, u), lerp(-40, -39.6, u)), m, lerp(34, 33, u), 0.02);
      return V(-0.9, 1, z);
    },
    2(k, t, a) {
      D.tampil("jalan");
      const { z, jarak } = laju(-93, 7.5, a.t0, t);
      taruh(mR, -0.9, z, Math.PI, t, { lampu: 1, goyang: 1 }, jarak);
      poseNaik(TR, mR, { turn: -0.95, nod: 0.05, shrug: 0.4 * Math.max(0, Math.sin(t * 9)), face: { smile: 1, open: 0.15 + 0.25 * Math.max(0, Math.sin(t * 9)), lid: 0.4, lookX: -1 } }, t);
      jalurM(mR, [-2.4, 1.25, 2.0], [0.0, 1.0, 0.0], [-2.2, 1.24, 1.75], [0.0, 1.02, 0.0], 46, 44, k);
      return V(-0.9, 1, z);
    },
    3(k, t, a) { // dari balik gorden warga
      D.tampil("kamar");
      const { z, jarak } = laju(-52.5, 7.5, a.t0, t);
      taruh(mR, -0.9, z, Math.PI, t, { lampu: 1, goyang: 1 }, jarak);
      poseNaik(TR, mR, { face: { smile: 0.2 } }, t);
      const tutup = sm((k - 0.6) / 0.35);
      KM.gorden.forEach((p) => {
        const s = p.userData.s, celah = 0.36 * (1 - tutup);
        p.position.z = s * (0.65 + celah);
        p.scale.x = 1;
      });
      KM.siluet.forEach((sl, i) => (sl.rotation.y = 0.25 * Math.sin(k * 2.2 + i) - 0.15 * (z + 60) * 0.03));
      const o = LOK.kamar;
      jalur([o.x - 1.5, 1.5, o.z + 0.05], [o.x + 9.6, 1.0, o.z - 0.4], [o.x - 1.3, 1.48, o.z + 0.05], [o.x + 9.6, 0.98, o.z - 0.6], 40, 38, k);
      return V(o.x + 2, 1, o.z);
    },
    4(k, t, a) { // jok belakang kosong, berkilat basah
      D.tampil("jalan");
      const { z, jarak } = laju(-150, 7.5, a.t0, t);
      taruh(mR, -0.9, z, Math.PI, t, { lampu: 1, goyang: 1, basah: 1 }, jarak);
      poseNaik(TR, mR, { face: { smile: 0.2 } }, t);
      jalurM(mR, [0.0, 1.75, -1.7], [0.0, 0.75, -0.45], [0.02, 1.68, -1.55], [0.0, 0.75, -0.45], 40, 38, k, -0.03);
      return V(-0.9, 1, z);
    },
    5(k, t) { // pangkalan hangat
      D.tampil("jalan");
      jam(23, 38, 20 + t);
      taruh(mR, R0.x, R0.z, Math.PI, t, { miring: 0.06, basah: 1, genangan: 1 });
      taruh(mA, 2.6, 4.5, Math.PI, t, { miring: 0.06 });
      taruh(mB, 2.6, 6.8, Math.PI, t, { miring: 0.06 });
      rahmatLapHelm(t);
      poseNaik(TA, mA, { kakiTanah: true, lean: 0.1, turn: -0.5, face: { lid: 0.5 } }, t);
      poseBerdiri(TB, { parent: scene, x: 4.4, z: 7.4, yaw: -2.3, turn: 0.3, face: { lid: 0.5, smile: 0.2, open: mulut(t, true, 0.5) } }, t);
      TB.prop.helm.visible = false;
      imahDiMeja(t, { face: { lid: 0.5 } });
      jalur([-1.2, 1.6, 3.2], [4.6, 1.1, 10.0], [-1.0, 1.58, 3.6], [4.6, 1.1, 10.1], 46, 44, k);
      return V(4, 1, 9);
    },
    6(k, t) { // Rahmat mengelap helm; air menetes ke tanah kering
      D.tampil("jalan");
      taruh(mR, R0.x, R0.z, Math.PI, t, { miring: 0.06, basah: 1, genangan: 1 });
      rahmatLapHelm(t, { smile: 0.25, lookY: -0.3, lid: 0.55 });
      jalur([1.0, 1.4, 7.6], [2.55, 1.15, 9.0], [1.12, 1.39, 7.72], [2.55, 1.15, 9.0], 44, 42, k, 0.02);
      return V(2.6, 1, 9);
    },
    7(k, t) { // dua ojek pergi tanpa menoleh
      D.tampil("jalan");
      jam(23, 39, t);
      taruh(mR, R0.x, R0.z, Math.PI, t, { miring: 0.06 });
      poseNaik(TR, mR, { kakiTanah: true, lean: 0.12, turn: -0.15 + 0.1 * k, nod: 0.05, face: { lid: 0.5, lookX: -0.4 } }, t);
      TR.prop.helm.visible = false;
      helmT.visible = true;
      helmT.position.copy(W(mR, -0.28, 1.36, 0.34));
      helmT.rotation.set(0, 0, 0.3);
      const pergi = (m, T, z0, mulai, kWarna) => {
        const u = Math.max(0, k - mulai) / (1 - mulai);
        const dz = 9 * u * u + 3 * u;
        const x = lerp(2.6, -0.9, sm(u * 1.4));
        const yaw = Math.PI + 0.35 * Math.sin(Math.min(1, u * 1.4) * Math.PI) * (u > 0 ? 1 : 0);
        taruh(m, x, z0 - dz, yaw, t, { lampu: u > 0 ? 1 : 0, miring: u > 0 ? 0 : 0.06 }, dz * 3);
        poseNaik(T, m, { kakiTanah: u === 0, turn: 0, face: { lid: 0.5 } }, t);
      };
      pergi(mA, TA, 4.5, 0.08);
      pergi(mB, TB, 6.8, 0.3);
      jalur([1.4, 1.55, 13.4], [0.6, 1.0, 2.0], [1.35, 1.5, 12.9], [0.4, 1.0, 1.0], 50, 46, k);
      return V(2, 1, 6);
    },
    8(k, t) { // close Rahmat menatap jalan gelap; jam warung 23.40
      D.tampil("jalan");
      jam(23, 40, 5 + t);
      taruh(mR, R0.x, R0.z, Math.PI, t, { miring: 0.06, basah: 1, genangan: 1 });
      poseNaik(TR, mR, { kakiTanah: true, lean: 0.1, turn: 0, nod: -0.05, face: { lid: 0.5, smile: 0.12, lookX: 0, lookY: 0.1 },
        lepasL: (L, Wm, fwd, right) => ({ armL: { pos: Wm(V(0.16, 0.93, 0.12)), quat: handQuat(fwd, UP.clone().negate()), pole: L(0.7, 0.3, -0.3) }, fingersL: [0.5, 0.5, 0.55, 0.6] }) }, t);
      TR.prop.helm.visible = false;
      helmT.visible = true;
      helmT.position.copy(W(mR, -0.28, 1.36, 0.34));
      helmT.rotation.set(0, 0, 0.3);
      if (k < 0.55) jalur([0.75, 1.55, 7.95], [2.62, 1.42, 9.05], [0.9, 1.55, 8.05], [2.62, 1.42, 9.05], 36, 34, k / 0.55);
      else jalur([2.95, 1.66, 10.15], [-0.2, 1.2, -10], [2.9, 1.64, 9.95], [-0.25, 1.2, -10], 36, 33, (k - 0.55) / 0.45);
      jalan.lampu.l1.userData.nyala(0.85);
      return V(2.6, 1, 9);
    },
    9(k, t, a) { // perempuan berbaju putih muncul dari bawah lampu jalan
      D.tampil("jalan");
      jam(23, 41, t);
      taruh(mR, R0.x, R0.z, Math.PI, t, { miring: 0.06, basah: 1 });
      poseNaik(TR, mR, { kakiTanah: true, lean: 0.1, nod: -0.04, face: { lid: 0.55, lookY: 0.1 } }, t);
      TR.prop.helm.visible = false;
      const zS = -9.7 + 1.15 * (t - a.t0);
      poseBerdiri(TS, { parent: scene, x: -1.25, z: zS, yaw: 0.05, jalan: 1, jarak: zS + 20, face: { lid: 0.55, smile: 0.0 },
        tanganR: (L, fwd, right, s) => ({ armR: { pos: L(-0.32, 0.46, 0.1), quat: handQuat(V(0, -1, 0), right.clone()), pole: L(-0.45, 0.75, -0.6) }, fingersR: [0.8, 0.85, 0.9, 0.9] }) }, t);
      const kt = TS.prop.kantong;
      if (kt.parent !== scene) scene.add(kt);
      kt.visible = true;
      kt.scale.setScalar(1);
      TS.P.handR.getWorldPosition(kt.position);
      kt.position.y -= 0.14;
      kt.rotation.set(0, 0.05, 0.05 * Math.sin(t * 4));
      tetesRambut(TS, scene, t, true);
      jalan.lampu.l1.userData.nyala(1);
      // dua sudut (≤ 90 frame): (a) rendah dari pangkalan ke lampu jalan → (b) tele, dia berjalan mendekat
      const pisah = a.waktu ? (a.waktu[2] - 0.1) / a.dur : 0.35;
      if (k < pisah) jalur([1.9, 0.95, 8.3], [-1.6, 1.9, -9.5], [1.85, 0.97, 8.0], [-1.6, 1.85, -9.5], 34, 32, k / pisah);
      else jalur([3.35, 1.62, 10.7], [-1.25, 1.05, -8.0], [3.28, 1.6, 10.45], [-1.25, 1.05, -7.0], 18, 15, (k - pisah) / (1 - pisah));
      return V(-1, 1, -6);
    },
    10(k, t) { // OTS di belakang Rahmat; Sari di depan motor
      D.tampil("jalan");
      jam(23, 42, t);
      taruh(mR, R0.x, R0.z, Math.PI, t, { miring: 0.06, basah: 1 });
      poseNaik(TR, mR, { kakiTanah: true, lean: 0.08, nod: 0.05, face: { lid: 0.6 } }, t);
      TR.prop.helm.visible = false;
      sariBerdiriDepan(t, true, { smile: 0.12, lid: 0.55, lookY: 0.15 });
      jalur([3.25, 1.75, 10.45], [2.32, 1.25, 6.6], [3.15, 1.72, 10.2], [2.32, 1.26, 6.6], 40, 38, k, 0.02);
      return V(2.5, 1, 8);
    },
    11(k, t) { // close Sari, senyum tipis yang sedih
      D.tampil("jalan");
      taruh(mR, R0.x, R0.z, Math.PI, t, { miring: 0.06, basah: 1 });
      poseNaik(TR, mR, { kakiTanah: true, lean: 0.08, face: { lid: 0.6 } }, t);
      TR.prop.helm.visible = false;
      sariBerdiriDepan(t, true, { smile: 0.35 * sm(k * 2), lid: 0.45, browA: -0.6, browY: 0.15, lookY: 0.2 });
      jalur([2.45, 1.45, 8.7], [2.32, 1.3, 6.6], [2.43, 1.44, 8.45], [2.32, 1.3, 6.6], 36, 34, k);
      return V(2.3, 1, 6.8);
    },
    12(k, t, a) { // wide tinggi: satu lampu motor membelah jalan sawah
      D.tampil("jalan");
      const { z, jarak } = laju(-170, 8, a.t0, t);
      naikBerdua(t, z, jarak, {}, { turn: -0.4 });
      jalur([16, 17, z + 20], [0, 0, z - 6], [15, 16, z + 14], [0, 0, z - 9], 48, 46, k);
      return V(0, 1, z);
    },
    13(k, t, a) { // medium depan motor: Sari memeluk kantong obat
      D.tampil("jalan");
      const { z, jarak } = laju(-170, 8, SHOT_T0(12), t);
      naikBerdua(t, z, jarak, {}, { turn: -0.35, nod: 0.15, face: { lid: 0.45, lookY: -0.4, browA: -0.4 } });
      jalurM(mR, [1.15, 1.45, 2.3], [0.12, 1.15, -0.35], [1.08, 1.43, 2.15], [0.12, 1.15, -0.35], 42, 40, k);
      return V(-0.9, 1, z);
    },
    14(k, t, a) { // close samping Sari, angin di rambut basah
      D.tampil("jalan");
      const { z, jarak } = laju(-170, 8, SHOT_T0(12), t);
      naikBerdua(t, z, jarak, { turn: 0.15 }, { turn: -0.55, nod: 0.05, face: { lid: 0.5, browA: -0.5, browY: 0.1, open: mulut(t, true, 0.7), lookX: -0.5 } });
      jalurM(mR, [1.75, 1.5, 0.15], [0.1, 1.33, -0.56], [1.62, 1.5, 0.05], [0.1, 1.33, -0.56], 34, 32, k);
      return V(-0.9, 1, z);
    },
    15(k, t, a) { // close Rahmat, cahaya lampu jalan lewat di wajah
      D.tampil("jalan");
      const { z, jarak } = laju(-170, 8, SHOT_T0(12), t);
      naikBerdua(t, z, jarak, { turn: 0.3, face: { smile: 0.55, lid: 0.55 } }, { turn: -0.5, face: { lid: 0.5, browA: -0.5, open: mulut(t, true, 0.6) } });
      D.lewat.intensity = 7 * Math.sin(cl(k * 1.4) * Math.PI);
      D.lewat.position.copy(W(mR, -1.6, 3.3, 7 - 14 * k));
      jalurM(mR, [0.8, 1.32, 1.35], [0, 1.42, 0.0], [0.74, 1.33, 1.25], [0, 1.42, 0.0], 36, 33, k);
      return V(-0.9, 1, z);
    },
    16(k, t, a) { // Rahmat tertawa kecil, menggeleng
      D.tampil("jalan");
      const { z, jarak } = laju(-170, 8, SHOT_T0(12), t);
      const ketawa = Math.max(0, Math.sin(t * 8));
      naikBerdua(t, z, jarak, { turn: 0.5 + 0.18 * Math.sin(t * 6.5), shrug: 0.3 * ketawa, face: { smile: 1, lid: 0.35, open: 0.12 + 0.3 * ketawa } }, { turn: -0.5, face: { lid: 0.45, lookY: -0.2, browA: -0.3 } });
      jalurM(mR, [1.7, 1.3, 0.9], [0, 1.32, -0.25], [1.58, 1.31, 0.82], [0, 1.32, -0.25], 40, 38, k);
      return V(-0.9, 1, z);
    },
    17(k, t, a) { // gang & rumah tua; Sari menunjuk
      D.tampil("rumah");
      const o = LOK.rumah;
      const zM = lerp(1, -18.4, 1 - Math.pow(1 - k, 1.6) * 1.0) - 0.0;
      const v = (1 - k) * 4;
      taruh(mR, o.x - 0.6, zM, Math.PI, t, { lampu: 1, goyang: v > 0.5 ? 1 : 0 }, -zM);
      const tunjuk = sm((k - 0.12) / 0.2) * (1 - sm((k - 0.85) / 0.15));
      poseNaik(TR, mR, { face: { smile: 0.3 }, turn: 0.15 * tunjuk }, t);
      // Sari menunjuk rumah dengan tangan kanan (depan-kanan dirinya = arah rumah)
      poseBonceng(TS, mR, { turn: -0.35 * tunjuk, face: { lid: 0.55, lookX: -0.6 * tunjuk },
        tanganR: tunjuk > 0 ? (L, fwd, right) => {
          const arah = L(-0.6, 1.2, 0.75).sub(L(-0.27, 0.89, 0)).normalize();
          return { armR: { pos: L(-0.13, 0.66, 0.3).lerp(L(-0.42, 1.08, 0.55), tunjuk), quat: handQuat(arah, right.clone().addScaledVector(UP, -0.3)), pole: L(-0.7, 0.6, -0.2) }, fingersR: [0.05 + 0.6 * (1 - tunjuk), 0.85, 0.9, 0.9], thumbR: [0.3, 0.7] };
        } : null }, t);
      tetesRambut(TS, scene, t, true);
      RM.pintuPiv.rotation.y = 0;
      RM.gerbang.rotation.y = 0;
      RM.lampuG.userData.nyala(0.6);
      if (k < 0.5) jalur([o.x + 0.6, 1.7, 3.0], [o.x - 4.2, 1.4, -19.5], [o.x + 0.5, 1.65, 2.2], [o.x - 4.2, 1.4, -19.5], 46, 42, k / 0.5);
      else jalur([o.x + 1.0, 1.55, -27.0], [o.x - 2.2, 1.3, -17.5], [o.x + 0.9, 1.5, -26.2], [o.x - 2.2, 1.3, -17.5], 48, 45, (k - 0.5) / 0.5);
      return V(o.x - 2, 1, -18);
    },
    18(k, t) { // two-shot, motor berhenti; Sari menatap terlalu lama; Rahmat melambai "nggak usah"
      D.tampil("rumah");
      const o = LOK.rumah;
      taruh(mR, o.x - 0.6, -18.4, Math.PI, t, { lampu: 1, basah: 1 });
      const lambai = sm((k - 0.45) / 0.15);
      poseNaik(TR, mR, { kakiTanah: true, turn: 0.85, lean: 0.12, face: { smile: 0.6, lid: 0.55, lookX: 0.6 },
        lepasL: lambai > 0 ? (L, Wm, fwd, right) => ({ armL: { pos: L(0.38 + 0.08 * Math.sin(t * 9) * lambai, 0.98, 0.42), quat: handQuat(UP.clone().addScaledVector(fwd, 0.2), fwd.clone().negate().addScaledVector(right, -0.6)), pole: L(0.8, 0.5, -0.2) }, fingersL: [0.05, 0.05, 0.08, 0.1] }) : null }, t);
      poseBerdiri(TS, { parent: scene, x: o.x - 1.65, z: -18.75, yaw: Math.PI / 2 + 0.25, turn: 0.1, face: { lid: 0.5, smile: 0.08, lookX: 0.2, noBlink: true },
        tanganR: (L, fwd, right) => ({ armR: { pos: L(-0.12, 0.62, 0.3), quat: handQuat(right.clone().addScaledVector(UP, 0.2), fwd.clone().negate()), pole: L(-0.5, 0.6, -0.3) }, fingersR: [0.7, 0.75, 0.8, 0.85] }),
        tanganL: (L, fwd, right) => ({ armL: { pos: L(0.12, 0.6, 0.3), quat: handQuat(right.clone().negate().addScaledVector(UP, 0.2), fwd.clone().negate()), pole: L(0.5, 0.6, -0.3) }, fingersL: [0.7, 0.75, 0.8, 0.85] }) }, t);
      kantongDiDada(0.62);
      tetesRambut(TS, scene, t, true);
      RM.gerbang.rotation.y = 0;
      RM.lampuG.userData.nyala(0.6);
      jalur([o.x - 2.0, 1.5, -22.4], [o.x - 1.1, 1.2, -18.6], [o.x - 1.9, 1.48, -22.0], [o.x - 1.1, 1.2, -18.6], 46, 44, k);
      return V(o.x - 1, 1, -18.6);
    },
    19(k, t) { // Sari masuk ke gelap, pintu menutup pelan
      D.tampil("rumah");
      const o = LOK.rumah;
      taruh(mR, o.x - 0.6, -18.4, Math.PI, t, { lampu: 1, basah: 1 });
      poseNaik(TR, mR, { kakiTanah: true, turn: 0.75, lean: 0.1, face: { smile: 0.3, lid: 0.55, lookX: 0.6 } }, t);
      // jalur: depan gerbang → gerbang → pintu → ke dalam gelap
      const titik = [[o.x - 2.0, -19.9], [o.x - 2.45, -20.1], [o.x - 4.3, -21.4], [o.x - 5.3, -21.45]];
      const u = cl(k / 0.78) * (titik.length - 1), i = Math.min(titik.length - 2, Math.floor(u)), f = u - i;
      const px = lerp(titik[i][0], titik[i + 1][0], f), pz = lerp(titik[i][1], titik[i + 1][1], f);
      const yaw = Math.atan2(titik[i + 1][0] - titik[i][0], titik[i + 1][1] - titik[i][1]);
      poseBerdiri(TS, { parent: scene, x: px, z: pz, yaw, jalan: k < 0.8 ? 1 : 0, jarak: u * 1.6, face: { lid: 0.55 },
        tanganR: (L, fwd, right) => ({ armR: { pos: L(-0.12, 0.62, 0.3), quat: handQuat(right.clone().addScaledVector(UP, 0.2), fwd.clone().negate()), pole: L(-0.5, 0.6, -0.3) }, fingersR: [0.7, 0.75, 0.8, 0.85] }),
        tanganL: (L, fwd, right) => ({ armL: { pos: L(0.12, 0.6, 0.3), quat: handQuat(right.clone().negate().addScaledVector(UP, 0.2), fwd.clone().negate()), pole: L(0.5, 0.6, -0.3) }, fingersL: [0.7, 0.75, 0.8, 0.85] }) }, t);
      kantongDiDada(0.62);
      tetesRambut(TS, scene, t, true);
      RM.gerbang.rotation.y = -0.9;
      RM.pintuPiv.rotation.y = -1.25 * (1 - sm((k - 0.7) / 0.3));
      RM.lampuG.userData.nyala(0.6);
      jalur([o.x - 0.1, 1.8, -17.0], [o.x - 4.4, 1.05, -21.2], [o.x - 0.2, 1.78, -17.3], [o.x - 4.6, 1.1, -21.4], 40, 37, k);
      return V(o.x - 3, 1, -20.5);
    },
    20(k, t) { // gantungan kunci "12" bergoyang → kamera berpaling ke pagar
      D.tampil("rumah");
      const o = LOK.rumah;
      taruh(mR, o.x - 0.6, -18.4, Math.PI, t, { lampu: 1, basah: 1, ayun: 0.35 * (1 - 0.6 * k) });
      RM.gerbang.rotation.y = -0.9;
      RM.pintuPiv.rotation.y = 0;
      RM.lampuG.userData.nyala(0.6);
      mR.updateMatrixWorld(true);
      const e = W(mR, 0.16, 1.08, lerp(-0.08, -0.02, rayap(k))), kunciL = W(mR, 0.09, 0.8, 0.265);
      RM.gerbang.updateMatrixWorld(true);
      const pagar = RM.papan.getWorldPosition(V());
      const u = sm((k - 0.55) / 0.4);
      kam(e.clone().lerp(W(mR, 0.55, 1.4, -0.1), u), kunciL.clone().lerp(pagar, u), lerp(30, 40, u));
      return V(o.x - 1, 1, -19);
    },
    21(k, t) { // hening: push-in pelan ke pagar
      D.tampil("rumah");
      const o = LOK.rumah;
      taruh(mR, o.x - 0.6, -18.4, Math.PI, t, { lampu: 1, basah: 1 });
      RM.pintuPiv.rotation.y = 0;
      RM.lampuG.userData.nyala(0.6);
      const { p, n } = papanPose(-0.25);
      RM.gerbang.rotation.y = lerp(-0.9, -0.25, sm(k * 1.1));
      RM.gerbang.updateMatrixWorld(true);
      const pk = RM.papan.getWorldPosition(V());
      const u = rayap(k);
      kam(p.clone().addScaledVector(n, lerp(4.2, 3.5, u)).add(V(0, lerp(0.7, 0.6, u), 1.2)), pk, lerp(44, 40, u));
      return V(o.x - 2, 1, -20);
    },
    22(k, t) { // papan DIJUAL berkarat → pelat nomor "12"
      D.tampil("rumah");
      const o = LOK.rumah;
      taruh(mR, o.x - 0.6, -18.4, Math.PI, t, { lampu: 1, basah: 1 });
      RM.pintuPiv.rotation.y = 0;
      RM.lampuG.userData.nyala(0.6);
      RM.gerbang.rotation.y = -0.25;
      const { p: papan, n } = papanPose(-0.25);
      const pelat = RM.pelat.getWorldPosition(V());
      if (k < 0.8) {
        const u = k / 0.8;
        kam(papan.clone().addScaledVector(n, lerp(2.3, 2.0, rayap(u))).add(V(0, 0.08, 0)), papan, 46, -0.02);
      } else {
        const u = (k - 0.8) / 0.2;
        kam(pelat.clone().add(V(lerp(1.3, 1.1, rayap(u)), 0.06, -0.3)), pelat, 30, 0.03);
      }
      return V(o.x - 2, 1, -19.5);
    },
    23(k, t) { // kilat putih → warung hangat (besok malamnya)
      warungDasar(t);
      rahmatWarung(t, { face: { smile: 0.4, open: mulut(t, true, 0.6) }, turn: 0.05 });
      imahDiMeja(t, { face: { lid: 0.55, smile: 0.1 } });
      tamu(t);
      PK.gelas.rahmat.kopi.visible = false;
      jalur([1.2, 1.85, 11.6], [6.6, 1.2, 13.9], [1.55, 1.8, 11.9], [6.6, 1.2, 13.9], 50, 46, k);
      return V(6, 1, 13.6);
    },
    24(k, t) { // Bu Imah menyajikan kopi ke tamu; gelas Rahmat kosong
      warungDasar(t);
      rahmatWarung(t, { face: { smile: 0.35, open: mulut(t, true, 0.6), lookX: 0.3 }, turn: 0.1 });
      const sajikan = sm(k / 0.6);
      const gT = PK.gelas.tamu.g;
      gT.position.set(lerp(6.45, 5.95, sajikan), 0.8, 14.5);
      imahDiMeja(t, { z: 14.1, face: { lid: 0.55, lookX: -0.3 }, turn: -0.3,
        tanganR: (L, fwd, right) => ({ armR: { pos: V(gT.position.x + 0.05, 0.9, 14.45), quat: handQuat(fwd.clone().addScaledVector(UP, -0.5), right.clone()), pole: L(-0.6, 0.4, -0.3) }, fingersR: [0.6, 0.65, 0.7, 0.75] }) });
      tamu(t);
      PK.gelas.rahmat.kopi.visible = false;
      jalur([4.4, 1.45, 11.9], [6.5, 1.05, 14.0], [4.55, 1.44, 12.05], [6.5, 1.05, 14.0], 44, 42, k);
      return V(6, 1, 13.6);
    },
    25(k, t) { // close Bu Imah, tangan berhenti mengaduk
      warungDasar(t);
      rahmatWarung(t, { face: { smile: 0.2 } });
      tamu(t);
      const aduk = 1 - sm((k - 0.7) / 0.15);
      const g = PK.gelas.cadang.g;
      g.position.set(6.25, 0.8, 13.75);
      const a = t * 9 * aduk + 1;
      imahDiMeja(t, { face: { lid: 0.75, low: 0.05, browY: 0.5, browA: -0.3, open: mulut(t, true, 0.45), lookX: 0 }, lean: 0.15,
        tanganR: (L, fwd, right) => ({ armR: { pos: V(6.25 + 0.03 * Math.cos(a), 0.98, 13.75 + 0.03 * Math.sin(a)), quat: handQuat(UP.clone().negate(), right.clone()), pole: L(-0.6, 0.4, -0.2) }, fingersR: [0.7, 0.75, 0.8, 0.85], thumbR: [0.2, 0.6] }) });
      sendok.visible = true;
      TI.P.handR.getWorldPosition(sendok.position);
      sendok.position.y -= 0.07;
      sendok.rotation.set(0.1 * aduk, 0, 0.1);
      jalur([5.25, 1.45, 13.45], [6.9, 1.25, 13.6], [5.4, 1.45, 13.5], [6.9, 1.25, 13.6], 36, 34, k);
      return V(6.5, 1, 13.6);
    },
    26(k, t) { // ECU mata Bu Imah melirik ke jalan
      warungDasar(t);
      rahmatWarung(t, {});
      const lirik = sm((k - 0.15) / 0.25);
      imahDiMeja(t, { face: { lid: 0.78, low: 0.05, browY: 0.5, browA: -0.35, open: mulut(t, true, 0.4), lookX: -1.4 * lirik, lookY: -0.2, noBlink: true }, turn: -0.12 * lirik });
      TI.P.head.updateMatrixWorld(true);
      const mata = TI.P.face.localToWorld(V(0, 0.02, 0.05));
      kam(mata.clone().add(V(lerp(-0.75, -0.65, rayap(k)), 0.03, -0.06)), mata.clone().add(V(0, 0.03, 0)), 24, 0.02);
      return V(6.9, 1, 13.6);
    },
    27(k, t) { // close Rahmat bingung, polos
      warungDasar(t);
      rahmatWarung(t, { lean: 0.05, tilt: 0.12, face: { browY: 0.7, browA: -0.1, lid: 0.68, smile: 0.25, open: mulut(t, k < 0.75, 0.6), lookX: 0 } });
      imahDiMeja(t, { face: { lid: 0.7, browY: 0.4 } });
      jalur([6.75, 1.15, 12.85], [5.2, 1.1, 13.3], [6.6, 1.15, 12.9], [5.2, 1.1, 13.3], 40, 37, k);
      return V(5.5, 1, 13.3);
    },
    28(k, t) { // Bu Imah mundur; receh didorong balik dengan sendok
      warungDasar(t);
      rahmatWarung(t, { face: { browY: 0.4, lid: 0.6, smile: 0.1 } });
      tamu(t);
      const dorong = sm(k / 0.45), mundur = sm((k - 0.5) / 0.35);
      PK.receh.position.set(lerp(6.3, 5.95, dorong), 0.805, 13.05);
      const ujung = V(lerp(6.42, 6.07, dorong), 0.84, 13.05);
      imahDiMeja(t, { x: 6.95 + 0.45 * mundur, face: { lid: 0.75, browY: 0.5, browA: -0.3, lookX: -0.8 }, lean: 0.25 * (1 - mundur),
        tanganR: mundur < 0.5 ? (L, fwd, right) => ({ armR: { pos: ujung.clone().add(V(0.16, 0.08, 0)), quat: handQuat(fwd.clone().addScaledVector(UP, -0.6), right.clone()), pole: L(-0.6, 0.4, -0.2) }, fingersR: [0.7, 0.75, 0.8, 0.85] }) : null,
        tanganL: mundur > 0 ? (L, fwd, right) => ({ armL: { pos: L(0.1, 0.72, 0.26), quat: handQuat(right.clone().negate().addScaledVector(UP, 0.3), fwd.clone().negate()), pole: L(0.5, 0.5, -0.3) }, fingersL: [0.6, 0.65, 0.7, 0.75] }) : null });
      sendok.visible = mundur < 0.5;
      sendok.position.copy(ujung).add(V(0.08, 0.04, 0));
      sendok.rotation.set(0, 0, 1.1);
      jalur([5.0, 1.75, 12.0], [6.35, 0.95, 13.4], [5.1, 1.72, 12.15], [6.38, 0.95, 13.42], 44, 42, k);
      return V(6, 1, 13.4);
    },
    29(k, t) { // Rahmat tersenyum menatap jam dinding (push-in lambat, dua sudut)
      warungDasar(t);
      const s = sm(k * 1.5);
      rahmatWarung(t, { nod: -0.12, face: { smile: 0.75 * s, lid: 0.5, lookY: 0.9, lookX: 0.1 } });
      imahDiMeja(t, { x: 7.4, face: { lid: 0.7, browY: 0.4, lookX: -0.8 } });
      tamu(t);
      if (k < 0.5) jalur([6.35, 1.2, 12.9], [5.18, 1.12, 13.3], [6.2, 1.2, 12.98], [5.18, 1.12, 13.3], 36, 34, k / 0.5);
      else jalur([6.3, 0.98, 13.95], [5.18, 1.12, 13.25], [6.18, 1.0, 13.88], [5.18, 1.12, 13.25], 36, 33, (k - 0.5) / 0.5);
      return V(5.5, 1, 13.3);
    },
    30(k, t, a) { // jam dinding 23.59, jarum bergerak
      warungDasar(t);
      rahmatWarung(t, { face: { smile: 0.7, lookY: 0.9 } });
      PK.jam.updateMatrixWorld(true);
      const c = PK.jam.getWorldPosition(V());
      kam(c.clone().add(V(lerp(-1.45, -1.25, rayap(k)), -0.02, -0.1)), c, 30, 0.02);
      return c;
    },
    31(k, t) { // jalan dari pangkalan: lampu berkedip, perempuan berbaju putih sudah menunggu
      D.tampil("jalan");
      jam(0, 0, 0);
      taruh(mR, R0.x, R0.z, Math.PI, t, { miring: 0.06, basah: 1, genangan: 1 });
      const kedip = [1, 1, 0.15, 1, 0.1, 0.9, 1, 0.2, 1, 1, 1, 0.1, 0.05, 1][Math.floor(k * 14)] ?? 1;
      jalan.lampu.l1.userData.nyala(kedip);
      poseBerdiri(TS, { parent: scene, x: -1.2, z: -9.6, yaw: 0.08, face: { lid: 0.55, noBlink: true },
        tanganR: (L, fwd, right) => ({ armR: { pos: L(-0.12, 0.6, 0.26), quat: handQuat(right.clone().addScaledVector(UP, 0.2), fwd.clone().negate()), pole: L(-0.5, 0.6, -0.3) }, fingersR: [0.7, 0.75, 0.8, 0.85] }),
        tanganL: (L, fwd, right) => ({ armL: { pos: L(0.12, 0.58, 0.26), quat: handQuat(right.clone().negate().addScaledVector(UP, 0.2), fwd.clone().negate()), pole: L(0.5, 0.6, -0.3) }, fingersL: [0.7, 0.75, 0.8, 0.85] }) }, t);
      kantongDiDada(0.6);
      tetesRambut(TS, scene, t, true);
      jalur([1.7, 1.45, 11.6], [-1.2, 0.85, -9.6], [1.6, 1.43, 11.2], [-1.2, 0.85, -9.6], 22, 15, k);
      return V(-1, 1, -8);
    },
  };
  // posisi & normal papan DIJUAL (menghadap jalan) untuk sudut gerbang tertentu
  function papanPose(rot) {
    const simpan = RM.gerbang.rotation.y;
    RM.gerbang.rotation.y = rot;
    RM.gerbang.updateMatrixWorld(true);
    const p = RM.papan.getWorldPosition(V());
    const n = V(0, 0, 1).transformDirection(RM.papan.matrixWorld);
    n.y = 0;
    n.normalize();
    if (n.x < 0) n.negate();
    RM.gerbang.rotation.y = simpan;
    RM.gerbang.updateMatrixWorld(true);
    return { p, n };
  }
  // waktu mulai shot n (untuk perjalanan bersambung shot 12–16)
  const SHOT_T0 = (n) => (ctx.A.find((x) => x.s === n) || { t0: 0 }).t0;
  // Sari berdiri di depan motor Rahmat (shot 10, 11), bicara
  function sariBerdiriDepan(t, bicara, face) {
    poseBerdiri(TS, { parent: scene, x: 2.32, z: 6.6, yaw: 0.02, face: { ...face, open: mulut(t, bicara, 0.55) },
      tanganR: (L, fwd, right) => ({ armR: { pos: L(-0.12, 0.62, 0.3), quat: handQuat(right.clone().addScaledVector(UP, 0.2), fwd.clone().negate()), pole: L(-0.5, 0.6, -0.3) }, fingersR: [0.7, 0.75, 0.8, 0.85] }),
      tanganL: (L, fwd, right) => ({ armL: { pos: L(0.12, 0.6, 0.3), quat: handQuat(right.clone().negate().addScaledVector(UP, 0.2), fwd.clone().negate()), pole: L(0.5, 0.6, -0.3) }, fingersL: [0.7, 0.75, 0.8, 0.85] }) }, t);
    kantongDiDada(0.62);
    tetesRambut(TS, scene, t, true);
  }
  // kantong obat dipeluk di depan dada/perut (tokoh berdiri)
  function kantongDiDada(y) {
    const kt = TS.prop.kantong;
    if (kt.parent !== TS.kid) TS.kid.add(kt);
    kt.visible = true;
    kt.position.set(0, y + 0.02, 0.34);
    kt.rotation.set(0, 0, 0);
    kt.scale.setScalar(1 / TS.S);
  }
  // berboncengan: Rahmat menyetir, Sari menyamping di belakang
  function naikBerdua(t, z, jarak, qR = {}, qS = {}) {
    taruh(mR, -0.9, z, Math.PI, t, { lampu: 1, goyang: 1, basah: 1, berkas: 1 }, jarak);
    poseNaik(TR, mR, { face: { smile: 0.25, lid: 0.55 }, ...qR }, t);
    poseBonceng(TS, mR, qS, t);
    if (TS.prop.ekor) TS.prop.ekor.rotation.set(0.5 + 0.12 * Math.sin(t * 11), 0, 0.15 * Math.sin(t * 7.3));
    tetesRambut(TS, scene, t, true);
  }
  // ---------- HUD ----------
  const hud = ctx.lapis("hud", 45);
  h("div", { style: `position:absolute;top:150px;left:0;right:0;text-align:center`, html: `<span style="display:inline-block;font:700 24px 'JetBrains Mono';letter-spacing:4px;color:#e9e4d6;background:rgba(8,9,16,.62);border:2px solid rgba(255,255,255,.16);border-radius:30px;padding:9px 26px 10px">PENUMPANG TERAKHIR <b style="color:#ff6a5c">·</b> EPS 1</span>` }, hud);
  h("div", { style: `position:absolute;top:1590px;left:0;right:0;text-align:center;font:600 26px Inter;color:rgba(240,238,230,.72);text-shadow:0 2px 6px #000`, text: "Cerita fiksi." }, hud);
  const kilat = h("div", { style: "position:absolute;inset:0;background:#fff;opacity:0;z-index:60" }, hud);
  const tFlash = SHOT_T0(23);

  const A = ctx.A;
  ctx.render = (t) => {
    const a = A.find((x) => t >= x.t0 && t < x.t1) || A[A.length - 1];
    const k = cl((t - a.t0) / a.dur);
    // reset
    MOTOR.forEach((m) => (m.visible = false));
    TOKOH.forEach((T) => (T.kid.visible = false));
    TR.prop.helm.visible = true;
    TA.prop.helm.visible = true;
    TB.prop.helm.visible = true;
    helmT.visible = lap.visible = sendok.visible = false;
    if (TS.prop.kantong) TS.prop.kantong.visible = false;
    TS.prop.tetes?.forEach((d) => (d.visible = false));
    if (TS.prop.ekor) TS.prop.ekor.rotation.set(0.05 * Math.sin(t * 2), 0, 0.04 * Math.sin(t * 1.3));
    D.lewat.intensity = 0;
    jalan.lampu.l1.userData.nyala(1);
    PK.gelas.rahmat.kopi.visible = false;
    PK.gelas.tamu.g.position.set(5.95, 0.8, 14.5);
    PK.gelas.cadang.g.position.set(6.25, 0.8, 15.6);
    PK.receh.position.set(6.3, 0.805, 13.05);
    const fn = SHOT[a.s] || SHOT[1];
    const fokus = fn(k, t, a) || V(0, 0, 0);
    D.fokus(fokus, camera);
    st.ink.time.value = Math.floor(t * 24) / 24;
    st.render();
    // kilat putih 6 frame (lompatan waktu ke "besok malamnya")
    const df = t - tFlash;
    kilat.style.opacity = df >= 0 && df < 0.2 ? 1 : df >= 0.2 && df < 0.36 ? 1 - (df - 0.2) / 0.16 : 0;
  };
  ctx.cap = ctx.lapis("cap", 50);
}

// Caption dua lapis: subtitle kalimat di atas (kata menyala sesuai VO) + satu kata besar komik di tengah.
export function teks(ctx, a) {
  const kata = a.kata.filter((k) => k.w);
  if (!kata.length && !a.besar) return;
  const [nama, warna] = PENUTUR[a.siapa] || [];
  const sub = h("div", { style: `position:absolute;left:70px;right:70px;top:${a.subY || 236}px;text-align:center` }, ctx.cap);
  if (nama) h("div", { style: `font:700 24px 'JetBrains Mono';letter-spacing:4px;color:${warna};text-shadow:0 0 8px #000,0 2px 4px #000;margin-bottom:6px`, text: nama }, sub);
  const baris = h("div", { style: `font:800 46px/1.22 Inter;color:#fff;text-shadow:0 0 10px rgba(0,0,0,.9),0 3px 6px #000,0 0 2px #000` }, sub);
  if (nama) baris.style.fontStyle = "italic";
  sub.style.opacity = 0;
  ctx.tl.set(sub, { opacity: 1 }, a.t0);
  ctx.tl.set(sub, { opacity: 0 }, a.t1);
  kata.forEach((k, j) => {
    const s = h("span", { text: k.w, style: "display:inline-block;margin:0 .13em" }, baris);
    ctx.tl.set(s, { opacity: 0.38 }, a.t0);
    ctx.tl.to(s, { opacity: 1, duration: 0.12 }, k.t);
  });
  // kata besar
  const hl = kata.filter((k) => k.hl);
  const isi = a.besar || hl.map((k) => k.w.replace(/[.,!?…:;"”]/g, "")).join(" ");
  if (!isi) return;
  const t0 = a.besar ? a.t0 + 0.12 : hl[0].t;
  const box = h("div", { style: `position:absolute;left:60px;right:60px;top:${a.besarY || 1240}px;text-align:center` }, ctx.cap);
  if (a.atas) h("div", { style: `font:700 26px 'JetBrains Mono';letter-spacing:4px;color:#ff6a5c;text-shadow:0 0 8px #000;margin-bottom:4px`, text: a.atas }, box);
  const b = h("div", { style: `${KOMIK};font-size:${a.ukuran || 112}px;line-height:1;color:${a.merah ? "#ff4b4b" : "#fff"};transform-origin:50% 70%`, text: isi }, box);
  box.style.opacity = 0;
  ctx.tl.set(box, { opacity: 1 }, t0);
  ctx.tl.fromTo(b, { scale: 1.45 }, { scale: 1, duration: 0.16, ease: "back.out(2.5)", immediateRender: false }, t0);
  ctx.tl.set(box, { opacity: 0 }, a.t1);
}
export const adegan = { default() {} };
export const contoh = { adegan: [{ s: 5, teks: "Contoh *pangkalan*.", dur: 2 }] };
