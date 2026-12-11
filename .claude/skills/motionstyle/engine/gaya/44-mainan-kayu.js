// 44 · Mainan Kayu — mainan kayu mengkilap (Three.js): kereta gerbong kotak berangka, roda warna, buah kayu berwajah, masinis pasak, gambang,
// lantai kayu terang, papan tanda kayu dengan teks berwarna + deret angka bulat 1–5 yang menyala satu-satu.
import { h, kata } from "../lib/core.js";
import { panggung, THREE, kayu, plastik, halus, kotak, silinder, bola, m, teksturKanvas, jalurKamera } from "../lib/tiga.js";

export const info = {
  nama: "Mainan Kayu",
  palet: { kayu: "#D6BD86", lantai: "#E8E7D5", merah: "#D64545", biru: "#3E7BD6", hijau: "#3FAE6A", ungu: "#8A5BD6", kuning: "#F2C230", jingga: "#F28C3A" },
  font: ["Fredoka 700 (papan 60px)"],
};
const P = info.palet;
const WARNA = [P.merah, P.jingga, P.hijau, P.biru, P.ungu];
export const STASIUN = { lebar: { kamera: [-0.2, 3.0, 8.4], lihat: [1.6, 1.0, -0.9] }, dekat: { kamera: [3.4, 2.2, 6.0], lihat: [1.6, 1.0, 0] }, deret: { kamera: [5.6, 3.8, 7.6], lihat: [-1.2, 0.8, -0.4] } };

