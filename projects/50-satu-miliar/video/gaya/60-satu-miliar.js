// 60 · Satu Miliar (Ep 50) — turunan kit 60 Horor 3D cel: POV "kamu" di unit rusun.
// Set: miliar/unit.js (rusun satu penghuni, pintu berengsel, jam dinding, kotak + kartu aturan, makanan, lampu terang/gelap).
// Tokoh: Ibu (miliar/tokoh.js, rig dewasa dari proyek ojek). POV: tangan + HP (kit), kaki bergelang (baru), tangan di
// gagang (baru). Layar HP: bank, grup Keluarga, video call (render 3D Ibu di pesta ke tekstur). Akhir: layar belah A/B.
// Kamera per adegan ada di SHOT (indeks adegan), sudut berganti tepat sebelum kata (kKata) setelah VO ada.
import { h } from "../lib/core.js";

let THREE, RBG, skinMat, createStage, toonify, toonMat, U, buildPov, KD, TK, LY;
async function muat() {
  if (THREE) return;
  const [c, ts, u, pv, kd, tk, ly] = await Promise.all(
    ["./kita/toon/core.js", "./kita/toon/toonstage.js", "./miliar/unit.js", "./kita/toon/pov.js", "./kita/toon/kid.js", "./miliar/tokoh.js", "./miliar/layar.js"].map((n) => import(n)),
  );
  ({ THREE, RoundedBoxGeometry: RBG, skinMat } = c);
  ({ createStage, toonify, toonMat } = ts);
  U = u;
  ({ buildPov } = pv);
  KD = kd;
  TK = tk;
  LY = ly;
}

export const info = {
  nama: "Satu Miliar (60 Horor 3D cel, Ep 50)",
  palet: { malam: "#070a18", dinding: "#3d4878", merah: "#ff4b4b", kuning: "#ffd23f", biru: "#86dcff", hijau: "#4fe08b", kartu: "#12121a", ibu: "#e79abb" },
  font: ["Archivo Black miring -9° bertepi hitam tebal (caption)", "JetBrains Mono 700 (label, HUD)"],
  catatan: "Adegan berurutan sesuai naskah Ep 50 (14 adegan). a.label/a.warnaLabel = penutur. Kamera & isi per adegan di SHOT.",
};
const P = info.palet;
const sm = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const lerp = (a, b, k) => a + (b - a) * k;
const KOMIK = `font-family:'Archivo Black';text-transform:uppercase;display:inline-block;transform:skewX(-9deg);text-shadow:-5px -5px 0 #08070c,5px -5px 0 #08070c,-5px 5px 0 #08070c,5px 5px 0 #08070c,0 -6px 0 #08070c,0 6px 0 #08070c,-6px 0 0 #08070c,6px 0 0 #08070c,0 10px 18px rgba(0,0,0,.6)`;
// sudut berganti tepat sebelum kata ke-i (dari waktu VO); tanpa VO pakai cadangan (pecahan durasi)
const kKata = (a, i, cad, maju = 0.06) => (a && a.waktu && a.waktu[i] != null ? (a.waktu[i] - maju) / a.dur : cad);

const SOFA = [0.1, 1.15, 2.3];
const NEAR = [-0.33, 1.6, -1.66];
const IBU_LORONG = { x: -0.45, z: -2.74 };

// ---------- kaki POV (celana pendek, kaki telanjang, gelang di pergelangan kanan) ----------
function kakiPov(body) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const UP = V(0, 1, 0);
  const kulit = skinMat();
  const celana = toonMat("#2b3550");
  const hitam = toonMat("#15161c", { raw: true });
  const led = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.3, 2.4, 0.9) });
  const limb = (r, m) => {
    const o = new THREE.Mesh(new THREE.CapsuleGeometry(r, 1, 6, 14), m);
    o.castShadow = o.receiveShadow = true;
    o.userData.r = r;
    return o;
  };
  const span = (o, a, b) => {
    const d = b.clone().sub(a), len = d.length();
    o.position.copy(a).addScaledVector(d, 0.5);
    o.quaternion.setFromUnitVectors(UP, d.normalize());
    o.scale.set(1, Math.max(0.01, len - o.userData.r * 2), 1);
  };
  const DEF = {
    duduk: { hip: [0.11, -0.66, 0.1], knee: [0.13, -0.62, -0.38], ank: [0.14, -1.06, -0.44], kaki: [0, 0, -1], turun: 0.03 },
    puf: { hip: [0.11, -0.42, 0.0], knee: [0.12, -0.36, -0.42], ank: [0.13, -0.56, -0.85], kaki: [0, 0.75, -0.66], turun: -0.01 },
    berdiri: { hip: [0.1, -0.86, 0.14], knee: [0.105, -1.22, 0.03], ank: [0.11, -1.52, -0.06], kaki: [0, 0, -1], turun: 0.03 },
  };
  const mode = {}, gelang = {};
  for (const [nm, d] of Object.entries(DEF)) {
    const g = new THREE.Group();
    g.visible = false;
    body.add(g);
    mode[nm] = g;
    for (const s of [-1, 1]) {
      const hip = V(s * d.hip[0], d.hip[1], d.hip[2]), knee = V(s * d.knee[0], d.knee[1], d.knee[2]), ank = V(s * d.ank[0], d.ank[1], d.ank[2]);
      const pahaUjung = hip.clone().lerp(knee, 0.8);
      const th = limb(0.078, celana), th2 = limb(0.056, kulit), sh = limb(0.05, kulit);
      span(th, hip, pahaUjung);
      span(th2, pahaUjung, knee);
      span(sh, knee, ank);
      const lutut = new THREE.Mesh(new THREE.SphereGeometry(0.056, 16, 12), kulit);
      lutut.position.copy(knee);
      const arah = V(...d.kaki).normalize();
      const tapak = new THREE.Group();
      const telapak = new THREE.Mesh(new RBG(0.092, 0.056, 0.2, 2, 0.026), kulit);
      telapak.castShadow = true;
      tapak.add(telapak);
      [[-0.031, 0.019], [-0.011, 0.014], [0.006, 0.013], [0.021, 0.012], [0.034, 0.011]].forEach(([x, r]) => {
        const jari = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), kulit);
        jari.position.set(x * -s, -0.006, -0.1 - r * 0.6 + Math.abs(x) * 0.35);
        jari.scale.set(1, 0.85, 1.25);
        tapak.add(jari);
      });
      tapak.quaternion.setFromUnitVectors(V(0, 0, -1), arah);
      tapak.position.copy(ank).addScaledVector(arah, 0.07).add(V(0, -d.turun, 0));
      g.add(th, th2, sh, lutut, tapak);
      if (s === 1) {
        // gelang: cincin hitam + modul + lampu
        const naik = knee.clone().sub(ank).normalize();
        const pusat = ank.clone().addScaledVector(naik, 0.075);
        const cincin = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.014, 8, 28), hitam);
        cincin.quaternion.setFromUnitVectors(V(0, 0, 1), naik);
        cincin.position.copy(pusat);
        const depan = V(0, 0, -1).sub(naik.clone().multiplyScalar(naik.z * -1)).normalize();
        const modul = new THREE.Mesh(new RBG(0.05, 0.06, 0.03, 2, 0.008), hitam);
        modul.quaternion.setFromUnitVectors(V(0, 0, -1), depan);
        modul.position.copy(pusat).addScaledVector(depan, 0.058);
        const lampu = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 8), led);
        lampu.position.copy(pusat).addScaledVector(depan, 0.075).add(V(0, 0.012, 0));
        g.add(cincin, modul, lampu);
        gelang[nm] = lampu;
      }
    }
  }
  const sinar = new THREE.PointLight("#ff2020", 0, 0.5, 1.8);
  body.add(sinar);
  return {
    sinar,
    set(m) {
      for (const k in mode) mode[k].visible = k === m;
      const l = gelang[m];
      if (l) sinar.position.copy(l.position);
    },
    led,
    lampu: (m) => gelang[m],
  };
}

