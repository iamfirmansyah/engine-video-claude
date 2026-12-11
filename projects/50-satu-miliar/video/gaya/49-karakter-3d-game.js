// 49 · Karakter 3D Game — tokoh 3D gaya game-avatar: kepala telur besar dengan WAJAH DILUKIS (tekstur kanvas: kelopak,
// alis tebal, mulut kecil, garis rambut), hidung kecil runcing, badan berotot (dada & bahu lebar, lengan besar), sendi siku &
// lutut bola kulit seperti boneka kayu, tangan berjari (buka / kepal / jempol), singlet berlipat bertulisan, celana selutut
// bertali. Set warung kampung kusam: tembok beton retak bernoda, plafon kayu berbalok, rak toples & kardus berlabel, teralis,
// unit AC, rumah plester kuning di seberang. Cahaya matahari samping berbayangan tegas, warna sedikit pudar, butir film,
// vinyet; kamera sangat dekat dari bawah + miring, transisi sapuan blur. Teks meme: sans tebal putih bergaris tipis.
import { h, kata, masuk, rng } from "../lib/core.js";
import { pasangDefs, butir, vinyet } from "../lib/tekstur.js";
import { panggung, THREE, halus, kotak, bola, silinder, m, jalurKamera, teksturKanvas } from "../lib/tiga.js";

export const info = {
  nama: "Karakter 3D Game",
  palet: { beton: "#A9A6A0", plester: "#D9CB8A", kayu: "#6E4A30", lantai: "#9A968E", kaos: "#B8262E", kulit: "#A86E48", kulit2: "#C9906A", kulit3: "#7A4A30", rambut: "#16110E" },
  font: ["Montserrat 800 (teks meme kapital 110px putih, garis 5px)", "Bangers (bunyi kecil merah muda)"],
  catatan: "tokohGame() → {setWajah(eks), setTangan(sisi, mode)}; eks: sombong|senyum|kaget|ngakak|pusing; mode tangan: buka|kepal|jempol. a.pose: pamer|pamer2|ancang|tendang|jatuh; a.roll = kemiringan kamera (rad).",
};
const P = info.palet;
export const STASIUN = {
  pamer: { kamera: [0.6, 1.36, 1.6], lihat: [0.02, 1.5, 0] },
  pamer2: { kamera: [-0.75, 1.42, 1.4], lihat: [0.05, 1.45, 0] },
  ancang: { kamera: [2.7, 1.25, 3.4], lihat: [0.35, 0.9, -0.6] },
  tendang: { kamera: [-0.9, 1.75, 2.6], lihat: [0.2, 1.05, -1.2] },
  tawa: { kamera: [1.5, 1.3, 1.0], lihat: [1.5, 1.08, -1.6] },
  jatuh: { kamera: [1.1, 3.1, 2.2], lihat: [0, 0.12, 0.25] },
};

