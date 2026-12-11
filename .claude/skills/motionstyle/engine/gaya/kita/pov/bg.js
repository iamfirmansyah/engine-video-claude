// Majapahit scenery: wide Trowulan gate street, brick wall mid-shot, props and the Bhayangkara soldier.
// All coordinates in a 1920x1080 canvas. Each function returns an SVG string.
import { INK, rng, smooth, brush, line, blob, hatch, poly } from "./ink.js";

const BR = { lit: "#b8643f", mid: "#9e5034", dark: "#7a3a26", deep: "#5e2c1e", joint: "#4a2418", moss: "#6f7650" };
let UID = 0;
const uid = (p) => `${p}${UID++}`;
const p2 = (a) => a.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");

// brick courses + staggered joints + chipped bricks inside clip `cid`, in box [x,y,w,h]
function bricks(cid, [x, y, w, h], { bw = 34, bh = 12, seed = 1, op = 0.55, col = BR.joint, chip = 0.05, tone = true } = {}) {
  const r = rng(seed);
  let d = "", fills = "";
  for (let row = 0, yy = y; yy < y + h; row++, yy += bh) {
    const jy = yy + (r() - 0.5) * 1.6;
    d += `M${x},${jy.toFixed(1)}L${x + w},${(jy + (r() - 0.5) * 2).toFixed(1)}`;
    for (let xx = x + (row % 2 ? bw / 2 : 0) + (r() - 0.5) * 4; xx < x + w; xx += bw * (0.85 + r() * 0.3)) {
      d += `M${xx.toFixed(1)},${jy.toFixed(1)}L${(xx + (r() - 0.5) * 1.5).toFixed(1)},${(jy + bh).toFixed(1)}`;
      if (tone && r() < 0.22) fills += `<rect x="${(xx + 1).toFixed(1)}" y="${(jy + 1).toFixed(1)}" width="${(bw * 0.9).toFixed(1)}" height="${(bh - 2).toFixed(1)}" fill="${r() < 0.5 ? "#c87a52" : "#6e3423"}" opacity="${(0.18 + r() * 0.2).toFixed(2)}"/>`;
      if (r() < chip) fills += `<path d="${smooth(blob(xx + bw * 0.4, jy + bh * 0.5, bw * 0.35, bh * 0.45, seed + row * 7 + Math.round(xx), 7, 0.3))}" fill="${BR.deep}" opacity="0.75"/>`;
    }
  }
  return `<g clip-path="url(#${cid})">${fills}<path d="${d}" stroke="${col}" stroke-width="${(bh / 9).toFixed(2)}" fill="none" opacity="${op}"/></g>`;
}

function mossy(cid, pts, seed, op = 0.55) {
  const r = rng(seed);
  let s = "";
  pts.forEach(([x, y, rx, ry], i) => {
    s += `<path d="${smooth(blob(x, y, rx, ry, seed + i, 11, 0.35))}" fill="${BR.moss}" opacity="${op}"/>`;
    for (let k = 0; k < 10; k++) s += `<circle cx="${(x + (r() - 0.5) * rx * 2).toFixed(1)}" cy="${(y + (r() - 0.5) * ry * 2).toFixed(1)}" r="${(1 + r() * 2).toFixed(1)}" fill="#4f5638" opacity="0.6"/>`;
  });
  return `<g clip-path="url(#${cid})">${s}</g>`;
}

function crack(x, y, len, seed, w = 1.8) {
  const r = rng(seed), pts = [[x, y]];
  for (let i = 0; i < 5; i++) pts.push([pts[i][0] + (r() - 0.5) * len * 0.35, pts[i][1] + len / 5]);
  return brush(pts, { w: w * 0.8, taper: [0.1, 0.6], seed, color: "#3d1a10", op: 0.8 });
}

// coconut palm: base (x,y), height h, lean (px at top)
export function palm(x, y, h, lean, seed, { col = "#4d5a3a", trunk = "#7b6a52", ink = INK, op = 1, iw = 1 } = {}) {
  const r = rng(seed);
  const top = [x + lean, y - h];
  const tr = [[x, y], [x + lean * 0.25, y - h * 0.4], [x + lean * 0.7, y - h * 0.78], top];
  let s = `<path d="${smooth([...tr.map((p) => [p[0] - 9 * iw + 4 * iw * (p[1] - y) / -h, p[1]]), ...tr.slice().reverse().map((p) => [p[0] + 9 * iw - 4 * iw * (p[1] - y) / -h, p[1]])])}" fill="${trunk}" stroke="${ink}" stroke-width="${2.2 * iw}"/>`;
  for (let i = 1; i < 16; i++) {
    const t = i / 16, p = [x + lean * (t * t * 0.9 + t * 0.1), y - h * t];
    s += line([[p[0] - 7 * iw, p[1]], [p[0] + 7 * iw, p[1] - 3 * iw]], 1.3 * iw, ink, 0.7);
  }
  // fronds
  const F = 9;
  for (let i = 0; i < F; i++) {
    const a = -Math.PI + (i / (F - 1)) * Math.PI + (r() - 0.5) * 0.3;
    const L = h * (0.32 + r() * 0.12);
    const droop = 0.55 + r() * 0.3;
    const mid = [top[0] + Math.cos(a) * L * 0.55, top[1] + Math.sin(a) * L * 0.35 - L * 0.12];
    const end = [top[0] + Math.cos(a) * L, top[1] + Math.sin(a) * L * 0.2 + L * droop];
    const B = (t) => [(1 - t) * (1 - t) * top[0] + 2 * (1 - t) * t * mid[0] + t * t * end[0], (1 - t) * (1 - t) * top[1] + 2 * (1 - t) * t * mid[1] + t * t * end[1]];
    // leaflets hang from the rachis in pairs; ink edge under a green body
    let lf = "";
    for (let k = 1; k < 14; k++) {
      const t = k / 14, q = B(t), q2 = B(Math.min(1, t + 0.05));
      const ll = L * 0.34 * (1 - t * 0.55), dx = q2[0] - q[0], dy = q2[1] - q[1], dl = Math.hypot(dx, dy) || 1;
      for (const sgn of [-1, 1]) {
        const tip = [q[0] + (dx / dl) * ll * 0.45 + sgn * (-dy / dl) * ll * 0.35, q[1] + (dy / dl) * ll * 0.45 + ll * 0.75];
        const pts = [q, [(q[0] + tip[0]) / 2 + sgn * 3, (q[1] + tip[1]) / 2 - 4], tip];
        lf += brush(pts, { w: 4.4 * iw, taper: [0.15, 0.75], jit: 0.1, seed: seed + i * 31 + k * 2 + (sgn > 0), color: ink });
        lf += brush(pts, { w: 3.1 * iw, taper: [0.15, 0.75], jit: 0.1, seed: seed + i * 31 + k * 2 + (sgn > 0), color: k % 3 ? col : "#66734a" });
      }
    }
    s += lf + brush([top, mid, end], { w: 2.4 * iw, taper: [0.05, 0.6], seed: seed + i, color: "#4a4030" });
  }
  s += `<circle cx="${top[0]}" cy="${top[1] + 6}" r="${8 * iw}" fill="#6a5a3a" stroke="${ink}" stroke-width="${1.6 * iw}"/><circle cx="${top[0] + 9 * iw}" cy="${top[1] + 9}" r="${7 * iw}" fill="#5c5030" stroke="${ink}" stroke-width="${1.6 * iw}"/>`;
  return `<g opacity="${op}">${s}</g>`;
}

