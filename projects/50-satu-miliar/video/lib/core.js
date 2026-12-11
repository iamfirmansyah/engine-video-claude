// MotionStyle — mesin bersama. Semua yang terlihat = fungsi dari waktu timeline (seek-safe).
// Kit gaya (gaya/<slug>.js) memakai helper di sini; adegan cerita ditulis di adegan.js proyek.
export const W = 1080, H = 1920;
export const NS = "http://www.w3.org/2000/svg";

// ---------- util ----------
export function rng(seed = 7) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const lerp = (a, b, k) => a + (b - a) * k;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = (k) => { k = clamp(k); return k * k * (3 - 2 * k); };

// h("div", {class:"x", style:"...", text:"..."}, parent) — otomatis SVG kalau parent SVG atau tag "svg".
export function h(tag, attrs = {}, parent = null) {
  const svg = tag === "svg" || (parent && parent.namespaceURI === NS && parent.tagName !== "foreignObject");
  const e = svg ? document.createElementNS(NS, tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null) continue;
    if (k === "text") e.textContent = v;
    else if (k === "html") e.innerHTML = v;
    else e.setAttribute(k, v);
  }
  if (parent) parent.appendChild(e);
  return e;
}
// Kanvas SVG penuh 1080x1920 (atau ukuran lain) di dalam parent. Isi pakai .innerHTML = `<g>..</g>`.
export function kanvas(parent, w = W, h_ = H, style = "position:absolute;left:0;top:0") {
  return h("svg", { viewBox: `0 0 ${w} ${h_}`, width: w, height: h_, style }, parent);
}
export const $ = (root, sel) => root.querySelector(sel);
// Muat skrip global (rig lama gaya sinematik: gaya/kita/*.js mengisi window.Rig/Hero/PM/H...). Sekali per src.
export function muatSkrip(src) {
  window.__skrip = window.__skrip || {};
  return (window.__skrip[src] ||= new Promise((ok, gagal) => {
    const s = document.createElement("script");
    s.src = src; s.onload = ok; s.onerror = () => gagal(new Error("gagal muat " + src));
    document.head.appendChild(s);
  }));
}

// ---------- naskah -> rencana waktu ----------
// teks: "Gimana kalau *Matahari* hilang?"  (*kata* = sorot). dur opsional (detik).
export function parseKata(teks = "") {
  const out = [];
  let hl = false;
  for (const raw of teks.split(/\s+/).filter(Boolean)) {
    let w = raw, on = hl;
    if (w.startsWith("*")) { on = true; w = w.slice(1); }
    let close = false;
    if (/\*[.,!?…:;"”)]*$/.test(w)) { close = true; w = w.replace(/\*(?=[.,!?…:;"”)]*$)/, ""); }
    out.push({ w, hl: on });
    hl = close ? false : on;
  }
  return out;
}
export function rencana(N) {
  let t = 0;
  return N.adegan.map((a, i) => {
    const kata = parseKata(a.teks || "");
    const dur = a.dur ?? Math.max(1.8, 0.36 * kata.length + 0.9);
    // a.waktu = [detik kata ke-0, ke-1, ...] relatif adegan (dari transkrip VO); kalau tidak ada, dibagi rata.
    const sebar = Math.min(dur * 0.62, kata.length * 0.2);
    kata.forEach((k, j) => (k.t = t + (a.waktu ? a.waktu[j] : 0.18 + (kata.length > 1 ? (sebar * j) / (kata.length - 1) : 0))));
    const r = { ...a, i, kata, t0: t, t1: t + dur, dur };
    t += dur;
    return r;
  });
}
export const totalDurasi = (N) => rencana(N).reduce((s, a) => s + a.dur, 0);