// ---------- tangan kanan di gagang pintu ----------
function tanganGagang(scene) {
  const g = new THREE.Group();
  scene.add(g);
  const hand = KD.buildHand(skinMat(), -1);
  hand.scale.setScalar(0.95);
  g.add(hand);
  const lengan = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.058, 1, 18), toonMat("#2d3b6c"));
  lengan.castShadow = true;
  g.add(lengan);
  g.visible = false;
  return { g, hand, lengan };
}

// ---------- pesta nikahan (untuk layar video call) ----------
function pesta() {
  const s = new THREE.Scene();
  s.background = new THREE.Color("#4a2430");
  const at = (o, x, y, z) => (o.position.set(x, y, z), o);
  const kotak = (w, hh, d, col) => new THREE.Mesh(new THREE.BoxGeometry(w, hh, d), toonMat(col, { raw: true }));
  s.add(at(kotak(4, 2.6, 0.1, "#ead9b4"), 0, 1.3, -2.2)); // latar pelaminan
  s.add(at(kotak(4.2, 0.12, 0.14, "#c99a3a"), 0, 2.5, -2.12));
  const lengkung = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.06, 8, 40, Math.PI), toonMat("#c99a3a", { raw: true }));
  s.add(at(lengkung, 0, 1.2, -2.1));
  const bungaW = ["#f2c1cf", "#ffffff", "#e8899f"];
  for (let i = 0; i < 18; i++) {
    const a = (i / 17) * Math.PI;
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), toonMat(bungaW[i % 3], { raw: true }));
    s.add(at(b, Math.cos(a) * 1.0, 1.2 + Math.sin(a) * 1.0, -2.05));
  }
  // pasangan pengantin (kecil, jauh)
  const orang = (x, col, kepala) => {
    const g = new THREE.Group();
    g.add(at(new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.55, 4, 10), toonMat(col, { raw: true })), 0, 0.62, 0));
    g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 10), toonMat("#c79a76", { raw: true })), 0, 1.12, 0));
    g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.125, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), toonMat(kepala, { raw: true })), 0, 1.15, 0));
    return at(g, x, 0.25, -1.8);
  };
  s.add(orang(-0.32, "#f4efe4", "#1c1719"), orang(0.32, "#c9a24a", "#1c1719"));
  s.add(at(kotak(1.4, 0.25, 0.5, "#b88b4a"), 0, 0.12, -1.75));
  // lampu gantung kecil
  const lampuM = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.9, 1.1) });
  for (let i = 0; i < 16; i++) s.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), lampuM), -1.8 + i * 0.24, 2.3 - Math.sin((i / 15) * Math.PI) * 0.25, -1.4));
  // tamu (siluet) di kanan-kiri
  for (const [x, z, col] of [[-1.25, -0.9, "#3b2a3c"], [1.2, -1.1, "#2e3448"], [-0.9, -1.4, "#4a3b2a"]]) s.add(orang(x, col, "#1c1719").translateZ(z + 1.8));
  s.add(new THREE.HemisphereLight("#ffe0c0", "#3a2028", 1.6));
  const kunci = new THREE.DirectionalLight("#ffd9a8", 1.4);
  kunci.position.set(0.6, 2, 2);
  s.add(kunci);
  const cam = new THREE.PerspectiveCamera(44, 512 / 1070, 0.05, 20);
  const rt = new THREE.WebGLRenderTarget(512, 1070);
  rt.texture.colorSpace = THREE.SRGBColorSpace;
  return { scene: s, cam, rt };
}