// scalloped clump outline (leafy edge)
function scallop(x, y, rx, ry, seed, bumps = 14) {
  const r = rng(seed), pts = [];
  for (let i = 0; i < bumps * 2; i++) {
    const a = (i / (bumps * 2)) * Math.PI * 2, m = i % 2 ? 0.86 + r() * 0.05 : 1 + r() * 0.08;
    pts.push([x + Math.cos(a) * rx * m, y + Math.sin(a) * ry * m]);
  }
  return pts;
}
// banyan-like tree crown: dark base clumps, mid clumps, sunlit tops, leaf ticks, ink scallops
function crown(cx, cy, rx, ry, seed, col, dark, k = 7) {
  const r = rng(seed);
  const light = "#7f8a5a";
  let s = "";
  const cl = [];
  for (let i = 0; i < k; i++) cl.push([cx + (r() - 0.5) * rx * 1.5, cy + (r() - 0.5) * ry * 0.9, rx * (0.3 + r() * 0.2), ry * (0.34 + r() * 0.2)]);
  cl.sort((a, b) => a[1] - b[1]);
  cl.forEach(([x, y, a, b], i) => {
    s += `<path d="${smooth(scallop(x, y + b * 0.12, a * 1.04, b * 1.04, seed + i, 12))}" fill="${dark}" stroke="${INK}" stroke-width="2" stroke-opacity="0.75"/>`;
    s += `<path d="${smooth(scallop(x - a * 0.12, y - b * 0.08, a * 0.82, b * 0.72, seed + i + 50, 10))}" fill="${col}"/>`;
    s += `<path d="${smooth(scallop(x - a * 0.28, y - b * 0.3, a * 0.42, b * 0.32, seed + i + 90, 7))}" fill="${light}" opacity="0.85"/>`;
    // leaf ticks: little arcs on the lit side, dark dashes on the shadow side
    for (let j = 0; j < 22; j++) {
      const t = r() * Math.PI * 2, rr = r() * 0.85;
      const q = [x + Math.cos(t) * a * rr, y + Math.sin(t) * b * rr];
      const lit = q[1] < y - b * 0.1;
      s += line([q, [q[0] + 7, q[1] + (lit ? -3 : 5)], [q[0] + 12, q[1] + (lit ? 1 : 6)]], 1.4, lit ? "#a5ad78" : INK, lit ? 0.8 : 0.5);
    }
  });
  return s;
}

