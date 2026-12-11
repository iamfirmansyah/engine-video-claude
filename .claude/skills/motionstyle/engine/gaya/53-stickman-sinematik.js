// 53 · Stickman Sinematik + UI Diegetik (thriller/survival beraturan) — stickman putih gading
// bersendi tanpa wajah, outline hitam, tokoh utama ber-glow oranye; kerumunan/zombie stickman kehijauan bermata nyala.
// Dunia tampak samping gelap (#1a1d22–#3a4048) satu sumber cahaya hangat + tekstur logam brushed. UI jadi adegan penuh:
// layar kunci HP, peringatan darurat merah, panel interkom, kartu RULE. HUD mono kiri atas (● DAY 1, jam besar, jalur).
import { h, kanvas, kata, masuk, goyang } from "../lib/core.js";

export const info = {
  nama: "Stickman Sinematik + UI",
  palet: { gelap: "#1a1d22", baja: "#3a4048", gading: "#ece4d8", ink: "#0e0f12", glow: "#ff8a2a", zombie: "#9fb88a", mata: "#e4ff6a", merah: "#e5322d", lime: "#c8f04a", kursi: "#2f5d9e" },
  font: ["Montserrat 800 (caption 72px, kata kunci lime)", "JetBrains Mono 700 (HUD, jam 120px)"],
};
const P = info.palet;
const R = Math.PI / 180;
const ujung = (x, y, l, a) => [x + Math.sin(a * R) * l, y + Math.cos(a * R) * l]; // 0 = ke bawah

// Stickman bersendi. pose: {badan, kepala, lenganL:[atas,bawah], lenganR, kakiL:[paha,betis], kakiR} (derajat, 0 = ke bawah,
// + = ke kanan layar: anggota kiri pakai sudut negatif supaya tidak menyilang). Anggota = garis tebal ujung bulat, tanpa bola sendi.
export function stick(o = {}) {
  const { id = "s", x = 0, y = 0, s = 1, glow = false, zombie = false, redup = 1 } = o;
  const pose = { badan: 0, lenganL: [-18, -8], lenganR: [18, 8], kakiL: [-11, -3], kakiR: [11, 3], ...o.pose };
  const c = zombie ? P.zombie : P.gading, w = 26;
  const pinggul = [0, -236], bahu = ujung(0, -236, 176, 180 + pose.badan), leher = ujung(...bahu, 22, 180 + pose.badan + (pose.kepala || 0)), kepala = ujung(...bahu, 78, 180 + pose.badan + (pose.kepala || 0));
  const tulang = (a, b) => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}"/>`;
  const bagian = (o0, [a1, a2], l1, l2) => { const m = ujung(...o0, l1, a1), e = ujung(...m, l2, a2); return [m, e]; };
  const [lkL, lkL2] = bagian(bahu, pose.lenganL, 100, 95), [lkR, lkR2] = bagian(bahu, pose.lenganR, 100, 95);
  const [kkL, kkL2] = bagian(pinggul, pose.kakiL, 115, 115), [kkR, kkR2] = bagian(pinggul, pose.kakiR, 115, 115);
  const garis = [tulang(pinggul, leher), tulang(bahu, lkL), tulang(lkL, lkL2), tulang(bahu, lkR), tulang(lkR, lkR2), tulang(pinggul, kkL), tulang(kkL, kkL2), tulang(pinggul, kkR), tulang(kkR, kkR2)].join("");
  const sendi = "";
  const mata = zombie ? `<circle cx="${kepala[0] + 16}" cy="${kepala[1] - 6}" r="9" fill="${P.mata}" filter="url(#nyala)"/><circle cx="${kepala[0] - 12}" cy="${kepala[1] - 6}" r="8" fill="${P.mata}" filter="url(#nyala)"/>` : "";
  const isi = `<g stroke-linecap="round">` +
    (glow ? `<g stroke="${P.glow}" stroke-width="${w + 26}" opacity=".55" filter="url(#nyala)" fill="${P.glow}">${garis}<circle cx="${kepala[0]}" cy="${kepala[1]}" r="68"/></g>` : "") +
    `<g stroke="${P.ink}" stroke-width="${w + 12}" stroke-linejoin="round" fill="${P.ink}">${garis}<circle cx="${kepala[0]}" cy="${kepala[1]}" r="60"/></g>` +
    `<g stroke="${c}" stroke-width="${w}" stroke-linejoin="round" fill="${c}">${garis}<circle cx="${kepala[0]}" cy="${kepala[1]}" r="54" stroke="none"/></g><circle cx="${kepala[0] - 16}" cy="${kepala[1] - 18}" r="14" fill="#fff" opacity=".35"/>${mata}</g>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><g id="${id}" style="filter:brightness(${redup})"><ellipse cx="0" cy="8" rx="110" ry="14" fill="#000" opacity=".35"/>${isi}</g></g>`;
}
const logam = (p) => `<filter id="${p}lg"><feTurbulence type="fractalNoise" baseFrequency=".004 .9" numOctaves="2" seed="4"/><feColorMatrix type="saturate" values="0"/></filter><rect width="1080" height="1920" filter="url(#${p}lg)" opacity=".1" style="mix-blend-mode:overlay"/>`;
const nyala = `<filter id="nyala" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>`;

