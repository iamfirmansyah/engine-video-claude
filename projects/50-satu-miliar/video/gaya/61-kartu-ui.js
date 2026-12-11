// 61 · Kartu UI Morph (SaaS motion) — kartu 1080×1080 abu terang neumorfik di tengah layar tegak, letterbox atas-bawah
// berwarna senada isi kartu (abu / warna foto / hitam) + teks atas berpil & teks bawah tetap. Isi kartu = satu gerak tanpa
// potong: titik → bar browser → kursor jadi caret → ketik → foto blur + pita teks → pil gradasi menyusut jadi titik →
// kalimat kinetik + chip slot-machine + seleksi biru → kotak "Menulis kode…" → tumpukan kartu masuk dari kanan → hitam.
// Dari project claude-bikin-video. Semua elemen HTML/SVG; blur masuk/keluar di tiap morph.
import { h } from "../lib/core.js";

export const info = {
  nama: "Kartu UI Morph",
  palet: { kartu: "#e8eaed", neu: "#eef0f3", tinta: "#111111", abu: "#8d9298", biru: "#2660d6", emas1: "#8a6a4c", emas2: "#e2bf86", letterbox: "#7b8380" },
  font: ["Inter 500–700 (UI, kalimat 56px, teks atas 56px)", "JetBrains Mono 500 (label kartu)"],
  catatan: "N.atas (HTML, [kata] = pil abu), N.bawah. Adegan: bar {ketik}, foto {pita[]}, pil {label}, kalimat {susun[], slot[[nama,warna]], pilih, ekor}, cari {chip, teks}, kartu {kartu[{tag,nama,ket,warna,gelap}]}, hitam {teks}.",
};
const P = info.palet;
const KX = 380; // posisi atas kartu di layar

const CSS = `
.ku { position:absolute; left:0; top:${KX}px; width:1080px; height:1080px; overflow:hidden; background:${P.kartu}; font-family:Inter,sans-serif; color:${P.tinta}; }
.ku .a { position:absolute; }
.ku .neu { background:${P.neu}; box-shadow:5px 5px 11px #c8cbd0,-5px -5px 11px #ffffff; }
.ku .ch { display:none; }
.ku .chip { position:relative; width:380px; height:70px; flex:none; }
.ku .cbg { position:absolute; inset:0; border-radius:14px; background:rgba(255,255,255,.7); box-shadow:0 0 0 1px rgba(0,0,0,.05); }
.ku .win { position:absolute; left:0; top:-70px; width:380px; height:210px; overflow:hidden; -webkit-mask-image:linear-gradient(transparent,rgba(0,0,0,.35) 30%,#000 40%,#000 60%,rgba(0,0,0,.35) 70%,transparent); }
.ku .lst { position:absolute; left:0; top:0; width:380px; }
.ku .it { height:70px; display:flex; align-items:center; gap:13px; padding-left:14px; font:500 44px/1 Inter,sans-serif; letter-spacing:-.6px; color:#2b2d31; white-space:nowrap; }
.ku .ic { width:42px; height:42px; border-radius:11px; flex:none; display:flex; align-items:center; justify-content:center; }
.ku .card { left:395px; top:368px; width:330px; height:345px; }
.ku .card .lb { position:absolute; left:2px; top:-26px; font:500 14px/18px Inter,sans-serif; color:#50545a; white-space:nowrap; }
.ku .card .im { position:absolute; inset:0; border-radius:10px; overflow:hidden; box-shadow:0 14px 30px rgba(20,24,30,.2); }
.ku .card .tag { position:absolute; left:20px; top:18px; padding:5px 11px; border-radius:8px; background:rgba(255,255,255,.16); font:500 17px/20px "JetBrains Mono",monospace; color:rgba(255,255,255,.9); }
.ku .card .vis { position:absolute; left:0; top:62px; width:330px; height:160px; display:flex; align-items:center; justify-content:center; }
.ku .card .nm { position:absolute; left:22px; bottom:50px; font:700 42px/48px Inter,sans-serif; letter-spacing:-1.2px; color:#fff; }
.ku .card .rl { position:absolute; left:22px; bottom:22px; font:500 21px/26px Inter,sans-serif; color:rgba(255,255,255,.78); }
.ku .card.lt .tag { background:rgba(0,0,0,.07); color:#3a3a3a; } .ku .card.lt .nm { color:#141414; } .ku .card.lt .rl { color:#5a5752; }
.ku-txt { position:absolute; left:0; width:1080px; text-align:center; color:#fff; font-family:Inter,sans-serif; text-shadow:0 2px 14px rgba(0,0,0,.35); }
.ku-txt .pill { display:inline-block; padding:0 16px; border-radius:14px; background:rgba(255,255,255,.24); text-shadow:none; }
`;
const huruf = (host, str, cls = "ch") => [...str].map((c) => h("span", { class: cls, text: c }, host));
const kartuBaru = (g, latar = P.kartu) => h("div", { class: "ku", style: `background:${latar}` }, g);
const blurMasuk = (tl, el, t, d = 0.3, dari = {}) => tl.fromTo(el, { opacity: 0, filter: "blur(10px)", ...dari }, { opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)", duration: d, ease: "expo.out", immediateRender: false }, t);
const letter = (ctx, a, warna) => ctx.tl.to(ctx.lb, { backgroundColor: warna, duration: 0.2, ease: "power1.inOut" }, a.t0);

export function setup(ctx) {
  const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  ctx.lb = ctx.lapis("letterbox", 0, `background:${P.letterbox}`);
  ctx.lapis("letterbox-kabut", 1, `background:radial-gradient(ellipse 90% 30% at 50% 20%,rgba(255,255,255,.12),transparent 70%),radial-gradient(ellipse 90% 30% at 50% 82%,rgba(255,255,255,.1),transparent 70%)`);
  const T = ctx.lapis("teks-tetap", 50);
  const atas = (ctx.N.atas || "Nol klik.<br>[Claude] yang desain.").replace(/\[([^\]]+)\]/g, '<span class="pill">$1</span>');
  h("div", { class: "ku-txt", style: "top:186px;font-weight:700;font-size:56px;line-height:74px;letter-spacing:-.5px", html: atas }, T);
  h("div", { class: "ku-txt", style: "top:1500px;font-weight:600;font-size:36px;line-height:48px;opacity:.92", text: ctx.N.bawah || "Desainer… aman nggak nih?" }, T);
}