// Javanese pendopo roof (hip roof) with posts
function pendopo(x, y, w, h, seed, { tone = 1 } = {}) {
  const r = rng(seed);
  const top = [[x + w * 0.38, y], [x + w * 0.62, y]], eaveY = y + h;
  const roof = [[x + w * 0.38, y], [x + w * 0.62, y], [x + w + 18, eaveY], [x - 18, eaveY]];
  const cid = uid("rf");
  let s = "";
  // posts + dark interior
  s += `<rect x="${x + 6}" y="${eaveY}" width="${w - 12}" height="${h * 0.9}" fill="#3b2a20" opacity="0.65"/>`;
  for (let i = 0; i < 5; i++) {
    const px = x + 10 + (i * (w - 20)) / 4;
    s += `<rect x="${px - 5}" y="${eaveY}" width="10" height="${h * 0.9}" fill="#7a5a3a" stroke="${INK}" stroke-width="1.6"/>`;
  }
  s += `<rect x="${x - 4}" y="${eaveY + h * 0.9 - 6}" width="${w + 8}" height="14" fill="#8d6a48" stroke="${INK}" stroke-width="1.8"/>`;
  s += `<clipPath id="${cid}"><path d="${poly(roof)}"/></clipPath><path d="${poly(roof)}" fill="${tone ? "#9b5a3c" : "#8a5038"}"/>`;
  // tile rows
  let d = "";
  for (let k = 1; k < 9; k++) {
    const yy = y + (h * k) / 9;
    d += `M${x - 20},${yy.toFixed(1)}L${x + w + 20},${(yy + (r() - 0.5) * 2).toFixed(1)}`;
  }
  for (let k = 0; k < 26; k++) {
    const xx = x - 10 + (k * (w + 20)) / 25;
    d += `M${xx.toFixed(1)},${y}L${(x + w / 2 + (xx - x - w / 2) * 1.12).toFixed(1)},${eaveY}`;
  }
  s += `<g clip-path="url(#${cid})"><path d="${d}" stroke="#5a2d1d" stroke-width="1.4" opacity="0.6" fill="none"/>`;
  s += `<path d="${poly([[x + w * 0.62, y], [x + w + 18, eaveY], [x + w * 0.55, eaveY]])}" fill="#3a1c12" opacity="0.28"/></g>`;
  s += `<path d="${poly(roof)}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;
  // ridge ornaments
  s += `<path d="M${x + w * 0.36},${y + 2} L${x + w * 0.64},${y + 2}" stroke="${INK}" stroke-width="5"/>`;
  s += `<path d="${smooth([[x + w * 0.36, y], [x + w * 0.33, y - 16], [x + w * 0.37, y - 22]], false)}" stroke="${INK}" stroke-width="4" fill="none"/>`;
  s += `<path d="${smooth([[x + w * 0.64, y], [x + w * 0.67, y - 16], [x + w * 0.63, y - 22]], false)}" stroke="${INK}" stroke-width="4" fill="none"/>`;
  return s;
}

// one tower of the split gate (candi bentar). side=-1 left tower (inner face at x0), +1 right
function gateTower(x0, base, side, seed) {
  // stepped profile from the inner (cut) face outward
  const T = [ // [yTop, yBottom, width, ledge]
    [base - 70, base, 290, 16], // plinth
    [base - 250, base - 70, 262, 12], // body
    [base - 340, base - 250, 228, 14],
    [base - 410, base - 340, 190, 12],
    [base - 462, base - 410, 150, 10],
    [base - 505, base - 462, 104, 8],
  ];
  const X = (w) => x0 + side * w;
  const r = rng(seed);
  let s = "", out = [];
  out.push([x0, base]);
  T.forEach(([yt, yb, w, l]) => {
    out.push([X(w), yb]);
    out.push([X(w), yt + l]);
    out.push([X(w + l), yt + l]);
    out.push([X(w + l), yt]);
  });
  out.push([X(40), base - 515], [X(14), base - 548], [x0, base - 552]);
  const cid = uid("gt");
  s += `<clipPath id="${cid}"><path d="${poly(out)}"/></clipPath>`;
  const gid = uid("gg");
  s += `<linearGradient id="${gid}" x1="${side < 0 ? 1 : 0}" y1="0" x2="${side < 0 ? 0 : 1}" y2="0"><stop offset="0" stop-color="${side < 0 ? BR.mid : BR.lit}"/><stop offset="1" stop-color="${side < 0 ? BR.lit : BR.mid}"/></linearGradient>`;
  s += `<path d="${poly(out)}" fill="url(#${gid})"/>`;
  s += bricks(cid, [x0 - 300, base - 560, 600, 560], { bw: 26, bh: 9, seed, op: 0.5 });
  // ledge shadows under each step
  T.forEach(([yt, yb, w, l]) => {
    s += `<rect x="${Math.min(X(0), X(w + l))}" y="${yt + l}" width="${w + l}" height="6" fill="${BR.deep}" opacity="0.45" clip-path="url(#${cid})"/>`;
    s += line([[X(0), yt + l], [X(w + l), yt + l]], 1.6, INK, 0.7);
    // little antefix triangles on the outer corner
    s += `<path d="M${X(w + l)},${yt} l${side * 4},-18 l${side * 8},18Z" fill="${BR.mid}" stroke="${INK}" stroke-width="1.6"/>`;
  });
  // carved band + kala-ish panel on the body
  // recessed relief band: lotus petals top/bottom + vertical ribs
  const px0 = Math.min(X(40), X(230)), pw = 190, py = base - 215;
  s += `<rect x="${px0}" y="${py}" width="${pw}" height="90" fill="${BR.dark}" opacity="0.55" stroke="${INK}" stroke-width="1.8"/>`;
  for (let i = 0; i < 9; i++) {
    const cx = px0 + 11 + i * 21;
    s += `<path d="M${cx - 9},${py + 18} Q${cx},${py - 2} ${cx + 9},${py + 18}Z" fill="${BR.mid}" stroke="${INK}" stroke-width="1.2"/>`;
    s += `<path d="M${cx - 9},${py + 72} Q${cx},${py + 92} ${cx + 9},${py + 72}Z" fill="${BR.mid}" stroke="${INK}" stroke-width="1.2"/>`;
    s += line([[cx, py + 26], [cx, py + 64]], 2.2, BR.deep, 0.9);
  }
  // inner cut face shadow (the split)
  s += `<path d="${poly([[x0, base], [x0, base - 552], [x0 + side * 22, base - 540], [x0 + side * 22, base]])}" fill="${BR.deep}" opacity="0.5"/>`;
  // shadow side hatching
  if (side > 0) s += hatch(cid, [X(60), base - 560, 220, 560], { angle: -55, gap: 7, sw: 1.2, op: 0.35, seed: seed + 3 });
  s += mossy(cid, [[X(60), base - 20, 60, 24], [X(160), base - 60, 40, 18], [X(30), base - 250, 26, 14]], seed + 9, 0.5);
  s += crack(X(70), base - 330, 60, seed + 11, 1.4) + crack(X(130), base - 200, 50, seed + 12, 1.3);
  s += `<path d="${poly(out)}" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>`;
  return s;
}

// small Majapahit figure (villager or guard), ~h tall, base at (x,y)
function person(x, y, h, { spear = false, basket = false, cloth = "#5b2b2b", flip = 1, seed = 1 } = {}) {
  const k = h / 100, f = flip;
  const P = (a, b) => [x + a * k * f, y + b * k];
  let s = "";
  const skin = "#7c5136";
  // legs
  s += brush([P(-6, -42), P(-8, -20), P(-9, 0)], { w: 3.2 * k, taper: [0.02, 0.1], seed, color: skin });
  s += brush([P(6, -42), P(8, -20), P(11, 0)], { w: 3.2 * k, taper: [0.02, 0.1], seed: seed + 1, color: skin });
  // kain (wrap) + torso
  s += `<path d="${poly([P(-13, -58), P(13, -58), P(15, -20), P(-14, -18)])}" fill="${cloth}" stroke="${INK}" stroke-width="${1.6 * k}"/>`;
  s += line([P(-4, -56), P(-2, -20)], 1.2 * k, "#c79a4a");
  s += `<path d="${poly([P(-12, -88), P(12, -88), P(13, -58), P(-13, -58)])}" fill="${skin}" stroke="${INK}" stroke-width="${1.6 * k}"/>`;
  s += `<rect x="${Math.min(P(-14, 0)[0], P(14, 0)[0])}" y="${y - 61 * k}" width="${28 * k}" height="${5 * k}" fill="#9b2f24" stroke="${INK}" stroke-width="${1.2 * k}"/>`;
  // arms
  s += brush([P(-12, -86), P(-18, -66), P(-16, -50)], { w: 2.8 * k, taper: [0.02, 0.15], seed: seed + 2, color: skin });
  s += brush([P(12, -86), P(19, -68), P(spear ? 14 : 18, spear ? -64 : -50)], { w: 2.8 * k, taper: [0.02, 0.15], seed: seed + 3, color: skin });
  // head + udeng
  s += `<ellipse cx="${P(0, -97)[0]}" cy="${P(0, -97)[1]}" rx="${7.5 * k}" ry="${9 * k}" fill="${skin}" stroke="${INK}" stroke-width="${1.5 * k}"/>`;
  s += `<path d="${poly([P(-8, -100), P(-6, -108), P(6, -109), P(9, -100), P(12, -104), P(10, -97)])}" fill="#3a2a24" stroke="${INK}" stroke-width="${1.2 * k}"/>`;
  s += line([P(-3, -92), P(3, -92)], 1.4 * k);
  if (spear) {
    s += line([P(15, 4), P(15, -150)], 1.8 * k, "#5a3d22");
    s += `<path d="${poly([P(15, -150), P(18, -160), P(15, -176), P(12, -160)])}" fill="#8c8c86" stroke="${INK}" stroke-width="${1.2 * k}"/>`;
    s += `<path d="${smooth([P(12, -148), P(15, -140), P(18, -148), P(15, -144)])}" fill="#a8302a"/>`;
  }
  if (basket) {
    s += `<path d="${poly([P(-14, -108), P(14, -108), P(10, -124), P(-10, -124)])}" fill="#b08a55" stroke="${INK}" stroke-width="${1.4 * k}"/>`;
    s += line([P(-12, -114), P(12, -114)], 1 * k, INK, 0.6);
    s += `<circle cx="${P(-4, -128)[0]}" cy="${P(-4, -128)[1]}" r="${5 * k}" fill="#7a8a3a" stroke="${INK}" stroke-width="${1 * k}"/><circle cx="${P(5, -127)[0]}" cy="${P(5, -127)[1]}" r="${4.5 * k}" fill="#c4632d" stroke="${INK}" stroke-width="${1 * k}"/>`;
  }
  // ground shadow
  return `<ellipse cx="${x}" cy="${y + 2}" rx="${16 * k}" ry="${3 * k}" fill="#2a2016" opacity="0.35"/>` + s;
}

function rooster(x, y, k, seed) {
  const P = (a, b) => [x + a * k, y + b * k];
  let s = `<ellipse cx="${x}" cy="${y + 1}" rx="${22 * k}" ry="${4 * k}" fill="#2a2016" opacity="0.35"/>`;
  s += line([P(-4, -18), P(-6, 0)], 2.4 * k, "#c9a043") + line([P(6, -18), P(6, 0)], 2.4 * k, "#c9a043");
  s += `<path d="${smooth([P(-24, -36), P(-30, -60), P(-16, -50), P(-6, -66), P(-2, -48), P(16, -40), P(28, -48), P(26, -32), P(14, -18), P(-10, -16)])}" fill="#7c3a22" stroke="${INK}" stroke-width="${2 * k}"/>`;
  s += brush([P(-22, -40), P(-36, -70), P(-26, -78)], { w: 3 * k, taper: [0.1, 0.6], seed, color: "#2c3a2a" });
  s += brush([P(-20, -38), P(-42, -56), P(-40, -66)], { w: 3 * k, taper: [0.1, 0.6], seed: seed + 1, color: "#1f2c25" });
  s += `<path d="${smooth([P(14, -40), P(18, -58), P(28, -62), P(32, -50), P(26, -40)])}" fill="#b25a2a" stroke="${INK}" stroke-width="${2 * k}"/>`;
  s += `<path d="${smooth([P(20, -60), P(22, -70), P(26, -64), P(29, -70), P(30, -60)])}" fill="#c4302a" stroke="${INK}" stroke-width="${1.4 * k}"/>`;
  s += `<path d="${poly([P(31, -54), P(38, -51), P(31, -49)])}" fill="#d9a63a" stroke="${INK}" stroke-width="${1.2 * k}"/>`;
  s += `<circle cx="${P(27, -55)[0]}" cy="${P(27, -55)[1]}" r="${1.8 * k}" fill="${INK}"/>`;
  s += line([P(-6, -34), P(6, -28), P(14, -30)], 1.4 * k, INK, 0.7);
  return s;
}

function ground(y0, seed, { far = "#9a8462", near = "#6d5638", roadW = [180, 1300], cx = 960 } = {}) {
  const r = rng(seed);
  const gid = uid("gr");
  let s = `<linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${far}"/><stop offset="1" stop-color="${near}"/></linearGradient>`;
  s += `<rect x="-60" y="${y0}" width="2040" height="${1140 - y0}" fill="url(#${gid})"/>`;
  // grassy verges
  s += `<path d="${poly([[0, y0], [cx - roadW[0], y0], [cx - roadW[1], 1080], [0, 1080]])}" fill="#6f6b45" opacity="0.55"/>`;
  s += `<path d="${poly([[1920, y0], [cx + roadW[0], y0], [cx + roadW[1], 1080], [1920, 1080]])}" fill="#6f6b45" opacity="0.55"/>`;
  // ruts converging
  for (const sx of [-0.35, -0.12, 0.12, 0.35]) s += brush([[cx + sx * roadW[0] * 2, y0 + 4], [cx + sx * roadW[1] * 1.2, 1080]], { w: 2.2, taper: [0.6, 0.05], seed: seed + Math.round(sx * 100), color: "#4b3a26", op: 0.6 });
  // pebbles + straw + grass tufts
  for (let i = 0; i < 70; i++) {
    const y = y0 + Math.pow(r(), 0.7) * (1080 - y0), sc = 0.4 + ((y - y0) / (1080 - y0)) * 1.4, x = r() * 1920;
    if (r() < 0.45) s += `<path d="${smooth(blob(x, y, 5 * sc, 3.2 * sc, seed + i, 7, 0.3))}" fill="${r() < 0.5 ? "#8c8170" : "#5f5446"}" stroke="${INK}" stroke-width="${(0.8 * sc).toFixed(1)}"/>`;
    else s += line([[x, y], [x + (r() - 0.5) * 22 * sc, y + (r() - 0.5) * 5 * sc]], 1.1 * sc, "#c2a86a", 0.8);
  }
  return s;
}