// tangan Ibu untuk poseBerdiri (q.tanganR / q.tanganL): melambai, meraih ke depan
const tanganLambai = (t) => (L, fwd, right, s) => {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const ay = 0.07 * Math.sin(t * 7);
  return {
    armR: { pos: L(s * 0.3 + ay, 1.28, 0.16), quat: KD.handQuat(V(0, 1, 0).addScaledVector(right, ay * 2), fwd), pole: L(s * 0.7, 0.75, -0.3) },
    fingersR: [0.05, 0.05, 0.05, 0.08],
  };
};
const tanganRaih = (L, fwd, right, s) => {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  return {
    armL: { pos: L(s * 0.16, 0.95, 0.52), quat: KD.handQuat(fwd.clone().add(V(0, 0.15, 0)), V(0, -1, 0)), pole: L(s * 0.6, 0.4, -0.2) },
    fingersL: [0.2, 0.25, 0.3, 0.35],
  };
};

// ---------- rencana shot per adegan ----------
// tiap sudut: { k0, eye[2], tgt[2] | yp[2]=[[yaw,pitch],..], fov[2], ...isi }. Isi: pov {lift,kaki,tangan,torch,hide,eye,yaw},
// layar, terang, jam [h,m], ibu {...}, buka (pintu), kaki (streak bayangan kaki), ketuk, hud {hari, saldo, gaji, sisa, ab}
function rencanaShot(A) {
  const a = (i) => A[i];
  return [
    // 1 · "Ada yang transfer satu miliar ke rekeningmu."
    [
      { k0: 0, eye: [SOFA, SOFA], yp: [[0.02, -0.8], [0.02, -0.8]], fov: [70, 62], pov: { lift: 1, kaki: "duduk" }, layar: "bank", notif: 1 },
      { k0: kKata(a(0), 3, 0.5), eye: [SOFA, SOFA], yp: [[0.0, -0.84], [0.0, -0.84]], fov: [44, 38], pov: { lift: 1, kaki: "duduk" }, layar: "bank", notif: 1 },
    ],
    // 2 · "Syaratnya cuma satu: tujuh hari, jangan keluar rumah."
    [
      { k0: 0, eye: [[0.0, 1.12, 1.78], [-0.04, 1.05, 1.66]], tgt: [[-0.27, 0.45, 0.87], [-0.27, 0.45, 0.87]], fov: [44, 36], pov: { hide: 1 } },
      { k0: kKata(a(1), 5, 0.52), eye: [SOFA, SOFA], yp: [[0.07, -0.12], [0.07, -0.12]], fov: [70, 60], pov: { lift: 0, kaki: "duduk" } },
    ],
    // 3 · "Gelang di kakimu bakal tahu. Satu langkah lewat pintu, uangnya ditarik lagi."
    [
      { k0: 0, eye: [[0.1, 1.0, 2.35], [0.1, 0.99, 2.32]], yp: [[-0.15, -0.56], [-0.15, -0.6]], fov: [40, 33], pov: { kaki: "puf", tangan: 0, eye: [0.1, 1.0, 2.35] } },
      { k0: kKata(a(2), 5, 0.42), eye: [[-0.36, 1.6, -1.62], [-0.36, 1.6, -1.66]], yp: [[0, -1.06], [0, -1.12]], fov: [66, 60], pov: { kaki: "berdiri", tangan: 0, eye: [-0.36, 1.6, -1.64], yaw: 0 } },
      { k0: kKata(a(2), 9, 0.72), eye: [[0.1, 1.0, 2.35], [0.1, 1.0, 2.35]], yp: [[0.02, -0.72], [0.02, -0.74]], fov: [54, 47], pov: { lift: 1, kaki: "puf", eye: [0.1, 1.0, 2.35] }, layar: "bank", hud: { saldo: "tarik" } },
    ],
    // 4 · "Hari pertama, kamu cuma rebahan. Makanan datang sendiri."
    [
      { k0: 0, eye: [[0.1, 1.0, 2.35], [0.1, 0.98, 2.3]], tgt: [[0.08, 0.42, 1.2], [0.08, 0.42, 1.2]], fov: [76, 68], pov: { kaki: "puf", tangan: 0, eye: [0.1, 1.0, 2.35] }, hud: { hari: 1, saldo: 1, gaji: 1 } },
      { k0: kKata(a(3), 5, 0.5), eye: [[0.3, 0.98, 1.78], [0.26, 0.94, 1.7]], tgt: [[-0.12, 0.5, 0.95], [-0.12, 0.5, 0.95]], fov: [50, 44], pov: { hide: 1 }, hud: { hari: 1 } },
    ],
    // 5 · "Kamu pamer di grup keluarga: tujuh hari lagi, utang Ayah lunas."
    [
      { k0: 0, eye: [SOFA, SOFA], yp: [[0.03, -0.8], [0.03, -0.8]], fov: [66, 58], pov: { lift: 1, kaki: "duduk" }, layar: "grup", hud: { hari: 1 } },
      { k0: kKata(a(4), 5, 0.36), eye: [SOFA, SOFA], yp: [[-0.16, -0.88], [-0.16, -0.89]], fov: [32, 28], pov: { lift: 1, kaki: "duduk" }, layar: "grup", hud: { hari: 1 } },
      { k0: kKata(a(4), 8, 0.66), eye: [SOFA, SOFA], yp: [[-0.02, -0.84], [-0.02, -0.84]], fov: [44, 38], pov: { lift: 1, kaki: "duduk" }, layar: "grup", hud: { hari: 1 } },
    ],
    // 6 · "Hari kedua, sepupumu nikah. Kamu cuma nonton lewat video call."
    [
      { k0: 0, eye: [SOFA, SOFA], yp: [[0.0, -0.84], [0.0, -0.84]], fov: [42, 36], pov: { lift: 1, kaki: "duduk" }, layar: "vcall", hud: { hari: 2 } },
      { k0: kKata(a(5), 4, 0.45), eye: [[0.1, 1.2, 2.4], [0.1, 1.22, 2.45]], yp: [[0.05, -0.5], [0.05, -0.46]], fov: [88, 92], pov: { lift: 0.7, kaki: "duduk", eye: SOFA }, layar: "vcall", hud: { hari: 2 } },
    ],
    // 7 · "Hari ketiga, jam dua pagi, pintumu diketuk."
    [
      { k0: 0, eye: [[-1.0, 1.8, -0.15], [-1.1, 1.85, -0.2]], tgt: [[-1.98, 2.05, -0.4], [-1.98, 2.05, -0.4]], fov: [40, 34], pov: { hide: 1 }, hud: { hari: 3 } },
      { k0: kKata(a(6), 5, 0.6), eye: [SOFA, SOFA], yp: [[0.06, -0.2], [0.06, -0.2]], fov: [90, 82], pov: { lift: 0, kaki: "duduk" }, kaki: 1, hud: { hari: 3 } },
    ],
    // 8 · (hening, tok tok tok)
    [{ k0: 0, eye: [SOFA, [0.0, 1.2, 1.3]], tgt: [[-0.45, 1.0, -2.2], [-0.45, 1.0, -2.2]], fov: [70, 62], pov: { hide: 1 }, kaki: 1, ketuk: 0, hud: { hari: 3 } }],
    // 9 · Ibu: "Nak! Ayahmu jatuh di kamar mandi. Ibu nggak kuat ngangkat!"
    [
      { k0: 0, eye: [NEAR, NEAR], yp: [[0.0, -0.22], [0.0, -0.2]], fov: [88, 80], pov: { lift: 0.6, torch: 1 }, kaki: 1, hud: { hari: 3 } },
      { k0: kKata(a(8), 3, 0.34), eye: [[-0.28, 0.62, -1.15], [-0.3, 0.58, -1.25]], tgt: [[-0.45, 0.0, -2.1], [-0.45, 0.0, -2.1]], fov: [46, 40], pov: { hide: 1 }, kaki: 1, hud: { hari: 3 } },
      { k0: kKata(a(8), 6, 0.66), eye: [[-0.27, 1.47, -1.66], [-0.29, 1.48, -1.76]], tgt: [[-0.3, 1.4, -2.2], [-0.31, 1.42, -2.2]], fov: [68, 60], pov: { hide: 1 }, kaki: 1, hud: { hari: 3 } },
    ],
    // 10 · "Kamu intip. Itu benar ibumu. Tanpa sandal, gemetar."
    [
      { k0: 0, eye: [[-0.45, 1.55, -2.27], [-0.45, 1.55, -2.27]], yp: [[0, -0.03], [0, -0.05]], fov: [112, 104], fish: 1, pov: { hide: 1 }, ibu: { z: -2.98, nangis: 0.6 }, kaki: 1 },
      { k0: kKata(a(9), 5, 0.55), eye: [[-0.45, 1.55, -2.27], [-0.45, 1.55, -2.27]], yp: [[0.04, -0.62], [0.04, -0.68]], fov: [104, 98], fish: 1, pov: { hide: 1 }, ibu: { z: -2.98, nangis: 0.7 }, kaki: 1 },
    ],
    // 11 · Ibu: "Ibu tahu soal uangnya, Nak. Tapi Ayah nggak bisa bangun."
    [
      { k0: 0, eye: [[-0.35, 1.6, -1.8], [-0.35, 1.6, -1.8]], yp: [[0.02, -0.82], [0.02, -0.82]], fov: [54, 48], pov: { lift: 1, eye: [-0.35, 1.6, -1.8] }, layar: "kunci", kaki: 1, hud: { hari: 3 } },
      { k0: kKata(a(10), 3, 0.3), eye: [[-0.52, 0.98, 1.32], [-0.48, 0.92, 1.24]], tgt: [[-0.28, 0.45, 0.87], [-0.28, 0.45, 0.87]], fov: [46, 40], pov: { hide: 1 }, kaki: 1, hud: { hari: 3 } },
      { k0: kKata(a(10), 5, 0.56), eye: [[-0.45, 1.55, -2.27], [-0.45, 1.55, -2.27]], yp: [[0, -0.32], [0, -0.36]], fov: [96, 88], fish: 1, pov: { hide: 1 }, ibu: { z: -2.8, nangis: 1, bicara: 1, condong: 0.2 }, kaki: 1 },
    ],
    // 12 · "Tanganmu sudah di gagang pintu. Gelangnya mulai berkedip merah."
    [
      { k0: 0, eye: [[-0.4, 1.46, -1.68], [-0.38, 1.42, -1.74]], tgt: [[-0.17, 1.0, -2.13], [-0.17, 1.0, -2.13]], fov: [56, 48], pov: { hide: 1 }, gagang: 1, kaki: 1, hud: { hari: 3 } },
      { k0: kKata(a(11), 5, 0.5), eye: [[-0.3, 1.6, -1.6], [-0.3, 1.6, -1.6]], yp: [[-0.08, -1.22], [-0.08, -1.28]], fov: [60, 52], roll: 0.07, pov: { kaki: "berdiri", tangan: 0, eye: [-0.3, 1.6, -1.6], yaw: -0.08 }, led: "merah", kaki: 1, hud: { hari: 3 } },
    ],
    // 13 · "Empat hari lagi, satu miliar itu punyamu."
    [
      { k0: 0, eye: [[0.02, 0.3, -2.02], [-0.02, 0.27, -1.96]], tgt: [[-0.19, 0.15, -1.62], [-0.19, 0.15, -1.62]], fov: [50, 42], dekat: 1, pov: { kaki: "berdiri", tangan: 0, eye: [-0.3, 1.6, -1.6], yaw: -0.08 }, led: "merah", kaki: 1, hud: { hari: 3, sisa: 1 } },
      { k0: kKata(a(12), 3, 0.45), eye: [[-0.3, 1.6, -1.7], [-0.3, 1.6, -1.7]], yp: [[0.02, -0.84], [0.02, -0.84]], fov: [48, 40], pov: { lift: 1, eye: [-0.3, 1.6, -1.7] }, layar: "kunci", kaki: 1, hud: { hari: 3 } },
    ],
    // 14 · "Kamu keluar, atau tetap di dalam?" (A penuh → layar belah A/B)
    [
      { k0: 0, eye: [[-0.22, 1.56, -1.05], [-0.26, 1.55, -1.25]], tgt: [[-0.45, 1.3, -2.45], [-0.45, 1.3, -2.45]], fov: [64, 58], pov: { hide: 1 }, buka: 1, ibu: { z: -2.5, nangis: 0.8, tangan: 1 }, hud: { ab: "a" } },
      { k0: kKata(a(13), 2, 0.38), split: 1, pitaA: 520, pitaB: 760, eye: [[-0.26, 1.55, -1.25], [-0.3, 1.55, -1.4]], tgt: [[-0.45, 1.3, -2.45], [-0.45, 1.3, -2.45]], fov: [58, 54], pov: { hide: 1 }, buka: 1, ibu: { z: -2.5, nangis: 0.8, tangan: 1 },
        b: { eye: [[0.4, 0.78, -1.3], [0.34, 0.76, -1.38]], tgt: [[-0.45, 0.55, -2.2], [-0.45, 0.55, -2.2]], fov: [66, 60], pov: { hide: 1 }, kaki: 1, ketuk: 0 }, hud: { ab: "ab" } },
    ],
  ];
}

