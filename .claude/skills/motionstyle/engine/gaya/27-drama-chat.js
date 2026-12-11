// 27 · Drama Chat — narasi atas + avatar "KAMU", ponsel besar berisi aplikasi pesan (header oranye, gelembung
// berteks besar + avatar wajah SVG, keyboard), pesan masuk satu-satu, "sedang mengetik/merekam", pesan suara
// bergelombang, reaksi, pesan sistem, menu tarik pesan, pesan disematkan, nama grup berubah.
import { h, kata, masuk, goyang } from "../lib/core.js";
import { gaya, ponsel } from "../lib/ui.js";

export const info = {
  nama: "Drama Chat",
  palet: { latar: "#18101F", header: "#E9572B", kirim: "#2C2140", gelembung: "#FFFFFF", chatBg: "#F6F2ED", keyboard: "#E7E3DE", kuning: "#FFD23F" },
  font: ["Rubik 800 (narasi atas 58px)", "Inter 600 (chat 48px)"],
  catatan: "Isi chat per adegan di a.pesan = [{dari, teks, sisi, warna, kulit, rambut, ketik, suara, reaksi, sistem}] — pesan baru ditambahkan ke daftar yang sama (layar menggulir). suara:'0:07' = pesan suara (teks = transkrip); ketik:true / ketik:'merekam' = status di header sebelum pesan muncul; sistem:'…' = pil tengah.",
};
const P = info.palet;

// wajah bulat SVG (bukan emoji): kulit, rambut/kerudung, mata titik, mulut
export function muka(d = 72, { kulit = "#F2C29B", rambut = "#2A1E1A", kerudung = null, mulut = "senyum", keringat = false } = {}) {
  const m = { senyum: "M38 66 Q50 76 62 66", meringis: "M36 66 H64 M40 62 V70 M47 62 V70 M54 62 V70 M60 62 V70", o: "M50 64 m-6 0 a6 7 0 1 0 12 0 a6 7 0 1 0 -12 0" }[mulut] || mulut;
  const atas = kerudung
    ? `<path d="M12 64 Q10 14 50 12 Q90 14 88 64 Q92 92 50 98 Q8 92 12 64Z" fill="${kerudung}"/><ellipse cx="50" cy="58" rx="27" ry="30" fill="${kulit}"/>`
    : `<circle cx="50" cy="56" r="34" fill="${kulit}"/><path d="M16 52 Q14 16 50 16 Q86 16 84 52 Q74 34 50 34 Q30 34 16 52Z" fill="${rambut}"/>`;
  return `<svg width="${d}" height="${d}" viewBox="0 0 100 100" style="flex:none;display:block"><circle cx="50" cy="50" r="50" fill="#fff"/>${atas}<circle cx="39" cy="54" r="4.2" fill="#1b1410"/><circle cx="61" cy="54" r="4.2" fill="#1b1410"/><circle cx="31" cy="63" r="5" fill="#F28C8C" opacity=".55"/><circle cx="69" cy="63" r="5" fill="#F28C8C" opacity=".55"/><path d="${m}" stroke="#1b1410" stroke-width="3.4" fill="${mulut === "o" ? "#7a2b2b" : "none"}" stroke-linecap="round"/>${keringat ? `<path d="M80 30 Q86 40 80 44 Q74 40 80 30Z" fill="#7CC6F2"/>` : ""}</svg>`;
}

