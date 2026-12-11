// 32 · Demo Aplikasi — ponsel 3D-semu di latar hijau tua bergelombang dengan cahaya hangat, judul langkah bernomor
// bulat koral, layar aplikasi PADAT (status bar, pencarian, kategori, grid produk berilustrasi, nav bawah) yang
// berganti dengan geser, titik sentuh, notifikasi pop, pemilih opsi, daftar catatan, layar capaian + konfeti, CTA.
// Contoh aplikasi fiktif: "Kebun Kecil" (pengingat rawat tanaman). Ilustrasi SVG: tanaman(jenis, pot).
import { h, kata, masuk, rng } from "../lib/core.js";
import { gaya, ponsel, tombol } from "../lib/ui.js";
import { butir } from "../lib/tekstur.js";

export const info = {
  nama: "Demo Aplikasi",
  palet: { latar1: "#1C4A3C", latar2: "#071A14", koral: "#FF7A59", hijau: "#2E7D5B", hijau2: "#5FB38A", krem: "#FFF6EA", abu: "#F3F1EC", teks: "#1D2B25" },
  font: ["EB Garamond 600 (judul langkah 56px)", "Inter (UI 20–34px)"],
  catatan: "Layar = HTML lebar 564px. Adegan: notif · beranda · produk (atur jadwal) · keranjang (catatan rawat) · sukses (capaian). Ilustrasi produk: tanaman('monstera'|'kaktus'|'lidah'|'sirih', warnaPot). Ganti dengan layar produk asli pengguna.",
};
const P = info.palet;