// ---------- tekstur ----------
const kanvasT = (w, hh, f, ulang) => teksturKanvas(w, hh, f, ulang);
// Wajah dilukis pada bola (UV: depan kepala di u = 0,25 → x 256 dari 1024; khatulistiwa y 256).
function teksWajah(eks, kulit, rambut) {
  return kanvasT(1024, 512, (c) => {
    c.fillStyle = kulit; c.fillRect(0, 0, 1024, 512);
    const rg = c.createRadialGradient(256, 230, 10, 256, 230, 200); rg.addColorStop(0, "rgba(255,230,200,.18)"); rg.addColorStop(1, "rgba(255,230,200,0)"); c.fillStyle = rg; c.fillRect(0, 0, 1024, 512);
    c.fillStyle = "rgba(40,20,10,.18)"; c.fillRect(0, 360, 1024, 152);
    // rambut: atas + garis rambut bergerigi halus, lebih rendah di belakang; cambang di samping
    c.fillStyle = rambut; c.beginPath(); c.moveTo(0, 0); c.lineTo(1024, 0);
    for (let x = 1024; x >= 0; x -= 16) { const d = Math.abs(((x - 256 + 1024) % 1024) - 512) / 512; c.lineTo(x, 135 + (1 - d) * 75 + (x % 32 ? 4 : -4)); }
    c.closePath(); c.fill();
    c.strokeStyle = "rgba(255,255,255,.08)"; c.lineWidth = 2; for (let i = 0; i < 160; i++) { const x = (i * 37) % 1024; c.beginPath(); c.moveTo(x, 10 + (i % 7) * 12); c.lineTo(x + 18, 60 + (i % 5) * 18); c.stroke(); }
    [44, 468].forEach((x) => { c.fillStyle = rambut; c.fillRect(x - 12, 190, 24, 64); }); // cambang di depan telinga (telinga di u 0 & 0,5)
    const I = "#1A0F0A";
    c.lineCap = "round"; c.lineJoin = "round";
    const alis = (dy, miring) => { c.strokeStyle = I; c.lineWidth = 13; [-1, 1].forEach((s) => { c.beginPath(); c.moveTo(256 + s * 24, 202 + dy); c.quadraticCurveTo(256 + s * 54, 190 + dy - miring, 256 + s * 84, 204 + dy + miring * 0.6); c.stroke(); }); };
    const mataBuka = (besar = 1) => [-1, 1].forEach((s) => { const x = 256 + s * 54, y = 240; c.fillStyle = "#F4EFE8"; c.beginPath(); c.ellipse(x, y, 23 * besar, 15 * besar, 0, 0, 7); c.fill(); c.fillStyle = "#2A1A10"; c.beginPath(); c.arc(x - s * 2, y + 1, besar > 1 ? 8 : 10, 0, 7); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(x - s * 2 - 3, y - 3, 2.5, 0, 7); c.fill(); c.strokeStyle = I; c.lineWidth = 5; c.beginPath(); c.ellipse(x, y, 24 * besar, 16 * besar, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke(); });
    const mataTutup = (atas) => [-1, 1].forEach((s) => { const x = 256 + s * 54; c.strokeStyle = I; c.lineWidth = 6; c.beginPath(); if (atas) c.arc(x, 250, 17, Math.PI * 1.15, Math.PI * 1.85); else c.arc(x, 232, 17, Math.PI * 0.15, Math.PI * 0.85); c.stroke(); c.lineWidth = 3; c.beginPath(); c.moveTo(x + s * 16, 240); c.lineTo(x + s * 24, 236); c.stroke(); });
    const silang = () => [-1, 1].forEach((s) => { const x = 256 + s * 54; c.strokeStyle = I; c.lineWidth = 7; c.beginPath(); c.moveTo(x - 13, 228); c.lineTo(x + 13, 252); c.moveTo(x + 13, 228); c.lineTo(x - 13, 252); c.stroke(); });
    if (eks === "sombong") { alis(-10, 6); mataTutup(false); c.fillStyle = "#3A1812"; c.beginPath(); c.ellipse(262, 318, 9, 11, 0, 0, 7); c.fill(); }
    else if (eks === "senyum") { alis(0, 0); mataBuka(); c.strokeStyle = I; c.lineWidth = 6; c.beginPath(); c.moveTo(232, 312); c.quadraticCurveTo(262, 326, 286, 306); c.stroke(); }
    else if (eks === "kaget") { alis(-20, -4); mataBuka(1.25); c.fillStyle = "#2A0E0A"; c.beginPath(); c.ellipse(258, 322, 14, 20, 0, 0, 7); c.fill(); }
    else if (eks === "ngakak") { alis(-8, -6); mataTutup(true); c.fillStyle = "#3A1410"; c.beginPath(); c.moveTo(222, 300); c.quadraticCurveTo(258, 312, 294, 300); c.quadraticCurveTo(290, 352, 258, 354); c.quadraticCurveTo(226, 352, 222, 300); c.fill(); c.fillStyle = "#F4EFE8"; c.fillRect(230, 302, 56, 9); c.fillStyle = "#C2504A"; c.beginPath(); c.ellipse(258, 340, 16, 8, 0, 0, 7); c.fill(); }
    else if (eks === "pusing") { alis(-6, -8); silang(); c.strokeStyle = I; c.lineWidth = 5; c.beginPath(); c.moveTo(230, 318); for (let i = 0; i < 6; i++) c.lineTo(238 + i * 10, i % 2 ? 312 : 324); c.stroke(); }
    c.strokeStyle = "rgba(60,30,15,.35)"; c.lineWidth = 3; [-1, 1].forEach((s) => { c.beginPath(); c.arc(256 + s * 52, 290, 26, s > 0 ? Math.PI * 0.55 : Math.PI * 0.15, s > 0 ? Math.PI * 0.85 : Math.PI * 0.45); c.stroke(); });
  });
}
const teksRambut = (w) => kanvasT(256, 128, (c) => { c.fillStyle = w; c.fillRect(0, 0, 256, 128); c.strokeStyle = "rgba(255,255,255,.12)"; c.lineWidth = 2; for (let i = 0; i < 120; i++) { const x = (i * 23) % 256; c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + 8, 60, x + 4, 128); c.stroke(); } });
// Singlet (UV lathe diputar π: depan u = 0,5): lipatan kain, lubang lengan & leher berkulit, tulisan + barbel.
function teksSinglet(warna, kulit, tulisan) {
  return kanvasT(512, 512, (c) => {
    c.fillStyle = warna; c.fillRect(0, 0, 512, 512);
    const r = rng(12); c.strokeStyle = "rgba(0,0,0,.18)"; c.lineWidth = 3;
    for (let i = 0; i < 26; i++) { const x = r() * 512, y = 120 + r() * 380; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 30, y + 6 - r() * 12, x + 60 + r() * 40, y - 4); c.stroke(); }
    c.strokeStyle = "rgba(255,255,255,.1)"; for (let i = 0; i < 14; i++) { const x = r() * 512, y = 140 + r() * 360; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 50, y + 3); c.stroke(); }
    c.fillStyle = kulit;
    [128, 384].forEach((x) => { c.beginPath(); c.ellipse(x, 0, 92, 150, 0, 0, 7); c.fill(); });
    c.beginPath(); c.ellipse(256, 0, 62, 70, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(0, 0, 50, 34, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(512, 0, 50, 34, 0, 0, 7); c.fill();
    c.strokeStyle = "rgba(0,0,0,.35)"; c.lineWidth = 4; [128, 384].forEach((x) => { c.beginPath(); c.ellipse(x, 0, 92, 150, 0, 0, Math.PI); c.stroke(); }); c.beginPath(); c.ellipse(256, 0, 62, 70, 0, 0, Math.PI); c.stroke();
    if (tulisan) { c.fillStyle = "#EFE3D2"; c.font = "900 58px Impact, 'Arial Black', sans-serif"; c.textAlign = "center"; c.fillText(tulisan, 256, 238); c.fillRect(200, 254, 112, 9); c.fillRect(192, 244, 9, 28); c.fillRect(311, 244, 9, 28); }
  });
}
const teksCelana = () => kanvasT(256, 256, (c) => { c.fillStyle = "#1E2024"; c.fillRect(0, 0, 256, 256); c.strokeStyle = "rgba(255,255,255,.06)"; for (let i = 0; i < 30; i++) { c.beginPath(); c.moveTo((i * 41) % 256, (i * 17) % 256); c.lineTo(((i * 41) % 256) + 30, ((i * 17) % 256) + 4); c.stroke(); } });
const teksKotak = (a, b) => kanvasT(256, 256, (c) => { c.fillStyle = a; c.fillRect(0, 0, 256, 256); c.globalAlpha = 0.6; c.fillStyle = b; for (let i = 0; i < 6; i++) { c.fillRect(i * 44 + 14, 0, 14, 256); c.fillRect(0, i * 44 + 14, 256, 14); } c.globalAlpha = 0.5; c.fillStyle = "#F2E6D8"; for (let i = 0; i < 6; i++) { c.fillRect(i * 44 + 36, 0, 3, 256); c.fillRect(0, i * 44 + 36, 256, 3); } c.globalAlpha = 1; }, [2, 2]);
const teksBatik = () => kanvasT(256, 256, (c) => { c.fillStyle = "#5A3A22"; c.fillRect(0, 0, 256, 256); c.fillStyle = "#E8DCC4"; for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) { const cx = x * 52 + (y % 2) * 26, cy = y * 52 + 20; for (let k = 0; k < 4; k++) { c.save(); c.translate(cx, cy); c.rotate((k * Math.PI) / 2 + Math.PI / 4); c.beginPath(); c.ellipse(0, -10, 5, 10, 0, 0, 7); c.fill(); c.restore(); } c.fillStyle = "#C9772E"; c.beginPath(); c.arc(cx, cy, 3, 0, 7); c.fill(); c.fillStyle = "#E8DCC4"; } }, [2, 2]);
const teksJeans = () => kanvasT(256, 256, (c) => { c.fillStyle = "#3C5C8C"; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 2600; i++) { c.fillStyle = `rgba(255,255,255,${(i % 7) * 0.012})`; c.fillRect((i * 53) % 256, (i * 31) % 256, 2, 1); } c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(100, 0, 40, 256); });
const teksBeton = (dasar) => kanvasT(512, 512, (c) => { const r = rng(5); c.fillStyle = dasar; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 70; i++) { const g = c.createLinearGradient(0, 0, 0, 512); const x = r() * 512; g.addColorStop(0, "rgba(70,60,50,0)"); g.addColorStop(0.3 + r() * 0.4, `rgba(70,60,50,${0.05 + r() * 0.12})`); g.addColorStop(1, "rgba(70,60,50,0)"); c.fillStyle = g; c.fillRect(x, 0, 6 + r() * 30, 512); } for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(${r() < 0.5 ? "255,255,255" : "0,0,0"},${r() * 0.06})`; c.fillRect(r() * 512, r() * 512, 2, 2); } c.strokeStyle = "rgba(40,35,30,.55)"; c.lineWidth = 2; for (let k = 0; k < 3; k++) { let x = 80 + r() * 350, y = 40 + r() * 100; c.beginPath(); c.moveTo(x, y); for (let j = 0; j < 7; j++) { x += (r() - 0.5) * 30; y += 14 + r() * 16; c.lineTo(x, y); } c.stroke(); } c.fillStyle = "rgba(50,45,35,.25)"; c.fillRect(0, 440, 512, 72); }, [2, 1]);
const teksKayu = (a) => kanvasT(256, 256, (c) => { const r = rng(8); c.fillStyle = a; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 60; i++) { c.strokeStyle = `rgba(30,15,5,${0.08 + r() * 0.15})`; c.lineWidth = 1 + r() * 2; const y = r() * 256; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(80, y + (r() - 0.5) * 10, 170, y + (r() - 0.5) * 10, 256, y); c.stroke(); } for (let y = 0; y < 256; y += 64) { c.fillStyle = "rgba(0,0,0,.35)"; c.fillRect(0, y, 256, 3); } }, [2, 2]);
const teksLabel = (teks, w1 = "#2F4F8F", w2 = "#B8262E") => kanvasT(256, 128, (c) => { c.fillStyle = "#F2F0EA"; c.fillRect(0, 0, 256, 128); c.fillStyle = w2; c.fillRect(0, 26, 256, 16); c.fillRect(0, 86, 256, 16); c.fillStyle = w1; c.fillRect(0, 42, 256, 44); c.fillStyle = "#fff"; c.font = "bold 34px Arial, sans-serif"; c.textAlign = "center"; c.fillText(teks, 128, 76); });
const teksBola = () => kanvasT(256, 128, (c) => { c.fillStyle = "#F4F4F2"; c.fillRect(0, 0, 256, 128); c.fillStyle = "#1A1A1A"; [[30, 30], [100, 70], [170, 30], [230, 80], [60, 100], [140, 110], [200, 6]].forEach(([x, y]) => { c.beginPath(); for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2 - Math.PI / 2; c.lineTo(x + Math.cos(a) * 16, y + Math.sin(a) * 14); } c.fill(); }); });
const kapsul = (r, L, mat, o = {}) => m(new THREE.CapsuleGeometry(r, Math.max(0.01, L - r), 6, 16), mat, { pos: [0, -L / 2, 0], ...o });
const tekan = (f) => new THREE.MeshStandardMaterial({ map: f, roughness: 0.92 });

// ---------- tokoh ----------
// Tokoh game-avatar, tinggi ±1,8. baju: "singlet" (tulisan) | "kemeja" (motif: tekstur). topi: null | "peci".
export function tokohGame({ kaos = P.kaos, kulit = P.kulit, rambut = P.rambut, tulisan = "", baju = "singlet", motif = null, celana = "pendek", topi = null, otot = 1 } = {}) {
  const g = new THREE.Group(), K = halus(kulit, { roughness: 0.75 });
  const Bmat = baju === "singlet" ? tekan(teksSinglet(kaos, kulit, tulisan)) : tekan(motif);
  const Cmat = celana === "pendek" ? tekan(teksCelana()) : tekan(teksJeans());
  const prof = [[0, 0.9], [0.17, 0.91], [0.176, 0.98], [0.165, 1.06], [0.2 * otot, 1.2], [0.235 * otot, 1.33], [0.225 * otot, 1.41], [0.15, 1.47], [0.065, 1.5], [0, 1.5]].map(([x, y]) => new THREE.Vector2(x, y));
  g.add(m(new THREE.LatheGeometry(prof, 36), Bmat, { skala: [1, 1, 0.66], rot: [0, Math.PI, 0] }));
  if (baju === "kemeja") g.add(m(new THREE.TorusGeometry(0.07, 0.018, 6, 16), Bmat, { pos: [0, 1.49, 0.01], rot: [Math.PI / 2, 0, 0] }));
  g.add(m(new THREE.LatheGeometry([[0, 0.84], [0.178, 0.85], [0.182, 0.97], [0.17, 1.0], [0, 1.0]].map(([x, y]) => new THREE.Vector2(x, y)), 28), Cmat, { skala: [1, 1, 0.68] }));
  if (celana === "pendek") [-0.03, 0.03].forEach((x) => g.add(kotak(0.008, 0.08, 0.004, new THREE.MeshBasicMaterial({ color: "#EDEDED" }), { pos: [x, 0.92, 0.124], cast: false })));
  g.add(silinder(0.068, 0.078, 0.12, K, { pos: [0, 1.53, 0], seg: 16 }));
  // kepala telur besar berwajah lukis + hidung + telinga + rambut
  const kepala = new THREE.Group(); kepala.position.y = 1.57; g.add(kepala);
  const wajah = {}, matW = new THREE.MeshStandardMaterial({ roughness: 0.8 });
  const setWajah = (eks) => { if (!wajah[eks]) wajah[eks] = teksWajah(eks, kulit, rambut); matW.map = wajah[eks]; };
  setWajah("senyum");
  kepala.add(m(new THREE.SphereGeometry(0.19, 48, 32), matW, { pos: [0, 0.17, 0], skala: [0.88, 1.08, 0.94] }));
  kepala.add(m(new THREE.ConeGeometry(0.017, 0.042, 12), K, { pos: [0, 0.16, 0.18], rot: [Math.PI / 2 + 0.35, 0, 0] }));
  [-1, 1].forEach((sx) => kepala.add(bola(0.04, K, { pos: [sx * 0.165, 0.17, -0.01], detail: 3, skala: [0.55, 1.1, 0.9] })));
  const R = new THREE.MeshStandardMaterial({ map: teksRambut(rambut), roughness: 0.85 });
  kepala.add(m(new THREE.SphereGeometry(0.2, 40, 16, 0, Math.PI * 2, 0, Math.PI * 0.33), R, { pos: [0, 0.18, -0.01], skala: [0.9, 1.1, 0.97] })); // rambut tebal (lebih besar dari kepala)
  if (topi === "peci") kepala.add(silinder(0.172, 0.168, 0.12, halus("#141414", { roughness: 0.6 }), { pos: [0, 0.34, -0.01], seg: 28, skala: [0.9, 1, 0.96] }));
  // tangan berjari
  const tangan = (sx) => {
    const t = new THREE.Group(); t.position.y = -0.29;
    const telapak = kotak(0.075, 0.09, 0.038, K, { pos: [0, -0.045, 0], bulat: 0.016 }), kepal = kotak(0.082, 0.078, 0.066, K, { pos: [0, -0.045, 0.006], bulat: 0.028 });
    const jari = [-0.027, -0.009, 0.009, 0.027].map((x, i) => kapsul(0.0115, 0.06 - Math.abs(i - 1.5) * 0.006, K, { pos: [x, -0.11, 0] }));
    const jempol = new THREE.Group(); jempol.position.set(sx * -0.036, -0.03, 0.018); jempol.add(kapsul(0.0135, 0.055, K));
    t.add(telapak, kepal, jempol, ...jari);
    t.mode = (md) => { const b = md === "buka"; telapak.visible = b; jari.forEach((j) => (j.visible = b)); kepal.visible = !b; if (md === "jempol") jempol.rotation.set(0, 0, Math.PI); else if (md === "kepal") jempol.rotation.set(-1.2, 0, sx * -0.4); else jempol.rotation.set(-0.5, 0, sx * -0.6); };
    t.mode("buka"); return t;
  };
  const lengan = (sx) => {
    const bahu = new THREE.Group(); bahu.position.set(sx * 0.255 * otot, 1.4, 0); g.add(bahu);
    const atas = baju === "kemeja" ? Bmat : K;
    bahu.add(bola(0.085 * otot, atas, { detail: 4 }));
    bahu.add(kapsul(0.07 * otot, 0.29, atas, { skala: [1.12, 1, 1.05] }), bola(0.06 * otot, atas, { pos: [0, -0.15, 0.03], detail: 3, skala: [1, 1.3, 1] }));
    if (baju === "kemeja") { bahu.add(silinder(0.082, 0.085, 0.03, Bmat, { pos: [0, -0.17, 0], seg: 18 })); bahu.add(kapsul(0.06, 0.14, K, { pos: [0, -0.24, 0] })); }
    const siku = new THREE.Group(); siku.position.y = -0.31; bahu.add(siku);
    siku.add(bola(0.064, K, { detail: 3 }), kapsul(0.056 * otot, 0.27, K));
    const tg = tangan(sx); siku.add(tg);
    bahu.siku = siku; bahu.tangan = tg; return bahu;
  };
  const kaki = (sx) => {
    const pinggul = new THREE.Group(); pinggul.position.set(sx * 0.1, 0.92, 0); g.add(pinggul);
    pinggul.add(kapsul(0.098, 0.44, Cmat));
    const lutut = new THREE.Group(); lutut.position.y = -0.45; pinggul.add(lutut);
    lutut.add(bola(0.075, celana === "pendek" ? K : Cmat, { detail: 3 }), kapsul(0.067, 0.42, celana === "pendek" ? K : Cmat));
    if (celana !== "pendek") lutut.add(silinder(0.075, 0.072, 0.05, Cmat, { pos: [0, -0.4, 0], seg: 16 }));
    const spt = new THREE.Group(); spt.position.y = -0.45; lutut.add(spt);
    spt.add(kotak(0.118, 0.085, 0.25, halus("#F2F2EE", { roughness: 0.6 }), { pos: [0, 0, 0.05], bulat: 0.035 }), kotak(0.12, 0.028, 0.26, halus("#E9E4DA"), { pos: [0, -0.035, 0.05], bulat: 0.01 }), kotak(0.03, 0.04, 0.05, halus("#C8282E"), { pos: [sx * 0.05, 0.01, -0.06] }));
    pinggul.lutut = lutut; return pinggul;
  };
  const T = { g, kepala, setWajah, lenganA: lengan(-1), lenganB: lengan(1), kakiA: kaki(-1), kakiB: kaki(1) };
  T.setTangan = (sisi, md) => (sisi === "A" ? T.lenganA : T.lenganB).tangan.mode(md);
  g.traverse((c) => { if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; } });
  return T;
}

// ---------- set ----------
function setWarung(scene) {
  const beton = tekan(teksBeton("#A9A6A0")), kayuG = tekan(teksKayu("#5E3E28")), kayuT = tekan(teksKayu("#7A5236"));
  scene.add(kotak(30, 0.1, 16, tekan(kanvasT(512, 512, (c) => { const r = rng(4); c.fillStyle = "#8E8A84"; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 6000; i++) { c.fillStyle = `rgba(${r() < 0.5 ? "255,255,255" : "0,0,0"},${r() * 0.07})`; c.fillRect(r() * 512, r() * 512, 2, 2); } for (let i = 0; i < 18; i++) { c.fillStyle = `rgba(40,35,30,${0.04 + r() * 0.08})`; c.beginPath(); c.ellipse(r() * 512, r() * 512, 40 + r() * 80, 20 + r() * 40, r() * 3, 0, 7); c.fill(); } }, [5, 5])), { pos: [0, -0.05, 3], cast: false }));
  // lantai teras warung + tembok beton belakang & samping + plafon kayu berbalok + papan nama
  scene.add(kotak(5.2, 0.12, 2.0, tekan(teksBeton("#B7B2A8")), { pos: [1.3, 0.06, -2.0], cast: false }));
  scene.add(kotak(5.4, 3.2, 0.2, beton, { pos: [1.3, 1.6, -3.0] }), kotak(0.2, 3.2, 2.2, beton, { pos: [-1.35, 1.6, -2.0] }));
  scene.add(kotak(5.6, 0.08, 2.6, kayuG, { pos: [1.3, 2.75, -1.8] }));
  for (let i = 0; i < 7; i++) scene.add(kotak(0.1, 0.14, 2.6, kayuG, { pos: [-1.2 + i * 0.85, 2.65, -1.8] }));
  scene.add(kotak(5.6, 0.4, 0.06, tekan(kanvasT(512, 64, (c) => { c.fillStyle = "#2B4C7E"; c.fillRect(0, 0, 512, 64); c.fillStyle = "#F2C230"; c.fillRect(0, 54, 512, 6); c.fillStyle = "#fff"; c.font = "bold 40px Arial, sans-serif"; c.textAlign = "center"; c.fillText("WARUNG ASRI", 256, 44); })), { pos: [1.3, 2.55, -0.5] }));
  // rak dinding + toples + kardus berlabel
  for (let i = 0; i < 2; i++) scene.add(kotak(3.4, 0.05, 0.32, kayuT, { pos: [1.6, 1.35 + i * 0.55, -2.75] }));
  const warna = ["#C9433A", "#2F6FB0", "#E1B12C", "#3C9A5F", "#F0EDE4"];
  for (let i = 0; i < 2; i++) for (let j = 0; j < 8; j++) { const x = 0.1 + j * 0.4, y = 1.38 + i * 0.55; if ((i + j) % 3 === 0) scene.add(kotak(0.3, 0.26, 0.24, halus(warna[(i * 3 + j) % 5], { roughness: 0.8 }), { pos: [x, y + 0.13, -2.75] })); else scene.add(silinder(0.1, 0.1, 0.24, halus("#DDE8EC", { transparent: true, opacity: 0.55, roughness: 0.15 }), { pos: [x, y + 0.12, -2.75], seg: 18 }), silinder(0.09, 0.09, 0.16, halus(warna[(i + j) % 5], { roughness: 0.9 }), { pos: [x, y + 0.09, -2.75], seg: 14, cast: false }), silinder(0.104, 0.104, 0.04, halus("#2F6FB0"), { pos: [x, y + 0.26, -2.75], seg: 18 })); }
  const lbl = tekan(teksLabel("TELUR")), lbl2 = tekan(teksLabel("KOPI", "#7A3A1E", "#E1B12C"));
  [[0.2, 0.72, lbl], [0.78, 0.72, lbl2], [0.5, 1.02, lbl]].forEach(([x, y, mt]) => { const kb = new THREE.Group(); kb.add(kotak(0.56, 0.3, 0.38, halus("#ECE8DE", { roughness: 0.95 })), m(new THREE.PlaneGeometry(0.54, 0.27), mt, { pos: [0, 0, 0.191], cast: false })); kb.position.set(x, y, -2.55); scene.add(kb); });
  // meja etalase papan kayu + bangku panjang
  scene.add(kotak(2.0, 0.85, 0.5, kayuT, { pos: [2.3, 0.55, -2.35] }), kotak(2.1, 0.05, 0.6, halus("#D8D2C6", { roughness: 0.3 }), { pos: [2.3, 1.0, -2.35] }));
  scene.add(kotak(2.0, 0.07, 0.4, kayuT, { pos: [1.55, 0.5, -1.45] }), ...[0.65, 2.45].map((x) => kotak(0.07, 0.48, 0.36, kayuG, { pos: [x, 0.24, -1.45] })), kotak(1.9, 0.04, 0.04, kayuG, { pos: [1.55, 0.18, -1.45] }));
  // unit AC + teralis jendela di tembok samping
  const ac = new THREE.Group(); ac.add(kotak(0.8, 0.5, 0.25, halus("#E4E2DC", { roughness: 0.7 })), ...[...Array(8)].map((_, i) => kotak(0.6, 0.012, 0.02, halus("#9A9890"), { pos: [0, -0.18 + i * 0.045, 0.13], cast: false }))); ac.position.set(-1.12, 2.35, -1.2); ac.rotation.y = Math.PI / 2; scene.add(ac);
  scene.add(kotak(0.06, 1.0, 1.0, halus("#2A2A2E"), { pos: [-1.24, 1.3, -1.5] }), ...[...Array(6)].map((_, i) => kotak(0.04, 1.0, 0.03, halus("#F0EEE8"), { pos: [-1.2, 1.3, -1.95 + i * 0.18] })));
  // rumah plester kuning di seberang + pot + tiang listrik
  const pl = tekan(teksBeton(P.plester));
  scene.add(kotak(9, 3.0, 0.2, pl, { pos: [0, 1.5, 6.5] }), kotak(0.9, 2.0, 0.06, tekan(teksKayu("#6A4428")), { pos: [-1.5, 1.0, 6.38] }), kotak(1.2, 0.8, 0.06, halus("#3A4048"), { pos: [1.2, 1.6, 6.38] }));
  [[-0.6, 6.1], [2.4, 6.1]].forEach(([x, z]) => scene.add(silinder(0.17, 0.13, 0.32, halus("#A6512E"), { pos: [x, 0.16, z], seg: 14 }), bola(0.24, halus("#4E8A3C"), { pos: [x, 0.48, z], detail: 2 })));
  scene.add(silinder(0.09, 0.11, 6, halus("#77736C"), { pos: [-2.2, 3, 0.4] }));
}

export function setup(ctx) {
  pasangDefs(ctx);
  const S = panggung(ctx, { preset: "siang", fov: 44, ao: { kuat: 1.0, radius: 0.28 }, ubah: { bg: "#BFC3C1", fog: ["#BFC3C1", 10, 28], hemi: ["#E6EAEC", "#6B6258", 0.95], sun: ["#FFE2B4", 2.7, [-5, 6.5, 3.5]], env: 0.12, exp: 0.95 }, bayangLuas: 7, bayangLembut: 1.5 });
  const { scene, camera } = S;
  setWarung(scene);
  const A = tokohGame({ tulisan: "JAGO", otot: 1.15 }); scene.add(A.g);
  const T = [tokohGame({ kulit: P.kulit3, baju: "kemeja", motif: teksBatik(), celana: "panjang", topi: "peci" }), tokohGame({ kulit: P.kulit2, baju: "kemeja", motif: teksKotak("#9E1E24", "#1C1C24"), celana: "panjang" })];
  T[0].g.position.set(1.05, -0.4, -1.55); T[1].g.position.set(1.95, -0.4, -1.55);
  T.forEach((t) => { scene.add(t.g); t.g.scale.setScalar(0.96); });
  const bl = m(new THREE.IcosahedronGeometry(0.11, 3), new THREE.MeshStandardMaterial({ map: teksBola(), roughness: 0.5 }), {}); scene.add(bl);
  const bintang = [0, 1, 2].map(() => { const b = m(new THREE.OctahedronGeometry(0.06, 0), new THREE.MeshBasicMaterial({ color: "#FFD23F" }), { cast: false }); scene.add(b); return b; });
  // tampilan: warna sedikit pudar, butir film, vinyet; transisi sapuan blur di tiap pergantian adegan
  const kan = ctx.root.querySelector("#gl"), dasar = "saturate(.86) contrast(.97) brightness(1.02)";
  kan.style.filter = dasar;
  ctx.A.forEach((a, i) => { if (i) ctx.tl.fromTo(kan, { filter: dasar + " blur(16px)" }, { filter: dasar + " blur(0px)", duration: 0.28, ease: "power2.out", immediateRender: false }, a.t0); });
  vinyet(ctx, { kuat: 0.42, warna: "20,15,10" });
  butir(ctx, { opacity: 0.1, blend: "overlay" });
  const kam = jalurKamera(ctx.A, STASIUN, { transisi: 0.22, dorong: 0.1 });
  const pose0 = (t) => { t.g.rotation.set(0, 0, 0); t.kepala.rotation.set(0, 0, 0); [t.lenganA, t.lenganB, t.kakiA, t.kakiB].forEach((s) => { s.rotation.set(0, 0, 0); (s.siku || s.lutut).rotation.set(0, 0, 0); }); t.lenganA.rotation.z = -0.1; t.lenganB.rotation.z = 0.1; t.setTangan("A", "buka"); t.setTangan("B", "buka"); };
  ctx.render = (t) => {
    const a = ctx.A.find((x) => t >= x.t0 && t < x.t1) || ctx.A[ctx.A.length - 1];
    const u = t - a.t0, pose = a.pose || "pamer";
    const gy = a.goyang && u > 0.9 && u < 1.5 ? [Math.sin(t * 47) * 0.05, Math.sin(t * 53) * 0.05, 0] : [0, 0, 0];
    const p = kam.kam(t); camera.position.set(p[0] + gy[0], p[1] + gy[1], p[2]); camera.lookAt(...kam.lihat(t)); camera.rotateZ(a.roll ?? 0);
    pose0(A); A.g.position.set(0, 0, 0);
    bintang.forEach((b) => (b.visible = false));
    if (pose === "pamer") {
      // satu lengan pamer otot (kepal), satu jempol; mata merem sombong
      A.setWajah("sombong"); const n = Math.sin(t * 5) * 0.06;
      A.lenganB.rotation.z = 1.45 - n; A.lenganB.siku.rotation.z = 2.0; A.setTangan("B", "kepal");
      A.lenganA.rotation.x = -1.25; A.lenganA.rotation.z = -0.15; A.lenganA.siku.rotation.x = -1.55; A.setTangan("A", "jempol"); // jempol di depan dada, terlihat kamera
      A.kepala.rotation.z = -0.1 + Math.sin(t * 2.5) * 0.05; A.kepala.rotation.x = -0.12; A.kepala.rotation.y = 0.25; A.g.rotation.y = 0.3;
      bl.position.set(0.35, 0.11, 0.35);
    } else if (pose === "pamer2") {
      A.setWajah("senyum"); const n = Math.sin(t * 7) * 0.08;
      A.lenganA.rotation.z = -1.5 + n; A.lenganB.rotation.z = 1.5 - n; A.lenganA.siku.rotation.z = -2.0; A.lenganB.siku.rotation.z = 2.0; A.setTangan("A", "kepal"); A.setTangan("B", "kepal");
      A.kepala.rotation.x = -0.1; A.kepala.rotation.y = -0.2; A.g.position.y = Math.abs(Math.sin(t * 7)) * 0.015; A.g.rotation.y = -0.4;
      bl.position.set(0.35, 0.11, 0.35);
    } else if (pose === "ancang") {
      A.setWajah("senyum"); const f = Math.min(u, 1.2), lr = t * 12; A.g.rotation.y = Math.PI * 0.85; A.g.position.set(0.7 - f * 0.55, Math.abs(Math.sin(lr)) * 0.04, 1.0 - f * 0.85);
      A.kakiA.rotation.x = Math.sin(lr) * 0.7; A.kakiB.rotation.x = -Math.sin(lr) * 0.7; A.kakiA.lutut.rotation.x = Math.max(0, -Math.sin(lr)) * 1.1; A.kakiB.lutut.rotation.x = Math.max(0, Math.sin(lr)) * 1.1;
      A.lenganA.rotation.x = -Math.sin(lr) * 0.8; A.lenganB.rotation.x = Math.sin(lr) * 0.8; A.lenganA.siku.rotation.x = A.lenganB.siku.rotation.x = -1.0; A.setTangan("A", "kepal"); A.setTangan("B", "kepal");
      bl.position.set(0.05, 0.11, -0.3);
    } else if (pose === "tendang") {
      A.g.rotation.y = Math.PI; A.g.position.set(0, 0, 0.05);
      const k = Math.min(1, u / 0.35); A.kakiB.rotation.x = k < 0.6 ? 0.9 * (k / 0.6) : 0.9 - ((k - 0.6) / 0.4) * 2.6; A.kakiB.lutut.rotation.x = k < 0.6 ? 1.4 * (k / 0.6) : 1.4 * (1 - (k - 0.6) / 0.4);
      A.lenganA.rotation.z = -0.9; A.lenganB.rotation.z = 0.6; A.lenganB.rotation.x = 0.6; A.setWajah(u < 0.85 ? "senyum" : "kaget");
      if (u < 0.35) bl.position.set(0.05, 0.11, -0.3);
      else if (u < 0.7) { const s = (u - 0.35) / 0.35; bl.position.set(0.05 + s * 0.4, 0.11 + s * 1.5, -0.3 - s * 2.4); }
      else if (u < 1.0) { const s = (u - 0.7) / 0.3; bl.position.set(0.45 - s * 0.45, 1.61 + s * 0.12, -2.7 + s * 2.6); }
      else { const s = Math.min(1, (u - 1.0) / 0.5); bl.position.set(0.3 * s, 1.73 - s * 1.62 + Math.sin(s * Math.PI) * 0.4, -0.1 + s * 0.7); }
      bl.rotation.set(u * 14, u * 9, 0);
      if (u > 0.98) { const s = Math.min(1, (u - 0.98) / 0.35); A.g.rotation.x = s * 0.5; A.kepala.rotation.x = s * 0.4; A.lenganA.rotation.z = -2.4 * s; A.lenganB.rotation.z = 2.4 * s; }
    } else if (pose === "jatuh") {
      A.setWajah("pusing"); A.g.rotation.set(-Math.PI / 2, 0, Math.PI); A.g.position.set(0, 0.17, -0.6);
      A.lenganA.rotation.z = -1.4; A.lenganB.rotation.z = 1.6; A.kakiA.rotation.z = -0.3; A.kakiB.rotation.x = -0.5; A.kakiB.lutut.rotation.x = 0.9; A.kepala.rotation.z = Math.sin(t * 4) * 0.15;
      bintang.forEach((b, i) => { const ang = t * 4 + (i * Math.PI * 2) / 3; b.visible = true; b.position.set(Math.cos(ang) * 0.26, 0.45, 1.2 + Math.sin(ang) * 0.16); b.rotation.y = t * 6; });
      const rl = Math.min(1, u / 1.4); bl.position.set(0.75 - rl * 0.4, 0.11, 1.5 - rl * 0.1); bl.rotation.set(0, 0, rl * 4);
    }
    // teman di bangku: duduk menonton → ngakak
    T.forEach((tt, i) => { pose0(tt); tt.kakiA.rotation.x = tt.kakiB.rotation.x = -1.5; tt.kakiA.lutut.rotation.x = tt.kakiB.lutut.rotation.x = 1.5; tt.kakiA.rotation.z = -0.12; tt.kakiB.rotation.z = 0.12; const tw = pose === "jatuh" || a.tawa;
      if (tw) { tt.setWajah("ngakak"); tt.g.rotation.x = -0.1 - Math.abs(Math.sin(t * 9 + i)) * 0.16; tt.kepala.rotation.x = -0.3; tt.kepala.rotation.z = Math.sin(t * 9 + i) * 0.1; tt.lenganA.rotation.x = tt.lenganB.rotation.x = -0.7; tt.lenganA.siku.rotation.x = tt.lenganB.siku.rotation.x = -1.3; tt.lenganB.rotation.z = 0.4 + Math.abs(Math.sin(t * 12 + i)) * 0.3; }
      else { tt.setWajah("senyum"); tt.kepala.rotation.y = i ? -0.35 : 0.35; tt.lenganA.rotation.x = tt.lenganB.rotation.x = -0.45; tt.lenganA.siku.rotation.x = tt.lenganB.siku.rotation.x = -1.0; } });
    S.gambar();
  };
  ctx.meme = ctx.lapis("meme", 50);
}
// Teks meme: sans tebal kapital putih bergaris tipis + bayang tebal (posisi a.atas / bawah-tengah).
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;${a.atas ? "top:330px" : "top:1180px"};left:40px;right:40px;text-align:center;font:800 ${a.ukuran || 112}px/1.02 Montserrat;text-transform:uppercase;color:${a.warna || "#fff"};-webkit-text-stroke:5px #151515;paint-order:stroke fill;text-shadow:0 6px 0 rgba(0,0,0,.55),0 0 18px rgba(0,0,0,.35);letter-spacing:-1px` }, ctx.meme);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "pop", sorot: "#FFD23F" });
  if (a.bunyi) { const s = h("div", { style: `position:absolute;left:${a.bunyiX || 600}px;top:${a.bunyiY || 1100}px;font:400 70px Bangers;color:#FF9AC8;-webkit-text-stroke:3px #2A1020;paint-order:stroke fill;transform:rotate(-8deg);letter-spacing:2px`, text: a.bunyi }, ctx.meme); s.style.opacity = 0; masuk(ctx.tl, s, a.t0 + (a.bunyiT ?? 0.2), "cap", { rot: -8 }); ctx.tl.set(s, { opacity: 0 }, a.t1); }
}
export const adegan = { default() {} };

export const contoh = {
  merek: "MotionStyle",
  adegan: [
    { stasiun: "pamer", pose: "pamer", teks: "Lihat *nih*", roll: -0.08, dur: 1.6, bunyi: "HEHE~", bunyiX: 700, bunyiY: 470 },
    { stasiun: "pamer2", pose: "pamer2", teks: "Tendangan *maut*", roll: 0.07, dur: 1.5, bunyi: "DUG DUG", bunyiX: 120, bunyiY: 760 },
    { stasiun: "ancang", pose: "ancang", teks: "Siap-siap...", atas: true, ukuran: 100, dur: 1.6 },
    { stasiun: "tendang", pose: "tendang", teks: "*DUAAK!*", ukuran: 160, goyang: true, dur: 1.9, bunyi: "BOING!", bunyiX: 600, bunyiY: 720, bunyiT: 0.95 },
    { stasiun: "tawa", pose: "jatuh", tawa: true, teks: "WKWKWK", atas: true, ukuran: 130, dur: 1.6, bunyi: "NGAKAK", bunyiX: 620, bunyiY: 1300 },
    { stasiun: "jatuh", pose: "jatuh", teks: "Tendangan *bulu ayam*", atas: true, ukuran: 100, dur: 2.2 },
  ],
};
