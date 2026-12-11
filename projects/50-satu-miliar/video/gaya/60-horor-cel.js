// 60 · Horor 3D Cel-Shaded (horor POV) — Three.js MeshToonMaterial 4 tingkat +
// garis tinta dari pass tepi kedalaman/normal, butir film, fisheye lubang intip, bloom tipis. Warna pudar (bukan plastik
// anak), bayangan keras. POV orang pertama: tangan + HP (layar chat hidup) + senter. Set: unit rusun malam (pintu, rantai,
// lubang intip, jendela hujan, lorong luar). HUD: kartu jam komik, notifikasi HP, TOK TOK di pintu, caption 2 lapis.
// Pustaka: gaya/kita/toon/{core,toonstage,flat,pov,kid,nayla,chat}.js
import { h } from "../lib/core.js";
// Pustaka toon membuat canvas saat dimuat, jadi diimpor dinamis di setup (alat Node ikut mengimpor kit ini).
let THREE, createStage, toonify, toonMat, buildFlat, DOOR, NAYLA, buildPov, buildNayla, poseNayla, drawChat;
async function muatToon() {
  if (THREE) return;
  const [c, ts, f, pv, ny, ch] = await Promise.all(["core", "toonstage", "flat", "pov", "nayla", "chat"].map((n) => import(`./kita/toon/${n}.js`)));
  ({ THREE } = c); ({ createStage, toonify, toonMat } = ts); ({ buildFlat, DOOR, NAYLA } = f); ({ buildPov } = pv); ({ buildNayla, poseNayla } = ny); ({ drawChat } = ch);
}

export const info = {
  nama: "Horor 3D Cel-Shaded",
  palet: { malam: "#070a18", dinding: "#3d4878", merah: "#ff4b4b", kuning: "#ffd23f", biru: "#86dcff", hijau: "#4fe08b", kartu: "#12121a" },
  font: ["Archivo Black miring -9° bertepi hitam tebal (caption 92px)", "JetBrains Mono 700 (label penutur, jam, HUD)"],
  catatan: "a.stasiun = pintu | dorong | hp | adik | berdiri | intip | balik | gagang. a.label/a.warnaLabel = baris penutur; a.ketuk; a.notif {siapa,teks,pil}; a.chat [{teks,merah,aku}]; a.sosok (siluet di lorong).",
};
const P = info.palet;
const SOFA = [0.1, 1.15, 2.3], NEAR = [-0.33, 1.6, -1.66];
const DOOR0 = { x: -0.45, z: -2.2 }; // = DOOR di flat.js
export const STASIUN = {
  pintu: { eye: SOFA, yaw: 0.06, pitch: -0.2, fov: 92, lift: 0 },
  dorong: { eye: SOFA, yaw: 0.07, pitch: -0.12, fov: 72, lift: 0 },
  hp: { eye: SOFA, yaw: 0.02, pitch: -0.8, fov: 72, lift: 1 },
  adik: { eye: SOFA, yaw: 1.12, pitch: -0.3, fov: 60, lift: 0 },
  berdiri: { eye: NEAR, yaw: 0.0, pitch: -0.22, fov: 88, lift: 0.6, torch: 1 },
  intip: { eye: [DOOR0.x, 1.55, DOOR0.z - 0.07], yaw: 0, pitch: -0.03, fov: 112, lift: 0, fish: 1, hide: 1 },
  balik: { eye: NEAR, yaw: -2.98, pitch: -0.36, fov: 78, lift: 0, torch: 1 },
  gagang: { eye: [-0.28, 1.6, -1.38], yaw: -0.24, pitch: -0.6, fov: 80, lift: 0.15, torch: 1 },
};
const sm = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const KOMIK = `font-family:'Archivo Black';text-transform:uppercase;display:inline-block;transform:skewX(-9deg);text-shadow:-5px -5px 0 #08070c,5px -5px 0 #08070c,-5px 5px 0 #08070c,5px 5px 0 #08070c,0 -6px 0 #08070c,0 6px 0 #08070c,-6px 0 0 #08070c,6px 0 0 #08070c,0 10px 18px rgba(0,0,0,.6)`;

