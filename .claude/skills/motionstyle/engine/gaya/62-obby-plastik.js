// 62 · Obby Plastik — game parkour rintangan (Three.js): pijakan plastik mengilap warna-warni melayang di atas lantai lava
// menyala (bloom), avatar boneka plastik kepala besar berwajah dilukis (ekspresi senang/kaget), nametag & gelembung chat
// menempel di atas kepala, pijakan ungu berkedip lalu hilang, jatuh → "poof" kubus putih → muncul lagi di checkpoint,
// penghitung jatuh di HUD, teman datang, lompat beruntun bareng, gerbang "TAHAP 8" + konfeti kubus.
// Teks Baloo 2 tebal putih bergaris gelap + kata kuning. Desain sendiri: tanpa nama/logo/avatar/aset game mana pun.
import { h, kata, rng, clamp, smooth } from "../lib/core.js";
import { panggung, THREE, jalurKamera, teksturKanvas, plastik, RoundedBoxGeometry } from "../lib/tiga.js";

export const info = {
  nama: "Obby Plastik",
  palet: { langit: "#3FA9FF", lava: "#FF5A1A", merah: "#FF4D5E", biru: "#3D7BFF", kuning: "#FFC93C", hijau: "#2FD27A", ungu: "#A65BFF", kulit: "#F2C39A", gelap: "#1A1F36" },
  font: ["Baloo 2 800 (teks 74px)", "Rubik 600 (nametag, chat, HUD)"],
  catatan: "Adegan lewat a.stasiun: luas | lompat (lompat 3 pijakan, ungu hilang, jatuh, poof, muncul lagi; a.jatuh = angka awal penghitung) | teman (teman muncul + chat a.chat) | finish (lompat beruntun berdua → gerbang + konfeti). avatar({kaos, celana, rambut, kulit}) → {g, kepala, tL, tR, kL, kR, muka(e)}; e: senang|kaget.",
};
const P = info.palet;
export const STASIUN = {
  luas: { kamera: [-0.1, 2.3, 4.2], lihat: [-0.5, 0.4, -5] },
  lompat: { kamera: [13, 2.4, -8.6], lihat: [0, 0.4, -8.6] },
  teman: { kamera: [2.8, 2.6, 5.6], lihat: [0.05, 1.55, 0] },
  finish: { kamera: [2.2, 3.0, -9.2], lihat: [0, 2.0, -16.6] },
};
// pijakan: p = tengah permukaan atas, s = ukuran
const PLAT = [
  { p: [0, 0, 0], s: [3.2, 0.6, 3.2], w: P.hijau },
  { p: [1.3, 0, -3.8], s: [1.7, 0.5, 1.7], w: P.merah },
  { p: [-1.1, 0.35, -7.0], s: [1.7, 0.5, 1.7], w: P.biru },
  { p: [0.9, 0.7, -10.2], s: [1.7, 0.5, 1.7], w: P.ungu },
  { p: [-0.7, 1.05, -13.4], s: [1.7, 0.5, 1.7], w: P.kuning },
  { p: [0, 1.4, -16.8], s: [3.4, 0.6, 3.4], w: P.hijau },
];
const LAVA = -3.8, SK = 0.62; // tinggi lava, skala avatar
const atas = (i, dx = 0, dz = 0) => [PLAT[i].p[0] + dx, PLAT[i].p[1], PLAT[i].p[2] + dz];
const loncat = (a, b, q, H = 1.3) => [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q + 4 * H * q * (1 - q), a[2] + (b[2] - a[2]) * q];
// Rantai lompatan berurutan: titik[0] → titik[n], mulai t0, tiap lompatan d detik + jeda j.
function rantai(t, titik, t0, d = 0.45, j = 0.05) {
  const n = titik.length - 1;
  if (t <= t0) return { pos: titik[0], udara: false };
  const k = Math.floor((t - t0) / (d + j));
  if (k >= n) return { pos: titik[n], udara: false };
  const q = clamp((t - t0 - k * (d + j)) / d);
  return { pos: loncat(titik[k], titik[k + 1], q), udara: q < 1, arah: Math.atan2(titik[k + 1][0] - titik[k][0], titik[k + 1][2] - titik[k][2]) };
}

