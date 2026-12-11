// Gaya H: kartun 2D kusam bawah laut (dibedah dari Oddly Elsewhere, tokoh didesain sendiri).
// Semua fungsi mengembalikan string SVG. Deterministik (tanpa Math.random).
(function () {
  const INK = "#2a231d";
  const C = {
    ink: INK,
    skin: "#e8c09a",
    skinSh: "#d3a47c",
    hair: "#2b2420",
    suit: "#2f6b70",
    suitSh: "#24555a",
    accent: "#d9773c",
    brass: "#b98d43",
    lens: "#86c3bd",
    bag: "#a5763f",
    strap: "#6e4b2c",
    glow: "#f4c46c",
    hull: "#3f6f80",
    hullSh: "#2d5363",
    hullHi: "#5b8a99",
    cream: "#efe4cb",
  };
  let seed = 1;
  function rnd() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }
  function reseed(s) {
    seed = s;
  }

  // gradients/filters shared by a scene; prefix keeps ids unique per composition
  function defs(p) {
    return `<defs>
      <linearGradient id="${p}_sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5d9fae"/><stop offset="0.28" stop-color="#2f7189"/>
        <stop offset="0.65" stop-color="#1c4d66"/><stop offset="1" stop-color="#0f2f42"/>
      </linearGradient>
      <linearGradient id="${p}_ray" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e9f6f2" stop-opacity="0.55"/><stop offset="1" stop-color="#e9f6f2" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="${p}_room" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#a38763"/><stop offset="0.6" stop-color="#8b7152"/><stop offset="1" stop-color="#5f4b36"/>
      </linearGradient>
      <radialGradient id="${p}_lamp" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#ffdc8f" stop-opacity="0.75"/><stop offset="1" stop-color="#ffdc8f" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${p}_port" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#ffe3a0"/><stop offset="0.6" stop-color="#f0b75c"/><stop offset="1" stop-color="#c98a3c"/>
      </radialGradient>
      <filter id="${p}_b4" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter>
      <filter id="${p}_b12" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter>
      <filter id="${p}_b30" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30"/></filter>
    </defs>`;
  }

  // open water: gradient, sun rays from the surface, depth haze
  function sea(p, opt = {}) {
    reseed(opt.seed || 3);
    let rays = "";
    const n = opt.rays ?? 6;
    for (let i = 0; i < n; i++) {
      const x = 80 + i * (900 / n) + rnd() * 80;
      const w = 50 + rnd() * 90;
      const lean = 260 + rnd() * 160;
      rays += `<path class="ray" d="M${x} -20 L${x + w} -20 L${x + w + lean} 1500 L${x + lean - 40} 1500 Z" fill="url(#${p}_ray)" opacity="${0.35 + rnd() * 0.4}"/>`;
    }
    return `<rect width="1080" height="1920" fill="url(#${p}_sea)"/>
      <g filter="url(#${p}_b12)">${rays}</g>
      <rect width="1080" height="1920" fill="#0f2f42" opacity="${opt.haze ?? 0}"/>`;
  }
  // depth fog in front of far objects, darkening toward the deep (reference grade)
  function fog(p, y0 = 900, op = 0.55) {
    return `<linearGradient id="${p}_fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16425a" stop-opacity="0"/><stop offset="1" stop-color="#0b2433" stop-opacity="${op}"/></linearGradient>
      <rect y="${y0}" width="1080" height="${1920 - y0 + 40}" fill="url(#${p}_fog)"/>`;
  }

  // the surface seen from below: bright wavy mirror band
  function surface(y = 0, p = "x") {
    let w = `M-20 ${y + 70}`;
    for (let x = -20; x <= 1100; x += 60) w += ` Q${x + 30} ${y + 52 + ((x / 60) % 2) * 22} ${x + 60} ${y + 70}`;
    // soft glare, like the reference: no hard band, a hazy bright sky-mirror fading down
    return `<g filter="url(#${p}_b30)">
        <ellipse cx="420" cy="${y - 40}" rx="760" ry="260" fill="#cfe9e4" opacity="0.75"/>
        <ellipse cx="380" cy="${y - 60}" rx="320" ry="120" fill="#f6fbf7" opacity="0.8"/>
      </g>
      <path d="${w}" fill="none" stroke="#eef8f4" stroke-width="3" opacity="0.45"/>`;
  }

  // drifting particles (marine snow); class .snow so a scene can move the group
  function snow(n, s = 7, area = [0, 0, 1080, 1920], op = 0.45) {
    reseed(s);
    let out = "";
    for (let i = 0; i < n; i++) {
      const x = area[0] + rnd() * area[2];
      const y = area[1] + rnd() * area[3];
      out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(1.5 + rnd() * 3).toFixed(1)}" fill="#dff1ec" opacity="${(op * (0.4 + rnd() * 0.6)).toFixed(2)}"/>`;
    }
    return out;
  }

  // a city hull: horizontal capsule with portholes. len along x, r = radius
  function hull(x, y, len, r, opt = {}) {
    const col = opt.color || C.hull;
    const sh = opt.shade || C.hullSh;
    const hi = opt.hi || C.hullHi;
    const sw = opt.sw ?? 4;
    const lit = opt.lit ?? 1;
    let ports = "";
    const n = opt.ports ?? Math.floor(len / (r * 0.9));
    for (let i = 0; i < n; i++) {
      const px = x + r * 0.9 + (i * (len - r * 1.8)) / Math.max(1, n - 1);
      const pr = r * 0.16;
      ports += `<circle cx="${px}" cy="${y - r * 0.05}" r="${pr * 2.4}" fill="url(#${opt.p}_lamp)" opacity="${0.55 * lit}"/>`;
      ports += `<circle cx="${px}" cy="${y - r * 0.05}" r="${pr}" fill="url(#${opt.p}_port)" stroke="${C.ink}" stroke-width="${sw * 0.8}" opacity="${0.35 + 0.65 * lit}"/>`;
    }
    let ribs = "";
    for (let i = 1; i < 6; i++) {
      const rx = x + (len * i) / 6;
      ribs += `<path d="M${rx} ${y - r} L${rx} ${y + r}" stroke="${sh}" stroke-width="${sw * 0.9}" opacity="0.7"/>`;
    }
    return `<g class="hull">
      <rect x="${x}" y="${y - r}" width="${len}" height="${r * 2}" rx="${r}" fill="${col}" stroke="${C.ink}" stroke-width="${sw}"/>
      <path d="M${x + r * 0.35} ${y + r * 0.55} L${x + len - r * 0.35} ${y + r * 0.55} A${r} ${r} 0 0 1 ${x + len - r} ${y + r} L${x + r} ${y + r} A${r} ${r} 0 0 1 ${x + r * 0.35} ${y + r * 0.55} Z" fill="${sh}" opacity="0.9"/>
      <path d="M${x + r * 0.5} ${y - r * 0.62} L${x + len - r * 0.5}  ${y - r * 0.62}" stroke="${hi}" stroke-width="${sw * 1.6}" stroke-linecap="round" opacity="0.7"/>
      ${ribs}${ports}
      <rect x="${x}" y="${y - r}" width="${len}" height="${r * 2}" rx="${r}" fill="none" stroke="${C.ink}" stroke-width="${sw}"/>
    </g>`;
  }

  function fish(x, y, s = 1, col = "#9fb7b3", dir = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s * dir} ${s})">
      <path d="M-30 0 C-18 -14 14 -14 26 0 C14 14 -18 14 -30 0 Z" fill="${col}" stroke="${C.ink}" stroke-width="3"/>
      <path d="M-28 0 L-46 -12 L-42 0 L-46 12 Z" fill="${col}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="14" cy="-3" r="3" fill="${C.ink}"/>
    </g>`;
  }

  // a fishing hook, tip at (0,0) pointing up; line goes up out of frame
  function hook(id, len = 1400) {
    return `<g id="${id}">
      <path d="M0 -${len} L0 -60" stroke="#e8eee9" stroke-width="3" opacity="0.9"/>
      <path d="M0 -62 L0 8 C0 40 -38 44 -40 14 L-40 0" fill="none" stroke="#c9ced0" stroke-width="7" stroke-linecap="round"/>
      <path d="M0 -62 L0 8 C0 40 -38 44 -40 14 L-40 0" fill="none" stroke="${C.ink}" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>
      <path d="M-40 0 L-34 12" stroke="#c9ced0" stroke-width="6" stroke-linecap="round"/>
      <circle cx="0" cy="-66" r="6" fill="none" stroke="#c9ced0" stroke-width="4"/>
    </g>`;
  }

  // ---- characters -------------------------------------------------------
  // arm: two segments with an elbow; angles in degrees, 0 = straight down
  function limb(id, x, y, a1, a2, l1, l2, w, col, end) {
    const r1 = (a1 * Math.PI) / 180;
    const ex = x - Math.sin(r1) * l1;
    const ey = y + Math.cos(r1) * l1;
    const r2 = ((a1 + a2) * Math.PI) / 180;
    const hx = ex - Math.sin(r2) * l2;
    const hy = ey + Math.cos(r2) * l2;
    return `<g id="${id}">
      <path d="M${x} ${y} L${ex.toFixed(1)} ${ey.toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)}" fill="none" stroke="${C.ink}" stroke-width="${w + 8}" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M${x} ${y} L${ex.toFixed(1)} ${ey.toFixed(1)} L${hx.toFixed(1)} ${hy.toFixed(1)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>
      ${end ? end(hx, hy, (a1 + a2)) : ""}
    </g>`;
  }
  function hand(x, y) {
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15" fill="${C.skin}" stroke="${C.ink}" stroke-width="4"/>`;
  }
  function fin(x, y) {
    return `<path d="M${x - 16} ${y - 6} L${x + 18} ${y - 6} L${x + 30} ${y + 56} L${x - 26} ${y + 56} Z" fill="#26343a" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`;
  }

  // "kamu": the kid. origin = hips. opt: id, armL/armR [a1,a2], legL/legR [a1,a2], pupil [dx,dy], mouth, swim
  function kid(o = {}) {
    const id = o.id || "kid";
    const aL = o.armL || [20, 15];
    const aR = o.armR || [-20, -15];
    const lL = o.legL || [8, 6];
    const lR = o.legR || [-8, -6];
    const pu = o.pupil || [0, 0];
    const mouths = {
      calm: `<path d="M-14 -238 Q0 -230 14 -238" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`,
      smile: `<path d="M-18 -240 Q0 -224 18 -240" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`,
      o: `<ellipse cx="0" cy="-234" rx="10" ry="13" fill="#5a2a26" stroke="${C.ink}" stroke-width="4"/>`,
      flat: `<path d="M-12 -236 L12 -236" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`,
    };
    const eyeR = o.eyeR || 30;
    return `<g id="${id}">
      ${limb(id + "-legL", -22, 0, lL[0], lL[1], 78, 74, 34, C.suitSh, fin)}
      ${limb(id + "-legR", 22, 0, lR[0], lR[1], 78, 74, 34, C.suitSh, fin)}
      ${limb(id + "-armB", 44, -150, aR[0], aR[1], 62, 58, 26, C.suitSh, hand)}
      <g id="${id}-body">
        <path d="M-58 -168 C-64 -110 -56 -40 -46 8 L46 8 C56 -40 64 -110 58 -168 C30 -186 -30 -186 -58 -168 Z" fill="${C.suit}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M-56 -118 L56 -118" stroke="${C.accent}" stroke-width="12"/>
        <path d="M-56 -118 L56 -118" stroke="${C.ink}" stroke-width="2" opacity="0.3"/>
        <path d="M44 -170 L-50 -8" stroke="${C.strap}" stroke-width="12" stroke-linecap="round"/>
        <g id="${id}-bag"><rect x="-82" y="-36" width="56" height="48" rx="10" fill="${C.bag}" stroke="${C.ink}" stroke-width="5"/>
        <path d="M-82 -20 L-26 -20" stroke="${C.ink}" stroke-width="3" opacity="0.6"/></g>
      </g>
      ${limb(id + "-armF", -44, -150, aL[0], aL[1], 62, 58, 26, C.suit, hand)}
      <g id="${id}-head">
        <circle cx="0" cy="-272" r="98" fill="${C.skin}" stroke="${C.ink}" stroke-width="5"/>
        <path d="M-92 -250 C-70 -190 70 -190 92 -250 C80 -200 40 -178 0 -178 C-40 -178 -80 -200 -92 -250 Z" fill="${C.skinSh}" opacity="0.6"/>
        <path d="M-102 -282 C-112 -348 -64 -392 -6 -390 C40 -396 98 -370 104 -300 C96 -312 86 -318 74 -320 C82 -304 80 -296 76 -290 C60 -318 34 -330 4 -330 C10 -318 8 -310 2 -304 C-20 -330 -62 -330 -84 -300 C-88 -290 -96 -284 -102 -282 Z" fill="${C.hair}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M-30 -388 L-44 -420 L-14 -392 M14 -392 L22 -428 L34 -390 M58 -378 L86 -398 L70 -368" fill="${C.hair}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
        <g id="${id}-gog">
          <path d="M-100 -330 C-60 -352 60 -352 100 -330" fill="none" stroke="#3b2f25" stroke-width="10"/>
          <circle cx="-34" cy="-342" r="24" fill="${C.lens}" stroke="${C.brass}" stroke-width="9"/>
          <circle cx="34" cy="-342" r="24" fill="${C.lens}" stroke="${C.brass}" stroke-width="9"/>
          <circle cx="-34" cy="-342" r="29" fill="none" stroke="${C.ink}" stroke-width="3"/>
          <circle cx="34" cy="-342" r="29" fill="none" stroke="${C.ink}" stroke-width="3"/>
          <path d="M-44 -350 L-30 -350" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
          <path d="M24 -350 L38 -350" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
        </g>
        <g id="${id}-eyes">
          <circle cx="-36" cy="-276" r="${eyeR}" fill="#fbf7ee" stroke="${C.ink}" stroke-width="5"/>
          <circle cx="36" cy="-276" r="${eyeR}" fill="#fbf7ee" stroke="${C.ink}" stroke-width="5"/>
          <g id="${id}-pupils"><circle cx="${-36 + pu[0]}" cy="${-276 + pu[1]}" r="7" fill="${C.ink}"/><circle cx="${36 + pu[0]}" cy="${-276 + pu[1]}" r="7" fill="${C.ink}"/></g>
          <rect id="${id}-lid" x="-72" y="-310" width="144" height="0" fill="${C.skin}"/>
        </g>
        <path d="M-6 -252 Q2 -246 6 -254" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
        <g id="${id}-mouth">${mouths[o.mouth || "calm"]}</g>
        <ellipse cx="-66" cy="-238" rx="14" ry="8" fill="#e59a86" opacity="0.5"/>
        <ellipse cx="66" cy="-238" rx="14" ry="8" fill="#e59a86" opacity="0.5"/>
      </g>
    </g>`;
  }

  // kakek: peci, white beard, round glasses. origin = feet line of a standing figure
  function grandpa(o = {}) {
    const id = o.id || "kakek";
    const aR = o.armR || [-20, -20];
    const aL = o.armL || [16, 10];
    const pu = o.pupil || [0, 0];
    const sk = "#b9845c";
    return `<g id="${id}">
      <path d="M-70 -20 L-60 -260 L60 -260 L70 -20 Z" fill="#6d5a74" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M-66 -120 L66 -120 M-63 -170 L63 -170 M-61 -215 L61 -215" stroke="#56465c" stroke-width="6"/>
      <path d="M-40 -20 L-40 0 L-10 0 M40 -20 L40 0 L10 0" fill="none" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>
      ${limb(id + "-armB", 52, -250, aR[0], aR[1], 64, 60, 26, "#e8e1cf", (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="14" fill="${sk}" stroke="${C.ink}" stroke-width="4"/>`)}
      <path d="M-66 -400 C-70 -330 -66 -280 -60 -250 L60 -250 C66 -280 70 -330 66 -400 C40 -416 -40 -416 -66 -400 Z" fill="#e8e1cf" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
      ${limb(id + "-armF", -52, -390, aL[0], aL[1], 66, 62, 26, "#e8e1cf", (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="14" fill="${sk}" stroke="${C.ink}" stroke-width="4"/>`)}
      <g id="${id}-head">
        <circle cx="0" cy="-500" r="84" fill="${sk}" stroke="${C.ink}" stroke-width="5"/>
        <path d="M-74 -478 C-70 -380 -30 -360 0 -356 C30 -360 70 -380 74 -478 C50 -440 30 -436 0 -440 C-30 -436 -50 -440 -74 -478 Z" fill="#f2efe6" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M-2 -448 C-18 -468 -46 -462 -54 -440 C-38 -452 -20 -450 -2 -440 Z M2 -448 C18 -468 46 -462 54 -440 C38 -452 20 -450 2 -440 Z" fill="#f2efe6" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
        <g id="${id}-eyes">
          <circle cx="-30" cy="-504" r="20" fill="#fbf7ee" stroke="${C.ink}" stroke-width="4"/>
          <circle cx="30" cy="-504" r="20" fill="#fbf7ee" stroke="${C.ink}" stroke-width="4"/>
          <g id="${id}-pupils"><circle cx="${-30 + pu[0]}" cy="${-504 + pu[1]}" r="5.5" fill="${C.ink}"/><circle cx="${30 + pu[0]}" cy="${-504 + pu[1]}" r="5.5" fill="${C.ink}"/></g>
          <circle cx="-30" cy="-504" r="25" fill="none" stroke="#8a6a3a" stroke-width="4"/>
          <circle cx="30" cy="-504" r="25" fill="none" stroke="#8a6a3a" stroke-width="4"/>
          <path d="M-5 -506 L5 -506" stroke="#8a6a3a" stroke-width="4"/>
        </g>
        <path d="M-56 -530 Q-30 -546 -10 -532 M10 -532 Q30 -546 56 -530" fill="none" stroke="#f2efe6" stroke-width="8" stroke-linecap="round"/>
        <path d="M-70 -548 L-62 -600 L62 -600 L70 -548 C40 -540 -40 -540 -70 -548 Z" fill="#1f1d22" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
      </g>
    </g>`;
  }

  // a seated diner seen through a window (small, simple)
  function diner(x, y, s, opt = {}) {
    const skins = ["#e8c09a", "#c48b62", "#9c6a48", "#dcae86"];
    const tops = ["#8a5b3c", "#5f7a6e", "#b28b5a", "#6c6a8a", "#a8563e"];
    const hairs = ["#2b2420", "#4a3324", "#151312", "#7a6a5a"];
    const k = opt.k || 0;
    const sk = skins[k % 4];
    return `<g class="diner" transform="translate(${x} ${y}) scale(${s})">
      <path d="M-30 0 L-26 -70 C-20 -90 20 -90 26 -70 L30 0 Z" fill="${tops[k % 5]}" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>
      <g class="dh"><circle cx="0" cy="-112" r="34" fill="${sk}" stroke="${C.ink}" stroke-width="4"/>
      <path d="M-34 -116 C-36 -150 36 -152 34 -116 C24 -130 -20 -132 -34 -116 Z" fill="${hairs[k % 4]}" stroke="${C.ink}" stroke-width="4"/>
      <circle cx="-11" cy="-110" r="4" fill="${C.ink}"/><circle cx="11" cy="-110" r="4" fill="${C.ink}"/></g>
    </g>`;
  }

  // back of a head (viewer-facing crowd, like the reference's audience shots)
  function backHead(x, y, s, k = 0) {
    const hairs = ["#2b2420", "#4a3324", "#151312", "#6a5a4a"];
    const tops = ["#5f7a6e", "#8a5b3c", "#6c6a8a", "#b28b5a"];
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-70 120 C-70 40 -40 20 0 20 C40 20 70 40 70 120 Z" fill="${tops[k % 4]}" stroke="${C.ink}" stroke-width="5"/>
      <circle cx="0" cy="-30" r="58" fill="${hairs[k % 4]}" stroke="${C.ink}" stroke-width="5"/>
      <path d="M-30 -70 L-40 -96 L-18 -80 M10 -84 L18 -108 L28 -82" fill="${hairs[k % 4]}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
    </g>`;
  }

  // inside a hull: sepia tube, ribs, a floor, lamps. returns markup for 1080x1920
  function room(p, opt = {}) {
    const lamps = opt.lamps || [300, 780];
    let s = `<rect width="1080" height="1920" fill="url(#${p}_room)"/>`;
    s += `<path d="M-40 1920 L-40 520 Q540 120 1120 520 L1120 1920" fill="none" stroke="#6e573d" stroke-width="34"/>`;
    s += `<path d="M-40 1920 L-40 520 Q540 120 1120 520 L1120 1920" fill="none" stroke="${C.ink}" stroke-width="4" opacity="0.5"/>`;
    for (let i = 0; i < 5; i++) {
      const y = 620 + i * 260;
      s += `<path d="M0 ${y} L1080 ${y}" stroke="#7d6448" stroke-width="5" opacity="0.5"/>`;
    }
    for (let x = 120; x < 1080; x += 280) s += `<path d="M${x} 1920 L${x} 600 Q${x} 420 ${x + 90} 380" fill="none" stroke="#6e573d" stroke-width="14" opacity="0.8"/>`;
    s += `<rect y="${opt.floor || 1500}" width="1080" height="${1920 - (opt.floor || 1500)}" fill="#5b4532"/>`;
    s += `<path d="M0 ${opt.floor || 1500} L1080 ${opt.floor || 1500}" stroke="${C.ink}" stroke-width="5"/>`;
    lamps.forEach((x) => {
      s += `<circle cx="${x}" cy="460" r="260" fill="url(#${p}_lamp)" opacity="0.8"/>`;
      s += `<g class="lamp"><path d="M${x} 300 L${x} 420" stroke="${C.ink}" stroke-width="5"/><path d="M${x - 56} 452 Q${x} 396 ${x + 56} 452 Z" fill="#3c3128" stroke="${C.ink}" stroke-width="5"/><circle cx="${x}" cy="454" r="14" fill="#ffe3a0"/></g>`;
    });
    return s;
  }

  // wooden plaque with carved stencil lines
  function plaque(x, y, w, h, lines) {
    let t = "";
    lines.forEach((l, i) => (t += `<text x="${x + w / 2}" y="${y + l.y}" text-anchor="middle" font-family="Oswald" font-weight="${l.w || 600}" font-size="${l.s}" letter-spacing="${l.ls || 4}" fill="${l.c || "#efe4cb"}">${l.t}</text>`));
    return `<g><rect x="${x + 8}" y="${y + 12}" width="${w}" height="${h}" rx="14" fill="#000" opacity="0.25"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#7a5a3a" stroke="${C.ink}" stroke-width="6"/>
      <rect x="${x + 22}" y="${y + 22}" width="${w - 44}" height="${h - 44}" rx="8" fill="#3d3a30" stroke="#b98d43" stroke-width="6"/>
      ${t}</g>`;
  }

  // cream paper for diagrams
  function paper() {
    reseed(31);
    let s = `<rect width="1080" height="1920" fill="#e9dfc8"/>`;
    for (let i = 0; i < 40; i++) s += `<circle cx="${(rnd() * 1080).toFixed(0)}" cy="${(rnd() * 1920).toFixed(0)}" r="${(40 + rnd() * 120).toFixed(0)}" fill="#d8ccb0" opacity="0.18"/>`;
    return s;
  }

  // falling junk from above
  function sandal(x, y, s = 1, r = 0) {
    return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-30 -80 C-46 -60 -46 60 -26 84 C-6 100 26 96 34 70 C44 30 40 -70 20 -88 C6 -98 -18 -96 -30 -80 Z" fill="#3b7fbf" stroke="${C.ink}" stroke-width="5"/>
      <path d="M-24 -66 C-34 -50 -34 52 -18 72 C-2 84 22 82 26 62 C34 26 30 -60 14 -74 C2 -82 -14 -80 -24 -66 Z" fill="#e8e3d6"/>
      <path d="M-26 0 Q0 -60 2 -62 Q4 -60 30 0" fill="none" stroke="#d63a2f" stroke-width="9" stroke-linecap="round"/><circle cx="2" cy="-62" r="6" fill="#d63a2f" stroke="${C.ink}" stroke-width="3"/></g>`;
  }
  function bottle(x, y, s = 1, r = 0) {
    return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-14 -110 L14 -110 L14 -80 C40 -60 40 -40 40 -20 L40 100 C40 112 -40 112 -40 100 L-40 -20 C-40 -40 -40 -60 -14 -80 Z" fill="#b9dcd6" fill-opacity="0.55" stroke="${C.ink}" stroke-width="5"/>
      <rect x="-17" y="-128" width="34" height="22" rx="4" fill="#3b6fbf" stroke="${C.ink}" stroke-width="4"/><rect x="-40" y="0" width="80" height="44" fill="#d9773c" stroke="${C.ink}" stroke-width="4"/>
      <path d="M-26 -30 L-26 80" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="0.5"/></g>`;
  }
  function kresek(x, y, s = 1, r = 0) {
    return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-60 -40 C-70 30 -50 90 0 96 C50 90 70 30 60 -40 C40 -30 30 -60 20 -96 C10 -60 -10 -60 -20 -96 C-30 -60 -40 -30 -60 -40 Z" fill="#e05a4e" fill-opacity="0.85" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M-30 0 C-20 30 -10 50 10 60 M20 -10 C30 20 30 40 24 60" fill="none" stroke="#a83a32" stroke-width="4" opacity="0.7"/></g>`;
  }

  // open sky above the sea
  function sky(p, opt = {}) {
    reseed(opt.seed || 12);
    let cl = "";
    for (let i = 0; i < 6; i++) {
      const x = rnd() * 1080, y = 200 + rnd() * 700, w = 180 + rnd() * 220;
      cl += `<g class="cloud" opacity="0.92"><ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w * 0.28}" fill="#f3f1ea"/><ellipse cx="${x - w * 0.3}" cy="${y - w * 0.16}" rx="${w * 0.45}" ry="${w * 0.3}" fill="#f3f1ea"/><ellipse cx="${x + w * 0.25}" cy="${y - w * 0.2}" rx="${w * 0.4}" ry="${w * 0.32}" fill="#f8f6f0"/><path d="M${x - w} ${y + 6} L${x + w} ${y + 6}" stroke="#c9d3d6" stroke-width="10" opacity="0.6"/></g>`;
    }
    return `<linearGradient id="${p}_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa4c4"/><stop offset="0.7" stop-color="#a9cbd8"/><stop offset="1" stop-color="#d6e6e6"/></linearGradient>
      <rect width="1080" height="1920" fill="url(#${p}_sky)"/><circle cx="820" cy="300" r="260" fill="#fff8e0" opacity="0.35" filter="url(#${p}_b30)"/>${cl}`;
  }
  function sea2(y, p) {
    // the sea seen from above the waterline
    let w = `M-20 ${y}`;
    for (let x = -20; x <= 1100; x += 80) w += ` Q${x + 40} ${y - 14} ${x + 80} ${y}`;
    return `<linearGradient id="${p}_sea2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f8597"/><stop offset="1" stop-color="#1d4a5e"/></linearGradient>
      <path d="${w} L1100 2600 L-20 2600 Z" fill="url(#${p}_sea2)" stroke="${C.ink}" stroke-width="4"/>
      <path d="M60 ${y + 60} l120 0 M380 ${y + 110} l90 0 M700 ${y + 70} l140 0 M200 ${y + 200} l110 0 M620 ${y + 240} l100 0" stroke="#cfe3e2" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`;
  }
  function gull(id, x, y, s = 1) {
    return `<g id="${id}" transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="26" ry="11" fill="#f4f4f0" stroke="${C.ink}" stroke-width="4"/>
      <path class="wing" d="M-4 -4 C-30 -40 -70 -36 -90 -20 C-60 -22 -30 -10 -4 4 Z" fill="#f4f4f0" stroke="${C.ink}" stroke-width="4"/>
      <path class="wing" d="M4 -4 C30 -40 70 -36 90 -20 C60 -22 30 -10 4 4 Z" fill="#dcdcd6" stroke="${C.ink}" stroke-width="4"/>
      <path d="M24 -2 L38 2 L24 6 Z" fill="#f2b84b" stroke="${C.ink}" stroke-width="3"/></g>`;
  }

  // wooden boat (side view) + fisherman with caping and rod; origin = waterline centre
  function boat(o = {}) {
    const id = o.id || "boat";
    return `<g id="${id}">
      <path d="M-380 -110 L380 -110 C350 -10 300 30 220 40 L-220 40 C-300 30 -350 -10 -380 -110 Z" fill="#8a5a36" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M-370 -84 L370 -84 M-340 -40 L340 -40 M-290 0 L290 0" stroke="#6d4428" stroke-width="7"/>
      <path d="M-380 -110 L380 -110" stroke="#c7d0cc" stroke-width="14"/><path d="M-380 -110 L380 -110" stroke="${C.ink}" stroke-width="4" opacity="0.6"/>
      <path d="M-200 -110 L-200 -40 M0 -110 L0 -40 M200 -110 L200 -40" stroke="#5c3a22" stroke-width="6"/>
      <g id="${id}-man" transform="translate(-60 -110)">
        <path d="M-56 0 L-50 -170 C-30 -196 30 -196 50 -170 L56 0 Z" fill="#c75b39" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M-50 -100 L50 -100" stroke="#a54a2e" stroke-width="8"/>
        <g id="${id}-head">
          <circle cx="0" cy="-250" r="66" fill="#a8734c" stroke="${C.ink}" stroke-width="5"/>
          <g id="${id}-eyes"><circle cx="-24" cy="-252" r="17" fill="#fbf7ee" stroke="${C.ink}" stroke-width="4"/><circle cx="24" cy="-252" r="17" fill="#fbf7ee" stroke="${C.ink}" stroke-width="4"/>
          <g id="${id}-pupils"><circle cx="-20" cy="-246" r="4.5" fill="${C.ink}"/><circle cx="28" cy="-246" r="4.5" fill="${C.ink}"/></g></g>
          <path d="M-30 -214 Q0 -222 30 -214" fill="none" stroke="#2a231d" stroke-width="6" stroke-linecap="round"/>
          <ellipse id="${id}-mouth" cx="4" cy="-206" rx="9" ry="3" fill="#5a2a26" stroke="${C.ink}" stroke-width="4"/>
          <path d="M-150 -276 L0 -360 L150 -276 C80 -262 -80 -262 -150 -276 Z" fill="#d9b56a" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/>
          <path d="M-100 -284 L0 -340 L100 -284 M-50 -270 L0 -350 L50 -270" fill="none" stroke="#a9853e" stroke-width="4"/>
        </g>
        <path d="M40 -140 L140 -96" stroke="#c75b39" stroke-width="26" stroke-linecap="round"/><path d="M40 -140 L140 -96" stroke="${C.ink}" stroke-width="32" stroke-linecap="round" opacity="0.0"/>
        <circle cx="146" cy="-94" r="15" fill="#a8734c" stroke="${C.ink}" stroke-width="4"/>
        <path id="${id}-rod" d="M110 -70 L420 -420" stroke="#4a3324" stroke-width="10" stroke-linecap="round"/>
      </g>
    </g>`;
  }

  // wrist depth gauge
  function gauge() {
    let ticks = "";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ticks += `<path d="M${(Math.sin(a) * 150).toFixed(1)} ${(-Math.cos(a) * 150).toFixed(1)} L${(Math.sin(a) * 175).toFixed(1)} ${(-Math.cos(a) * 175).toFixed(1)}" stroke="${C.ink}" stroke-width="${i % 3 ? 4 : 8}"/>`;
    }
    return `<g id="gauge">
      <path d="M-700 120 C-400 60 -200 40 -60 30 L-60 -30 C-200 -40 -400 -60 -700 -120 Z" fill="${C.suit}" stroke="${C.ink}" stroke-width="6"/>
      <rect x="-90" y="-250" width="180" height="500" rx="40" fill="#3d3a30" stroke="${C.ink}" stroke-width="6"/>
      <circle r="210" fill="${C.brass}" stroke="${C.ink}" stroke-width="7"/>
      <circle r="185" fill="#efe8d4" stroke="${C.ink}" stroke-width="5"/>${ticks}
      <text x="0" y="-110" text-anchor="middle" font-family="Oswald" font-weight="600" font-size="40" fill="${C.ink}">40</text>
      <text x="110" y="14" text-anchor="middle" font-family="Oswald" font-weight="600" font-size="40" fill="${C.ink}">10</text>
      <text x="0" y="140" text-anchor="middle" font-family="Oswald" font-weight="600" font-size="40" fill="${C.ink}">20</text>
      <text x="-110" y="14" text-anchor="middle" font-family="Oswald" font-weight="600" font-size="40" fill="${C.ink}">30</text>
      <text x="0" y="70" text-anchor="middle" font-family="Oswald" font-weight="500" font-size="26" letter-spacing="4" fill="#7a6a50">METER</text>
      <g id="gauge-needle"><path d="M0 18 L-10 0 L0 -160 L10 0 Z" fill="#c23a2e" stroke="${C.ink}" stroke-width="4"/></g>
      <circle r="16" fill="${C.ink}"/>
      <path d="M-140 -100 A170 170 0 0 1 -40 -168" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.5"/>
    </g>`;
  }

  // bubble trail
  function bubbles(n, seedv, cx, cy, spread, h) {
    reseed(seedv);
    let s = "";
    for (let i = 0; i < n; i++) {
      const r = 6 + rnd() * 16;
      s += `<circle cx="${(cx + (rnd() - 0.5) * spread).toFixed(0)}" cy="${(cy - rnd() * h).toFixed(0)}" r="${r.toFixed(0)}" fill="#dff1ec" fill-opacity="0.25" stroke="#eef8f4" stroke-width="3" opacity="0.85"/>`;
    }
    return s;
  }

  window.H = { C, defs, sea, fog, surface, snow, hull, fish, hook, kid, grandpa, diner, backHead, room, plaque, paper, sandal, bottle, kresek, sky, sea2, gull, boat, gauge, bubbles, rnd, reseed };
})();