// ---------- teks per kata ----------
// mode: "tinta" (abu -> tinta), "pop", "naik", "ketik" (per huruf + kursor), "muncul" (opacity)
export function kata(box, a, tl, o = {}) {
  const { mode = "tinta", redup = "rgba(0,0,0,.18)", tinta = "inherit", sorot = null, sorotKelas = "hl", jeda = 0 } = o;
  box.innerHTML = "";
  const spans = [];
  a.kata.forEach((k, j) => {
    const s = h("span", { class: "kt" + (k.hl ? " " + sorotKelas : ""), text: k.w }, box);
    s.style.display = "inline-block";
    spans.push(s);
    if (j < a.kata.length - 1) box.appendChild(document.createTextNode(" "));
    const t = k.t + jeda;
    const warna = k.hl && sorot ? sorot : tinta;
    if (mode === "tinta") { tl.set(s, { color: redup }, a.t0); tl.to(s, { color: warna, duration: 0.12 }, t); }
    else if (mode === "pop") { tl.set(s, { opacity: 0, scale: 0.4 }, a.t0); tl.to(s, { opacity: 1, scale: 1, duration: 0.28, ease: "back.out(2.6)" }, t); if (k.hl && sorot) tl.set(s, { color: sorot }, a.t0); }
    else if (mode === "naik") { tl.set(s, { opacity: 0, y: 34 }, a.t0); tl.to(s, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out" }, t); if (k.hl && sorot) tl.set(s, { color: sorot }, a.t0); }
    else if (mode === "muncul") { tl.set(s, { opacity: 0 }, a.t0); tl.to(s, { opacity: 1, duration: 0.15 }, t); if (k.hl && sorot) tl.set(s, { color: sorot }, a.t0); }
  });
  if (mode === "ketik") ketik(box, a, tl, o);
  return spans;
}
// Mesin tik: huruf muncul satu per satu, kursor kedip ditentukan waktu (bukan timer).
export function ketik(box, a, tl, o = {}) {
  const { cps = 26, kursor = "▌", sorot = null, mulai = a.t0 + 0.15 } = o;
  box.innerHTML = "";
  const chars = [];
  a.kata.forEach((k, j) => {
    const w = h("span", { class: "kt" + (k.hl ? " hl" : "") }, box);
    if (k.hl && sorot) w.style.color = sorot;
    for (const c of k.w) chars.push(h("span", { text: c, style: "opacity:0" }, w));
    // spasi di LUAR span kata supaya baris bisa patah (span .kt ber-white-space:pre)
    if (j < a.kata.length - 1) { const sp = document.createElement("span"); sp.textContent = " "; sp.style.opacity = 0; box.appendChild(sp); chars.push(sp); }
  });
  const cur = h("span", { class: "kursor", text: kursor }, box);
  chars.forEach((c, n) => tl.set(c, { opacity: 1 }, mulai + n / cps));
  const akhir = mulai + chars.length / cps;
  for (let t = a.t0; t < a.t1; t += 0.5) tl.set(cur, { opacity: t < akhir || Math.floor((t - akhir) / 0.5) % 2 === 0 ? 1 : 0 }, t);
  return chars;
}

// ---------- gerak siap pakai ----------
// masuk(tl, el, t, jenis, opsi): pop | jatuh | kiri | kanan | bawah | atas | pudar | cap | tumbuh | gambar | lipat | zoom
export function masuk(tl, el, t, jenis = "pop", o = {}) {
  const d = o.dur ?? 0.45;
  const v = {
    pop: [{ scale: 0, opacity: 0 }, { scale: 1, opacity: 1, ease: "back.out(2.2)" }],
    jatuh: [{ y: -260, opacity: 0 }, { y: 0, opacity: 1, ease: "bounce.out" }],
    kiri: [{ x: -260, opacity: 0 }, { x: 0, opacity: 1, ease: "power3.out" }],
    kanan: [{ x: 260, opacity: 0 }, { x: 0, opacity: 1, ease: "power3.out" }],
    bawah: [{ y: 220, opacity: 0 }, { y: 0, opacity: 1, ease: "power3.out" }],
    atas: [{ y: -180, opacity: 0 }, { y: 0, opacity: 1, ease: "power3.out" }],
    pudar: [{ opacity: 0 }, { opacity: 1, ease: "none" }],
    cap: [{ scale: 2.4, rotation: -14, opacity: 0 }, { scale: 1, rotation: o.rot ?? -4, opacity: 1, ease: "power4.in" }],
    tumbuh: [{ scaleY: 0, transformOrigin: "50% 100%" }, { scaleY: 1, ease: "power3.out" }],
    lipat: [{ rotationX: -90, opacity: 0, transformOrigin: "50% 0%" }, { rotationX: 0, opacity: 1, ease: "back.out(1.4)" }],
    zoom: [{ scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, ease: "expo.out" }],
  }[jenis];
  if (jenis === "gambar") return gambar(tl, el, t, d);
  const isSvg = el.namespaceURI === NS || (el[0] && el[0].namespaceURI === NS);
  const from = { ...v[0], ...(isSvg ? { transformOrigin: o.asal || "50% 50%" } : {}) };
  tl.set(el, from, o.dari ?? 0);
  tl.to(el, { ...v[1], duration: d }, t);
}
// Garis tergambar (stroke-dashoffset) untuk path/line/circle/rect/polyline SVG.
export function gambar(tl, el, t, d = 0.8, ease = "power1.inOut") {
  const els = el.length !== undefined ? [...el] : [el];
  els.forEach((e, n) => {
    const L = e.getTotalLength ? Math.ceil(e.getTotalLength()) + 2 : 2000;
    tl.set(e, { strokeDasharray: L, strokeDashoffset: L }, 0);
    tl.to(e, { strokeDashoffset: 0, duration: d, ease }, t + n * (d * 0.35));
  });
}
export function keluar(tl, el, t, jenis = "pudar", d = 0.3) {
  const v = { pudar: { opacity: 0 }, kecil: { scale: 0, opacity: 0 }, kiri: { x: -300, opacity: 0 }, kanan: { x: 300, opacity: 0 }, bawah: { y: 300, opacity: 0 } }[jenis];
  tl.to(el, { ...v, duration: d, ease: "power2.in" }, t);
}
// Kamera pelan dorong/tarik pada elemen pembungkus adegan.
export function kamera(tl, el, a, dari = { scale: 1.0 }, ke = { scale: 1.06 }) {
  tl.set(el, { transformOrigin: "50% 50%", ...dari }, a.t0);
  tl.to(el, { ...ke, duration: a.dur, ease: "sine.inOut" }, a.t0);
}
// Goyang kecil (benturan), deterministik.
export function goyang(tl, el, t, kuat = 14, n = 6) {
  const r = rng(Math.floor(t * 100));
  for (let k = 0; k < n; k++) tl.to(el, { x: (r() - 0.5) * kuat * (1 - k / n), y: (r() - 0.5) * kuat * (1 - k / n), duration: 0.04 }, t + k * 0.04);
  tl.to(el, { x: 0, y: 0, duration: 0.05 }, t + n * 0.04);
}
// Gerak hidup terus-menerus (napas/melayang/kedip) yang dihitung dari waktu, tanpa repeat:-1.
export function hidup(tl, el, t0, t1, jenis = "napas", o = {}) {
  const amp = o.amp ?? 1;
  const per = o.per ?? 1.6;
  for (let t = t0; t < t1; t += per / 2) {
    const naik = Math.round((t - t0) / (per / 2)) % 2 === 0;
    const v = {
      napas: { scaleY: naik ? 1 + 0.025 * amp : 1, transformOrigin: "50% 100%" },
      melayang: { y: naik ? -10 * amp : 0 },
      goyang: { rotation: naik ? 3 * amp : -3 * amp, transformOrigin: o.asal || "50% 100%" },
      denyut: { scale: naik ? 1 + 0.06 * amp : 1 },
    }[jenis];
    tl.to(el, { ...v, duration: Math.min(per / 2, t1 - t), ease: "sine.inOut" }, t);
  }
}
// Kedip mata: set scaleY 0.1 sebentar tiap ~2.7 dtk (deterministik).
export function kedip(tl, el, t0, t1, seed = 3) {
  const r = rng(seed);
  for (let t = t0 + 0.6 + r(); t < t1 - 0.2; t += 2.2 + r() * 1.4) {
    tl.to(el, { scaleY: 0.1, duration: 0.06, transformOrigin: "50% 50%" }, t);
    tl.to(el, { scaleY: 1, duration: 0.08 }, t + 0.1);
  }
}
// Hitung angka naik (format id-ID) di elemen teks.
export function hitung(tl, el, t, dari, ke, d = 1, o = {}) {
  const fmt = o.fmt || ((v) => Math.round(v).toLocaleString("id-ID"));
  // jangan tl.set(textContent): GSAP membaca "1.670" sebagai angka desimal.
  const p = { v: dari };
  el.textContent = fmt(dari);
  tl.fromTo(p, { v: dari }, { v: ke, duration: d, ease: o.ease || "power2.out", immediateRender: false, onUpdate: () => (el.textContent = fmt(p.v)) }, t);
}

// ---------- boot ----------
// boot({kit, adegan}, NASKAH): kit = modul gaya, adegan = fungsi adegan proyek {nama: (ctx, a, lapis) => {}}
export async function boot({ kit, adegan = {} }, N) {
  const root = document.getElementById("root");
  const tl = window.__timelines.main;
  const A = rencana(N);
  const total = A.reduce((s, a) => s + a.dur, 0);
  const ctx = { root, tl, N, A, W, H, total, rng: rng(N.seed || 7), render: null, kit };
  ctx.lapis = (nama, z = 1, css = "") => {
    const d = h("div", { class: "lapis " + nama, style: `position:absolute;inset:0;z-index:${z};${css}` }, root);
    return d;
  };
  if (kit.setup) await kit.setup(ctx);
  const daftar = { ...(kit.adegan || {}), ...adegan };
  for (const a of A) {
    const g = ctx.lapis("adegan a" + a.i, 10);
    g.style.opacity = 0;
    tl.set(g, { opacity: 1 }, a.t0);
    if (a.i < A.length - 1) tl.set(g, { opacity: 0 }, a.t1 + (a.tumpang || 0));
    a.g = g;
    const fn = daftar[a.pakai] || daftar.default;
    if (!fn) throw new Error(`adegan "${a.pakai}" tidak ada di kit/adegan.js`);
    await fn(ctx, a, g);
    if (kit.teks && a.teks && !a.tanpaTeks) kit.teks(ctx, a);
    if (kit.transisi && a.i > 0) kit.transisi(ctx, A[a.i - 1], a);
  }
  if (kit.akhir) kit.akhir(ctx);
  tl.set({}, {}, total);
  // Three.js / canvas: kit mengisi ctx.render(t). Dipanggil tiap seek dan tiap update timeline.
  if (ctx.render) {
    const r = ctx.render;
    tl.eventCallback("onUpdate", () => r(tl.time()));
    window.addEventListener("hf-seek", (e) => r(e.detail.time));
    r(window.__pendingT || 0);
  }
  return ctx;
}