// Wajah dilukis (kanvas transparan) untuk ditempel di depan kepala.
function wajah(e) {
  return teksturKanvas(256, 192, (c) => {
    c.clearRect(0, 0, 256, 192);
    c.fillStyle = "rgba(255,120,140,.45)"; [[52, 120], [204, 120]].forEach(([x, y]) => { c.beginPath(); c.ellipse(x, y, 22, 13, 0, 0, 7); c.fill(); });
    c.fillStyle = "#1C1626";
    const mata = e === "kaget" ? 30 : 24;
    [[86, 82], [170, 82]].forEach(([x, y]) => { c.beginPath(); c.ellipse(x, y, 15, mata, 0, 0, 7); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(x + 5, y - 9, 6, 0, 7); c.fill(); c.fillStyle = "#1C1626"; });
    c.lineWidth = 9; c.lineCap = "round"; c.strokeStyle = "#1C1626";
    const al = e === "kaget" ? 26 : 40;
    c.beginPath(); c.moveTo(70, al + 6); c.lineTo(100, al); c.moveTo(156, al); c.lineTo(186, al + 6); c.stroke();
    if (e === "kaget") { c.beginPath(); c.ellipse(128, 146, 16, 22, 0, 0, 7); c.fill(); }
    else { c.beginPath(); c.moveTo(98, 128); c.quadraticCurveTo(128, 176, 158, 128); c.closePath(); c.fill(); c.fillStyle = "#FF6F8A"; c.beginPath(); c.ellipse(128, 150, 14, 8, 0, 0, 7); c.fill(); }
  });
}
const MUKA = {};
// Avatar boneka plastik: kepala besar membulat, rambut topi, hoodie berkantong, lengan & kaki berengsel.
export function avatar({ kaos = P.merah, celana = "#2B3A67", rambut = "#3A2418", kulit = P.kulit, kuncir = false } = {}) {
  MUKA.senang ||= wajah("senang"); MUKA.kaget ||= wajah("kaget");
  const g = new THREE.Group();
  const bk = (w, hh, d, c, pos, b = 0.07) => { const x = new THREE.Mesh(new RoundedBoxGeometry(w, hh, d, 3, b), typeof c === "string" ? plastik(c) : c); x.position.set(...pos); x.castShadow = x.receiveShadow = true; return x; };
  const sendi = (pos, isi) => { const p = new THREE.Group(); p.position.set(...pos); isi.forEach((x) => p.add(x)); g.add(p); return p; };
  const kL = sendi([-0.19, 0.72, 0], [bk(0.34, 0.62, 0.36, celana, [0, -0.3, 0]), bk(0.38, 0.18, 0.46, "#F4F4F4", [0, -0.64, 0.04], 0.06)]);
  const kR = sendi([0.19, 0.72, 0], [bk(0.34, 0.62, 0.36, celana, [0, -0.3, 0]), bk(0.38, 0.18, 0.46, "#F4F4F4", [0, -0.64, 0.04], 0.06)]);
  g.add(bk(0.84, 0.8, 0.52, kaos, [0, 1.1, 0], 0.12), bk(0.52, 0.16, 0.04, "#ffffff", [0, 0.92, 0.27], 0.02));
  const lengan = (s) => sendi([s * 0.56, 1.42, 0], [bk(0.27, 0.62, 0.3, kaos, [0, -0.26, 0], 0.1), bk(0.25, 0.22, 0.27, kulit, [0, -0.66, 0], 0.09)]);
  const tL = lengan(-1), tR = lengan(1);
  const kepala = new THREE.Group(); kepala.position.y = 1.52; g.add(kepala);
  kepala.add(bk(0.96, 0.88, 0.88, kulit, [0, 0.46, 0], 0.26), bk(1.02, 0.34, 0.94, rambut, [0, 0.82, -0.02], 0.16), bk(1.02, 0.62, 0.24, rambut, [0, 0.56, -0.36], 0.1));
  if (kuncir) kepala.add(bk(0.3, 0.42, 0.3, rambut, [0, 0.72, -0.56], 0.13));
  const mm = new THREE.MeshBasicMaterial({ map: MUKA.senang, transparent: true, depthWrite: false });
  const dec = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.62), mm); dec.position.set(0, 0.4, 0.445); kepala.add(dec);
  return { g, kepala, tL, tR, kL, kR, muka: (e) => { mm.map = MUKA[e] || MUKA.senang; } };
}