function angkaTex(n, warna) {
  return teksturKanvas(256, 256, (g, w, hh) => {
    g.fillStyle = "#EBD5A8"; g.fillRect(0, 0, w, hh);
    for (let i = 0; i < 18; i++) { g.strokeStyle = `rgba(150,100,50,${0.06 + (i % 3) * 0.03})`; g.lineWidth = 2; g.beginPath(); g.moveTo(0, i * 15); g.bezierCurveTo(80, i * 15 + 6, 170, i * 15 - 6, 256, i * 15 + 3); g.stroke(); }
    g.lineWidth = 14; g.strokeStyle = warna; g.beginPath(); g.roundRect(26, 26, w - 52, hh - 52, 18); g.stroke();
    g.fillStyle = warna; g.font = "bold 160px Fredoka, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(n), w / 2, hh / 2 + 10);
  });
}
// Roda kayu: piringan coklat tua + tutup kancing berwarna.
function roda(warnaTutup, r = 0.19) {
  const g = new THREE.Group();
  g.add(silinder(r, r, 0.1, kayu("#7A4A2A"), { rot: [Math.PI / 2, 0, 0], seg: 28 }), silinder(r * 0.78, r * 0.78, 0.104, kayu("#94603A"), { rot: [Math.PI / 2, 0, 0], seg: 28 }));
  g.add(bola(r * 0.26, plastik(warnaTutup), { pos: [0, 0, 0.06], detail: 2, skala: [1, 1, 0.6] }));
  [0, 1, 2, 3].forEach((i) => { const a = (i * Math.PI) / 2; g.add(bola(r * 0.09, plastik(warnaTutup), { pos: [Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, 0.055], detail: 1 })); });
  return g;
}
// Bebek kayu: badan bulat, ekor runcing, kepala, paruh, pipi merah muda, syal warna, mata berkilau.
export function bebek(warnaSyal = WARNA[0]) {
  const g = new THREE.Group(), kuning = plastik(P.kuning, { roughness: 0.25 });
  g.add(bola(0.3, kuning, { pos: [0, 0.28, 0], detail: 4, skala: [1, 0.85, 1.2] }), m(new THREE.ConeGeometry(0.14, 0.26, 16), kuning, { pos: [0, 0.4, -0.36], rot: [-1.0, 0, 0] }));
  g.add(bola(0.2, kuning, { pos: [0, 0.66, 0.14], detail: 4 }), bola(0.05, kuning, { pos: [0, 0.88, 0.1], detail: 2 }));
  g.add(m(new THREE.CylinderGeometry(0.03, 0.09, 0.18, 14), plastik(P.jingga), { pos: [0, 0.63, 0.37], rot: [Math.PI / 2, 0, 0], skala: [1.4, 1, 0.7] }));
  [-0.09, 0.09].forEach((x) => { g.add(bola(0.035, halus("#111", { roughness: 0.2 }), { pos: [x, 0.71, 0.31], detail: 2 }), bola(0.012, halus("#fff"), { pos: [x + 0.012, 0.725, 0.34], detail: 1 })); g.add(bola(0.04, halus("#F6A6A0"), { pos: [x * 1.55, 0.63, 0.27], detail: 2, skala: [1, 0.6, 0.4] })); });
  g.add(m(new THREE.TorusGeometry(0.17, 0.045, 10, 24), plastik(warnaSyal), { pos: [0, 0.5, 0.1], rot: [Math.PI / 2 - 0.25, 0, 0] }));
  [-1, 1].forEach((sx) => g.add(bola(0.13, plastik("#F0B828"), { pos: [sx * 0.27, 0.3, -0.04], detail: 3, skala: [0.4, 0.7, 1] })));
  return g;
}
// Buah kayu muatan gerbong: apel merah / jeruk / pir hijau, bertangkai + daun + kilap, berwajah kecil.
export function buahKayu(jenis = 0) {
  const g = new THREE.Group(), w = [["#E5484D", 1, 1], ["#F59A2E", 1, 1], ["#9BC94A", 0.9, 1.15]][jenis % 3];
  const mat = plastik(w[0], { roughness: 0.22 });
  g.add(bola(0.32, mat, { pos: [0, 0.34, 0], detail: 4, skala: [w[1], w[2], w[1]] }));
  g.add(silinder(0.025, 0.035, 0.16, kayu("#6A4424"), { pos: [0, 0.72, 0], seg: 8 }));
  g.add(m(new THREE.SphereGeometry(0.11, 12, 8), plastik("#3F9A4A"), { pos: [0.1, 0.74, 0], skala: [1.4, 0.35, 0.8], rot: [0, 0, -0.5] }));
  [-0.09, 0.09].forEach((x) => { g.add(bola(0.035, halus("#111", { roughness: 0.2 }), { pos: [x, 0.42, 0.29], detail: 2 })); g.add(bola(0.04, halus("#F6A6A0"), { pos: [x * 1.7, 0.33, 0.27], detail: 2, skala: [1, 0.6, 0.4] })); });
  g.add(m(new THREE.TorusGeometry(0.05, 0.014, 6, 12, Math.PI), halus("#111"), { pos: [0, 0.33, 0.31], rot: [0, 0, Math.PI] }));
  return g;
}
// Masinis boneka pasak kayu: badan silinder biru, kepala bulat, topi masinis bergaris, di kereta tarik beroda.
function masinis() {
  const g = new THREE.Group();
  g.add(kotak(1.0, 0.16, 1.2, kayu("#7A4A2A"), { pos: [0, 0.3, 0], bulat: 0.04 }));
  [[-0.5, 0.42], [0.5, 0.42], [-0.5, -0.42], [0.5, -0.42]].forEach(([x, z]) => { const r2 = roda(P.merah, 0.22); r2.position.set(x, 0.22, z); r2.rotation.y = (x > 0 ? 0 : Math.PI) + Math.PI / 2; g.add(r2); });
  g.add(silinder(0.36, 0.42, 0.8, plastik(P.biru, { roughness: 0.3 }), { pos: [0, 0.78, 0], seg: 28 }));
  g.add(silinder(0.37, 0.37, 0.08, plastik(P.kuning), { pos: [0, 0.9, 0], seg: 28 }));
  g.add(bola(0.34, kayu("#E9C9A0"), { pos: [0, 1.42, 0], detail: 4 }));
  g.add(silinder(0.36, 0.36, 0.22, plastik("#2E4A8A"), { pos: [0, 1.7, 0], seg: 28 }), silinder(0.37, 0.37, 0.05, plastik("#fff"), { pos: [0, 1.66, 0], seg: 28 }), kotak(0.4, 0.04, 0.2, plastik("#2E4A8A"), { pos: [0, 1.6, 0.32] }));
  [-0.11, 0.11].forEach((x) => { g.add(bola(0.045, halus("#111", { roughness: 0.2 }), { pos: [x, 1.46, 0.31], detail: 2 })); g.add(bola(0.055, halus("#F6A6A0"), { pos: [x * 1.6, 1.36, 0.28], detail: 2, skala: [1, 0.6, 0.4] })); });
  g.add(m(new THREE.TorusGeometry(0.08, 0.02, 6, 14, Math.PI), halus("#111"), { pos: [0, 1.35, 0.32], rot: [0, 0, Math.PI] }));
  return g;
}
// (lama) Induk bebek putih bertopi merah di kereta tarik.
function indukBebek() {
  const g = new THREE.Group(), putih = plastik("#F4F2EE", { roughness: 0.3 });
  g.add(kotak(1.0, 0.16, 1.2, kayu("#7A4A2A"), { pos: [0, 0.3, 0], bulat: 0.04 }));
  [[-0.5, 0.42], [0.5, 0.42], [-0.5, -0.42], [0.5, -0.42]].forEach(([x, z]) => { const r = roda(P.merah, 0.22); r.position.set(x, 0.22, z); r.rotation.y = x > 0 ? 0 : Math.PI; r.rotation.y += Math.PI / 2; g.add(r); });
  g.add(bola(0.5, putih, { pos: [0, 0.82, 0], detail: 4, skala: [1, 0.95, 1.1] }), bola(0.34, putih, { pos: [0, 1.38, 0.16], detail: 4 }));
  g.add(m(new THREE.SphereGeometry(0.36, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), plastik(P.merah, { roughness: 0.2 }), { pos: [0, 1.48, 0.12], rot: [0.25, 0, 0] }));
  g.add(m(new THREE.TorusGeometry(0.3, 0.07, 10, 28), plastik(P.biru), { pos: [0, 1.12, 0.1], rot: [Math.PI / 2 - 0.2, 0, 0] }));
  g.add(m(new THREE.CylinderGeometry(0.04, 0.12, 0.24, 14), plastik(P.jingga), { pos: [0, 1.32, 0.52], rot: [Math.PI / 2, 0, 0], skala: [1.4, 1, 0.7] }));
  [-0.12, 0.12].forEach((x) => { g.add(bola(0.05, halus("#111", { roughness: 0.2 }), { pos: [x, 1.44, 0.46], detail: 2 })); g.add(bola(0.06, halus("#F6A6A0"), { pos: [x * 1.6, 1.3, 0.42], detail: 2, skala: [1, 0.6, 0.4] })); });
  return g;
}
export function gerbong(n) {
  const g = new THREE.Group(), w = WARNA[(n - 1) % 5];
  const sisi = new THREE.MeshStandardMaterial({ map: angkaTex(n, w), roughness: 0.55 });
  const badan = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.82, 0.9), [sisi, sisi, kayu("#E2C690"), kayu("#E2C690"), sisi, sisi]);
  badan.position.y = 0.62; badan.castShadow = badan.receiveShadow = true; g.add(badan);
  [[-0.3, 0.5], [0.3, 0.5], [-0.3, -0.5], [0.3, -0.5]].forEach(([x, z]) => { const r = roda(w); r.position.set(x, 0.2, z); if (z < 0) r.rotation.y = Math.PI; r.userData.roda = 1; g.add(r); });
  g.add(silinder(0.035, 0.035, 0.3, kayu("#7A4A2A"), { pos: [0.55, 0.3, 0], rot: [0, 0, Math.PI / 2] }));
  return g;
}

