/*
 * Full-body cartoon character rig (style A: thick ink outline, big head, expressive eyes).
 * Rig.person(opts) returns an SVG string; Rig.mount(containerSelector, opts) inserts it.
 * Local space: feet at (0,0), y up is negative. Angles in degrees: 0 = straight down,
 * 90 = pointing toward +x, 180 = straight up, -90 = toward -x.
 * Animatable parts (no transform attribute of their own, animate with
 * attr:{transform:"rotate(a x y)"} using the joint coords from Rig.joints(opts)):
 *   #id-all, #id-up (upper body, pivots at hip), #id-head, #id-armL, #id-armR,
 *   #id-legL, #id-legR, #id-eyes, #id-pup, #id-mouth
 * Deterministic: no randomness.
 */
(function () {
  const INK = "#17131c";
  const RAD = Math.PI / 180;
  const P = (x, y, len, d) => [+(x + Math.sin(d * RAD) * len).toFixed(1), +(y + Math.cos(d * RAD) * len).toFixed(1)];
  const line = (a, b, w, c) =>
    `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${INK}" stroke-width="${w + 15}" stroke-linecap="round"/>` +
    `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const circ = (x, y, r, fill, sw = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
  const ell = (x, y, rx, ry, fill, sw = 6, extra = "") => `<ellipse ${extra} cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
  const path = (d, fill, sw = 8, extra = "") => `<path ${extra} d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * f))));
    return "#" + ((1 << 24) | (c[0] << 16) | (c[1] << 8) | c[2]).toString(16).slice(1);
  }

  const DEF = {
    skin: "#dfa57b", shirt: "#eef0f4", jacket: null, pants: "#2b2f3d", shoes: "#1c1a20", hair: "#2a211d",
    hairStyle: "short", face: 0, headR: 92, hipY: -300, lean: 0,
    armL: [10, 10], armR: [-10, -10], legL: [6, 0], legR: [-6, 0],
    eyes: "normal", pupil: [0, 0], brows: "flat", mouth: "flat", tie: null, lanyard: false,
    hijab: null, cap: null, headphones: null, phone: null, blush: false, zombie: false, dim: 1, armBehind: [],
  };

  function joints(o) {
    o = Object.assign({}, DEF, o);
    const hip = [0, o.hipY];
    const sy = o.hipY - 250;
    return {
      hip, shoulderL: [-50, sy + 18], shoulderR: [50, sy + 18],
      hipL: [-24, o.hipY], hipR: [24, o.hipY], neck: [0, sy - 10], head: [o.face * 6, sy - 105],
    };
  }

  function hairPath(o, hx, hy, r) {
    const f = o.face, k = r / 150;
    const T = (x, y) => `${(hx + (x + f * 10) * k).toFixed(1)} ${(hy + y * k).toFixed(1)}`;
    if (o.hairStyle === "spiky")
      return `M${T(-148, -10)} C${T(-160, -110)} ${T(-130, -170)} ${T(-70, -180)} L${T(-50, -222)} L${T(-20, -182)} L${T(16, -230)} L${T(40, -180)} L${T(82, -214)} L${T(90, -160)} C${T(140, -140)} ${T(160, -90)} ${T(154, -30)} C${T(120, -70)} ${T(70, -80)} ${T(20, -74)} C${T(-30, -90)} ${T(-100, -80)} ${T(-148, -10)} Z`;
    if (o.hairStyle === "messy")
      return `M${T(-150, 10)} C${T(-170, -120)} ${T(-90, -175)} ${T(0, -170)} C${T(90, -175)} ${T(165, -120)} ${T(150, 0)} L${T(120, -40)} L${T(110, 10)} L${T(80, -60)} C${T(30, -80)} ${T(-40, -80)} ${T(-80, -50)} L${T(-100, 0)} L${T(-118, -36)} Z`;
    if (o.hairStyle === "bun")
      return `M${T(-150, 0)} C${T(-160, -130)} ${T(-80, -170)} ${T(0, -168)} C${T(80, -170)} ${T(160, -130)} ${T(150, 0)} C${T(110, -80)} ${T(-110, -80)} ${T(-150, 0)} Z M${T(-40, -170)} C${T(-50, -240)} ${T(50, -240)} ${T(40, -170)} Z`;
    if (o.hairStyle === "bald") return "";
    // short
    return `M${T(-150, -6)} C${T(-160, -130)} ${T(-80, -170)} ${T(0, -168)} C${T(80, -170)} ${T(160, -130)} ${T(150, -6)} C${T(120, -70)} ${T(60, -86)} ${T(0, -84)} C${T(-60, -86)} ${T(-120, -70)} ${T(-150, -6)} Z`;
  }

  function face(o, id, hx, hy, r) {
    const f = o.face, s = [];
    const ex = r * 0.36, ey = hy + r * 0.04, cx = hx + f * r * 0.22;
    const eyeL = [cx - ex, ey], eyeR = [cx + ex, ey];
    // brows
    const by = ey - r * 0.36, bw = r * 0.2;
    const bshape = { flat: [0, 0], worried: [-0.09, 0.09], angry: [0.09, -0.09], up: [-0.12, -0.12] }[o.brows] || [0, 0];
    [eyeL, eyeR].forEach((e, i) => {
      const dir = i === 0 ? 1 : -1; // inner end
      const inner = by + bshape[0] * r * (1), outer = by + bshape[1] * r;
      const x1 = e[0] - bw * dir, x2 = e[0] + bw * dir;
      s.push(`<path d="M${x1} ${outer} L${x2} ${inner}" stroke="${INK}" stroke-width="${r * 0.085}" stroke-linecap="round" fill="none"/>`);
    });
    // eyes
    s.push(`<g id="${id}-eyes">`);
    const pup = [], lids = [];
    [eyeL, eyeR].forEach((e) => {
      if (o.eyes === "dead" || o.eyes === "glow") {
        s.push(`<ellipse cx="${e[0]}" cy="${e[1]}" rx="${r * 0.3}" ry="${r * 0.27}" fill="${shade(o.skin, 0.6)}"/>`);
        s.push(ell(e[0], e[1], r * 0.23, r * 0.21, o.eyes === "glow" ? "#efffd8" : "#eef2e2", r * 0.05));
        if (o.eyes === "glow") s.push(`<circle cx="${e[0]}" cy="${e[1]}" r="${r * 0.42}" fill="#d8ffb0" opacity="0.35"/>`);
      } else if (o.eyes === "closed") {
        s.push(`<path d="M${e[0] - r * 0.18} ${e[1]} Q${e[0]} ${e[1] + r * 0.12} ${e[0] + r * 0.18} ${e[1]}" stroke="${INK}" stroke-width="${r * 0.07}" fill="none" stroke-linecap="round"/>`);
      } else {
        const wide = o.eyes === "wide";
        s.push(ell(e[0], e[1], r * (wide ? 0.25 : 0.2), r * (wide ? 0.29 : 0.23), "#fff", r * 0.06));
        pup.push(`<circle cx="${e[0] + o.pupil[0] * r * 0.09}" cy="${e[1] + o.pupil[1] * r * 0.09}" r="${r * (wide ? 0.075 : 0.095)}" fill="${INK}"/>`);
        if (o.eyes === "tired")
          lids.push(path(`M${e[0] - r * 0.22} ${e[1] - r * 0.02} C${e[0] - r * 0.18} ${e[1] - r * 0.3} ${e[0] + r * 0.18} ${e[1] - r * 0.3} ${e[0] + r * 0.22} ${e[1] - r * 0.02} Z`, shade(o.skin, 0.9), r * 0.05, `class="lid"`));
      }
    });
    s.push(`<g id="${id}-pup">${pup.join("")}</g>`);
    s.push(`<g id="${id}-lids">${lids.join("")}</g>`);
    s.push(`</g>`);
    // blush
    if (o.blush) {
      s.push(`<ellipse cx="${eyeL[0] - r * 0.05}" cy="${ey + r * 0.34}" rx="${r * 0.16}" ry="${r * 0.1}" fill="#e2877a" opacity="0.45"/>`);
      s.push(`<ellipse cx="${eyeR[0] + r * 0.05}" cy="${ey + r * 0.34}" rx="${r * 0.16}" ry="${r * 0.1}" fill="#e2877a" opacity="0.45"/>`);
    }
    // mouth
    const mx = cx, my = hy + r * 0.52, mw = r * 0.2;
    let md;
    if (o.mouth === "o") md = `M${mx - mw * 0.6} ${my} C${mx - mw * 0.6} ${my - mw} ${mx + mw * 0.6} ${my - mw} ${mx + mw * 0.6} ${my} C${mx + mw * 0.6} ${my + mw} ${mx - mw * 0.6} ${my + mw} ${mx - mw * 0.6} ${my} Z`;
    else if (o.mouth === "scream" || o.mouth === "teeth")
      // tall fear oval with drooping corners (not a grin)
      md = `M${mx - mw * 0.75} ${my - mw * 0.1} C${mx - mw * 0.8} ${my - mw * 1.0} ${mx + mw * 0.8} ${my - mw * 1.0} ${mx + mw * 0.75} ${my - mw * 0.1} C${mx + mw * 0.85} ${my + mw * 1.5} ${mx - mw * 0.85} ${my + mw * 1.5} ${mx - mw * 0.75} ${my - mw * 0.1} Z`;
    else if (o.mouth === "open" || o.mouth === "teeth") {
      const k = o.mouth === "open" ? 1 : 1.35;
      md = `M${mx - mw * k} ${my - mw * 0.3} C${mx - mw * 0.5 * k} ${my - mw * 0.6} ${mx + mw * 0.5 * k} ${my - mw * 0.6} ${mx + mw * k} ${my - mw * 0.3} C${mx + mw * k} ${my + mw * 1.2 * k} ${mx - mw * k} ${my + mw * 1.2 * k} ${mx - mw * k} ${my - mw * 0.3} Z`;
    } else if (o.mouth === "smile") md = `M${mx - mw} ${my - mw * 0.2} Q${mx} ${my + mw * 0.7} ${mx + mw} ${my - mw * 0.2}`;
    else if (o.mouth === "pressed") md = `M${mx - mw} ${my} Q${mx} ${my - mw * 0.25} ${mx + mw} ${my}`;
    else md = `M${mx - mw * 0.7} ${my} L${mx + mw * 0.7} ${my}`;
    const open = ["o", "open", "scream", "teeth"].includes(o.mouth);
    s.push(`<path id="${id}-mouth" d="${md}" fill="${open ? "#5a1a20" : "none"}" stroke="${INK}" stroke-width="${r * 0.075}" stroke-linejoin="round" stroke-linecap="round"/>`);
    if (o.mouth === "teeth") {
      s.push(`<path d="M${mx - mw * 0.62} ${my - mw * 0.25} C${mx - mw * 0.4} ${my - mw * 0.7} ${mx + mw * 0.4} ${my - mw * 0.7} ${mx + mw * 0.62} ${my - mw * 0.25} L${mx + mw * 0.5} ${my + mw * 0.05} L${mx - mw * 0.5} ${my + mw * 0.05} Z" fill="#e2d8b4"/>`);
      for (let i = -1; i <= 1; i++) s.push(`<line x1="${mx + i * mw * 0.3}" y1="${my - mw * 0.5}" x2="${mx + i * mw * 0.3}" y2="${my + mw * 0.05}" stroke="#a89a72" stroke-width="2"/>`);
      s.push(`<path d="M${mx - mw * 0.35} ${my + mw * 1.05} L${mx - mw * 0.2} ${my + mw * 0.8} L${mx - mw * 0.05} ${my + mw * 1.08} Z M${mx + mw * 0.1} ${my + mw * 1.08} L${mx + mw * 0.25} ${my + mw * 0.82} L${mx + mw * 0.4} ${my + mw * 1.02} Z" fill="#cfc4a0"/>`);
    }
    return s.join("");
  }

  // two-bone IK: put the hand centre on target t (local coords), bend = +1 / -1 picks the elbow side
  function ik(sh, t, bend) {
    const a = 120, b = 126;
    let dx = t[0] - sh[0], dy = t[1] - sh[1];
    let d = Math.hypot(dx, dy);
    const max = a + b - 2;
    if (d > max) { dx *= max / d; dy *= max / d; d = max; }
    d = Math.max(d, 30);
    const th = Math.atan2(dy, dx);
    const al = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))));
    const el = [+(sh[0] + a * Math.cos(th + bend * al)).toFixed(1), +(sh[1] + a * Math.sin(th + bend * al)).toFixed(1)];
    const hand = [+(sh[0] + dx).toFixed(1), +(sh[1] + dy).toFixed(1)];
    const k = 112 / 126;
    const wr = [+(el[0] + (hand[0] - el[0]) * k).toFixed(1), +(el[1] + (hand[1] - el[1]) * k).toFixed(1)];
    return { el, wr, hand };
  }

  function arm(o, id, side, sh) {
    const a = side === "L" ? o.armL : o.armR;
    const target = side === "L" ? o.ikL : o.ikR;
    const sleeve = o.jacket || o.shirt;
    let el, wr, hand;
    if (target) {
      ({ el, wr, hand } = ik(sh, target, (side === "L" ? o.bendL : o.bendR) || (side === "L" ? -1 : 1)));
    } else {
      el = P(sh[0], sh[1], 120, a[0]);
      wr = P(el[0], el[1], 112, a[1]);
      hand = P(wr[0], wr[1], 14, a[1]);
    }
    let s = line(sh, el, 36, sleeve) + line(el, wr, 32, sleeve);
    s += circ(hand[0], hand[1], 21, o.skin, 8);
    if (o.phone && o.phone.side === side) {
      const ph = o.phone, w = 46, h = 82;
      s += `<g transform="rotate(${ph.rot || 0} ${hand[0]} ${hand[1]})">` +
        `<rect x="${hand[0] - w / 2}" y="${hand[1] - h + 12}" width="${w}" height="${h}" rx="9" fill="#14161c" stroke="${INK}" stroke-width="7"/>` +
        `<rect id="${id}-screen" x="${hand[0] - w / 2 + 5}" y="${hand[1] - h + 17}" width="${w - 10}" height="${h - 10}" rx="5" fill="${ph.screen || "#9fd6ff"}"/>` +
        `</g>` + circ(hand[0] + 4, hand[1] + 4, 14, o.skin, 6);
    }
    return `<g id="${id}-arm${side}">${s}</g>`;
  }

  function leg(o, id, side, hp) {
    const a = side === "L" ? o.legL : o.legR;
    const kn = P(hp[0], hp[1], 145, a[0]);
    const an = P(kn[0], kn[1], 138, a[1]);
    const dir = o.face !== 0 ? o.face : side === "L" ? -0.4 : 0.4;
    const shoe = `M${an[0] - 22} ${an[1] - 10} C${an[0] - 24} ${an[1] + 18} ${an[0] + dir * 50} ${an[1] + 22} ${an[0] + dir * 46} ${an[1] + 2} C${an[0] + dir * 40} ${an[1] - 12} ${an[0] + 10} ${an[1] - 16} ${an[0] - 22} ${an[1] - 10} Z`;
    return `<g id="${id}-leg${side}">${line(hp, kn, 44, o.pants)}${line(kn, an, 40, o.pants)}${path(shoe, o.shoes, 8)}</g>`;
  }

  function person(opts) {
    const o = Object.assign({}, DEF, opts);
    if (o.zombie) {
      Object.assign(o, Object.assign({ skin: "#93b07f", eyes: "dead", mouth: "teeth", hairStyle: "messy", hair: "#2c2a22", shirt: "#cfc8b5", brows: "angry" }, opts));
    }
    const id = o.id;
    const J = joints(o);
    const sy = o.hipY - 250;
    const r = o.headR;
    const hx = J.head[0], hy = J.head[1];
    const torsoColor = o.shirt;
    // torso: shoulders -> hips
    const torso = `M-64 ${sy + 34} C-66 ${sy + 4} -44 ${sy - 4} -20 ${sy - 4} L20 ${sy - 4} C44 ${sy - 4} 66 ${sy + 4} 64 ${sy + 34} L54 ${o.hipY + 12} L-54 ${o.hipY + 12} Z`;
    const parts = [];
    parts.push(path(torso, torsoColor, 9));
    if (o.jacket) {
      parts.push(path(`M-64 ${sy + 34} C-66 ${sy + 4} -44 ${sy - 4} -20 ${sy - 4} L-6 ${o.hipY + 12} L-54 ${o.hipY + 12} Z`, o.jacket, 7));
      parts.push(path(`M64 ${sy + 34} C66 ${sy + 4} 44 ${sy - 4} 20 ${sy - 4} L6 ${o.hipY + 12} L54 ${o.hipY + 12} Z`, o.jacket, 7));
    }
    parts.push(`<path d="M40 ${sy + 30} L54 ${o.hipY + 12} L18 ${o.hipY + 12} Z" fill="#000" opacity="0.14"/>`);
    if (o.tie) parts.push(path(`M-9 ${sy + 2} L9 ${sy + 2} L13 ${sy + 120} L0 ${sy + 140} L-13 ${sy + 120} Z`, o.tie, 6));
    if (o.lanyard) {
      parts.push(`<path d="M-26 ${sy} L-12 ${sy + 110} M26 ${sy} L12 ${sy + 110}" stroke="#c7342b" stroke-width="6" fill="none"/>`);
      parts.push(path(`M-24 ${sy + 108} L24 ${sy + 108} L24 ${sy + 166} L-24 ${sy + 166} Z`, "#f4f1e8", 6));
      parts.push(`<rect x="-16" y="${sy + 118}" width="14" height="18" fill="#8ea6c0"/><rect x="2" y="${sy + 120}" width="16" height="5" fill="#2a2f36"/>`);
    }
    if (o.zombie) parts.push(`<path d="M-40 ${sy + 60} C-30 ${sy + 90} -36 ${sy + 120} -24 ${sy + 150} M30 ${sy + 140} C40 ${sy + 160} 34 ${sy + 190} 44 ${sy + 210}" stroke="#7d7260" stroke-width="10" fill="none" opacity="0.5"/>`);
    // neck + head
    const headParts = [];
    headParts.push(`<rect x="-20" y="${sy - 40}" width="40" height="46" fill="${shade(o.skin, 0.85)}" stroke="${INK}" stroke-width="7"/>`);
    if (o.hijab) {
      headParts.push(path(`M${hx - r - 18} ${hy + 10} C${hx - r - 24} ${hy - r - 34} ${hx + r + 24} ${hy - r - 34} ${hx + r + 18} ${hy + 10} C${hx + r + 34} ${hy + r + 40} ${hx + r + 10} ${hy + r + 86} ${hx} ${hy + r + 90} C${hx - r - 10} ${hy + r + 86} ${hx - r - 34} ${hy + r + 40} ${hx - r - 18} ${hy + 10} Z`, o.hijab, 9));
      headParts.push(`<circle cx="${hx + o.face * 6}" cy="${hy + 8}" r="${r * 0.8}" fill="${o.skin}"/>`);
    } else {
      if (o.face === 0) {
        headParts.push(circ(hx - r * 0.96, hy + 10, r * 0.2, shade(o.skin, 0.9), 7));
        headParts.push(circ(hx + r * 0.96, hy + 10, r * 0.2, shade(o.skin, 0.9), 7));
      } else headParts.push(circ(hx - o.face * r * 0.9, hy + 10, r * 0.21, shade(o.skin, 0.9), 7));
      headParts.push(circ(hx, hy, r, o.skin, 9));
      headParts.push(`<path d="M${hx - r * 0.75} ${hy + r * 0.62} C${hx - r * 0.3} ${hy + r * 1.05} ${hx + r * 0.3} ${hy + r * 1.05} ${hx + r * 0.75} ${hy + r * 0.62} C${hx + r * 0.3} ${hy + r * 0.9} ${hx - r * 0.3} ${hy + r * 0.9} ${hx - r * 0.75} ${hy + r * 0.62} Z" fill="#000" opacity="0.12"/>`);
      const hp = hairPath(o, hx, hy, r);
      if (hp) headParts.push(path(hp, o.hair, 8));
    }
    if (o.cap) {
      const f = o.face || 1;
      headParts.push(path(`M${hx - r} ${hy - r * 0.15} C${hx - r} ${hy - r * 1.15} ${hx + r} ${hy - r * 1.15} ${hx + r} ${hy - r * 0.15} Z`, o.cap, 8));
      headParts.push(path(`M${hx + f * r * 0.6} ${hy - r * 0.2} L${hx + f * r * 1.5} ${hy - r * 0.08} L${hx + f * r * 1.45} ${hy + r * 0.08} L${hx + f * r * 0.6} ${hy - r * 0.02} Z`, shade(o.cap, 0.8), 7));
    }
    if (o.headphones) {
      headParts.push(`<path d="M${hx - r * 1.02} ${hy} C${hx - r * 1.02} ${hy - r * 1.4} ${hx + r * 1.02} ${hy - r * 1.4} ${hx + r * 1.02} ${hy}" stroke="${INK}" stroke-width="22" fill="none"/><path d="M${hx - r * 1.02} ${hy} C${hx - r * 1.02} ${hy - r * 1.4} ${hx + r * 1.02} ${hy - r * 1.4} ${hx + r * 1.02} ${hy}" stroke="#e6e6e6" stroke-width="10" fill="none"/>`);
      headParts.push(path(`M${hx - r * 1.16} ${hy - 22} h30 v54 h-30 Z`, o.headphones, 7));
      headParts.push(path(`M${hx + r * 1.16 - 30} ${hy - 22} h30 v54 h-30 Z`, o.headphones, 7));
    }
    headParts.push(face(o, id, hx, hy, r));
    const head = `<g id="${id}-head">${headParts.join("")}</g>`;
    const armL = arm(o, id, "L", J.shoulderL), armR = arm(o, id, "R", J.shoulderR);
    const behind = (s) => o.armBehind.includes(s);
    const up = `<g id="${id}-up" transform="rotate(${o.lean} 0 ${o.hipY})"><g id="${id}-upa">` +
      (behind("L") ? armL : "") + (behind("R") ? armR : "") +
      parts.join("") + head +
      (behind("L") ? "" : armL) + (behind("R") ? "" : armR) + `</g></g>`;
    const legs = leg(o, id, "L", J.hipL) + leg(o, id, "R", J.hipR);
    const shadow = `<ellipse cx="0" cy="8" rx="120" ry="18" fill="#000" opacity="0.28"/>`;
    const dim = o.dim < 1 ? ` style="filter: brightness(${o.dim}) saturate(${0.6 + o.dim * 0.4})"` : "";
    return `<g id="${id}" transform="translate(${o.x || 0} ${o.y || 0}) scale(${o.s || 1})"${dim}><g id="${id}-all">${shadow}${legs}${up}</g></g>`;
  }

  function mount(sel, opts) {
    const el = document.querySelector(sel);
    if (el) el.insertAdjacentHTML("beforeend", person(opts));
  }

  window.Rig = { person, mount, joints, P };
})();
