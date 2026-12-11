// 50 · 3D Low-Poly Hangat Senja (what-if emosional) — dunia low-poly flat-shaded
// cahaya matahari sore + bayangan lembut, kamera dolly/orbit pelan, DOF ringan. Tokoh dari bentuk dasar (kapsul, bola)
// berwajah sederhana, dibidik dari belakang/samping. Subtitle serif italic putih kecil di tengah; ANGKA besar melayang
// di atas kepala (data dunia cerita, diproyeksikan dari 3D tiap frame).
import { h, kata, masuk } from "../lib/core.js";
import { panggung, THREE, datar, halus, kotak, bola, silinder, m, pohon, jalurKamera } from "../lib/tiga.js";

export const info = {
  nama: "3D Low-Poly Senja",
  palet: { langit: "#F2B880", kabut: "#E9A877", tanah: "#C9A36B", jalan: "#7A6A5C", dinding: "#E8D3B0", atap: "#B5563F", daun: "#7C8F4A", angka: "#FFF3D6" },
  font: ["Playfair Display italic 500 (subtitle 46px)", "Playfair Display 700 (angka melayang 96px)"],
  catatan: "a.stasiun = jalan | teras | bangku | jauh. a.angka = [{siapa:'ibu', teks:'2.190 hari'}] → label di atas kepala tokoh.",
};
const P = info.palet;