// Ilustrasi tanaman dalam pot (SVG 200×200).
export function tanaman(jenis = "monstera", pot = "#D9774A", uk = 140) {
  const potSvg = `<path d="M62 132 H138 L130 188 H70Z" fill="${pot}" stroke="#1D2B25" stroke-width="3"/><rect x="56" y="124" width="88" height="16" rx="4" fill="${pot}" stroke="#1D2B25" stroke-width="3"/><path d="M68 150 h20" stroke="#fff" stroke-width="4" opacity=".35" stroke-linecap="round"/><ellipse cx="100" cy="126" rx="40" ry="5" fill="#5A3A22"/>`;
  const isi = {
    monstera: [[-50, 0.9], [-15, 1], [25, 0.95], [60, 0.85]].map(([a, s], i) => `<g transform="translate(100 124) rotate(${a}) scale(${s})"><path d="M0 0 L0 -70" stroke="#2E6B3F" stroke-width="4"/><path d="M0 -70 C-40 -70 -46 -120 0 -128 C46 -120 40 -70 0 -70Z" fill="${i % 2 ? "#3E9A57" : "#2F8549"}" stroke="#1D2B25" stroke-width="3"/><path d="M0 -72 V-124 M0 -90 L-24 -100 M0 -104 L22 -112 M0 -84 L20 -88" stroke="#1D2B25" stroke-width="2"/><path d="M-30 -96 L-14 -94 M28 -94 L12 -92" stroke="${P.abu}" stroke-width="6"/></g>`).join(""),
    kaktus: `<path d="M86 124 V58 Q100 36 114 58 V124Z" fill="#4FA068" stroke="#1D2B25" stroke-width="3"/><path d="M86 96 H70 Q62 96 62 86 V68 Q68 58 74 68 V82 H86" fill="#4FA068" stroke="#1D2B25" stroke-width="3"/><path d="M114 86 H128 Q136 86 136 76 V62 Q130 52 124 62 V74 H114" fill="#4FA068" stroke="#1D2B25" stroke-width="3"/><path d="M100 50 V122" stroke="#2E7D4A" stroke-width="2"/>${[60, 74, 88, 102].map((y) => `<path d="M92 ${y} l-4 -2 M108 ${y + 6} l4 -2" stroke="#fff" stroke-width="2"/>`).join("")}<circle cx="100" cy="46" r="7" fill="${P.koral}" stroke="#1D2B25" stroke-width="2"/>`,
    lidah: [[-22, 1], [-6, 1.15], [10, 1.05], [24, 0.9]].map(([a, s], i) => `<g transform="translate(100 124) rotate(${a}) scale(${s})"><path d="M-10 0 Q-14 -60 0 -100 Q14 -60 10 0Z" fill="${i % 2 ? "#3C7A4E" : "#2F6A42"}" stroke="#1D2B25" stroke-width="3"/><path d="M-6 -20 h12 M-7 -40 h14 M-6 -60 h12" stroke="#9BC79A" stroke-width="3"/><path d="M-10 0 Q-14 -60 0 -100" stroke="#E2D36A" stroke-width="3" fill="none"/></g>`).join(""),
    sirih: `${[[-60, 60], [-30, 90], [30, 80], [60, 50]].map(([dx, len], i) => `<path d="M100 124 Q${100 + dx} ${124 + len * 0.2} ${100 + dx * 1.2} ${124 + len}" stroke="#2E6B3F" stroke-width="3" fill="none"/>${[0.4, 0.75, 1].map((t) => `<path transform="translate(${100 + dx * 1.2 * t} ${124 + len * t}) rotate(${dx > 0 ? -30 : 30})" d="M0 0 C-14 -4 -16 -22 0 -28 C16 -22 14 -4 0 0Z" fill="${(i + t * 10) % 2 > 1 ? "#4FA068" : "#E2D36A"}" stroke="#1D2B25" stroke-width="2"/>`).join("")}`).join("")}<path d="M70 118 C70 90 130 90 130 118" fill="#4FA068" stroke="#1D2B25" stroke-width="3"/>`,
  }[jenis];
  return `<svg viewBox="0 0 200 200" width="${uk}" height="${uk}" style="overflow:visible">${jenis === "sirih" ? potSvg + isi : isi + potSvg}</svg>`;
}
const ikon = {
  cari: `<svg width="26" height="26" viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" fill="none" stroke="#777" stroke-width="2.4"/><path d="M15 15 L21 21" stroke="#777" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  tas: (c = P.teks) => `<svg width="34" height="34" viewBox="0 0 24 24"><path d="M5 8 H19 L18 21 H6Z" fill="none" stroke="${c}" stroke-width="2"/><path d="M9 8 V6 a3 3 0 0 1 6 0 V8" fill="none" stroke="${c}" stroke-width="2"/></svg>`,
  rumah: (c) => `<svg width="34" height="34" viewBox="0 0 24 24"><path d="M3 11 L12 4 L21 11 V20 H3Z" fill="none" stroke="${c}" stroke-width="2"/></svg>`,
  hati: (c) => `<svg width="34" height="34" viewBox="0 0 24 24"><path d="M12 20 C4 14 3 9 6 6.5 C8.5 4.5 11 6 12 8 C13 6 15.5 4.5 18 6.5 C21 9 20 14 12 20Z" fill="none" stroke="${c}" stroke-width="2"/></svg>`,
  orang: (c) => `<svg width="34" height="34" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" fill="none" stroke="${c}" stroke-width="2"/><path d="M4 21 C5 15 19 15 20 21" fill="none" stroke="${c}" stroke-width="2"/></svg>`,
};
const statusBar = (gelap = false) => `<div style="height:70px;padding:24px 40px 0;display:flex;justify-content:space-between;font:700 22px Inter;color:${gelap ? "#fff" : P.teks}"><span>09:41</span><span style="letter-spacing:2px">▂▄▆ ◔ ▮</span></div>`;
const navBawah = (aktif = 0) => `<div style="position:absolute;left:24px;right:24px;bottom:22px;height:86px;border-radius:44px;background:${P.teks};display:flex;justify-content:space-around;align-items:center">${[ikon.rumah, ikon.cari, ikon.hati, ikon.orang].map((f, i) => `<div style="${i === aktif ? `background:${P.koral};border-radius:30px;padding:10px 16px` : ""}">${typeof f === "function" ? f(i === aktif ? "#fff" : "#9FB3A9") : f}</div>`).join("")}</div>`;
const PRODUK = [["Monstera Mini", "monstera", "#D9774A", "#E7F3EA", "💧 hari ini"], ["Kaktus Bintang", "kaktus", "#F1EDE4", "#FFF1E2", "💧 9 hari lagi"], ["Lidah Mertua", "lidah", "#8E9AA0", "#EAF0F5", "💧 4 hari lagi"], ["Sirih Gading", "sirih", "#E2B04A", "#F6EEDC", "💧 besok"]];
const kartuProduk = ([n, j, pot, bg, hrg]) => `<div style="background:#fff;border-radius:22px;padding:12px;box-shadow:0 4px 12px rgba(20,40,30,.08);position:relative"><div style="height:170px;border-radius:16px;background:${bg};display:grid;place-items:center">${tanaman(j, pot, 150)}</div><div style="position:absolute;top:20px;right:20px;width:36px;height:36px;border-radius:50%;background:#fff;display:grid;place-items:center">${ikon.hati("#C9C2B6").replace(/34/g, "22")}</div><div style="font:700 21px Inter;margin-top:10px;color:${P.teks}">${n}</div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px"><span style="font:800 18px Inter;color:${hrg.includes("hari ini") ? P.koral : P.hijau}">${hrg}</span><span style="width:36px;height:36px;border-radius:50%;background:${hrg.includes("hari ini") ? P.koral : "#DCEFE3"};color:#fff;display:grid;place-items:center;font:800 18px Inter">✓</span></div></div>`;

