// Hero rig, Survive-Day-One-level polish: 3/4 view, longer body, gradient light from top-left,
// cool rim light on the right edge, soft cast shadow, jointed limbs for walk/run cycles.
// Feet at (0,0), ~620px tall at s=1, faces right (flip:true faces left).
// Animate joints with attr transform tweens: #ID-legF/-legB/-kneeF/-kneeB/-armF/-armB/-elbF/-elbB/-head ("rotate(a)"), #ID-bob ("translate(0 y)").
(function () {
  const D = {
    x: 0, y: 0, s: 1, flip: false, face: "worry",
    shirt: ["#45c6ac", "#1f7a6a", "#0f4038"], pants: ["#3d4966", "#1f2638"],
    skin: ["#ffe6d2", "#f0bd96", "#c98a66"], hair: "#16171d", shoe: "#f3f3f0", rim: "#b8d4ff", hold: "",
    cap: null, glow: "#ff2a2a", torn: false, tag: true,
  };

  function g(id, inner, base) { return `<g transform="${base}"><g id="${id}" transform="rotate(0)">${inner}</g></g>`; }

  function leg(o, side) {
    const back = side === "B";
    const p = back ? `url(#${o.id}-gpb)` : `url(#${o.id}-gp)`;
    const shoe = back ? "#c9cbd0" : o.shoe;
    const shin =
      `<rect x="-20" y="-10" width="40" height="120" rx="19" fill="${p}"/>` +
      `<path d="M-22 98 Q-26 126 -6 128 L46 128 Q62 128 59 112 Q55 99 30 98 L16 90z" fill="${shoe}"/>` +
      `<path d="M-14 128 L54 128" stroke="#2a2d36" stroke-width="7" stroke-linecap="round"/>`;
    const thigh = `<rect x="-23" y="-14" width="46" height="144" rx="22" fill="${p}"/>`;
    return g(`${o.id}-leg${side}`, thigh + g(`${o.id}-knee${side}`, shin, "translate(0 128)"), `translate(${back ? -16 : 16} -252)`);
  }

  function arm(o, side) {
    const back = side === "B";
    const sk = back ? o.skin[2] : `url(#${o.id}-gk2)`;
    const sl = back ? o.shirt[2] : `url(#${o.id}-gs)`;
    const fore =
      `<rect x="-14" y="-8" width="28" height="92" rx="14" fill="${sk}"/>` +
      `<circle cx="2" cy="92" r="18" fill="${sk}"/>` + (back ? "" : o.hold);
    const upper =
      `<rect x="-15" y="20" width="30" height="86" rx="15" fill="${sk}"/>` +
      `<rect x="-23" y="-16" width="46" height="66" rx="21" fill="${sl}"/>`;
    return g(`${o.id}-arm${side}`, upper + g(`${o.id}-elb${side}`, fore, "translate(0 100)"), `translate(${back ? -34 : 38} -428)`);
  }

  function face(o) {
    const k = "#1b1b22";
    const brows = {
      worry: `<path d="M14 -122 L34 -128 M46 -130 L66 -122" stroke="${k}" stroke-width="7" stroke-linecap="round"/>`,
      shock: `<path d="M14 -132 L34 -136 M46 -137 L66 -133" stroke="${k}" stroke-width="7" stroke-linecap="round"/>`,
      grit: `<path d="M14 -128 L34 -120 M46 -120 L68 -128" stroke="${k}" stroke-width="8" stroke-linecap="round"/>`,
    }[o.face] || "";
    const mouth = {
      worry: `<path d="M38 -50 Q50 -57 62 -50" stroke="${k}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
      shock: `<ellipse cx="52" cy="-50" rx="11" ry="14" fill="#3a1418"/>`,
      grit: `<path d="M36 -52 L64 -52" stroke="${k}" stroke-width="6" stroke-linecap="round"/><path d="M40 -52 h20" stroke="#fff" stroke-width="3"/>`,
    }[o.face] || "";
    const eye = (cx, rx, ry) =>
      `<ellipse cx="${cx}" cy="-96" rx="${rx}" ry="${ry}" fill="#fff"/>` +
      `<circle cx="${cx + 3}" cy="-94" r="${rx * 0.58}" fill="${k}"/><circle cx="${cx + 6}" cy="-99" r="2.6" fill="#fff"/>`;
    // glowing eye (zombie / turning): dark socket + bright pupil with soft halo
    const geye = (cx, rx) =>
      `<ellipse cx="${cx}" cy="-96" rx="${rx + 4}" ry="${rx + 1}" fill="#1a1414" opacity="0.85"/>` +
      `<circle cx="${cx + 2}" cy="-95" r="${rx * 1.5}" fill="${o.glow}" opacity="0.25"/><circle cx="${cx + 2}" cy="-95" r="${rx * 0.6}" fill="${o.glow}"/><circle cx="${cx + 3}" cy="-96" r="2.4" fill="#fff" opacity="0.9"/>`;
    let eyes = eye(26, 10, 13) + eye(56, 12, 15);
    if (o.face === "dead") eyes = `<path d="M16 -94 Q26 -88 36 -94 M44 -94 Q56 -87 68 -94" stroke="${k}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    if (o.face === "pain") eyes = `<path d="M16 -102 L34 -94 L16 -88 M68 -104 L46 -95 L68 -86" stroke="${k}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (o.face === "zombie" || o.face === "turning") eyes = geye(26, 9) + geye(56, 11);
    const extra = {
      dead: `<path d="M44 -54 Q52 -50 60 -54" stroke="${k}" stroke-width="5" fill="none" stroke-linecap="round"/>`,
      pain: `<path d="M36 -54 L66 -54" stroke="${k}" stroke-width="6" stroke-linecap="round"/><path d="M40 -54 h22" stroke="#fff" stroke-width="3"/>` +
        `<path d="M12 -128 L34 -118 M48 -118 L70 -128" stroke="${k}" stroke-width="7" stroke-linecap="round"/>`,
      zombie: `<path d="M34 -60 Q52 -70 70 -58 L66 -36 Q52 -28 38 -38z" fill="#2a0e10"/><g fill="#e9e2c4"><rect x="42" y="-62" width="7" height="9"/><rect x="52" y="-63" width="7" height="9"/><rect x="62" y="-60" width="6" height="8"/></g>` +
        `<path d="M12 -116 L34 -110 M46 -110 L70 -118" stroke="${k}" stroke-width="7" stroke-linecap="round"/>`,
      turning: `<path d="M38 -52 Q52 -58 64 -50" stroke="${k}" stroke-width="6" fill="none" stroke-linecap="round"/>` +
        `<path d="M14 -124 L34 -118 M46 -118 L68 -124" stroke="${k}" stroke-width="7" stroke-linecap="round"/>`,
    }[o.face] || "";
    return (
      `<g id="${o.id}-eyes">${eyes}</g>` + brows + extra +
      `<path d="M76 -84 Q90 -78 80 -68" stroke="${o.skin[2]}" stroke-width="5" fill="none" stroke-linecap="round"/>` +
      `<ellipse cx="40" cy="-66" rx="14" ry="8" fill="#ff7f72" opacity="0.28"/>` + mouth
    );
  }

  function head(o) {
    const inner =
      `<rect x="-14" y="-24" width="30" height="34" rx="10" fill="${o.skin[2]}"/>` +
      `<circle cx="6" cy="-92" r="80" fill="url(#${o.id}-gk)"/>` +
      `<path d="M-60 -40 A80 80 0 0 0 40 -16 A86 86 0 0 1 -60 -40z" fill="${o.skin[2]}" opacity="0.45"/>` +
      `<ellipse cx="-40" cy="-86" rx="14" ry="19" fill="${o.skin[1]}"/><ellipse cx="-40" cy="-86" rx="6" ry="10" fill="${o.skin[2]}"/>` +
      // hair: cap of hair over top/back with a few spikes, swept toward the face
      `<path d="M-74 -70 Q-92 -150 -40 -176 Q-30 -204 0 -186 Q20 -210 40 -184 Q76 -196 74 -160 Q96 -150 84 -118 Q58 -142 30 -134 Q8 -118 -14 -132 Q-30 -112 -44 -122 Q-50 -92 -74 -70z" fill="${o.hair}"/>` +
      `<path d="M-30 -168 Q0 -186 36 -170" stroke="#3a3c48" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.7"/>` +
      (o.cap ? `<path d="M-78 -112 Q-80 -186 4 -190 Q84 -188 84 -118 Q4 -136 -78 -112z" fill="${o.cap}"/><path d="M60 -124 Q110 -128 128 -112 Q96 -104 64 -110z" fill="${o.cap}"/>` +
        `<path d="M-60 -160 Q0 -184 60 -164" stroke="#fff" stroke-width="5" fill="none" opacity="0.18"/><path d="M-78 -112 Q4 -136 84 -118" stroke="#000" stroke-width="5" fill="none" opacity="0.25"/>` : "") +
      face(o) +
      `<path d="M66 -150 A80 80 0 0 1 84 -70" stroke="${o.rim}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.55"/>`;
    return g(`${o.id}-head`, inner, "translate(4 -452)");
  }

  function torso(o) {
    return (
      `<path d="M-60 -246 L-66 -400 Q-62 -448 -16 -452 L24 -452 Q66 -448 66 -400 L60 -246 Q0 -232 -60 -246z" fill="url(#${o.id}-gs)"/>` +
      `<path d="M-14 -452 L6 -414 L26 -452z" fill="#f4f1ea"/><path d="M6 -414 L6 -330" stroke="${o.shirt[2]}" stroke-width="4" opacity="0.6"/>` +
      (o.tag ? `<rect x="22" y="-392" width="34" height="18" rx="4" fill="#d62828"/><rect x="26" y="-388" width="22" height="4" fill="#fff" opacity="0.8"/>` : "") +
      (o.torn ? `<path d="M-40 -330 l14 24 l10 -18 l14 22 l10 -16 M10 -290 l12 20 l10 -14" stroke="${o.shirt[2]}" stroke-width="7" fill="none"/>` +
        `<path d="M-30 -360 q8 30 -4 50 M30 -300 q6 22 -6 36" stroke="#5a1418" stroke-width="8" fill="none" opacity="0.75" stroke-linecap="round"/>` : "") +
      `<path d="M-60 -262 Q0 -248 60 -262 L60 -246 Q0 -232 -60 -246z" fill="${o.shirt[2]}" opacity="0.7"/>` +
      `<path d="M58 -420 Q68 -380 62 -270" stroke="${o.rim}" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.45"/>`
    );
  }

  function defs(o) {
    const i = o.id;
    return (
      `<defs>` +
      `<linearGradient id="${i}-gs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${o.shirt[0]}"/><stop offset="0.55" stop-color="${o.shirt[1]}"/><stop offset="1" stop-color="${o.shirt[2]}"/></linearGradient>` +
      `<linearGradient id="${i}-gp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${o.pants[0]}"/><stop offset="1" stop-color="${o.pants[1]}"/></linearGradient>` +
      `<linearGradient id="${i}-gpb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${o.pants[1]}"/><stop offset="1" stop-color="#141824"/></linearGradient>` +
      `<radialGradient id="${i}-gk" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stop-color="${o.skin[0]}"/><stop offset="0.6" stop-color="${o.skin[1]}"/><stop offset="1" stop-color="${o.skin[2]}"/></radialGradient>` +
      `<linearGradient id="${i}-gk2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${o.skin[0]}"/><stop offset="1" stop-color="${o.skin[1]}"/></linearGradient>` +
      `<radialGradient id="${i}-sh"><stop offset="0" stop-color="#000" stop-opacity="0.5"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>` +
      `</defs>`
    );
  }

  function hero(opt) {
    const o = Object.assign({}, D, opt);
    const sx = o.flip ? -o.s : o.s;
    return (
      `<g id="${o.id}" transform="translate(${o.x} ${o.y}) scale(${sx} ${o.s})">` + defs(o) +
      `<ellipse id="${o.id}-shadow" cx="6" cy="6" rx="130" ry="22" fill="url(#${o.id}-sh)"/>` +
      `<g id="${o.id}-bob" transform="translate(0 0)">` +
      leg(o, "B") + arm(o, "B") + torso(o) + leg(o, "F") + head(o) + arm(o, "F") +
      `</g></g>`
    );
  }

  const R = (a) => ({ attr: { transform: `rotate(${a})` } });

  // Run cycle: each half-stride swaps front/back limbs. Forward swing = negative rotation (figure faces right).
  function run(tl, id, t0, dur, period) {
    const h = (period || 0.42) / 2;
    const n = Math.max(1, Math.round(dur / h)) - 1;
    const yo = (sel, a, b) => tl.fromTo(`#${id}-${sel}`, R(a), Object.assign(R(b), { duration: h, ease: "sine.inOut", yoyo: true, repeat: n }), t0);
    yo("legF", -48, 38); yo("legB", 38, -48);
    yo("kneeF", 12, 88); yo("kneeB", 88, 12);
    yo("armF", 42, -52); yo("armB", -52, 42);
    tl.fromTo(`#${id}-elbF`, R(-95), Object.assign(R(-95), { duration: 0.01 }), t0);
    tl.fromTo(`#${id}-elbB`, R(-95), Object.assign(R(-95), { duration: 0.01 }), t0);
    tl.fromTo(`#${id}-head`, R(8), Object.assign(R(8), { duration: 0.01 }), t0);
    tl.fromTo(`#${id}-bob`, { attr: { transform: "translate(0 0)" } }, { attr: { transform: "translate(0 -16)" }, duration: h / 2, ease: "sine.out", yoyo: true, repeat: Math.max(1, Math.round(dur / (h / 2))) - 1 }, t0);
  }

  // Zombie preset: same rig, green skin, torn grey clothes, glowing eyes, arms reaching, head hung forward.
  function zombie(opt) {
    return hero(Object.assign({
      skin: ["#c8d6a0", "#8ea468", "#55703c"], shirt: ["#8a92a6", "#59627a", "#2c3244"], pants: ["#4a4038", "#2a241f"],
      hair: "#26261f", face: "zombie", glow: "#e4ff6a", rim: "#9fb88a", torn: true, tag: false, shoe: "#8a8478",
    }, opt));
  }
  function reach(tl, id, t) { pose(tl, id, t, { armF: -88, elbF: -6, armB: -76, elbB: -10, head: 14 }); }

  // Walk cycle (slower, smaller swing). Zombies: period ~1.1.
  function walk(tl, id, t0, dur, period, arms) {
    const h = (period || 0.9) / 2;
    const n = Math.max(1, Math.round(dur / h)) - 1;
    const yo = (sel, a, b) => tl.fromTo(`#${id}-${sel}`, R(a), Object.assign(R(b), { duration: h, ease: "sine.inOut", yoyo: true, repeat: n }), t0);
    yo("legF", -24, 20); yo("legB", 20, -24); yo("kneeF", 6, 30); yo("kneeB", 30, 6);
    if (arms !== false) { yo("armF", 16, -18); yo("armB", -18, 16); }
    tl.fromTo(`#${id}-bob`, { attr: { transform: "translate(0 0)" } }, { attr: { transform: "translate(0 -7)" }, duration: h / 2, ease: "sine.inOut", yoyo: true, repeat: Math.max(1, Math.round(dur / (h / 2))) - 1 }, t0);
  }

  // Idle: slow breathing bob + small head drift.
  function idle(tl, id, t0, dur) {
    tl.fromTo(`#${id}-bob`, { attr: { transform: "translate(0 0)" } }, { attr: { transform: "translate(0 -5)" }, duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: Math.max(1, Math.round(dur / 0.9)) - 1 }, t0);
  }

  function pose(tl, id, t, joints, dur, ease) {
    Object.entries(joints).forEach(([k, a]) => tl.to(`#${id}-${k}`, Object.assign(R(a), { duration: dur || 0.01, ease: ease || "power2.out" }), t));
  }

  // Billowing smoke column: overlapping soft puffs that widen and fade upward. grad = id of a radial gradient in the scene.
  function smoke(cx, by, h, seed, grad) {
    const r = rng(seed); let s = "";
    for (let i = 0; i < 16; i++) {
      const t = i / 15, rad = 34 + t * 80 + r() * 22;
      s += `<circle cx="${(cx + Math.sin(t * 3 + seed) * 40 * t + (r() - 0.5) * 30).toFixed(0)}" cy="${(by - t * h).toFixed(0)}" r="${rad.toFixed(0)}" fill="url(#${grad})" opacity="${(0.95 - t * 0.65).toFixed(2)}"/>`;
    }
    return s;
  }

  function rng(seed) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
  function mount(sel, html) { document.querySelector(sel).innerHTML = html; }

  window.Hero = { hero, zombie, reach, run, walk, idle, pose, smoke, rng, mount };
})();