function tufts(x, y, n, sc, seed, col = "#4f5a32") {
  const r = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const bx = x + (r() - 0.5) * 60 * sc, h = (30 + r() * 40) * sc, lean = (r() - 0.5) * 30 * sc;
    s += brush([[bx, y], [bx + lean * 0.4, y - h * 0.6], [bx + lean, y - h]], { w: 2.6 * sc, taper: [0.05, 0.7], seed: seed + i, color: i % 3 ? col : INK });
  }
  return s;
}

function puddle(x, y, rx, ry, seed, sky = "#d9d2bb") {
  return `<path d="${smooth(blob(x, y, rx, ry, seed, 12, 0.2))}" fill="${sky}" stroke="${INK}" stroke-width="2" opacity="0.85"/>` +
    line([[x - rx * 0.5, y - ry * 0.1], [x + rx * 0.2, y - ry * 0.2]], 1.5, "#fff", 0.8);
}

function sky(top = "#cfc6aa", hor = "#ece1c4", y1 = 640, sun = [1380, 250]) {
  const g = uid("sk"), sg = uid("sn");
  return `<linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${hor}"/></linearGradient>
<radialGradient id="${sg}" cx="${sun[0] / 1920}" cy="${sun[1] / y1}" r="0.45"><stop offset="0" stop-color="#fff6dc" stop-opacity="0.9"/><stop offset="1" stop-color="#fff6dc" stop-opacity="0"/></radialGradient>
<rect x="-60" y="-60" width="2040" height="${y1 + 60}" fill="url(#${g})"/><rect x="-60" y="-60" width="2040" height="${y1 + 60}" fill="url(#${sg})"/>`;
}

function clouds(seed) {
  const r = rng(seed);
  let s = "";
  for (let i = 0; i < 6; i++) {
    const x = r() * 1920, y = 60 + r() * 220, w = 160 + r() * 260;
    const pts = [];
    for (let k = 0; k <= 8; k++) pts.push([x - w / 2 + (w * k) / 8, y - Math.sin((k / 8) * Math.PI) * (22 + r() * 24)]);
    s += `<path d="${smooth([...pts, [x + w / 2, y + 6], [x - w / 2, y + 6]])}" fill="#f4ecd6" opacity="0.7"/>`;
    s += line(pts, 1.3, INK, 0.25);
  }
  return s;
}

function mountains() {
  // Penanggungan (main cone + small satellite peaks) and a long flat Arjuno ridge
  let s = "";
  const ridge = [[-20, 600], [120, 470], [300, 380], [430, 340], [520, 352], [640, 410], [820, 520], [900, 560]];
  s += `<path d="${smooth([...ridge, [900, 640], [-20, 640]])}" fill="#b9b39d" opacity="0.85"/>` + line(ridge, 1.4, INK, 0.25);
  const pen = [[860, 600], [980, 520], [1040, 470], [1080, 440], [1120, 380], [1180, 300], [1230, 262], [1262, 258], [1300, 290], [1350, 360], [1400, 420], [1450, 430], [1480, 410], [1520, 450], [1600, 520], [1720, 580], [1940, 610]];
  s += `<path d="${smooth([...pen, [1940, 660], [860, 660]])}" fill="#aaa58f"/>` + line(pen, 1.6, INK, 0.32);
  // ravine lines on the cone
  for (let i = 0; i < 9; i++) {
    const x = 1150 + i * 22;
    s += line([[1246 + (x - 1246) * 0.1, 275], [x - 30 + i * 4, 460 + (i % 3) * 30]], 1.1, "#7c7865", 0.5);
  }
  return s;
}

