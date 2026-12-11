// 28 · Kuis Interaktif — panggung kuis TV toska: lampu sorot, papan judul koral, nomor soal + bintang, kartu soal krem,
// maskot bohlam "Pak Nyala" berekspresi + balon, timer lingkaran, grid 2×2 opsi A–D, jawaban benar menyala + sinar.
import { h, kanvas, kata, masuk, hidup, goyang } from "../lib/core.js";
import { gaya, timerBulat } from "../lib/ui.js";

export const info = {
  nama: "Kuis Interaktif",
  palet: { biru1: "#0F5257", biru2: "#06292C", magenta: "#FF6B4A", kuning: "#FFD23F", hijau: "#3CCB8F", krem: "#F6F0DC", opsi: "#13707A", jingga: "#FFE9A8" },
  font: ["Titan One (judul)", "Rubik 800 (soal 46px, opsi 34px)"],
  catatan: "Adegan soal: a.soal, a.opsi[4], a.benar (0-3), a.kata (balon maskot). Timer hitung mundur selama adegan sampai jawaban dibuka di a.buka (detik relatif).",
};
const P = info.palet;

export function setup(ctx) {
  gaya(ctx, `.ops{display:flex;align-items:center;gap:16px;background:${P.opsi};border:4px solid #3FB3BE;border-radius:24px;padding:30px 24px;font:800 42px Rubik;color:#fff;box-shadow:0 10px 0 #073A3F}.ops b{width:64px;height:64px;border-radius:50%;background:${P.kuning};color:#0B2E31;display:grid;place-items:center;flex:none}`);
  const L = ctx.lapis("panggung", 0, `background:radial-gradient(ellipse at 50% 35%,${P.biru1},${P.biru2} 70%)`);
  const s = kanvas(L);
  let titik = "";
  for (let y = 0; y < 1920; y += 36) for (let x = (y / 36) % 2 ? 18 : 0; x < 1080; x += 36) titik += `<circle cx="${x}" cy="${y}" r="3" fill="#fff" opacity="${0.05 + ((x * y) % 7) / 60}"/>`;
  s.innerHTML = `${titik}<path d="M100 0 L380 1920 H540Z M980 0 L700 1920 H540Z" fill="#fff" opacity=".05"/><ellipse cx="540" cy="1760" rx="520" ry="90" fill="#0A3B40" stroke="#2C8E96" stroke-width="4"/><ellipse cx="540" cy="1760" rx="380" ry="62" fill="none" stroke="#2C8E96" stroke-width="3" opacity=".7"/><ellipse cx="540" cy="1760" rx="240" ry="38" fill="none" stroke="#4FC7CF" stroke-width="3" opacity=".6"/>${[...Array(14)].map((_, i) => `<circle cx="${i * 80}" cy="20" r="8" fill="${P.kuning}" opacity=".8"/>`).join("")}${[...Array(14)].map((_, i) => `<circle cx="${20 + i * 80}" cy="${1850 + (i % 2) * 14}" r="${42 + (i % 3) * 6}" fill="#03181A"/><path d="M${-20 + i * 80} 1920 q40 -60 80 0z" fill="#03181A"/>`).join("")}`;
  const J = ctx.lapis("judul", 40);
  J.innerHTML = `<div style="position:absolute;top:120px;left:50%;transform:translateX(-50%);background:${P.magenta};color:#fff;font:400 78px 'Titan One';padding:18px 56px;border-radius:22px;border:6px solid #FFD9CF;box-shadow:0 10px 0 #B8402A,0 0 40px ${P.magenta}88;white-space:nowrap;text-shadow:0 5px 0 #B8402A">${ctx.N.judul || "TEBAK NALAR"}<div style="position:absolute;inset:-18px;border-radius:30px;background:radial-gradient(circle,${P.kuning} 0 5px,transparent 6px) 0 0/34px 34px;-webkit-mask:linear-gradient(#000,#000) content-box,linear-gradient(#000,#000);-webkit-mask-composite:xor;padding:10px;pointer-events:none"></div></div>`;
  ctx.panggung = ctx.lapis("isi", 30);
}
export function teks(ctx, a) {}
// Maskot pembawa acara "Pak Nyala": bohlam kaca berpendar dengan filamen, wajah (alis, mata berkilau, pipi),
// badan = fitting sekrup logam bergaris, headset mikrofon, lengan + tangan, kaki bersepatu, di podium bundar.
// eks: mikir | senang | kaget | panik
const TT = `stroke="#2A1E10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
export function maskot(eks = "mikir") {
  const mulut = { mikir: `<path d="M-14 26 q14 -6 28 0" fill="none" ${TT}/>`, senang: `<path d="M-26 18 q26 36 52 0z" fill="#7A3A14" ${TT}/><path d="M-14 36 q14 8 28 0" fill="#F28C7A"/>`, kaget: `<ellipse cx="0" cy="28" rx="13" ry="16" fill="#7A3A14" ${TT}/>`, panik: `<path d="M-22 28 l8 -8 l8 8 l8 -8 l8 8 l6 -6" fill="none" ${TT}/>` }[eks];
  const mY = eks === "mikir" ? -30 : -20;
  return `<g class="maskot"><ellipse cx="0" cy="250" rx="150" ry="34" fill="#0A3B40" stroke="#4FC7CF" stroke-width="5"/><ellipse cx="0" cy="244" rx="120" ry="22" fill="#0F5257"/>${[...Array(10)].map((_, i) => `<circle cx="${-120 + i * 27}" cy="${262 + Math.sin(i) * 4}" r="4" fill="${P.kuning}"/>`).join("")}
  <path d="M-34 160 v66 h-30 q-10 0 -10 12 h52 v-78z M34 160 v66 h30 q10 0 10 12 h-52 v-78z" fill="#2A1E10" ${TT}/>
  <circle cx="0" cy="-60" r="150" fill="${P.kuning}" opacity=".16"/>
  <path d="M-56 70 h112 v22 h-112z M-52 92 h104 v20 h-104z M-48 112 h96 v20 h-96z M-40 132 h80 v18 q-40 18 -80 0z" fill="#B7BEC6" ${TT}/><path d="M-50 80 h100 M-46 102 h92 M-42 122 h84" stroke="#fff" stroke-width="4" opacity=".5"/>
  <path d="M-58 72 C-110 30 -118 -40 -100 -90 C-80 -150 -30 -174 0 -174 C30 -174 80 -150 100 -90 C118 -40 110 30 58 72Z" fill="${P.jingga}" ${TT}/><path d="M-70 -110 Q-86 -60 -76 -20" stroke="#fff" stroke-width="12" fill="none" opacity=".55" stroke-linecap="round"/>
  <path d="M-16 70 L-10 50 M16 70 L10 50" fill="none" stroke="#E0A030" stroke-width="5" opacity=".7"/><path d="M-10 50 q5 -8 10 0 q5 8 10 0" fill="none" stroke="#FF9F1C" stroke-width="5"/>
  <path d="M-52 ${mY - 38} q18 ${eks === "panik" ? 10 : -10} 34 0 M52 ${mY - 38} q-18 ${eks === "panik" ? 10 : -10} -34 0" fill="none" ${TT} stroke-width="6"/>
  <g class="mata"><ellipse cx="-32" cy="${mY}" rx="22" ry="26" fill="#fff" ${TT}/><ellipse cx="32" cy="${mY}" rx="22" ry="26" fill="#fff" ${TT}/><circle cx="${eks === "mikir" ? -24 : -30}" cy="${mY + (eks === "mikir" ? -8 : 4)}" r="11" fill="#0B2E31"/><circle cx="${eks === "mikir" ? 40 : 34}" cy="${mY + (eks === "mikir" ? -8 : 4)}" r="11" fill="#0B2E31"/><circle cx="-26" cy="${mY - 4}" r="4" fill="#fff"/><circle cx="38" cy="${mY - 4}" r="4" fill="#fff"/></g>
  ${mulut}<ellipse cx="-66" cy="12" rx="14" ry="8" fill="#F28C7A" opacity=".6"/><ellipse cx="66" cy="12" rx="14" ry="8" fill="#F28C7A" opacity=".6"/>
  <path d="M-104 -60 Q-112 -170 0 -178 Q112 -170 104 -60" fill="none" stroke="#2A1E10" stroke-width="12"/><rect x="-118" y="-76" width="28" height="44" rx="10" fill="${P.magenta}" ${TT} stroke-width="4"/><path d="M-104 -32 Q-100 20 -46 24" fill="none" stroke="#2A1E10" stroke-width="6"/><circle cx="-42" cy="24" r="9" fill="#2A1E10"/>
  <path d="M-58 60 Q-120 90 -116 150" fill="none" stroke="#2A1E10" stroke-width="26" stroke-linecap="round"/><path d="M-58 60 Q-120 90 -116 150" fill="none" stroke="${P.jingga}" stroke-width="16" stroke-linecap="round"/><circle cx="-116" cy="156" r="15" fill="${P.jingga}" ${TT} stroke-width="3"/>
  <path d="M58 60 Q120 40 132 -20" fill="none" stroke="#2A1E10" stroke-width="26" stroke-linecap="round"/><path d="M58 60 Q120 40 132 -20" fill="none" stroke="${P.jingga}" stroke-width="16" stroke-linecap="round"/><circle cx="134" cy="-28" r="16" fill="${P.jingga}" ${TT} stroke-width="3"/><path d="M128 -42 v-26" ${TT} stroke-width="8"/></g>`;
}
export const adegan = {
  soal(ctx, a, g) {
    const tl = ctx.tl, buka = a.t0 + (a.buka ?? a.dur - 1.2);
    const no = h("div", { style: `position:absolute;top:290px;left:0;right:0;display:flex;justify-content:center;gap:16px;font:400 38px 'Titan One';color:#fff`, html: `<span style="background:#083236;border-radius:30px;padding:6px 24px">SOAL ${a.nomor}/${a.dari}</span><span style="background:#083236;border-radius:30px;padding:6px 24px;letter-spacing:6px">${[...Array(a.dari)].map((_, i) => `<span style="color:${i < a.nomor ? P.kuning : "#2C6E73"}">★</span>`).join("")}</span>` }, g);
    const kartu = h("div", { style: `position:absolute;top:400px;left:60px;right:60px;background:${P.krem};border-radius:24px;padding:56px 40px;text-align:center;font:800 58px/1.15 Rubik;color:#0B2E31;box-shadow:0 10px 0 #C9BE9A;border:6px solid #F0E3C0;background-image:radial-gradient(circle,#F2B6A0 0 4px,transparent 5px);background-size:30px 30px;background-position:0 0;background-clip:border-box` }, g);
    h("div", { style: `position:absolute;top:-34px;left:20px;background:${P.magenta};color:#fff;font:400 34px 'Titan One';padding:6px 22px;border-radius:14px;box-shadow:0 5px 0 #B8402A`, text: `SOAL ${a.nomor}` }, kartu);
    const isiK = h("div", { style: `background:${P.krem};border-radius:12px;padding:6px` }, kartu);
    kata(isiK, { ...a, kata: a.kata }, tl, { mode: "pop" });
    masuk(tl, kartu, a.t0, "lipat", { dur: 0.4 });
    const s = kanvas(g);
    s.innerHTML = `<g transform="translate(230 960) scale(1.0)"><g class="mk">${maskot("mikir")}</g></g><g transform="translate(230 960) scale(1.0)"><g class="mk2">${maskot("senang")}</g></g>`;
    const mk2 = s.querySelector(".mk2");
    mk2.style.opacity = 0;
    tl.set(s.querySelector(".mk"), { opacity: 0 }, buka);
    tl.set(mk2, { opacity: 1 }, buka);
    hidup(tl, s.querySelector(".mk"), a.t0, buka, "melayang", { per: 0.8 });
    if (a.bisik) { const b = h("div", { style: `position:absolute;left:400px;top:820px;background:#fff;border-radius:34px;padding:16px 30px;font:800 40px Rubik;color:#0B2E31;box-shadow:0 6px 0 #BFE3E6`, text: a.bisik }, g); masuk(tl, b, a.t0 + 0.8, "pop"); tl.to(b, { opacity: 0, duration: 0.1 }, buka); }
    const tb = timerBulat(ctx, g, a.t0 + 0.3, buka, { x: 860, y: 1000, warna: P.hijau });
    tl.to(tb, { opacity: 0, duration: 0.15 }, buka);
    const grid = h("div", { style: `position:absolute;left:50px;right:50px;top:1300px;display:grid;grid-template-columns:1fr 1fr;gap:24px` }, g);
    const ops = a.opsi.map((o, i) => h("div", { class: "ops", html: `<b>${"ABCD"[i]}</b>${o}` }, grid));
    ops.forEach((o, i) => masuk(tl, o, a.t0 + 0.5 + i * 0.12, "pop", { dur: 0.3 }));
    ops.forEach((o, i) => { if (i === a.benar) { tl.to(o, { background: P.kuning, color: "#0B2E31", scale: 1.06, duration: 0.2 }, buka); } else tl.to(o, { opacity: 0.55, filter: "saturate(.3)", duration: 0.2 }, buka); });
    const ray = kanvas(g);
    ray.innerHTML = `<g class="ray">${[...Array(16)].map((_, i) => { const an = (i / 16) * Math.PI * 2; return `<path d="M${ops.length ? 540 : 0} 1300 L${540 + Math.cos(an) * 700} ${1300 + Math.sin(an) * 700} L${540 + Math.cos(an + 0.12) * 700} ${1300 + Math.sin(an + 0.12) * 700}Z" fill="#fff" opacity=".12"/>`; }).join("")}</g>`;
    ray.style.zIndex = -1;
    const r = ray.querySelector(".ray");
    r.style.opacity = 0;
    tl.to(r, { opacity: 1, duration: 0.2 }, buka);
    tl.fromTo(r, { rotation: 0 }, { rotation: 25, svgOrigin: "540 1300", duration: a.t1 - buka, ease: "none", immediateRender: false }, buka);
    // lencana "JAWABAN X" bergerigi kuning muncul saat dibuka
    const lj = kanvas(g);
    lj.innerHTML = `<g transform="translate(860 1010)"><g class="lj"><path d="${[...Array(28)].map((_, i) => { const r = i % 2 ? 88 : 108, an = (i / 28) * Math.PI * 2; return (i ? "L" : "M") + (Math.cos(an) * r).toFixed(1) + " " + (Math.sin(an) * r).toFixed(1); }).join("")}Z" fill="${P.kuning}" stroke="#0B2E31" stroke-width="5"/><text y="-30" font-family="Rubik" font-weight="800" font-size="20" text-anchor="middle" fill="#0B2E31">YANG BENAR</text><text y="46" font-family="Titan One" font-size="96" text-anchor="middle" fill="#0B2E31">${"ABCD"[a.benar]}</text></g></g>`;
    lj.querySelector(".lj").style.opacity = 0;
    masuk(tl, lj.querySelector(".lj"), buka + 0.05, "cap", { rot: 8 });
    if (a.ket) { const k = h("div", { style: `position:absolute;left:370px;top:870px;background:${P.hijau};color:#fff;border-radius:24px;padding:12px 22px;font:800 30px Rubik`, text: a.ket }, g); k.style.opacity = 0; masuk(tl, k, buka + 0.2, "pop"); }
  },
  skor(ctx, a, g) {
    const k = h("div", { style: `position:absolute;top:330px;left:70px;right:70px;background:${P.krem};border-radius:30px;padding:40px;text-align:center;font:800 64px Rubik;color:#0B2E31`, html: `${a.tanya || "Kamu benar berapa?"}<div style="display:flex;gap:22px;justify-content:center;margin-top:24px">${(a.pilihan || ["0", "1", "2"]).map((s, i, arr) => `<span style="background:${i === arr.length - 1 ? P.kuning : "#E8E0C6"};border-radius:50%;width:90px;height:90px;display:grid;place-items:center;font:800 44px Rubik">${s}</span>`).join("")}</div>` }, g);
    masuk(ctx.tl, k, a.t0, "lipat");
    const s = kanvas(g);
    s.innerHTML = `<g transform="translate(270 1100) scale(1.15)"><g class="mk">${maskot("senang")}</g></g>`;
    const b = h("div", { style: `position:absolute;left:420px;top:900px;background:#fff;border-radius:30px;padding:24px 34px;font:800 44px Rubik;color:#0B2E31`, html: a.ajak || `Adu sama<br><span style="color:${P.magenta}">temanmu!</span>` }, g);
    masuk(ctx.tl, b, a.t0 + 0.5, "pop");
    hidup(ctx.tl, s.querySelector(".mk"), a.t0, a.t1, "melayang", { per: 0.6 });
  },
};
adegan.default = adegan.soal;

export const contoh = {
  merek: "MotionStyle",
  judul: "TEBAK NALAR",
  adegan: [
    { pakai: "soal", nomor: 1, dari: 2, teks: "Hewan darat tercepat di dunia?", opsi: ["Singa", "Cheetah", "Kuda", "Kanguru"], benar: 1, bisik: "Hmm…", ket: "Cheetah bisa lari 100 km/jam!", dur: 4.4, buka: 3.2 },
    { pakai: "soal", nomor: 2, dari: 2, teks: "Pelangi punya berapa warna?", opsi: ["5 warna", "6 warna", "7 warna", "8 warna"], benar: 2, bisik: "Me-ji-ku…", ket: "Mejikuhibiniu = 7", dur: 4.4, buka: 3.2 },
    { pakai: "skor", teks: "", dur: 2.6 },
  ],
};