export const adegan = {
  // Titik → bar browser (kembali, kolom, menu) + garis loading gradasi → kursor → caret → zoom → mengetik.
  bar(ctx, a, g) {
    const tl = ctx.tl, k = a.dur / 2.8, T = (x) => a.t0 + x * k;
    letter(ctx, a, P.letterbox);
    const K = kartuBaru(g);
    const cam = h("div", { class: "a", style: "inset:0;transform-origin:540px 540px" }, K);
    cam.innerHTML = `<div class="a neu bk" style="left:330px;top:515px;width:50px;height:50px;border-radius:25px;display:flex;align-items:center;justify-content:center;opacity:0"><svg width="20" height="20" viewBox="0 0 20 20"><path d="M12.5 4 6.5 10l6 6" fill="none" stroke="#1d1d1f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <div class="a neu inp" style="left:390px;top:515px;width:300px;height:50px;border-radius:25px;opacity:0"><svg class="a tab" style="left:18px;top:17px" width="16" height="16" viewBox="0 0 16 16"><rect x="2" y="3" width="12" height="7" rx="1.5" fill="none" stroke="#3a3d42" stroke-width="1.5"/><path d="M4 13h8" stroke="#3a3d42" stroke-width="1.5" stroke-linecap="round"/></svg><div class="a ph" style="left:44px;top:0;font:400 14px/50px Inter;color:${P.abu}">ketik...</div><div class="a typ" style="left:40px;top:0;font:400 18px/50px Inter;color:#1d1d1f;white-space:pre"></div><svg class="a rl" style="right:15px;top:16px" width="18" height="18" viewBox="0 0 18 18"><path d="M14.5 9a5.5 5.5 0 1 1-1.8-4.1" fill="none" stroke="#1d1d1f" stroke-width="1.7" stroke-linecap="round"/><path d="M13.5 2.2v3.2h-3.2" fill="none" stroke="#1d1d1f" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <div class="a neu mr" style="left:700px;top:515px;width:50px;height:50px;border-radius:25px;display:flex;align-items:center;justify-content:center;opacity:0"><svg width="22" height="6" viewBox="0 0 22 6"><circle cx="3" cy="3" r="2.4" fill="#1d1d1f"/><circle cx="11" cy="3" r="2.4" fill="#1d1d1f"/><circle cx="19" cy="3" r="2.4" fill="#1d1d1f"/></svg></div>
      <div class="a load" style="left:480px;top:579px;width:120px;height:3px;border-radius:2px;background:linear-gradient(90deg,#149a93,#37c08a,#a6d63c,#e6b23a,#149a93);background-size:300% 100%"></div><div class="a loadk" style="left:480px;top:578px;width:120px;height:5px;border-radius:3px;background:#111;opacity:0"></div><div class="a cur" style="left:533.5px;top:573.5px;width:13px;height:13px;border-radius:7px;background:#111;opacity:0"></div>`;
    const q = (s) => cam.querySelector(s), typ = huruf(q(".typ"), a.ketik || "poster"), car = h("span", { style: "display:inline-block;width:1.5px;height:20px;background:#1d1d1f;vertical-align:-4px;margin-left:1px;opacity:0" }, q(".typ"));
    tl.set(cam, { scale: 1.22 }, 0);
    [[".bk", 0.2], [".inp", 0.28], [".mr", 0.4]].forEach(([s, t]) => tl.fromTo(q(s), { opacity: 0, x: -18, filter: "blur(4px)" }, { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.35, ease: "expo.out", immediateRender: false }, T(t)));
    tl.fromTo(q(".load"), { scaleX: 0, backgroundPosition: "0% 0" }, { scaleX: 1, duration: 0.5, ease: "power3.out", immediateRender: false }, T(0.3));
    tl.to(q(".load"), { backgroundPosition: "100% 0", duration: 0.75, ease: "none" }, T(0.3));
    tl.to(q(".loadk"), { opacity: 1, duration: 0.08 }, T(0.98));
    tl.to(q(".loadk"), { scaleX: 0.35, scaleY: 1.6, duration: 0.12, ease: "power3.in" }, T(1.0));
    tl.to([q(".load"), q(".loadk")], { opacity: 0, duration: 0.04 }, T(1.12));
    tl.fromTo(q(".cur"), { opacity: 0, y: 0, scaleX: 2.2, scaleY: 0.6, filter: "blur(3px)" }, { opacity: 1, y: -86, scaleX: 1, scaleY: 1, filter: "blur(0px)", duration: 0.28, ease: "expo.out", immediateRender: false }, T(1.12));
    tl.to(q(".cur"), { x: 9, y: -82, duration: 0.55 * k, ease: "sine.inOut" }, T(1.42));
    tl.to(q(".cur"), { x: -109, y: -40, scaleX: 0.2, scaleY: 1.9, duration: 0.14, ease: "power3.inOut" }, T(1.98));
    tl.to([q(".ph"), q(".tab")], { opacity: 0, duration: 0.08 }, T(2.04));
    tl.to(cam, { scale: 2.45, duration: 0.36, ease: "power2.inOut" }, T(2.16));
    tl.to(q(".cur"), { opacity: 0, duration: 0.01 }, T(2.56));
    tl.set(car, { opacity: 1 }, T(2.56));
    typ.forEach((e, i) => tl.set(e, { display: "inline" }, T(2.6) + i * 0.045));
    tl.to([q(".bk"), q(".mr"), q(".rl")], { opacity: 0, scale: 0.7, duration: 0.1, ease: "power2.in" }, T(2.66));
  },
  // Foto blur warna-warni (gradasi kode) + pita teks kata per kata, lalu foto menyusut jadi pil dan hilang.
  foto(ctx, a, g) {
    const tl = ctx.tl, k = a.dur / 1.2, T = (x) => a.t0 + x * k;
    letter(ctx, a, a.warnaLetter || "#5e6d3a");
    const K = kartuBaru(g, "#3e5a2a");
    const ph = h("div", { class: "a", style: "inset:0;clip-path:inset(0px 0px 0px 0px round 0px)" }, K);
    ph.innerHTML = `<div class="a img" style="inset:-60px;filter:blur(38px);background:radial-gradient(circle at 25% 30%,#e8e08a,transparent 35%),radial-gradient(circle at 70% 25%,#f4f0c0,transparent 30%),radial-gradient(circle at 60% 70%,#2f6a3a,transparent 45%),radial-gradient(circle at 20% 80%,#9cc06a,transparent 40%),radial-gradient(circle at 85% 60%,#e07a4a,transparent 25%),#4a7a3a"></div>
      <div class="a band" style="left:0;top:492px;width:1080px;height:96px;background:linear-gradient(90deg,rgba(58,88,176,.72) 0%,rgba(120,150,215,.42) 48%,rgba(255,255,255,.14) 100%);border-top:1px solid rgba(255,255,255,.28);border-bottom:1px solid rgba(255,255,255,.28)"><div class="a bt" style="left:14px;top:0;font:500 40px/96px Inter;color:#fff;white-space:pre"></div></div>`;
    const bt = ph.querySelector(".bt"), bw = [], bch = [];
    (a.pita || ["poster", "sekarang", "dibikin", "dari", "kode"]).forEach((w, i) => { const s = h("span", { style: "display:inline-block" }, bt); bw.push(s); bch.push(...huruf(s, (i ? " " : "") + w)); });
    const car = h("span", { style: "display:inline-block;width:2.5px;height:42px;background:#fff;vertical-align:-6px;margin-left:2px" }, bt);
    tl.fromTo(ph.querySelector(".img"), { scale: 1.12 }, { scale: 1, duration: 0.9 * k, ease: "expo.out", immediateRender: false }, a.t0);
    const n0 = bw[0] ? bw[0].textContent.length : 0;
    bch.slice(0, n0).forEach((e) => tl.set(e, { display: "inline" }, a.t0));
    bch.slice(n0).forEach((e, i) => tl.set(e, { display: "inline" }, T(0.04) + i * 0.014));
    tl.to(car, { opacity: 0, duration: 0.01 }, T(0.48));
    bw.forEach((w, i) => tl.fromTo(w, { x: 0 }, { x: i * 16, duration: 0.28, ease: "power2.out", immediateRender: false }, T(0.5)));
    bw.slice(2).reverse().forEach((w, i) => tl.to(w, { opacity: 0, filter: "blur(6px)", duration: 0.06 }, T(0.78) + i * 0.05));
    tl.to(ph, { clipPath: "inset(170px 150px 190px 150px round 90px)", filter: "blur(6px)", duration: 0.08, ease: "power2.in" }, T(0.92));
    tl.to(ph, { clipPath: "inset(485px 380px 485px 380px round 30px)", filter: "blur(14px)", duration: 0.11, ease: "power3.in" }, T(1.0));
    tl.to(K, { backgroundColor: P.kartu, duration: 0.1 }, T(1.0));
    tl.to(ph, { opacity: 0, duration: 0.08 }, T(1.12));
  },
  // Pil gradasi emas berkilau ("Tanya Claude"), lalu dikerat menyusut jadi titik dan lenyap kabur.
  pil(ctx, a, g) {
    const tl = ctx.tl, k = a.dur / 1.05, T = (x) => a.t0 + x * k;
    letter(ctx, a, P.letterbox);
    const K = kartuBaru(g);
    const ask = h("div", { class: "a", style: `left:380px;top:485px;width:320px;height:110px;border-radius:4px;overflow:hidden;background:linear-gradient(90deg,#5b5855 0%,#8f7660 35%,#c79b6c 65%,#e6c58a 100%);background-size:200% 100%;clip-path:inset(0px 0px 0px 0px round 4px);box-shadow:0 8px 20px rgba(60,40,20,.12);opacity:0` }, K);
    ask.innerHTML = `<div class="a t" style="left:0;top:0;width:320px;text-align:center;font:500 34px/110px Inter;color:#fff;opacity:0">${a.label || "Tanya Claude"}</div><div class="a sh" style="left:-200px;top:0;width:200px;height:110px;background:linear-gradient(110deg,transparent 20%,rgba(255,255,255,.75) 50%,transparent 80%)"></div>`;
    tl.fromTo(ask, { opacity: 0, filter: "blur(12px)", backgroundPosition: "0% 0" }, { opacity: 1, filter: "blur(0px)", duration: 0.2, ease: "power3.out", immediateRender: false }, a.t0);
    tl.fromTo(ask.querySelector(".t"), { opacity: 0 }, { opacity: 1, duration: 0.15, immediateRender: false }, T(0.09));
    tl.to(ask, { backgroundPosition: "100% 0", duration: 0.7 * k, ease: "power1.inOut" }, T(0.07));
    tl.to(ask, { clipPath: "inset(0px 0px 0px 70px round 4px)", duration: 0.1, ease: "power2.in" }, T(0.65));
    tl.to(ask.querySelector(".t"), { opacity: 0, duration: 0.08 }, T(0.73));
    tl.to(ask, { clipPath: "inset(20px 92px 20px 98px round 3px)", duration: 0.14, ease: "power3.inOut" }, T(0.75));
    tl.fromTo(ask.querySelector(".sh"), { x: 0 }, { x: 560, duration: 0.3, ease: "power2.inOut", immediateRender: false }, T(0.73));
    tl.to(ask, { clipPath: "inset(30px 122px 30px 124px round 3px)", filter: "blur(10px)", opacity: 0, duration: 0.14, ease: "power2.in" }, T(0.9));
  },
  // Kalimat kinetik: kata pertama emas → hitam, kalimat bertambah, zoom ke ekor yang diketik, lalu kalimat utuh
  // dengan chip slot-machine (ikon generik) berputar ke pilihan, "ekor" terseleksi biru lalu runtuh.
  kalimat(ctx, a, g) {
    const tl = ctx.tl, k = a.dur / 2.6, T = (x) => a.t0 + x * k;
    letter(ctx, a, P.letterbox);
    const K = kartuBaru(g), kata = a.susun || ["bikin", "poster", "pakai"], ekor = a.ekor || "aja?";
    const slot = a.slot || [["Template", "#2f3440"], ["Aplikasi desain", "#5b3ec8"], ["Kode", "#d97757"], ["Kertas", "#3fa34d"]];
    const pilih = a.pilih ?? 2;
    const tri = '<svg width="16" height="16" viewBox="0 0 16 16"><path d="M5 3.5v9l7.5-4.5z" fill="#fff"/></svg>';
    const kt = h("div", { class: "a", style: "left:0;top:500px;width:1080px;height:80px;display:flex;justify-content:center;align-items:center;gap:15px;font:600 56px/80px Inter;letter-spacing:-1.4px" }, K);
    const kw = kata.map((w, i) => h("span", { style: "display:none;position:relative", html: i ? w : `<span style="background:linear-gradient(90deg,${P.emas1},#c99a62,${P.emas2});-webkit-background-clip:text;background-clip:text;color:transparent">${w}</span><span class="hk" style="position:absolute;left:0;top:0;color:#111;opacity:0">${w}</span>` }, kt));
    const kb = h("div", { class: "a", style: "right:70px;top:482px;height:116px;font:600 98px/116px Inter;letter-spacing:-2.6px;white-space:pre;transform-origin:100% 50%;opacity:0" }, K);
    h("span", { text: `${kata.join(" ")} ${slot[pilih][0]}` }, kb);
    const kbt = huruf(kb, " " + ekor, "ch");
    const k3 = h("div", { class: "a", style: "left:0;top:500px;width:1080px;height:80px;display:flex;justify-content:center;align-items:center;gap:15px;font:600 56px/80px Inter;letter-spacing:-1.4px;opacity:0" }, K);
    const k3l = h("span", { style: "color:#111", text: kata.join(" ") }, k3);
    const chip = h("div", { class: "chip", html: `<div class="cbg" style="opacity:0"></div><div class="win"><div class="lst">${slot.map(([n, c]) => `<div class="it"><div class="ic" style="background:${c}">${tri}</div>${n}</div>`).join("")}</div></div>` }, k3);
    const aja = h("span", { style: "position:relative;color:#111;transform-origin:100% 50%", html: `<span class="sel a" style="left:-4px;top:12px;width:calc(100% + 8px);height:56px;background:rgba(66,133,255,.28);border-radius:4px;transform-origin:0 50%;transform:scaleX(0)"></span><span style="position:relative">${ekor}</span>` }, k3);
    const lst = chip.querySelector(".lst");
    tl.set(kw[0], { display: "inline-block" }, a.t0);
    tl.fromTo(kw[0], { opacity: 0, filter: "blur(8px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.14, ease: "power3.out", immediateRender: false }, a.t0);
    tl.to(kw[0].querySelector(".hk"), { opacity: 1, duration: 0.12 }, T(0.16));
    kw.slice(1).forEach((w, i) => { tl.set(w, { display: "inline-block" }, T(0.34 + i * 0.1)); tl.fromTo(w, { opacity: 0, filter: "blur(8px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.13, ease: "power3.out", immediateRender: false }, T(0.34 + i * 0.1)); });
    tl.to(kt, { opacity: 0, scale: 1.3, filter: "blur(6px)", duration: 0.1, ease: "power2.in" }, T(0.55));
    tl.fromTo(kb, { opacity: 0, scale: 0.86, filter: "blur(6px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.14, ease: "power3.out", immediateRender: false }, T(0.58));
    kbt.forEach((e, i) => { const t = T(0.7) + i * 0.05; tl.set(e, { display: "inline" }, t); tl.fromTo(e, { opacity: 0.2, filter: "blur(5px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.08, immediateRender: false }, t); });
    tl.to(kb, { opacity: 0, scale: 0.6, filter: "blur(10px)", duration: 0.12, ease: "power3.in" }, T(1.12));
    tl.fromTo(k3, { opacity: 0, scale: 1.18, filter: "blur(10px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.18, ease: "power3.out", immediateRender: false }, T(1.18));
    tl.to(chip.querySelector(".cbg"), { opacity: 1, duration: 0.15 }, T(1.3));
    tl.fromTo(chip.querySelectorAll(".ic"), { scale: 0 }, { scale: 1, duration: 0.25, ease: "back.out(1.6)", immediateRender: false }, T(1.36));
    tl.set(lst, { y: 70 }, 0);
    // item ke-n berada di tengah jendela saat y = 70 - 70n
    for (let i = 1; i <= pilih; i++) tl.to(lst, { y: 70 - 70 * i, duration: 0.2, ease: i === pilih ? "power3.out" : "power2.inOut" }, T(1.5) + (i - 1) * 0.24);
    tl.to(aja.querySelector(".sel"), { scaleX: 1, duration: 0.12, ease: "power2.out" }, T(2.34));
    tl.to(aja, { color: P.biru, duration: 0.08 }, T(2.36));
    tl.to(k3l, { color: "#b9bdc3", duration: 0.12 }, T(2.44));
    tl.to(aja, { scaleX: 0, opacity: 0, duration: 0.12, ease: "power3.in" }, T(2.48));
    tl.to(k3l, { opacity: 0, filter: "blur(6px)", duration: 0.1 }, T(2.54));
  },
  // Chip pilihan geser ke kiri + kotak biru "Menulis kode..." terbuka dengan pemutar, lalu kabur jadi kartu.
  cari(ctx, a, g) {
    const tl = ctx.tl, k = a.dur / 0.65, T = (x) => a.t0 + x * k;
    letter(ctx, a, P.letterbox);
    const K = kartuBaru(g), c = a.chip || ["Kode", "#d97757"];
    const mc = h("div", { class: "a", style: "left:110px;top:505px;opacity:0", html: `<div class="chip"><div class="cbg"></div><div class="win"><div class="lst" style="transform:translateY(70px)"><div class="it"><div class="ic" style="background:${c[1]}"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M5 3.5v9l7.5-4.5z" fill="#fff"/></svg></div>${c[0]}</div></div></div></div>` }, K);
    const sb = h("div", { class: "a", style: "left:520px;top:503px;width:430px;height:74px;border-radius:12px;background:linear-gradient(90deg,rgba(160,196,255,.75),rgba(118,166,255,.55));border:2px solid rgba(80,140,255,.75);box-shadow:0 0 0 5px rgba(80,140,255,.12);clip-path:inset(-10px 100% -10px -10px);box-sizing:border-box;opacity:0" }, K);
    const spin = h("div", { class: "a", style: "left:22px;top:20px;width:30px;height:30px;border-radius:50%;border:3px solid rgba(38,96,214,.25);border-top-color:#2660d6;box-sizing:border-box" }, sb);
    const sx = huruf(h("div", { class: "a", style: `left:66px;top:0;font:500 38px/70px Inter;color:${P.biru};white-space:pre` }, sb), a.teks2 || "Menulis kode...");
    tl.fromTo(mc, { opacity: 0, x: 300, filter: "blur(4px)" }, { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.34, ease: "expo.out", immediateRender: false }, a.t0);
    tl.to(sb, { opacity: 1, duration: 0.01 }, T(0.04));
    tl.to(sb, { clipPath: "inset(-10px -10px -10px -10px)", duration: 0.22, ease: "power3.out" }, T(0.04));
    tl.fromTo(spin, { rotation: 0 }, { rotation: 720, duration: a.dur, ease: "none", immediateRender: false }, a.t0);
    sx.forEach((e, i) => tl.set(e, { display: "inline" }, i < 12 ? T(0.08) + i * 0.022 : T(0.37) + (i - 12) * 0.06));
    tl.to(sb, { opacity: 0, filter: "blur(10px)", scale: 0.9, duration: 0.1, ease: "power2.in" }, a.t1 - 0.06);
    tl.to(mc, { opacity: 0, duration: 0.08 }, a.t1 - 0.04);
  },
  // Tumpukan kartu masuk dari kanan (satu tiap ±0,42 dtk); kartu sebelumnya mundur ke kiri & mengecil; gelap dari atas.
  kartu(ctx, a, g) {
    const tl = ctx.tl, K = kartuBaru(g);
    letter(ctx, a, P.letterbox);
    const D = a.kartu || [
      { tag: "/tipografi", nama: "tipografi", ket: "huruf yang pas", warna: "linear-gradient(150deg,#1d5fd8,#5aa2ff)", vis: `<svg width="180" height="120" viewBox="0 0 180 120"><text x="10" y="96" font-family="Inter" font-weight="800" font-size="110" fill="#fff">Aa</text></svg>` },
      { tag: "/warna", nama: "warna", ket: "palet otomatis", warna: "#121412", vis: `<svg width="220" height="100" viewBox="0 0 220 100">${["#8fd42a", "#f2c230", "#e5484d", "#3e8bf2", "#b46be8"].map((c, i) => `<circle cx="${30 + i * 40}" cy="50" r="26" fill="${c}"/>`).join("")}</svg>` },
      { tag: "/tata-letak", nama: "tata letak", ket: "grid rapi", warna: "radial-gradient(circle at 50% 35%,#2a2d38,#0b0c10 70%)", vis: `<svg width="170" height="130" viewBox="0 0 170 130" fill="none" stroke="#fff" stroke-width="3"><rect x="6" y="6" width="158" height="118" rx="8"/><path d="M6 46H164M70 46V124M70 86H164"/></svg>` },
      { tag: "/ikon", nama: "ikon", ket: "digambar dari kode", warna: "linear-gradient(150deg,#0ba88b,#21d6b5)", vis: `<svg width="200" height="130" viewBox="0 0 200 130"><circle cx="58" cy="66" r="40" fill="#fff"/><circle cx="58" cy="66" r="18" fill="#12b596"/><path d="M150 26l10 22 24 3-17 17 4 24-21-11-21 11 4-24-17-17 24-3z" fill="#fff"/></svg>` },
      { tag: "/animasi", nama: "animasi", ket: "gerak & easing halus", warna: "#f3f0ea", gelap: true, vis: `<svg width="220" height="130" viewBox="0 0 220 130"><path d="M14 116H206M14 116V10" stroke="#ccc" stroke-width="2"/><path d="M14 116C44 20 96 14 206 14" fill="none" stroke="#141414" stroke-width="5" stroke-linecap="round"/><circle cx="206" cy="14" r="8" fill="#141414"/></svg>` },
    ];
    const kk = D.map((d) => h("div", { class: `a card${d.gelap ? " lt" : ""}`, style: "opacity:0", html: `<div class="lb">kit${d.tag}</div><div class="im" style="background:${d.warna}"><div class="tag">${d.tag}</div><div class="vis">${d.vis}</div><div class="nm">${d.nama}</div><div class="rl">${d.ket}</div></div>` }, K));
    const lime = h("div", { class: "a", style: "inset:0;background:#c3ef3f;mix-blend-mode:multiply;opacity:.95" }, kk[0].querySelector(".im"));
    const step = Math.min(0.42, (a.dur - 0.8) / Math.max(1, D.length - 1));
    tl.fromTo(kk[0], { opacity: 0, scale: 0.55, filter: "blur(12px)" }, { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.45, ease: "expo.out", immediateRender: false }, a.t0);
    tl.to(lime, { opacity: 0, duration: 0.35, ease: "power1.in" }, a.t0 + 0.1);
    kk.slice(1).forEach((c, i) => {
      const t = a.t0 + 0.42 + i * step;
      tl.fromTo(c, { opacity: 0, x: 300, filter: "blur(14px)" }, { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.32, ease: "expo.out", immediateRender: false }, t);
      tl.to(kk[i], { x: -165, scale: 0.94, opacity: 1, duration: 0.32, ease: "expo.out" }, t);
      if (i > 0) tl.to(kk[i - 1], { x: -260, scale: 0.9, opacity: 0, duration: 0.22, ease: "expo.out" }, t);
    });
    const gr = h("div", { class: "a", style: "inset:0;background:linear-gradient(180deg,#2a2b2e 0%,rgba(60,62,66,.75) 35%,rgba(232,234,237,0) 75%);opacity:0" }, K);
    const bk = h("div", { class: "a", style: "inset:0;background:#000;opacity:0" }, K);
    tl.to(gr, { opacity: 1, duration: 0.14, ease: "power2.in" }, a.t1 - 0.26);
    tl.to(bk, { opacity: 1, duration: 0.1, ease: "power2.in" }, a.t1 - 0.12);
    tl.to(ctx.lb, { backgroundColor: "#000", duration: 0.2 }, a.t1 - 0.2);
  },
  // Layar hitam: kalimat penutup diketik huruf per huruf di tengah kartu.
  hitam(ctx, a, g) {
    const tl = ctx.tl;
    letter(ctx, a, "#000");
    const K = kartuBaru(g, "#000");
    const t = h("div", { class: "a", style: "left:0;top:500px;width:1080px;text-align:center;font:500 52px/80px Inter;color:#fff" }, K);
    huruf(t, a.teks2 || "Pakai Claude.").forEach((e, i) => tl.set(e, { display: "inline" }, a.t0 + 0.2 + i * 0.06));
  },
};
adegan.default = adegan.bar;

export const contoh = {
  merek: "MotionStyle",
  atas: "Nol klik.<br>[Claude] yang desain.",
  bawah: "Desainer… aman nggak nih?",
  adegan: [
    { pakai: "bar", tanpaTeks: true, teks: "", ketik: "poster", dur: 2.8 },
    { pakai: "foto", tanpaTeks: true, teks: "", pita: ["poster", "sekarang", "dibikin", "dari", "kode"], dur: 1.2 },
    { pakai: "pil", tanpaTeks: true, teks: "", label: "Tanya Claude", dur: 1.05 },
    { pakai: "kalimat", tanpaTeks: true, teks: "", susun: ["bikin", "poster", "pakai"], ekor: "aja?", dur: 2.6 },
    { pakai: "cari", tanpaTeks: true, teks: "", dur: 0.65 },
    { pakai: "kartu", tanpaTeks: true, teks: "", dur: 2.6 },
    { pakai: "hitam", tanpaTeks: true, teks: "", teks2: "Pakai Claude.", dur: 2.0 },
  ],
};
