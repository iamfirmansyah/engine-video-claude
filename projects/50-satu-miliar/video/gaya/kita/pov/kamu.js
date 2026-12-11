// "kamu": the white egg-head character. One parametric component used in every shot.
// Local coords: feet on y=0, standing height ~1000. Returns an SVG <g> string.
// Animatable groups (pivot at their own 0,0 => GSAP svgOrigin:"0 0"):
//   #<id>_body (breathing, pivot hips) > #<id>_head (pivot neck top) > #<id>_lid0/_lid1 (blink, scaleY) , #<id>_pup (pupils)
//   #<id>_armF / #<id>_armB (arms, pivot shoulder)
import { INK, rng, smooth, brush, line, blob, hatch } from "./ink.js";

const C = {
  skin: "#f3efe6", skinSh: "#d8d1c2", shirt: "#8e8c84", shirtSh: "#74726b", jeans: "#5e7182", jeansSh: "#4b5b6b",
  mud: "#6b5236", shoe: "#3a3734", sole: "#e6e0d2", bag: "#9c8f9a",
};
let P = ""; // id prefix of the instance being drawn (clip ids must be unique per document)

function tube(pts, widths, n = 8) {
  const Q = [];
  for (let i = 0; i < pts.length - 1; i++)
    for (let k = 0; k < n; k++) {
      const t = k / n;
      Q.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t, widths[i] + (widths[i + 1] - widths[i]) * t]);
    }
  Q.push([...pts[pts.length - 1], widths[widths.length - 1]]);
  const L = [], R = [];
  Q.forEach((p, i) => {
    const a = Q[Math.max(0, i - 1)], b = Q[Math.min(Q.length - 1, i + 1)];
    let nx = -(b[1] - a[1]), ny = b[0] - a[0];
    const l = Math.hypot(nx, ny) || 1;
    nx /= l; ny /= l;
    L.push([p[0] + nx * p[2], p[1] + ny * p[2]]);
    R.push([p[0] - nx * p[2], p[1] - ny * p[2]]);
  });
  return [...L, ...R.reverse()];
}
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const pts2 = (a) => a.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

function finger(a, b, c) {
  const d = smooth([a, b, c], false);
  return `<path d="${d}" stroke="${INK}" stroke-width="13" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${C.skin}" stroke-width="7" stroke-linecap="round" fill="none"/>`;
}
function hand(at, ang, kind, seed) {
  // drawn around 0,0, fingers point along +x, then rotated
  const r = rng(seed);
  let s = "";
  if (kind === "open") {
    [[-40, 15], [-13, 21], [12, 21], [36, 17]].forEach(([a, len]) => {
      const rad = (a * Math.PI) / 180, tip = [12 + Math.cos(rad) * (14 + len), Math.sin(rad) * (14 + len)];
      s += finger([8, Math.sin(rad) * 6], lerp([8, Math.sin(rad) * 4], tip, 0.55), tip);
    });
    s += finger([2, 12], [8, 28], [17, 36]);
    s += `<path d="${smooth(blob(6, 2, 17, 15, seed, 8, 0.08))}" fill="${C.skin}" stroke="${INK}" stroke-width="3.5"/>`;
    s += line([[0, -4], [6, 4]], 1.6, INK, 0.6);
  } else {
    s += `<path d="${smooth(blob(8, 0, 21, 18, seed, 9, 0.1))}" fill="${C.skin}" stroke="${INK}" stroke-width="3.5"/>`;
    for (let i = 0; i < 3; i++) s += line([[17 + r() * 2, -9 + i * 8], [25, -7 + i * 8]], 2.2);
    s += line([[-4, -12], [10, -16], [20, -12]], 2.4);
  }
  return `<g transform="translate(${at[0].toFixed(1)},${at[1].toFixed(1)}) rotate(${ang})">${s}</g>`;
}