export function setup(ctx) {
  gaya(ctx, `.app{position:absolute;inset:0;font-family:Inter;color:${P.teks}}`);
  const L = ctx.lapis("latar", 0, `background:radial-gradient(ellipse at 50% 34%,${P.latar1},${P.latar2} 75%)`);
  const r = rng(2);
  L.innerHTML = `<svg width="1080" height="1920" style="position:absolute;inset:0">${[...Array(7)].map((_, i) => `<path d="M-100 ${200 + i * 260} Q300 ${120 + i * 260 + r() * 80} 600 ${220 + i * 260} T1200 ${180 + i * 260}" stroke="#fff" stroke-opacity=".05" stroke-width="40" fill="none"/>`).join("")}<ellipse cx="540" cy="1780" rx="420" ry="70" fill="#FFB36B" opacity=".14"/></svg>`;
  const H = ctx.lapis("hp", 20, "perspective:1800px");
  const { hp, layar } = ponsel(H, { y: 1080, w: 600, hgt: 1220, layarBg: P.abu });
  window.gsap.set(hp, { rotationY: -14, rotationX: 6 });
  ctx.hp = hp; ctx.layar = layar;
  h("div", { style: `position:absolute;left:300px;right:300px;top:1760px;height:60px;border-radius:50%;background:#000;opacity:.5;filter:blur(20px)` }, ctx.lapis("bayang", 15));
  ctx.judul = ctx.lapis("judul", 50);
  butir(ctx, { opacity: 0.06, blend: "screen" });
}
export function teks(ctx, a) {
  const b = h("div", { style: `position:absolute;top:150px;left:60px;right:60px;text-align:center;font:600 58px/1.1 'EB Garamond';color:#fff;display:flex;justify-content:center;align-items:center;gap:18px` }, ctx.judul);
  if (a.langkah) h("span", { style: `flex:none;width:64px;height:64px;border-radius:50%;background:${P.koral};color:#fff;font:800 34px Inter;display:grid;place-items:center`, text: a.langkah }, b);
  const k = h("span", {}, b);
  b.style.opacity = 0;
  ctx.tl.set(b, { opacity: 1 }, a.t0);
  ctx.tl.set(b, { opacity: 0 }, a.t1);
  kata(k, a, ctx.tl, { mode: "naik", sorot: P.koral });
}
// Pasang layar (HTML) di ponsel selama adegan; geser masuk dari kanan.
export function layar(ctx, a, html, { geser = true } = {}) {
  const s = h("div", { class: "app", html }, ctx.layar);
  s.style.opacity = 0;
  ctx.tl.fromTo(s, { opacity: 1, x: geser ? 560 : 0 }, { x: 0, duration: 0.35, ease: "power3.out", immediateRender: false }, a.t0);
  ctx.tl.set(s, { opacity: 0 }, a.t1);
  return s;
}
// Titik sentuh: cincin di koordinat layar (x,y) pada waktu t.
export function sentuh(ctx, s, x, y, t) {
  const c = h("div", { style: `position:absolute;left:${x - 40}px;top:${y - 40}px;width:80px;height:80px;border-radius:50%;background:rgba(255,255,255,.55);border:4px solid #fff;box-shadow:0 0 0 6px rgba(255,122,89,.35);z-index:20` }, s);
  ctx.tl.fromTo(c, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.15, immediateRender: false }, t);
  ctx.tl.to(c, { scale: 1.6, opacity: 0, duration: 0.35 }, t + 0.18);
}
const beranda = () => `${statusBar()}<div style="padding:10px 26px 0"><div style="display:flex;justify-content:space-between;align-items:center"><div><div style="font:500 20px Inter;color:#8A938E">Kebunku · 4 tanaman</div><div style="font:800 34px 'EB Garamond'">Selamat pagi, Rina</div></div><div style="position:relative">${ikon.hati(P.teks)}<span style="position:absolute;top:-6px;right:-8px;width:24px;height:24px;border-radius:50%;background:${P.koral};color:#fff;font:800 14px Inter;display:grid;place-items:center">1</span></div></div>
  <div style="margin:16px 0;height:58px;border-radius:30px;background:#fff;display:flex;align-items:center;gap:12px;padding:0 20px;font:500 20px Inter;color:#9A9F9C">${ikon.cari} Cari tanamanmu…</div>
  <div style="height:150px;border-radius:24px;background:linear-gradient(120deg,${P.hijau},${P.hijau2});color:#fff;padding:22px;position:relative;overflow:hidden"><div style="font:600 30px/1.05 'EB Garamond'">Musim kemarau,<br>siram lebih sering</div><div style="font:700 17px Inter;margin-top:10px;background:${P.koral};display:inline-block;padding:5px 12px;border-radius:10px">Tips minggu ini</div><div style="position:absolute;right:-6px;bottom:-26px">${tanaman("monstera", "#FFF6EA", 170)}</div></div>
  <div style="display:flex;gap:10px;margin:16px 0">${["Semua", "Perlu siram", "Teras", "Kamar"].map((c, i) => `<span style="padding:9px 18px;border-radius:22px;font:700 18px Inter;${i ? "background:#fff;color:#556" : `background:${P.teks};color:#fff`}">${c}</span>`).join("")}</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">${PRODUK.map(kartuProduk).join("")}</div></div>${navBawah(0)}`;