export function setup(ctx) {
  const S = panggung(ctx, { preset: "hangat", fov: 34, dof: { fokus: 4, bukaan: 0.0022, maks: 0.008 }, ao: { kuat: 0.8, radius: 0.3 }, ubah: { bg: "#F1E6CF", fog: ["#F1E6CF", 12, 30], exp: 1.05 } });
  const { scene, camera } = S;
  scene.add(kotak(30, 0.2, 30, kayu("#E3C99A", { ulang: [8, 8] }), { pos: [0, -0.1, 0], cast: false }));
  scene.add(kotak(30, 8, 0.2, kayu("#E8D3A8", { ulang: [6, 2] }), { pos: [0, 4, -4.5], cast: false }));
  // karpet mint dengan jalur putus-putus
  const karpet = teksturKanvas(512, 512, (c, w, hh) => { c.fillStyle = "#CDE7DA"; c.fillRect(0, 0, w, hh); c.fillStyle = "#F3F0E4"; c.fillRect(0, hh * 0.38, w, hh * 0.24); c.strokeStyle = "#D8C39A"; c.lineWidth = 8; c.setLineDash([22, 22]); c.beginPath(); c.moveTo(0, hh / 2); c.lineTo(w, hh / 2); c.stroke(); });
  scene.add(m(new THREE.PlaneGeometry(9, 5), new THREE.MeshStandardMaterial({ map: karpet, roughness: 1 }), { pos: [-0.5, 0.01, 0], rot: [-Math.PI / 2, 0, 0], cast: false }));
  const kereta = new THREE.Group(); scene.add(kereta);
  const ind = masinis(); ind.position.x = 1.25; kereta.add(ind);
  const G = [1, 2, 3, 4, 5].map((n, i) => { const g = gerbong(n); g.position.x = -i * 1.12; kereta.add(g); return g; });
  const B = G.map((g, i) => { const b = buahKayu(i); b.scale.setScalar(0.95); b.position.y = 1.03; g.add(b); b.visible = false; return b; });
  // gambang kayu: dua rel + bilah warna-warni berpaku + pemukul
  const menara = new THREE.Group(); menara.position.set(2.3, 0, -2.2); menara.rotation.y = -0.5; scene.add(menara);
  [-0.45, 0.45].forEach((z) => menara.add(kotak(1.9, 0.14, 0.12, kayu("#8A5A34"), { pos: [0, 0.07, z], bulat: 0.03 })));
  [P.merah, P.jingga, P.kuning, P.hijau, P.biru, P.ungu].forEach((c, i) => { const L = 1.1 - i * 0.1; menara.add(kotak(0.24, 0.1, L, plastik(c, { roughness: 0.25 }), { pos: [-0.75 + i * 0.3, 0.19, 0], bulat: 0.03 })); [-1, 1].forEach((sz) => menara.add(bola(0.035, halus("#C9CED4", { metalness: 0.6 }), { pos: [-0.75 + i * 0.3, 0.25, sz * (L / 2 - 0.12)], detail: 2 }))); });
  const pemukul = new THREE.Group(); pemukul.add(silinder(0.03, 0.03, 0.9, kayu("#E2C690"), { rot: [0, 0, Math.PI / 2] }), bola(0.09, plastik(P.merah), { pos: [-0.45, 0, 0], detail: 3 })); pemukul.position.set(0.3, 0.42, 0.75); pemukul.rotation.y = 0.4; menara.add(pemukul);
  // rumah mainan
  const rumah = new THREE.Group(); rumah.position.set(-3.4, 0, -2.6); scene.add(rumah);
  rumah.add(kotak(1.3, 1.1, 1.1, kayu("#EBD5A8"), { pos: [0, 0.55, 0], bulat: 0.03 }));
  [-1, 1].forEach((sx) => rumah.add(kotak(0.82, 0.08, 1.3, plastik(P.merah, { roughness: 0.3 }), { pos: [sx * 0.33, 1.38, 0], rot: [0, 0, -sx * 0.65] })));
  rumah.add(kotak(0.3, 0.5, 0.04, plastik(P.biru), { pos: [-0.3, 0.27, 0.56] }), kotak(0.28, 0.24, 0.04, plastik(P.kuning), { pos: [0.3, 0.6, 0.56] }));
  // balok kayu & bola
  scene.add(kotak(0.5, 0.5, 0.5, kayu("#7A4A2A"), { pos: [3.6, 0.75, -0.9], bulat: 0.04, rot: [0, 0.3, 0] }), kotak(0.55, 0.5, 0.55, plastik(P.kuning), { pos: [3.6, 0.25, -0.9], bulat: 0.04 }), bola(0.45, plastik(P.hijau, { roughness: 0.3 }), { pos: [-3.6, 0.45, 0.9], detail: 4 }));
  const kam = jalurKamera(ctx.A, STASIUN);
  ctx.render = (t) => {
    camera.position.set(...kam.kam(t)); camera.lookAt(...kam.lihat(t));
    if (S.bokeh) S.bokeh.uniforms.focus.value = camera.position.distanceTo(new THREE.Vector3(...kam.lihat(t)));
    const a = ctx.A.find((x) => t >= x.t0 && t < x.t1) || ctx.A[ctx.A.length - 1];
    const n = a.jumlah ?? 0;
    kereta.position.x = 0.8 + Math.min(t, ctx.total) * 0.05;
    G.forEach((g) => g.children.forEach((c) => c.userData.roda && (c.rotation.z = -t * 3)));
    ind.rotation.z = Math.sin(t * 6) * 0.015;
    B.forEach((b, i) => {
      b.visible = i < n;
      if (i === n - 1) { const k = Math.min(1, (t - a.t0) / 0.5); b.position.y = 1.03 + (1 - k) * 1.5 + Math.sin(k * Math.PI) * 0.3; }
      else b.position.y = 1.03 + Math.abs(Math.sin(t * 6 + i)) * 0.05;
    });
    S.gambar();
  };
  ctx.papan = ctx.lapis("papan", 50);
}
// Papan kayu: deret angka 1–5 (menyala sampai a.jumlah) + kalimat berwarna.
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:170px;left:50%;transform:translateX(-50%);background:linear-gradient(180deg,#E2C68F,#C9A469);border:6px solid #9C7740;border-radius:30px;padding:18px 40px 22px;text-align:center;box-shadow:0 12px 0 #8A6534,0 20px 30px rgba(0,0,0,.25);white-space:nowrap` }, ctx.papan);
  const deret = h("div", { style: "display:flex;gap:10px;justify-content:center;margin-bottom:10px" }, b);
  [1, 2, 3, 4, 5].forEach((n) => h("div", { style: `width:68px;height:68px;border-radius:50%;background:${n <= (a.jumlah || 0) ? WARNA[n - 1] : "#F1E3C2"};color:${n <= (a.jumlah || 0) ? "#fff" : "#B8A07A"};font:700 38px Fredoka;display:grid;place-items:center;border:3px solid #fff`, text: n }, deret));
  const k = h("div", { style: `font:700 86px Fredoka;color:${a.warna || WARNA[((a.jumlah || 1) - 1) % 5]};-webkit-text-stroke:3px #fff;paint-order:stroke fill` }, b);
  ctx.tl.fromTo(b, { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(2)", immediateRender: false }, a.t0);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(k, a, ctx.tl, { mode: "pop" });
}
export const adegan = { default() {} };

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { stasiun: "lebar", jumlah: 0, teks: "Ayo hitung buahnya!", warna: P.biru, dur: 2.4 },
    { stasiun: "dekat", jumlah: 1, teks: "Satu apel!", dur: 1.8 },
    { stasiun: "dekat", jumlah: 2, teks: "Dua!", dur: 1.8 },
    { stasiun: "dekat", jumlah: 3, teks: "Tiga!", dur: 1.8 },
    { stasiun: "deret", jumlah: 5, teks: "Lima buah, hebat!", warna: P.hijau, dur: 2.6 },
  ],
};