export function setup(ctx) {
  gaya(ctx, `.hp-chat .isi{position:absolute;left:0;right:0;top:150px;bottom:380px;overflow:hidden;background:${P.chatBg}}.hp-chat .gulir{position:absolute;left:22px;right:22px;bottom:16px}.hp-chat .baris{display:flex;align-items:flex-start;gap:12px;margin-bottom:16px;position:relative}`);
  ctx.lapis("latar", 0, `background:radial-gradient(ellipse at 50% 20%,#3A2350,${P.latar} 70%)`);
  const atas = ctx.lapis("atas", 50);
  h("div", { style: `position:absolute;top:56px;left:40px;width:150px;height:150px;border-radius:40px;background:${P.kuning};display:grid;place-items:center;box-shadow:0 8px 0 rgba(0,0,0,.3)`, html: muka(128, { mulut: "meringis", keringat: true }) + "<div style='position:absolute;bottom:-16px;background:#111;color:#fff;font:800 22px Rubik;padding:3px 12px;border-radius:9px'>KAMU</div>" }, atas);
  ctx.narasi = atas;
  // ponsel tetap sepanjang video; adegan menambah pesan
  const L = ctx.lapis("hp", 20);
  const { hp, layar } = ponsel(L, { y: 1170, w: 1010, hgt: 1600, layarBg: P.chatBg });
  hp.classList.add("hp-chat");
  const header = h("div", { style: `position:absolute;left:0;right:0;top:0;height:150px;background:${P.header};color:#fff;display:flex;align-items:flex-end;gap:16px;padding:0 26px 18px;font:800 38px Inter;z-index:5` }, layar);
  header.innerHTML = `<span style="font-size:40px">‹</span><div style="width:72px;height:72px;border-radius:50%;background:#fff3;display:grid;place-items:center">${muka(64, { rambut: "#5b3b2a" })}</div><div><div class="nama-grup">${ctx.N.grup || "Kelas 8B"}</div><div class="sub-grup" style="font:500 24px Inter;opacity:.85">${ctx.N.anggota || "32 anggota"}</div></div>`;
  ctx.namaGrup = header.querySelector(".nama-grup");
  ctx.subGrup = header.querySelector(".sub-grup");
  ctx.subAsli = ctx.subGrup.innerHTML;
  ctx.layar = layar;
  const isi = h("div", { class: "isi" }, layar);
  ctx.gulir = h("div", { class: "gulir" }, isi);
  const kb = h("div", { style: `position:absolute;left:0;right:0;bottom:0;height:380px;background:${P.keyboard};padding:20px 14px` }, layar);
  kb.innerHTML = `<div style="background:#fff;border-radius:30px;height:64px;margin-bottom:18px;font:500 28px Inter;color:#999;padding:15px 26px">Tulis pesan…</div>` + ["qwertyuiop", "asdfghjkl", "zxcvbnm"].map((r) => `<div style="display:flex;justify-content:center;gap:8px;margin-bottom:12px">${[...r].map((c) => `<div style="width:84px;height:70px;border-radius:12px;background:#fff;display:grid;place-items:center;font:500 34px Inter;color:#333;box-shadow:0 2px 0 #bbb">${c}</div>`).join("")}</div>`).join("");
  // riwayat chat yang sudah ada sejak detik 0 (N.riwayat = [{dari, teks, sisi, ...}])
  (ctx.N.riwayat || []).forEach((p) => baris(ctx.gulir, p));
}

// satu baris chat: avatar + gelembung (kiri), gelembung saja (kanan), atau pil sistem
function baris(parent, p) {
  if (p.sistem) return h("div", { class: "baris", style: "justify-content:center", html: `<div style="background:#E4DCD2;color:#5a5047;font:600 28px Inter;padding:10px 24px;border-radius:20px">${p.sistem}</div>` }, parent);
  const kiri = p.sisi !== "kanan";
  const r = h("div", { class: "baris", style: kiri ? "" : "justify-content:flex-end" }, parent);
  if (kiri) r.innerHTML = muka(72, { kulit: p.kulit, rambut: p.rambut, kerudung: p.kerudung, mulut: p.mulut });
  const b = h("div", { style: `position:relative;max-width:${kiri ? 770 : 820}px;background:${kiri ? P.gelembung : P.kirim};color:${kiri ? "#111" : "#fff"};font:600 48px/1.22 Inter;padding:16px 24px 10px;border-radius:${kiri ? "6px 30px 30px 30px" : "30px 6px 30px 30px"};box-shadow:0 3px 0 rgba(0,0,0,.08)` }, r);
  if (kiri) h("div", { style: `font:700 28px Inter;color:${p.warna || P.header};margin-bottom:4px`, text: p.dari }, b);
  if (p.suara) {
    const bar = Array.from({ length: 26 }, (_, i) => 10 + Math.round(Math.abs(Math.sin(i * 1.7) * 26 + Math.sin(i * 0.6) * 14)));
    b.innerHTML += `<div style="display:flex;align-items:center;gap:16px;margin:6px 0 8px"><div style="width:68px;height:68px;border-radius:50%;background:${P.header};display:grid;place-items:center"><svg width="26" height="30" viewBox="0 0 26 30"><path d="M2 2 L24 15 L2 28Z" fill="#fff"/></svg></div><div class="gel" style="display:flex;align-items:center;gap:6px;height:60px">${bar.map((v) => `<i style="display:block;width:8px;height:${v}px;border-radius:4px;background:#C9BFB4"></i>`).join("")}</div><div style="font:600 26px Inter;color:#8a7f75">${p.suara}</div></div><div style="font:700 20px Inter;letter-spacing:2px;color:#9a8f85">TEKS SUARA</div>`;
  }
  if (p.teks) h("div", { html: p.teks, style: p.suara ? "font:600 40px/1.25 Inter" : "" }, b);
  h("div", { style: "font:500 22px Inter;opacity:.5;text-align:right;margin-top:2px", text: p.jam || "21.47" }, b);
  if (p.reaksi) b.insertAdjacentHTML("beforeend", `<div class="reaksi" style="position:absolute;${kiri ? "left:20px" : "right:20px"};bottom:-30px;background:#fff;border-radius:22px;padding:4px 14px;font:700 28px Inter;color:#333;box-shadow:0 3px 8px rgba(0,0,0,.15)">${p.reaksi}</div>`);
  if (p.reaksi) r.style.marginBottom = "40px";
  return r;
}