const detail = (pilih = 1) => `${statusBar()}<div style="height:500px;background:#E7F3EA;display:grid;place-items:center;position:relative;margin-top:-70px;padding-top:70px"><div style="position:absolute;top:84px;left:24px;width:56px;height:56px;border-radius:50%;background:#fff;display:grid;place-items:center;font:700 28px Inter">‹</div><div style="position:absolute;top:84px;right:24px;width:56px;height:56px;border-radius:50%;background:#fff;display:grid;place-items:center">${ikon.hati(P.koral).replace(/34/g, "28")}</div>${tanaman("monstera", "#D9774A", 360)}<div style="position:absolute;bottom:18px;display:flex;gap:8px">${[0, 1, 2].map((i) => `<span style="width:${i ? 10 : 28}px;height:10px;border-radius:5px;background:${i ? "#B5CFBE" : P.hijau}"></span>`).join("")}</div></div>
  <div style="padding:22px 28px"><div style="display:flex;justify-content:space-between;align-items:center"><div style="font:600 38px 'EB Garamond'">Monstera Mini</div><span style="font:700 18px Inter;background:#FFE9DF;color:${P.koral};padding:6px 12px;border-radius:12px">umur 4 bulan</span></div>
  <div style="font:500 19px/1.4 Inter;color:#7A847F;margin:8px 0 14px">Di dekat jendela kamar. Tanah mulai kering, daun baru sedang menggulung.</div>
  <div style="font:800 30px Inter;color:${P.hijau}">Kelembaban 38%</div></div>
  <div class="pop" style="position:absolute;left:18px;right:18px;bottom:26px;background:#fff;border-radius:28px;padding:22px 24px;box-shadow:0 -10px 30px rgba(0,0,0,.12)"><div style="font:700 20px Inter;margin-bottom:12px">Siram setiap</div><div style="display:flex;gap:12px">${["3 hari", "5 hari", "7 hari"].map((u, i) => `<div class="uk${i}" style="flex:1;text-align:center;padding:14px 0;border-radius:18px;font:700 19px Inter;${i === pilih ? `background:${P.teks};color:#fff` : "background:#F1EFEA;color:#556"}">${u}</div>`).join("")}</div><div style="margin-top:16px;background:${P.koral};color:#fff;text-align:center;border-radius:40px;padding:18px;font:800 24px Inter">Simpan jadwal · jam 06.30</div></div>`;
const keranjang = () => `${statusBar()}<div style="padding:10px 28px"><div style="font:600 40px 'EB Garamond';margin-bottom:16px">Catatan rawat</div>
  ${[["Monstera Mini", "monstera", "#D9774A", "#E7F3EA", "Disiram 250 ml", "Hari ini · 06.32"], ["Sirih Gading", "sirih", "#E2B04A", "#F6EEDC", "Dipupuk cair", "Kemarin · 17.10"]].map(([n, j, pot, bg, v, hrg]) => `<div style="display:flex;gap:16px;align-items:center;background:#fff;border-radius:22px;padding:12px;margin-bottom:12px"><div style="width:110px;height:110px;border-radius:16px;background:${bg};display:grid;place-items:center">${tanaman(j, pot, 100)}</div><div style="flex:1"><div style="font:700 22px Inter">${n}</div><div style="font:500 18px Inter;color:#8A938E">${v}</div><div style="font:800 18px Inter;color:${P.hijau};margin-top:4px">${hrg}</div></div><div style="width:44px;height:44px;border-radius:50%;background:${P.hijau};color:#fff;display:grid;place-items:center;font:800 22px Inter">✓</div></div>`).join("")}
  <div style="background:#fff;border-radius:22px;padding:20px 22px;font:500 20px/2 Inter;color:#6A736E"><div style="display:flex;justify-content:space-between"><span>Kelembaban Monstera</span><b style="color:${P.teks}">38% → 71%</b></div><div style="display:flex;justify-content:space-between"><span>Jadwal berikutnya</span><b style="color:${P.hijau}">Senin 06.30</b></div><div class="tot" style="display:flex;justify-content:space-between;margin-top:8px;padding:10px 14px;border-radius:14px;background:#FFE9DF;font:800 26px Inter;color:${P.teks}"><span>Rajin merawat</span><span>12 hari 🔥</span></div></div>
  <div style="display:flex;gap:10px;margin-top:14px">${["Siram", "Pupuk", "Pindah pot"].map((c, i) => `<span style="padding:10px 16px;border-radius:16px;font:700 17px Inter;${i === 1 ? `border:3px solid ${P.koral};background:#fff` : "background:#fff;border:3px solid transparent"}">${c}</span>`).join("")}</div></div>
  <div class="bayar" style="position:absolute;left:24px;right:24px;bottom:30px;background:${P.teks};color:#fff;text-align:center;border-radius:40px;padding:22px;font:800 26px Inter">Tambah catatan</div>`;

export const adegan = {
  // Ponsel berputar masuk, notifikasi pengingat turun dari atas layar.
  notif(ctx, a) {
    const s = layar(ctx, a, beranda(), { geser: false });
    const n = h("div", { style: `position:absolute;left:16px;right:16px;top:70px;background:rgba(255,255,255,.96);border-radius:24px;padding:16px 20px;display:flex;gap:14px;align-items:center;box-shadow:0 14px 30px rgba(0,0,0,.25);z-index:15`, html: `<div style="width:56px;height:56px;border-radius:14px;background:${P.hijau};display:grid;place-items:center">${tanaman("kaktus", "#FFF6EA", 50)}</div><div style="flex:1"><div style="font:800 20px Inter">Kebun Kecil <span style="font:500 16px Inter;color:#999;float:right">06.30</span></div><div style="font:600 19px Inter">Monstera Mini haus 💧</div><div style="font:500 16px Inter;color:#888">Terakhir disiram 6 hari lalu</div></div>` }, s);
    ctx.tl.fromTo(n, { y: -180, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.6)", immediateRender: false }, a.t0 + 0.8);
    ctx.tl.fromTo(ctx.hp, { rotationY: -48, rotationX: 22, rotationZ: -8, scale: 0.72, y: 120 }, { rotationY: -14, rotationX: 6, rotationZ: 0, scale: 1, y: 0, duration: 0.9, ease: "power3.out", immediateRender: false }, a.t0);
  },
  beranda(ctx, a) {
    const s = layar(ctx, a, beranda());
    sentuh(ctx, s, 150, 820, a.t0 + 1.3);
  },
  produk(ctx, a) {
    const s = layar(ctx, a, detail(a.pilih ?? 1));
    masuk(ctx.tl, s.querySelector(".pop"), a.t0 + 0.5, "bawah", { dur: 0.35 });
    sentuh(ctx, s, 280, 1000, a.t0 + 1.2);
    ctx.tl.fromTo(s.querySelector(".uk1"), { scale: 1 }, { scale: 1.1, duration: 0.15, yoyo: true, repeat: 1, immediateRender: false }, a.t0 + 1.25);
    sentuh(ctx, s, 280, 1110, a.t0 + 2.0);
  },
  keranjang(ctx, a) {
    const s = layar(ctx, a, keranjang());
    ctx.tl.fromTo(s.querySelector(".tot"), { scale: 1 }, { scale: 1.06, duration: 0.2, yoyo: true, repeat: 1, immediateRender: false }, a.t0 + 1.0);
    const lbl = h("div", { style: `position:absolute;left:640px;top:1160px;background:${P.koral};color:#fff;font:800 30px Inter;padding:14px 22px;border-radius:18px;transform:rotate(4deg);box-shadow:0 10px 20px rgba(0,0,0,.3)`, text: "Pengingat aktif!" }, ctx.judul);
    lbl.style.opacity = 0; masuk(ctx.tl, lbl, a.t0 + 1.0, "pop"); ctx.tl.set(lbl, { opacity: 0 }, a.t1);
    sentuh(ctx, s, 282, 1120, a.t0 + 1.8);
  },
  sukses(ctx, a) {
    const s = layar(ctx, a, `<div style="position:absolute;inset:0;background:linear-gradient(180deg,${P.hijau},#123A2C);color:#fff;display:flex;flex-direction:column;align-items:center;padding-top:200px;gap:22px">${statusBar(true).replace("height:70px", "position:absolute;top:0;left:0;right:0;height:70px")}<div class="cek" style="width:210px;height:210px;border-radius:50%;background:#FFF6EA;display:grid;place-items:center;box-shadow:0 0 0 18px rgba(255,122,89,.25)">${tanaman("monstera", "#D9774A", 170)}</div><div style="font:600 50px 'EB Garamond'">Daun baru muncul!</div><div style="font:500 20px Inter;opacity:.75">Monstera Mini · minggu ke-2 rutin disiram</div>
      <div style="width:440px;position:relative;margin-top:30px"><div style="height:8px;border-radius:4px;background:#fff3"></div><div class="pr" style="position:absolute;top:0;left:0;width:0;height:8px;border-radius:4px;background:${P.koral}"></div><div style="display:flex;justify-content:space-between;margin-top:-22px">${["Minggu 1", "Minggu 2", "Minggu 3"].map((l, i) => `<div style="text-align:center;font:700 17px Inter"><div class="dt${i}" style="width:36px;height:36px;margin:0 auto 10px;border-radius:50%;background:#2C5A48;border:4px solid #fff"></div>${l}</div>`).join("")}</div></div>
      <div style="margin-top:50px;border:3px solid #fff;border-radius:40px;padding:16px 60px;font:800 22px Inter">Lihat foto kemajuan</div></div>`);
    const tl = ctx.tl;
    masuk(tl, s.querySelector(".cek"), a.t0 + 0.3, "pop", { dur: 0.5 });
    tl.to(s.querySelector(".pr"), { width: "52%", duration: 1.2, ease: "power2.out" }, a.t0 + 0.7);
    [0, 1].forEach((i) => tl.set(s.querySelector(".dt" + i), { backgroundColor: P.koral }, a.t0 + 0.7 + i * 0.6));
    for (let i = 0; i < 14; i++) { const c = h("div", { style: `position:absolute;left:${282 + (i % 2 ? 1 : -1) * (40 + i * 14)}px;top:300px;width:14px;height:22px;border-radius:3px;background:${[P.koral, "#FFD36B", P.hijau2, "#fff"][i % 4]};z-index:9` }, s); tl.fromTo(c, { y: 0, rotation: 0, opacity: 1 }, { y: 500 + (i % 5) * 80, rotation: 360 + i * 40, opacity: 0, duration: 1.6, ease: "power1.in", immediateRender: false }, a.t0 + 0.4); c.style.opacity = 0; }
    const b = tombol(ctx.judul, a.tombol || "Coba gratis 14 hari →", { bg: P.koral, fg: "#fff", x: 540, y: 1800, font: "800 40px Inter", bayang: "0 8px 0 #B8452A" });
    b.style.opacity = 0;
    masuk(tl, b, a.t0 + 1.2, "pop");
    const sub = h("div", { style: `position:absolute;left:0;right:0;top:1860px;text-align:center;font:500 24px Inter;color:#fff;opacity:0`, text: a.sub || "Pengingat siram, pupuk, dan catatan dalam satu aplikasi" }, ctx.judul);
    masuk(tl, sub, a.t0 + 1.5, "pudar");
  },
};
adegan.default = adegan.beranda;

export const contoh = {
  merek: "Kebun Kecil",
  adegan: [
    { pakai: "notif", teks: "Jam setengah tujuh: *Monstera haus*.", dur: 2.6 },
    { pakai: "beranda", langkah: 1, teks: "Cek kebunmu", dur: 2.6 },
    { pakai: "produk", langkah: 2, teks: "Atur jadwal siram", dur: 3.0 },
    { pakai: "keranjang", langkah: 3, teks: "Catat, *tenang*", dur: 2.8 },
    { pakai: "sukses", teks: "Dua minggu kemudian, *daun baru*.", dur: 3.0 },
  ],
};