function sleeve(sh, el, seed, shade) {
  const end = lerp(sh, el, 0.5);
  const q = tube([add(sh, [0, 0]), end], [31, 25]);
  const r = rng(seed);
  let s = `<path d="${smooth(q)}" fill="${shade ? C.shirtSh : C.shirt}" stroke="${INK}" stroke-width="4"/>`;
  s += line([lerp(sh, end, 0.45), add(lerp(sh, end, 0.75), [r() * 8 - 4, 6])], 1.8, INK, 0.6);
  return s;
}

function arm(id, sh, el, wr, handAng, handKind, seed, shade) {
  return `<g id="${id}">${brush([sh, el, wr], { w: 6.2, taper: [0.02, 0.06], jit: 0.18, seed })}${hand(wr, handAng, handKind, seed + 3)}${sleeve(sh, el, seed + 1, shade)}</g>`;
}

function leg(hip, knee, ankle, footDir, seed) {
  const r = rng(seed);
  const q = tube([hip, knee, ankle], [34, 26, 23]);
  const cid = `${P}lg${seed}`;
  const bx = [Math.min(hip[0], knee[0], ankle[0]) - 50, Math.min(hip[1], knee[1], ankle[1]) - 50];
  const bb = [bx[0], bx[1], Math.max(hip[0], knee[0], ankle[0]) + 50 - bx[0], Math.max(hip[1], knee[1], ankle[1]) + 50 - bx[1]];
  let s = `<clipPath id="${cid}"><path d="${smooth(q)}"/></clipPath><path d="${smooth(q)}" fill="${C.jeans}"/>`;
  s += `<g clip-path="url(#${cid})">`;
  s += `<path d="${smooth([add(hip, [16, -10]), add(knee, [16, 0]), add(ankle, [14, 0])], false)}" stroke="${C.jeansSh}" stroke-width="24" fill="none" opacity="0.8"/>`;
  for (let i = 0; i < 4; i++) {
    const p = lerp(knee, ankle, 0.35 + r() * 0.6);
    s += `<path d="${smooth(blob(p[0] + (r() - 0.5) * 20, p[1], 10 + r() * 14, 7 + r() * 9, seed + i, 8, 0.3))}" fill="${C.mud}" opacity="0.7"/>`;
  }
  s += `</g>`;
  s += hatch(cid, [knee[0], bb[1], bb[2], bb[3]], { gap: 8, sw: 1.3, op: 0.3, seed });
  s += `<path d="${smooth(blob(knee[0], knee[1], 14, 10, seed + 9, 9, 0.35))}" fill="#d9d3c5" stroke="${INK}" stroke-width="2.2"/>`;
  for (let i = 0; i < 3; i++) s += line([add(knee, [-13 + i * 10, -13]), add(knee, [-9 + i * 10, -21])], 1.6, "#e8e4da");
  s += line([lerp(hip, knee, 0.55), add(lerp(hip, knee, 0.6), [16, 6])], 2, INK, 0.7);
  s += line([lerp(knee, ankle, 0.25), add(lerp(knee, ankle, 0.3), [-14, 4])], 2, INK, 0.7);
  s += `<path d="${smooth(q)}" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>`;
  // sneaker
  const fd = footDir, toe = add(ankle, [fd[0] * 62, fd[1] * 62]), mid = lerp(ankle, toe, 0.45);
  const shoe = [add(ankle, [-fd[0] * 22 - 4, -14]), add(ankle, [4, -24]), add(mid, [0, -22]), add(toe, [0, -8]), add(toe, [4, 8]), add(mid, [0, 16]), add(ankle, [-fd[0] * 24, 14])];
  s += `<path d="${smooth(shoe)}" fill="${C.shoe}" stroke="${INK}" stroke-width="4"/>`;
  s += line([add(ankle, [-fd[0] * 22, 10]), add(mid, [0, 13]), add(toe, [2, 6])], 6, C.sole);
  s += line([add(ankle, [-fd[0] * 22, 15]), add(mid, [0, 18]), add(toe, [5, 9])], 2.4);
  for (let i = 0; i < 3; i++) s += line([add(lerp(ankle, mid, 0.3 + i * 0.25), [0, -18]), add(lerp(ankle, mid, 0.35 + i * 0.25), [0, -10])], 2, "#cfc9bb");
  return s;
}

