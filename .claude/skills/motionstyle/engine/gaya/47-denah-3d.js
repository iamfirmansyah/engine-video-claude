// 47 · Denah ke Ruang 3D — denah garis hitam di kertas → dinding putih bertutup hitam naik (pintu & jendela) →
// rumah boneka terpotong penuh perabot (sofa, kasur, dapur, kamar mandi) dengan label ruangan bertiang →
// kamera masuk ruang tamu → atap genteng turun + kartu harga. Putih bersih, kayu muda, aksen merah.
import { h, kata, masuk } from "../lib/core.js";
import { panggung, THREE, halus, kotak, m, bola, silinder, jalurKamera, teksturKanvas } from "../lib/tiga.js";

export const info = {
  nama: "Denah ke Ruang 3D",
  palet: { kertas: "#F1F3ED", dinding: "#FAFAF7", tutup: "#1E1E1E", lantai: "#D9C3A0", hijau: "#8DB596", merah: "#C8322B", teks: "#2A2A2A" },
  font: ["Inter 600 (label ruangan 30px, kapital merah 18px)", "EB Garamond (kartu ruangan & harga)"],
  catatan: "RUANG = [{nama, x, z, w, d, lantai}] dalam meter. a.naik = 0..1 tinggi dinding; a.label3d tampilkan label; a.atap turunkan atap. Adegan: ruang (kartu centang perubahan) · harga (kartu rencana).",
};
const P = info.palet;
export const RUANG = [
  { nama: "Ruang Tamu", x: -1.5, z: 1.5, w: 3, d: 3, lantai: "kayu" },
  { nama: "Kamar Tidur 1", x: 1.5, z: 1.5, w: 3, d: 3, lantai: "kayu2" },
  { nama: "Dapur", x: -2, z: -1.5, w: 2, d: 3, lantai: "ubin" },
  { nama: "Kamar Mandi", x: 0, z: -1.5, w: 2, d: 3, lantai: "ubinBiru" },
  { nama: "Kamar Tidur 2", x: 2, z: -1.5, w: 2, d: 3, lantai: "kayu2" },
];
export const STASIUN = {
  denah: { kamera: [0.01, 14, 0.6], lihat: [0, 0, 0.3] },
  iso: { kamera: [5.6, 9.6, 8.6], lihat: [0, 0, 0.2] },
  tamu: { kamera: [0.5, 3.3, 0.2], lihat: [-1.5, 0.15, 1.75] },
  luar: { kamera: [8.5, 7.5, 11.5], lihat: [0, 0.8, 0.4] },
};
const H = 1.5, T = 0.12;

function lantai(jenis) {
  const t = {
    kayu: (g, w, hh) => { for (let i = 0; i < 16; i++) { g.fillStyle = ["#D9B98A", "#D2AF7E", "#DEC195"][i % 3]; g.fillRect(0, (i * hh) / 16, w, hh / 16); g.fillStyle = "rgba(90,60,30,.25)"; g.fillRect(0, (i * hh) / 16, w, 1.5); g.fillRect(((i * 37) % 7) * 36, (i * hh) / 16, 1.5, hh / 16); } },
    kayu2: (g, w, hh) => { for (let i = 0; i < 16; i++) { g.fillStyle = ["#E6CFA8", "#E0C79E", "#EAD5B1"][i % 3]; g.fillRect((i * w) / 16, 0, w / 16, hh); g.fillStyle = "rgba(90,60,30,.18)"; g.fillRect((i * w) / 16, 0, 1.5, hh); } },
    ubin: (g, w, hh) => { g.fillStyle = "#ECE7DD"; g.fillRect(0, 0, w, hh); g.strokeStyle = "rgba(0,0,0,.12)"; for (let i = 0; i <= w; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, hh); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } },
    ubinBiru: (g, w, hh) => { g.fillStyle = "#D5E5EA"; g.fillRect(0, 0, w, hh); g.strokeStyle = "rgba(40,80,100,.18)"; for (let i = 0; i <= w; i += 21) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, hh); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } },
  }[jenis];
  return new THREE.MeshStandardMaterial({ map: teksturKanvas(256, 256, t, [1, 1]), roughness: 0.75 });
}

