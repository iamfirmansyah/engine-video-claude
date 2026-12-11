// 38 · Sebelum–Sesudah — kartu ilustrasi "sebelum" & "sesudah" dalam satu bingkai, garis pembagi digeser tangan,
// chip SEBELUM/SESUDAH, kilau & busa, tab kategori di bawah, harga + tombol pesan.
import { h, kanvas, kata, masuk, hidup, rng } from "../lib/core.js";
import { gaya } from "../lib/ui.js";

export const info = {
  nama: "Sebelum–Sesudah",
  palet: { latar: "#F1F5FA", mint: "#3B7FC4", mintMuda: "#DCEAF7", abu: "#9B9588", teks: "#2A2A28", kotor: "#8A7A66", kuning: "#FFD23F" },
  font: ["Rubik 700 (judul 54px)", "Caveat (judul miring)", "Inter (chip)"],
  catatan: "isiSebelum/isiSesudah = markup SVG 840x620 (gambar kotor vs bersih dari objek yang sama).",
};
const P = info.palet;

export function setup(ctx) {
  gaya(ctx, `.chip-ss{position:absolute;top:24px;font:800 22px Inter;padding:8px 16px;border-radius:20px;letter-spacing:.05em}`);
  ctx.lapis("latar", 0, `background:radial-gradient(ellipse at 20% 10%,#D6E8FF 0,transparent 40%),radial-gradient(ellipse at 90% 90%,#FFE6CC 0,transparent 45%),${P.latar}`);
  const T = ctx.lapis("tab", 40);
  const tab = h("div", { style: `position:absolute;top:1560px;left:0;right:0;display:flex;justify-content:center;gap:14px` }, T);
  const nama = ctx.N.kategori || ["Sneaker", "Kanvas", "Kulit", "Jemput"];
  const el = nama.map((n) => h("div", { style: `font:700 32px Inter;padding:14px 28px;border-radius:30px;background:#fff;color:${P.abu};box-shadow:0 4px 10px rgba(0,0,0,.06)`, text: n }, tab));
  ctx.A.forEach((a) => { if (a.tab != null) { ctx.tl.set(el[a.tab], { background: P.mint, color: "#fff" }, a.t0); ctx.tl.set(el[a.tab], { background: "#fff", color: P.abu }, a.t1); } });
  ctx.judul = ctx.lapis("judul", 50);
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:250px;left:60px;right:60px;text-align:center;font:700 68px/1.15 Rubik;color:${P.teks}` }, ctx.judul);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  const sp = kata(b, a, ctx.tl, { mode: "naik" });
  sp.filter((s) => s.classList.contains("hl")).forEach((s) => (s.style.cssText += `;background:linear-gradient(transparent 62%,${P.kuning} 62%)`));
}
// Tangan semi-3D menjepit kenop penggeser (ujung jari di 0,0), lengan mint ke bawah.
export function tanganGeser() {
  return `<defs><radialGradient id="ss-kulit" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#FFE3C8"/><stop offset=".6" stop-color="#F0BE95"/><stop offset="1" stop-color="#CF9064"/></radialGradient></defs>
  <path d="M-70 120 L-90 520 L90 520 L80 120Z" fill="${P.mint}"/><path d="M-74 130 H82" stroke="#2A5F96" stroke-width="12"/>
  <path d="M-70 130 C-90 60 -70 10 -40 0 L-14 -60 C-8 -76 14 -76 16 -58 L18 -6 C40 -8 64 6 70 40 L76 130Z" fill="url(#ss-kulit)"/>
  <path d="M-40 20 C-60 30 -66 60 -54 80 M70 50 C50 60 40 70 30 70" stroke="#CF9064" stroke-width="5" fill="none" opacity=".6"/><ellipse cx="2" cy="-56" rx="9" ry="6" fill="#FFF1E2"/>`;
}
// Bingkai pembanding dengan penggeser. Garis bergerak dari kanan ke kiri (membuka "sesudah"). o.selesai: mulai sudah terbuka.
export function pembanding(ctx, g, a, sebelum, sesudah, { t = a.t0 + 0.6, d = 1.4, selesai = false } = {}) {
  const f = h("div", { style: `position:absolute;left:70px;top:470px;width:940px;height:1000px;border-radius:40px;overflow:hidden;background:#fff;box-shadow:0 24px 50px rgba(0,0,0,.15);border:10px solid #fff` }, g);
  const a1 = h("div", { style: "position:absolute;inset:0" }, f);
  kanvas(a1, 940, 1000).innerHTML = sebelum;
  const a2 = h("div", { style: "position:absolute;inset:0;clip-path:inset(0 0 0 100%)" }, f);
  kanvas(a2, 940, 1000).innerHTML = sesudah;
  h("div", { class: "chip-ss", style: `left:26px;background:#fff;color:${P.abu};font-size:28px`, text: "SEBELUM" }, a1);
  h("div", { class: "chip-ss", style: `right:26px;background:${P.mint};color:#fff;font-size:28px`, text: "✦ SESUDAH" }, a2);
  const garis = h("div", { style: `position:absolute;top:0;bottom:0;left:916px;width:8px;background:#fff;box-shadow:0 0 10px rgba(0,0,0,.25)`, html: `<div style="position:absolute;top:50%;left:-40px;width:88px;height:88px;margin-top:-44px;border-radius:50%;background:#fff;box-shadow:0 4px 12px rgba(0,0,0,.25);display:grid;place-items:center;font:800 36px Inter;color:${P.teks}">⟺</div>` }, f);
  const tg = kanvas(g);
  tg.innerHTML = `<g class="tg">${tanganGeser()}</g>`;
  const tgEl = tg.querySelector(".tg");
  const p = { x: selesai ? 0 : 100 };
  const terap = () => { a2.style.clipPath = `inset(0 0 0 ${p.x}%)`; garis.style.left = `${(p.x / 100) * 916}px`; window.gsap.set(tgEl, { x: 84 + (p.x / 100) * 916, y: 1030 }); };
  terap();
  if (!selesai) {
    ctx.tl.fromTo(p, { x: 100 }, { x: 0, duration: d, ease: "power2.inOut", immediateRender: false, onUpdate: terap }, t);
    ctx.tl.fromTo(tgEl, { opacity: 0, y: 1300 }, { opacity: 1, y: 1030, duration: 0.3, immediateRender: false }, t - 0.35);
  } else { ctx.tl.fromTo(p, { x: 6 }, { x: 0, duration: 0.6, ease: "power2.out", immediateRender: false, onUpdate: terap }, a.t0); ctx.tl.to(tgEl, { y: 1400, opacity: 0, duration: 0.4 }, a.t0 + 0.4); }
  return { f, a2 };
}
// Sepatu kets tampak samping (kotor vs bersih), mengisi bingkai 940x1000.
// Sneaker low-top realistis tampak samping (ujung kaki di kanan), mengisi bingkai 940x1000.
// Lapisan: sol karet bergerigi, midsol, upper bergradasi, penahan tumit, toe cap, mudguard, garis samping,
// eyestay + lubang tali + tali bersilang, lidah, kerah berbantalan, jahitan. bersih=false: kusam, lumpur, debu.
export function sepatu(bersih) {
  const r = rng(4), id = bersih ? "spb" : "spk";
  const tinta = "#2E2C2A";
  const C = bersih
    ? { up1: "#FFFFFF", up2: "#E9ECEF", up3: "#C9CED4", ovl: "#F4F6F8", ovl2: "#DDE2E7", mid1: "#FFFFFF", mid2: "#E3E6E9", sol: "#F2A65A", sol2: "#D9822B", tali: "#FFFFFF", taliB: "#C9CED4", aksen: P.mint, aksen2: "#2A5F96", dalam: "#3D4B57", lidah: "#F7F8FA", latar: "#E2EEF9", ubin: "#CFE1F3", lantai: "#F0F6FC" }
    : { up1: "#E2D9C9", up2: "#CBBFAA", up3: "#A99B83", ovl: "#D6CAB4", ovl2: "#B8AA90", mid1: "#D8CDB7", mid2: "#B3A58A", sol: "#8A7B64", sol2: "#6C5F4C", tali: "#BDB19B", taliB: "#8F826C", aksen: "#8A8676", aksen2: "#6E6A5C", dalam: "#3A342C", lidah: "#D9CEB9", latar: "#CBC4B6", ubin: "#BBB3A4", lantai: "#A69A86" };
  const st = (w = 4, c = tinta) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const jahit = (d) => `<path d="${d}" fill="none" stroke="${bersih ? "#AEB5BD" : "#7E715C"}" stroke-width="3" stroke-dasharray="9 7" stroke-linecap="round"/>`;
  // lubang tali di eyestay & titik silang tali
  const lubang = [[372, 468], [412, 446], [454, 462], [498, 480], [544, 500], [590, 520]];
  const lubangB = [[360, 500], [404, 482], [446, 500], [490, 520], [536, 540], [580, 560]];
  let tali = "";
  for (let i = 0; i < lubang.length - 1; i++) {
    const [ax, ay] = lubang[i], [bx, by] = lubangB[i + 1], [cx, cy] = lubangB[i], [dx, dy] = lubang[i + 1];
    tali += `<path d="M${ax} ${ay} L${bx} ${by}" ${st(13, C.taliB)}/><path d="M${ax} ${ay} L${bx} ${by}" ${st(9, C.tali)}/>`;
    tali += `<path d="M${cx} ${cy} L${dx} ${dy}" ${st(13, C.taliB)}/><path d="M${cx} ${cy} L${dx} ${dy}" ${st(9, C.tali)}/>`;
  }
  tali += `<path d="M372 468 C392 500 400 540 392 580" fill="none" ${st(12, C.taliB)}/><path d="M372 468 C392 500 400 540 392 580" fill="none" ${st(8, C.tali)}/><path d="M372 468 C376 510 362 556 340 590" fill="none" ${st(12, C.taliB)}/><path d="M372 468 C376 510 362 556 340 590" fill="none" ${st(8, C.tali)}/><rect x="334" y="584" width="12" height="22" rx="4" fill="${C.taliB}" transform="rotate(25 340 595)"/><rect x="386" y="576" width="12" height="22" rx="4" fill="${C.taliB}" transform="rotate(-8 392 587)"/>`;
  const mata = lubang.concat(lubangB).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${C.dalam}"/><circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${bersih ? "#B9C0C8" : "#8F826C"}" stroke-width="3"/>`).join("");
  const gerigi = [...Array(36)].map((_, i) => `<path d="M${140 + i * 20} 784 v14" stroke="${C.sol2}" stroke-width="5" stroke-linecap="round"/>`).join("");
  const lumpur = bersih ? "" : [
    ...[...Array(14)].map(() => `<ellipse cx="${160 + r() * 680}" cy="${700 + r() * 70}" rx="${18 + r() * 40}" ry="${8 + r() * 14}" fill="#6B5843" opacity="${0.55 + r() * 0.35}"/>`),
    `<path d="M120 770 q40 -30 90 -8 q30 -34 80 -4 q50 -26 100 6 q40 -24 90 -2 q60 -30 110 4 q50 -20 90 6 q40 -20 70 0 V800 H120Z" fill="#5E4C3A" opacity=".85"/>`,
    ...[...Array(10)].map(() => `<ellipse cx="${600 + r() * 240}" cy="${560 + r() * 130}" rx="${10 + r() * 22}" ry="${6 + r() * 10}" fill="#7A6450" opacity="${0.45 + r() * 0.35}"/>`),
    ...[...Array(26)].map(() => `<circle cx="${150 + r() * 690}" cy="${420 + r() * 320}" r="${2 + r() * 5}" fill="#6B5843" opacity="${0.5 + r() * 0.4}"/>`),
    `<path d="M240 560 C320 540 420 600 520 590" stroke="#8A7B64" stroke-width="18" fill="none" opacity=".35" stroke-linecap="round"/>`,
  ].join("") + `<g opacity=".5">${[...Array(10)].map((_, i) => `<circle cx="${200 + i * 70 + r() * 30}" cy="${830 + r() * 40}" r="${4 + r() * 6}" fill="#8A7B64"/>`).join("")}</g>`;
  const kilau = (x, y, k) => `<path class="kl" d="M${x} ${y - 34 * k} Q${x + 4 * k} ${y - 4 * k} ${x + 34 * k} ${y} Q${x + 4 * k} ${y + 4 * k} ${x} ${y + 34 * k} Q${x - 4 * k} ${y + 4 * k} ${x - 34 * k} ${y} Q${x - 4 * k} ${y - 4 * k} ${x} ${y - 34 * k}Z" fill="#fff" stroke="${P.mint}" stroke-width="3"/>`;
  const busa = bersih ? [...Array(9)].map((_, i) => `<circle class="bs" cx="${150 + i * 85}" cy="${860 + (i % 3) * 24}" r="${20 + (i % 4) * 8}" fill="#fff" stroke="#BFD6EE" stroke-width="3" opacity=".95"/>`).join("") : "";
  return `<defs>
  <linearGradient id="${id}u" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.up1}"/><stop offset=".6" stop-color="${C.up2}"/><stop offset="1" stop-color="${C.up3}"/></linearGradient>
  <linearGradient id="${id}o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.ovl}"/><stop offset="1" stop-color="${C.ovl2}"/></linearGradient>
  <linearGradient id="${id}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.mid1}"/><stop offset="1" stop-color="${C.mid2}"/></linearGradient>
  <radialGradient id="${id}h" cx=".3" cy=".25" r=".6"><stop offset="0" stop-color="#fff" stop-opacity="${bersih ? 0.9 : 0.25}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
  <rect width="940" height="1000" fill="${C.latar}"/>${[...Array(12)].map((_, i) => `<rect x="${(i % 4) * 236}" y="${Math.floor(i / 4) * 150}" width="226" height="140" fill="${C.ubin}"/>`).join("")}<rect y="660" width="940" height="340" fill="${C.lantai}"/>
  <ellipse cx="490" cy="800" rx="400" ry="30" fill="#000" opacity=".16"/>
  <path d="M118 768 C300 790 640 790 870 768 L872 790 C640 812 300 812 122 790 Z" fill="${C.sol}" ${st(4)}/>${gerigi}
  <path d="M112 700 C300 716 620 716 870 700 C886 704 890 752 872 768 C640 790 300 790 118 768 C100 760 98 706 112 700Z" fill="url(#${id}m)" ${st(5)}/>
  <path d="M130 738 C300 752 640 752 860 738" fill="none" stroke="${bersih ? "#D3D8DD" : "#9C8E74"}" stroke-width="4"/>
  <path d="M150 704 C138 640 140 560 168 476 C178 448 206 440 232 450 C268 466 300 492 340 498 C360 466 380 424 404 396 C424 376 450 380 458 402 L476 440 C548 470 650 512 730 546 C800 574 848 616 856 662 C860 690 854 704 838 706 Z" fill="url(#${id}u)" ${st(5)}/>
  <path d="M168 476 C178 448 206 440 232 450 C268 466 300 492 340 498 C330 516 288 520 244 502 C212 488 188 486 168 500Z" fill="${C.dalam}"/><path d="M174 492 C200 478 230 482 262 496" fill="none" stroke="#fff" stroke-opacity=".15" stroke-width="5"/>
  <path d="M150 704 C138 640 140 560 168 476 C196 500 222 560 236 640 C242 676 242 700 238 706 Z" fill="url(#${id}o)" ${st(4)}/>${jahit("M176 500 C200 530 220 590 226 690")}
  <path d="M120 706 C150 690 250 684 360 690 C520 698 680 692 856 690 C860 700 858 704 838 706 Z" fill="url(#${id}o)" ${st(4)}/>${jahit("M150 694 C300 680 600 688 846 684")}
  <path d="M716 540 C800 570 848 614 856 662 C860 690 854 704 838 706 L712 706 C700 650 700 590 716 540Z" fill="url(#${id}o)" ${st(4)}/>${jahit("M726 556 C710 600 712 660 722 700")}
  <path d="M258 650 C360 620 470 560 610 590 C660 600 700 622 720 640 L708 664 C670 640 630 622 590 618 C470 600 370 650 268 678 Z" fill="${C.aksen}" ${st(3, C.aksen2)}/>
  <path d="M404 396 C404 352 428 330 456 336 C482 342 486 376 476 440 L458 402 C450 380 424 376 404 396Z" fill="${C.lidah}" ${st(4)}/><path d="M420 360 C434 346 452 344 466 352" fill="none" stroke="${bersih ? "#C9CED4" : "#9C8E74"}" stroke-width="3"/>
  <path d="M340 498 C360 466 380 424 404 396 L476 440 C548 470 650 512 730 546 L716 586 C640 556 540 520 460 504 C410 494 370 506 340 498Z" fill="url(#${id}o)" ${st(4)}/>${jahit("M352 510 C390 500 440 500 500 516 C580 538 650 562 712 576")}
  ${mata}${tali}
  <path d="M190 560 C200 520 240 500 290 506" fill="none" stroke="url(#${id}h)" stroke-width="40" stroke-linecap="round"/><ellipse cx="760" cy="600" rx="60" ry="26" fill="url(#${id}h)"/>
  ${lumpur}${bersih ? kilau(790, 470, 1.2) + kilau(240, 430, 0.8) + kilau(560, 330, 0.7) : ""}${busa}`;
}