// cahaya & jam per adegan
const SUASANA = [
  { terang: 1, jam: [0, 1] }, { terang: 1, jam: [0, 2] }, { terang: 1, jam: [0, 3] },
  { terang: 1, jam: [13, 10] }, { terang: 1, jam: [20, 15] }, { terang: 1, jam: [19, 40] },
  { terang: 0, jam: [2, 0] }, { terang: 0, jam: [2, 0] }, { terang: 0, jam: [2, 1] }, { terang: 0, jam: [2, 1] },
  { terang: 0, jam: [2, 2] }, { terang: 0, jam: [2, 2] }, { terang: 0, jam: [2, 2] }, { terang: 0, jam: [2, 3] },
];
const fmtJam = ([hh, mm]) => `${String(hh).padStart(2, "0")}.${String(mm).padStart(2, "0")}`;

export async function setup(ctx) {
  await muat();
  try { await document.fonts.ready; } catch (e) {}
  const canvas = ctx.root.querySelector("#gl");
  canvas.style.display = "block";
  const st = createStage(canvas, { width: 1080, height: 1920 });
  const { scene, camera, renderer } = st;
  scene.add(camera);
  const W = U.buildFlat(scene);
  W.gambarKartu();
  const pov = buildPov(scene);
  const lenganPov = pov.body.children.filter((o) => o.isMesh && o.geometry.type === "CylinderGeometry");
  const K = kakiPov(pov.body);
  const TG = tanganGagang(scene);
  const TI = TK.buatTokoh("ibu");
  scene.add(TI.kid);
  toonify(scene);
  const PS = pesta();
  toonify(PS.scene);
  // layar HP: kanvas kit (pov.screen) atau tekstur render video call + lapisan UI transparan
  const scr = pov.phone.children[1];
  const layarKanvas = pov.screen;
  const pctx = layarKanvas.userData.ctx;
  const uiCanvas = document.createElement("canvas");
  uiCanvas.width = 512;
  uiCanvas.height = 1070;
  const uiTex = new THREE.CanvasTexture(uiCanvas);
  uiTex.colorSpace = THREE.SRGBColorSpace;
  const ui = new THREE.Mesh(scr.geometry.clone(), new THREE.MeshBasicMaterial({ map: uiTex, transparent: true, depthWrite: false }));
  ui.position.z = 0.0004;
  ui.visible = false;
  scr.add(ui);
  const shots = rencanaShot(ctx.A);

  // ---------- HUD ----------
  const hud = ctx.lapis("hud", 45);
  const split = h("canvas", { width: 1080, height: 1920, style: "position:absolute;left:0;top:0;width:1080px;height:1920px;opacity:0" }, hud);
  const sctx = split.getContext("2d");
  const garis = h("div", { style: "position:absolute;left:0;right:0;top:954px;height:12px;background:#08070c;opacity:0" }, hud);
  const labA = h("div", { style: `position:absolute;left:54px;top:170px;${KOMIK};font-size:84px;color:${P.kuning};opacity:0`, html: "A · KELUAR" }, hud);
  const tagA = h("div", { style: `position:absolute;left:54px;top:282px;font:700 30px 'JetBrains Mono';letter-spacing:2px;color:#fff;background:#d8262f;border-radius:14px;padding:8px 18px;opacity:0`, html: "SALDO Rp0" }, hud);
  const labB = h("div", { style: `position:absolute;left:54px;top:996px;${KOMIK};font-size:84px;color:${P.biru};opacity:0`, html: "B · TETAP DI DALAM" }, hud);
  const tagB = h("div", { style: `position:absolute;left:54px;top:1108px;font:700 30px 'JetBrains Mono';letter-spacing:2px;color:#15151b;background:${P.kuning};border-radius:14px;padding:8px 18px;opacity:0`, html: "SALDO Rp1.000.000.000" }, hud);
  const komen = h("div", { style: `position:absolute;left:0;right:0;top:1222px;text-align:center;opacity:0`, html: `<span style="font:700 34px 'JetBrains Mono';letter-spacing:3px;color:#fff;background:rgba(8,7,14,.82);border:3px solid rgba(255,255,255,.25);border-radius:40px;padding:14px 34px">TULIS PILIHANMU DI KOMEN</span>` }, hud);
  const hari = h("div", { style: "position:absolute;top:150px;left:54px;opacity:0" }, hud);
  const saldo = h("div", { style: "position:absolute;top:310px;right:54px;text-align:right;opacity:0" }, hud);
  const gaji = h("div", { style: `position:absolute;top:470px;right:54px;text-align:right;font:700 30px 'JetBrains Mono';letter-spacing:2px;color:${P.kuning};text-shadow:0 0 10px #000,0 2px 4px #000;opacity:0`, html: "▲ = GAJI 20 TAHUN<br><span style='color:#aeb4c8;font-size:28px'>(gaji Rp4 juta/bulan)</span>" }, hud);
  const sisa = h("div", { style: `position:absolute;left:0;right:0;top:330px;text-align:center;opacity:0`, html: `<div style="font:700 30px 'JetBrains Mono';letter-spacing:4px;color:#fff;text-shadow:0 0 10px #000">SAMPAI UANGNYA PUNYAMU</div><div style="${KOMIK};font-size:150px;color:${P.kuning};line-height:1.05">4 HARI LAGI</div>` }, hud);
  const ketuk = h("div", { style: `position:absolute;left:0;top:0;${KOMIK};font-size:70px;color:${P.kuning};line-height:.95;transform-origin:0 0;opacity:0`, html: "TOK<br>TOK" }, hud);
  const notif = h("div", { style: `position:absolute;top:130px;left:46px;right:46px;background:rgba(18,18,26,.94);border:4px solid #e7b623;border-radius:26px;padding:22px 30px 26px;opacity:0;box-shadow:0 16px 40px rgba(0,0,0,.55)`, html: `<div style="display:flex;align-items:center;gap:14px;font:700 28px 'JetBrains Mono';letter-spacing:3px;color:#e7b623"><span style="width:42px;height:42px;border-radius:50%;background:#e7b623;color:#15151b;display:flex;align-items:center;justify-content:center;font:400 26px 'Archivo Black'">Rp</span>M-BANKING<em style="margin-left:auto;font-style:normal;color:#8e93a8;font-size:28px">00.00</em></div><div style="margin-top:14px;color:#f4f5fa;font:800 40px/1.2 Inter">Dana masuk</div><div style="margin-top:4px;${KOMIK};font-size:88px;color:${P.kuning}">+Rp1.000.000.000</div>` }, hud);
  let kunciHari = "", kunciSaldo = "";
  const setHari = (n, jam) => {
    const key = n + jam;
    if (key === kunciHari) return;
    kunciHari = key;
    hari.innerHTML = `<div style="font:700 28px 'JetBrains Mono';letter-spacing:3px;color:${n === 3 ? "#ff8a8a" : "#c3c8d8"};text-shadow:0 0 8px #000,0 2px 4px #000">● ${jam}</div><div style="${KOMIK};font-size:92px;color:#fff;line-height:1.05">HARI ${n}<span style="color:#aeb4c8;font-size:56px">/7</span></div>`;
  };
  const setSaldo = (m) => {
    if (m === kunciSaldo) return;
    kunciSaldo = m;
    const tarik = m === "tarik";
    saldo.innerHTML = `<div style="font:700 28px 'JetBrains Mono';letter-spacing:3px;color:#c3c8d8;text-shadow:0 0 8px #000,0 2px 4px #000">SALDO</div><div style="${KOMIK};font-size:66px;color:${tarik ? P.merah : P.kuning};line-height:1.1;${tarik ? "text-decoration:line-through;text-decoration-thickness:8px" : ""}">Rp1.000.000.000</div>`;
  };

  // ---------- pemasang satu konfigurasi shot ----------
  const V3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);
  const tmp = new THREE.Vector3();
  const proyeksi = (v) => {
    tmp.copy(v).project(camera);
    return { x: (tmp.x * 0.5 + 0.5) * 1080, y: (-tmp.y * 0.5 + 0.5) * 1920, ok: tmp.z < 1 && Math.abs(tmp.x) < 0.95 && Math.abs(tmp.y) < 0.95 };
  };
  let kunciLayar = "";
  const pasang = (c, u, t, ai) => {
    // kamera
    const eye = V3(c.eye[0]).lerp(V3(c.eye[1]), sm(u));
    let yaw, pitch;
    if (c.tgt) {
      const tg = V3(c.tgt[0]).lerp(V3(c.tgt[1]), sm(u)), d = tg.sub(eye);
      yaw = Math.atan2(-d.x, -d.z);
      pitch = Math.atan2(d.y, Math.hypot(d.x, d.z));
    } else {
      yaw = lerp(c.yp[0][0], c.yp[1][0], sm(u));
      pitch = lerp(c.yp[0][1], c.yp[1][1], sm(u));
    }
    camera.position.copy(eye);
    camera.rotation.set(pitch + 0.005 * Math.sin(t * 1.3 + 1), yaw + 0.006 * Math.sin(t * 0.9) + 0.003 * Math.sin(t * 2.3), c.roll || 0, "YXZ");
    camera.fov = lerp(c.fov[0], c.fov[1], sm(u));
    camera.updateProjectionMatrix();
    st.ink.fish.value = c.fish ? 1 : 0;
    // POV
    const pv = c.pov || {};
    pov.body.visible = !pv.hide;
    const pe = pv.eye ? V3(pv.eye) : eye;
    pov.pose({ eye: pe, yaw: pv.yaw ?? (pv.eye ? yaw : yaw), lift: pv.lift ?? 0, seated: false, torch: pv.torch || 0, tilt: 0.04 * Math.sin(t * 1.7) });
    const tangan = pv.tangan !== 0;
    pov.grip.visible = tangan;
    lenganPov.forEach((o) => (o.visible = tangan));
    K.set(pv.hide && !pv.kaki ? "" : pv.kaki || "");
    // lampu gelang
    const merah = c.led === "merah";
    const nyala = merah ? (Math.floor(t * 4) % 2 === 0 ? 1 : 0.15) : 0.75 + 0.25 * Math.sin(t * 2.4);
    K.led.color.setRGB(...(merah ? [1.5 * nyala, 0.02 * nyala, 0.02 * nyala] : [0.15 * nyala, 1.6 * nyala, 0.45 * nyala]));
    K.sinar.color.set(merah ? "#ff1a1a" : "#2dff7a");
    // cahaya titik hanya untuk kedip merah (hijau cukup lampu kecilnya; cahaya dekat kulit membuat kaki menyala)
    K.sinar.intensity = pv.hide || !pv.kaki || !merah ? 0 : (c.dekat ? 0.25 : 0.9) * nyala;
    // pintu, bayangan kaki, ibu
    W.hinge.rotation.y = c.buka ? -1.22 : 0;
    W.streakFeet.material.opacity = c.kaki && !c.buka ? 0.9 : 0;
    W.streak.material.opacity = c.kaki || c.buka ? 0 : 0.45;
    TI.kid.visible = false;
    TI.prop.daster.color.set("#8d5d7b");
    TI.prop.rok.material.color.set("#8d5d7b");
    if (c.ibu) {
      const nangis = c.ibu.nangis ?? 0.5;
      const getar = 0.012 * Math.sin(t * 31) + 0.008 * Math.sin(t * 19 + 1);
      TK.poseBerdiri(TI, {
        parent: scene, x: IBU_LORONG.x + getar, z: c.ibu.z, yaw: 0, tanganL: c.ibu.tangan ? tanganRaih : null,
        lean: c.ibu.condong || 0.05, tilt: getar * 2,
        nod: -0.3, face: { lid: 0.92, low: 0.22 * nangis, browY: 0.6, browA: -0.65 - 0.3 * nangis, lookX: 0, lookY: 0.9, open: c.ibu.bicara ? TK.mulut(t, true, 1) : 0.16 * nangis },
      }, t);
    }
    // tangan di gagang
    TG.g.visible = !!c.gagang;
    W.lever.rotation.z = c.gagang ? 0.16 * sm(u * 1.2) : 0;
    if (c.gagang) {
      W.lever.updateMatrixWorld(true);
      const pegang = W.lever.localToWorld(new THREE.Vector3(-0.045, 0.012, 0.0));
      const jari = new THREE.Vector3(0.08, -0.25, -1).normalize();
      const telapak = new THREE.Vector3(0, -1, -0.25).normalize();
      const tangan0 = pegang.clone().addScaledVector(jari, -0.066).addScaledVector(telapak, -0.032);
      TG.hand.position.copy(tangan0);
      TG.hand.quaternion.copy(KD.handQuat(jari, telapak));
      KD.poseHand(TG.hand, [1.05, 1.1, 1.1, 1.05], 0.15, 0.6);
      const siku = tangan0.clone().add(new THREE.Vector3(0.12, -0.05, 0.32));
      const d = siku.clone().sub(tangan0);
      TG.lengan.position.copy(tangan0).addScaledVector(d, 0.5);
      TG.lengan.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
      TG.lengan.scale.set(1, d.length(), 1);
    }
    // layar HP
    const sua = SUASANA[ai] || SUASANA[0];
    const jam = fmtJam(sua.jam);
    if (c.layar === "vcall") {
      scr.material.map = PS.rt.texture;
      ui.visible = true;
      TI.prop.daster.color.set("#2f7a6a");
      TI.prop.rok.material.color.set("#2f7a6a");
      TK.poseBerdiri(TI, { parent: PS.scene, x: 0, z: 0, yaw: 0, tanganR: tanganLambai(t), face: { lid: 0.85, low: 0.15, browY: 0.35, browA: -0.5, lookX: 0, lookY: 0.1, smile: 0.3 }, nod: 0.02 }, t);
      PS.cam.position.set(0.05, 1.05, 1.6);
      PS.cam.lookAt(0, 0.95, 0);
      renderer.setRenderTarget(PS.rt);
      renderer.render(PS.scene, PS.cam);
      renderer.setRenderTarget(null);
      LY.layarVcall(uiCanvas.getContext("2d"), { jam, detik: t * 1 });
      uiTex.needsUpdate = true;
      scr.material.needsUpdate = true;
      TI.kid.visible = !!c.ibu;
      if (c.ibu) TK.poseBerdiri(TI, { parent: scene, x: IBU_LORONG.x, z: c.ibu.z, yaw: 0 }, t);
    } else {
      if (scr.material.map !== layarKanvas) { scr.material.map = layarKanvas; scr.material.needsUpdate = true; }
      ui.visible = false;
      if (c.layar) {
        const aa = ctx.A[ai], lt = t - aa.t0, wk = (i, d) => (aa.waktu ? aa.waktu[i] : d * aa.dur);
        const nGrup = lt < wk(5, 0.36) - 0.05 ? 0 : lt < wk(10, 0.84) + 0.45 ? 1 : 2;
        const ketik = nGrup === 1 && lt > wk(8, 0.66);
        const key = c.layar + ":" + jam + ":" + (c.layar === "grup" ? nGrup + ":" + ketik : 0);
        if (key !== kunciLayar) {
          kunciLayar = key;
          if (c.layar === "grup") LY.layarGrup(pctx, { jam, n: nGrup, mengetik: ketik });
          else LY.layarBank(pctx, { jam, kunci: c.layar === "kunci", sisa: "4 HARI LAGI" });
          layarKanvas.needsUpdate = true;
        }
      }
    }
  };

  ctx.render = (t) => {
    const A = ctx.A;
    const ai = Math.max(0, A.findIndex((x) => t >= x.t0 && t < x.t1));
    const a = A[ai >= 0 ? ai : A.length - 1];
    const k = Math.min(1, Math.max(0, (t - a.t0) / a.dur));
    const daftar = shots[a.i] || shots[0];
    let j = 0;
    for (let q = 0; q < daftar.length; q++) if (k >= daftar[q].k0) j = q;
    const c = daftar[j], k1 = j + 1 < daftar.length ? daftar[j + 1].k0 : 1;
    const u = (k - c.k0) / Math.max(1e-3, k1 - c.k0);
    const sua = SUASANA[a.i] || SUASANA[0];
    W.mode(sua.terang ? "terang" : "gelap");
    W.setJam(sua.jam[0], sua.jam[1]);
    W.kotak.visible = W.kartu.visible = a.i <= 4 || a.i === 10;
    W.makan.visible = a.i >= 3 && a.i <= 6;
    W.puf.visible = a.i === 2 || a.i === 3;
    W.update(t);
    st.ink.time.value = Math.floor(t * 24) / 24;
    pasang(c, u, t, a.i);
    st.render();
    if (c.split) {
      sctx.clearRect(0, 0, 1080, 1920);
      sctx.drawImage(canvas, 0, c.pitaA ?? 420, 1080, 960, 0, 0, 1080, 960);
      pasang({ ...c.b, eye: c.b.eye, tgt: c.b.tgt, fov: c.b.fov }, u, t, a.i);
      st.render();
      sctx.drawImage(canvas, 0, c.pitaB ?? 560, 1080, 960, 0, 960, 1080, 960);
    }
    // ---------- HUD ----------
    const hd = c.hud || {};
    split.style.opacity = c.split ? 1 : 0;
    garis.style.opacity = c.split ? 1 : 0;
    labA.style.opacity = hd.ab ? 1 : 0;
    tagA.style.opacity = hd.ab ? 1 : 0;
    labB.style.opacity = hd.ab === "ab" ? 1 : 0;
    tagB.style.opacity = hd.ab === "ab" ? 1 : 0;
    komen.style.opacity = hd.ab === "ab" ? Math.min(1, u * 3) : 0;
    hari.style.opacity = hd.hari ? 1 : 0;
    if (hd.hari) setHari(hd.hari, fmtJam(sua.jam));
    saldo.style.opacity = hd.saldo ? 1 : 0;
    saldo.style.top = hd.hari ? "310px" : "150px";
    if (hd.saldo) setSaldo(hd.saldo === "tarik" ? "tarik" : "ok");
    gaji.style.opacity = hd.gaji ? Math.min(1, u * 4) : 0;
    sisa.style.opacity = hd.sisa ? 1 : 0;
    notif.style.opacity = c.notif ? 1 : 0;
    const dp = proyeksi(new THREE.Vector3(-0.45, 1.45, -2.15));
    const kt = (a.ketukan || []).filter((x) => t - a.t0 >= x);
    const kn = c.ketuk != null && kt.length && dp.ok && !c.split;
    ketuk.style.opacity = kn ? 1 : 0;
    if (kn) ketuk.style.transform = `translate(${dp.x + 60}px,${dp.y - 120}px) rotate(${-8 + 4 * (kt.length % 2)}deg) scale(${1 + 0.3 * Math.max(0, 1 - (t - a.t0 - kt[kt.length - 1]) / 0.12)})`;
  };
  ctx.cap = ctx.lapis("cap", 50);
}