// =============================== COMPOSITION A: wide gate street ===============================
export function sceneGate({ kamuSvg = "", extra = "", pfx = "" } = {}) {
  const base = 770;
  let s = sky() + clouds(3) + mountains();
  // far haze tree line
  s += `<path d="${smooth([[-20, 640], [80, 590], [200, 610], [330, 575], [470, 600], [620, 580], [760, 605], [900, 590], [1040, 600], [1200, 585], [1360, 605], [1500, 580], [1660, 600], [1800, 585], [1940, 600], [1940, 700], [-20, 700]])}" fill="#929579" opacity="0.9"/>`;
  [[150, 610, 140, 20], [420, 600, 170, -24], [1580, 600, 160, 18], [1760, 605, 120, -12]].forEach(([x, y, h, l], i) => (s += palm(x, y, h, l, 40 + i, { col: "#7d8366", trunk: "#8d8571", ink: "#5d5c4c", op: 0.85, iw: 0.6 })));
  s += `<rect y="560" width="1920" height="160" fill="#e8dfc5" opacity="0.35"/>`;
  // mid: pendopo roofs + banyan behind the walls
  s += crown(260, 520, 300, 150, 7, "#5f6a45", "#4e5a3a", 8);
  s += crown(1700, 510, 300, 160, 8, "#5f6a45", "#4b5638", 8);
  s += pendopo(70, 545, 360, 110, 5) + pendopo(1500, 555, 330, 105, 6, { tone: 0 });
  s += palm(560, 700, 330, 40, 21) + palm(1390, 700, 360, -50, 22) + palm(1840, 720, 300, -30, 23);
  s += `<rect y="600" width="1920" height="120" fill="#e5dbc0" opacity="0.18"/>`;
  // side walls
  const wl = [[-20, base], [-20, base - 150], [700, base - 150], [700, base]];
  const wr = [[1220, base], [1220, base - 150], [1940, base - 150], [1940, base]];
  [wl, wr].forEach((w, i) => {
    const cid = uid("wl");
    s += `<clipPath id="${cid}"><path d="${poly(w)}"/></clipPath><path d="${poly(w)}" fill="${i ? BR.mid : "#a9573a"}"/>`;
    s += bricks(cid, [w[0][0], base - 150, 740, 150], { bw: 24, bh: 8.5, seed: 30 + i, op: 0.45 });
    s += hatch(cid, [w[0][0], base - 150, 740, 150], { angle: -70, gap: 9, sw: 1, op: 0.18, seed: 33 + i });
    s += mossy(cid, [[w[0][0] + 200, base - 10, 120, 22], [w[0][0] + 520, base - 18, 90, 20]], 36 + i, 0.5);
    s += `<rect x="${w[0][0]}" y="${base - 162}" width="740" height="16" fill="${BR.dark}" stroke="${INK}" stroke-width="2.2"/>`;
    s += `<path d="${poly(w)}" fill="none" stroke="${INK}" stroke-width="2.6"/>`;
  });
  // gate: two split towers + steps between
  s += `<rect x="905" y="${base - 560}" width="110" height="560" fill="#e9dfc4" opacity="0.6"/>`;
  s += gateTower(905, base, -1, 51) + gateTower(1015, base, 1, 52);
  for (let i = 0; i < 3; i++) s += `<rect x="${880 - i * 16}" y="${base + i * 10}" width="${160 + i * 32}" height="10" fill="${i % 2 ? "#8a4a32" : BR.mid}" stroke="${INK}" stroke-width="1.8"/>`;
  // guards + villagers
  s += person(868, base - 2, 120, { spear: true, cloth: "#4a2a2a", seed: 61 });
  s += person(1054, base - 2, 120, { spear: true, cloth: "#3d2b3b", flip: -1, seed: 62 });
  s += person(1330, 812, 150, { basket: true, cloth: "#6a4a2a", seed: 63, flip: -1 });
  s += person(470, 806, 140, { cloth: "#40404a", seed: 64 });
  // ground
  s += ground(base, 70, { roadW: [110, 900] });
  s += puddle(1180, 905, 110, 18, 71) + puddle(640, 960, 150, 22, 72) + puddle(1450, 1010, 90, 14, 73);
  s += tufts(90, 1060, 14, 2.2, 74) + tufts(1840, 1070, 14, 2.2, 75) + tufts(380, 880, 6, 1.1, 76) + tufts(1590, 890, 6, 1.1, 77);
  // foreground banyan branch + hanging roots (dark, near layer)
  let fg = crown(80, 30, 440, 210, 90, "#3c4630", "#2f3826", 11);
  for (let i = 0; i < 11; i++) fg += brush([[20 + i * 32, 90], [26 + i * 34, 210 + (i % 3) * 60], [20 + i * 33, 340 + (i % 4) * 80]], { w: 2.8, taper: [0.05, 0.6], seed: 95 + i, color: "#2a2a1e" });
  fg += tufts(90, 1075, 16, 2.6, 74) + tufts(1840, 1080, 16, 2.6, 75);
  const shafts = `<g opacity="0.15"><path d="${poly([[1380, -10], [1520, -10], [900, 1080], [620, 1080]])}" fill="#fff8e6"/><path d="${poly([[1560, -10], [1620, -10], [1240, 1080], [1120, 1080]])}" fill="#fff8e6"/></g>`;
  return `<g filter="url(#paint)">${s}</g><g id="${pfx}rooster">${rooster(1210, 1000, 1.25, 78)}</g>${kamuSvg}${extra}<g id="${pfx}fgA" filter="url(#paint)">${fg}</g>${shafts}`;
}

// ==================== COMPOSITION B: brick wall, kamu on the ground, soldier from the right ====================
function surya(cx, cy, R, seed) {
  // Surya Majapahit: 8-point sun with fine rays, carved in stone
  let s = `<circle cx="${cx + 4}" cy="${cy + 5}" r="${R}" fill="#6d6352" opacity="0.6"/>`;
  const star = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? R * 0.62 : R;
    star.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  s += `<path d="${poly(star)}" fill="#bdb196" stroke="${INK}" stroke-width="2.2"/>`;
  for (let i = 0; i < 32; i++) {
    const a = (i / 32) * Math.PI * 2;
    s += line([[cx + Math.cos(a) * R * 0.5, cy + Math.sin(a) * R * 0.5], [cx + Math.cos(a) * R * 0.66, cy + Math.sin(a) * R * 0.66]], 1.4, INK, 0.7);
  }
  s += `<circle cx="${cx}" cy="${cy}" r="${R * 0.48}" fill="#c9bea4" stroke="${INK}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${R * 0.3}" fill="#b4a88c" stroke="${INK}" stroke-width="1.6"/>`;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    s += `<circle cx="${cx + Math.cos(a) * R * 0.39}" cy="${cy + Math.sin(a) * R * 0.39}" r="${R * 0.05}" fill="#8a7f68" stroke="${INK}" stroke-width="1"/>`;
  }
  s += `<path d="${smooth(blob(cx, cy, R * 0.13, R * 0.16, seed, 8, 0.1))}" fill="#8a7f68" stroke="${INK}" stroke-width="1.4"/>`;
  return s;
}

