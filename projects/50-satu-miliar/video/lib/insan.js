// insan.js — tokoh manusia BADAN PENUH yang detail (SVG string), dipakai lintas kit.
// Titik kaki di (0,0), tinggi dewasa ±660. Semua sendi bisa dipose (bahu, siku, pinggul, lutut) dan dianimasikan.
// Kelas untuk animasi (tanpa atribut transform, putar pakai svgOrigin dari sendi(o)):
//   .insan .kepala .mata .alis .mulut .badan .lengan-k .hasta-k .lengan-n .hasta-n .paha-k .betis-k .paha-n .betis-n
// k = sisi kiri layar, n = sisi kanan layar. Sudut derajat, 0 = lurus ke bawah; lengan-k positif = ke luar (kiri),
// lengan-n negatif = ke luar (kanan); hasta = tekuk siku relatif lengan atas.
//
// o: {
//   garis, tebal, kulit, bayang (false = datar), opBayang,
//   usia: "anak"|"dewasa"|"tua", badan: "kurus"|"sedang"|"gemuk", kepala (skala kepala, 1 = realistis-kartun, 1.4 = kartun),
//   rambut: "pendek"|"rapi"|"cepak"|"keriting"|"panjang"|"kuncir"|"sanggul"|"botak"|"jilbab", warnaRambut,
//   topi: "peci"|"helm-proyek"|"helm-motor"|"caping"|"topi"|"koki"|"bandana"|"blangkon", warnaTopi,
//   mata: "hidup"|"titik"|"bulat", eks: "senyum"|"tawa"|"datar"|"kaget"|"marah"|"sedih"|"serius"|"takut"|"lirik"|"ngantuk",
//   hidung: "kecil"|"besar", kacamata: "bulat"|"kotak", kumis, jenggot, pipi (true),
//   baju: "kemeja"|"kaos"|"jas"|"kebaya"|"jaket"|"koki"|"seragam", warnaBaju, warnaBaju2 (kemeja dalam / garis jaket),
//   lenganPendek, dasi (warna|null), kupu (dasi kupu-kupu warna), celemek (warna), rompi (warna), sabuk (warna),
//   lencana, papanNama (teks), motif ("garis"|"titik"|"kotak" untuk baju),
//   celana (warna), celanaPendek, rok (warna), rokPanjang ("lutut"|"kaki"), batik (true: motif di rok),
//   sepatu: "pantofel"|"sneaker"|"sandal"|"bot", warnaSepatu,
//   pose: "berdiri"|"pinggang"|"tunjuk"|"tunjukDepan"|"lambai"|"angkat"|"silang"|"pegang"|"dagu"|"kaget"|"jalan"|"doa"|"bawa"|"telepon",
//   sudut: {lk:[atas,hasta], ln:[..], kk:[paha,betis], kn:[..]} (menimpa pose), tanganK/tanganN: "buka"|"kepal"|"tunjuk"|"pegang",
//   duduk (true), hadap (-1..1: wajah menoleh), isiKulit/isiBaju (fill khusus, mis. url(#pola)) }

const RAD = Math.PI / 180;
const POSE = {
  berdiri: { lk: [7, -6], ln: [-7, 6], kk: [3, 0], kn: [-3, 0] },
  pinggang: { lk: [46, -86], ln: [-46, 86], kk: [5, 0], kn: [-5, 0], tk: "kepal", tn: "kepal" },
  tunjuk: { lk: [7, -6], ln: [-138, -8], kk: [3, 0], kn: [-3, 0], tn: "tunjuk" },
  tunjukDepan: { lk: [7, -6], ln: [-86, -6], kk: [3, 0], kn: [-5, 0], tn: "tunjuk" },
  lambai: { lk: [7, -6], ln: [-128, -34], kk: [3, 0], kn: [-3, 0], tn: "buka" },
  angkat: { lk: [148, 14], ln: [-148, -14], kk: [6, 0], kn: [-6, 0], tk: "kepal", tn: "kepal" },
  silang: { lk: [14, -118], ln: [-14, 114], kk: [3, 0], kn: [-3, 0], tk: "kepal", tn: "kepal" },
  pegang: { lk: [14, -96], ln: [-14, 96], kk: [3, 0], kn: [-3, 0], tk: "pegang", tn: "pegang" },
  dagu: { lk: [20, -112], ln: [-14, 166], kk: [3, 0], kn: [-3, 0], tk: "kepal", tn: "kepal" },
  kaget: { lk: [48, 128], ln: [-48, -128], kk: [9, 0], kn: [-9, 0], tk: "buka", tn: "buka" },
  jalan: { lk: [12, -12], ln: [-6, 14], kk: [14, -10], kn: [-12, 14] },
  doa: { lk: [16, -104], ln: [-16, 104], kk: [3, 0], kn: [-3, 0], tk: "buka", tn: "buka" },
  bawa: { lk: [10, -82], ln: [-10, 82], kk: [4, 0], kn: [-4, 0], tk: "pegang", tn: "pegang" },
  telepon: { lk: [7, -6], ln: [-12, 160], kk: [3, 0], kn: [-3, 0], tn: "pegang" },
};

function ukuran(o) {
  const usia = o.usia || "dewasa";
  const f = usia === "anak" ? 0.7 : 1;
  const bd = o.badan || "sedang";
  const sw = (bd === "kurus" ? 60 : bd === "gemuk" ? 80 : 70) * (usia === "anak" ? 0.78 : 1);
  const ww = (bd === "kurus" ? 46 : bd === "gemuk" ? 78 : 55) * (usia === "anak" ? 0.82 : 1);
  const shin = 143 * f, thigh = (o.duduk ? 46 : 135) * f, ankle = 22 * f;
  const ay = -ankle, ky = ay - shin, hy = ky - thigh;
  const waist = hy - 30 * f, sy = waist - 170 * f * (usia === "tua" ? 0.96 : 1), ny = sy - 20 * f;
  const ks = (o.kepala ?? 1) * (usia === "anak" ? 1.12 : 1);
  const rx = 52 * ks, ry = 62 * ks, cy = ny - ry * 0.86;
  const hxL = ww * 0.5 + 2; // pusat pinggul kiri/kanan
  const upper = 128 * f, fore = 110 * f;
  return { f, sw, ww, shin, thigh, ay, ky, hy, waist, sy, ny, rx, ry, cy, hxL, upper, fore, bx: sw - 13, by: sy + 12 };
}
const putar = ([x, y], [cx, cy], a) => { const c = Math.cos(a * RAD), s = Math.sin(a * RAD); return [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]; };
function sudutDari(o) {
  const p = { ...(POSE[o.pose || "berdiri"] || POSE.berdiri), ...(o.sudut || {}) };
  if (o.duduk && !o.sudut?.kk) { p.kk = [4, 0]; p.kn = [-4, 0]; }
  return p;
}
// Koordinat sendi & titik penting (posisi istirahat dan dunia) — untuk animasi & menaruh benda di tangan.
export function sendi(o = {}) {
  const U = ukuran(o), p = sudutDari(o);
  const bk = [-U.bx, U.by], bn = [U.bx, U.by];
  const ek = [-U.bx, U.by + U.upper], en = [U.bx, U.by + U.upper];
  const wk = [-U.bx, U.by + U.upper + U.fore], wn = [U.bx, U.by + U.upper + U.fore];
  const dunia = (w, e, b, a) => putar(putar(w, e, a[1]), b, a[0]);
  const tk = [wk[0], wk[1] + 22 * U.f], tn = [wn[0], wn[1] + 22 * U.f];
  return {
    U, sudut: p, bahuK: bk, bahuN: bn, sikuK: ek, sikuN: en, pinggulK: [-U.hxL, U.hy], pinggulN: [U.hxL, U.hy], lututK: [-U.hxL, U.ky], lututN: [U.hxL, U.ky],
    leher: [0, U.ny], kepala: [0, U.cy], mulut: [0, U.cy + U.ry * 0.52],
    tanganK: dunia(tk, ek, bk, p.lk), tanganN: dunia(tn, en, bn, p.ln), sikuDuniaK: putar(ek, bk, p.lk[0]), sikuDuniaN: putar(en, bn, p.ln[0]),
  };
}