function eggPts(cy, rx, ry, n = 32) {
  const e = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, s = Math.sin(a);
    e.push([Math.cos(a) * rx * (1 - 0.14 * s), cy + s * ry]);
  }
  return e;
}

function hair(cy, rx, ry, r, seed, sweep) {
  // flame-like tufts swept toward `sweep` (+1 right / -1 left), crown from left temple to right temple
  const N = 11, at = (t, k) => { const a = Math.PI * (1.0 + t); return [Math.cos(a) * rx * 1.14 * k, cy + Math.sin(a) * ry * k]; };
  let d = "";
  const v0 = at(0, 0.96);
  d = `M${v0[0].toFixed(1)},${v0[1].toFixed(1)}`;
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N, tm = (t0 + t1) / 2 + (r() - 0.5) * 0.02;
    const mid = Math.sin(tm * Math.PI);
    const len = 1.12 + mid * (0.22 + r() * 0.2) + (i === 0 || i === N - 1 ? 0.06 : 0);
    const tip = at(tm, len);
    tip[0] += sweep * (24 + r() * 26) * mid + (r() - 0.5) * 10;
    const va = at(t1, 0.97 + r() * 0.04);
    const c1 = lerp(at(t0, 1.0), tip, 0.55), c2 = lerp(va, tip, 0.5);
    c1[0] -= sweep * 10; c2[0] += sweep * 6;
    d += `Q${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${tip[0].toFixed(1)},${tip[1].toFixed(1)}Q${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${va[0].toFixed(1)},${va[1].toFixed(1)}`;
  }
  // side tuft over the near temple, then jagged fringe back across the forehead
  const fr = [];
  for (let i = 12; i >= 0; i--) {
    const t = i / 12, x = (-0.97 + t * 1.94) * rx * 1.06;
    const y = cy - ry * 0.44 - Math.cos((t - 0.5) * Math.PI) * 10 + (i % 2 ? 30 + r() * 26 : -2 + r() * 6);
    fr.push([x + (i % 2 ? sweep * 8 : 0), y]);
  }
  d += "L" + fr.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join("L") + "Z";
  let s = `<path d="${d}" fill="${INK}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  // loose strands + sheen
  for (let i = 0; i < 4; i++) {
    const p = at(0.2 + i * 0.2, 1.05);
    s += brush([p, add(p, [sweep * 26, -40 - r() * 20]), add(p, [sweep * (40 + r() * 20), -56 - r() * 26])], { w: 3, taper: [0.1, 0.8], seed: seed + 70 + i });
  }
  for (let i = 0; i < 7; i++) {
    const p = at(0.25 + i * 0.075, 1.02 + r() * 0.08);
    s += line([p, add(p, [sweep * 14, -16 - r() * 10])], 1.5, "#6b665e", 0.9);
  }
  return s;
}

function head(o, seed) {
  const r = rng(seed);
  const cy = -140, rx = 100, ry = 130, fx = o.face ?? 0.25;
  const egg = eggPts(cy, rx, ry);
  const hid = `${P}hd`;
  let s = `<clipPath id="${hid}"><path d="${smooth(egg)}"/></clipPath>`;
  // ear on the far side (behind the head outline)
  const ex = -rx * 0.95;
  s += `<path d="${smooth([[ex + 10, cy - 14], [ex - 14, cy - 8], [ex - 17, cy + 18], [ex + 6, cy + 28]], false)}" fill="${C.skin}" stroke="${INK}" stroke-width="3.5"/>`;
  s += line([[ex - 5, cy + 2], [ex - 9, cy + 12], [ex - 2, cy + 17]], 2);
  s += `<path d="${smooth(egg)}" fill="${C.skin}"/>`;
  // form shading: far side + under the jaw, light hatching only on the shadow side
  s += `<g clip-path="url(#${hid})"><ellipse cx="${-rx * 1.0}" cy="${cy + 25}" rx="${rx * 0.5}" ry="${ry * 1.1}" fill="${C.skinSh}" opacity="0.75"/>`;
  s += `<ellipse cx="${rx * 0.1}" cy="${cy + ry * 1.08}" rx="${rx}" ry="${ry * 0.26}" fill="${C.skinSh}" opacity="0.6"/></g>`;
  s += hatch(hid, [-rx * 1.1, cy - 30, rx * 0.5, ry * 1.4], { angle: -62, gap: 7, sw: 1.2, op: 0.3, seed });
  // stubble: fine dots on jaw + upper lip
  const mx = fx * 36, my = cy + 74;
  for (let i = 0; i < 150; i++) {
    const a = Math.PI * (0.12 + r() * 0.76), rr = 0.5 + r() * 0.47;
    const x = Math.cos(a) * rx * rr * 0.9 + fx * 16, y = cy + 20 + Math.sin(a) * ry * rr * 0.86;
    if (y < cy + ry * 0.3) continue;
    if (Math.abs(x - mx) < 26 && Math.abs(y - my) < 16) continue;
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(0.8 + r() * 0.9).toFixed(1)}" fill="${INK}" opacity="${(0.35 + r() * 0.4).toFixed(2)}"/>`;
  }
  // outline: thick-thin ink
  s += brush([...egg.slice(-5), ...egg, ...egg.slice(0, 3)], { w: 3.6, taper: [0.03, 0.03], jit: 0.5, seed: seed + 1 });
  // eyes
  const eyeR = o.eyeR ?? 31, ey = cy - 6, exs = [-40 + fx * 28, 37 + fx * 28];
  const pup = o.pupil ?? [0, 0], pr = o.pupilR ?? 6.5;
  exs.forEach((x, i) => {
    const rr = eyeR * (i === 0 ? 0.93 : 1.05);
    s += `<path d="${smooth([[x - rr * 0.9, ey + rr * 0.75], [x, ey + rr * 1.38], [x + rr * 0.95, ey + rr * 0.72]], false)}" stroke="${C.bag}" stroke-width="8" fill="none" opacity="0.5" stroke-linecap="round"/>`;
    s += line([[x - rr * 0.72, ey + rr * 1.06], [x, ey + rr * 1.4], [x + rr * 0.78, ey + rr * 1.0]], 1.8, INK, 0.85);
    s += `<ellipse cx="${x}" cy="${ey}" rx="${rr}" ry="${rr * 1.07}" fill="#fcfbf7"/>`;
    s += brush(circ(x, ey, rr, rr * 1.07), { w: 2.7, taper: [0.03, 0.03], jit: 0.5, seed: seed + 10 + i });
  });
  s += `<g id="${o.id}_pup">`;
  exs.forEach((x) => (s += `<circle cx="${x + pup[0]}" cy="${ey + pup[1]}" r="${pr}" fill="${INK}"/><circle cx="${x + pup[0] - pr * 0.35}" cy="${ey + pup[1] - pr * 0.42}" r="${(pr * 0.28).toFixed(1)}" fill="#fff"/>`));
  s += `</g>`;
  exs.forEach((x, i) => {
    const rr = eyeR * (i === 0 ? 0.93 : 1.05);
    s += `<g transform="translate(${x},${(ey - rr * 1.1).toFixed(1)})"><g id="${o.id}_lid${i}" transform="scale(1,${o.lid ?? 0.001})"><path d="M${-rr - 3},2 A${rr + 3},${rr * 0.5} 0 0 1 ${rr + 3},2 L${rr + 3},${rr * 2.2} A${rr + 3},${rr * 0.4} 0 0 1 ${-rr - 3},${rr * 2.2}Z" fill="${C.skin}" stroke="${INK}" stroke-width="3"/></g></g>`;
  });
  // brows
  const bw = o.brows ?? "worried";
  exs.forEach((x, i) => {
    const sgn = i === 0 ? -1 : 1, by = ey - eyeR * 1.4, up = bw === "up" ? -12 : 0;
    const iy = by + up + (bw === "worried" ? -14 : bw === "angry" ? 10 : -4), oy = by + up + (bw === "worried" ? 8 : bw === "angry" ? -8 : -2);
    s += brush([[x - sgn * 18, iy], [x + sgn * 4, (iy + oy) / 2 - 6], [x + sgn * 26, oy]], { w: 4.6, taper: [0.3, 0.45], seed: seed + 20 + i });
  });
  // nose
  const nx = fx * 42 + 4;
  s += line([[nx - 2, ey + 24], [nx + 8, ey + 42], [nx - 3, ey + 48]], 2.6);
  // mouth
  const m = o.mouth ?? "o";
  if (m === "o") {
    s += `<path d="${smooth(blob(mx, my, 12, 16, seed + 5, 8, 0.08))}" fill="#3a2320" stroke="${INK}" stroke-width="3"/><ellipse cx="${mx + 1}" cy="${my + 8}" rx="6" ry="4" fill="#a5524a"/>`;
  } else if (m === "scream") {
    s += `<path d="${smooth([[mx - 22, my - 2], [mx, my - 12], [mx + 22, my - 4], [mx + 17, my + 28], [mx, my + 38], [mx - 17, my + 28]])}" fill="#3a2320" stroke="${INK}" stroke-width="3.5"/>`;
    s += `<path d="M${mx - 17},${my - 3} Q${mx},${my - 13} ${mx + 17},${my - 4} L${mx + 14},${my + 3} Q${mx},${my - 4} ${mx - 14},${my + 4}Z" fill="#f6f3ea"/><ellipse cx="${mx + 1}" cy="${my + 27}" rx="10" ry="6" fill="#a5524a"/>`;
  } else if (m === "grimace") {
    s += `<path d="${smooth([[mx - 28, my], [mx, my - 7], [mx + 28, my - 2], [mx + 24, my + 13], [mx, my + 15], [mx - 24, my + 12]])}" fill="#f6f3ea" stroke="${INK}" stroke-width="3.5"/>`;
    s += line([[mx - 24, my + 5], [mx, my + 3], [mx + 25, my + 6]], 2);
    for (let i = -2; i <= 2; i++) s += line([[mx + i * 9.5, my - 4], [mx + i * 9.5 + 1, my + 13]], 1.5);
  } else {
    s += brush([[mx - 20, my + 4], [mx - 4, my + 8], [mx + 13, my + 1], [mx + 22, my - 7]], { w: 3.1, taper: [0.2, 0.3], seed: seed + 6 });
    s += line([[mx + 20, my - 2], [mx + 25, my + 4]], 2);
  }
  // sweat
  for (let i = 0; i < (o.sweat ?? 0); i++) {
    const x = (i % 2 ? 1 : -1) * rx * 0.86 + (i > 1 ? 14 : 0), y = cy - 36 + i * 28;
    s += `<path d="M${x},${y - 18} C${x + 9},${y - 4} ${x + 10},${y + 8} ${x},${y + 9} C${x - 10},${y + 8} ${x - 9},${y - 4} ${x},${y - 18}Z" fill="#cfe3ea" stroke="${INK}" stroke-width="2.6"/><circle cx="${x - 3}" cy="${y + 1}" r="2.4" fill="#fff"/>`;
  }
  s += hair(cy, rx, ry, r, seed, o.sweep ?? 1);
  return s;
}
function circ(cx, cy, rx, ry) {
  const p = [];
  for (let i = 0; i <= 18; i++) {
    const a = (i / 18) * Math.PI * 2 - 1.2;
    p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
  }
  return p;
}