function kendi(x, y, k, seed) {
  // terracotta water jar (gentong) with a kendi spout jar beside it
  const P = (a, b) => [x + a * k, y + b * k];
  let s = `<ellipse cx="${x}" cy="${y + 2}" rx="${70 * k}" ry="${10 * k}" fill="#2a2016" opacity="0.4"/>`;
  const body = [P(-36, -150), P(36, -150), P(44, -138), P(66, -90), P(62, -30), P(40, -2), P(-40, -2), P(-62, -30), P(-66, -90), P(-44, -138)];
  const cid = uid("kd");
  s += `<clipPath id="${cid}"><path d="${smooth(body)}"/></clipPath><path d="${smooth(body)}" fill="#a95f3a"/>`;
  s += `<g clip-path="url(#${cid})"><ellipse cx="${P(30, -70)[0]}" cy="${P(30, -70)[1]}" rx="${50 * k}" ry="${90 * k}" fill="#6e3622" opacity="0.5"/><ellipse cx="${P(-30, -100)[0]}" cy="${P(-30, -100)[1]}" rx="${14 * k}" ry="${28 * k}" fill="#d48d5c" opacity="0.6"/></g>`;
  s += hatch(cid, [P(10, -150)[0], P(0, -150)[1], 80 * k, 150 * k], { angle: -60, gap: 6, sw: 1.1, op: 0.35, seed });
  s += line([P(-60, -96), P(0, -90), P(62, -96)], 1.6, INK, 0.7) + line([P(-58, -84), P(0, -78), P(60, -84)], 1.6, INK, 0.7);
  for (let i = 0; i < 9; i++) s += `<path d="M${P(-54 + i * 13, -92)[0]},${P(0, -92)[1]} l${4 * k},${8 * k} l${4 * k},${-8 * k}" fill="none" stroke="${INK}" stroke-width="1.2" opacity="0.7"/>`;
  s += `<path d="${smooth(body)}" fill="none" stroke="${INK}" stroke-width="3"/>`;
  s += `<ellipse cx="${x}" cy="${P(0, -150)[1]}" rx="${37 * k}" ry="${8 * k}" fill="#3d2418" stroke="${INK}" stroke-width="2.4"/>`;
  return s;
}

function pennant(x, y, h, seed, pfx = "") {
  // bamboo pole with a red-white banner (umbul-umbul); #flag gets a sway in the build
  let s = `<rect x="${x - 5}" y="${y - h}" width="10" height="${h}" fill="#b49a5a" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 1; i < 8; i++) s += line([[x - 5, y - (h * i) / 8], [x + 5, y - (h * i) / 8 - 2]], 1.6, INK, 0.7);
  const t = y - h + 10;
  s += `<g id="${pfx}flag" transform="translate(${x + 5},${t})"><path d="${smooth([[0, 0], [70, 14], [150, 30], [220, 60], [150, 64], [70, 54], [0, 46]])}" fill="#b52d25" stroke="${INK}" stroke-width="2.4"/>`;
  s += `<path d="${smooth([[0, 46], [70, 54], [150, 64], [220, 60], [150, 92], [70, 96], [0, 92]])}" fill="#efe6d2" stroke="${INK}" stroke-width="2.4"/>`;
  s += line([[20, 20], [140, 46]], 1.4, INK, 0.5) + line([[20, 70], [120, 80]], 1.4, INK, 0.4) + `</g>`;
  return s;
}

export function sceneWall({ kamuSvg = "", soldierSvg = "", extra = "", pfx = "" } = {}) {
  const top = 300, gy = 820;
  let s = sky("#d2c9ad", "#e9dfc2", 420, [600, 120]);
  s += crown(1500, 170, 520, 260, 12, "#56613f", "#46512f", 10);
  s += pendopo(-60, 110, 560, 190, 14);
  s += palm(820, 360, 380, 60, 15) + palm(1120, 380, 300, -40, 16, { op: 0.9 });
  s += `<rect y="0" width="1920" height="${top + 40}" fill="#ece3c8" opacity="0.18"/>`;
  // wall
  const w = [[-20, gy], [-20, top], [1940, top], [1940, gy]];
  const cid = uid("bw");
  const gid = uid("bwg");
  s += `<linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stop-color="#b5623f"/><stop offset="0.6" stop-color="${BR.mid}"/><stop offset="1" stop-color="${BR.dark}"/></linearGradient>`;
  s += `<clipPath id="${cid}"><path d="${poly(w)}"/></clipPath><path d="${poly(w)}" fill="url(#${gid})"/>`;
  s += bricks(cid, [-20, top + 30, 1960, gy - top], { bw: 72, bh: 24, seed: 81, op: 0.6, chip: 0.07 });
  s += hatch(cid, [1100, top, 840, gy - top], { angle: -60, gap: 10, sw: 1.3, op: 0.22, seed: 82 });
  s += mossy(cid, [[160, gy - 20, 180, 40], [880, gy - 14, 140, 30], [1300, top + 70, 90, 26], [40, top + 200, 60, 50]], 83, 0.55);
  s += crack(700, top + 40, 120, 84, 2) + crack(1250, top + 220, 140, 85, 2) + crack(330, top + 330, 90, 86, 1.6);
  // coping + its shadow
  s += `<rect x="-20" y="${top - 10}" width="1960" height="40" fill="${BR.dark}" stroke="${INK}" stroke-width="3"/>`;
  s += `<rect x="-20" y="${top + 30}" width="1960" height="16" fill="${BR.deep}" opacity="0.45"/>`;
  for (let i = 0; i < 24; i++) s += line([[i * 84 - 10, top - 10], [i * 84 - 8, top + 30]], 1.6, INK, 0.6);
  // carved stone relief with Surya Majapahit
  s += `<rect x="236" y="${top + 86}" width="400" height="330" fill="#3f3226" opacity="0.5"/>`;
  s += `<rect x="226" y="${top + 74}" width="400" height="330" fill="#b2a588" stroke="${INK}" stroke-width="3.2"/>`;
  s += `<rect x="244" y="${top + 92}" width="364" height="294" fill="none" stroke="${INK}" stroke-width="1.8" opacity="0.8"/>`;
  s += surya(426, top + 238, 120, 87);
  const sid = uid("st");
  s += `<clipPath id="${sid}"><rect x="226" y="${top + 74}" width="400" height="330"/></clipPath>` + mossy(sid, [[250, top + 390, 70, 26], [610, top + 100, 40, 30]], 88, 0.5);
  s += hatch(sid, [520, top + 74, 110, 330], { angle: -60, gap: 7, sw: 1.1, op: 0.3, seed: 89 });
  s += pennant(120, gy + 10, 560, 90, pfx);
  s += `<path d="${poly(w)}" fill="none" stroke="${INK}" stroke-width="3"/>`;
  // ground
  const gg = uid("gb");
  s += `<linearGradient id="${gg}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f7a58"/><stop offset="1" stop-color="#5d4a32"/></linearGradient><rect x="-60" y="${gy}" width="2040" height="${1140 - gy}" fill="url(#${gg})"/>`;
  s += `<rect x="0" y="${gy}" width="1920" height="30" fill="#3a2a1c" opacity="0.4"/>`;
  s += line([[0, gy], [1920, gy + 2]], 3);
  const r = rng(91);
  for (let i = 0; i < 90; i++) {
    const y = gy + 20 + Math.pow(r(), 0.8) * (1080 - gy - 20), sc = 0.6 + ((y - gy) / (1080 - gy)) * 1.3, x = r() * 1920;
    if (r() < 0.5) s += `<path d="${smooth(blob(x, y, 6 * sc, 3.6 * sc, 92 + i, 7, 0.3))}" fill="${r() < 0.5 ? "#8c8170" : "#5f5446"}" stroke="${INK}" stroke-width="${(1 * sc).toFixed(1)}"/>`;
    else s += line([[x, y], [x + (r() - 0.5) * 30 * sc, y + (r() - 0.5) * 6 * sc]], 1.4 * sc, "#c9ad6c", 0.85);
  }
  s += puddle(1180, 1000, 170, 26, 93, "#cfc7ad");
  s += kendi(905, gy + 18, 0.95, 94);
  s += tufts(30, gy + 20, 8, 1.4, 95) + tufts(1060, gy + 16, 6, 1.1, 96);
  const shafts = `<g opacity="0.14"><path d="${poly([[420, -10], [560, -10], [1100, 1080], [860, 1080]])}" fill="#fff8e6"/></g>`;
  return `<g filter="url(#paint)">${s}</g>${kamuSvg}${soldierSvg}${extra}${shafts}`;
}

