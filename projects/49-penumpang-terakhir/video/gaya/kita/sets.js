// Set pieces for Zombie Minimarket in the lit style (gradients, cast shadows). Each returns an SVG string.
// p = unique prefix per scene (gradient ids must not collide across scenes).
(function () {
  const rng = (seed) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };

  function defs(p) {
    return `<defs>` +
      `<linearGradient id="${p}-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c3346"/><stop offset="1" stop-color="#171b27"/></linearGradient>` +
      `<linearGradient id="${p}-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a40"/><stop offset="1" stop-color="#1c1c22"/></linearGradient>` +
      `<linearGradient id="${p}-steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a92a4"/><stop offset="0.45" stop-color="#5e6678"/><stop offset="1" stop-color="#363c4c"/></linearGradient>` +
      `<linearGradient id="${p}-slat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aa2b2"/><stop offset="0.5" stop-color="#6c7486"/><stop offset="1" stop-color="#4a5062"/></linearGradient>` +
      `<linearGradient id="${p}-shelf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd3da"/><stop offset="1" stop-color="#8a8f9a"/></linearGradient>` +
      `<radialGradient id="${p}-torch" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fff6dc" stop-opacity="0.55"/><stop offset="0.6" stop-color="#ffe9b0" stop-opacity="0.18"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></radialGradient>` +
      `<radialGradient id="${p}-emerg" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ff5a4a" stop-opacity="0.4"/><stop offset="1" stop-color="#ff5a4a" stop-opacity="0"/></radialGradient>` +
      `<radialGradient id="${p}-sh" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#000" stop-opacity="0.55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>` +
      `<linearGradient id="${p}-leak" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffb35c" stop-opacity="0.55"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></linearGradient>` +
      `</defs>`;
  }

  // wall with a tile/brick texture
  function wall(p, x, y, w, h, tile) {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${p}-wall)"/>`;
    const t = tile || 60;
    s += `<g stroke="#000" stroke-opacity="0.18" stroke-width="2">`;
    for (let yy = y + t; yy < y + h; yy += t) s += `<line x1="${x}" y1="${yy}" x2="${x + w}" y2="${yy}"/>`;
    for (let xx = x + t; xx < x + w; xx += t) s += `<line x1="${xx}" y1="${y}" x2="${xx}" y2="${y + h}"/>`;
    return s + `</g>`;
  }

  function floor(p, y, h) {
    return `<rect x="-200" y="${y}" width="1480" height="${h || 1920 - y}" fill="url(#${p}-floor)"/>` +
      `<g stroke="#000" stroke-opacity="0.22" stroke-width="3"><line x1="-200" y1="${y + 90}" x2="1280" y2="${y + 90}"/><line x1="-200" y1="${y + 230}" x2="1280" y2="${y + 230}"/>` +
      `<line x1="200" y1="${y}" x2="60" y2="${y + 600}"/><line x1="540" y1="${y}" x2="540" y2="${y + 600}"/><line x1="880" y1="${y}" x2="1020" y2="${y + 600}"/></g>`;
  }

  // steel storeroom door, front view; ids: p-door (leaf), p-handle, p-bolt
  function steelDoor(p, x, y, w, h) {
    return `<rect x="${x - 22}" y="${y - 22}" width="${w + 44}" height="${h + 22}" fill="#232836"/>` +
      `<g id="${p}-door"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${p}-steel)"/>` +
      `<rect x="${x + 30}" y="${y + 40}" width="${w - 60}" height="${h * 0.38}" rx="6" fill="none" stroke="#2e3442" stroke-width="5" opacity="0.6"/>` +
      `<rect x="${x + 30}" y="${y + 60 + h * 0.4}" width="${w - 60}" height="${h * 0.42}" rx="6" fill="none" stroke="#2e3442" stroke-width="5" opacity="0.6"/>` +
      `<rect x="${x + w / 2 - 70}" y="${y + 70}" width="140" height="44" rx="6" fill="#ffc93c"/><text x="${x + w / 2}" y="${y + 102}" text-anchor="middle" font-family="Oswald, sans-serif" font-weight="700" font-size="30" fill="#1b1b22">GUDANG</text>` +
      `<g id="${p}-handle"><rect x="${x + w - 80}" y="${y + h * 0.52}" width="54" height="16" rx="8" fill="#c9ced6"/><circle cx="${x + w - 72}" cy="${y + h * 0.52 + 8}" r="14" fill="#a4aab6"/></g>` +
      `<g id="${p}-bolt"><rect x="${x + w - 60}" y="${y + h * 0.44}" width="70" height="20" rx="4" fill="#d9dde4"/></g>` +
      `<rect x="${x}" y="${y}" width="10" height="${h}" fill="#c4cad6" opacity="0.4"/></g>` +
      `<rect x="${x}" y="${y + h - 8}" width="${w}" height="12" fill="#07080c"/>`;
  }

  // shelf unit, front view, filled with lit products; returns group
  function shelf(p, x, y, w, h, seed, dim) {
    const r = rng(seed || 3);
    const cols = ["#d94b3f", "#f0b43c", "#3f8fd9", "#4fb06a", "#e07a2f", "#8a5bd0", "#f2f2ea", "#2fb3b0"];
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#1a1e2a"/>`;
    const rows = Math.max(2, Math.round(h / 150));
    for (let i = 0; i < rows; i++) {
      const by = y + ((i + 1) * h) / rows;
      let xx = x + 8;
      while (xx < x + w - 40) {
        // belanjaan minimarket: kaleng, botol, kotak, bungkus mi (bukan batang tipis = terbaca buku)
        const jenis = Math.floor(r() * 4), c = cols[Math.floor(r() * cols.length)], dasar = by - 14;
        const ukur = [[44, 62], [32, 104], [66, 96], [84, 54]][jenis];
        const pw = ukur[0] + r() * 8, ph = ukur[1] + r() * 10, X = xx.toFixed(0), Y = (dasar - ph).toFixed(0), W = pw.toFixed(0), H = ph.toFixed(0);
        if (jenis === 0) s += `<rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="5" fill="${c}"/><rect x="${X}" y="${(dasar - ph * 0.66).toFixed(0)}" width="${W}" height="${(ph * 0.32).toFixed(0)}" fill="#f4f1e6"/><rect x="${X}" y="${(dasar - ph * 0.55).toFixed(0)}" width="${W}" height="6" fill="${c}"/><ellipse cx="${(xx + pw / 2).toFixed(0)}" cy="${Y}" rx="${(pw / 2).toFixed(0)}" ry="6" fill="#d7dbe2"/>`;
        else if (jenis === 1) s += `<rect x="${(xx + pw * 0.32).toFixed(0)}" y="${Y}" width="${(pw * 0.36).toFixed(0)}" height="12" rx="3" fill="#2a2e3a"/><path d="M${(xx + pw * 0.3).toFixed(0)} ${(dasar - ph + 12).toFixed(0)} h${(pw * 0.4).toFixed(0)} l${(pw * 0.3).toFixed(0)} 22 V${dasar.toFixed(0)} H${X} V${(dasar - ph + 34).toFixed(0)}Z" fill="${c}" opacity="0.92"/><rect x="${X}" y="${(dasar - ph * 0.5).toFixed(0)}" width="${W}" height="${(ph * 0.24).toFixed(0)}" fill="#f4f1e6"/>`;
        else if (jenis === 2) s += `<rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="3" fill="${c}"/><rect x="${X}" y="${Y}" width="${W}" height="14" fill="#000" opacity="0.18"/><circle cx="${(xx + pw / 2).toFixed(0)}" cy="${(dasar - ph * 0.5).toFixed(0)}" r="${(pw * 0.26).toFixed(0)}" fill="#f4f1e6"/><circle cx="${(xx + pw / 2).toFixed(0)}" cy="${(dasar - ph * 0.5).toFixed(0)}" r="${(pw * 0.13).toFixed(0)}" fill="${c}"/>`;
        else s += `<rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="16" fill="${c}"/><path d="M${X} ${(dasar - ph + 8).toFixed(0)} ${Array.from({ length: 8 }, (_, k) => `l${(pw / 16).toFixed(1)} -6 l${(pw / 16).toFixed(1)} 6`).join(" ")}" stroke="#000" stroke-opacity=".25" stroke-width="4" fill="none"/><ellipse cx="${(xx + pw / 2).toFixed(0)}" cy="${(dasar - ph * 0.48).toFixed(0)}" rx="${(pw * 0.3).toFixed(0)}" ry="${(ph * 0.24).toFixed(0)}" fill="#fff3c4"/>`;
        s += `<rect x="${X}" y="${Y}" width="${(pw * 0.28).toFixed(0)}" height="${H}" fill="#fff" opacity="0.14"/><rect x="${(xx + pw * 0.74).toFixed(0)}" y="${Y}" width="${(pw * 0.26).toFixed(0)}" height="${H}" fill="#000" opacity="0.2"/>`;
        xx += pw + 6;
      }
      // label harga kuning di tepi rak
      for (let lx = x + 30; lx < x + w - 60; lx += 140) s += `<rect x="${lx}" y="${(by - 4).toFixed(0)}" width="56" height="22" rx="3" fill="#ffd84d"/><rect x="${lx + 8}" y="${(by + 4).toFixed(0)}" width="30" height="5" fill="#1b1b22" opacity=".6"/>`;
      s += `<rect x="${x}" y="${(by - 14).toFixed(0)}" width="${w}" height="16" fill="url(#${p}-shelf)"/>`;
    }
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#05070c" opacity="${dim == null ? 0.35 : dim}"/>`;
    return `<g>${s}</g>`;
  }

  // rolling door from inside: horizontal slats; ids p-rd (whole), dents drawn by scene
  function rollingDoor(p, x, y, w, h) {
    let s = `<g id="${p}-rd"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#4a5062"/>`;
    for (let yy = y; yy < y + h; yy += 44) s += `<rect x="${x}" y="${yy}" width="${w}" height="40" fill="url(#${p}-slat)"/><rect x="${x}" y="${yy + 40}" width="${w}" height="4" fill="#2a2e3a"/>`;
    s += `<rect x="${x}" y="${y + h - 30}" width="${w}" height="30" fill="#3a3f4e"/><rect x="${x + w / 2 - 60}" y="${y + h - 26}" width="120" height="18" rx="6" fill="#20242e"/></g>`;
    s += `<rect x="${x}" y="${y + h}" width="${w}" height="10" fill="#ffb35c" opacity="0.6"/><rect x="${x}" y="${y + h - 120}" width="${w}" height="120" fill="url(#${p}-leak)" opacity="0.5"/>`;
    return s;
  }

  // cashier chair (side-ish front view) at floor point (x,y)
  function chair(x, y) {
    return `<g><ellipse cx="${x}" cy="${y + 6}" rx="150" ry="22" fill="#000" opacity="0.35"/>` +
      `<rect x="${x - 10}" y="${y - 200}" width="20" height="190" fill="#2a2e38"/><path d="M${x - 110} ${y} L${x} ${y - 30} L${x + 110} ${y}" stroke="#2a2e38" stroke-width="14" fill="none"/>` +
      `<rect x="${x - 120}" y="${y - 250}" width="240" height="56" rx="20" fill="#3a2a2e"/><rect x="${x - 120}" y="${y - 250}" width="240" height="14" rx="7" fill="#5a4048"/>` +
      `<rect x="${x - 100}" y="${y - 560}" width="200" height="300" rx="30" fill="#3a2a2e"/><rect x="${x - 100}" y="${y - 560}" width="60" height="300" rx="30" fill="#fff" opacity="0.06"/></g>`;
  }

  function counter(p, x, y, w) {
    return `<g><rect x="${x}" y="${y}" width="${w}" height="40" fill="#e6e1d6"/><rect x="${x}" y="${y + 40}" width="${w}" height="320" fill="#b8402e"/>` +
      `<rect x="${x}" y="${y + 40}" width="${w}" height="30" fill="#000" opacity="0.25"/><text x="${x + w / 2}" y="${y + 230}" text-anchor="middle" font-family="Oswald, sans-serif" font-weight="700" font-size="76" fill="#fff" opacity="0.85">MARTIKU</text></g>`;
  }

  // HTML phone: returns markup; screen content passed in
  function phone(id, left, top, w, screenHtml) {
    const h = w * 2;
    return `<div id="${id}" style="position:absolute;left:${left}px;top:${top}px;width:${w}px;height:${h}px;border-radius:${w * 0.13}px;background:#0d0e11;box-shadow:0 30px 70px rgba(0,0,0,.7), inset 0 0 0 4px #2a2c33;">` +
      `<div class="scr" style="position:absolute;inset:${w * 0.035}px;border-radius:${w * 0.1}px;overflow:hidden;font-family:Inter,Roboto,Arial,sans-serif;color:#fff;text-align:center;">${screenHtml}</div></div>`;
  }

  // Night city seen from a roof: sky, stars, far skyline, fires + smoke, optional stadium floodlights, dense lit mid-block.
  // hy = horizon (bottom of the far skyline). Groups: p-far, p-smoke, p-mid (for parallax).
  function city(p, hy, seed, stadiumX) {
    const r = rng(seed || 5);
    let s = `<defs>` +
      `<linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03050d"/><stop offset="0.45" stop-color="#0a0f2a"/><stop offset="0.7" stop-color="#1a1a3e"/><stop offset="0.86" stop-color="#352448"/><stop offset="1" stop-color="#5e3047"/></linearGradient>` +
      `<radialGradient id="${p}-fire" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ff7a2c" stop-opacity="0.85"/><stop offset="0.5" stop-color="#ff5a1c" stop-opacity="0.25"/><stop offset="1" stop-color="#ff5a1c" stop-opacity="0"/></radialGradient>` +
      `<radialGradient id="${p}-smk" cx="0.4" cy="0.35" r="0.6"><stop offset="0" stop-color="#5a4a62"/><stop offset="0.7" stop-color="#2e2438" stop-opacity="0.9"/><stop offset="1" stop-color="#2e2438" stop-opacity="0"/></radialGradient>` +
      `<radialGradient id="${p}-flood" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffffff" stop-opacity="0.95"/><stop offset="0.25" stop-color="#cfe6ff" stop-opacity="0.5"/><stop offset="1" stop-color="#9fcaff" stop-opacity="0"/></radialGradient>` +
      `<linearGradient id="${p}-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8ecff" stop-opacity="0.32"/><stop offset="1" stop-color="#d8ecff" stop-opacity="0"/></linearGradient>` +
      `</defs><rect width="1080" height="${hy + 60}" fill="url(#${p}-sky)"/>`;
    for (let i = 0; i < 60; i++) s += `<circle cx="${(r() * 1080).toFixed(0)}" cy="${(r() * hy * 0.7).toFixed(0)}" r="${(1 + r() * 2).toFixed(1)}" fill="#fff" opacity="${(0.25 + r() * 0.6).toFixed(2)}"/>`;
    // far skyline
    let far = "", x = -40;
    while (x < 1080) { const w = 60 + r() * 120, h = 60 + r() * 180; far += `<rect x="${x.toFixed(0)}" y="${(hy - h).toFixed(0)}" width="${w.toFixed(0)}" height="${(h + 40).toFixed(0)}" fill="#2a2140"/>`; x += w; }
    s += `<g id="${p}-far">${far}</g>`;
    // fires + smoke
    const sm = window.Hero ? window.Hero.smoke(160, hy - 40, hy * 0.55, 3, `${p}-smk`) + window.Hero.smoke(1000, hy - 30, hy * 0.45, 7, `${p}-smk`) : "";
    s += `<g id="${p}-smoke"><circle cx="160" cy="${hy - 30}" r="120" fill="url(#${p}-fire)"/><circle cx="1000" cy="${hy - 20}" r="100" fill="url(#${p}-fire)"/>${sm}</g>`;
    if (stadiumX != null) {
      const sx = stadiumX, sy = hy - 10;
      s += `<g id="${p}-stadium"><g stroke="#3a3656" stroke-width="5"><line x1="${sx - 120}" y1="${sy}" x2="${sx - 126}" y2="${sy - 150}"/><line x1="${sx + 120}" y1="${sy}" x2="${sx + 126}" y2="${sy - 150}"/></g>` +
        `<path d="M${sx - 126} ${sy - 150} L${sx - 200} ${sy + 20} L${sx - 40} ${sy + 20}z M${sx + 126} ${sy - 150} L${sx + 40} ${sy + 20} L${sx + 200} ${sy + 20}z" fill="url(#${p}-beam)"/>` +
        `<path d="M${sx - 140} ${sy} Q${sx} ${sy - 30} ${sx + 140} ${sy} L${sx + 130} ${sy + 30} L${sx - 130} ${sy + 30}z" fill="#2c2848"/>` +
        `<circle class="${p}-fl" cx="${sx - 126}" cy="${sy - 150}" r="60" fill="url(#${p}-flood)"/><circle class="${p}-fl" cx="${sx + 126}" cy="${sy - 150}" r="60" fill="url(#${p}-flood)"/></g>`;
    }
    // dense lit mid block
    let mid = ""; x = -40;
    while (x < 1080) {
      const w = 120 + r() * 90, top = hy - 30 + r() * 120;
      mid += `<rect x="${x.toFixed(0)}" y="${top.toFixed(0)}" width="${w.toFixed(0)}" height="${(1920 - top).toFixed(0)}" fill="${r() > 0.5 ? "#1d1934" : "#221d3a"}"/><rect x="${x.toFixed(0)}" y="${top.toFixed(0)}" width="${w.toFixed(0)}" height="5" fill="#3e3864"/>`;
      for (let wy = top + 30; wy < top + 520; wy += 46) for (let wx = x + 16; wx < x + w - 24; wx += 34) {
        const k = r();
        if (k > 0.84) mid += `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="16" height="22" fill="#ffb35c" opacity="${(0.4 + r() * 0.4).toFixed(2)}"/>`;
        else if (k > 0.5) mid += `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="16" height="22" fill="#0f0d1e" opacity="0.8"/>`;
      }
      x += w + 6;
    }
    return s + `<g id="${p}-mid">${mid}</g>`;
  }

  // flat roof surface with parapet from y down
  function roof(p, y) {
    return `<defs><linearGradient id="${p}-roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b3f52"/><stop offset="1" stop-color="#171a24"/></linearGradient></defs>` +
      `<rect x="-100" y="${y + 20}" width="1280" height="${1920 - y}" fill="url(#${p}-roof)"/>` +
      `<g stroke="#11131b" stroke-width="3" opacity="0.6"><line x1="-100" y1="${y + 140}" x2="1180" y2="${y + 140}"/><line x1="-100" y1="${y + 300}" x2="1180" y2="${y + 300}"/><line x1="200" y1="${y + 40}" x2="140" y2="1920"/><line x1="540" y1="${y + 40}" x2="540" y2="1920"/><line x1="880" y1="${y + 40}" x2="940" y2="1920"/></g>` +
      `<rect x="-100" y="${y}" width="1280" height="40" fill="#474c62"/><rect x="-100" y="${y}" width="1280" height="7" fill="#7a809a"/>`;
  }

  window.Sets = { defs, wall, floor, steelDoor, shelf, rollingDoor, chair, counter, phone, city, roof, rng };
})();