// Siluet tinggi di lorong (tidak muncul tiba-tiba: dipudarkan lewat skala/posisi).
function sosok() {
  const g = new THREE.Group(), m = toonMat("#1c1a24", { raw: true }), kulit = toonMat("#5a5560", { raw: true });
  const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 1.25, 6, 12), m); b.position.y = 1.1; b.scale.x = 1.25; g.add(b);
  const k = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), kulit); k.position.set(0, 2.0, 0.02); k.scale.set(0.9, 1.2, 0.9); g.add(k);
  const rambut = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.5, 4, 10), m); rambut.position.set(0, 1.86, -0.04); g.add(rambut);
  [-1, 1].forEach((s) => { const t = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 1.25, 4, 8), kulit); t.position.set(s * 0.22, 0.95, 0.02); t.rotation.z = s * 0.04; g.add(t); });
  const mata = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.2, 2.0) });
  [-1, 1].forEach((s) => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), mata); e.position.set(s * 0.04, 2.02, 0.12); g.add(e); });
  return g;
}

export async function setup(ctx) {
  await muatToon();
  const canvas = ctx.root.querySelector("#gl");
  canvas.style.display = "block";
  const st = createStage(canvas, { width: 1080, height: 1920 });
  const { scene, camera } = st;
  scene.add(camera);
  const W = buildFlat(scene);
  const pov = buildPov(scene);
  const N = buildNayla(scene);
  const S = sosok(); S.position.set(DOOR.x, 0, DOOR.z - 1.1); S.visible = false; scene.add(S);
  // lampu isi kebiruan (cahaya HP) di depan wajah adik; hanya menyala di shot "adik" supaya wajahnya terbaca
  const ax = SOFA[0] - NAYLA.x, az = SOFA[2] - NAYLA.z, aj = Math.hypot(ax, az);
  const isi = new THREE.PointLight("#b9c8ff", 0, 3, 2); isi.position.set(NAYLA.x + (ax / aj) * 1.2, 0.72, NAYLA.z + (az / aj) * 1.2); scene.add(isi);
  toonify(scene);
  const pctx = pov.screen.userData.ctx;
  const hud = ctx.lapis("hud", 45);
  // kartu jam (frame 0)
  const jam = h("div", { style: "position:absolute;top:150px;left:64px;color:#fff", html: `<div style="font:700 26px 'JetBrains Mono';letter-spacing:3px;color:${P.merah}">● ${ctx.N.status || "LISTRIK PADAM"} <b style="color:#d6dae8">· ${ctx.N.unit || "UNIT 412"}</b></div><div style="${KOMIK};font-size:150px;line-height:1.05">${ctx.N.jam || "23.52"}</div><div style="font:700 24px 'JetBrains Mono';letter-spacing:3px;color:#aeb4c8">${ctx.N.sub || "JUMAT · PERINGATAN BADAI"}</div>` }, hud);
  const ketuk = h("div", { style: `position:absolute;left:0;top:0;${KOMIK};font-size:70px;color:${P.kuning};line-height:.95;transform-origin:0 0;opacity:0`, html: "TOK<br>TOK" }, hud);
  const notif = h("div", { style: `position:absolute;top:130px;left:46px;right:46px;background:rgba(18,18,26,.94);border:4px solid #e7b623;border-radius:26px;padding:22px 30px 26px;opacity:0;box-shadow:0 16px 40px rgba(0,0,0,.55)` }, hud);
  const doorV = new THREE.Vector3(DOOR.x, 1.45, DOOR.z + 0.05), tmp = new THREE.Vector3();
  const proyeksi = (v) => { tmp.copy(v).project(camera); return { x: (tmp.x * 0.5 + 0.5) * 1080, y: (-tmp.y * 0.5 + 0.5) * 1920, ok: tmp.z < 1 && Math.abs(tmp.x) < 0.95 && Math.abs(tmp.y) < 0.95 }; };
  const A = ctx.A;
  let kunciChat = "", kunciNotif = "";
  ctx.render = (t) => {
    const a = A.find((x) => t >= x.t0 && t < x.t1) || A[A.length - 1];
    const c = STASIUN[a.stasiun || "pintu"] || STASIUN.pintu, k = (t - a.t0) / a.dur;
    // potong keras antar shot + dorong pelan (fov mengecil)
    camera.position.set(...c.eye);
    camera.rotation.set(c.pitch + 0.006 * Math.sin(t * 1.3 + 1), c.yaw + 0.007 * Math.sin(t * 0.9) + 0.004 * Math.sin(t * 2.3), 0, "YXZ");
    camera.fov = c.fov * (1 - 0.08 * sm(k));
    camera.updateProjectionMatrix();
    st.ink.fish.value = c.fish ? 1 : 0;
    st.ink.time.value = Math.floor(t * 24) / 24;
    pov.body.visible = !c.hide;
    pov.pose({ eye: camera.position, yaw: c.yaw, lift: c.lift, seated: c.eye === SOFA, torch: c.torch || 0, tilt: 0.04 * Math.sin(t * 1.7) });
    const msgs = (a.chat || ctx.N.chat || [{ teks: "Mama masih di kantor. Listrik di sini juga mati." }, { teks: "JANGAN BUKA PINTU", merah: 1 }]).map((m) => ({ text: m.teks, red: m.merah, me: m.aku, time: ctx.N.jam || "23.52" }));
    const key = a.i + ":" + msgs.length;
    if (key !== kunciChat) { kunciChat = key; drawChat(pctx, { mode: "mama", clock: ctx.N.jam || "23.52", msgs, online: true }); pov.screen.needsUpdate = true; }
    poseNayla(N, { x: NAYLA.x, z: NAYLA.z, yaw: Math.atan2(SOFA[0] - NAYLA.x, SOFA[2] - NAYLA.z) + 0.08, sit: 1, face: { lid: 0.85, low: 0.08, smile: 0.1, lookX: 0.6 }, nod: 0.1 }, t);
    W.update(t);
    isi.intensity = a.stasiun === "adik" ? 2.2 : 0;
    S.visible = !!a.sosok; S.position.z = DOOR.z - 1.6 + 0.5 * sm(k);
    st.render();
    // HUD
    jam.style.opacity = a.i === 0 ? 1 : 0;
    const dp = proyeksi(doorV), kn = a.ketuk && dp.ok && k < 0.6;
    ketuk.style.opacity = kn ? 1 : 0;
    if (kn) ketuk.style.transform = `translate(${dp.x + 70}px,${dp.y - 120}px) rotate(-8deg) scale(${1 + 0.25 * Math.max(0, 1 - ((t - a.t0) % 0.24) / 0.12)})`;
    const nf = a.notif;
    notif.style.opacity = nf ? Math.min(1, (t - a.t0) / 0.2) : 0;
    if (nf && kunciNotif !== a.i + "") {
      kunciNotif = a.i + "";
      notif.innerHTML = `<div style="display:flex;align-items:center;gap:14px;font:700 26px 'JetBrains Mono';letter-spacing:3px;color:#e7b623"><span style="width:42px;height:42px;border-radius:50%;background:#e7b623;color:#15151b;display:flex;align-items:center;justify-content:center;font:400 26px 'Archivo Black'">${(nf.siapa || "M")[0]}</span>${nf.siapa || "MAMA"}<em style="margin-left:auto;font-style:normal;color:#8e93a8;font-size:22px">${ctx.N.jam || "23.52"}</em></div><div style="margin-top:14px;color:#f4f5fa;font:800 40px/1.2 Inter">${nf.teks}</div>${nf.pil ? `<div style="margin-top:18px;display:inline-block;background:#d8262f;color:#fff;border-radius:14px;padding:8px 26px 10px;font:400 52px 'Archivo Black';transform:skewX(-9deg)">${nf.pil}</div>` : ""}`;
    }
  };
  ctx.cap = ctx.lapis("cap", 50);
}
// Caption dua lapis: label penutur (mono berwarna) + kata komik besar yang pop per kata.
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;left:60px;right:60px;top:${a.capY || 1010}px;text-align:center` }, ctx.cap);
  h("div", { style: `font:700 24px 'JetBrains Mono';letter-spacing:3px;height:34px;color:${a.warnaLabel || "#aeb4c8"};text-shadow:0 0 8px #000,0 2px 4px #000`, text: a.label || "" }, b);
  const t = h("div", { style: `font-size:${a.ukuran || 92}px;line-height:1.02` }, b);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  a.kata.forEach((k) => {
    const s = h("span", { text: k.w, style: `${KOMIK};margin:0 .1em;transform-origin:50% 70%;color:${k.hl ? (a.bahaya ? P.merah : P.kuning) : "#fff"}` }, t);
    ctx.tl.fromTo(s, { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: 0.14, ease: "back.out(2.5)", immediateRender: false }, k.t);
    s.style.opacity = 0;
  });
}
export const adegan = {
  default() {},
  // Akhir: dua pilihan komik besar (A kuning / B biru).
  pilih(ctx, a, g) {
    const c = h("div", { style: `position:absolute;left:70px;right:70px;top:470px;text-align:center;background:rgba(8,7,14,.72);border:3px solid rgba(255,255,255,.14);border-radius:36px;padding:40px 20px 44px;box-shadow:0 20px 60px rgba(0,0,0,.6)`, html: `<div style="font:700 40px/1.25 'JetBrains Mono';letter-spacing:2px;color:#fff;margin-bottom:22px">${a.tanya || "KALAU KAMU,<br><b style='color:#ff4b4b'>BUKA ATAU TIDAK?</b>"}</div><div style="${KOMIK};display:block;font-size:150px;color:${P.kuning};line-height:1">${a.a || "BUKA"}</div><div style="${KOMIK};display:block;font-size:46px;color:#fff">ATAU</div><div style="${KOMIK};display:block;font-size:150px;color:${P.biru};line-height:1">${a.b || "DIAM"}</div><div style="margin-top:36px;font:700 30px 'JetBrains Mono';color:#fff">TULIS DI KOMEN</div>` }, g);
    g.style.zIndex = 55;
    ctx.tl.fromTo(c, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: false }, a.t0 + 0.15);
  },
};

export const contoh = {
  jam: "23.52", status: "LISTRIK PADAM", unit: "UNIT 412", sub: "JUMAT · PERINGATAN BADAI",
  adegan: [
    { stasiun: "pintu", ketuk: true, label: "DI BALIK PINTU", teks: "\"Nak... ini *Mama*.\"", warnaLabel: "#ffd23f", dur: 3.0 },
    { stasiun: "hp", notif: { siapa: "MAMA", teks: "Mama masih di kantor. Listrik di sini juga mati.", pil: "JANGAN BUKA PINTU" }, label: "", teks: "Tapi Mama *masih di kantor*.", bahaya: true, dur: 3.2, capY: 1400 },
    { stasiun: "adik", teks: "Adikmu cuma *diam*, natap pintu.", dur: 2.8, capY: 1450 },
    { stasiun: "intip", sosok: true, teks: "Kamu *ngintip*...", dur: 2.6, capY: 1500 },
    { stasiun: "gagang", pakai: "pilih", tanpaTeks: true, teks: "", dur: 2.6 },
  ],
};