// Bhayangkara soldier seen from the chest down, big, entering from the right.
// Local coords: feet y=0, waist ~-560. Spear group #spear pivots at the front hand (0,0 local of that group).
export function soldier({ x = 1500, y = 1030, s = 1.0, spearAng = 0, id = "sold", len = 1420 } = {}) {
  const skin = "#7a4c31", skinSh = "#5a3522", skinHi = "#93603f";
  const r = rng(301);
  let g = "";
  // back leg
  const legP = (hx, kx, ax) => [[hx, -560], [kx, -270], [ax, -40]];
  const legDraw = (pts, sd) => {
    const L = [], R = [];
    const W = [62, 44, 34];
    const S = pts;
    for (let i = 0; i < 3; i++) { L.push([S[i][0] - W[i], S[i][1]]); R.push([S[i][0] + W[i] * 0.85, S[i][1]]); }
    let q = `<path d="${smooth([...L, [S[2][0] - 30, 0], [S[2][0] + 30, 0], ...R.reverse()])}" fill="${skin}" stroke="${INK}" stroke-width="4"/>`;
    q += `<path d="${smooth([[S[1][0] + 10, S[1][1] + 20], [S[1][0] + 30, S[1][1] + 120], [S[2][0] + 24, S[2][1]]], false)}" stroke="${skinSh}" stroke-width="22" fill="none" opacity="0.6"/>`;
    q += line([[S[1][0] - 20, S[1][1] + 40], [S[1][0] - 26, S[1][1] + 130]], 2.2, INK, 0.6);
    // foot
    const fx = S[2][0];
    q += `<path d="${smooth([[fx - 40, -36], [fx + 20, -40], [fx - 120, -26], [fx - 150, -8], [fx - 140, 4], [fx + 34, 4], [fx + 40, -20]])}" fill="${skin}" stroke="${INK}" stroke-width="4"/>`;
    for (let i = 0; i < 4; i++) q += line([[fx - 140 + i * 16, -6], [fx - 136 + i * 16, 4]], 2, INK, 0.8);
    q += `<path d="${smooth([[fx - 34, -48], [fx + 34, -48], [fx + 34, -38], [fx - 34, -38]])}" fill="#c9a043" stroke="${INK}" stroke-width="2.4"/>`;
    return q;
  };
  g += `<ellipse cx="-60" cy="4" rx="320" ry="28" fill="#20170f" opacity="0.38"/>`;
  g += legDraw(legP(70, 120, 150), 1);
  g += legDraw(legP(-60, -110, -150), 2);
  // kain wrap: waist to below the knee, with wiru pleats hanging in front
  const kid = uid("kn");
  const kain = [[-150, -640], [130, -640], [190, -420], [210, -210], [40, -190], [-120, -200], [-220, -215], [-190, -430]];
  g += `<clipPath id="${kid}"><path d="${smooth(kain)}"/></clipPath><path d="${smooth(kain)}" fill="#4b2229"/>`;
  g += `<g clip-path="url(#${kid})">`;
  // kawung-ish motif rows
  for (let row = 0; row < 9; row++) for (let col = 0; col < 9; col++) {
    const cx = -230 + col * 52 + (row % 2) * 26, cy = -630 + row * 48;
    g += `<g opacity="0.55"><ellipse cx="${cx}" cy="${cy - 9}" rx="6" ry="10" fill="#b8862f"/><ellipse cx="${cx}" cy="${cy + 9}" rx="6" ry="10" fill="#b8862f"/><ellipse cx="${cx - 9}" cy="${cy}" rx="10" ry="6" fill="#b8862f"/><ellipse cx="${cx + 9}" cy="${cy}" rx="10" ry="6" fill="#b8862f"/></g>`;
  }
  g += `<path d="${smooth([[60, -640], [160, -420], [180, -200], [260, -200], [260, -640]])}" fill="#22080d" opacity="0.45"/>`;
  g += `<rect x="-260" y="-240" width="520" height="40" fill="#b8862f" opacity="0.85"/>`;
  for (let i = 0; i < 10; i++) g += `<path d="M${-250 + i * 50},-238 l25,34 l25,-34" fill="none" stroke="${INK}" stroke-width="2" opacity="0.8"/>`;
  g += `</g><path d="${smooth(kain)}" fill="none" stroke="${INK}" stroke-width="4.5"/>`;
  // folds
  for (let i = 0; i < 5; i++) g += brush([[-80 + i * 40, -600], [-90 + i * 44, -420], [-100 + i * 46 + r() * 10, -230]], { w: 2.4, taper: [0.2, 0.3], seed: 310 + i, op: 0.8 });
  // pleat flap (wiru) in front
  g += `<path d="${poly([[-40, -620], [20, -620], [30, -180], [-10, -150], [-50, -180]])}" fill="#5c2a31" stroke="${INK}" stroke-width="3.2"/>`;
  for (let i = 0; i < 4; i++) g += line([[-34 + i * 16, -600], [-38 + i * 18, -170]], 1.8, INK, 0.7);
  // torso (bare chest, cropped by frame top)
  const tid = uid("to");
  const torso = [[-170, -640], [-200, -900], [-210, -1150], [-150, -1260], [150, -1260], [200, -1140], [190, -900], [150, -640]];
  g += `<clipPath id="${tid}"><path d="${smooth(torso)}"/></clipPath><path d="${smooth(torso)}" fill="${skin}"/>`;
  g += `<g clip-path="url(#${tid})"><ellipse cx="150" cy="-900" rx="110" ry="420" fill="${skinSh}" opacity="0.7"/><ellipse cx="-100" cy="-1050" rx="60" ry="160" fill="${skinHi}" opacity="0.5"/></g>`;
  g += hatch(tid, [60, -1260, 200, 640], { angle: -60, gap: 8, sw: 1.4, op: 0.35, seed: 320 });
  g += line([[-60, -1000], [0, -960], [70, -1000]], 2.4, INK, 0.7) + line([[-8, -930], [-4, -760]], 2.2, INK, 0.5) + line([[-60, -830], [60, -830]], 1.8, INK, 0.35);
  g += `<circle cx="-4" cy="-720" r="6" fill="${skinSh}" stroke="${INK}" stroke-width="1.6"/>`;
  g += `<path d="${smooth(torso)}" fill="none" stroke="${INK}" stroke-width="4.5"/>`;
  // sash (sabuk) + keris hilt
  g += `<path d="${smooth([[-180, -690], [0, -670], [170, -690], [175, -630], [0, -610], [-178, -630]])}" fill="#9b2f24" stroke="${INK}" stroke-width="3.6"/>`;
  g += line([[-170, -660], [170, -660]], 1.6, "#d7a24a", 0.9);
  g += `<path d="${smooth([[-120, -700], [-100, -740], [-70, -760], [-60, -735], [-86, -716], [-96, -680]])}" fill="#5a3a22" stroke="${INK}" stroke-width="3"/>`;
  g += `<path d="${poly([[-130, -700], [-80, -690], [-84, -676], [-134, -684]])}" fill="#c9a043" stroke="${INK}" stroke-width="2.4"/>`;
  // spear group: both hands on the shaft, pivot at the front hand
  const ang = spearAng;
  let sp = "";
  const o = 1420 - len, X = (v) => v + o; // shift the head of the spear so the tip lands at -len
  sp += `<path d="M60,-7 L${X(-1180)},-6 L${X(-1180)},6 L60,7Z" fill="#6b4a2a" stroke="${INK}" stroke-width="3"/>`;
  sp += line([[X(-1100), -2], [40, -2]], 1.4, "#9a7448", 0.8);
  for (let i = 0; i < 8; i++) sp += line([[X(-1000) + i * 110, -6], [X(-994) + i * 110, 6]], 1.2, INK, 0.5);
  // red tassel + collar + leaf blade
  sp += `<path d="${smooth([[X(-1166), -8], [X(-1140), -24], [X(-1100), -22], [X(-1080), -4], [X(-1100), 22], [X(-1140), 26]])}" fill="#a8302a" stroke="${INK}" stroke-width="2.6"/>`;
  for (let i = 0; i < 5; i++) sp += line([[X(-1156) + i * 14, -16 + (i % 2) * 6], [X(-1100) + i * 12, 22 - (i % 3) * 4]], 1.5, "#5a1612", 0.8);
  sp += `<rect x="${X(-1200)}" y="-12" width="34" height="24" fill="#c9a043" stroke="${INK}" stroke-width="2.4"/>`;
  sp += `<path d="${smooth([[X(-1200), -10], [X(-1260), -26], [X(-1340), -20], [X(-1420), 0], [X(-1340), 20], [X(-1260), 26], [X(-1200), 10]])}" fill="#9aa0a0" stroke="${INK}" stroke-width="3"/>`;
  sp += line([[X(-1210), 0], [X(-1400), 0]], 1.6, INK, 0.7) + `<path d="${poly([[X(-1260), -16], [X(-1380), -4], [X(-1300), -2]])}" fill="#e4e8e6" opacity="0.85"/>`;
  // hands gripping
  const handG = (hx) => `<path d="${smooth([[hx - 30, -26], [hx + 26, -30], [hx + 34, 0], [hx + 26, 28], [hx - 30, 26], [hx - 38, 0]])}" fill="${skin}" stroke="${INK}" stroke-width="3.4"/>` + [0, 1, 2].map((i) => line([[hx - 18 + i * 14, 18], [hx - 16 + i * 14, 28]], 2, INK, 0.8)).join("") + line([[hx - 26, -14], [hx + 20, -18]], 1.8, INK, 0.6);
  sp += handG(0) + handG(-320);
  // arms as outlined tubes (ink brush under a skin brush with the same seed); gold bracelet at the wrist
  const limb = (pts, w, sd) => brush(pts, { w: w + 4.5, taper: [0, 0], jit: 0.06, seed: sd, color: INK }) + brush(pts, { w, taper: [0, 0], jit: 0.06, seed: sd, color: skin });
  const cuff = (p, a) => `<g transform="translate(${p[0]},${p[1]}) rotate(${a})"><rect x="-10" y="-30" width="22" height="60" rx="6" fill="#c9a043" stroke="${INK}" stroke-width="2.6"/></g>`;
  // rear arm: shoulder behind the chest down to the rear hand (spear origin = -60,-880)
  g += limb([[110, -1270], [150, -1050], [-40, -890]], 54, 330) + cuff([-10, -900], 20);
  g += `<g transform="translate(-60,-880) rotate(${ang})"><g id="spear">${sp}</g></g>`;
  // front arm: near shoulder to the front hand (-380,-880)
  const ra = (ang * Math.PI) / 180, fh = [-60 - 320 * Math.cos(ra), -880 - 320 * Math.sin(ra)];
  g += limb([[-150, -1280], [-250 + (fh[0] + 380) * 0.4, -1040 + (fh[1] + 880) * 0.5], [fh[0] + 30, fh[1] - 10]], 58, 331) + cuff([fh[0] + 58, fh[1] - 20], -30);
  g += line([[-200, -1150], [-240, -1060]], 2.2, INK, 0.5);
  return `<g transform="translate(${x},${y}) scale(${s})"><g id="${id}" filter="url(#wob2)">${g}</g></g>`;
}