export function setup(ctx) {
  ctx.lapis("latar", 0, `background:${P.gelap}`);
  const hud = ctx.lapis("hud", 45);
  hud.innerHTML = `<div style="position:absolute;left:56px;top:150px;font:700 30px 'JetBrains Mono';color:${P.merah}">● ${ctx.N.hari || "DAY 1"}</div>
<div class="jam" style="position:absolute;left:52px;top:190px;font:700 104px/1 'JetBrains Mono';color:${P.gading};text-shadow:0 0 24px rgba(0,0,0,.8)"></div>
<div style="position:absolute;left:58px;top:304px;font:700 26px 'JetBrains Mono';letter-spacing:2px;color:#9aa2ad">${ctx.N.jalur || "JALUR 9 · GERBONG 6"}</div>
<svg width="300" height="30" style="position:absolute;left:58px;top:350px">${Array.from({ length: 9 }, (_, i) => `<circle cx="${10 + i * 34}" cy="15" r="${i === 5 ? 9 : 5}" fill="${i === 5 ? P.glow : "#5d6570"}"/>`).join("")}<line x1="10" y1="15" x2="282" y2="15" stroke="#5d6570" stroke-width="2"/></svg>`;
  const jam = hud.querySelector(".jam"), [hh, mm] = (ctx.N.jam || "23:48").split(":").map(Number);
  for (let k = 0; k < Math.ceil(ctx.total / 4); k++) {
    const m = hh * 60 + mm + k, sp = h("span", { style: "position:absolute;left:0;top:0;opacity:0", html: `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}` }, jam);
    ctx.tl.set(sp, { opacity: 1 }, k * 4); ctx.tl.set(sp, { opacity: 0 }, Math.min((k + 1) * 4, ctx.total));
  }
  ctx.cap = ctx.lapis("cap", 50);
  ctx.lapis("vinyet", 44, "background:radial-gradient(ellipse at 50% 50%,transparent 50%,rgba(0,0,0,.65) 100%)");
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;left:70px;right:70px;top:${a.capY || 1400}px;text-align:center;font:800 72px/1.12 Montserrat;color:#fff;text-shadow:0 4px 18px rgba(0,0,0,.9)` }, ctx.cap);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "pop", sorot: a.bahaya ? P.merah : P.lime });
}
export function transisi(ctx, prev, a) {
  ctx.tl.fromTo(a.g, { opacity: 0 }, { opacity: 1, duration: 0.2, immediateRender: false }, a.t0);
}

// Interior gerbong tampak samping (dipakai beberapa adegan).
const gerbong = (p) => `<defs>${nyala}<radialGradient id="${p}lp" cx=".5" cy="0" r=".9"><stop offset="0" stop-color="#ffd89a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd89a" stop-opacity="0"/></radialGradient></defs>
<rect width="1080" height="1920" fill="${P.baja}"/><rect width="1080" height="420" fill="#24282e"/><rect x="380" y="400" width="320" height="16" rx="8" fill="#ffe9c2"/><rect y="400" width="1080" height="900" fill="url(#${p}lp)"/>
${[0, 1].map((i) => `<rect x="${60 + i * 640}" y="560" width="320" height="300" rx="24" fill="#0c0f14" stroke="#5a616b" stroke-width="10"/><rect x="${60 + i * 640}" y="560" width="320" height="300" rx="24" fill="#23324a" opacity=".35"/>`).join("")}
<rect y="500" width="1080" height="12" fill="#8a929c"/>${[150, 400, 680, 930].map((x) => `<line x1="${x}" y1="512" x2="${x}" y2="640" stroke="#8a929c" stroke-width="5"/><circle cx="${x}" cy="660" r="22" fill="none" stroke="#c9ced6" stroke-width="7"/>`).join("")}
<rect x="-20" y="1140" width="1120" height="150" rx="20" fill="${P.kursi}"/><rect x="-20" y="1040" width="1120" height="120" rx="20" fill="#3a6db3"/><rect y="1290" width="1080" height="630" fill="#2a2e35"/><rect y="1480" width="1080" height="8" fill="#e6b93b"/>
<rect x="526" y="420" width="28" height="1070" fill="#a9b3c0"/><rect x="532" y="430" width="6" height="1050" fill="#e2e8ef" opacity=".6"/>`;