// Caption dua lapis (label penutur + kata komik), dipecah per frasa ≤ 4 kata supaya tidak menumpuk.
export function teks(ctx, a) {
  if (!a.kata.length) return;
  const grup = [];
  let cur = [];
  a.kata.forEach((k, j) => {
    cur.push(k);
    const akhirKalimat = /[.?!…]"?$/.test(k.w), akhirFrasa = /[,:]"?$/.test(k.w);
    if (cur.length >= 4 || akhirKalimat || (akhirFrasa && cur.length >= 2) || j === a.kata.length - 1) {
      grup.push(cur);
      cur = [];
    }
  });
  grup.forEach((g, gi) => {
    const t0 = gi === 0 ? a.t0 : g[0].t - 0.02;
    const t1 = gi + 1 < grup.length ? grup[gi + 1][0].t - 0.02 : a.t1;
    const b = h("div", { style: `position:absolute;left:50px;right:50px;top:${a.capY || 1250}px;text-align:center` }, ctx.cap);
    h("div", { style: `font:700 26px 'JetBrains Mono';letter-spacing:3px;height:36px;color:${a.warnaLabel || "#aeb4c8"};text-shadow:0 0 8px #000,0 2px 4px #000`, text: a.label || "" }, b);
    const tt = h("div", { style: `font-size:${a.ukuran || 96}px;line-height:1.04` }, b);
    b.style.opacity = 0;
    ctx.tl.set(b, { opacity: 1 }, t0);
    ctx.tl.set(b, { opacity: 0 }, t1);
    g.forEach((k) => {
      const s = h("span", { text: k.w, style: `${KOMIK};margin:0 .15em;transform-origin:50% 70%;color:${k.hl ? (a.bahaya ? P.merah : P.kuning) : "#fff"}` }, tt);
      ctx.tl.fromTo(s, { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: 0.14, ease: "back.out(2.5)", immediateRender: false }, Math.max(t0, k.t));
      s.style.opacity = 0;
    });
  });
}

export const adegan = { default() {} };
export const contoh = { adegan: [{ teks: "Satu *miliar*.", dur: 2 }] };