// ==================== COMPOSITION C: close-up of kamu over a blurred, dimmed gate ====================
export function phone(x, y, ang = -8, { glow = true, id = "phone" } = {}) {
  // ringing phone held up, screen to camera: low battery + vibration marks (#<id>_vib)
  let s = `<g transform="translate(${x},${y}) rotate(${ang})"><g id="${id}">`;
  if (glow) s += `<circle r="260" fill="url(#phGlow)"/>`;
  s += `<rect x="-62" y="-122" width="124" height="244" rx="18" fill="#1e1d1c" stroke="${INK}" stroke-width="4"/>`;
  s += `<rect x="-52" y="-108" width="104" height="216" rx="10" fill="#eaf6ff"/>`;
  s += `<rect x="-52" y="-108" width="104" height="216" rx="10" fill="url(#phScr)"/>`;
  // battery 1%
  s += `<rect x="-30" y="-74" width="56" height="28" rx="5" fill="none" stroke="#c4302a" stroke-width="4"/><rect x="26" y="-66" width="6" height="12" fill="#c4302a"/><rect x="-26" y="-70" width="5" height="20" fill="#c4302a"/>`;
  s += `<text x="0" y="-8" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="34" fill="#c4302a">1%</text>`;
  // incoming call: green / red buttons + caller bars
  s += `<rect x="-34" y="14" width="68" height="8" rx="4" fill="#7a8a96"/><rect x="-24" y="30" width="48" height="6" rx="3" fill="#a8b4bd"/>`;
  s += `<circle cx="-24" cy="78" r="14" fill="#3f9a4a" stroke="${INK}" stroke-width="2"/><circle cx="24" cy="78" r="14" fill="#c4302a" stroke="${INK}" stroke-width="2"/>`;
  s += `<g id="${id}_vib">`;
  for (const sg of [-1, 1]) for (let k = 0; k < 2; k++) s += `<path d="M${sg * (84 + k * 22)},-40 Q${sg * (96 + k * 22)},0 ${sg * (84 + k * 22)},40" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  s += `</g></g></g>`;
  return s;
}

export function sceneClose({ kamuSvg = "", extra = "", pfx = "c", dim = 0.25 } = {}) {
  const bg = sceneGate({ pfx });
  return `<radialGradient id="phGlow"><stop offset="0" stop-color="#e9f6ff" stop-opacity="0.75"/><stop offset="1" stop-color="#e9f6ff" stop-opacity="0"/></radialGradient>
<linearGradient id="phScr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0.9"/><stop offset="1" stop-color="#cfe6f5" stop-opacity="0.3"/></linearGradient>
<g filter="url(#blur6)"><g transform="translate(-860,-640) scale(1.85)">${bg}</g></g><rect width="1920" height="1080" fill="#1a140e" opacity="${dim}"/>${kamuSvg}${extra}`;
}