function torso(J, seed) {
  const r = rng(seed);
  const { shL, shR, hipL, hipR } = J;
  const nk = lerp(shL, shR, 0.5);
  const dn = [nk[0] - (shL[1] - shR[1]) * 0, 0]; // unused hook for future lean
  const sl = add(lerp(shL, nk, 0.62), [0, -10]), sr = add(lerp(nk, shR, 0.38), [0, -10]);
  const body = [
    add(shL, [-4, 6]), add(lerp(shL, sl, 0.5), [0, -9]), sl, add(nk, [0, 12]), sr, add(lerp(sr, shR, 0.5), [0, -9]), add(shR, [4, 6]),
    add(lerp(shR, hipR, 0.3), [-6, 0]), add(lerp(shR, hipR, 0.68), [-4, 0]), add(hipR, [8, 4]),
    add(lerp(hipR, hipL, 0.5), [0, 12]), add(hipL, [-8, 4]),
    add(lerp(shL, hipL, 0.68), [4, 0]), add(lerp(shL, hipL, 0.3), [6, 0]),
  ];
  const id = `${P}ts`;
  let s = `<clipPath id="${id}"><path d="${smooth(body)}"/></clipPath><path d="${smooth(body)}" fill="${C.shirt}"/>`;
  s += `<g clip-path="url(#${id})">`;
  // soft shadow side (right) + under-chest fold
  s += `<path d="${smooth([add(lerp(shR, nk, 0.2), [0, 0]), add(shR, [30, 0]), add(hipR, [30, 20]), add(lerp(hipR, hipL, 0.35), [0, 30]), add(lerp(lerp(shR, hipR, 0.55), lerp(shL, hipL, 0.55), 0.3), [0, 0])])}" fill="${C.shirtSh}" opacity="0.55"/>`;
  for (let i = 0; i < 5; i++) {
    const p = lerp(lerp(shL, shR, r()), lerp(hipL, hipR, r()), 0.25 + r() * 0.65);
    s += `<path d="${smooth(blob(p[0], p[1], 7 + r() * 13, 5 + r() * 8, seed + 30 + i, 8, 0.35))}" fill="#6d5f4c" opacity="${(0.25 + r() * 0.25).toFixed(2)}"/>`;
  }
  s += `</g>`;
  s += hatch(id, [lerp(shL, shR, 0.78)[0], Math.min(shL[1], shR[1]), 400, Math.abs(hipR[1] - shR[1]) + 40], { gap: 8, sw: 1.3, op: 0.28, seed: seed + 1 });
  for (let i = 0; i < 4; i++) {
    const p = lerp(lerp(shL, hipL, 0.35 + i * 0.14), lerp(shR, hipR, 0.35 + i * 0.14), 0.2 + r() * 0.5);
    s += line([p, add(p, [16 + r() * 14, 7 - r() * 14])], 1.8, INK, 0.6);
  }
  s += `<path d="${smooth(body)}" fill="none" stroke="${INK}" stroke-width="4.3" stroke-linejoin="round"/>`;
  s += line([add(sl, [4, 4]), add(nk, [0, 16]), add(sr, [-4, 4])], 2.6);
  // torn hem
  const hl = add(hipL, [-8, 4]), hr = add(hipR, [8, 4]);
  const hem = [];
  for (let i = 0; i <= 9; i++) hem.push(add(lerp(hl, hr, i / 9), [0, (i % 2 ? 12 : 3) + r() * 6 + (i === 4 || i === 5 ? 8 : 0)]));
  s += `<polyline points="${pts2(hem)}" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  return s;
}

/**
 * kamu(o): o = {id, x, y, s, flip, pose, face, eyeR, pupil, pupilR, brows, mouth, sweat, lid, sweep}
 */
export function kamu(o) {
  P = o.id + "_";
  const J = { ...o.pose, ...(o.over || {}) };
  const seed = o.seed ?? 11;
  const nk = lerp(J.shL, J.shR, 0.5);
  const neckTop = add(nk, J.neck ?? [0, -32]);
  const hipC = lerp(J.hipL, J.hipR, 0.5);
  const back = J.backArm ?? "L", front = back === "L" ? "R" : "L";
  const A = { L: [J.shL, J.elL, J.wrL, J.handL ?? 0, J.handKindL ?? "open"], R: [J.shR, J.elR, J.wrR, J.handR ?? 0, J.handKindR ?? "open"] };
  const loc = (p) => sub(p, hipC);
  const armStr = (k, idn) => {
    const [sh, el, wr, ha, hk] = A[k];
    const pv = loc(sh);
    return `<g transform="translate(${pv[0].toFixed(1)},${pv[1].toFixed(1)})"><g id="${o.id}_${idn}">${arm(o.id + "_" + idn + "a", [0, 0], sub(el, sh), sub(wr, sh), ha, hk, seed + (k === "L" ? 5 : 7), idn === "armB")}</g></g>`;
  };
  const legs = (J.noLegs ? "" : leg(loc(J.hipL), loc(J.kneeL), loc(J.ankleL), J.footL ?? [-0.9, 0.1], seed + 50) + leg(loc(J.hipR), loc(J.kneeR), loc(J.ankleR), J.footR ?? [0.9, 0.1], seed + 60));
  const JL = { shL: loc(J.shL), shR: loc(J.shR), hipL: loc(J.hipL), hipR: loc(J.hipR) };
  const nt = loc(neckTop), nb = loc(nk);
  const neck = `<path d="${smooth(tube([add(nb, [0, 14]), add(nt, [0, -6])], [14, 13]))}" fill="${C.skin}" stroke="${INK}" stroke-width="3.6"/>` +
    `<path d="${smooth(tube([add(nb, [3, 14]), add(nt, [3, 0])], [6, 5]))}" fill="${C.skinSh}" opacity="0.7"/>`;
  const headG = `<g transform="translate(${nt[0].toFixed(1)},${nt[1].toFixed(1)})"><g id="${o.id}_head" transform="rotate(${J.tilt ?? 0})"><g transform="scale(${o.hs ?? 1.12})">${head(o, seed + 100)}</g></g></g>`;
  const inner = `${armStr(back, "armB")}${J.legsFront ? "" : legs}<g id="${o.id}_body">${torso(JL, seed + 200)}${neck}${headG}${armStr(front, "armF")}</g>${J.legsFront ? legs : ""}${o.extra || ""}`;
  const sc = o.s ?? 1;
  return `<g transform="translate(${o.x},${o.y}) scale(${o.flip ? -sc : sc},${sc}) translate(${hipC[0]},${hipC[1]})" filter="url(#wob2)">${inner}</g>`;
}

export const POSES = {
  stand: {
    shL: [-66, -668], shR: [66, -668], hipL: [-44, -432], hipR: [44, -432],
    elL: [-96, -522], wrL: [-92, -388], handL: 100, handKindL: "grip",
    elR: [104, -530], wrR: [136, -402], handR: 70, handKindR: "open",
    kneeL: [-48, -228], ankleL: [-56, -40], kneeR: [50, -226], ankleR: [64, -40], footL: [-0.95, 0.05], footR: [0.95, 0.1],
  },
  // looking around, small in the wide shot
  look: {
    shL: [-66, -668], shR: [66, -668], hipL: [-44, -432], hipR: [44, -432],
    elL: [-118, -540], wrL: [-150, -420], handL: 120, handKindL: "open",
    elR: [116, -548], wrR: [160, -430], handR: 60, handKindR: "open",
    kneeL: [-52, -228], ankleL: [-74, -40], kneeR: [54, -226], ankleR: [80, -40], footL: [-0.95, 0.05], footR: [0.95, 0.1], tilt: 8,
  },
  // sitting on the ground, leaning back on the left hand, right hand raised to fend off
  sit: {
    shL: [-140, -468], shR: [-14, -492], hipL: [-60, -70], hipR: [40, -60],
    elL: [-222, -270], wrL: [-252, -40], handL: 100, handKindL: "open",
    elR: [80, -480], wrR: [168, -560], handR: -40, handKindR: "open",
    kneeL: [150, -270], ankleL: [290, -40], kneeR: [228, -250], ankleR: [368, -40], footL: [0.95, 0.15], footR: [0.95, 0.1],
    legsFront: true, backArm: "L", tilt: -14, neck: [8, -32],
  },
  // bust for close-ups
  bust: {
    shL: [-132, -662], shR: [132, -662], hipL: [-104, -300], hipR: [104, -300],
    elL: [-176, -430], wrL: [-160, -270], handL: 90, handKindL: "grip",
    elR: [190, -440], wrR: [184, -284], handR: 90, handKindR: "grip",
    kneeL: [-70, 0], ankleL: [-70, 200], kneeR: [70, 0], ankleR: [70, 200], noLegs: true, neck: [0, -20],
  },
};