export const adegan = {
  sepatu(ctx, a, g) {
    const { a2 } = pembanding(ctx, g, a, sepatu(false), sepatu(true), { selesai: !!a.selesai });
    const tl = ctx.tl;
    a2.querySelectorAll(".kl").forEach((e, i) => tl.fromTo(e, { scale: 0, rotation: -45, transformOrigin: "50% 50%" }, { scale: 1, rotation: 0, duration: 0.35, ease: "back.out(3)", immediateRender: false }, (a.selesai ? a.t0 + 0.5 : a.t0 + 1.8) + i * 0.15));
    a2.querySelectorAll(".bs").forEach((e, i) => { tl.fromTo(e, { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.25, ease: "back.out(2)", immediateRender: false }, (a.selesai ? a.t0 + 0.3 : a.t0 + 1.7) + i * 0.06); if (a.selesai) tl.to(e, { y: -60 - (i % 3) * 30, opacity: 0, duration: 0.8 }, a.t0 + 1.4 + i * 0.1); });
  },
  harga(ctx, a, g) {
    const k = h("div", { style: `position:absolute;left:90px;right:90px;top:500px;background:#fff;border-radius:40px;padding:46px;text-align:center;box-shadow:0 24px 50px rgba(0,0,0,.12)`, html: `<div style="font:700 48px Caveat;color:${P.abu}">mulai</div><div style="font:800 140px/1 Rubik;color:${P.teks}">${a.harga || "Rp35.000"}</div><div style="font:600 36px Inter;color:${P.abu};margin-top:10px">${a.satuan || "per pasang · cuci + jemur"}</div>` }, g);
    masuk(ctx.tl, k, a.t0 + 0.1, "pop");
    const ik = { Sneaker: `<path d="M8 70 C8 50 24 40 40 40 L56 26 C66 26 72 40 80 46 C90 52 94 60 94 70Z" fill="#fff" stroke="#555" stroke-width="3"/><path d="M8 66 H94" stroke="${P.mint}" stroke-width="6"/>`, Kanvas: `<path d="M10 70 C10 56 20 46 34 46 L66 40 C80 40 92 54 92 70Z" fill="#F2D6A8" stroke="#555" stroke-width="3"/><path d="M10 66 H92" stroke="#fff" stroke-width="7"/><path d="M40 46 v-6 M50 44 v-6 M60 42 v-6" stroke="#555" stroke-width="3"/>`, Kulit: `<path d="M8 70 C8 58 18 52 30 52 L60 44 C78 40 94 56 94 70Z" fill="#7A4A2A" stroke="#3a2414" stroke-width="3"/><path d="M8 68 H94" stroke="#2A1A10" stroke-width="5"/><path d="M62 48 q8 6 18 6" stroke="#C9966A" stroke-width="3" fill="none"/>` };
    const row = h("div", { style: `position:absolute;left:90px;right:90px;top:1000px;display:flex;gap:24px` }, g);
    Object.entries(ik).forEach(([n, svg], i) => { const c = h("div", { style: `flex:1;background:#fff;border-radius:28px;padding:20px;text-align:center;box-shadow:0 10px 24px rgba(0,0,0,.08);font:700 32px Inter;color:${P.teks}`, html: `<svg viewBox="0 0 100 90" width="130">${svg}</svg><div>${n}</div><div style="font:800 28px Inter;color:${P.mint}">✓ bersih</div>` }, row); masuk(ctx.tl, c, a.t0 + 0.4 + i * 0.12, "pop"); });
    const b = h("div", { style: `position:absolute;left:50%;top:1340px;transform:translateX(-50%);white-space:nowrap;background:${P.mint};color:#fff;font:800 50px Rubik;padding:28px 60px;border-radius:60px;box-shadow:0 10px 0 #2A5F96;display:flex;gap:18px;align-items:center`, html: `<svg viewBox="0 0 40 40" width="50"><rect x="4" y="8" width="32" height="28" rx="5" fill="#fff"/><rect x="4" y="8" width="32" height="9" rx="4" fill="#2A5F96"/><path d="M12 4 v8 M28 4 v8" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M13 26 l5 5 l9 -10" stroke="${P.mint}" stroke-width="4" fill="none" stroke-linecap="round"/></svg>${a.tombol || "Jadwalkan jemput"}` }, g);
    masuk(ctx.tl, b, a.t0 + 0.8, "bawah");
    hidup(ctx.tl, b, a.t0 + 1.2, a.t1, "denyut", { per: 0.8 });
  },
};
adegan.default = adegan.sepatu;

export const contoh = {
  merek: "Kilap Sepatu",
  adegan: [
    { pakai: "sepatu", tab: 0, teks: "Habis *hujan-hujanan?*", dur: 3.0 },
    { pakai: "sepatu", tab: 0, selesai: true, teks: "Dicuci, dijemur, *wangi lagi*.", dur: 2.8 },
    { pakai: "harga", tab: 3, teks: "Kirim Jumat, *Senin dipakai*.", dur: 2.8 },
  ],
};
