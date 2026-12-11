// 51 · Clay 3D (komedi 3D clay) — boneka clay bertekstur sidik jari (bump),
// kamar malam (lampu meja hangat, cahaya bulan, layar laptop), robot Claude oranye kubus berkaki pendek yang beraksi lewat
// mata (dot/happy/sad/wide/squint/line), lompat & squash. Kamera dekat di meja, DOF kuat, GTAO. Subtitle pil putih.
// Pustaka: gaya/kita/clay/{core,stage,kid,bot,room,props}.js (diimpor dinamis: membuat canvas saat dimuat).
import { h, kata } from "../lib/core.js";

export const info = {
  nama: "Clay 3D",
  palet: { bot: "#d97757", tinta: "#2b2622", kamar: "#1d2333", lampu: "#ffcf8a", layar: "#bfe2ff", krem: "#fff6e8" },
  font: ["Rubik 700 (subtitle pil 52px)", "JetBrains Mono (layar laptop)"],
  catatan: "a.kamera = anak | meja | robot | samping | lebar. a.bot = {eyes, hop, squash, lean, turn, armUp, armWave, sweat, glow, brows, lookX}. a.anak = {smile, open, lid, browA, turn, nod, ketik}. a.layar = baris teks di laptop.",
};
const P = info.palet;
let L = null;
async function muat() {
  if (L) return L;
  const [c, st, kd, bt, rm, pr] = await Promise.all(["core", "stage", "kid", "bot", "room", "props"].map((n) => import(`./kita/clay/${n}.js`)));
  return (L = { ...c, ...st, ...kd, ...bt, ...rm, ...pr });
}