export function setup(ctx) {
  const S = panggung(ctx, { preset: "putih", fov: 50, ao: { kuat: 0.9, radius: 0.3 }, ubah: { fog: ["#F1F3ED", 30, 90], exp: 0.85, hemi: ["#FFFFFF", "#B8B2A4", 1.05], sun: ["#FFF4E0", 2.1, [5, 10, 7]] }, bayangLuas: 9 });
  const { scene, camera } = S;
  const grid = teksturKanvas(512, 512, (g, w, hh) => { g.fillStyle = P.kertas; g.fillRect(0, 0, w, hh); g.strokeStyle = "rgba(60,90,140,.08)"; for (let i = 0; i < w; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, hh); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, [8, 8]);
  scene.add(kotak(60, 0.05, 60, new THREE.MeshStandardMaterial({ map: grid, roughness: 1 }), { pos: [0, -0.04, 0], cast: false }));
  const halaman = new THREE.Group(); scene.add(halaman);
  halaman.add(kotak(11, 0.04, 12, halus("#BFD6AE", { roughness: 1 }), { pos: [0, -0.01, 1], cast: false }), kotak(1.4, 0.03, 3.6, halus("#D3CEC2"), { pos: [-0.8, 0.01, 5], cast: false }), kotak(2.2, 0.03, 4, halus("#CFCAC0"), { pos: [3.6, 0.01, 5], cast: false }));
  const mobil = new THREE.Group(); mobil.add(kotak(1.25, 0.42, 2.3, halus("#E4E7EA", { roughness: 0.3 }), { pos: [0, 0.36, 0], bulat: 0.16 }), kotak(1.05, 0.38, 1.2, halus("#8FA5B8", { roughness: 0.15 }), { pos: [0, 0.72, -0.1], bulat: 0.14 }));
  for (const [x, z] of [[-0.6, 0.75], [0.6, 0.75], [-0.6, -0.75], [0.6, -0.75]]) mobil.add(silinder(0.2, 0.2, 0.14, halus("#2A2A2A"), { pos: [x, 0.2, z], rot: [0, 0, Math.PI / 2], seg: 14 }));
  mobil.position.set(3.6, 0, 5.2); halaman.add(mobil);
  [[-4.3, 3.8, 0.8], [-4.4, -2.6, 0.7], [4.4, -2.8, 0.75], [4.6, 1.2, 0.55]].forEach(([x, z, r]) => { const p = new THREE.Group(); p.add(silinder(0.08, 0.11, 0.9, halus("#8A6A4A"), { pos: [0, 0.45, 0] }), bola(r, halus("#7FAE7A"), { pos: [0, 1.15, 0], detail: 2 }), bola(r * 0.7, halus("#93BE88"), { pos: [r * 0.4, 1.4, 0.1], detail: 2 })); p.position.set(x, 0, z); halaman.add(p); });
  for (let i = 0; i < 9; i++) halaman.add(bola(0.22, halus(i % 2 ? "#86B27F" : "#9CC492"), { pos: [-3.2 + i * 0.32, 0.15, 3.6], detail: 1, skala: [1, 0.8, 1] }));

  // lantai ruangan
  scene.add(kotak(6.24, 0.06, 6.24, halus("#E9E6DF"), { pos: [0, 0.02, 0], cast: false }));
  RUANG.forEach((r) => scene.add(kotak(r.w - 0.02, 0.02, r.d - 0.02, lantai(r.lantai), { pos: [r.x, 0.06, r.z], cast: false })));

  // dinding: segmen putih + tutup hitam (dari atas = garis denah). celah = [awal, akhir, "pintu"|"jendela"]
  const dinding = new THREE.Group(); scene.add(dinding);
  const putih = halus(P.dinding, { roughness: 0.9 }), hitam = halus(P.tutup, { roughness: 0.6 }), kaca = halus("#BFD9E6", { roughness: 0.1, transparent: true, opacity: 0.55 });
  const blok = (x, z, w, d, y0, y1) => { dinding.add(kotak(w, y1 - y0, d, putih, { pos: [x, (y0 + y1) / 2, z] })); if (y1 === H) dinding.add(kotak(w + 0.01, 0.05, d + 0.01, hitam, { pos: [x, H + 0.025, z], cast: false })); };
  const seg = (sumbu, tetap, a0, a1, celah = []) => {
    const pos = (u, w, y0, y1) => (sumbu === "x" ? blok(u, tetap, w, T, y0, y1) : blok(tetap, u, T, w, y0, y1));
    let u = a0;
    for (const [c0, c1, jenis] of [...celah, [a1, a1, null]]) {
      if (c0 > u) pos((u + c0) / 2, c0 - u, 0, H);
      if (jenis === "jendela") { pos((c0 + c1) / 2, c1 - c0, 0, 0.55); dinding.add(sumbu === "x" ? kotak(c1 - c0, 0.6, 0.03, kaca, { pos: [(c0 + c1) / 2, 0.85, tetap], cast: false }) : kotak(0.03, 0.6, c1 - c0, kaca, { pos: [tetap, 0.85, (c0 + c1) / 2], cast: false })); pos((c0 + c1) / 2, c1 - c0, 1.15, H); }
      if (jenis === "pintu") pos((c0 + c1) / 2, c1 - c0, 1.25, H);
      u = Math.max(u, c1);
    }
  };
  seg("x", 3, -3.06, 3.06, [[-2.6, -1.6, "jendela"], [-1.1, -0.3, "pintu"], [0.7, 2.3, "jendela"]]);
  seg("x", -3, -3.06, 3.06, [[-2.5, -1.5, "jendela"], [1.5, 2.5, "jendela"]]);
  seg("z", -3, -3, 3, [[0.8, 2.2, "jendela"]]);
  seg("z", 3, -3, 3, [[0.8, 2.2, "jendela"], [-2.2, -0.8, "jendela"]]);
  seg("x", 0, -3, 3, [[-1.9, -1.1, "pintu"], [-0.4, 0.4, "pintu"], [1.6, 2.4, "pintu"]]);
  seg("z", 0, 0, 3, [[0.4, 1.2, "pintu"]]);
  seg("z", -1, -3, 0);
  seg("z", 1, -3, 0);

  // perabot
  const per = new THREE.Group(); scene.add(per);
  const tambah = (...x) => per.add(...x);
  const sage = halus("#9FBFA8"), krem = halus("#F4F0E8"), kayu = halus("#B88A5E", { roughness: 0.6 }), kayuM = halus("#D8B98E", { roughness: 0.6 });
  // ruang tamu: sofa L, karpet, meja kopi, TV, tanaman, lampu lantai
  tambah(kotak(1.9, 0.22, 0.75, sage, { pos: [-1.7, 0.2, 2.45], bulat: 0.06 }), kotak(1.9, 0.42, 0.18, sage, { pos: [-1.7, 0.42, 2.78], bulat: 0.07 }), kotak(0.75, 0.22, 1.0, sage, { pos: [-2.38, 0.2, 1.6], bulat: 0.06 }), kotak(0.18, 0.42, 1.0, sage, { pos: [-2.78, 0.42, 1.6], bulat: 0.07 }));
  for (const x of [-2.2, -1.6, -1.0]) tambah(kotak(0.5, 0.12, 0.5, halus("#B7D0BC"), { pos: [x, 0.36, 2.5], bulat: 0.05 }));
  tambah(kotak(1.7, 0.02, 1.3, halus("#D9917C"), { pos: [-1.55, 0.08, 1.55], cast: false }), kotak(0.9, 0.06, 0.55, kayuM, { pos: [-1.45, 0.38, 1.5], bulat: 0.02 }));
  for (const [x, z] of [[-1.82, 1.3], [-1.08, 1.3], [-1.82, 1.7], [-1.08, 1.7]]) tambah(kotak(0.05, 0.3, 0.05, kayu, { pos: [x, 0.2, z] }));
  tambah(kotak(0.12, 0.1, 0.12, halus("#E4795B"), { pos: [-1.5, 0.46, 1.5] }));
  tambah(kotak(1.4, 0.4, 0.35, kayu, { pos: [-1.4, 0.25, 0.3] }), kotak(1.1, 0.62, 0.05, halus("#1E1E1E", { roughness: 0.3 }), { pos: [-1.4, 0.78, 0.25] }));
  tambah(silinder(0.16, 0.12, 0.3, halus("#E6DDD0"), { pos: [-0.35, 0.2, 2.6] }), bola(0.32, halus("#6FA06F"), { pos: [-0.35, 0.6, 2.6], detail: 1 }), bola(0.22, halus("#86B27F"), { pos: [-0.2, 0.85, 2.5], detail: 1 }));
  tambah(silinder(0.02, 0.02, 1.1, halus("#333"), { pos: [-2.75, 0.6, 0.45] }), silinder(0.12, 0.18, 0.2, halus("#F3E6C8"), { pos: [-2.75, 1.2, 0.45], seg: 16 }));
  // kamar tidur 1: kasur, bantal, selimut, nakas, lemari, karpet
  tambah(kotak(1.7, 0.22, 2.0, kayu, { pos: [1.7, 0.16, 1.85], bulat: 0.04 }), kotak(1.6, 0.2, 1.9, krem, { pos: [1.7, 0.36, 1.85], bulat: 0.08 }), kotak(1.7, 0.6, 0.1, kayu, { pos: [1.7, 0.4, 2.85], bulat: 0.03 }));
  for (const x of [1.3, 2.1]) tambah(kotak(0.6, 0.14, 0.36, halus("#FFFFFF"), { pos: [x, 0.52, 2.55], bulat: 0.06 }));
  tambah(kotak(1.64, 0.1, 1.15, halus("#A9C7B0"), { pos: [1.7, 0.5, 1.4], bulat: 0.05 }), kotak(1.64, 0.04, 0.25, halus("#F0E6D4"), { pos: [1.7, 0.55, 1.95] }));
  for (const x of [0.6, 2.8]) tambah(kotak(0.36, 0.4, 0.36, kayuM, { pos: [x, 0.24, 2.7] }), silinder(0.08, 0.1, 0.2, halus("#F3E6C8"), { pos: [x, 0.55, 2.7], seg: 12 }));
  tambah(kotak(1.2, 1.3, 0.45, halus("#EFE9DF"), { pos: [2.2, 0.7, 0.3] }), kotak(0.02, 1.2, 0.01, halus("#B5ADA0"), { pos: [2.2, 0.72, 0.53], cast: false }));
  tambah(kotak(1.2, 0.02, 0.8, halus("#E7C9A8"), { pos: [1.7, 0.08, 0.75], cast: false }));
  // dapur: konter L, kompor, wastafel, kulkas, meja makan
  tambah(kotak(1.86, 0.8, 0.55, krem, { pos: [-2.05, 0.46, -2.66] }), kotak(1.9, 0.05, 0.6, halus("#3E3E40"), { pos: [-2.05, 0.88, -2.66] }), kotak(0.55, 0.8, 1.0, krem, { pos: [-2.66, 0.46, -1.85] }), kotak(0.6, 0.05, 1.04, halus("#3E3E40"), { pos: [-2.66, 0.88, -1.85] }));
  for (const [x, z] of [[-1.55, -2.75], [-1.3, -2.75], [-1.55, -2.55], [-1.3, -2.55]]) tambah(silinder(0.07, 0.07, 0.02, halus("#111"), { pos: [x, 0.92, z], seg: 12 }));
  tambah(kotak(0.4, 0.04, 0.3, halus("#C9D4DA", { roughness: 0.2 }), { pos: [-2.3, 0.91, -2.7] }), kotak(0.6, 1.5, 0.55, halus("#F7F7F5", { roughness: 0.3 }), { pos: [-2.66, 0.8, -0.6], bulat: 0.04 }));
  tambah(silinder(0.36, 0.36, 0.04, kayuM, { pos: [-1.7, 0.62, -0.9], seg: 20 }), silinder(0.04, 0.06, 0.6, kayu, { pos: [-1.7, 0.3, -0.9] }));
  for (const z of [-1.4, -0.4]) tambah(kotak(0.32, 0.04, 0.32, halus("#E4795B"), { pos: [-1.7, 0.4, z] }), kotak(0.32, 0.36, 0.04, halus("#E4795B"), { pos: [-1.7, 0.6, z + (z < -1 ? -0.15 : 0.15)] }));
  // kamar mandi: kloset, wastafel, area mandi kaca, keset
  tambah(kotak(0.36, 0.36, 0.5, halus("#FFFFFF", { roughness: 0.2 }), { pos: [0.55, 0.22, -2.55], bulat: 0.1 }), kotak(0.42, 0.42, 0.16, halus("#FFFFFF", { roughness: 0.2 }), { pos: [0.55, 0.45, -2.85], bulat: 0.05 }));
  tambah(kotak(0.6, 0.5, 0.4, kayuM, { pos: [-0.5, 0.3, -2.72] }), kotak(0.4, 0.06, 0.3, halus("#FFFFFF", { roughness: 0.2 }), { pos: [-0.5, 0.58, -2.72], bulat: 0.03 }));
  tambah(kotak(0.03, 1.2, 1.0, halus("#CFE6EE", { roughness: 0.05, transparent: true, opacity: 0.45 }), { pos: [0.1, 0.65, -0.9], cast: false }), kotak(0.8, 0.04, 1.0, halus("#E3ECEF"), { pos: [0.55, 0.09, -0.9], cast: false }));
  tambah(kotak(0.6, 0.02, 0.4, halus("#9FBFA8"), { pos: [-0.3, 0.08, -1.6], cast: false }));
  // kamar tidur 2: kasur single, meja belajar, kursi, rak
  tambah(kotak(1.0, 0.2, 1.9, kayu, { pos: [2.4, 0.15, -1.9], bulat: 0.04 }), kotak(0.92, 0.18, 1.8, krem, { pos: [2.4, 0.33, -1.9], bulat: 0.07 }), kotak(0.92, 0.09, 1.0, halus("#E7B98F"), { pos: [2.4, 0.45, -1.55], bulat: 0.04 }), kotak(0.6, 0.12, 0.32, halus("#FFFFFF"), { pos: [2.4, 0.48, -2.6], bulat: 0.05 }));
  tambah(kotak(0.9, 0.05, 0.5, kayuM, { pos: [1.5, 0.7, -0.35] }), kotak(0.05, 0.68, 0.45, kayu, { pos: [1.08, 0.35, -0.35] }), kotak(0.05, 0.68, 0.45, kayu, { pos: [1.92, 0.35, -0.35] }), kotak(0.4, 0.28, 0.04, halus("#333"), { pos: [1.5, 0.88, -0.5] }));
  tambah(kotak(0.38, 0.05, 0.38, halus("#6C8FBF"), { pos: [1.5, 0.42, -0.75] }), kotak(0.38, 0.4, 0.05, halus("#6C8FBF"), { pos: [1.5, 0.62, -0.95] }));

  // atap genteng (turun di adegan "atap")
  const atap = new THREE.Group(); scene.add(atap);
  const gtg = teksturKanvas(256, 256, (g, w, hh) => { g.fillStyle = "#C8643B"; g.fillRect(0, 0, w, hh); for (let i = 0; i < 12; i++) { g.fillStyle = "rgba(0,0,0,.14)"; g.fillRect(0, (i * hh) / 12, w, 3); for (let j = 0; j < 10; j++) { g.fillStyle = "rgba(0,0,0,.07)"; g.fillRect((j * w) / 10 + (i % 2) * 12, (i * hh) / 12, 2, hh / 12); } } }, [3, 3]);
  atap.add(m(new THREE.ConeGeometry(4.95, 1.9, 4, 1), new THREE.MeshStandardMaterial({ map: gtg, flatShading: true, roughness: 0.8 }), { pos: [0, H + 0.95, 0], rot: [0, Math.PI / 4, 0] }), kotak(6.6, 0.12, 6.6, halus("#F4F1EA"), { pos: [0, H + 0.04, 0] }));

  const kam = jalurKamera(ctx.A, STASIUN, { transisi: 1.1, dorong: 0.06 });
  const halusU = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
  const atapA = ctx.A.find((a) => a.atap);
  ctx.render = (t) => {
    camera.position.set(...kam.kam(t)); camera.lookAt(...kam.lihat(t));
    const a = ctx.A.find((x) => t >= x.t0 && t < x.t1) || ctx.A[ctx.A.length - 1];
    const prev = ctx.A[a.i - 1];
    const dari = prev?.naik ?? a.naik ?? 1, ke = a.naik ?? 1, k = halusU((t - a.t0 - 0.2) / 1.3);
    const n = dari + (ke - dari) * k;
    dinding.scale.y = Math.max(0.07, n);
    per.visible = n > 0.35; per.scale.set(1, Math.min(1, Math.max(0.01, (n - 0.35) / 0.65)), 1);
    halaman.visible = true;
    if (atapA) { const u = halusU((t - atapA.t0 - 0.15) / 0.7); atap.visible = t >= atapA.t0; atap.position.y = (1 - u) * 6; } else atap.visible = false;
    const tampil = a.label3d && n > 0.8;
    const muncul = halusU((t - a.t0 - 1.2) / 0.4);
    ctx.labelRuang.forEach(({ el, p }, i) => {
      if (!tampil) { el.style.opacity = 0; return; }
      const v = p.clone().project(camera), s = Math.min(1, Math.max(0, muncul * 1.6 - i * 0.15));
      el.style.opacity = s; el.style.transform = `translate(${(v.x * 0.5 + 0.5) * 1080}px, ${(-v.y * 0.5 + 0.5) * 1920}px) translate(-50%, -100%) scale(${0.6 + 0.4 * s})`;
    });
    S.gambar();
  };
  ctx.overlay = ctx.lapis("overlay", 50);
  const LL = ctx.lapis("label-ruang", 45);
  ctx.labelRuang = RUANG.map((r) => ({
    p: new THREE.Vector3(r.x, 0.1, r.z),
    el: h("div", { style: `position:absolute;left:0;top:0;display:flex;flex-direction:column;align-items:center;transform-origin:50% 100%;opacity:0`, html: `<div style="white-space:nowrap;background:#2F6B52;border-radius:30px;padding:10px 24px;font:600 30px Inter;color:#fff;box-shadow:0 8px 20px rgba(0,0,0,.2)">${r.nama}</div><div style="width:3px;height:60px;background:#2F6B52"></div><div style="width:18px;height:8px;border-radius:50%;background:#2F6B52"></div>` }, LL),
  }));
}
export function teks(ctx, a) {
  if (a.tanpaTeks) return;
  const b = h("div", { style: `position:absolute;top:170px;left:50%;transform:translateX(-50%);white-space:nowrap;background:#fff;border-radius:16px;padding:16px 34px;box-shadow:0 12px 28px rgba(0,0,0,.14);text-align:center` }, ctx.overlay);
  if (a.label) h("div", { style: `font:600 22px Inter;letter-spacing:.16em;color:${P.merah};margin-bottom:4px`, text: a.label.toUpperCase() }, b);
  h("div", { style: `font:600 50px Inter;color:${P.teks}` }, b);
  ctx.tl.fromTo(b, { opacity: 0, y: -24 }, { opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.6)", immediateRender: false }, a.t0 + 0.1);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b.lastChild, a, ctx.tl, { mode: "muncul" });
}
export const adegan = {
  default() {},
  ruang(ctx, a, g) {
    // kartu daftar perubahan ruangan (centang), bukan nomor + ukuran
    const k = h("div", { style: `position:absolute;left:70px;right:70px;bottom:230px;background:#fff;border-radius:18px;padding:24px 32px;box-shadow:0 12px 28px rgba(0,0,0,.16)`, html: `<div style="font:500 52px/1 'EB Garamond';color:${P.teks};margin-bottom:12px">${a.ruang}</div>${(a.daftar || ["Pintu dilebarkan jadi 90 cm", "Pegangan kayu di dinding"]).map((t) => `<div style="font:500 30px Inter;color:#555;margin-top:8px"><span style="color:#2F6B52;font-weight:800">✓</span> ${t}</div>`).join("")}` }, g);
    masuk(ctx.tl, k, a.t0 + 0.8, "kiri");
  },
  harga(ctx, a, g) {
    const k = h("div", { style: `position:absolute;left:80px;right:80px;bottom:220px;background:#fff;border-radius:22px;padding:34px 40px;box-shadow:0 16px 38px rgba(0,0,0,.18)`, html: `<div style="font:600 22px Inter;letter-spacing:.16em;color:#2F6B52">${a.atas || "RENCANA RENOVASI · RUMAH NENEK"}</div><div style="font:500 66px/1.1 'EB Garamond';color:${P.teks}">${a.judul || "Ramah lansia, satu lantai"}</div><div style="font:500 28px Inter;color:#777;margin:8px 0 16px">${a.rinci || "lantai anti-licin · lampu malam · kamar dekat kamar mandi"}</div><div style="font:500 78px/1 'EB Garamond';color:#2F6B52">${a.besar || "Selesai 6 minggu"}</div>` }, g);
    masuk(ctx.tl, k, a.t0 + 0.9, "bawah");
  },
};

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { stasiun: "denah", naik: 0, label: "Rencana renovasi", teks: "Rumah Nenek, digambar ulang", dur: 2.8 },
    { stasiun: "iso", naik: 1, label3d: true, label: "Satu lantai saja", teks: "Tanpa satu anak tangga pun", dur: 3.4 },
    { stasiun: "tamu", naik: 1, pakai: "ruang", ruang: "Ruang Tamu", daftar: ["Pintu dilebarkan jadi 90 cm", "Pegangan kayu di dinding"], label: "Ruang tamu", teks: "Kursi roda bisa lewat", dur: 3.0 },
    { stasiun: "luar", naik: 1, atap: true, pakai: "harga", tanpaTeks: true, teks: "", dur: 3.0 },
  ],
};