// Tokoh low-poly bersegi (flat-shaded): kaki & sepatu, badan meruncing berkerah, leher, lengan + tangan, kepala bersegi
// dengan hidung, rambut topi bersegi / kerudung menjuntai, tongkat opsional. Kembalikan {g, kepala, tL, tR, kaki:[L,R], atas}.
export function insan(o = {}) {
  const g = new THREE.Group(), t = o.tinggi || 1;
  const baju = datar(o.baju || "#5C7FA0"), baju2 = datar(o.baju2 || new THREE.Color(o.baju || "#5C7FA0").multiplyScalar(0.8).getStyle()), kulit = datar(o.kulit || "#D9A27A"), celana = datar(o.celana || "#4A4038"), sepatu = datar("#3A2E28");
  const kaki = [-1, 1].map((sx) => { const k = new THREE.Group(); k.position.set(sx * 0.095, 0.82 * t, 0); k.add(m(new THREE.CylinderGeometry(0.085, 0.068, 0.72 * t, 6), celana, { pos: [0, -0.36 * t, 0] }), m(new THREE.BoxGeometry(0.13, 0.08, 0.24), sepatu, { pos: [0, -0.76 * t, 0.04] })); g.add(k); return k; });
  g.add(m(new THREE.CylinderGeometry(0.17, 0.2, 0.2, 7), celana, { pos: [0, 0.86 * t, 0] }));
  g.add(m(new THREE.CylinderGeometry(0.205, 0.175, 0.58 * t, 7), baju, { pos: [0, 1.22 * t, 0] }));
  g.add(m(new THREE.CylinderGeometry(0.13, 0.2, 0.08, 7), baju2, { pos: [0, 1.5 * t, 0] }));
  g.add(m(new THREE.CylinderGeometry(0.055, 0.065, 0.1, 6), kulit, { pos: [0, 1.57 * t, 0] }));
  const tangan = [-1, 1].map((sx) => { const p = new THREE.Group(); p.position.set(sx * 0.25, 1.46 * t, 0); p.add(m(new THREE.CylinderGeometry(0.058, 0.05, 0.56 * t, 6), baju, { pos: [0, -0.28 * t, 0] }), m(new THREE.IcosahedronGeometry(0.055, 0), kulit, { pos: [0, -0.6 * t, 0.01] })); p.rotation.z = sx * 0.1; g.add(p); return p; });
  const kepala = new THREE.Group(); kepala.position.set(0, 1.76 * t, 0); g.add(kepala);
  kepala.add(m(new THREE.IcosahedronGeometry(0.16, 1), kulit, { skala: [0.95, 1.1, 1] }));
  kepala.add(m(new THREE.ConeGeometry(0.03, 0.07, 4), kulit, { pos: [0, -0.01, 0.17], rot: [Math.PI / 2, 0, 0] }));
  [-1, 1].forEach((sx) => kepala.add(m(new THREE.IcosahedronGeometry(0.035, 0), kulit, { pos: [sx * 0.155, 0, 0] })));
  if (o.rambut) kepala.add(m(new THREE.SphereGeometry(0.172, 7, 4, 0, Math.PI * 2, 0, Math.PI * 0.55), datar(o.rambut), { pos: [0, 0.03, -0.015], skala: [1, 1.12, 1.05] }));
  if (o.kerudung) { const kr = datar(o.kerudung); kepala.add(m(new THREE.SphereGeometry(0.205, 8, 6, Math.PI / 2 + 0.75, Math.PI * 2 - 1.5, 0, Math.PI * 0.78), kr, { pos: [0, 0.02, -0.01], skala: [1, 1.1, 1.05] })); g.add(m(new THREE.CylinderGeometry(0.15, 0.26, 0.3, 7, 1, true), kr, { pos: [0, 1.56 * t, -0.01] })); }
  if (o.kumis) kepala.add(m(new THREE.BoxGeometry(0.1, 0.022, 0.03), datar(o.rambut || "#ddd"), { pos: [0, -0.06, 0.155] }));
  const mm = datar("#2a2220"); [-1, 1].forEach((sx) => kepala.add(m(new THREE.BoxGeometry(0.03, 0.022, 0.02), mm, { pos: [sx * 0.06, 0.03, 0.15] })));
  if (o.tongkat) tangan[1].add(m(new THREE.CylinderGeometry(0.018, 0.018, 1.0 * t, 5), datar("#5A3A24"), { pos: [0.02, -0.98 * t, 0.06] }));
  g.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
  return { g, kepala, tL: tangan[0], tR: tangan[1], kaki, atas: new THREE.Vector3(0, 2.05 * t, 0) };
}
const rumah = (x, z, w = 2, d = 2, hg = 1.6, rot = 0, c = P.dinding) => {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot;
  g.add(kotak(w, hg, d, datar(c), { pos: [0, hg / 2, 0] }));
  g.add(m(new THREE.ConeGeometry(Math.max(w, d) * 0.78, 0.9, 4), datar(P.atap), { pos: [0, hg + 0.45, 0], rot: [0, Math.PI / 4, 0] }));
  g.add(kotak(0.4, 0.8, 0.05, datar("#6B4A32"), { pos: [0, 0.4, d / 2 + 0.01] }));
  [-1, 1].forEach((s) => g.add(kotak(0.36, 0.36, 0.05, datar("#FFD58A"), { pos: [s * w * 0.3, hg * 0.62, d / 2 + 0.01] })));
  return g;
};
export const STASIUN = {
  jalan: { kamera: [2.2, 1.9, 6.5], lihat: [0, 1.3, 0] },
  teras: { kamera: [-4.6, 1.7, -3.4], lihat: [-7.4, 1.3, -7.0] },
  bangku: { kamera: [9.6, 1.7, -3.6], lihat: [6.9, 1.1, -7.9] },
  jauh: { kamera: [0, 9, 16], lihat: [0, 0.5, -4] },
};

