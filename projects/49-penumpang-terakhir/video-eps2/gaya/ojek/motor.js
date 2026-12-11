// Motor bebek tua tanpa merek (Pak Rahmat merah; ojek lain beda warna). Ruang lokal: depan +Z, atas +Y, tanah y=0.
// userData: roda, kunci (pivot gantungan "12"), lampu (spot), titik pasang pengendara (grip, jok, pijakan).
import { THREE, RoundedBoxGeometry, canvasTex } from "../kita/toon/core.js";
import { toonMat } from "../kita/toon/toonstage.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z);

function tagTex(teks) {
  return canvasTex(128, 160, (c, w, h) => {
    c.fillStyle = "#7d2320";
    c.beginPath();
    c.roundRect(4, 4, w - 8, h - 8, 26);
    c.fill();
    c.strokeStyle = "#e9d9b0";
    c.lineWidth = 5;
    c.stroke();
    c.fillStyle = "#f3e7c8";
    c.font = "900 86px 'Archivo Black', Arial";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(teks, w / 2, h / 2 + 10);
    c.fillStyle = "#1a1310";
    c.beginPath();
    c.arc(w / 2, 22, 9, 0, 7);
    c.fill();
  });
}

export function buildMotor(o = {}) {
  const g = new THREE.Group();
  const cat = toonMat(o.warna ?? "#9b2a26", { raw: true });
  const gelap = toonMat("#1c1b21", { raw: true });
  const jokM = toonMat(o.jok ?? "#463830", { raw: true });
  const besi = toonMat("#9ea3ad", { raw: true });
  const ban = toonMat("#141318", { raw: true });
  const add = (geo, m, x, y, z, rx = 0, ry = 0, rz = 0, parent = g) => {
    const me = new THREE.Mesh(geo, m);
    me.position.set(x, y, z);
    me.rotation.set(rx, ry, rz);
    me.castShadow = me.receiveShadow = true;
    parent.add(me);
    return me;
  };
  const batang = (a, b, r, m, parent = g) => {
    const d = b.clone().sub(a);
    const me = add(new THREE.CylinderGeometry(r, r, d.length(), 10), m, 0, 0, 0, 0, 0, 0, parent);
    me.position.copy(a).addScaledVector(d, 0.5);
    me.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
    return me;
  };
  // roda
  const roda = [];
  for (const z of [0.62, -0.62]) {
    const w = new THREE.Group();
    w.position.set(0, 0.29, z);
    g.add(w);
    add(new THREE.TorusGeometry(0.245, 0.052, 10, 36), ban, 0, 0, 0, 0, Math.PI / 2, 0, w);
    add(new THREE.CylinderGeometry(0.2, 0.2, 0.03, 28), besi, 0, 0, 0, 0, 0, Math.PI / 2, w);
    add(new THREE.CylinderGeometry(0.06, 0.06, 0.12, 14), gelap, 0, 0, 0, 0, 0, Math.PI / 2, w);
    for (let i = 0; i < 6; i++) add(new THREE.BoxGeometry(0.05, 0.36, 0.014), gelap, 0, 0, 0, (i * Math.PI) / 6, 0, 0, w);
    roda.push(w);
  }
  // spakbor depan & belakang (busur di atas roda)
  const spak = (z, a0, a1) => {
    const m = add(new THREE.CylinderGeometry(0.31, 0.31, 0.15, 22, 1, true, a0, a1), cat, 0, 0.29, z, 0, 0, Math.PI / 2);
    m.material = toonMat(o.warna ?? "#9b2a26", { raw: true, side: THREE.DoubleSide });
    return m;
  };
  spak(0.62, -0.1, 2.0);
  spak(-0.62, 1.4, 1.9);
  // garpu depan
  for (const s of [-1, 1]) batang(V(s * 0.07, 0.29, 0.62), V(s * 0.06, 0.94, 0.42), 0.022, besi);
  // perisai kaki (leg shield) + kap lampu + setang
  add(new RoundedBoxGeometry(0.46, 0.66, 0.08, 3, 0.035), cat, 0, 0.64, 0.4, -0.22);
  add(new RoundedBoxGeometry(0.3, 0.2, 0.26, 3, 0.07), cat, 0, 1.0, 0.43);
  add(new RoundedBoxGeometry(0.24, 0.05, 0.14, 2, 0.02), gelap, 0, 1.11, 0.39, -0.3); // spidometer
  batang(V(-0.33, 1.03, 0.36), V(0.33, 1.03, 0.36), 0.016, besi);
  const spionMuka = []; // [kanan pengendara (-x), kiri]
  // kaca gelap berkilat (dipakai saat pantulan tidak dirender)
  const kc = document.createElement("canvas");
  kc.width = kc.height = 128;
  {
    const c = kc.getContext("2d"), gr = c.createLinearGradient(0, 0, 128, 128);
    gr.addColorStop(0, "#6c7ca3"); gr.addColorStop(0.45, "#36415f"); gr.addColorStop(1, "#1a2033");
    c.fillStyle = gr; c.fillRect(0, 0, 128, 128);
    c.fillStyle = "rgba(200,215,255,.35)";
    c.beginPath(); c.moveTo(18, 40); c.lineTo(40, 18); c.lineTo(52, 24); c.lineTo(24, 52); c.closePath(); c.fill();
  }
  const kilapKaca = new THREE.CanvasTexture(kc);
  kilapKaca.colorSpace = THREE.SRGBColorSpace;
  for (const s of [-1, 1]) {
    add(new THREE.CylinderGeometry(0.024, 0.024, 0.12, 10), gelap, s * 0.33, 1.03, 0.36, 0, 0, Math.PI / 2);
    // Eps 2: spion kanan (s=-1) dipindah keluar & dibesarkan, diarahkan supaya dari mata pengendara terlihat jok belakang
    // (normal = bagi dua arah mata & arah jok); spion kiri tetap seperti Eps 1
    const kanan = s < 0;
    const P = kanan ? V(-0.55, 1.4, 0.3) : V(0.33, 1.23, 0.35);
    if (!kanan) batang(V(s * 0.2, 1.06, 0.37), V(0.33, 1.2, 0.35), 0.008, besi);
    const rk = kanan ? 0.068 : 0.05;
    const kaca = add(new THREE.CylinderGeometry(rk, rk, kanan ? 0.018 : 0.015, 24), gelap, P.x, P.y, P.z, Math.PI / 2, 0, 0);
    if (!kanan) kaca.rotation.set(Math.PI / 2 - 0.1, 0, s * 0.2);
    else {
      const keMata = V(0, 1.55, -0.05).sub(P).normalize(), keJok = V(0, 1.05, -0.7).sub(P).normalize();
      const n = keMata.add(keJok).normalize();
      const U = V(0, 1, 0).addScaledVector(n, -n.y).normalize(); // atas tekstur = atas dunia
      const sb = n.clone().negate();
      kaca.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(sb.clone().cross(U), sb, U));
      // tangkai dari ujung setang ke BELAKANG cermin (tidak melintang di depan muka kaca)
      batang(V(-0.36, 1.05, 0.36), P.clone().addScaledVector(n, -0.02), 0.008, besi);
    }
    // Eps 2: muka cermin menghadap pengendara; map diisi render target oleh kit (uv dibalik horizontal = cermin)
    const muka = new THREE.Mesh(new THREE.CircleGeometry(rk - 0.008, 32), new THREE.MeshBasicMaterial({ map: kilapKaca, color: "#ffffff" }));
    const uv = muka.geometry.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
    muka.rotation.x = Math.PI / 2;
    muka.position.y = -0.0095;
    muka.castShadow = muka.receiveShadow = false;
    kaca.add(muka);
    spionMuka.push(muka);
  }
  // rangka tengah (bebek: ruang kaki terbuka), mesin, knalpot
  add(new RoundedBoxGeometry(0.18, 0.14, 0.52, 2, 0.05), gelap, 0, 0.42, 0.1);
  add(new RoundedBoxGeometry(0.3, 0.26, 0.34, 3, 0.06), toonMat("#4a4c55", { raw: true }), 0, 0.37, -0.14);
  batang(V(0.12, 0.3, 0.05), V(0.17, 0.33, -0.5), 0.03, besi);
  add(new THREE.CylinderGeometry(0.045, 0.05, 0.42, 14), besi, 0.17, 0.36, -0.68, Math.PI / 2 - 0.08, 0, 0);
  // bodi belakang + jok
  add(new RoundedBoxGeometry(0.34, 0.3, 0.8, 3, 0.1), cat, 0, 0.6, -0.38);
  const jok = add(new RoundedBoxGeometry(0.3, 0.11, 0.8, 3, 0.05), jokM, 0, 0.75, -0.3);
  add(new RoundedBoxGeometry(0.36, 0.035, 0.14, 2, 0.015), besi, 0, 0.76, -0.78); // pegangan belakang
  // lampu belakang + pelat polos
  add(new RoundedBoxGeometry(0.16, 0.06, 0.05, 2, 0.02), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 0.18, 0.12) }), 0, 0.66, -0.79);
  add(new THREE.BoxGeometry(0.2, 0.1, 0.012), toonMat("#25252b", { raw: true }), 0, 0.53, -0.83);
  // pijakan
  for (const s of [-1, 1]) {
    add(new THREE.CylinderGeometry(0.016, 0.016, 0.14, 8), gelap, s * 0.2, 0.33, 0.04, 0, 0, Math.PI / 2);
    add(new THREE.CylinderGeometry(0.014, 0.014, 0.12, 8), gelap, s * 0.21, 0.37, -0.45, 0, 0, Math.PI / 2);
  }
  // lampu depan: piringan terang (layer 1, tanpa tinta) + sorot
  const lampuM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 1.7, 1.3) });
  const kepala = add(new THREE.CircleGeometry(0.07, 20), lampuM, 0, 1.01, 0.565);
  kepala.layers.set(1);
  const sorot = new THREE.SpotLight("#fff1cf", o.terang ?? 0, 38, 0.42, 0.55, 1.6);
  sorot.position.set(0, 1.0, 0.58);
  sorot.target.position.set(0, -0.6, 9);
  g.add(sorot, sorot.target);
  // berkas cahaya palsu (terlihat dari jauh/atas)
  const berkas = new THREE.Mesh(new THREE.ConeGeometry(2.2, 12, 32, 1, true), o.matKerucut ? o.matKerucut("#ffe9b8", 0.22) : new THREE.MeshBasicMaterial({ color: "#ffe9b8", transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, depthWrite: false }));
  berkas.rotation.x = -Math.PI / 2 - 0.08;
  berkas.position.set(0, 0.55, 0.58 + 6);
  berkas.layers.set(1);
  berkas.castShadow = berkas.receiveShadow = false;
  g.add(berkas);
  // kunci kontak + gantungan "12" (Pak Rahmat saja)
  const kunci = new THREE.Group();
  kunci.position.set(0.09, 0.84, 0.31);
  g.add(kunci);
  if (o.tag) {
    add(new THREE.BoxGeometry(0.012, 0.012, 0.05), besi, 0, 0, -0.02, 0, 0, 0, kunci);
    const ayun = new THREE.Group();
    ayun.position.set(0, 0, -0.045);
    kunci.add(ayun);
    add(new THREE.TorusGeometry(0.014, 0.003, 6, 14), besi, 0, -0.014, 0, 0, Math.PI / 2, 0, ayun);
    const tag = add(new THREE.PlaneGeometry(0.05, 0.0625), new THREE.MeshBasicMaterial({ map: tagTex(o.tag), side: THREE.DoubleSide }), 0, -0.06, 0, 0, Math.PI, 0, ayun);
    tag.castShadow = false;
    kunci.userData.ayun = ayun;
  }
  // air: tetesan dari spakbor & jok (layer 1), genangan, kilap basah di jok belakang
  const air = new THREE.Group();
  g.add(air);
  const tetesM = new THREE.MeshBasicMaterial({ color: "#b9d4ff", transparent: true, opacity: 0.85 });
  const tetes = [];
  for (const [x, y, z] of [[0.06, 0.06, 0.8], [-0.05, 0.08, 0.78], [0.0, 0.5, -0.96], [0.12, 0.62, -0.7], [-0.14, 0.64, -0.55]]) {
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 6), tetesM);
    d.scale.set(1, 1.8, 1);
    d.layers.set(1);
    d.userData.o = V(x, y, z);
    air.add(d);
    tetes.push(d);
  }
  const genang = new THREE.Mesh(new THREE.CircleGeometry(0.55, 28), new THREE.MeshBasicMaterial({ color: "#0c1222", transparent: true, opacity: 0.75, depthWrite: false }));
  genang.rotation.x = -Math.PI / 2;
  genang.position.set(0, 0.012, 0.05);
  genang.scale.set(0.75, 1.6, 1);
  genang.layers.set(1);
  air.add(genang);
  const kilapM = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.62, 0.72, 0.88), transparent: true, opacity: 0.55, depthWrite: false });
  for (const [x, z, l] of [[-0.07, -0.45, 0.3], [0.05, -0.55, 0.22], [-0.01, -0.62, 0.12], [0.0, -0.2, 0.14], [0.09, -0.35, 0.1], [0.09, 0.62, 0.1]]) {
    const k = new THREE.Mesh(new THREE.PlaneGeometry(0.018, l), kilapM);
    k.rotation.x = -Math.PI / 2;
    k.position.set(x, z > 0.5 ? 0.61 : 0.808, z);
    k.layers.set(1);
    air.add(k);
  }
  const butirM = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.66, 0.76, 0.9) });
  for (let i = 0; i < 16; i++) {
    const bt = new THREE.Mesh(new THREE.SphereGeometry(0.006 + (i % 3) * 0.002, 8, 6), butirM);
    bt.position.set(((i * 37) % 21) / 100 - 0.1, 0.806, -0.2 - ((i * 53) % 50) / 100);
    bt.scale.y = 0.6;
    bt.layers.set(1);
    air.add(bt);
  }
  air.visible = false;

  g.userData = {
    roda, kunci, sorot, berkas, kepalaLampu: kepala, air, tetes, genang, jok, spionMuka,
    grip: [V(-0.33, 1.03, 0.36), V(0.33, 1.03, 0.36)], // R (kanan pengendara = -x), L
    jokDepan: V(0, 0.805, -0.1),
    jokBelakang: V(0, 0.805, -0.56),
    pijak: [V(-0.2, 0.37, 0.06), V(0.2, 0.37, 0.06)],
  };
  // t: waktu, jarak: meter yang sudah ditempuh, o: { basah, lampu 0..1, ayun }
  g.userData.update = (t, jarak = 0, s = {}) => {
    roda.forEach((w) => (w.rotation.x = jarak / 0.29));
    sorot.intensity = (s.lampu ?? 0) * (o.terang ?? 60);
    kepala.material.color.setRGB(...(s.lampu ? [1.9, 1.7, 1.3] : [0.35, 0.33, 0.3]));
    berkas.visible = (s.lampu ?? 0) > 0.5 && !!s.berkas;
    air.visible = !!s.basah;
    genang.visible = !!s.genangan;
    tetes.forEach((d, i) => {
      const per = 0.55 + i * 0.13, u = ((t + i * 0.37) % per) / per;
      const jatuh = u * u * d.userData.o.y;
      d.position.set(d.userData.o.x, d.userData.o.y - jatuh, d.userData.o.z);
      d.visible = u < 0.95;
    });
    const ay = kunci.userData.ayun;
    if (ay) ay.rotation.set((s.ayun ?? 0.08) * Math.sin(t * 5.3) + 0.12, (s.ayun ?? 0.08) * 0.8 * Math.sin(t * 3.7 + 1), 0);
  };
  return g;
}
