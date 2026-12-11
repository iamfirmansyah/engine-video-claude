// 60 · Ojek Malam — turunan proyek dari kit 60 Horor 3D Cel-Shaded untuk serial "Penumpang Terakhir Ojek Malam".
// EPS 2 "Jangan Lewat Jembatan": salinan kit Eps 1 + set pertigaan/jembatan, rolling door, jam pos, cincin kembar,
// spion yang memantulkan (render target; Sari tidak ikut terpantul). 26 adegan (a.s = nomor shot list Eps 2). Caption dua lapis (subtitle atas + satu kata besar tengah), pil seri, "Cerita fiksi.".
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
  catatan: "a.s = nomor shot Eps 2 (1–19, 22–28; lihat SHOT). a.siapa = R|S|I (label penutur). *kata* = kata besar; a.besar = teks kata besar khusus; a.merah = kata besar merah; a.atas = baris mono di atas kata besar.",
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

  // ---------- Eps 2: cincin kawin kembar + spion yang memantulkan ----------
  const emasM = new THREE.MeshToonMaterial({ color: "#ffd257", emissive: new THREE.Color("#8a5e10") });
  const pasangCincin = (T, sisi) => {
    const jari = T.P["hand" + sisi].userData.fingers[2][0];
    const c = new THREE.Mesh(new THREE.TorusGeometry(0.0152, 0.0056, 8, 20), emasM);
    c.rotation.x = Math.PI / 2;
    c.position.y = -0.02;
    jari.add(c);
    return c;
  };
  const cincin = { sari: pasangCincin(TS, "R"), rahmat: pasangCincin(TR, "L") };
  // cahaya isi lembut untuk close-up di tempat gelap (pertigaan); dimatikan tiap frame di reset
  const isiDekat = new THREE.PointLight("#c9d6ff", 0, 3.2, 2);
  scene.add(isiDekat);
  const terangi = (i = 2.2) => {
    isiDekat.intensity = i;
    isiDekat.position.copy(camera.position).add(V(0, 0.25, 0));
  };
  const rtSpion = new THREE.WebGLRenderTarget(512, 512);
  const camSpion = new THREE.PerspectiveCamera(50, 1, 0.04, 260);
  camSpion.layers.enable(1);
  const muka = mR.userData.spionMuka[0]; // spion kanan pengendara
  const mukaRT = new THREE.MeshBasicMaterial({ map: rtSpion.texture, color: new THREE.Color(0.9, 0.93, 1.0) });
  const mukaGelap = muka.material;
  function renderSpion(sembunyikanRahmat = false) {
    if (!mR.visible) return;
    mR.updateMatrixWorld(true);
    camSpion.position.copy(muka.getWorldPosition(V()));
    camSpion.up.copy(UP);
    camSpion.lookAt(W(mR, 0.0, 0.85, -0.62));
    camSpion.updateMatrixWorld();
    const vis = [TS.kid.visible, TR.kid.visible];
    const tts = (TS.prop.tetes || []).map((d) => d.visible);
    TS.kid.visible = false;
    if (sembunyikanRahmat) TR.kid.visible = false;
    (TS.prop.tetes || []).forEach((d) => (d.visible = false));
    muka.visible = false;
    st.renderer.setRenderTarget(rtSpion);
    st.renderer.render(scene, camSpion);
    st.renderer.setRenderTarget(null);
    muka.visible = true;
    [TS.kid.visible, TR.kid.visible] = vis;
    (TS.prop.tetes || []).forEach((d, i) => (d.visible = tts[i]));
  }

  // ---------- Eps 2: 26 adegan (nomor = shot list eps2_naskah_v1.md §D; 19 = montase belok 19–21) ----------
  const O = LOK.jembatan;
  const J = (x, y, z) => V(O.x + x, y, O.z + z);
  const jalurJ = (e0, l0, e1, l1, f0, f1, k, roll = 0) => {
    const u = rayap(k);
    const e = lv(e0, e1, u), l = lv(l0, l1, u);
    kam(J(e.x, e.y, e.z), J(l.x, l.y, l.z), lerp(f0, f1, u), roll);
  };
  const taruhJ = (m, x, z, yaw, t, s = {}, jarak = 0) => taruh(m, O.x + x, O.z + z, yaw, t, s, jarak);
  // kamera mengorbit titik di ruang lokal motor: az dari +z (depan motor) ke +x (kiri pengendara), el ke atas
  const orbitM = (m, tg, az, el, d0, d1, f0, f1, k, roll = 0) => {
    const u = rayap(k), d = lerp(d0, d1, u);
    m.updateMatrixWorld(true);
    const e = V(tg[0] + d * Math.sin(az) * Math.cos(el), tg[1] + d * Math.sin(el), tg[2] + d * Math.cos(az) * Math.cos(el));
    kam(m.localToWorld(e), m.localToWorld(V(tg[0], tg[1], tg[2])), lerp(f0, f1, u), roll);
  };
  const MUKA_S = [0.26, 1.34, -0.54], MUKA_R = [0.01, 1.38, 0.16], DUA = [0.12, 1.37, -0.22]; // wajah Sari, wajah Rahmat, tengah keduanya
  const jamSemua = (jj, mm, ss) => { jam(jj, mm, ss); PK.jamPos.userData.set(jj, mm, ss); };
  // pertigaan: lajur kiri x=-0.9, melambat lalu berhenti di z=30.6 (1,6 dtk setelah shot 13 mulai)
  const Z_HENTI = 30.6;
  function zPertigaan(t) {
    const tS = SHOT_T0(13) + 1.6, Td = 3, v0 = 6, dH = (v0 * Td) / 2;
    if (t >= tS) return { z: Z_HENTI, v: 0 };
    const t1 = tS - Td;
    if (t < t1) return { z: Z_HENTI + dH + v0 * (t1 - t), v: v0 };
    const tau = t - t1;
    return { z: Z_HENTI + dH - (v0 * tau - (v0 * tau * tau) / (2 * Td)), v: v0 * (1 - tau / Td) };
  }
  // belok kiri di pertigaan (Bezier kuadrat, lokal jembatan)
  const B0 = [-0.9, Z_HENTI], B1 = [-0.9, 24.9], B2 = [-11, 24.9];
  function belok(u) {
    const a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u;
    const dx = 2 * (1 - u) * (B1[0] - B0[0]) + 2 * u * (B2[0] - B1[0]), dz = 2 * (1 - u) * (B1[1] - B0[1]) + 2 * u * (B2[1] - B1[1]);
    return { x: a * B0[0] + b * B1[0] + c * B2[0], z: a * B0[1] + b * B1[1] + c * B2[1], yaw: Math.atan2(dx, dz), miring: -0.2 * Math.sin(Math.PI * u) };
  }
  // berhenti di mulut jembatan (shot 22–28)
  const HENTI = { x: -0.6, z: -3.6, yaw: Math.PI - 0.15 };
  // berboncengan di set jembatan
  function berduaJ(t, x, z, yaw, jarak, qR = {}, qS = {}, s = {}) {
    taruhJ(mR, x, z, yaw, t, { lampu: s.lampu ?? 1, goyang: s.goyang ?? 1, basah: 1, berkas: s.berkas ?? 1, miring: s.miring ?? 0 }, jarak);
    poseNaik(TR, mR, { face: { smile: 0.1, lid: 0.55 }, ...qR }, t);
    poseBonceng(TS, mR, qS, t);
    if (TS.prop.ekor) TS.prop.ekor.rotation.set(0.25 + 0.08 * Math.sin(t * 7), 0, 0.1 * Math.sin(t * 5.3));
    tetesRambut(TS, scene, t, true);
  }
  // Sari menutup wajah dengan kedua tangan, bahu bergetar (menangis)
  const sariNangis = (t, q = {}) => ({
    nod: 0.3, lean: 0.14, shrug: 0.12 * Math.max(0, Math.sin(t * 8.5)), turn: -0.15,
    face: { lid: 0.06, browA: -0.8, browY: 0.25, open: 0.1, noBlink: true },
    tanganR: (L, fwd, right) => ({ armR: { pos: L(-0.055, 1.06, 0.43), quat: handQuat(UP.clone().addScaledVector(fwd, -0.2), fwd.clone().negate()), pole: L(-0.5, 0.6, -0.3) }, fingersR: [0.15, 0.15, 0.2, 0.25] }),
    tanganL: (L, fwd, right) => ({ armL: { pos: L(0.055, 1.06, 0.43), quat: handQuat(UP.clone().addScaledVector(fwd, -0.2), fwd.clone().negate()), pole: L(0.5, 0.6, -0.3) }, fingersL: [0.15, 0.15, 0.2, 0.25] }),
    ...q,
  });
  // Rahmat di motor parkir pangkalan (helm dipakai, siap narik)
  const rahmatTunggu = (t, q = {}) => poseNaik(TR, mR, { kakiTanah: true, lean: 0.1, nod: 0.02, face: { lid: 0.5, smile: 0.15, lookY: 0.1 }, ...q }, t);
  const pergi = (k, m, T, z0, mulai) => {
    const u = Math.max(0, k - mulai) / (1 - mulai);
    const dz = 9 * u * u + 3 * u;
    const x = lerp(2.6, -0.9, sm(u * 1.4));
    const yaw = Math.PI + 0.35 * Math.sin(Math.min(1, u * 1.4) * Math.PI) * (u > 0 ? 1 : 0);
    taruh(m, x, z0 - dz, yaw, 0, { lampu: u > 0 ? 1 : 0, miring: u > 0 ? 0 : 0.06 }, dz * 3);
    poseNaik(T, m, { kakiTanah: u === 0, turn: 0, face: { lid: 0.5 } }, 0);
  };

  // k potong sub-sudut: tepat sebelum kata ke-i adegan (fallback k tetap kalau belum ada waktu kata)
  const kKata = (a, i, cad, maju = 0.06) => (a && a.waktu && a.waktu[i] != null ? (a.waktu[i] - maju) / a.dur : cad);
  const SHOT = {
    1(k, t, a) { // [JEMBATAN] dari tepi sungai: motor berdua mendekati jembatan berkabut
      D.tampil("jembatan");
      const z = lerp(10, 4, k);
      berduaJ(t, -0.9, z, Math.PI, 120 - z, { turn: 0.1, face: { smile: 0.15, lid: 0.55 } }, { turn: -0.3, lean: 0.12, face: { lid: 0.55 } });
      jalurJ([-1.85, 0.78, -15.5], [-0.7, 0.95, 4.0], [-1.8, 0.8, -14.7], [-0.7, 0.95, 4.0], 38, 36, k, -0.02);
      return J(-0.9, 1, z);
    },
    2(k, t, a) { // close: Sari berbisik di balik bahu Rahmat
      D.tampil("jembatan");
      const z = lerp(4, 1, k);
      berduaJ(t, -0.9, z, Math.PI, 120 - z, { turn: 0.25, face: { lid: 0.5, smile: 0.05 } }, { turn: -0.55, lean: 0.22, face: { lid: 0.62, browA: -0.4, open: mulut(t, true, 0.35) } });
      const kS = kKata(a, 4, 0.65); // "jembatan": POV pengendara ke jembatan berkabut
      if (k < kS) orbitM(mR, [0.2, 1.36, -0.42], 1.2, 0.04, 1.5, 1.36, 33, 32, k / kS, 0.02);
      else {
        const u = rayap((k - kS) / (1 - kS));
        mR.updateMatrixWorld(true);
        kam(W(mR, 0.02, 1.64, lerp(0.3, 0.4, u)), J(-0.4, 0.9, -12), lerp(42, 39, u), -0.015);
      }
      return J(-0.9, 1, z);
    },
    3(k, t, a) { // POV warga dari balik gorden: Rahmat bermotor SENDIRIAN
      D.tampil("kamar");
      const { z, jarak } = laju(-54.3, 4.0, a.t0, t);
      taruh(mR, -0.9, z, Math.PI, t, { lampu: 1, goyang: 1 }, jarak);
      poseNaik(TR, mR, { turn: 0.6, face: { smile: 0.4, open: mulut(t, true, 0.6) } }, t);
      const tutup = sm((k - 0.7) / 0.28);
      KM.gorden.forEach((p) => {
        const s = p.userData.s, celah = 0.3 * (1 - tutup);
        p.position.z = s * (0.65 + celah);
      });
      KM.siluet.forEach((sl, i) => (sl.rotation.y = 0.2 * Math.sin(k * 1.8 + i) - 0.2));
      const o = LOK.kamar;
      jalur([o.x - 1.9, 1.92, o.z + 0.2], [o.x + 9.6, 0.7, o.z - 0.4], [o.x - 1.75, 1.9, o.z + 0.1], [o.x + 9.6, 0.7, o.z - 0.6], 40, 38, k);
      return V(o.x + 2, 1, o.z);
    },
    4(k, t) { // warung: Bu Imah mengelap meja, lalu melirik ke jalan
      D.tampil("jalan");
      jamSemua(23, 52, 10 + t);
      const lirik = sm((k - 0.4) / 0.25);
      const a = t * 6;
      imahDiMeja(t, { z: 13.9, turn: -0.3 * lirik, face: { lid: 0.62, browY: 0.35, browA: -0.3, lookX: -1.3 * lirik, lookY: -0.1 },
        tanganR: (L, fwd, right) => ({ armR: { pos: V(6.38 + 0.05 * Math.cos(a) * (1 - lirik), 0.86, 13.6 + 0.07 * Math.sin(a) * (1 - lirik)), quat: handQuat(fwd.clone().addScaledVector(UP, -0.6), UP.clone().negate()), pole: L(-0.6, 0.4, -0.3) }, fingersR: [0.35, 0.4, 0.45, 0.5] }) });
      lap.visible = true;
      TI.P.handR.getWorldPosition(lap.position);
      lap.position.y = 0.815;
      lap.rotation.set(0, t * 0.8, 0);
      jalur([4.05, 1.52, 12.3], [7.0, 1.38, 14.1], [4.2, 1.5, 12.45], [7.0, 1.38, 14.1], 40, 38, k);
      return V(6.6, 1, 13.9);
    },
    5(k, t) { // pangkalan: dua ojek pergi; tempat Rahmat kosong
      D.tampil("jalan");
      jamSemua(23, 53, 30 + t);
      imahDiMeja(t, { face: { lid: 0.6 } });
      pergi(k, mA, TA, 4.5, 0.05);
      pergi(k, mB, TB, 6.8, 0.45);
      jalur([-1.4, 1.7, 14.5], [2.8, 0.9, 6.2], [-1.3, 1.68, 14.0], [2.8, 0.9, 6.0], 46, 44, k);
      return V(3, 1, 7);
    },
    6(k, t) { // Rahmat sudah menunggu → Bu Imah menurunkan rolling door
      D.tampil("jalan");
      jamSemua(23, 58, 40 + t);
      taruh(mR, R0.x, R0.z, Math.PI, t, { miring: 0.06, basah: 1, genangan: 1 });
      rahmatTunggu(t, { turn: -0.1 + 0.15 * k });
      const tutup = sm((k - 0.42) / 0.5);
      const bawah = PK.pintu.userData.turun(tutup);
      const hy = Math.max(0.95, bawah.y);
      imahDiMeja(t, { x: 5.78, z: 15.95, face: { lid: 0.7, browY: 0.45, browA: -0.35, lookX: 0.9, lookY: 0.1 }, turn: 0.35,
        tanganR: (L, fwd, right) => ({ armR: { pos: V(5.33, hy, 15.72), quat: handQuat(UP.clone().negate(), fwd.clone()), pole: L(-0.5, 0.3, -0.4) }, fingersR: [0.75, 0.8, 0.85, 0.9] }),
        tanganL: (L, fwd, right) => ({ armL: { pos: V(5.33, hy, 16.12), quat: handQuat(UP.clone().negate(), fwd.clone()), pole: L(0.5, 0.3, -0.4) }, fingersL: [0.75, 0.8, 0.85, 0.9] }) });
      if (k < 0.42) jalur([-0.3, 1.45, 5.2], [3.6, 1.3, 10.8], [-0.1, 1.44, 5.5], [3.6, 1.3, 10.8], 40, 38, k / 0.42);
      else jalur([2.2, 1.55, 12.3], [5.45, 1.35, 15.4], [2.35, 1.53, 12.6], [5.45, 1.3, 15.4], 40, 37, (k - 0.42) / 0.58);
      return V(4, 1, 12);
    },
    7(k, t) { // ECU jam pos: 23.59.59 → 00.00
      D.tampil("jalan");
      PK.pintu.userData.turun(1);
      if (k < 0.72) jamSemua(23, 59, 59); else jamSemua(0, 0, 0);
      PK.jamPos.updateMatrixWorld(true);
      const c = PK.jamPos.getWorldPosition(V());
      kam(c.clone().add(V(lerp(-1.45, -1.22, rayap(k)), 0.04, 0.12)), c, 30, -0.03);
      return c;
    },
    8(k, t, a) { // dari belakang motor: kedip lampu → Sari sudah duduk di jok belakang; Rahmat menoleh
      D.tampil("jalan");
      jamSemua(0, 0, sejak00(t));
      PK.pintu.userData.turun(1);
      taruh(mR, R0.x, R0.z, Math.PI, t, { miring: 0.06, basah: 1, genangan: 1 });
      const kedip = k > 0.27 && k < 0.36;
      jalan.lampu.l1.userData.nyala(kedip ? 0.08 : 1);
      PK.lampuPos.intensity = kedip ? 0.6 : 9;
      const ada = k >= 0.33;
      const kaget = sm((k - 0.6) / 0.15);
      rahmatTunggu(t, { turn: 0.85 * kaget, nod: -0.05, face: { lid: 0.45 + 0.4 * kaget, browY: 0.55 * kaget, smile: 0.1 * (1 - kaget), lookX: 0.9 * kaget } });
      if (ada) {
        poseBonceng(TS, mR, { turn: -0.2, lean: 0.06, nod: 0.12, face: { lid: 0.55, lookY: -0.3, noBlink: true } }, t);
        tetesRambut(TS, scene, t, true);
      }
      if (k < 0.55) jalur([2.75, 1.3, 12.2], [2.6, 0.95, 9.0], [2.72, 1.22, 11.4], [2.6, 0.98, 9.0], 40, 35, k / 0.55);
      else orbitM(mR, DUA, 0.95, 0.08, 2.05, 1.85, 34, 33, (k - 0.55) / 0.45);
      return V(2.6, 1, 9);
    },
    9(k, t, a) { // Rahmat: "Bu… kata orang warung, Bu Sari sudah meninggal."
      D.tampil("jalan");
      jamSemua(0, 0, sejak00(t));
      PK.pintu.userData.turun(1);
      taruh(mR, R0.x, R0.z, Math.PI, t, { miring: 0.06, basah: 1, genangan: 1 });
      rahmatTunggu(t, { turn: 0.85, lean: 0.06, face: { lid: 0.55, browY: 0.35, smile: 0.3, open: mulut(t, true, 0.6), lookX: 0.9 } });
      poseBonceng(TS, mR, { turn: -0.3, nod: 0.1, face: { lid: 0.55, lookY: -0.2, noBlink: true } }, t);
      tetesRambut(TS, scene, t, true);
      if (k < 0.5) orbitM(mR, MUKA_R, 0.95, 0.02, 1.4, 1.28, 32, 31, k / 0.5);
      else orbitM(mR, DUA, 0.45, -0.12, 2.6, 2.35, 36, 34, (k - 0.5) / 0.5);
      return V(2.6, 1, 9);
    },
    10(k, t) { // close Sari: "Bapak lupa lagi, ya."
      D.tampil("jalan");
      PK.pintu.userData.turun(1);
      taruh(mR, R0.x, R0.z, Math.PI, t, { miring: 0.06, basah: 1, genangan: 1 });
      rahmatTunggu(t, { turn: 0.85, face: { lid: 0.5, browY: 0.4, lookX: 0.9 } });
      poseBonceng(TS, mR, { turn: -0.4, nod: 0.02, face: { lid: 0.5, smile: 0.4 * sm(k * 2.2), browA: -0.6, browY: 0.15, open: mulut(t, k < 0.75, 0.5) } }, t);
      tetesRambut(TS, scene, t, true);
      orbitM(mR, MUKA_S, 1.4, 0.03, 1.45, 1.28, 32, 31, k);
      return V(2.6, 1, 9);
    },
    11(k, t, a) { // wide tinggi: jalan sawah, satu lampu motor
      D.tampil("jalan");
      const { z, jarak } = laju(-180, 7, a.t0, t);
      naikBerdua(t, z, jarak, {}, { turn: -0.3 });
      const zc = -185; // pandangan ikut motor supaya tetap di bingkai sampai akhir shot
      jalur([-13, 9.5, zc - 34], [-0.9, 0.4, zc - 2], [-12.2, 9.0, zc - 32], [-0.9, 0.4, zc - 12], 40, 38, k);
      return V(0, 1, z);
    },
    12(k, t) { // [PERTIGAAN] papan "JEMBATAN ↑", motor datang melambat
      D.tampil("jembatan");
      const { z, v } = zPertigaan(t);
      berduaJ(t, -0.9, z, Math.PI, 120 - z, {}, { turn: -0.2, face: { lid: 0.55 } }, { goyang: v > 0.5 ? 1 : 0 });
      jalurJ([-0.2, 3.4, 48.0], [0.8, 0.9, 28.0], [-0.15, 3.3, 46.8], [0.8, 0.9, 28.0], 36, 34, k);
      return J(-0.9, 1, z);
    },
    13(k, t) { // ECU: tangan dingin Sari di bahu Rahmat (cincin)
      D.tampil("jembatan");
      const { z, v } = zPertigaan(t);
      const bahu = () => W(mR, 0.17, 1.31, -0.06);
      berduaJ(t, -0.9, z, Math.PI, 120 - z, { face: { lid: 0.5, browY: 0.2 } }, { turn: -0.35, lean: 0.16, face: { lid: 0.6 },
        tanganR: (L, fwd, right) => {
          const maju = W(mR, 0, 0, 1).sub(W(mR, 0, 0, 0)).normalize();
          return { armR: { pos: bahu(), quat: handQuat(maju.clone().addScaledVector(UP, -0.7), UP.clone().negate()), pole: L(-0.4, 0.5, -0.4) }, fingersR: [0.25, 0.25, 0.15, 0.3] };
        } }, { goyang: v > 0.5 ? 1 : 0 });
      orbitM(mR, [0.12, 1.3, -0.1], 0.75, 0.25, 1.2, 1.05, 32, 31, k, 0.03);
      terangi(1.8);
      return J(-0.9, 1, z);
    },
    14(k, t) { // Sari mendekat ke telinga: "Pak, malam ini jangan lewat jembatan."
      D.tampil("jembatan");
      const { z } = zPertigaan(t);
      berduaJ(t, -0.9, z, Math.PI, 120 - z, { kakiTanah: true, turn: 0.15, face: { lid: 0.5, browY: 0.25 } }, { turn: -0.6, lean: 0.24, face: { lid: 0.6, browA: -0.5, open: mulut(t, true, 0.45) } }, { goyang: 0 });
      orbitM(mR, [0.12, 1.36, -0.15], 0.05, -0.04, 1.6, 1.46, 32, 31, k);
      terangi(1.4);
      return J(-0.9, 1, z);
    },
    15(k, t) { // tangan Rahmat di setang (cincin yang sama) → wajah heran
      D.tampil("jembatan");
      berduaJ(t, -0.9, Z_HENTI, Math.PI, 120 - Z_HENTI, { kakiTanah: true, turn: 0.3 * sm((k - 0.4) / 0.3),
        lepasL: (L, Wm, fwd, right) => ({ armL: { pos: Wm(V(0.16, 0.97, 0.13)), quat: handQuat(fwd.clone().addScaledVector(UP, -0.25), UP.clone().negate()), pole: L(0.6, 0.4, -0.3) }, fingersL: [0.12, 0.12, 0.08, 0.18] }), face: { lid: 0.72, browY: 0.55, browA: 0.2, open: mulut(t, k > 0.45, 0.5), lookX: 0.6 } }, { turn: -0.45, lean: 0.18, face: { lid: 0.6 } }, { goyang: 0 });
      if (k < 0.45) orbitM(mR, [0.16, 0.95, 0.19], 0.5, 0.9, 0.5, 0.43, 30, 29, k / 0.45);
      else orbitM(mR, MUKA_R, 0.6, -0.12, 1.32, 1.2, 32, 31, (k - 0.45) / 0.55);
      terangi(k < 0.45 ? 2.4 : 1.6);
      return J(-0.9, 1, Z_HENTI);
    },
    16(k, t, a) { // close Sari menunduk: "Dulu… suami saya meninggal di sana." → wide motor berhenti
      D.tampil("jembatan");
      const kS = kKata(a, 4, 0.6); // "di sana" → wide
      berduaJ(t, -0.9, Z_HENTI, Math.PI, 120 - Z_HENTI, { kakiTanah: true, turn: 0.35, face: { lid: 0.65, browY: 0.6 } }, { turn: -0.1, nod: 0.25, face: { lid: 0.3, browA: -0.5, open: mulut(t, k < kS + 0.2, 0.35), lookY: -0.6, noBlink: true } }, { goyang: 0 });
      if (k < kS) { orbitM(mR, [0.26, 1.3, -0.54], 1.45, -0.06, 1.38, 1.24, 32, 31, k / kS); terangi(1.2); }
      else jalurJ([-7.0, 1.6, 37.0], [-0.9, 1.0, 30.6], [-6.7, 1.58, 36.4], [-0.9, 1.0, 30.6], 40, 38, (k - kS) / (1 - kS));
      return J(-0.9, 1, Z_HENTI);
    },
    17(k, t) { // hening: motor langsam di pertigaan, dilihat tinggi dari cabang kiri
      D.tampil("jembatan");
      berduaJ(t, -0.9, Z_HENTI, Math.PI, 120 - Z_HENTI, { kakiTanah: true, turn: 0.05, face: { lid: 0.5 } }, { turn: 0.0, nod: 0.25, face: { lid: 0.3, lookY: -0.6, noBlink: true } }, { goyang: 0 });
      jalurJ([-10, 3.4, 20.5], [-0.9, 0.9, 30.6], [-9.6, 3.3, 21.0], [-0.9, 0.9, 30.6], 40, 38, k);
      return J(-0.9, 1, Z_HENTI);
    },
    18(k, t) { // belok kiri, menjauhi jembatan
      D.tampil("jembatan");
      const b = belok(0.85 * Math.pow(k, 1.5));
      berduaJ(t, b.x, b.z, b.yaw, 40 + 12 * k, { turn: 0.1 }, { turn: -0.2, face: { lid: 0.3, lookY: -0.5 } }, { miring: b.miring, berkas: 1 });
      const u = rayap(k); // kamera merayap, pandangan mengikuti motor yang berbelok
      kam(J(lerp(4.0, 3.4, u), lerp(3.0, 2.9, u), lerp(20.0, 20.6, u)), J(b.x - 0.8, 0.7, b.z - 0.2), lerp(40, 38, u));
      return J(b.x, 1, b.z);
    },
    19(k, t) { // montase: tiga belokan, rumpun bambu & tiang yang sama
      D.tampil("jembatan");
      const pot = Math.min(2, Math.floor(k * 3)), kk = k * 3 - pot;
      const rentang = [[0.25, 0.6], [0.45, 0.85], [0.15, 0.55]][pot];
      const b = belok(lerp(rentang[0], rentang[1], kk));
      berduaJ(t, b.x, b.z, b.yaw, 50 + 6 * k, { turn: 0.05 }, { turn: -0.2, face: { lid: 0.3, lookY: -0.5 } }, { miring: b.miring, berkas: 1 });
      if (pot === 0) jalurJ([-3.4, 0.65, 32.6], [-1.6, 1.1, 25.5], [-3.3, 0.66, 32.4], [-2.4, 1.1, 25.2], 44, 42, kk, 0.03);
      else if (pot === 1) jalurJ([-17, 1.5, 23.4], [-1.5, 1.4, 26.5], [-16.6, 1.48, 23.5], [-1.5, 1.4, 26.5], 40, 38, kk, -0.03);
      else jalurJ([2.8, 7.4, 18.8], [-3.2, 0, 27.4], [2.6, 7.2, 19.2], [-3.4, 0, 27.2], 50, 48, kk);
      return J(b.x, 1, b.z);
    },
    22(k, t, a) { // lampu motor menyapu pagar jembatan → plakat "DIPERBAIKI 2014"
      D.tampil("jembatan");
      const u = cl(k / 0.75);
      const z = HENTI.z + 12.6 * (1 - u) * (1 - u);
      const x = lerp(-0.9, HENTI.x, sm(u)), yaw = lerp(Math.PI, HENTI.yaw, sm(u));
      berduaJ(t, x, z, yaw, 140 - z, { kakiTanah: u > 0.98, face: { lid: 0.6, browY: 0.5 } }, { turn: 0.0, nod: 0.2, face: { lid: 0.3, lookY: -0.5 } }, { goyang: u < 0.95 ? 1 : 0 });
      const kS = kKata(a, 6, 0.5); // "pagar" → plakat
      if (k < kS) jalurJ([5.2, 1.3, -24.0], [-0.4, 0.7, -5.0], [5.0, 1.28, -23.3], [-0.4, 0.7, -4.5], 40, 38, k / kS);
      else jalurJ([1.75, 1.1, -5.3], [2.32, 0.88, -7.585], [2.05, 1.03, -6.15], [2.32, 0.88, -7.585], 34, 32, (k - kS) / (1 - kS));
      return J(0, 1, -6);
    },
    23(k, t, a) { // "Lalu di belakangnya" dari belakang-kiri → close Sari menangis, wajah ditutup
      D.tampil("jembatan");
      const kS = kKata(a, 3, 0.44); // "perempuan"
      const sedih = { nod: 0.32, lean: 0.12, turn: -0.12, face: { lid: 0.2, browA: -0.7, browY: 0.2, open: 0.02 } };
      berduaJ(t, HENTI.x, HENTI.z, HENTI.yaw, 150, { kakiTanah: true, face: { lid: 0.45, browY: 0.45 } }, k < kS ? sedih : sariNangis(t), { goyang: 0 });
      if (k < kS) orbitM(mR, DUA, Math.PI - 0.62, 0.2, 2.5, 2.3, 38, 37, k / kS);
      else orbitM(mR, MUKA_S, 1.5, 0.02, 1.5, 1.38, 32, 31, (k - kS) / (1 - kS));
      return J(HENTI.x, 1, HENTI.z);
    },
    24(k, t) { // close Rahmat: mata melebar
      D.tampil("jembatan");
      berduaJ(t, HENTI.x, HENTI.z, HENTI.yaw, 150, { kakiTanah: true, turn: 0.05, face: { lid: lerp(0.55, 0.95, sm(k * 1.5)), browY: 0.7, browA: 0.1, smile: 0 } }, sariNangis(t), { goyang: 0 });
      orbitM(mR, [0.01, 1.36, 0.16], -0.4, -0.1, 1.3, 1.17, 32, 31, k);
      return J(HENTI.x, 1, HENTI.z);
    },
    25(k, t) { // ECU mata Rahmat melirik ke spion kanan
      D.tampil("jembatan");
      const lirik = sm((k - 0.2) / 0.35);
      berduaJ(t, HENTI.x, HENTI.z, HENTI.yaw, 150, { kakiTanah: true, turn: -0.12 * lirik, face: { lid: 0.95, browY: 0.7, lookX: -1.3 * lirik, lookY: -0.5 * lirik, noBlink: true } }, sariNangis(t), { goyang: 0 });
      orbitM(mR, [0.0, 1.37, 0.2], -0.25, -0.12, 0.95, 0.84, 28, 27, k, 0.02);
      return J(HENTI.x, 1, HENTI.z);
    },
    26(k, t) { // hening: dorong pelan ke spion
      D.tampil("jembatan");
      berduaJ(t, HENTI.x, HENTI.z, HENTI.yaw, 150, { kakiTanah: true, turn: -0.12, face: { lid: 0.95, browY: 0.7, lookX: -1.3, lookY: -0.5, noBlink: true } }, sariNangis(t), { goyang: 0 });
      mR.updateMatrixWorld(true);
      const u = rayap(k);
      kam(W(mR, lerp(-0.22, -0.28, u), lerp(1.68, 1.6, u), lerp(-0.45, -0.3, u)), muka.getWorldPosition(V()), lerp(40, 34, u));
      return J(HENTI.x, 1, HENTI.z);
    },
    27(k, t, a) { // close Rahmat membeku dari depan; kepala Sari (menangis) di balik bahunya
      D.tampil("jembatan");
      berduaJ(t, HENTI.x, HENTI.z, HENTI.yaw, 150, { kakiTanah: true, turn: -0.1, face: { lid: 0.95, browY: 0.75, lookX: -1.2, lookY: -0.45, noBlink: true } }, sariNangis(t, { turn: -0.3, lean: 0.2 }), { goyang: 0 });
      orbitM(mR, DUA, 0.05, 0.1, 1.95, 1.78, 34, 33, k); // dari depan: Rahmat membeku, Sari menangis di bahunya
      return J(HENTI.x, 1, HENTI.z);
    },
    28(k, t, a) { // ECU spion: jok belakang kosong; mesin mati, lampu meredup tepat di "kosong"
      D.tampil("jembatan");
      const tK = a.waktu ? a.t0 + a.waktu[a.waktu.length - 1] : a.t0 + 0.72 * a.dur;
      const mati = sm((t - tK) / 0.25);
      berduaJ(t, HENTI.x, HENTI.z, HENTI.yaw, 150, { kakiTanah: true, turn: -0.12, face: { lid: 0.95, browY: 0.75, lookX: -1.3, lookY: -0.5, noBlink: true } }, sariNangis(t), { goyang: 0, lampu: 1 - 0.75 * mati });
      mR.updateMatrixWorld(true);
      const P = muka.getWorldPosition(V()), n = muka.getWorldDirection(V());
      const keluar = W(mR, -1, 0, 0).sub(W(mR, 0, 0, 0)).normalize();
      const arah = n.clone().addScaledVector(keluar, 0.5).normalize();
      const kS = kKata(a, a.waktu ? a.waktu.length - 1 : 0, 0.58, 0.05); // potong masuk tepat di "kosong"
      if (k < kS) kam(P.clone().addScaledVector(arah, lerp(0.46, 0.37, rayap(k / kS))), P, 40, 0.02);
      else kam(P.clone().addScaledVector(n, lerp(0.27, 0.235, rayap((k - kS) / (1 - kS)))), P, 40, -0.03);
      return J(HENTI.x, 1, HENTI.z);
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
  // detik sejak jam pos menunjuk 00.00 (shot 7, k .72) supaya jarum shot 8–9 menyambung
  const sejak00 = (t) => { const a7 = ctx.A.find((x) => x.s === 7); return a7 ? t - (a7.t0 + 0.72 * a7.dur) : 0; };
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
  h("div", { style: `position:absolute;top:150px;left:0;right:0;text-align:center`, html: `<span style="display:inline-block;font:700 24px 'JetBrains Mono';letter-spacing:4px;color:#e9e4d6;background:rgba(8,9,16,.62);border:2px solid rgba(255,255,255,.16);border-radius:30px;padding:9px 26px 10px">PENUMPANG TERAKHIR <b style="color:#ff6a5c">·</b> EPS 2</span>` }, hud);
  h("div", { style: `position:absolute;top:1590px;left:0;right:0;text-align:center;font:600 26px Inter;color:rgba(240,238,230,.72);text-shadow:0 2px 6px #000`, text: "Cerita fiksi." }, hud);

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
    PK.pintu.userData.turun(0);
    PK.lampuPos.intensity = 9;
    isiDekat.intensity = 0;
    D.jembatan.update(t);
    const fn = SHOT[a.s] || SHOT[1];
    const fokus = fn(k, t, a) || V(0, 0, 0);
    D.fokus(fokus, camera);
    muka.material = a.s === 28 ? mukaRT : mukaGelap; // pantulan hanya dibuka di shot 28 (twist tetap di kata terakhir)
    if (a.s === 28) renderSpion(false);
    st.ink.time.value = Math.floor(t * 24) / 24;
    st.render();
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