export function setup(ctx) {
  const S = panggung(ctx, { preset: "hangat", fov: 42, bayangLuas: 14, dof: { fokus: 6, bukaan: 0.0012, maks: 0.005 },
    ubah: { bg: P.langit, fog: [P.kabut, 10, 34], hemi: ["#FFE1BC", "#7A5A44", 0.9], sun: ["#FFB070", 2.6, [-9, 4.5, 6]], exp: 1.05 } });
  const { scene, camera } = S;
  // tanah, jalan, matahari rendah
  scene.add(kotak(60, 0.2, 60, datar(P.tanah), { pos: [0, -0.1, -6], cast: false }));
  scene.add(kotak(3.2, 0.02, 60, datar(P.jalan), { pos: [0, 0.01, -6], cast: false }));
  for (let z = 4; z > -30; z -= 2.2) scene.add(kotak(0.12, 0.03, 0.9, datar("#E8DCC0"), { pos: [0, 0.03, z], cast: false }));
  scene.add(bola(2.2, new THREE.MeshBasicMaterial({ color: "#FFE3A8", fog: false }), { pos: [-14, 5, -30], detail: 2, cast: false }));
  [[-3.6, -2, 0.2], [3.8, -4, -0.2], [-3.8, -8, 0.1], [4, -11, 0], [-9, -9.6, 0.4], [5.2, -15, -0.3], [-4, -16, 0.2]].forEach(([x, z, r], i) => scene.add(rumah(x, z, 2.2, 2, 1.6 + (i % 3) * 0.3, r, ["#E8D3B0", "#D9B58A", "#EBCB9E"][i % 3])));
  [[-2.2, 1], [2.3, -1.5], [-2.3, -6], [2.4, -9], [7, -10.5], [-11, -6]].forEach(([x, z]) => { const p = pohon({ jenis: "bulat", daun: P.daun }); p.position.set(x, 0, z); p.scale.setScalar(1.6); scene.add(p); });
  // bangku taman
  const bk = new THREE.Group(); bk.position.set(7.4, 0, -8.4); bk.rotation.y = -0.5; scene.add(bk);
  bk.add(kotak(1.6, 0.08, 0.45, datar("#8A5A3A"), { pos: [0, 0.45, 0] }), kotak(1.6, 0.4, 0.06, datar("#8A5A3A"), { pos: [0, 0.75, -0.2] }));
  [-0.7, 0.7].forEach((x) => bk.add(kotak(0.08, 0.45, 0.4, datar("#4A3A30"), { pos: [x, 0.22, 0] })));
  // tokoh
  const T = {
    kamu: insan({ baju: "#3F6F8F", baju2: "#E8E0CC", rambut: "#2A2220" }), ibu: insan({ baju: "#A0574F", kerudung: "#D9CFC0", tinggi: 0.95 }),
    w1: insan({ baju: "#6D8F5A", rambut: "#3A2A20" }), w2: insan({ baju: "#D9B04F", rambut: "#2A2220", tinggi: 0.9 }), w3: insan({ baju: "#8A6AA0", kerudung: "#7A8F9E" }),
    kakek: insan({ baju: "#7A7466", baju2: "#E8E0CC", rambut: "#E8E4DA", kumis: true, tongkat: true, tinggi: 0.9 }),
  };
  T.kamu.g.position.set(0.35, 0, 1.2); T.kamu.g.rotation.y = Math.PI;
  T.w1.g.position.set(-0.7, 0, -1.4); T.w2.g.position.set(0.9, 0, -3.2); T.w2.g.rotation.y = Math.PI; T.w3.g.position.set(-0.5, 0, -5.2);
  T.ibu.g.position.set(-7.4, 0, -7.0); T.ibu.g.rotation.y = 0.9; T.kakek.g.position.set(6.7, 0.0, -7.7); T.kakek.g.rotation.y = 0.5;
  Object.values(T).forEach((x) => scene.add(x.g));
  // teras rumah ibu
  scene.add(kotak(2.6, 0.12, 1.6, datar("#B08A60"), { pos: [-7.6, 0.06, -7.4] }));
  const lampu = new THREE.PointLight("#FFC27A", 3, 6); lampu.position.set(-7.0, 2.2, -6.4); scene.add(lampu);
  // label angka di atas kepala (DOM, diproyeksikan)
  const lap = ctx.lapis("angka", 45);
  const label = [];
  ctx.A.forEach((a) => (a.angka || []).forEach((x) => {
    const el = h("div", { style: `position:absolute;left:0;top:0;transform:translate(-50%,-100%);white-space:nowrap;text-align:center;font:700 ${x.besar || 96}px/1 'Playfair Display';color:#fff;-webkit-text-stroke:3px rgba(110,45,15,.55);paint-order:stroke fill;text-shadow:0 6px 26px rgba(80,30,10,.8);opacity:0`, html: `${x.teks}${x.sub ? `<div style="font:italic 500 32px 'Playfair Display';opacity:.9;margin-top:6px">${x.sub}</div>` : ""}` }, lap);
    label.push({ el, siapa: T[x.siapa] || T.kamu, t0: a.t0 + (x.at ?? 0.5), t1: a.t1 });
  }));
  const kam = jalurKamera(ctx.A, STASIUN, { transisi: 1.2, dorong: 0.12, bawaan: "jalan" });
  const v = new THREE.Vector3();
  ctx.render = (t) => {
    camera.position.set(...kam.kam(t)); const l = kam.lihat(t); camera.lookAt(...l);
    // orbit pelan
    const o = Math.sin(t * 0.15) * 0.25; camera.position.x += o;
    if (S.bokeh) S.bokeh.uniforms.focus.value = camera.position.distanceTo(new THREE.Vector3(...l));
    // jalan kaki (kamu & warga)
    [[T.kamu, 1, 0.55], [T.w1, -1, 0.5], [T.w2, 1, 0.45], [T.w3, -1, 0.5]].forEach(([x, arah, sp], i) => {
      const ay = Math.sin(t * 5 + i);
      x.kaki[0].rotation.x = ay * 0.45; x.kaki[1].rotation.x = -ay * 0.45; x.tL.rotation.x = -ay * 0.35; x.tR.rotation.x = ay * 0.35;
      x.g.position.y = Math.abs(ay) * 0.03;
      x.g.position.z = [1.2, -1.4, -3.2, -5.2][i] - arah * ((t * sp) % 8);
    });
    T.ibu.tR.rotation.x = -0.4 + Math.sin(t * 1.4) * 0.15; T.ibu.kepala.rotation.y = Math.sin(t * 0.7) * 0.2;
    T.kakek.kepala.rotation.x = Math.sin(t * 0.9) * 0.08;
    camera.updateMatrixWorld();
    for (const L of label) {
      const on = t >= L.t0 && t < L.t1;
      L.el.style.opacity = on ? Math.min(1, (t - L.t0) / 0.4) : 0;
      if (!on) continue;
      v.copy(L.siapa.atas); L.siapa.g.localToWorld(v); v.project(camera);
      L.el.style.left = ((v.x + 1) / 2) * 1080 + "px"; L.el.style.top = ((1 - v.y) / 2) * 1920 - (1 - Math.min(1, (t - L.t0) / 0.4)) * -30 + "px";
    }
    S.gambar();
  };
  ctx.cap = ctx.lapis("cap", 50);
}
// Subtitle serif italic kecil di tengah (bukan caption besar).
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;left:110px;right:110px;top:${a.capY || 1460}px;text-align:center;font:italic 500 46px/1.3 'Playfair Display';color:#fff;text-shadow:0 2px 14px rgba(60,25,10,.75)` }, ctx.cap);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "muncul", sorot: P.angka });
}
export const adegan = {
  default() {},
  cta(ctx, a, g) {
    const k = h("div", { style: `position:absolute;left:90px;right:90px;top:420px;text-align:center;font:italic 500 64px/1.2 'Playfair Display';color:#fff;text-shadow:0 4px 24px rgba(60,25,10,.7)`, html: `${a.judul || "Angka siapa yang paling ingin kamu lihat?"}<div style="margin:28px auto 0;display:table;font:700 34px 'Playfair Display';font-style:normal;color:#5a2a14;background:${P.angka};padding:12px 30px;border-radius:40px">${a.tombol || "Tulis di komen"}</div>` }, g);
    g.style.zIndex = 60;
    masuk(ctx.tl, k, a.t0 + 0.2, "pudar", { dur: 0.6 });
  },
};

export const contoh = {
  adegan: [
    { stasiun: "jalan", teks: "Suatu pagi, kamu bisa lihat *sisa waktu* semua orang.", dur: 3.6, angka: [{ siapa: "w1", teks: "41 th", besar: 70 }, { siapa: "w2", teks: "12 th", besar: 70 }] },
    { stasiun: "teras", teks: "Lalu kamu pulang... dan lihat angka Ibu.", dur: 3.6, angka: [{ siapa: "ibu", teks: "2.190", sub: "hari lagi", at: 1.3 }] },
    { stasiun: "bangku", teks: "Kakek di taman cuma tersenyum.", dur: 3.2, angka: [{ siapa: "kakek", teks: "3", sub: "hari lagi", at: 1.2 }] },
    { stasiun: "jauh", pakai: "cta", tanpaTeks: true, teks: "", dur: 2.8 },
  ],
};
