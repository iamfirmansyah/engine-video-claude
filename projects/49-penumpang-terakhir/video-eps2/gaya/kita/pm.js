// Style G rig ("Pilih Mana" look): front-facing round-head cartoon, dark plum outline, stick limbs,
// mitten hands, soft top-left light + rim light. Feet at (0,0), ~700px tall at s=1.
// Parts (ids): ID-root, ID-body, ID-head, ID-eyes, ID-pupils, ID-brows, ID-m-<smile|flat|o|grit|wavy>,
// ID-armL, ID-armR, ID-sweat. Animate with PM.blink / PM.look / PM.mouth / PM.talk / PM.idle.
(function () {
  const INK = "#2a2033";
  const D = {
    id: "c", x: 0, y: 0, s: 1, dir: 0, // dir: -1 looks left, 1 right (face offset)
    skin: "#f6dcc0", skinShade: "#d9b49a", hair: "#2b2238", shirt: "#b23c8f", shirtShade: "#7e2566",
    dots: null, shoe: "#3a5ba0", pants: "#3d3a5c", hijab: null, bun: false, mouth: "smile", brow: "calm", rim: "#ffe9c8",
  };

  function mouths(o) {
    const m = {
      smile: `<path d="M-30 52 Q0 78 30 52" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`,
      flat: `<path d="M-22 60 L22 60" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`,
      o: `<ellipse cx="0" cy="62" rx="15" ry="19" fill="${INK}"/><ellipse cx="0" cy="70" rx="9" ry="6" fill="#a8455a"/>`,
      grit: `<rect x="-30" y="46" width="60" height="30" rx="12" fill="#f4f1ea" stroke="${INK}" stroke-width="7"/>` +
        `<path d="M-14 48 V74 M0 48 V74 M14 48 V74 M-28 61 H28" stroke="${INK}" stroke-width="4"/>`,
      wavy: `<path d="M-28 62 q7 -10 14 0 t14 0 t14 0 t14 0" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`,
    };
    return Object.keys(m).map((k) => `<g id="${o.id}-m-${k}" opacity="${k === o.mouth ? 1 : 0}">${m[k]}</g>`).join("");
  }

  function brows(o) {
    const b = {
      calm: ["M-62 -44 Q-40 -54 -18 -46", "M18 -46 Q40 -54 62 -44"],
      worry: ["M-62 -36 Q-42 -52 -20 -56", "M20 -56 Q42 -52 62 -36"],
      angry: ["M-62 -56 L-20 -40", "M20 -40 L62 -56"],
    }[o.brow];
    return `<g id="${o.id}-brows" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"><path d="${b[0]}"/><path d="${b[1]}"/></g>`;
  }

  function eye(o, cx) {
    return `<g transform="translate(${cx} 0)">` +
      `<circle r="27" fill="#f7f1fb" stroke="${INK}" stroke-width="7"/>` +
      `<g class="${o.id}-pupil"><circle r="17" fill="${INK}"/><path d="M-4 15 A15 15 0 0 0 15 -4 L9 -2 A9 9 0 0 1 -2 9z" fill="#b9a6e0"/><circle cx="-6" cy="-7" r="5.5" fill="#fff"/></g></g>`;
  }

  function head(o) {
    const fx = o.dir * 16; // face drifts toward the look direction (3/4 feel)
    const g = `${o.id}-g`;
    let back = `<circle r="132" fill="${o.hair}" stroke="${INK}" stroke-width="8"/>`;
    let front = "";
    if (o.bun) back = `<circle cx="0" cy="-132" r="40" fill="${o.hair}" stroke="${INK}" stroke-width="8"/>` + back;
    if (o.hijab) {
      // hijab: rounded hood behind the head, drape to the shoulders, a front band framing the face
      back = `<path d="M-150 10 Q-160 -150 0 -158 Q160 -150 150 10 Q170 150 120 210 L-120 210 Q-170 150 -150 10z" fill="${o.hijab[0]}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>`;
      front = `<path d="M${-108 + fx} 40 Q${-120 + fx} -112 ${fx} -116 Q${120 + fx} -112 ${108 + fx} 40" fill="none" stroke="${o.hijab[1]}" stroke-width="22" stroke-linecap="round" opacity="0.9"/>`;
    }
    const face =
      `<ellipse cx="${fx}" cy="${o.hijab ? 18 : 34}" rx="${o.hijab ? 104 : 108}" ry="${o.hijab ? 112 : 96}" fill="url(#${g}-skin)"/>` +
      // hair fringe: a heavy swoop over the forehead, parted to one side (not with hijab)
      (o.hijab ? "" : `<path d="M${-122 + fx} 6 Q${-96 + fx} -64 ${-20 + fx} -58 Q${50 + fx} -54 ${84 + fx} -86 Q${112 + fx} -44 ${124 + fx} 4 Q${120 + fx} -132 ${fx} -134 Q${-124 + fx} -130 ${-122 + fx} 6z" fill="${o.hair}"/>`) +
      // rim light: thin edge on the side facing the light source, hugging the outline
      `<path d="M-118 -40 A130 130 0 0 1 -40 -122" fill="none" stroke="${o.rim}" stroke-width="5" stroke-linecap="round" opacity="0.45"/>`;
    const feats =
      `<g transform="translate(${fx * 1.4} 12)">` +
      `<g id="${o.id}-eyes">${eye(o, -40)}${eye(o, 40)}</g>${brows(o)}${mouths(o)}` +
      `<path id="${o.id}-sweat" opacity="0" d="M96 -70 q-14 22 0 30 q14 -8 0 -30z" fill="#9fd4ff" stroke="${INK}" stroke-width="4"/></g>`;
    // outer g owns the offset; GSAP transforms on the inner id would otherwise wipe it
    return `<g transform="translate(0 -560)"><g id="${o.id}-head">${back}${face}${front}${feats}</g></g>`;
  }

  function arm(o, side) {
    const sx = side === "L" ? -1 : 1;
    const hand = `<g transform="translate(${sx * 34} 232)"><path d="M-22 -14 Q-28 22 0 26 Q28 22 22 -14 Q10 -24 0 -22 Q-10 -24 -22 -14z" fill="${o.skin}" stroke="${INK}" stroke-width="7"/><path d="M${sx * -24} -4 q${sx * -14} -4 ${sx * -12} 12" fill="${o.skin}" stroke="${INK}" stroke-width="6"/></g>`;
    return `<g transform="translate(${sx * 86} -400)"><g id="${o.id}-arm${side}">` +
      `<path d="M0 0 Q${sx * 30} 110 ${sx * 34} 214" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>${hand}</g></g>`;
  }

  function body(o) {
    const dots = o.dots ? [[-50, -330], [40, -280], [-20, -230], [70, -380], [-80, -250]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="${o.dots}" opacity="0.8"/>`).join("") : "";
    return `<g id="${o.id}-body">` +
      // kaki bercelana + sneaker bersol (badan penuh, bukan kaki lidi); sx -1 = kiri layar
      [-1, 1].map((sx) => `<path d="M${sx * 8} -210 L${sx * 18} -40 Q${sx * 36} -32 ${sx * 54} -40 L${sx * 62} -210Z" fill="${o.pants}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
        `<path d="M${sx * 20} -40 Q${sx * 36} -30 ${sx * 52} -40" fill="none" stroke="${INK}" stroke-width="4" opacity=".5"/>` +
        `<path d="M${sx * 12} -8 Q${sx * 8} -38 ${sx * 30} -46 L${sx * 56} -46 Q${sx * 84} -36 ${sx * 88} -8Z" fill="${o.shoe}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
        `<path d="M${sx * 6} -10 H${sx * 92} Q${sx * 96} 2 ${sx * 88} 4 H${sx * 10} Q${sx * 2} 2 ${sx * 6} -10Z" fill="#f4f1ea" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
        `<path d="M${sx * 30} -40 l${sx * 14} 8 M${sx * 36} -46 l${sx * 14} 8" stroke="#f4f1ea" stroke-width="4" stroke-linecap="round"/>`).join("") +
      arm(o, "L") + arm(o, "R") +
      `<path d="M-92 -424 Q-100 -300 -128 -170 Q0 -150 128 -170 Q100 -300 92 -424 Q0 -446 -92 -424z" fill="url(#${o.id}-g-shirt)" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` + dots +
      `<path d="M-92 -424 L-136 -340 L-96 -318 M92 -424 L136 -340 L96 -318" fill="${o.shirt}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
      `<path d="M-30 -436 Q0 -414 30 -436" fill="none" stroke="${INK}" stroke-width="7"/></g>`;
  }

  function build(opts) {
    const o = Object.assign({}, D, opts);
    const g = `${o.id}-g`;
    const defs = `<defs>` +
      `<radialGradient id="${g}-skin" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stop-color="${o.skin}"/><stop offset="0.7" stop-color="${o.skin}"/><stop offset="1" stop-color="${o.skinShade}"/></radialGradient>` +
      `<linearGradient id="${g}-shirt" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0.45" stop-color="${o.shirt}"/><stop offset="1" stop-color="${o.shirtShade}"/></linearGradient></defs>`;
    return `<g transform="translate(${o.x} ${o.y}) scale(${o.s})"><g id="${o.id}-root">${defs}` +
      `<ellipse cx="0" cy="6" rx="150" ry="22" fill="#000" opacity="0.28"/>${body(o)}${head(o)}</g></g>`;
  }

  // ---- animation helpers (all seek-safe: fixed times on the given timeline) ----
  const PM = {
    build,
    blink(tl, id, t) {
      tl.to(`#${id}-eyes`, { scaleY: 0.08, transformOrigin: "50% 50%", duration: 0.06, ease: "power1.in" }, t)
        .to(`#${id}-eyes`, { scaleY: 1, duration: 0.09, ease: "power1.out" }, t + 0.08);
    },
    look(tl, id, t, dx, dy, d = 0.18) { tl.to(`.${id}-pupil`, { x: dx, y: dy, duration: d, ease: "power2.out" }, t); },
    mouth(tl, id, t, k) {
      ["smile", "flat", "o", "grit", "wavy"].forEach((m) => tl.set(`#${id}-m-${m}`, { opacity: m === k ? 1 : 0 }, t));
    },
    // lip flap between two shapes on a fixed beat, ends on `rest`
    talk(tl, id, t0, t1, rest = "flat", open = "o", beat = 0.13) {
      let i = 0;
      for (let t = t0; t < t1 - 0.05; t += beat, i++) PM.mouth(tl, id, t, i % 2 ? rest : open);
      PM.mouth(tl, id, t1, rest);
    },
    // breathing + slow head sway across a span, so nothing is ever frozen
    idle(tl, id, t0, dur, phase = 0) {
      tl.fromTo(`#${id}-body`, { scaleY: 1 }, { scaleY: 1.012, transformOrigin: "50% 100%", duration: 1.6, yoyo: true, repeat: Math.ceil(dur / 1.6), ease: "sine.inOut" }, t0 + phase);
      tl.fromTo(`#${id}-head`, { rotation: -1.5, y: 0 }, { rotation: 1.5, y: -4, transformOrigin: "50% 100%", duration: 2.2, yoyo: true, repeat: Math.ceil(dur / 2.2), ease: "sine.inOut" }, t0 + phase);
    },
    sweat(tl, id, t, dur = 1.4) {
      tl.fromTo(`#${id}-sweat`, { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.2 }, t)
        .to(`#${id}-sweat`, { y: 40, opacity: 0, duration: dur, ease: "power1.in" }, t + 0.4);
    },
  };
  window.PM = PM;
})();
