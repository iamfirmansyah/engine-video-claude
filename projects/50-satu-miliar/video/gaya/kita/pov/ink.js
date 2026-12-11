// Ink toolkit: seeded noise, smooth paths, tapered brush strokes, hatching, shared SVG defs.
// Everything returns SVG strings; no DOM. Seeded so builds are deterministic.

export const INK = "#1d1a16";

export function rng(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (n) => Math.round(n * 10) / 10;

// Catmull-Rom sample of a polyline -> dense point list
export function spline(pts, closed = false, n = 10) {
  const P = closed ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  const out = [];
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      out.push([
        0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      ]);
    }
  }
  if (!closed) out.push(pts[pts.length - 1]);
  return out;
}

// smooth closed/open path "d" through points (Catmull-Rom -> cubic Bezier)
export function smooth(pts, closed = true) {
  const P = closed ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${f(P[1][0])},${f(P[1][1])}`;
  for (let i = 1; i < P.length - 2; i++) {
    const [p0, p1, p2, p3] = [P[i - 1], P[i], P[i + 1], P[i + 2]];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)},${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)},${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])},${f(p2[1])}`;
  }
  return d + (closed ? "Z" : "");
}

export const poly = (pts) => "M" + pts.map((p) => `${f(p[0])},${f(p[1])}`).join("L") + "Z";

// Tapered, slightly uneven ink stroke as a filled polygon.
// w = max half-width; taper = [start, end] fraction that thins to ~0; closed loops keep width.
export function brush(pts, { w = 4, closed = false, taper = [0.25, 0.3], seed = 1, jit = 0.3, color = INK, n = 8, op = 1 } = {}) {
  const S = spline(pts, closed, n);
  if (closed) S.push(S[0]);
  const r = rng(seed);
  const L = [], R = [];
  // low-frequency width noise
  const k1 = r() * 6, k2 = r() * 6;
  for (let i = 0; i < S.length; i++) {
    const a = S[Math.max(0, i - 1)], b = S[Math.min(S.length - 1, i + 1)];
    let nx = -(b[1] - a[1]), ny = b[0] - a[0];
    const len = Math.hypot(nx, ny) || 1;
    nx /= len; ny /= len;
    const t = i / (S.length - 1);
    let p = 1;
    if (!closed) {
      if (t < taper[0]) p = Math.pow(t / taper[0], 0.6);
      else if (t > 1 - taper[1]) p = Math.pow((1 - t) / taper[1], 0.6);
    }
    const ww = w * Math.max(0.12, p) * (1 - jit + jit * (0.5 + 0.5 * Math.sin(t * 9 + k1) * Math.cos(t * 4 + k2)) * 2);
    L.push([S[i][0] + nx * ww, S[i][1] + ny * ww]);
    R.push([S[i][0] - nx * ww, S[i][1] - ny * ww]);
  }
  return `<path d="${poly([...L, ...R.reverse()])}" fill="${color}"${op < 1 ? ` opacity="${op}"` : ""}/>`;
}

// plain smooth stroke (cheap, for many small marks)
export const line = (pts, w = 2, color = INK, op = 1) =>
  `<path d="${smooth(pts, false)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${op < 1 ? ` opacity="${op}"` : ""}/>`;

let HN = 0;
// hatching lines inside a clip path AND the rect [x,y,w,h]
export function hatch(clipId, [x, y, w, h], { angle = -35, gap = 9, sw = 1.6, color = INK, op = 0.55, seed = 3 } = {}) {
  const r = rng(seed);
  const a = (angle * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
  const cx = x + w / 2, cy = y + h / 2, R = Math.hypot(w, h) / 2 + 10;
  let s = "";
  for (let o = -R; o <= R; o += gap * (0.8 + r() * 0.4)) {
    const l0 = -R * (0.7 + r() * 0.3), l1 = R * (0.7 + r() * 0.3);
    const x0 = cx + ca * l0 - sa * o, y0 = cy + sa * l0 + ca * o, x1 = cx + ca * l1 - sa * o, y1 = cy + sa * l1 + ca * o;
    s += `M${f(x0)},${f(y0)}L${f(x1 + (r() - 0.5) * 3)},${f(y1 + (r() - 0.5) * 3)}`;
  }
  const rid = `${clipId}_h${seed}_${HN++}`;
  return `<clipPath id="${rid}"><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"/></clipPath><g clip-path="url(#${clipId})"><path d="${s}" clip-path="url(#${rid})" stroke="${color}" stroke-width="${sw}" opacity="${op}" fill="none" stroke-linecap="round"/></g>`;
}

// jittered polygon (for rocks, bricks, blobs)
export function blob(cx, cy, rx, ry, seed = 1, k = 9, amp = 0.18) {
  const r = rng(seed), pts = [];
  for (let i = 0; i < k; i++) {
    const a = (i / k) * Math.PI * 2, m = 1 - amp + r() * amp * 2;
    pts.push([cx + Math.cos(a) * rx * m, cy + Math.sin(a) * ry * m]);
  }
  return pts;
}

// Shared filters: wobbly ink edge, soft blur, paper grain.
export function defs(prefix = "") {
  return `
<filter id="${prefix}wob" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="4" result="n"/>
  <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G"/>
</filter>
<filter id="${prefix}wob2" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="9" result="n"/>
  <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G"/>
</filter>
<filter id="${prefix}paint" x="-60" y="-60" width="2040" height="1200" filterUnits="userSpaceOnUse">
  <feTurbulence type="fractalNoise" baseFrequency="0.006 0.011" numOctaves="4" seed="3" result="n1"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.0035 0.07" numOctaves="2" seed="8" result="n2"/>
  <feBlend in="n1" in2="n2" mode="multiply" result="n"/>
  <feColorMatrix in="n" type="matrix" values="0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0.33 0.33 0.33 0 0  0 0 0 0 1" result="g"/>
  <feComponentTransfer in="g" result="g2"><feFuncR type="linear" slope="1.5" intercept="0.62"/><feFuncG type="linear" slope="1.5" intercept="0.6"/><feFuncB type="linear" slope="1.5" intercept="0.55"/></feComponentTransfer>
  <feBlend in="SourceGraphic" in2="g2" mode="multiply" result="m"/>
  <feComposite in="m" in2="SourceGraphic" operator="in" result="p"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="4" result="w"/>
  <feDisplacementMap in="p" in2="w" scale="4" xChannelSelector="R" yChannelSelector="G"/>
</filter>
<filter id="${prefix}haze"><feGaussianBlur stdDeviation="2.2"/></filter>
<filter id="${prefix}blur6"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="${prefix}grain" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="2" result="g"/>
  <feColorMatrix in="g" type="matrix" values="0 0 0 0 0.35  0 0 0 0 0.3  0 0 0 0 0.24  0 0 0 -1.6 1.05"/>
</filter>
<filter id="${prefix}mottle" x="0" y="0" width="100%" height="100%">
  <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="4" seed="7" result="g"/>
  <feColorMatrix in="g" type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.2  0 0 0 0 0.12  0 0 0 -2.2 1.25"/>
</filter>`;
}