export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:70px;left:220px;right:40px;font:800 58px/1.12 Rubik;color:#fff` }, ctx.narasi);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(b, a, ctx.tl, { mode: "pop", sorot: P.kuning });
}
// Tambahkan pesan pada waktu t. Baris ditumpuk dari bawah; akhir() menggeser daftar supaya
// pesan yang belum muncul tetap di bawah layar (gulir otomatis).
export function kirim(ctx, p, t) {
  const b = baris(ctx.gulir, p);
  b.style.opacity = 0;
  if (p.ketik) {
    ctx.tl.set(ctx.subGrup, { innerHTML: `${p.dari} sedang ${p.ketik === true ? "mengetik" : p.ketik}…` }, t - 0.8);
    ctx.tl.set(ctx.subGrup, { innerHTML: ctx.subAsli }, t);
  }
  ctx.tl.fromTo(b, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: false }, t);
  if (p.suara) ctx.tl.to(b.querySelectorAll(".gel i"), { background: P.header, duration: 0.05, stagger: 0.07 }, t + 0.3);
  const rk = b.querySelector(".reaksi");
  if (rk) ctx.tl.fromTo(rk, { scale: 0 }, { scale: 1, duration: 0.3, ease: "back.out(3)", immediateRender: false }, t + 0.6);
  (ctx.antrian ||= []).push({ b, t });
  return b;
}
export function akhir(ctx) {
  const q = (ctx.antrian || []).sort((x, y) => x.t - y.t);
  const tinggi = q.map(({ b }) => b.offsetHeight + parseFloat(b.style.marginBottom || 16));
  const sisa = (k) => tinggi.slice(k + 1).reduce((s, v) => s + v, 0);
  window.gsap.set(ctx.gulir, { y: sisa(-1) });
  q.forEach(({ t }, k) => ctx.tl.to(ctx.gulir, { y: sisa(k), duration: 0.25, ease: "power2.out" }, t));
}