export function setup(ctx) {
  const S = panggung(ctx, { preset: "siang", fov: 42, bloom: [0.35, 0.4, 0.9], ubah: { fog: ["#BFE4FF", 38, 95], hemi: ["#FFFFFF", "#FF9A6A", 0.75], sun: ["#FFF6E8", 2.6, [6, 14, 6]], env: 0.22, exp: 0.95 }, bayangLuas: 14 });
  const { scene, camera } = S;
  const r = rng(62);
  const langit = new THREE.Mesh(new THREE.SphereGeometry(80, 24, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, map: teksturKanvas(16, 512, (c, w, hh) => { const gr = c.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, "#2E8EF0"); gr.addColorStop(0.42, "#8FD0FF"); gr.addColorStop(0.55, "#E8F6FF"); gr.addColorStop(0.62, "#FFC48A"); gr.addColorStop(1, "#FF7A3A"); c.fillStyle = gr; c.fillRect(0, 0, w, hh); }) }));
  langit.renderOrder = -1; scene.add(langit);
  // lantai lava: tekstur gumpalan emisif yang mengalir
  const lavaT = teksturKanvas(256, 256, (c, w, hh) => { c.fillStyle = "#B81E08"; c.fillRect(0, 0, w, hh); for (let i = 0; i < 90; i++) { const x = r() * w, y = r() * hh, rr = 8 + r() * 30; const gr = c.createRadialGradient(x, y, 0, x, y, rr); gr.addColorStop(0, i % 3 ? "#FFB03A" : "#FFE07A"); gr.addColorStop(1, "rgba(255,90,26,0)"); c.fillStyle = gr; c.fillRect(x - rr, y - rr, rr * 2, rr * 2); } }, [14, 14]);
  const lava = new THREE.Mesh(new THREE.PlaneGeometry(140, 140), new THREE.MeshStandardMaterial({ color: "#5A1000", emissive: "#FFFFFF", emissiveMap: lavaT, emissiveIntensity: 1.25, roughness: 0.6 }));
  lava.rotation.x = -Math.PI / 2; lava.position.y = LAVA; scene.add(lava);
  // pijakan
  const plat = PLAT.map((q, i) => { const mtl = plastik(q.w, i === 3 ? { emissive: P.ungu, emissiveIntensity: 0.4 } : {}); const x = new THREE.Mesh(new RoundedBoxGeometry(...q.s, 3, 0.12), mtl); x.position.set(q.p[0], q.p[1] - q.s[1] / 2, q.p[2]); x.castShadow = x.receiveShadow = true; scene.add(x); return x; });
  // cincin checkpoint menyala + bendera
  const cincin = [0, 5].map((i) => { const c = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.06, 8, 48), new THREE.MeshBasicMaterial({ color: "#B6FFD6" })); c.rotation.x = -Math.PI / 2; c.position.set(PLAT[i].p[0], PLAT[i].p[1] + 0.02, PLAT[i].p[2]); scene.add(c); return c; });
  const bendera = (teks, pos) => { const b = new THREE.Group(); const tiang = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 10), plastik("#F4F4F4")); tiang.position.y = 1.1; const kain = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.6, 0.05), new THREE.MeshStandardMaterial({ map: teksturKanvas(180, 120, (c) => { c.fillStyle = P.hijau; c.fillRect(0, 0, 180, 120); c.fillStyle = "#fff"; c.font = "800 84px 'Baloo 2'"; c.textAlign = "center"; c.fillText(teks, 90, 98); }) })); kain.position.set(0.47, 1.85, 0); b.add(tiang, kain); b.position.set(...pos); b.traverse((x) => (x.castShadow = true)); scene.add(b); return kain; };
  const kain = bendera("7", [-1.3, 0, -1.2]);
  // gerbang finis
  const gerbang = new THREE.Group();
  [-1.5, 1.5].forEach((x) => { const t = new THREE.Mesh(new RoundedBoxGeometry(0.34, 3, 0.34, 3, 0.1), plastik(P.kuning)); t.position.set(x, 1.5, 0); gerbang.add(t); });
  const papan = new THREE.Mesh(new RoundedBoxGeometry(3.6, 0.8, 0.3, 3, 0.12), new THREE.MeshStandardMaterial({ map: teksturKanvas(360, 80, (c) => { c.fillStyle = P.gelap; c.fillRect(0, 0, 360, 80); c.fillStyle = P.kuning; c.font = "800 58px 'Baloo 2'"; c.textAlign = "center"; c.fillText("TAHAP 8", 180, 62); }), roughness: 0.4 }));
  papan.position.y = 3.1; gerbang.add(papan); gerbang.traverse((x) => (x.castShadow = true));
  gerbang.position.set(PLAT[5].p[0], PLAT[5].p[1], PLAT[5].p[2] - 1.3); scene.add(gerbang);
  // koin berputar
  const koin = [1, 4].map((i) => { const k = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 24), plastik("#FFC93C", { metalness: 0.5, emissive: "#AA7000", emissiveIntensity: 0.3 })); k.rotation.x = Math.PI / 2; k.position.set(PLAT[i].p[0] + 0.6, PLAT[i].p[1] + 2.3, PLAT[i].p[2]); scene.add(k); return k; });
  // pulau hiasan jauh
  const hias = [...Array(14)].map((_, i) => { const a = (i / 14) * Math.PI * 2, d = 20 + r() * 16; const x = new THREE.Mesh(new RoundedBoxGeometry(2 + r() * 3, 0.6 + r(), 2 + r() * 3, 3, 0.2), plastik([P.merah, P.biru, P.kuning, P.hijau, P.ungu, "#FF8FC8"][i % 6])); x.position.set(Math.cos(a) * d, -1 + r() * 6, -8 + Math.sin(a) * d); x.userData.y = x.position.y; x.userData.o = r() * 6; scene.add(x); return x; });
  // avatar
  const dimas = avatar({ kaos: P.merah, celana: "#2B3A67", rambut: "#3A2418" });
  const rani = avatar({ kaos: "#3DD6C8", celana: "#6A4BC9", rambut: "#1E1A2E", kulit: "#D9A27A", kuncir: true });
  [dimas, rani].forEach((a) => { a.g.scale.setScalar(SK); scene.add(a.g); });
  // poof (jatuh), percik muncul, konfeti
  const mPoof = new THREE.MeshStandardMaterial({ color: "#FFFFFF", transparent: true, roughness: 0.8 });
  const poof = [...Array(16)].map((_, i) => { const b = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.32, 0.32, 2, 0.08), mPoof); b.userData.v = [Math.cos(i * 2.4) * (0.8 + r()), 0.6 + r() * 1.4, Math.sin(i * 2.4) * (0.8 + r())]; b.visible = false; scene.add(b); return b; });
  const percik = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.05, 8, 40), new THREE.MeshBasicMaterial({ color: "#FFFFFF", transparent: true })); percik.rotation.x = -Math.PI / 2; percik.visible = false; scene.add(percik);
  const konf = [...Array(80)].map((_, i) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.05), plastik([P.merah, P.biru, P.kuning, P.hijau, P.ungu, "#FF8FC8"][i % 6])); b.userData = { v: [(r() - 0.5) * 5, 4 + r() * 4, (r() - 0.5) * 5], w: r() * 10 }; b.visible = false; scene.add(b); return b; });

  // jadwal dari adegan
  const cari = (s) => ctx.A.find((x) => x.stasiun === s);
  const aL = cari("lompat"), aT = cari("teman"), aF = cari("finish");
  const s1 = aL ? aL.t0 + 0.55 : 99, s3 = s1 + 1.3, tHilang = s3 + 0.25, tJatuh = s3 + 0.5;
  const yB = PLAT[3].p[1], uP = (-3 + Math.sqrt(9 + 24 * (yB - LAVA))) / 12, tPoof = tJatuh + uP, tMuncul = tPoof + 0.45;
  const tRani = aT ? aT.t0 + 0.3 : 99;
  const D0 = [-0.5, 0, 0.35], R0 = [0.6, 0, 0.15];
  const jD = [D0, atas(1, -0.15), atas(2, -0.15), atas(3, -0.15), atas(4, -0.15), atas(5, -0.55, 0.2)];
  const jR = [R0, atas(1, 0.15), atas(2, 0.15), atas(3, 0.15), atas(4, 0.15), atas(5, 0.55, 0.1)];
  const fR = aF ? aF.t0 + 0.2 : 99, fD = aF ? aF.t0 + 0.45 : 99, tFin = fD + 5 * 0.5;

  // HUD + nametag + chat
  const L = ctx.lapis("hud", 45);
  const pil = (top, bg, teks) => h("div", { style: `position:absolute;top:${top}px;right:60px;background:${bg};color:#fff;border:4px solid ${P.gelap};border-radius:18px;padding:6px 20px;font:700 30px Rubik`, text: teks }, L);
  const tahap = pil(130, P.gelap, "TAHAP 7"), jatuh = pil(190, P.merah, "");
  const jAwal = aL?.jatuh ?? 22;
  const tag = (nama, warna) => h("div", { style: `position:absolute;left:0;top:0;transform:translate(-50%,-100%);white-space:nowrap;background:rgba(26,31,54,.72);color:${warna};border-radius:12px;padding:4px 14px;font:700 28px Rubik`, text: nama }, L);
  const tagD = tag("dimas_09", "#FFFFFF"), tagR = tag("rani.zz", "#7DF5E9");
  const gel = (teks) => h("div", { style: `position:absolute;left:0;top:0;transform:translate(-50%,-100%);max-width:440px;background:#fff;color:${P.gelap};border:4px solid ${P.gelap};border-radius:24px;padding:12px 20px;font:600 32px/1.25 Rubik;text-align:center;opacity:0`, text: teks }, L);
  const chatR = gel(aT?.chat || "lompat pas ungunya nyala!"), chatD = gel(aT?.balas || "oke, aku ikut di belakang");
  const v = new THREE.Vector3();
  const pasang = (el, av, naik) => { v.set(av.g.position.x, av.g.position.y + naik, av.g.position.z).project(camera); const ok = av.g.visible && v.z < 1; el.style.display = ok ? "block" : "none"; el.style.left = ((v.x + 1) / 2) * 1080 + "px"; el.style.top = ((1 - v.y) / 2) * 1920 + "px"; };

  // pose avatar
  function pose(av, t, { pos, yaw, udara = false, panik = false, lambai = false, skala = 1 }) {
    av.g.position.set(...pos); av.g.rotation.y = yaw; av.g.scale.setScalar(SK * skala);
    const n = Math.sin(t * 2.2) * 0.06;
    if (panik) { av.tL.rotation.set(-2.7 + Math.sin(t * 22) * 0.4, 0, -0.5); av.tR.rotation.set(-2.7 - Math.sin(t * 22) * 0.4, 0, 0.5); av.kL.rotation.x = Math.sin(t * 18) * 0.6; av.kR.rotation.x = -Math.sin(t * 18) * 0.6; }
    else if (udara) { av.tL.rotation.set(-2.5, 0, -0.2); av.tR.rotation.set(-2.5, 0, 0.2); av.kL.rotation.x = -0.6; av.kR.rotation.x = 0.35; }
    else { av.tL.rotation.set(n, 0, -0.08); av.tR.rotation.set(lambai ? 0 : -n, 0, lambai ? 2.6 + Math.sin(t * 9) * 0.35 : 0.08); av.kL.rotation.x = 0; av.kR.rotation.x = 0; }
    av.kepala.rotation.x = udara ? -0.15 : 0;
  }

  const kam = jalurKamera(ctx.A, STASIUN);
  ctx.render = (t) => {
    camera.position.set(...kam.kam(t)); camera.lookAt(...kam.lihat(t));
    langit.position.copy(camera.position);
    lavaT.offset.set(t * 0.02, t * 0.035);
    lava.material.emissiveIntensity = 1.2 + Math.sin(t * 2) * 0.1;
    hias.forEach((x) => (x.position.y = x.userData.y + Math.sin(t * 0.8 + x.userData.o) * 0.3));
    koin.forEach((k, i) => { k.rotation.z = t * 3 + i; });
    cincin.forEach((c, i) => { const s = 1 + ((t * 0.8 + i * 0.5) % 1) * 0.25; c.scale.setScalar(s); c.material.opacity = 1; });
    kain.rotation.y = Math.sin(t * 3) * 0.15;
    // pijakan ungu: menyala berdenyut; di adegan lompat berkedip lalu hilang sebentar
    const p3 = plat[3];
    p3.material.emissiveIntensity = 0.35 + 0.35 * (0.5 + 0.5 * Math.sin(t * 5));
    p3.visible = !(t > tHilang - 0.45 && t < tHilang && Math.floor(t * 10) % 2) && !(t >= tHilang && t < tMuncul + 0.4);
    // Dimas
    let d = { pos: D0, yaw: Math.PI };
    if (t >= s1 && t < tMuncul) {
      if (t < s3) { const c = rantai(t, jD.slice(0, 3), s1, 0.5, 0.15); d = { pos: c.pos, yaw: c.arah ?? Math.atan2(jD[3][0] - jD[2][0], jD[3][2] - jD[2][2]), udara: c.udara }; }
      else if (t < tJatuh) d = { pos: loncat(jD[2], jD[3], (t - s3) / 0.5), yaw: Math.atan2(jD[3][0] - jD[2][0], jD[3][2] - jD[2][2]), udara: true, panik: t > tHilang };
      else { const u = t - tJatuh; d = { pos: [jD[3][0], yB - 3 * u - 6 * u * u, jD[3][2]], yaw: Math.PI, panik: true }; }
    }
    if (t >= tMuncul) d = { pos: D0, yaw: aT && t > aT.t0 ? 0.9 : Math.PI, skala: smooth((t - tMuncul) / 0.2) };
    if (t >= fD) { const c = rantai(t, jD, fD); d = c.udara ? { pos: c.pos, yaw: c.arah, udara: true } : { pos: c.pos, yaw: t > tFin ? 0.7 : Math.PI, lambai: t > tFin + 0.6 }; }
    dimas.g.visible = !(t >= tPoof && t < tMuncul);
    dimas.muka(d.panik ? "kaget" : "senang");
    pose(dimas, t, d);
    // Rani
    rani.g.visible = t >= tRani;
    let rr = { pos: [R0[0], R0[1] + Math.max(0, 1 - (t - tRani) / 0.3) * 1.4, R0[2]], yaw: -0.55, skala: smooth((t - tRani) / 0.2) };
    if (t >= fR) { const c = rantai(t, jR, fR); rr = c.udara ? { pos: c.pos, yaw: c.arah, udara: true } : { pos: c.pos, yaw: t > fR + 2.5 ? -0.3 : Math.PI, lambai: t > tFin + 0.3 }; }
    pose(rani, t, rr);
    // poof di lava, percik di checkpoint
    const qp = (t - tPoof) / 0.6;
    poof.forEach((b) => { b.visible = qp > 0 && qp < 1; if (!b.visible) return; const [vx, vy, vz] = b.userData.v; b.position.set(jD[3][0] + vx * qp, LAVA + 0.3 + vy * qp, jD[3][2] + vz * qp); b.scale.setScalar(1 - qp * 0.7); }); mPoof.opacity = 1 - Math.max(0, qp);
    const pc = [[tMuncul, D0], [tRani, R0]].find(([t0]) => t > t0 && t < t0 + 0.5);
    percik.visible = !!pc;
    if (pc) { const q = (t - pc[0]) / 0.5; percik.position.set(pc[1][0], 0.05, pc[1][2]); percik.scale.setScalar(0.4 + q * 1.4); percik.material.opacity = 1 - q; }
    konf.forEach((b, i) => { const u = t - tFin - (i % 8) * 0.02; b.visible = u > 0; if (!b.visible) return; const [vx, vy, vz] = b.userData.v; b.position.set(PLAT[5].p[0] + vx * u, PLAT[5].p[1] + 0.5 + vy * u - 4.9 * u * u * 0.5, PLAT[5].p[2] + vz * u); b.rotation.set(u * b.userData.w, u * 5, 0); });
    // HUD
    jatuh.textContent = "JATUH " + (t >= tPoof ? jAwal + 1 : jAwal);
    tahap.textContent = t > tFin ? "TAHAP 8" : "TAHAP 7";
    tahap.style.background = t > tFin ? P.hijau : P.gelap;
    pasang(tagD, dimas, 2.0); pasang(tagR, rani, 2.0);
    pasang(chatR, rani, 2.45); pasang(chatD, dimas, 2.45);
    chatR.style.opacity = aT && t > aT.t0 + 0.8 && t < aT.t1 ? 1 : 0;
    chatD.style.opacity = aT && t > aT.t0 + 1.9 && t < aT.t1 ? 1 : 0;
    S.gambar();
  };
  h("div", { style: `position:absolute;top:130px;left:60px;background:#fff;border:4px solid ${P.gelap};border-radius:18px;padding:6px 18px;font:700 30px Rubik;color:${P.gelap}`, text: "▲ " + (ctx.N.merek || "MotionStyle") }, ctx.lapis("merek", 60));
  ctx.teksL = ctx.lapis("teks", 50);
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:${a.teksY || 290}px;left:60px;right:60px;text-align:${a.rata || "left"};font:800 76px/1.05 'Baloo 2';color:#fff;-webkit-text-stroke:3px ${P.gelap};paint-order:stroke fill;text-shadow:0 6px 0 ${P.gelap}` }, ctx.teksL);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "pop", sorot: P.kuning });
}
export const adegan = {
  default() {},
  // finish: panji "TAHAP 8 TERBUKA!" muncul saat avatar kedua mendarat
  finish(ctx, a, g) {
    const b = h("div", { style: `position:absolute;left:0;right:0;top:1430px;text-align:center;opacity:0`, html: `<span style="display:inline-block;background:${P.kuning};color:${P.gelap};border:6px solid ${P.gelap};border-radius:28px;padding:14px 36px;font:800 64px 'Baloo 2';box-shadow:0 10px 0 ${P.gelap}">TAHAP 8 TERBUKA!</span>` }, g);
    ctx.tl.fromTo(b, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2.4)", immediateRender: false }, a.t0 + 3.05);
  },
  cta(ctx, a, g) {
    const k = h("div", { style: `position:absolute;top:1280px;left:70px;right:70px;text-align:center;font:800 70px/1.05 'Baloo 2';color:#fff;-webkit-text-stroke:3px ${P.gelap};paint-order:stroke fill;text-shadow:0 6px 0 ${P.gelap}`, html: `Mau bikin video<br>kayak gini?<br><div style="margin-top:22px;display:inline-block;background:${P.hijau};color:#fff;border:5px solid ${P.gelap};border-radius:26px;padding:12px 30px;font:700 38px Rubik;-webkit-text-stroke:0;text-shadow:none">Komen MAU, link aku kirim</div>` }, g);
    ctx.tl.fromTo(k, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.4, ease: "back.out(2)", immediateRender: false }, a.t0 + 0.1);
  },
};

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { stasiun: "luas", teks: "Tahap 7. Bawahnya *lava semua*.", dur: 3.0 },
    { stasiun: "lompat", jatuh: 22, teks: "Dimas udah *jatuh 23 kali*.", dur: 3.9 },
    { stasiun: "teman", teks: "Terus Rani datang *bawa trik*.", dur: 3.4 },
    { stasiun: "finish", pakai: "finish", teks: "Lompat bareng... *LOLOS!*", dur: 4.2 },
    { stasiun: "finish", pakai: "cta", tanpaTeks: true, teks: "", dur: 2.8 },
  ],
};