export async function setup(ctx) {
  const { THREE, createStage, buildRoom, buildLaptop, buildKid, poseKid, handQuat, buildBot, poseBot, KID, DESK_Y, steam } = await muat();
  const canvas = ctx.root.querySelector("#gl");
  canvas.style.display = "block";
  const st = createStage(canvas, { width: 1080, height: 1920 });
  const { scene, camera, render } = st;
  const room = buildRoom(scene);
  st.placeLamp(room.R.lampPos);
  const LAP = new THREE.Vector3(KID.x - 0.06, DESK_Y + 0.013, 0.47), LX = LAP.x;
  st.lights.screen.intensity = 0.3; st.lights.screen.position.set(LAP.x, DESK_Y + 0.22, LAP.z + 0.05);
  const isi = new THREE.DirectionalLight("#ffd2a8", 0.55); isi.position.set(0.6, 1.8, -2.2); scene.add(isi);
  const kid = buildKid(); scene.add(kid);
  const bot = buildBot(); bot.scale.setScalar(0.5); scene.add(bot);
  const uap = steam(5, 4); uap.scale.setScalar(0.6); scene.add(uap);
  const laptop = buildLaptop(); laptop.position.copy(LAP); scene.add(laptop);
  const sTex = laptop.userData.screenTex, sCtx = sTex.userData.ctx;
  const KB_Z = LAP.z - 0.05;
  const CAM = {
    anak: { pos: [0.0, 1.5, 3.4], look: [-0.25, 1.08, 0.1], fov: 34, fokus: "anak", ruang: true },
    lebar: { pos: [0.1, 1.5, 4.3], look: [0.1, 0.95, 0.4], fov: 38, fokus: "laptop", ruang: true },
    meja: { pos: [0.4, DESK_Y + 0.42, 1.85], look: [0.56, DESK_Y + 0.15, 0.7], fov: 40, fokus: "bot" },
    robot: { pos: [0.66, DESK_Y + 0.24, 1.42], look: [0.56, DESK_Y + 0.12, 0.7], fov: 40, fokus: "bot" },
    samping: { pos: [1.1, DESK_Y + 0.24, 1.2], look: [0.5, DESK_Y + 0.1, 0.62], fov: 40, fokus: "bot" },
  };
  const v3 = (x, y, z) => new THREE.Vector3(x, y, z), chestQ = new THREE.Quaternion();
  const A = ctx.A;
  let kunciLayar = "";
  ctx.render = (t) => {
    const a = A.find((x) => t >= x.t0 && t < x.t1) || A[A.length - 1];
    const c = CAM[a.kamera || "anak"] || CAM.anak, k = Math.min(1, (t - a.t0) / a.dur);
    const pos = v3(...c.pos), look = v3(...c.look);
    pos.lerp(look, 0.06 * k); // dorong pelan
    camera.fov = c.fov; camera.position.copy(pos); camera.lookAt(look); camera.updateProjectionMatrix();
    // anak: duduk mengetik (IK ke tombol laptop), wajah dari a.anak
    const ks = { lean: 0.15, nod: -0.05, lid: 0.5, smile: 0.1, ...(a.anak || {}) };
    if (a.anak?.bicara) ks.open = 0.25 + 0.45 * Math.abs(Math.sin(t * 13));
    kid.position.set(KID.x, KID.y, KID.z); kid.rotation.y = 0;
    const ketik = a.anak?.ketik ?? 1;
    ks.targets = (PP) => {
      PP.chest.getWorldQuaternion(chestQ);
      const cW = (x, y, z) => PP.chest.localToWorld(v3(x, y, z)), kW = (x, y, z) => kid.localToWorld(v3(x, y, z));
      const out = {};
      for (const [tag, s] of [["R", -1], ["L", 1]]) {
        const kol = (tag === "R" ? 4 : 8) + Math.round(ketik * Math.abs(Math.sin(t * 9 + s)) * 2);
        const keyPos = laptop.userData.keyWorld(1, kol), lift = ketik * Math.max(0, Math.sin(t * 18 + s * 1.7)) * 0.02;
        const an = (35 * Math.PI) / 180, q = handQuat(v3(s * 0.12, -Math.sin(an), Math.cos(an)), v3(0, -Math.cos(an), -Math.sin(an)));
        out["arm" + tag] = { pos: keyPos.clone().add(v3(0, 0.012 + lift, 0)).sub(v3(-0.03 * s, -0.131, 0).applyQuaternion(q)), quat: q, pole: cW(s * 0.55, 0.05, -0.25) };
        out["fingers" + tag] = [0, 0.85, 0.9, 0.9]; out["thumb" + tag] = [0.4, 0.4];
        out["leg" + tag] = { pos: kW(s * 0.15, -0.03, 0.32), quat: kid.getWorldQuaternion(new THREE.Quaternion()), pole: kW(s * 0.05, 0.6, 1.4) };
      }
      out.phone = 0;
      return out;
    };
    poseKid(kid, ks, t);
    // robot di meja samping laptop
    const b = { eyes: "dot", ...(a.bot || {}) };
    const hop = b.hopTiap ? Math.max(0, Math.sin((t - a.t0) * Math.PI * 2 / b.hopTiap)) * 0.06 : b.hop || 0;
    bot.position.set(0.56, DESK_Y + 0.001, 0.7);
    bot.rotation.y = b.rotY ?? Math.atan2(camera.position.x - 0.56, camera.position.z - 0.7) + (b.rotOff ?? 0);
    poseBot(bot, { ...b, hop, squash: (b.squash || 0) + (hop > 0.03 ? -0.08 : 0) }, t);
    uap.visible = !!b.uap; uap.position.set(bot.position.x, DESK_Y + 0.2, bot.position.z); uap.quaternion.copy(camera.quaternion);
    if (uap.visible) uap.children.forEach((u, i) => { const f = (t * 0.6 + i / uap.children.length) % 1; u.position.y = f * 0.25; u.material.opacity = 0.6 * (1 - f); });
    // layar laptop: baris kode/teks naskah
    const baris = a.layar || ctx.N.layar || ["> bikin fitur login", "  ✓ selesai", "> sekarang dark mode", "  ⠋ mengerjakan..."];
    const n = Math.min(baris.length, 1 + Math.floor((t - a.t0) * 2.2)), kk = a.i + ":" + n;
    if (kk !== kunciLayar && sCtx) {
      kunciLayar = kk; const W = sCtx.canvas.width, H = sCtx.canvas.height;
      sCtx.fillStyle = "#16181f"; sCtx.fillRect(0, 0, W, H);
      sCtx.fillStyle = "#d97757"; sCtx.fillRect(0, 0, W, H * 0.09);
      sCtx.font = `700 ${Math.round(H * 0.075)}px 'JetBrains Mono', monospace`;
      baris.slice(0, n).forEach((l, i) => { sCtx.fillStyle = l.includes("✓") ? "#7ee08a" : l.startsWith(">") ? "#e8e4dc" : "#9aa3b5"; sCtx.fillText(l, W * 0.05, H * (0.2 + i * 0.12)); });
      sTex.needsUpdate = true;
    }
    const fokus = { anak: v3(KID.x, 1.4, KID.z), laptop: LAP, bot: bot.position }[c.fokus];
    render({ target: fokus, aperture: c.ruang ? 0.0008 : 0.0028, maxblur: c.ruang ? 0.01 : 0.016 });
  };
  ctx.cap = ctx.lapis("cap", 50);
}
// Subtitle pil putih membulat (kata muncul).
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;left:50%;top:${a.capY || 1440}px;transform:translateX(-50%);max-width:940px;width:max-content;text-align:center;background:rgba(255,246,232,.95);border-radius:36px;padding:18px 34px;font:700 52px/1.18 Rubik;color:${P.tinta};box-shadow:0 10px 30px rgba(0,0,0,.35)` }, ctx.cap);
  if (a.siapa) h("div", { style: `font:700 26px 'JetBrains Mono';color:${P.bot};margin-bottom:4px`, text: a.siapa }, b);
  const k = h("div", {}, b);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(k, a, ctx.tl, { mode: "muncul", sorot: P.bot });
}
export const adegan = { default() {} };

export const contoh = {
  adegan: [
    { kamera: "anak", teks: "Jam dua pagi, kamu *masih* nyuruh-nyuruh.", anak: { smile: 0.4, lid: 0.35 }, bot: { eyes: "happy" }, dur: 3.2 },
    { kamera: "meja", siapa: "CLAUDE", teks: "Siap! Fitur *kedua puluh*... dikerjain!", bot: { eyes: "happy", hopTiap: 0.5, armWave: 1 }, dur: 3.0 },
    { kamera: "robot", teks: "Tapi lama-lama... *matanya* mulai sayu.", bot: { eyes: "line", sweat: 1, squash: 0.12, brows: 0.6, uap: true }, layar: ["> tambah 3 fitur lagi", "> sekalian redesign", "> deadline besok ya"], dur: 3.2 },
    { kamera: "lebar", teks: "Kasih dia *istirahat* dong.", anak: { ketik: 0, smile: 0.2 }, bot: { eyes: "sad", squash: 0.2 }, dur: 2.8 },
  ],
};