export const adegan = {
  // a.pesan = [{...}] muncul berurutan di adegan ini
  default(ctx, a, g) {
    (a.pesan || []).forEach((p, i) => kirim(ctx, p, a.t0 + (p.ketik ? 0.9 : 0.3) + i * (a.jeda || 0.8)));
    if (a.namaGrup) { ctx.tl.set(ctx.namaGrup, { innerHTML: a.namaGrup }, a.t0 + 0.5); }
    if (a.goyang) goyang(ctx.tl, ctx.root.querySelector(".hp-chat"), a.t0 + 0.4, 16);
  },
  tarik(ctx, a, g) {
    adegan.default(ctx, a, g);
    const m = h("div", { style: `position:absolute;left:140px;right:140px;top:1180px;background:#fff;border-radius:24px;box-shadow:0 20px 50px rgba(0,0,0,.5);font:600 38px Inter;overflow:hidden;z-index:60`, html: `<div style="padding:26px 32px;border-bottom:1px solid #eee">Balas</div><div style="padding:26px 32px;border-bottom:1px solid #eee">Salin teks</div><div style="padding:26px 32px;color:#E5484D">Tarik pesan untuk semua</div>` }, g);
    g.style.zIndex = 40;
    masuk(ctx.tl, m, a.t0 + 0.4, "zoom", { dur: 0.3 });
    ctx.tl.to(m.lastChild, { background: "#FDE2E2", duration: 0.1 }, a.t0 + 1.2);
  },
  // pita "pesan disematkan" turun di bawah header (a.sematan = html)
  sematkan(ctx, a, g) {
    adegan.default(ctx, a, g);
    const s = h("div", { style: `position:absolute;left:0;right:0;top:150px;z-index:4;background:#FFF6E6;border-bottom:3px solid #F1D9B0;padding:16px 28px;display:flex;align-items:center;gap:18px;font:600 32px Inter;color:#4a3b2a`, html: `<svg width="40" height="40" viewBox="0 0 24 24"><path d="M14 2 L22 10 L19 11 L15 15 L15 20 L13 22 L8 17 L3 22 L2 21 L7 16 L2 11 L4 9 L9 9 L13 5 Z" fill="${P.header}"/></svg><div><div style="font:800 22px Inter;letter-spacing:1px;color:${P.header}">PESAN DISEMATKAN</div>${a.sematan || "Mama: pesan suara 0:07"}</div>` }, ctx.layar);
    s.style.opacity = 0;
    ctx.tl.fromTo(s, { yPercent: -110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.4, ease: "back.out(1.6)", immediateRender: false }, a.t0 + 0.9);
  },
};

const MAMA = { dari: "Mama", warna: "#C2417A", kerudung: "#C2417A" };
export const contoh = {
  merek: "MotionStyle",
  grup: "Kelas 8B",
  anggota: "32 anggota · Bu Wati",
  riwayat: [
    { dari: "Dika", teks: "Kelompok 3 belum mulai 😭", warna: "#2B8A3E", rambut: "#1d1d1d" },
    { dari: "Laras", teks: "Dika yang ketik ya", warna: "#7A4FC2", kerudung: "#7A4FC2" },
    { dari: "Dika", teks: "kok aku", warna: "#2B8A3E", rambut: "#1d1d1d", mulut: "o" },
  ],
  adegan: [
    { teks: "Grup kelas lagi bahas *tugas*.", pesan: [{ dari: "Bu Wati", warna: "#1F6FB2", kerudung: "#3E7CB1", teks: "Tugas kelompok dikumpulkan besok pagi ya 📚" }, { sisi: "kanan", teks: "Siap Bu, kelompok 2 aman 👍" }], dur: 3.0 },
    { teks: "Terus *Mama* ikut gabung...", pesan: [{ sistem: "Mama bergabung lewat tautan" }, { ...MAMA, ketik: true, teks: "Selamat malam Bapak Ibu 🙏🌹" }], dur: 3.0 },
    { teks: "...dan kirim *pesan suara*. 😱", pesan: [{ ...MAMA, ketik: "merekam", suara: "0:07", teks: "Nak, bekalmu ketinggalan. Besok Mama antar ke kelas, sama sendok bebekmu." }], goyang: true, dur: 3.2 },
    { teks: "Satu kelas langsung *ramai*.", pesan: [{ dari: "Dika", warna: "#2B8A3E", rambut: "#1d1d1d", mulut: "o", teks: "SENDOK BEBEK 😭😭", reaksi: "😂 24" }, { dari: "Laras", warna: "#7A4FC2", kerudung: "#7A4FC2", teks: "lucu bangett 🦆" }], jeda: 0.7, dur: 2.8 },
    { pakai: "sematkan", teks: "Besoknya Bu Guru malah *menyematkan* pesannya.", pesan: [{ sistem: "Bu Wati menyematkan pesan" }], dur: 3.0 },
  ],
};