export function insan(o = {}) {
  const U = ukuran(o), J = sendi(o), p = J.sudut;
  const ln = o.garis || "#2A1E18", tb = o.tebal ?? 4.5;
  const st = `stroke="${ln}" stroke-width="${tb}" stroke-linejoin="round" stroke-linecap="round"`;
  const tipis = `stroke="${ln}" stroke-width="${tb * 0.55}" stroke-linejoin="round" stroke-linecap="round" fill="none"`;
  const kulit = o.isiKulit || o.kulit || "#E8A877", kulitW = o.kulit || "#E8A877";
  const B = o.isiBaju || o.warnaBaju || "#3E6FD8", B2 = o.warnaBaju2 || "#F4F1E8";
  const CL = o.celana || "#2E3448", SP = o.warnaSepatu || (o.sepatu === "sneaker" ? "#F2F2F2" : "#2A1E18");
  const sh = o.bayang !== false, op = o.opBayang ?? 0.14;
  const gelap = (d) => (sh ? `<path d="${d}" fill="#000" opacity="${op}"/>` : "");
  const terang = (d, w = 6) => (sh ? `<path d="${d}" stroke="#fff" stroke-width="${w}" fill="none" opacity=".28" stroke-linecap="round"/>` : "");
  const { f, sw, ww, ay, ky, hy, waist, sy, ny, rx, ry, cy } = U;
  const rambutW = o.warnaRambut || (o.usia === "tua" ? "#C9C4BC" : "#241A14");
  const fH = (o.hadap || 0) * rx * 0.22;

  // ---------- kaki ----------
  const rokPanjang = o.rok && o.rokPanjang === "kaki";
  const sepatu = (x, arah) => {
    const jenis = o.sepatu || "pantofel", y0 = ay, w = 25 * f;
    if (Math.abs(o.hadap || 0) >= 0.5) {
      const d = Math.sign(o.hadap);
      return `<path d="M${x - 16 * d * f} ${y0 - 6} L${x - 18 * d * f} ${-4} L${x + 46 * d * f} ${-4} Q${x + 50 * d * f} ${y0 + 4} ${x + 28 * d * f} ${y0 - 2} L${x + 12 * d * f} ${y0 - 8}Z" fill="${SP}" ${st}/><path d="M${x - 18 * d * f} -4 L${x + 48 * d * f} -4" stroke="${ln}" stroke-width="${tb * 1.6}"/>`;
    }
    const ox = x + arah * 5 * f;
    if (jenis === "sandal") return `<path d="M${ox - w} -2 Q${ox - w} ${y0 - 4} ${ox - 12 * f} ${y0 - 6} L${ox + 12 * f} ${y0 - 6} Q${ox + w} ${y0 - 4} ${ox + w} -2Z" fill="${kulitW}" ${st}/><path d="M${ox - w + 3} ${y0 + 6} Q${ox} ${y0 - 6} ${ox + w - 3} ${y0 + 6}" stroke="${o.warnaSepatu || "#3A6FB0"}" stroke-width="${7 * f}" fill="none"/><rect x="${ox - w - 3}" y="-7" width="${2 * w + 6}" height="9" rx="4" fill="${o.warnaSepatu || "#3A6FB0"}" ${st}/>`;
    const tinggi = jenis === "bot" ? 40 * f : 0;
    let s = `<path d="M${ox - w + 1} -4 Q${ox - w - 3} ${y0 - 6 - tinggi} ${ox - 14 * f} ${y0 - 10 - tinggi} L${ox + 14 * f} ${y0 - 10 - tinggi} Q${ox + w + 3} ${y0 - 6 - tinggi} ${ox + w - 1} -4Z" fill="${SP}" ${st}/>`;
    s += `<rect x="${ox - w - 3}" y="${-9 * f}" width="${2 * w + 6}" height="${11 * f}" rx="${4 * f}" fill="${jenis === "sneaker" ? "#fff" : "#1A120E"}" ${st}/>`;
    if (jenis === "sneaker") s += `<path d="M${ox - 8 * f} ${y0 - 6} l${16 * f} ${6 * f} M${ox - 8 * f} ${y0 + 2} l${16 * f} ${-6 * f}" ${tipis}/><path d="M${ox - w + 4} ${y0 + 8} H${ox + w - 4}" stroke="${o.warnaBaju2 || "#D63A2E"}" stroke-width="${4 * f}"/>`;
    else s += terang(`M${ox - 12 * f} ${y0 - 2} q8 -5 16 -3`, 4 * f);
    return s;
  };
  const kaki = (sisi) => {
    const k = sisi === "k", hx = k ? -U.hxL : U.hxL, a = k ? p.kk : p.kn, arah = k ? -1 : 1;
    const tw = 24 * f, kw = 20 * f, aw = 16 * f;
    const pendek = o.celanaPendek, isiP = o.rok && !rokPanjang ? kulit : CL;
    const pahaD = `M${hx - tw} ${hy - 12} Q${hx - tw - 3} ${(hy + ky) / 2} ${hx - kw} ${ky + 6} L${hx + kw} ${ky + 6} Q${hx + tw + 2} ${(hy + ky) / 2} ${hx + tw} ${hy - 12}Z`;
    const paha = o.duduk
      ? `<path d="M${hx - tw - 2} ${hy - 12} L${hx - tw} ${ky + 8} Q${hx} ${ky + 18} ${hx + tw} ${ky + 8} L${hx + tw + 2} ${hy - 12}Z" fill="${isiP}" ${st}/><ellipse cx="${hx}" cy="${ky + 2}" rx="${tw}" ry="${12 * f}" fill="${isiP}" ${st}/>${gelap(`M${hx + 4} ${hy - 10} L${hx + tw} ${hy - 10} L${hx + tw} ${ky + 6} L${hx + 4} ${ky + 10}Z`)}`
      : `<path d="${pahaD}" fill="${pendek ? CL : isiP}" ${st}/>${gelap(`M${hx + 6 * f} ${hy - 10} L${hx + tw} ${hy - 10} Q${hx + tw + 2} ${(hy + ky) / 2} ${hx + kw} ${ky + 6} L${hx + 6 * f} ${ky + 6}Z`)}${!o.rok ? `<path d="M${hx - 2} ${ky - 10} q-6 -14 -2 -26" ${tipis} opacity=".6"/>` : ""}${pendek ? `<path d="M${hx - tw + 1} ${ky - 40 * f} H${hx + tw - 1}" ${st}/>` : ""}`;
    const betisIsi = pendek || (o.rok && !rokPanjang) ? kulit : CL;
    const betis = `<path d="M${hx - kw} ${ky - 6} Q${hx - kw - 3} ${ky + 50 * f} ${hx - aw} ${ay - 2} L${hx + aw} ${ay - 2} Q${hx + kw + 2} ${ky + 40 * f} ${hx + kw} ${ky - 6}Z" fill="${betisIsi}" ${st}/>${gelap(`M${hx + 5 * f} ${ky} L${hx + kw} ${ky} Q${hx + kw + 2} ${ky + 40 * f} ${hx + aw} ${ay - 2} L${hx + 5 * f} ${ay - 2}Z`)}${betisIsi === CL ? `<path d="M${hx - aw - 2} ${ay - 4} H${hx + aw + 2}" ${st}/><path d="M${hx + 2} ${ky + 16} V${ay - 14}" ${tipis} opacity=".35"/>` : ""}${sepatu(hx, arah)}`;
    return `<g transform="rotate(${a[0]} ${hx} ${hy})"><g class="paha-${sisi}">${paha}<g transform="rotate(${a[1]} ${hx} ${ky})"><g class="betis-${sisi}">${betis}</g></g></g></g>`;
  };

  // ---------- tangan ----------
  const tangan = (jenis, x, y, dalam) => {
    // istirahat: menghadap ke bawah dari pergelangan (x,y); dalam = arah ke badan (+1/-1)
    const s = f, d = dalam;
    if (jenis === "kepal" || jenis === "pegang")
      return `<path d="M${x - 14 * s} ${y - 2} Q${x - 17 * s} ${y + 22 * s} ${x - 8 * s} ${y + 30 * s} Q${x} ${y + 33 * s} ${x + 9 * s} ${y + 30 * s} Q${x + 17 * s} ${y + 22 * s} ${x + 14 * s} ${y - 2}Z" fill="${kulit}" ${st}/><path d="M${x - 9 * s} ${y + 18 * s} q4 6 9 0 q4 6 9 0" ${tipis}/><path d="M${x + d * 13 * s} ${y + 4 * s} q${d * 6 * s} ${12 * s} ${-d * 6 * s} ${18 * s}" fill="${kulit}" ${st}/>`;
    if (jenis === "tunjuk")
      return `<path d="M${x - 14 * s} ${y - 2} Q${x - 17 * s} ${y + 20 * s} ${x - 8 * s} ${y + 27 * s} L${x + 9 * s} ${y + 27 * s} Q${x + 17 * s} ${y + 20 * s} ${x + 14 * s} ${y - 2}Z" fill="${kulit}" ${st}/><path d="M${x - d * 6 * s} ${y + 22 * s} L${x - d * 6 * s} ${y + 52 * s} Q${x - d * 1 * s} ${y + 58 * s} ${x + d * 3 * s} ${y + 50 * s} L${x + d * 4 * s} ${y + 24 * s}" fill="${kulit}" ${st}/><path d="M${x + d * 13 * s} ${y + 4 * s} q${d * 6 * s} ${12 * s} ${-d * 4 * s} ${17 * s}" fill="${kulit}" ${st}/>`;
    // buka
    return `<path d="M${x - 14 * s} ${y - 2} Q${x - 18 * s} ${y + 16 * s} ${x - 15 * s} ${y + 34 * s} Q${x - 14 * s} ${y + 46 * s} ${x - 8 * s} ${y + 46 * s} Q${x - 4 * s} ${y + 50 * s} ${x} ${y + 48 * s} Q${x + 5 * s} ${y + 50 * s} ${x + 8 * s} ${y + 45 * s} Q${x + 14 * s} ${y + 44 * s} ${x + 15 * s} ${y + 32 * s} Q${x + 17 * s} ${y + 14 * s} ${x + 14 * s} ${y - 2}Z" fill="${kulit}" ${st}/><path d="M${x - 8 * s} ${y + 30 * s} V${y + 45 * s} M${x} ${y + 31 * s} V${y + 47 * s} M${x + 8 * s} ${y + 30 * s} V${y + 44 * s}" ${tipis}/><path d="M${x + d * 13 * s} ${y + 2 * s} Q${x + d * 28 * s} ${y + 10 * s} ${x + d * 26 * s} ${y + 24 * s} Q${x + d * 22 * s} ${y + 30 * s} ${x + d * 14 * s} ${y + 22 * s}" fill="${kulit}" ${st}/>`;
  };
  const jenisBaju = o.baju || "kemeja";
  const lenganPendek = o.lenganPendek ?? (jenisBaju === "kaos");
  const isiLengan = jenisBaju === "kebaya" ? B : B;
  const lengan = (sisi) => {
    const k = sisi === "k", bx = k ? -U.bx : U.bx, by = U.by, a = k ? p.lk : p.ln, dalam = k ? 1 : -1;
    const ey = by + U.upper, wy = ey + U.fore, uw = 17 * f, ew = 14 * f, ww2 = 11.5 * f;
    const jenisT = (k ? o.tanganK : o.tanganN) || (k ? p.tk : p.tn) || "buka";
    const atas = `<path d="M${bx - uw} ${by - 4} Q${bx - uw - 2} ${ey - 30 * f} ${bx - ew} ${ey + 4} L${bx + ew} ${ey + 4} Q${bx + uw + 2} ${ey - 30 * f} ${bx + uw} ${by - 4} Q${bx} ${by - uw * 1.3} ${bx - uw} ${by - 4}Z" fill="${isiLengan}" ${st}/>`
      + (lenganPendek ? `<path d="M${bx - ew - 1} ${by + 62 * f} Q${bx - ew} ${ey} ${bx - ew + 1} ${ey + 4} L${bx + ew - 1} ${ey + 4} Q${bx + ew} ${ey} ${bx + ew + 1} ${by + 62 * f}Z" fill="${kulit}" ${st}/><path d="M${bx - uw - 1} ${by + 62 * f} H${bx + uw + 1}" ${st}/>` : "")
      + gelap(`M${bx + 4 * f} ${by - 8} Q${bx + uw + 2} ${by} ${bx + uw} ${ey - 30 * f} L${bx + ew} ${ey + 2} L${bx + 4 * f} ${ey + 2}Z`)
      + (!lenganPendek && jenisBaju !== "kaos" ? `<path d="M${bx - 4 * f} ${ey - 22 * f} q6 8 2 18" ${tipis} opacity=".5"/>` : "");
    const lengHasta = lenganPendek ? kulit : isiLengan;
    const hasta = `<path d="M${bx - ew} ${ey - 4} Q${bx - ew - 2} ${(ey + wy) / 2} ${bx - ww2} ${wy} L${bx + ww2} ${wy} Q${bx + ew + 1} ${(ey + wy) / 2} ${bx + ew} ${ey - 4}Z" fill="${lengHasta}" ${st}/>`
      + gelap(`M${bx + 3 * f} ${ey} L${bx + ew} ${ey} Q${bx + ew + 1} ${(ey + wy) / 2} ${bx + ww2} ${wy} L${bx + 3 * f} ${wy}Z`)
      + (!lenganPendek ? `<rect x="${bx - ww2 - 3}" y="${wy - 14 * f}" width="${2 * ww2 + 6}" height="${15 * f}" rx="3" fill="${jenisBaju === "jas" ? B2 : jenisBaju === "jaket" ? (o.warnaBaju2 || "#222") : isiLengan}" ${st}/>` : "")
      + tangan(jenisT, bx, wy + 2, dalam);
    return `<g transform="rotate(${a[0]} ${bx} ${by})"><g class="lengan-${sisi}">${atas}<g transform="rotate(${a[1]} ${bx} ${ey})"><g class="hasta-${sisi}">${hasta}</g></g></g></g>`;
  };

  // ---------- badan & baju ----------
  const gemuk = o.badan === "gemuk";
  const badanD = gemuk
    ? `M${-sw + 20} ${sy - 12} Q${-sw + 2} ${sy - 10} ${-sw} ${sy + 20} C${-sw - 8} ${sy + 110 * f} ${-ww - 16} ${waist - 30 * f} ${-ww - 4} ${hy + 6} L${ww + 4} ${hy + 6} C${ww + 16} ${waist - 30 * f} ${sw + 8} ${sy + 110 * f} ${sw} ${sy + 20} Q${sw - 2} ${sy - 10} ${sw - 20} ${sy - 12} Q0 ${sy} ${-sw + 20} ${sy - 12}Z`
    : `M${-sw + 20} ${sy - 12} Q${-sw + 2} ${sy - 10} ${-sw} ${sy + 20} Q${-sw + 4} ${sy + 90 * f} ${-ww - 2} ${waist} L${-ww - 4} ${hy + 6} L${ww + 4} ${hy + 6} L${ww + 2} ${waist} Q${sw - 4} ${sy + 90 * f} ${sw} ${sy + 20} Q${sw - 2} ${sy - 10} ${sw - 20} ${sy - 12} Q0 ${sy} ${-sw + 20} ${sy - 12}Z`;
  const sisiBadan = gelap(`M${sw * 0.38} ${sy - 6} Q${sw - 2} ${sy - 10} ${sw} ${sy + 20} Q${sw - 4} ${sy + 90 * f} ${ww + 2} ${waist} L${ww + 4} ${hy + 6} L${ww * 0.5} ${hy + 6} Q${ww * 0.62} ${sy + 100 * f} ${sw * 0.38} ${sy - 6}Z`);
  const pelvis = o.rok ? "" : `<path d="M${-ww - 4} ${hy - 14} L${ww + 4} ${hy - 14} L${ww + 4} ${hy + 14} Q0 ${hy + 26} ${-ww - 4} ${hy + 14}Z" fill="${CL}" ${st}/><path d="M0 ${hy - 8} V${hy + 18}" ${tipis} opacity=".6"/>`;
  let motif = "";
  if (o.motif === "garis") for (let x = -sw + 14; x < sw; x += 18 * f) motif += `<path d="M${x} ${sy - 4} V${hy}" stroke="${B2}" stroke-width="${5 * f}" opacity=".9"/>`;
  if (o.motif === "titik") for (let y = sy + 12; y < hy; y += 22 * f) for (let x = -sw + 12; x < sw; x += 22 * f) motif += `<circle cx="${x + ((y / 22) % 2) * 11}" cy="${y}" r="${3.4 * f}" fill="${B2}"/>`;
  if (o.motif === "kotak") for (let x = -sw + 10; x < sw; x += 26 * f) motif += `<path d="M${x} ${sy} V${hy}" stroke="${B2}" stroke-width="${7 * f}" opacity=".5"/>`, motif += `<path d="M${-sw} ${sy + (x + sw)} H${sw}" stroke="${B2}" stroke-width="${7 * f}" opacity=".5"/>`;
  const motifG = motif ? `<clipPath id="mb${Math.round(sw * 100 + hy)}"><path d="${badanD}"/></clipPath><g clip-path="url(#mb${Math.round(sw * 100 + hy)})">${motif}</g>` : "";
  const kancing = (x, y0, n, gap, w = B2) => [...Array(n)].map((_, i) => `<circle cx="${x}" cy="${y0 + i * gap}" r="${4.5 * f}" fill="${w}" ${st} stroke-width="${tb * 0.5}"/>`).join("");
  let detail = "";
  const ky0 = sy - 12;
  if (jenisBaju === "kemeja" || jenisBaju === "seragam") {
    detail += `<path d="M0 ${ky0 + 22} V${hy + 2}" ${tipis}/>${kancing(0, ky0 + 46 * f, 4, 40 * f, "#fff")}`;
    detail += `<path d="M${-24 * f} ${ky0 - 2} L${-2} ${ky0 + 30 * f} L${-34 * f} ${ky0 + 22 * f}Z" fill="${B}" ${st}/><path d="M${24 * f} ${ky0 - 2} L${2} ${ky0 + 30 * f} L${34 * f} ${ky0 + 22 * f}Z" fill="${B}" ${st}/>`;
    detail += `<path d="M${18 * f} ${sy + 56 * f} h${36 * f} v${40 * f} q${-18 * f} ${8 * f} ${-36 * f} 0z" fill="none" ${st} stroke-width="${tb * 0.7}"/><path d="M${18 * f} ${sy + 66 * f} h${36 * f}" ${tipis}/>`;
    if (jenisBaju === "seragam") detail += `<path d="M${-54 * f} ${sy + 56 * f} h${36 * f} v${40 * f} q${-18 * f} ${8 * f} ${-36 * f} 0z" fill="none" ${st} stroke-width="${tb * 0.7}"/><path d="M${-sw + 4} ${sy + 2} l${30 * f} ${-6}" stroke="${o.warnaBaju2 || "#C9A23A"}" stroke-width="${9 * f}" stroke-linecap="round"/><path d="M${sw - 4} ${sy + 2} l${-30 * f} ${-6}" stroke="${o.warnaBaju2 || "#C9A23A"}" stroke-width="${9 * f}" stroke-linecap="round"/>`;
  }
  if (jenisBaju === "kaos") detail += `<path d="M${-26 * f} ${ky0 - 1} Q0 ${ky0 + 26 * f} ${26 * f} ${ky0 - 1}" fill="none" ${st} stroke-width="${tb * 1.5}"/><path d="M${-30 * f} ${hy - 4} q${30 * f} 6 ${60 * f} 0" ${tipis} opacity=".4"/>`;
  if (jenisBaju === "jas") {
    detail += `<path d="M${-28 * f} ${ky0} L0 ${sy + 120 * f} L${28 * f} ${ky0}Z" fill="${B2}" ${st}/>`;
    if (o.dasi) detail += `<path d="M${-9 * f} ${ky0 + 12 * f} L${9 * f} ${ky0 + 12 * f} L${5 * f} ${ky0 + 26 * f} L${12 * f} ${sy + 108 * f} L0 ${sy + 122 * f} L${-12 * f} ${sy + 108 * f} L${-5 * f} ${ky0 + 26 * f}Z" fill="${o.dasi}" ${st} stroke-width="${tb * 0.7}"/>`;
    detail += `<path d="M${-30 * f} ${ky0 - 2} L${-4 * f} ${sy + 124 * f} L${-44 * f} ${sy + 50 * f} L${-30 * f} ${sy + 34 * f} L${-46 * f} ${ky0 + 10}Z" fill="${B}" ${st}/><path d="M${30 * f} ${ky0 - 2} L${4 * f} ${sy + 124 * f} L${44 * f} ${sy + 50 * f} L${30 * f} ${sy + 34 * f} L${46 * f} ${ky0 + 10}Z" fill="${B}" ${st}/>`;
    detail += `<path d="M0 ${sy + 124 * f} V${hy + 4}" ${tipis}/>${kancing(-8 * f, sy + 140 * f, 2, 32 * f, "#2A1E18")}<path d="M${-ww + 6} ${waist - 4} h${30 * f} M${ww - 6} ${waist - 4} h${-30 * f}" ${st} stroke-width="${tb * 0.8}"/><path d="M${24 * f} ${sy + 50 * f} h${28 * f}" ${st} stroke-width="${tb * 0.8}"/><path d="M${28 * f} ${sy + 50 * f} l${6 * f} ${-12 * f} l${6 * f} ${10 * f} l${6 * f} ${-10 * f} l${4 * f} ${12 * f}" fill="#fff" ${tipis}/>`;
  }
  if (jenisBaju === "jaket") {
    detail += `<path d="M${-30 * f} ${ky0 - 4} Q0 ${ky0 + 14 * f} ${30 * f} ${ky0 - 4} L${32 * f} ${ky0 + 14 * f} Q0 ${ky0 + 30 * f} ${-32 * f} ${ky0 + 14 * f}Z" fill="${o.warnaBaju2 || "#222"}" ${st}/><path d="M0 ${ky0 + 24 * f} V${hy + 4}" ${st}/>${[...Array(9)].map((_, i) => `<path d="M-4 ${ky0 + 34 * f + i * 18 * f} h8" ${tipis}/>`).join("")}`;
    detail += `<path d="M${-sw + 6} ${sy + 70 * f} L${sw - 6} ${sy + 70 * f}" stroke="${o.warnaBaju2 || "#222"}" stroke-width="${12 * f}" opacity=".9"/><path d="M${-ww + 4} ${hy - 50 * f} l${30 * f} ${-30 * f} M${ww - 4} ${hy - 50 * f} l${-30 * f} ${-30 * f}" ${st} stroke-width="${tb * 0.8}"/><rect x="${-ww - 4}" y="${hy - 8}" width="${2 * ww + 8}" height="${16 * f}" fill="${o.warnaBaju2 || "#222"}" ${st}/>`;
  }
  if (jenisBaju === "koki") {
    detail += `<path d="M${-28 * f} ${ky0 - 4} H${28 * f} V${ky0 + 14 * f} H${-28 * f}Z" fill="${B}" ${st}/><path d="M${-34 * f} ${ky0 + 14 * f} L${30 * f} ${hy} M${-14 * f} ${ky0 + 14 * f} V${hy}" ${tipis}/>${kancing(-26 * f, sy + 50 * f, 4, 38 * f, "#E8E2D2")}${kancing(22 * f, sy + 50 * f, 4, 38 * f, "#E8E2D2")}`;
    if (o.kupu !== undefined || true) detail += `<path d="M${-6 * f} ${ky0 + 10 * f} l${-22 * f} ${14 * f} l${4 * f} ${-22 * f}z M${6 * f} ${ky0 + 10 * f} l${22 * f} ${14 * f} l${-4 * f} ${-22 * f}z" fill="${o.warnaBaju2 || "#D63A2E"}" ${st} stroke-width="${tb * 0.7}"/><circle cx="0" cy="${ky0 + 10 * f}" r="${7 * f}" fill="${o.warnaBaju2 || "#D63A2E"}" ${st} stroke-width="${tb * 0.7}"/>`;
  }
  if (jenisBaju === "kebaya") {
    detail += `<path d="M${-22 * f} ${ky0} Q${-10 * f} ${sy + 80 * f} 0 ${sy + 120 * f} Q${10 * f} ${sy + 80 * f} ${22 * f} ${ky0}" fill="${o.warnaBaju2 || "#F4E3C8"}" ${st}/><path d="M${-22 * f} ${ky0} Q${-14 * f} ${sy + 90 * f} ${-4 * f} ${hy + 4}" fill="none" ${st}/><path d="M${22 * f} ${ky0} Q${14 * f} ${sy + 90 * f} ${4 * f} ${hy + 4}" fill="none" ${st}/>`;
    detail += [0, 1, 2].map((i) => `<circle cx="0" cy="${sy + 60 * f + i * 34 * f}" r="${6 * f}" fill="#E8C24A" ${st} stroke-width="${tb * 0.5}"/>`).join("");
    for (let y = sy + 20; y < hy; y += 16 * f) detail += `<circle cx="${-sw + 8 + ((y - sy) / (hy - sy)) * (sw - ww)}" cy="${y}" r="${2.4 * f}" fill="#fff" opacity=".6"/><circle cx="${sw - 8 - ((y - sy) / (hy - sy)) * (sw - ww)}" cy="${y}" r="${2.4 * f}" fill="#fff" opacity=".6"/>`;
  }
  if (o.rompi) detail += `<path d="M${-sw + 8} ${sy + 4} Q${-sw + 6} ${sy + 90 * f} ${-ww - 3} ${hy + 4} L${-8 * f} ${hy + 4} L${-8 * f} ${sy + 100 * f} L${-26 * f} ${ky0 + 4}Z" fill="${o.rompi}" ${st}/><path d="M${sw - 8} ${sy + 4} Q${sw - 6} ${sy + 90 * f} ${ww + 3} ${hy + 4} L${8 * f} ${hy + 4} L${8 * f} ${sy + 100 * f} L${26 * f} ${ky0 + 4}Z" fill="${o.rompi}" ${st}/>${kancing(-18 * f, sy + 120 * f, 3, 28 * f, "#E8C24A")}`;
  if (o.kupu) detail += `<path d="M0 ${ky0 + 8 * f} l${-22 * f} ${-12 * f} v${26 * f}z M0 ${ky0 + 8 * f} l${22 * f} ${-12 * f} v${26 * f}z" fill="${o.kupu}" ${st} stroke-width="${tb * 0.7}"/><circle cx="0" cy="${ky0 + 8 * f}" r="${6 * f}" fill="${o.kupu}" ${st} stroke-width="${tb * 0.7}"/>`;
  if (o.celemek) detail += `<path d="M${-34 * f} ${sy + 70 * f} H${34 * f} L${38 * f} ${waist} L${ww + 10} ${hy + 120 * f} L${-ww - 10} ${hy + 120 * f} L${-38 * f} ${waist}Z" fill="${o.celemek}" ${st}/><path d="M${-34 * f} ${sy + 70 * f} L${-24 * f} ${ky0} M${34 * f} ${sy + 70 * f} L${24 * f} ${ky0}" ${st}/><path d="M${-40 * f} ${waist} H${-ww - 14} M${40 * f} ${waist} H${ww + 14}" ${st}/><rect x="${-22 * f}" y="${waist + 20 * f}" width="${44 * f}" height="${34 * f}" fill="none" ${st} stroke-width="${tb * 0.7}"/>`;
  if (o.sabuk) detail += `<rect x="${-ww - 3}" y="${hy - 22 * f}" width="${2 * ww + 6}" height="${15 * f}" fill="${o.sabuk}" ${st}/><rect x="${-10 * f}" y="${hy - 24 * f}" width="${20 * f}" height="${19 * f}" fill="#E8C24A" ${st} stroke-width="${tb * 0.6}"/>`;
  if (o.lencana) detail += `<path d="M${-40 * f} ${sy + 44 * f} l${8 * f} ${-12 * f} l${8 * f} ${12 * f} l${-8 * f} ${14 * f}z" fill="#E8C24A" ${st} stroke-width="${tb * 0.6}"/>`;
  if (o.papanNama) detail += `<rect x="${16 * f}" y="${sy + 36 * f}" width="${50 * f}" height="${15 * f}" rx="2" fill="#fff" ${st} stroke-width="${tb * 0.5}"/><text x="${41 * f}" y="${sy + 48 * f}" font-family="Rubik" font-weight="700" font-size="${10 * f}" text-anchor="middle" fill="${ln}">${o.papanNama}</text>`;
  let rok = "";
  if (o.rok) {
    const by2 = rokPanjang ? ay - 4 : ky + 14 * f, lebar = rokPanjang ? ww + 30 : ww + 36;
    rok = `<path d="M${-ww - 4} ${hy - 16} L${ww + 4} ${hy - 16} L${lebar} ${by2} Q0 ${by2 + 10 * f} ${-lebar} ${by2}Z" fill="${o.rok}" ${st}/>`;
    if (o.batik) { let m = ""; for (let y = hy + 10; y < by2 - 8; y += 30 * f) for (let x = -lebar + 14; x < lebar - 8; x += 30 * f) m += `<path d="M${x} ${y} q8 -10 16 0 q-8 10 -16 0z" fill="none" stroke="${o.warnaBaju2 || "#E8C24A"}" stroke-width="${2.4 * f}"/><circle cx="${x + 8}" cy="${y}" r="${2 * f}" fill="${o.warnaBaju2 || "#E8C24A"}"/>`; rok += `<g opacity=".85">${m}</g>`; }
    else rok += `<path d="M${-ww * 0.3} ${hy} L${-ww * 0.4} ${by2 - 4} M${ww * 0.3} ${hy} L${ww * 0.4} ${by2 - 4}" ${tipis} opacity=".5"/>`;
    rok += gelap(`M${ww * 0.4} ${hy - 14} L${ww + 4} ${hy - 14} L${lebar} ${by2} L${lebar * 0.5} ${by2 + 4}Z`);
  }

  // ---------- kepala ----------
  const eks = o.eks || "senyum";
  const wajahD = `M${-rx} ${cy - ry * 0.1} C${-rx} ${cy - ry * 1.05} ${rx} ${cy - ry * 1.05} ${rx} ${cy - ry * 0.1} C${rx} ${cy + ry * 0.55} ${rx * 0.45} ${cy + ry} 0 ${cy + ry} C${-rx * 0.45} ${cy + ry} ${-rx} ${cy + ry * 0.55} ${-rx} ${cy - ry * 0.1}Z`;
  const leher = `<path d="M${-15 * f} ${cy + ry * 0.6} L${-17 * f} ${sy - 4} Q0 ${sy + 8} ${17 * f} ${sy - 4} L${15 * f} ${cy + ry * 0.6}Z" fill="${kulit}" ${st}/>${gelap(`M${-15 * f} ${cy + ry * 0.75} Q0 ${cy + ry * 1.25} ${15 * f} ${cy + ry * 0.75} L${16 * f} ${sy - 4} L${-16 * f} ${sy - 4}Z`)}`;
  const jilbab = o.rambut === "jilbab";
  const telinga = jilbab || o.topi === "helm-motor" ? "" : [-1, 1].map((s) => `<path d="M${s * rx * 0.96} ${cy - ry * 0.12} Q${s * rx * 1.3} ${cy - ry * 0.2} ${s * rx * 1.22} ${cy + ry * 0.12} Q${s * rx * 1.16} ${cy + ry * 0.3} ${s * rx * 0.94} ${cy + ry * 0.24}" fill="${kulit}" ${st}/><path d="M${s * rx * 1.04} ${cy - ry * 0.06} q${s * rx * 0.12} ${ry * 0.06} ${s * rx * 0.04} ${ry * 0.18}" ${tipis}/>`).join("");
  const wR = rambutW;
  const rambutBelakang = {
    panjang: `<path d="M${-rx * 1.12} ${cy - ry * 0.2} C${-rx * 1.3} ${cy - ry * 1.35} ${rx * 1.3} ${cy - ry * 1.35} ${rx * 1.12} ${cy - ry * 0.2} L${rx * 1.18} ${sy + 60 * f} Q0 ${sy + 80 * f} ${-rx * 1.18} ${sy + 60 * f}Z" fill="${wR}" ${st}/>`,
    sanggul: `<circle cx="${rx * 0.2}" cy="${cy - ry * 1.02}" r="${rx * 0.42}" fill="${wR}" ${st}/>`,
    kuncir: [-1, 1].map((s) => `<path d="M${s * rx * 0.9} ${cy - ry * 0.4} Q${s * rx * 1.7} ${cy - ry * 0.2} ${s * rx * 1.5} ${cy + ry * 0.7} Q${s * rx * 1.25} ${cy + ry * 0.2} ${s * rx * 0.95} ${cy}Z" fill="${wR}" ${st}/>`).join(""),
  }[o.rambut] || "";
  const atasRambut = (lebarF, poni) => `<path d="M${-rx * 1.02} ${cy + ry * 0.05} C${-rx * 1.12} ${cy - ry * 1.25} ${rx * 1.12} ${cy - ry * 1.25} ${rx * 1.02} ${cy + ry * 0.05} L${rx * 0.92} ${cy - ry * 0.2} ${poni}Z" fill="${wR}" ${st}/>`;
  const rambutDepan = {
    pendek: atasRambut(1, `Q${rx * 0.7} ${cy - ry * 0.5} ${rx * 0.3} ${cy - ry * 0.42} L${rx * 0.12} ${cy - ry * 0.58} L${-rx * 0.1} ${cy - ry * 0.4} L${-rx * 0.34} ${cy - ry * 0.56} L${-rx * 0.6} ${cy - ry * 0.34} L${-rx * 0.92} ${cy - ry * 0.2}`) + `<path d="M${-rx * 0.2} ${cy - ry * 0.92} q${rx * 0.3} ${ry * 0.2} ${rx * 0.5} ${ry * 0.5} M${rx * 0.3} ${cy - ry * 0.9} q${rx * 0.2} ${ry * 0.2} ${rx * 0.36} ${ry * 0.46}" ${tipis} stroke="#fff" opacity=".25"/>`,
    rapi: atasRambut(1, `Q${rx * 0.5} ${cy - ry * 0.62} ${-rx * 0.2} ${cy - ry * 0.62} Q${-rx * 0.7} ${cy - ry * 0.55} ${-rx * 0.92} ${cy - ry * 0.2}`) + `<path d="M${-rx * 0.25} ${cy - ry * 1.0} Q${-rx * 0.2} ${cy - ry * 0.8} ${-rx * 0.22} ${cy - ry * 0.62}" ${tipis}/>${terang(`M${rx * 0.1} ${cy - ry * 0.95} Q${rx * 0.6} ${cy - ry * 0.85} ${rx * 0.75} ${cy - ry * 0.5}`, 5)}`,
    cepak: `<path d="M${-rx * 0.98} ${cy - ry * 0.15} C${-rx * 1.04} ${cy - ry * 1.14} ${rx * 1.04} ${cy - ry * 1.14} ${rx * 0.98} ${cy - ry * 0.15} Q${rx * 0.6} ${cy - ry * 0.6} 0 ${cy - ry * 0.62} Q${-rx * 0.6} ${cy - ry * 0.6} ${-rx * 0.98} ${cy - ry * 0.15}Z" fill="${wR}" ${st}/>`,
    keriting: [...Array(11)].map((_, i) => { const a = Math.PI * (1.0 + i / 10); return `<circle cx="${Math.cos(a) * rx * 0.92}" cy="${cy - ry * 0.12 + Math.sin(a) * ry * 0.92}" r="${rx * 0.3}" fill="${wR}" ${st}/>`; }).join("") + `<ellipse cx="0" cy="${cy - ry * 0.7}" rx="${rx * 0.8}" ry="${ry * 0.34}" fill="${wR}"/>`,
    panjang: atasRambut(1, `Q${rx * 0.4} ${cy - ry * 0.7} ${-rx * 0.1} ${cy - ry * 0.68} Q${-rx * 0.8} ${cy - ry * 0.5} ${-rx * 0.96} ${cy + ry * 0.3}`) + terang(`M${rx * 0.2} ${cy - ry * 0.95} Q${rx * 0.7} ${cy - ry * 0.8} ${rx * 0.85} ${cy - ry * 0.3}`, 5),
    kuncir: atasRambut(1, `Q${rx * 0.5} ${cy - ry * 0.45} ${rx * 0.15} ${cy - ry * 0.5} L0 ${cy - ry * 0.62} L${-rx * 0.15} ${cy - ry * 0.5} Q${-rx * 0.5} ${cy - ry * 0.45} ${-rx * 0.92} ${cy - ry * 0.2}`) + [-1, 1].map((s) => `<circle cx="${s * rx * 1.0}" cy="${cy - ry * 0.32}" r="${rx * 0.12}" fill="${o.warnaBaju2 || "#E8503A"}" ${st}/>`).join(""),
    sanggul: atasRambut(1, `Q${rx * 0.4} ${cy - ry * 0.66} 0 ${cy - ry * 0.66} Q${-rx * 0.4} ${cy - ry * 0.66} ${-rx * 0.92} ${cy - ry * 0.2}`),
    botak: o.usia === "tua" ? [-1, 1].map((s) => `<path d="M${s * rx * 0.98} ${cy + ry * 0.05} Q${s * rx * 1.06} ${cy - ry * 0.4} ${s * rx * 0.8} ${cy - ry * 0.6}" stroke="${wR}" stroke-width="${rx * 0.16}" fill="none" stroke-linecap="round"/>`).join("") : "",
  };
  // jilbab: bagian kepala (bingkai wajah evenodd) + juntaian dada
  const jWarna = o.warnaRambut || "#E27FA6";
  const jOuter = `M0 ${cy - ry * 1.2} C${rx * 1.36} ${cy - ry * 1.18} ${rx * 1.34} ${cy + ry * 0.2} ${rx * 1.12} ${cy + ry * 1.0} L${-rx * 1.12} ${cy + ry * 1.0} C${-rx * 1.34} ${cy + ry * 0.2} ${-rx * 1.36} ${cy - ry * 1.18} 0 ${cy - ry * 1.2}Z`;
  const jHole = `M${-rx * 0.84} ${cy - ry * 0.12} C${-rx * 0.84} ${cy - ry * 0.86} ${rx * 0.84} ${cy - ry * 0.86} ${rx * 0.84} ${cy - ry * 0.12} C${rx * 0.84} ${cy + ry * 0.5} ${rx * 0.4} ${cy + ry * 0.9} 0 ${cy + ry * 0.9} C${-rx * 0.4} ${cy + ry * 0.9} ${-rx * 0.84} ${cy + ry * 0.5} ${-rx * 0.84} ${cy - ry * 0.12}Z`;
  const juntai = jilbab ? `<path d="M${-rx * 1.12} ${cy + ry * 0.6} Q${-sw * 1.0} ${sy} ${-sw * 0.98} ${sy + 40 * f} Q${-sw * 0.7} ${sy + 150 * f} 0 ${sy + 175 * f} Q${sw * 0.7} ${sy + 150 * f} ${sw * 0.98} ${sy + 40 * f} Q${sw * 1.0} ${sy} ${rx * 1.12} ${cy + ry * 0.6}Z" fill="${jWarna}" ${st}/><path d="M${-sw * 0.5} ${sy + 50 * f} Q${-sw * 0.2} ${sy + 120 * f} 0 ${sy + 160 * f} M${sw * 0.55} ${sy + 40 * f} Q${sw * 0.3} ${sy + 110 * f} ${sw * 0.1} ${sy + 150 * f}" ${tipis} opacity=".45"/>${gelap(`M${sw * 0.2} ${sy + 10} Q${sw * 1.0} ${sy} ${sw * 0.98} ${sy + 40 * f} Q${sw * 0.7} ${sy + 150 * f} 0 ${sy + 175 * f} Q${sw * 0.4} ${sy + 100 * f} ${sw * 0.2} ${sy + 10}Z`)}` : "";
  const jilbabKepala = jilbab ? `<path d="${jOuter} ${jHole}" fill="${jWarna}" fill-rule="evenodd" ${st}/><path d="M${-rx * 0.84} ${cy - ry * 0.3} Q0 ${cy - ry * 0.98} ${rx * 0.84} ${cy - ry * 0.3}" stroke="${o.warnaBaju2 || "#fff"}" stroke-width="${6 * f}" fill="none" opacity=".55"/>${gelap(`M${rx * 0.3} ${cy - ry * 1.16} C${rx * 1.36} ${cy - ry * 1.1} ${rx * 1.34} ${cy + ry * 0.2} ${rx * 1.12} ${cy + ry * 1.0} L${rx * 0.84} ${cy + ry * 0.4} C${rx * 0.9} ${cy - ry * 0.5} ${rx * 0.6} ${cy - ry * 0.9} ${rx * 0.3} ${cy - ry * 1.16}Z`)}` : "";
  // mata
  const mx = rx * 0.38, my = cy + ry * 0.04, jm = o.mata || "hidup";
  const lirik = eks === "lirik" ? rx * 0.06 : 0;
  const satuMata = (s) => {
    const x = s * mx + fH;
    if (eks === "ngantuk") return `<path d="M${x - rx * 0.14} ${my - 2} Q${x} ${my + ry * 0.1} ${x + rx * 0.14} ${my - 2}" fill="none" ${st} stroke-width="${tb * 1.1}"/><path d="M${x - rx * 0.16} ${my + ry * 0.12} q${rx * 0.16} ${ry * 0.06} ${rx * 0.32} 0" ${tipis} opacity=".5"/>`;
    if (eks === "tawa" || (eks === "senyum" && jm === "titik")) return `<path d="M${x - rx * 0.13} ${my + 2} Q${x} ${my - ry * 0.14} ${x + rx * 0.13} ${my + 2}" fill="none" ${st} stroke-width="${tb * 1.1}"/>`;
    if (jm === "titik") return `<ellipse cx="${x}" cy="${my}" rx="${rx * 0.065}" ry="${ry * (eks === "kaget" ? 0.1 : 0.075)}" fill="${ln}"/>`;
    if (jm === "bulat") { const r = rx * (eks === "kaget" ? 0.24 : 0.2); return `<ellipse cx="${x}" cy="${my - 2}" rx="${r}" ry="${r * 1.12}" fill="#fff" ${st}/><circle cx="${x + fH * 0.3 + lirik}" cy="${my}" r="${r * (eks === "kaget" ? 0.32 : 0.45)}" fill="${ln}"/><circle cx="${x + r * 0.2}" cy="${my - r * 0.3}" r="${r * 0.15}" fill="#fff"/>`; }
    const ew = rx * 0.19, eh = ry * (eks === "kaget" ? 0.15 : eks === "marah" || eks === "serius" ? 0.08 : 0.11);
    return `<path d="M${x - ew} ${my} Q${x} ${my - eh * 1.5} ${x + ew} ${my} Q${x} ${my + eh * 1.1} ${x - ew} ${my}Z" fill="#fff" ${tipis}/><circle cx="${x + fH * 0.25 + lirik}" cy="${my}" r="${Math.min(eh * 1.05, rx * 0.105)}" fill="#3A2416"/><circle cx="${x + fH * 0.25 + lirik}" cy="${my}" r="${Math.min(eh, rx * 0.1) * 0.5}" fill="#0E0806"/><circle cx="${x + fH * 0.25 + lirik + rx * 0.03}" cy="${my - eh * 0.35}" r="${rx * 0.028}" fill="#fff"/><path d="M${x - ew - 2} ${my + 1} Q${x} ${my - eh * 1.6} ${x + ew + 2} ${my - 1}" fill="none" ${st} stroke-width="${tb * 1.05}"/>${o.usia === "tua" ? `<path d="M${x - ew} ${my + eh * 1.6} q${ew} ${eh} ${ew * 2} 0" ${tipis} opacity=".5"/>` : ""}`;
  };
  const alisY = cy - ry * 0.24, aw = rx * 0.22;
  const alisWarna = o.usia === "tua" ? "#8A847C" : wR === "#E8C24A" ? "#9A7A2A" : (jilbab ? "#2A1E18" : wR);
  const satuAlis = (s) => {
    const x = s * mx + fH;
    const mod = { marah: [s * 0, ry * 0.08, -s], kaget: [0, -ry * 0.1, 0], sedih: [0, 0, s], takut: [0, -ry * 0.06, s], serius: [0, ry * 0.04, -s * 0.5] }[eks] || [0, 0, 0];
    const yIn = alisY + mod[1] + mod[2] * -ry * 0.06 * s, yOut = alisY + mod[1] - mod[2] * -ry * 0.06 * s;
    // dalam = dekat hidung
    const xin = x - s * aw, xout = x + s * aw;
    return `<path d="M${xin} ${eks === "marah" ? yIn + ry * 0.08 : eks === "sedih" || eks === "takut" ? yIn - ry * 0.08 : yIn} Q${x} ${alisY + mod[1] - ry * 0.07} ${xout} ${yOut + (eks === "marah" ? -ry * 0.04 : 0)}" fill="none" stroke="${alisWarna}" stroke-width="${tb * 1.5}" stroke-linecap="round"/>`;
  };
  const hidung = o.hidung === "besar"
    ? `<path d="M${fH - rx * 0.05} ${cy - ry * 0.02} Q${fH - rx * 0.06} ${cy + ry * 0.22} ${fH - rx * 0.2} ${cy + ry * 0.28} Q${fH - rx * 0.22} ${cy + ry * 0.42} ${fH} ${cy + ry * 0.4} Q${fH + rx * 0.22} ${cy + ry * 0.42} ${fH + rx * 0.2} ${cy + ry * 0.28}" fill="${kulit}" ${st}/>`
    : `<path d="M${fH + rx * 0.02} ${cy + ry * 0.06} Q${fH + rx * 0.12} ${cy + ry * 0.26} ${fH - rx * 0.02} ${cy + ry * 0.3}" fill="none" ${st} stroke-width="${tb * 0.8}"/>`;
  const mY = cy + ry * 0.55, mx2 = fH * 0.8;
  const mulut = {
    senyum: `<path d="M${mx2 - rx * 0.24} ${mY - 4} Q${mx2} ${mY + ry * 0.16} ${mx2 + rx * 0.24} ${mY - 4}" fill="none" ${st}/>`,
    tawa: `<path d="M${mx2 - rx * 0.3} ${mY - 8} Q${mx2} ${mY - 4} ${mx2 + rx * 0.3} ${mY - 8} Q${mx2 + rx * 0.26} ${mY + ry * 0.3} ${mx2} ${mY + ry * 0.32} Q${mx2 - rx * 0.26} ${mY + ry * 0.3} ${mx2 - rx * 0.3} ${mY - 8}Z" fill="#7A2420" ${st}/><path d="M${mx2 - rx * 0.24} ${mY - 4} Q${mx2} ${mY + 2} ${mx2 + rx * 0.24} ${mY - 4} L${mx2 + rx * 0.22} ${mY + ry * 0.04} Q${mx2} ${mY + ry * 0.08} ${mx2 - rx * 0.22} ${mY + ry * 0.04}Z" fill="#fff"/><path d="M${mx2 - rx * 0.14} ${mY + ry * 0.24} Q${mx2} ${mY + ry * 0.14} ${mx2 + rx * 0.14} ${mY + ry * 0.24}" fill="#E06A6A"/>`,
    datar: `<path d="M${mx2 - rx * 0.16} ${mY} H${mx2 + rx * 0.16}" ${st}/>`,
    kaget: `<ellipse cx="${mx2}" cy="${mY + 4}" rx="${rx * 0.12}" ry="${ry * 0.15}" fill="#5A1E1E" ${st}/>`,
    marah: `<path d="M${mx2 - rx * 0.24} ${mY + 6} Q${mx2} ${mY - ry * 0.12} ${mx2 + rx * 0.24} ${mY + 6} Z" fill="#fff" ${st}/><path d="M${mx2 - rx * 0.2} ${mY + 2} H${mx2 + rx * 0.2}" ${tipis}/>`,
    sedih: `<path d="M${mx2 - rx * 0.2} ${mY + 6} Q${mx2} ${mY - ry * 0.08} ${mx2 + rx * 0.2} ${mY + 6}" fill="none" ${st}/>`,
    serius: `<path d="M${mx2 - rx * 0.18} ${mY + 2} Q${mx2} ${mY - 3} ${mx2 + rx * 0.18} ${mY + 2}" fill="none" ${st}/>`,
    takut: `<path d="M${mx2 - rx * 0.22} ${mY + 2} q${rx * 0.07} -8 ${rx * 0.11} 0 q${rx * 0.07} 8 ${rx * 0.11} 0 q${rx * 0.07} -8 ${rx * 0.11} 0 q${rx * 0.07} 8 ${rx * 0.11} 0" fill="none" ${st}/>`,
    ngantuk: `<ellipse cx="${mx2}" cy="${mY + 2}" rx="${rx * 0.09}" ry="${ry * 0.08}" fill="#5A1E1E" ${st}/>`,
    lirik: `<path d="M${mx2 - rx * 0.12} ${mY} Q${mx2 + rx * 0.06} ${mY + 4} ${mx2 + rx * 0.2} ${mY - 6}" fill="none" ${st}/>`,
  }[eks] || "";
  const pipi = o.pipi === false ? "" : [-1, 1].map((s) => `<ellipse cx="${s * rx * 0.58 + fH}" cy="${cy + ry * 0.32}" rx="${rx * 0.15}" ry="${ry * 0.07}" fill="#E8604A" opacity=".28"/>`).join("");
  const kerut = o.usia === "tua" ? `<path d="M${-rx * 0.3} ${cy - ry * 0.48} q${rx * 0.3} -6 ${rx * 0.6} 0 M${-rx * 0.22} ${cy - ry * 0.4} q${rx * 0.22} -5 ${rx * 0.44} 0 M${-rx * 0.4} ${cy + ry * 0.32} q-6 ${ry * 0.14} 2 ${ry * 0.26} M${rx * 0.4} ${cy + ry * 0.32} q6 ${ry * 0.14} -2 ${ry * 0.26}" ${tipis} opacity=".45"/>` : "";
  const kacamata = o.kacamata === "kotak"
    ? `<g>${[-1, 1].map((s) => `<rect x="${s * mx + fH - rx * 0.24}" y="${my - ry * 0.15}" width="${rx * 0.48}" height="${ry * 0.3}" rx="${rx * 0.06}" fill="#ffffff30" ${st}/>`).join("")}<path d="M${fH - mx + rx * 0.24} ${my - ry * 0.04} Q${fH} ${my - ry * 0.12} ${fH + mx - rx * 0.24} ${my - ry * 0.04}" fill="none" ${st}/><path d="M${-rx * 0.62 + fH} ${my - ry * 0.06} L${-rx} ${my - ry * 0.12} M${rx * 0.62 + fH} ${my - ry * 0.06} L${rx} ${my - ry * 0.12}" ${st}/></g>`
    : o.kacamata ? `<g>${[-1, 1].map((s) => `<circle cx="${s * mx + fH}" cy="${my}" r="${rx * 0.25}" fill="#ffffff30" ${st}/>`).join("")}<path d="M${fH - mx + rx * 0.25} ${my - 2} Q${fH} ${my - ry * 0.1} ${fH + mx - rx * 0.25} ${my - 2}" fill="none" ${st}/><path d="M${-rx * 0.63 + fH} ${my - 4} L${-rx} ${my - ry * 0.1} M${rx * 0.63 + fH} ${my - 4} L${rx} ${my - ry * 0.1}" ${st}/>${[-1, 1].map((s) => `<path d="M${s * mx + fH - rx * 0.12} ${my - ry * 0.1} l${rx * 0.1} ${-ry * 0.04}" stroke="#fff" stroke-width="3" opacity=".7"/>`).join("")}</g>` : "";
  const kumis = o.kumis ? `<path d="M${mx2} ${mY - ry * 0.16} Q${mx2 - rx * 0.16} ${mY - ry * 0.26} ${mx2 - rx * 0.36} ${mY - ry * 0.04} Q${mx2 - rx * 0.16} ${mY - ry * 0.1} ${mx2} ${mY - ry * 0.06} Q${mx2 + rx * 0.16} ${mY - ry * 0.1} ${mx2 + rx * 0.36} ${mY - ry * 0.04} Q${mx2 + rx * 0.16} ${mY - ry * 0.26} ${mx2} ${mY - ry * 0.16}Z" fill="${o.usia === "tua" ? "#D8D2C8" : wR === "#241A14" ? "#241A14" : wR}" ${st} stroke-width="${tb * 0.6}"/>` : "";
  const jenggot = o.jenggot ? `<path d="M${-rx * 0.5} ${cy + ry * 0.5} Q${-rx * 0.4} ${cy + ry * 1.25} 0 ${cy + ry * 1.3} Q${rx * 0.4} ${cy + ry * 1.25} ${rx * 0.5} ${cy + ry * 0.5} Q${rx * 0.3} ${cy + ry * 0.8} 0 ${cy + ry * 0.8} Q${-rx * 0.3} ${cy + ry * 0.8} ${-rx * 0.5} ${cy + ry * 0.5}Z" fill="${o.usia === "tua" ? "#E4DED4" : wR}" ${st}/>` : "";
  const tW = o.warnaTopi;
  const topi = {
    peci: `<path d="M${-rx * 0.94} ${cy - ry * 0.52} L${-rx * 0.86} ${cy - ry * 1.22} Q0 ${cy - ry * 1.36} ${rx * 0.86} ${cy - ry * 1.22} L${rx * 0.94} ${cy - ry * 0.52} Q0 ${cy - ry * 0.66} ${-rx * 0.94} ${cy - ry * 0.52}Z" fill="${tW || "#1C1C22"}" ${st}/>${terang(`M${-rx * 0.6} ${cy - ry * 1.12} Q0 ${cy - ry * 1.24} ${rx * 0.4} ${cy - ry * 1.16}`, 5)}<path d="M${-rx * 0.9} ${cy - ry * 0.62} Q0 ${cy - ry * 0.76} ${rx * 0.9} ${cy - ry * 0.62}" stroke="#ffffff22" stroke-width="3" fill="none"/>`,
    "helm-proyek": `<path d="M${-rx * 1.04} ${cy - ry * 0.4} C${-rx * 1.05} ${cy - ry * 1.5} ${rx * 1.05} ${cy - ry * 1.5} ${rx * 1.04} ${cy - ry * 0.4}Z" fill="${tW || "#F2C230"}" ${st}/><path d="M${-rx * 1.3} ${cy - ry * 0.4} Q0 ${cy - ry * 0.56} ${rx * 1.3} ${cy - ry * 0.4} Q${rx * 1.3} ${cy - ry * 0.28} ${rx * 1.1} ${cy - ry * 0.28} H${-rx * 1.1} Q${-rx * 1.3} ${cy - ry * 0.28} ${-rx * 1.3} ${cy - ry * 0.4}Z" fill="${tW || "#F2C230"}" ${st}/><path d="M0 ${cy - ry * 1.22} V${cy - ry * 0.48}" ${st} stroke-width="${tb * 2.2}"/>${terang(`M${-rx * 0.6} ${cy - ry * 1.0} Q${-rx * 0.3} ${cy - ry * 1.2} 0 ${cy - ry * 1.2}`, 6)}`,
    "helm-motor": `<path d="M${-rx * 1.18} ${cy + ry * 0.5} C${-rx * 1.3} ${cy - ry * 1.5} ${rx * 1.3} ${cy - ry * 1.5} ${rx * 1.18} ${cy + ry * 0.5} L${rx * 0.9} ${cy + ry * 0.62} L${rx * 0.9} ${cy - ry * 0.1} Q0 ${cy - ry * 0.32} ${-rx * 0.9} ${cy - ry * 0.1} L${-rx * 0.9} ${cy + ry * 0.62}Z" fill="${tW || "#2FA84F"}" ${st}/><path d="M${-rx * 0.96} ${cy - ry * 0.14} Q0 ${cy - ry * 0.42} ${rx * 0.96} ${cy - ry * 0.14} L${rx * 0.9} ${cy - ry * 0.32} Q0 ${cy - ry * 0.6} ${-rx * 0.9} ${cy - ry * 0.32}Z" fill="#26313A" ${st}/><path d="M${-rx * 0.5} ${cy - ry * 1.18} Q0 ${cy - ry * 1.3} ${rx * 0.5} ${cy - ry * 1.18}" stroke="#fff" stroke-width="${8 * f}" fill="none" opacity=".8"/>${terang(`M${-rx * 0.9} ${cy - ry * 0.6} Q${-rx * 0.8} ${cy - ry * 1.0} ${-rx * 0.4} ${cy - ry * 1.12}`, 7)}`,
    caping: `<path d="M${-rx * 2.0} ${cy - ry * 0.42} L0 ${cy - ry * 1.5} L${rx * 2.0} ${cy - ry * 0.42} Q0 ${cy - ry * 0.26} ${-rx * 2.0} ${cy - ry * 0.42}Z" fill="${tW || "#D9B46A"}" ${st}/>${[-1.4, -0.8, -0.3, 0.3, 0.8, 1.4].map((x) => `<path d="M0 ${cy - ry * 1.46} L${rx * x} ${cy - ry * 0.36}" ${tipis} opacity=".5"/>`).join("")}`,
    topi: `<path d="M${-rx * 1.0} ${cy - ry * 0.4} C${-rx * 1.02} ${cy - ry * 1.36} ${rx * 1.02} ${cy - ry * 1.36} ${rx * 1.0} ${cy - ry * 0.4}Z" fill="${tW || "#D63A2E"}" ${st}/><path d="M${-rx * 0.9} ${cy - ry * 0.42} Q${rx * 0.2} ${cy - ry * 0.58} ${rx * 1.5} ${cy - ry * 0.3} Q${rx * 0.6} ${cy - ry * 0.2} ${-rx * 0.9} ${cy - ry * 0.32}Z" fill="${tW || "#D63A2E"}" ${st}/><circle cx="0" cy="${cy - ry * 1.12}" r="${rx * 0.08}" fill="${tW || "#D63A2E"}" ${st}/>`,
    koki: `<path d="M${-rx * 0.9} ${cy - ry * 0.5} L${-rx * 0.86} ${cy - ry * 1.1} C${-rx * 1.5} ${cy - ry * 1.3} ${-rx * 1.1} ${cy - ry * 2.1} ${-rx * 0.4} ${cy - ry * 1.8} C${-rx * 0.2} ${cy - ry * 2.3} ${rx * 0.6} ${cy - ry * 2.2} ${rx * 0.5} ${cy - ry * 1.8} C${rx * 1.2} ${cy - ry * 2.0} ${rx * 1.4} ${cy - ry * 1.3} ${rx * 0.86} ${cy - ry * 1.1} L${rx * 0.9} ${cy - ry * 0.5} Q0 ${cy - ry * 0.62} ${-rx * 0.9} ${cy - ry * 0.5}Z" fill="${tW || "#fff"}" ${st}/><path d="M${-rx * 0.86} ${cy - ry * 0.78} Q0 ${cy - ry * 0.9} ${rx * 0.86} ${cy - ry * 0.78}" ${tipis}/><path d="M${-rx * 0.3} ${cy - ry * 1.2} q0 ${-ry * 0.3} ${rx * 0.1} ${-ry * 0.5} M${rx * 0.25} ${cy - ry * 1.2} q0 ${-ry * 0.3} ${-rx * 0.06} ${-ry * 0.5}" ${tipis} opacity=".5"/>`,
    bandana: `<path d="M${-rx * 1.04} ${cy - ry * 0.3} C${-rx * 1.08} ${cy - ry * 1.3} ${rx * 1.08} ${cy - ry * 1.3} ${rx * 1.04} ${cy - ry * 0.3} Q0 ${cy - ry * 0.52} ${-rx * 1.04} ${cy - ry * 0.3}Z" fill="${tW || "#D63A2E"}" ${st}/>${[...Array(12)].map((_, i) => `<circle cx="${-rx * 0.75 + (i % 6) * rx * 0.3}" cy="${cy - ry * (0.62 + Math.floor(i / 6) * 0.28)}" r="${rx * 0.05}" fill="#fff"/>`).join("")}<path d="M${rx * 0.9} ${cy - ry * 0.6} l${rx * 0.5} ${-ry * 0.24} l${-rx * 0.06} ${ry * 0.36}z M${rx * 0.9} ${cy - ry * 0.56} l${rx * 0.48} ${ry * 0.16} l${-rx * 0.26} ${ry * 0.26}z" fill="${tW || "#D63A2E"}" ${st}/>`,
    blangkon: `<path d="M${-rx * 1.0} ${cy - ry * 0.3} C${-rx * 1.04} ${cy - ry * 1.3} ${rx * 1.04} ${cy - ry * 1.3} ${rx * 1.0} ${cy - ry * 0.3} Q0 ${cy - ry * 0.5} ${-rx * 1.0} ${cy - ry * 0.3}Z" fill="${tW || "#5A3A22"}" ${st}/><path d="M${-rx * 0.8} ${cy - ry * 0.9} L${rx * 0.8} ${cy - ry * 0.5} M${-rx * 0.9} ${cy - ry * 0.6} L${rx * 0.6} ${cy - ry * 1.0}" stroke="#E8C24A" stroke-width="${3 * f}" opacity=".7"/>`,
  }[o.topi] || "";
  const sisiKepala = gelap(`M${rx * 0.3} ${cy - ry * 0.96} C${rx * 1.0} ${cy - ry * 0.8} ${rx * 1.02} ${cy + ry * 0.4} ${rx * 0.2} ${cy + ry * 0.98} C${rx * 0.66} ${cy + ry * 0.4} ${rx * 0.72} ${cy - ry * 0.5} ${rx * 0.3} ${cy - ry * 0.96}Z`);

  const kepala = `<g class="kepala">${jilbab ? `<path d="${jOuter}" fill="${jWarna}" ${st}/>` : ""}${telinga}<path d="${wajahD}" fill="${kulit}" ${st}/>${sisiKepala}${pipi}${kerut}${jilbab ? jilbabKepala : rambutDepan[o.rambut || "pendek"] ?? ""}
    <g class="alis">${satuAlis(-1)}${satuAlis(1)}</g><g class="mata">${satuMata(-1)}${satuMata(1)}</g>${hidung}${jenggot}<g class="mulut">${mulut}</g>${kumis}${kacamata}${topi}</g>`;
  const bayangTanah = sh ? `<ellipse cx="0" cy="2" rx="${(sw + 30) * 1.0}" ry="${14 * f}" fill="#000" opacity=".18"/>` : "";
  const badan = `<g class="badan">${pelvis}<path d="${badanD}" fill="${B}" ${st}/>${motifG}${sisiBadan}${detail}${rok}</g>`;
  const urutKaki = rokPanjang ? `${kaki("k")}${kaki("n")}` : `${kaki("k")}${kaki("n")}`;
  // benda di tangan (o.bendaK / o.bendaN): SVG digambar dengan orientasi DUNIA, berpusat di telapak, ikut gerak lengan
  let L = lengan("k") + lengan("n");
  for (const sisi of ["k", "n"]) {
    const svg = sisi === "k" ? o.bendaK : o.bendaN; if (!svg) continue;
    const a = sisi === "k" ? p.lk : p.ln, bx = sisi === "k" ? -U.bx : U.bx, wy = U.by + U.upper + U.fore + 22 * f;
    const tag = `<g class="hasta-${sisi}">`, i = L.indexOf(tag), j = L.indexOf("</g></g></g></g>", i);
    L = L.slice(0, j) + `<g transform="translate(${bx} ${wy}) rotate(${-(a[0] + a[1])})"><g class="benda-${sisi}">${svg}</g></g>` + L.slice(j);
  }
  return `<g class="insan">${bayangTanah}${rambutBelakang}${urutKaki}${leher}${badan}${juntai}${L}${kepala}</g>`;
}