export const adegan = {
  // Gerbong malam: penumpang duduk, kamu berdiri ber-glow memegang tiang, satu zombie di ujung.
  gerbong(ctx, a, g) {
    const p = "gb" + a.i, tl = ctx.tl;
    const cam = h("div", { style: "position:absolute;inset:0" }, g);
    const s = kanvas(cam);
    const duduk = { badan: -8, kepala: 6, kakiL: [84, 4], kakiR: [80, 0], lenganL: [24, 76], lenganR: [14, 70] };
    s.innerHTML = gerbong(p) + stick({ id: p + "d1", x: 140, y: 1290, s: 0.8, pose: duduk, redup: 0.6 }) + stick({ id: p + "d2", x: 330, y: 1290, s: 0.8, pose: { ...duduk, kepala: 10 }, redup: 0.6 }) + stick({ id: p + "d3", x: 820, y: 1290, s: 0.8, pose: duduk, redup: 0.6 }) +
      `<g class="z">${stick({ id: p + "z", x: 990, y: 1600, s: 1.0, zombie: true, pose: { badan: -12, kepala: -8, lenganL: [-100, -96], lenganR: [-110, -100], kakiL: [-12, -2], kakiR: [14, 4] }, redup: 0.85 })}</g>` +
      `<g class="y">${stick({ id: p + "y", x: 440, y: 1720, s: 1.4, glow: true, pose: { lenganL: [-18, -8], lenganR: [138, 172], kakiL: [-12, -2], kakiR: [12, 2] } })}</g>${logam(p)}`;
    tl.fromTo(cam, { scale: 1.05, rotation: -0.5, transformOrigin: "45% 60%" }, { scale: 1.12, rotation: 0.5, duration: a.dur, ease: "sine.inOut", immediateRender: false }, a.t0);
    for (let t = 0; t < a.dur; t += 1.1) tl.to(s.querySelector(".y"), { y: (t / 1.1) % 2 ? 0 : 7, duration: 1.1, ease: "sine.inOut" }, a.t0 + t);
    tl.fromTo(s.querySelector(".z"), { x: 60 }, { x: -60, duration: a.dur, ease: "none", immediateRender: false }, a.t0);
  },
  // Layar kunci HP penuh: jam besar, notifikasi panggilan tak terjawab muncul bertumpuk.
  kunci(ctx, a, g) {
    const tl = ctx.tl;
    const hp = h("div", { style: `position:absolute;left:150px;top:400px;width:780px;height:1240px;border-radius:90px;background:#050608;box-shadow:0 40px 90px rgba(0,0,0,.7),inset 0 0 0 6px #2a2d33;overflow:hidden` }, g);
    const lay = h("div", { style: `position:absolute;inset:22px;border-radius:72px;background:linear-gradient(180deg,#1d2a44,#0d1018 70%);color:#fff;font-family:Montserrat;text-align:center;overflow:hidden` }, hp);
    lay.innerHTML = `<div style="margin-top:80px;font:600 40px Montserrat;opacity:.85">${a.tanggal || "Jumat, 14 November"}</div><div style="font:700 190px/1 Montserrat;letter-spacing:-4px">${a.jam || "23:51"}</div>`;
    (a.notif || [["Ibu", "Panggilan tak terjawab (4)"], ["Ibu", "Kamu di mana? Angkat"], ["Info KRL", "Perjalanan dihentikan sementara"]]).forEach(([d, t], i) => {
      const n = h("div", { style: `position:absolute;left:40px;right:40px;top:${440 + i * 200}px;background:rgba(240,240,245,.16);backdrop-filter:blur(8px);border-radius:40px;padding:28px 34px;text-align:left`, html: `<div style="font:800 38px Montserrat">${d} <span style="float:right;font:600 28px Montserrat;opacity:.7">sekarang</span></div><div style="font:600 36px Montserrat;margin-top:8px;opacity:.9">${t}</div>` }, lay);
      masuk(tl, n, a.t0 + 0.3 + i * 0.45, "atas", { dur: 0.35 });
    });
    tl.fromTo(hp, { scale: 0.94, y: 30 }, { scale: 1, y: 0, duration: a.dur, ease: "sine.out", immediateRender: false }, a.t0);
  },
  // Peringatan darurat merah layar penuh, berkedip, guncang.
  darurat(ctx, a, g) {
    const tl = ctx.tl;
    const L = h("div", { style: `position:absolute;inset:0;background:${P.merah};color:#fff;font-family:Montserrat;text-align:center` }, g);
    L.innerHTML = `<svg viewBox="0 0 200 180" width="300" style="margin-top:420px"><path d="M100 10 L190 170 H10Z" fill="none" stroke="#fff" stroke-width="14" stroke-linejoin="round"/><rect x="92" y="62" width="16" height="60" fill="#fff"/><rect x="92" y="134" width="16" height="16" fill="#fff"/></svg>
<div style="font:800 100px/1 Montserrat;margin-top:30px;letter-spacing:.02em">${a.judul || "PERINGATAN"}</div><div style="font:800 60px/1.15 Montserrat;margin:22px 80px 0">${a.isi || "Tetap di dalam kereta. Jangan buka pintu."}</div>
<div style="font:700 30px 'JetBrains Mono';margin-top:40px;opacity:.85">PESAN DARURAT · ${a.sumber || "OPERATOR"}</div>`;
    for (let t = 0; t < a.dur; t += 0.5) tl.fromTo(L, { backgroundColor: P.merah }, { backgroundColor: "#8f1512", duration: 0.25, yoyo: true, repeat: 1, immediateRender: false }, a.t0 + t);
    goyang(tl, L, a.t0 + 0.05, 20, 8);
  },
  // Panel interkom: grid titik speaker, lampu hijau, tombol BICARA merah ditekan tangan stickman.
  interkom(ctx, a, g) {
    const p = "ik" + a.i, tl = ctx.tl;
    const s = kanvas(g);
    const titik = []; for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) if (Math.hypot(r - 4, c - 4) < 4.6) titik.push(`<circle cx="${340 + c * 50}" cy="${560 + r * 50}" r="13" fill="#0b0c0f"/>`);
    s.innerHTML = `<defs>${nyala}<linearGradient id="${p}pn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6a727e"/><stop offset="1" stop-color="#3a4048"/></linearGradient></defs><rect width="1080" height="1920" fill="${P.gelap}"/>
<rect x="160" y="380" width="760" height="1240" rx="40" fill="url(#${p}pn)" stroke="#0b0c0f" stroke-width="10"/>${titik.join("")}
<text x="540" y="1110" text-anchor="middle" font-family="JetBrains Mono" font-weight="700" font-size="40" fill="${P.gading}">${a.label || "INTERKOM MASINIS"}</text>
<circle class="led" cx="760" cy="470" r="20" fill="#3cff6a" filter="url(#nyala)"/><circle cx="760" cy="470" r="12" fill="#c8ffd4"/>
<g class="tb"><circle cx="540" cy="1340" r="150" fill="#5a0c0a"/><circle cx="540" cy="1330" r="140" fill="${P.merah}"/><text x="540" y="1348" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="56" fill="#fff">BICARA</text></g>
<g class="tg"><g stroke-linecap="round" fill="none"><path d="M1180 2000 L860 1640 L610 1390" stroke="${P.glow}" stroke-width="80" opacity=".5" filter="url(#nyala)"/><path d="M1180 2000 L860 1640 L610 1390" stroke="${P.ink}" stroke-width="58"/><path d="M1180 2000 L860 1640 L610 1390" stroke="${P.gading}" stroke-width="44"/></g><circle cx="860" cy="1640" r="30" fill="${P.gading}" stroke="${P.ink}" stroke-width="7"/><circle cx="600" cy="1380" r="42" fill="${P.gading}" stroke="${P.ink}" stroke-width="7"/></g>${logam(p)}`;
    const tA = a.t0 + Math.min(0.9, a.dur * 0.35);
    tl.fromTo(s.querySelector(".tg"), { x: 300, y: 330 }, { x: 0, y: 0, duration: tA - a.t0, ease: "power2.out", immediateRender: false }, a.t0);
    tl.to(s.querySelector(".tb"), { scale: 0.93, svgOrigin: "540 1340", duration: 0.08, yoyo: true, repeat: 1 }, tA);
    for (let t = 0.2; t < a.dur; t += 0.5) tl.fromTo(s.querySelector(".led"), { opacity: 1 }, { opacity: 0.3, duration: 0.25, yoyo: true, repeat: 1, immediateRender: false }, a.t0 + t);
  },
  // Kartu RULE merah di atas gerbong yang mulai dipenuhi stickman hijau bermata nyala.
  aturan(ctx, a, g) {
    const p = "ar" + a.i, tl = ctx.tl;
    const cam = h("div", { style: "position:absolute;inset:0" }, g);
    const s = kanvas(cam);
    s.innerHTML = gerbong(p) + `<rect width="1080" height="1920" fill="#000" opacity=".45"/>` +
      [140, 330, 760, 950].map((x, i) => `<g class="zz">${stick({ id: p + "z" + i, x, y: 1700 - (i % 2) * 40, s: 0.95, zombie: true, pose: { badan: (i % 2 ? 1 : -1) * 10, lenganL: [-100, -95], lenganR: [-110, -100], kakiL: [-11, -2], kakiR: [13, 3] }, redup: 0.8 })}</g>`).join("") +
      stick({ id: p + "y", x: 540, y: 1760, s: 1.3, glow: true, pose: { lenganL: [-26, -14], lenganR: [26, 14], kakiL: [-9, -2], kakiR: [9, 2] } }) + logam(p);
    s.querySelectorAll(".zz").forEach((z, i) => tl.fromTo(z, { x: i < 2 ? -120 : 120 }, { x: 0, duration: a.dur, ease: "none", immediateRender: false }, a.t0));
    const k = h("div", { style: `position:absolute;left:90px;right:90px;top:480px;background:${P.merah};color:#fff;border-radius:16px;padding:26px 34px;box-shadow:0 20px 50px rgba(0,0,0,.6);font-family:Montserrat`, html: `<div style="font:700 34px 'JetBrains Mono';letter-spacing:3px;opacity:.9">${a.nomor || "RULE #1"}</div><div style="font:800 64px/1.05 Montserrat;margin-top:10px">${a.aturan || "Jangan tatap mata mereka."}</div>` }, g);
    masuk(tl, k, a.t0 + 0.25, "cap", { dur: 0.35 });
    tl.fromTo(cam, { scale: 1 }, { scale: 1.06, duration: a.dur, ease: "sine.inOut", transformOrigin: "50% 70%", immediateRender: false }, a.t0);
  },
  cta(ctx, a, g) {
    const p = "ct" + a.i, tl = ctx.tl;
    const s = kanvas(g);
    s.innerHTML = gerbong(p) + `<rect width="1080" height="1920" fill="#000" opacity=".5"/>` + stick({ id: p + "y", x: 540, y: 1760, s: 1.4, glow: true, pose: { lenganL: [-24, -12], lenganR: [124, 160] } }) + logam(p);
    const k = h("div", { style: `position:absolute;left:80px;right:80px;top:470px;text-align:center;font:800 76px/1.08 Montserrat;color:#fff;text-shadow:0 4px 20px #000`, html: `${a.judul || "Kamu turun di stasiun <span style='color:" + P.lime + "'>berikutnya</span>?"}<div style="margin:26px auto 0;display:table;font:700 36px 'JetBrains Mono';color:#0e0f12;background:${P.lime};padding:12px 26px;border-radius:12px">${a.tombol || "JAWAB DI KOMEN"}</div>` }, g);
    k.style.zIndex = 60;
    masuk(tl, k, a.t0 + 0.2, "bawah");
  },
};
adegan.default = adegan.gerbong;

export const contoh = {
  hari: "DAY 1", jam: "23:48", jalur: "JALUR 9 · GERBONG 6",
  adegan: [
    { pakai: "gerbong", teks: "Kereta terakhir. Ada yang *aneh* di ujung gerbong.", dur: 3.2 },
    { pakai: "kunci", teks: "HP-mu bergetar. *Empat* panggilan dari Ibu.", dur: 3.0, capY: 1690 },
    { pakai: "darurat", teks: "", tanpaTeks: true, dur: 2.0 },
    { pakai: "interkom", teks: "Kamu tekan *interkom*. Masinis nggak jawab.", dur: 3.0, capY: 1660 },
    { pakai: "aturan", teks: "Satu aturan: *jangan* tatap mata mereka.", bahaya: true, dur: 3.2 },
    { pakai: "cta", tanpaTeks: true, teks: "", dur: 2.4 },
  ],
};