// ---------- animasi ----------
export function bicaraI(tl, el, t0, t1, o = {}) {
  const J = sendi(o), mul = el.querySelector(".mulut"), kep = el.querySelector(".kepala");
  for (let t = t0, n = 0; t < t1 - 0.15; t += 0.15, n++) {
    tl.to(mul, { scaleY: n % 2 ? 0.45 : 1.3, svgOrigin: `${J.mulut[0]} ${J.mulut[1]}`, duration: 0.075 }, t);
    if (n % 4 === 0) tl.to(kep, { rotation: n % 8 ? -2.5 : 2.5, svgOrigin: `${J.leher[0]} ${J.leher[1]}`, duration: 0.3, ease: "sine.inOut" }, t);
  }
  tl.to(mul, { scaleY: 1, svgOrigin: `${J.mulut[0]} ${J.mulut[1]}`, duration: 0.08 }, t1 - 0.12);
}
export function kedipI(tl, el, ts, o = {}) {
  const J = sendi(o), m = el.querySelector(".mata"), y = J.kepala[1] + J.U.ry * 0.04;
  for (const t of ts) { tl.to(m, { scaleY: 0.1, svgOrigin: `0 ${y}`, duration: 0.06 }, t); tl.to(m, { scaleY: 1, svgOrigin: `0 ${y}`, duration: 0.08 }, t + 0.09); }
}
// Jalan di tempat dengan tekuk lutut (geser grup luar untuk berpindah).
export function jalanI(tl, el, t0, t1, o = {}, { langkah = 0.36, sudut = 20 } = {}) {
  const J = sendi(o);
  const q = (s) => el.querySelector(s);
  for (let t = t0, n = 0; t < t1; t += langkah, n++) {
    const s = (n % 2) * 2 - 1, d = { duration: langkah, ease: "sine.inOut" };
    tl.to(q(".paha-k"), { rotation: s * sudut, svgOrigin: J.pinggulK.join(" "), ...d }, t);
    tl.to(q(".paha-n"), { rotation: -s * sudut, svgOrigin: J.pinggulN.join(" "), ...d }, t);
    tl.to(q(".betis-k"), { rotation: s > 0 ? -sudut * 0.9 : 0, svgOrigin: J.lututK.join(" "), ...d }, t);
    tl.to(q(".betis-n"), { rotation: s < 0 ? sudut * 0.9 : 0, svgOrigin: J.lututN.join(" "), ...d }, t);
    tl.to(q(".lengan-k"), { rotation: -s * sudut * 0.8, svgOrigin: J.bahuK.join(" "), ...d }, t);
    tl.to(q(".lengan-n"), { rotation: s * sudut * 0.8, svgOrigin: J.bahuN.join(" "), ...d }, t);
  }
  for (let t = t0, n = 0; t < t1; t += langkah / 2, n++) tl.to(q(".insan"), { y: n % 2 ? 0 : -7, duration: langkah / 2, ease: "sine.inOut" }, t);
}
// Ayun lengan (lambai / angguk tangan): sisi "k"|"n", bolak-balik di sekitar pose.
export function ayunI(tl, el, sisi, t0, t1, o = {}, { amp = 14, per = 0.3, bagian = "hasta" } = {}) {
  const J = sendi(o), el2 = el.querySelector(`.${bagian}-${sisi}`), org = bagian === "hasta" ? (sisi === "k" ? J.sikuK : J.sikuN) : sisi === "k" ? J.bahuK : J.bahuN;
  for (let t = t0, n = 0; t < t1; t += per, n++) tl.to(el2, { rotation: (n % 2 ? -1 : 1) * amp, svgOrigin: org.join(" "), duration: per, ease: "sine.inOut" }, t);
}
// Napas: badan naik-turun halus.
export function napasI(tl, el, t0, t1, { per = 1.2 } = {}) {
  const b = el.querySelector(".insan");
  for (let t = t0, n = 0; t < t1; t += per, n++) tl.to(b, { scaleY: n % 2 ? 1 : 1.012, svgOrigin: "0 0", duration: per, ease: "sine.inOut" }, t);
}
