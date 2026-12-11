// A small kos bedroom at night: window with city view, curtains, bed, shelf, desk, lamp, fan.
import { THREE, RoundedBoxGeometry, canvasTex, clay, mesh, rng, clothBump } from "./core.js";

export const DESK_Y = 0.64;
export const KID = { x: -0.32, y: 0.12, z: -0.18 };
export const WIN = { x0: 0.35, x1: 1.55, y0: 1.05, y1: 2.25 };
const WALL_Z = -1.6;

function woodTex(base, dark, planks, seed) {
  return canvasTex(1024, 1024, (ctx, w, h) => {
    const r = rng(seed);
    const ph = h / planks;
    for (let i = 0; i < planks; i++) {
      const shade = r() * 0.12 - 0.06;
      ctx.fillStyle = base;
      ctx.fillRect(0, i * ph, w, ph);
      ctx.fillStyle = shade > 0 ? `rgba(255,240,220,${shade})` : `rgba(0,0,0,${-shade})`;
      ctx.fillRect(0, i * ph, w, ph);
      ctx.strokeStyle = dark;
      ctx.globalAlpha = 0.25;
      for (let k = 0; k < 14; k++) {
        ctx.lineWidth = 1 + r() * 2;
        ctx.beginPath();
        const y = i * ph + r() * ph;
        ctx.moveTo(0, y);
        for (let x = 0; x <= w; x += 64) ctx.lineTo(x, y + Math.sin(x * 0.01 + k) * 3);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = "rgba(0,0,0,0.45)";
      ctx.fillRect(0, i * ph, w, 3);
      const cut = r() * w;
      ctx.fillRect(cut, i * ph, 3, ph);
    }
  });
}

function cityTex() {
  return canvasTex(2048, 1400, (ctx, w, h) => {
    const r = rng(99);
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#070b1e");
    sky.addColorStop(0.55, "#16234a");
    sky.addColorStop(0.8, "#3a3a6a");
    sky.addColorStop(1, "#2a2440");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.2 + r() * 0.6})`;
      const s = r() * 2.2;
      ctx.fillRect(r() * w, r() * h * 0.55, s, s);
    }
    // moon with halo
    const mx = w * 0.72,
      my = h * 0.2;
    const halo = ctx.createRadialGradient(mx, my, 30, mx, my, 260);
    halo.addColorStop(0, "rgba(220,230,255,0.45)");
    halo.addColorStop(1, "rgba(220,230,255,0)");
    ctx.fillStyle = halo;
    ctx.fillRect(mx - 300, my - 300, 600, 600);
    ctx.fillStyle = "#f4f1e4";
    ctx.beginPath();
    ctx.arc(mx, my, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(200,195,180,0.5)";
    for (const [dx, dy, rr] of [
      [-18, -10, 14],
      [16, 18, 10],
      [10, -24, 7],
    ]) {
      ctx.beginPath();
      ctx.arc(mx + dx, my + dy, rr, 0, Math.PI * 2);
      ctx.fill();
    }
    // three layers of buildings, far to near
    const layers = [
      { col: "#1c2342", top: 0.5, win: 0.25, ww: 6 },
      { col: "#141a33", top: 0.58, win: 0.35, ww: 8 },
      { col: "#0c1024", top: 0.68, win: 0.45, ww: 10 },
    ];
    for (const L of layers) {
      let x = -20;
      while (x < w) {
        const bw = 70 + r() * 170;
        const bh = h * (1 - L.top) * (0.45 + r() * 0.75);
        const y = h - bh;
        ctx.fillStyle = L.col;
        ctx.fillRect(x, y, bw, bh);
        if (r() > 0.75) ctx.fillRect(x + bw * 0.45, y - 40, 4, 40);
        for (let wy = y + 14; wy < h - 10; wy += L.ww * 2.6) {
          for (let wx = x + 8; wx < x + bw - 10; wx += L.ww * 2.2) {
            if (r() < L.win) {
              const warm = r() > 0.25;
              ctx.fillStyle = warm ? `rgba(255,${190 + r() * 50},${110 + r() * 60},${0.55 + r() * 0.45})` : `rgba(170,210,255,${0.5 + r() * 0.4})`;
              ctx.fillRect(wx, wy, L.ww, L.ww * 1.3);
            }
          }
        }
        x += bw + r() * 12;
      }
    }
    // a few red aviation lights
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = "#ff4040";
      ctx.beginPath();
      ctx.arc(r() * w, h * (0.45 + r() * 0.15), 4, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

function posterTex(kind) {
  return canvasTex(512, 720, (ctx, w, h) => {
    if (kind === 0) {
      ctx.fillStyle = "#e8553d";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#f6e7c8";
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.42, 150, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1f1d3a";
      ctx.font = "900 92px Nunito";
      ctx.textAlign = "center";
      ctx.fillText("CODE", w / 2, h * 0.82);
      ctx.font = "800 44px Nunito";
      ctx.fillText("tanpa ngoding", w / 2, h * 0.92);
      ctx.fillStyle = "#1f1d3a";
      ctx.font = "900 150px Nunito";
      ctx.fillText("</>", w / 2, h * 0.48);
    } else {
      ctx.fillStyle = "#1f3b5c";
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = ["#f2b84b", "#e8553d", "#6cc4a1"][i % 3];
        ctx.fillRect(40 + i * 72, h - 200 - i * 70, 56, 160 + i * 70);
      }
      ctx.fillStyle = "#f6e7c8";
      ctx.font = "900 70px Nunito";
      ctx.textAlign = "center";
      ctx.fillText("TO THE", w / 2, 120);
      ctx.fillText("MOON", w / 2, 195);
    }
  });
}

export function buildRoom(scene) {
  const g = new THREE.Group();
  scene.add(g);
  const R = {};

  // floor
  const floorTex = woodTex("#6b4a35", "#3a2418", 8, 3);
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(4, 4);
  const floor = mesh(new THREE.PlaneGeometry(10, 10), clay("#ffffff", { map: floorTex, rough: 0.55, bump: 0.3, sheen: 0 }), { cast: false });
  floor.rotation.x = -Math.PI / 2;
  g.add(floor);
  const rug = mesh(new THREE.CircleGeometry(1.1, 48), clay("#7a8fa6", { rough: 1, bumpMap: clothBump, bump: 2 }), { cast: false });
  rug.rotation.x = -Math.PI / 2;
  rug.scale.set(1.3, 1, 1);
  rug.position.set(-0.3, 0.004, 0.0);
  g.add(rug);

  // back wall with a window hole
  const wallM = clay("#5d5672", { rough: 0.95, bump: 0.5, sheen: 0 });
  const panel = (x0, x1, y0, y1) => {
    const p = mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), wallM, { cast: true });
    p.position.set((x0 + x1) / 2, (y0 + y1) / 2, WALL_Z);
    g.add(p);
  };
  panel(-5, WIN.x0, 0, 5);
  panel(WIN.x1, 5, 0, 5);
  panel(WIN.x0, WIN.x1, 0, WIN.y0);
  panel(WIN.x0, WIN.x1, WIN.y1, 5);
  // wall thickness around the opening
  const revealM = clay("#4e4862", { rough: 0.95, bump: 0.4, sheen: 0 });
  const rev = (w, h, d, x, y) => {
    const m = mesh(new THREE.BoxGeometry(w, h, d), revealM);
    m.position.set(x, y, WALL_Z - d / 2);
    g.add(m);
  };
  rev(0.04, WIN.y1 - WIN.y0, 0.2, WIN.x0 - 0.02, (WIN.y0 + WIN.y1) / 2);
  rev(0.04, WIN.y1 - WIN.y0, 0.2, WIN.x1 + 0.02, (WIN.y0 + WIN.y1) / 2);
  rev(WIN.x1 - WIN.x0, 0.04, 0.2, (WIN.x0 + WIN.x1) / 2, WIN.y1 + 0.02);
  // skirting board
  const skirt = mesh(new RoundedBoxGeometry(10, 0.1, 0.03, 2, 0.01), clay("#e6e0d2", { rough: 0.6 }));
  skirt.position.set(0, 0.05, WALL_Z + 0.015);
  g.add(skirt);

  // outside view (far plane), glowing city
  const out = new THREE.Mesh(new THREE.PlaneGeometry(7, 4.8), new THREE.MeshBasicMaterial({ map: cityTex(), color: new THREE.Color(1.15, 1.15, 1.25), fog: false }));
  out.position.set(1.0, 1.5, -4.2);
  g.add(out);
  R.outside = out;

  // window frame + grille + sill
  const frameM = clay("#ece6da", { rough: 0.5, bump: 0.3 });
  const bar = (w, h, x, y) => {
    const b = mesh(new RoundedBoxGeometry(w, h, 0.06, 2, 0.012), frameM);
    b.position.set(x, y, WALL_Z - 0.12);
    g.add(b);
  };
  const cx = (WIN.x0 + WIN.x1) / 2,
    cy = (WIN.y0 + WIN.y1) / 2;
  bar(0.06, WIN.y1 - WIN.y0, WIN.x0 + 0.03, cy);
  bar(0.06, WIN.y1 - WIN.y0, WIN.x1 - 0.03, cy);
  bar(WIN.x1 - WIN.x0, 0.06, cx, WIN.y0 + 0.03);
  bar(WIN.x1 - WIN.x0, 0.06, cx, WIN.y1 - 0.03);
  bar(0.04, WIN.y1 - WIN.y0, cx, cy);
  bar(WIN.x1 - WIN.x0, 0.04, cx, cy + 0.12);
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(WIN.x1 - WIN.x0, WIN.y1 - WIN.y0),
    new THREE.MeshPhysicalMaterial({ color: "#9fb4ff", roughness: 0.05, transparent: true, opacity: 0.08, clearcoat: 1, depthWrite: false }),
  );
  glass.position.set(cx, cy, WALL_Z - 0.13);
  g.add(glass);
  const sill = mesh(new RoundedBoxGeometry(WIN.x1 - WIN.x0 + 0.2, 0.05, 0.22, 2, 0.015), frameM);
  sill.position.set(cx, WIN.y0 - 0.02, WALL_Z + 0.06);
  g.add(sill);
  // small cactus on the sill
  const pot = mesh(new THREE.CylinderGeometry(0.06, 0.045, 0.09, 20), clay("#c4704a"));
  pot.position.set(WIN.x1 - 0.12, WIN.y0 + 0.05, WALL_Z + 0.06);
  g.add(pot);
  const cactus = mesh(new THREE.CapsuleGeometry(0.035, 0.08, 6, 12), clay("#5f8f5a", { bump: 1.5 }));
  cactus.position.set(WIN.x1 - 0.12, WIN.y0 + 0.15, WALL_Z + 0.06);
  g.add(cactus);

  // curtains: wavy cloth either side + rod
  const curtM = new THREE.MeshPhysicalMaterial({ color: "#7d8a6a", roughness: 0.95, bumpMap: clothBump, bumpScale: 2, sheen: 0.6, sheenColor: new THREE.Color("#c9d4b0"), side: THREE.DoubleSide });
  for (const [x, w] of [
    [WIN.x0 - 0.12, 0.42],
    [WIN.x1 + 0.12, 0.42],
  ]) {
    const geo = new THREE.PlaneGeometry(w, 1.65, 40, 8);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i),
        py = pos.getY(i);
      pos.setZ(i, Math.sin((px / w) * Math.PI * 7) * 0.035 * (0.7 + 0.3 * (py / 1.65 + 0.5)));
    }
    geo.computeVertexNormals();
    const c = mesh(geo, curtM);
    c.position.set(x, (WIN.y0 + WIN.y1) / 2 + 0.05, WALL_Z + 0.1);
    g.add(c);
  }
  const rod = mesh(new THREE.CylinderGeometry(0.015, 0.015, WIN.x1 - WIN.x0 + 1.0, 12), clay("#2b2b30", { rough: 0.4 }));
  rod.rotation.z = Math.PI / 2;
  rod.position.set(cx, WIN.y1 + 0.12, WALL_Z + 0.1);
  g.add(rod);

  // bed against the back wall, left
  const bed = new THREE.Group();
  bed.position.set(-1.35, 0, -1.08);
  g.add(bed);
  const bedFrame = mesh(new RoundedBoxGeometry(1.95, 0.25, 0.98, 3, 0.04), clay("#8a6446", { rough: 0.6 }));
  bedFrame.position.y = 0.15;
  bed.add(bedFrame);
  const mattress = mesh(new RoundedBoxGeometry(1.88, 0.18, 0.92, 4, 0.07), clay("#efe9df", { rough: 0.9, bumpMap: clothBump }));
  mattress.position.y = 0.36;
  bed.add(mattress);
  // rumpled blanket: subdivided plane with seeded lumps draped over the mattress
  {
    const geo = new THREE.PlaneGeometry(1.3, 1.1, 60, 50);
    const pos = geo.attributes.position;
    const r = rng(5);
    const lumps = Array.from({ length: 9 }, () => [r() * 1.3 - 0.65, r() * 1.1 - 0.55, 0.05 + r() * 0.07, 0.1 + r() * 0.2]);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        y = pos.getY(i);
      let z = 0;
      for (const [lx, ly, a, s] of lumps) z += a * Math.exp(-((x - lx) ** 2 + (y - ly) ** 2) / (s * s));
      // drape down the front edge
      const edge = Math.max(0, y - 0.42) / 0.13;
      pos.setZ(i, z - edge * edge * 0.22);
    }
    geo.computeVertexNormals();
    const blanket = mesh(geo, new THREE.MeshPhysicalMaterial({ color: "#3f6f86", roughness: 0.95, bumpMap: clothBump, bumpScale: 2.5, sheen: 0.8, sheenColor: new THREE.Color("#9fd0e6"), side: THREE.DoubleSide }));
    blanket.rotation.x = -Math.PI / 2;
    blanket.position.set(0.25, 0.47, 0.0);
    bed.add(blanket);
  }
  const pillow = mesh(new RoundedBoxGeometry(0.42, 0.13, 0.62, 5, 0.06), clay("#f3efe8", { rough: 0.9, bumpMap: clothBump, bump: 1.5 }));
  pillow.position.set(-0.68, 0.52, 0);
  pillow.rotation.z = 0.12;
  bed.add(pillow);
  const bolster = mesh(new THREE.CapsuleGeometry(0.08, 0.5, 8, 16), clay("#d9a14a", { rough: 0.9, bumpMap: clothBump }));
  bolster.rotation.x = Math.PI / 2;
  bolster.rotation.z = 0.3;
  bolster.position.set(-0.35, 0.55, 0.2);
  bed.add(bolster);

  // shelf with books above the bed
  const shelf = mesh(new RoundedBoxGeometry(1.0, 0.035, 0.22, 2, 0.01), clay("#8a6446", { rough: 0.6 }));
  shelf.position.set(-1.35, 1.95, WALL_Z + 0.11);
  g.add(shelf);
  {
    const r = rng(11);
    let x = -1.8;
    const cols = ["#c0503a", "#3f6f86", "#d9a14a", "#6a5a8c", "#e8e1d0", "#2d4a3a", "#b86b8a"];
    for (let i = 0; i < 9; i++) {
      const bw = 0.035 + r() * 0.03,
        bh = 0.18 + r() * 0.08;
      const b = mesh(new RoundedBoxGeometry(bw, bh, 0.16, 2, 0.006), clay(cols[i % cols.length], { rough: 0.7, bump: 0.4 }));
      b.position.set(x + bw / 2, 1.97 + bh / 2, WALL_Z + 0.11);
      if (i === 8) b.rotation.z = 0.35;
      g.add(b);
      x += bw + 0.006;
    }
    const plantPot = mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.1, 20), clay("#e8e1d0"));
    plantPot.position.set(-1.0, 2.02, WALL_Z + 0.11);
    g.add(plantPot);
    for (let i = 0; i < 6; i++) {
      const leaf = mesh(new THREE.SphereGeometry(0.05, 12, 8), clay("#4f8a5b", { bump: 0.6 }));
      leaf.scale.set(0.5, 1.4, 0.3);
      const a = (i / 6) * Math.PI * 2;
      leaf.position.set(-1.0 + Math.cos(a) * 0.04, 2.12, WALL_Z + 0.11 + Math.sin(a) * 0.04);
      leaf.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5);
      g.add(leaf);
    }
  }
  // posters
  [
    [-1.75, 1.35, 0.36, 0.5, 0, 0.04],
    [-0.95, 1.4, 0.3, 0.42, 1, -0.05],
  ].forEach(([x, y, w, h, kind, rot]) => {
    const p = mesh(new THREE.PlaneGeometry(w, h), clay("#ffffff", { map: posterTex(kind), rough: 0.7, bump: 0.2, sheen: 0 }), { cast: false });
    p.position.set(x, y, WALL_Z + 0.005);
    p.rotation.z = rot;
    g.add(p);
  });
  // wall clock showing 02:47
  {
    const clk = new THREE.Group();
    clk.position.set(0.0, 2.35, WALL_Z + 0.03);
    g.add(clk);
    const rim = mesh(new THREE.TorusGeometry(0.15, 0.022, 12, 40), clay("#2b2b30", { rough: 0.4 }));
    clk.add(rim);
    const faceM = new THREE.Mesh(new THREE.CircleGeometry(0.15, 40), clay("#f4f1e8", { rough: 0.6, bump: 0.1 }));
    clk.add(faceM);
    const hand = (len, w, ang) => {
      const m = mesh(new RoundedBoxGeometry(w, len, 0.008, 1, 0.003), clay("#1f1d24"));
      m.geometry.translate(0, len / 2, 0);
      m.position.z = 0.01;
      m.rotation.z = -ang;
      clk.add(m);
    };
    hand(0.08, 0.016, ((2 + 47 / 60) / 12) * Math.PI * 2);
    hand(0.12, 0.01, (47 / 60) * Math.PI * 2);
  }

  // standing fan (kipas angin) by the window
  {
    const fan = new THREE.Group();
    fan.position.set(1.95, 0, -1.0);
    fan.rotation.y = -0.5;
    g.add(fan);
    const fm = clay("#e4e7ee", { rough: 0.45, bump: 0.3 });
    const base = mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.05, 32), fm);
    base.position.y = 0.025;
    fan.add(base);
    const pole = mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.1, 12), fm);
    pole.position.y = 0.6;
    fan.add(pole);
    const headG = new THREE.Group();
    headG.position.y = 1.2;
    fan.add(headG);
    const motor = mesh(new THREE.CapsuleGeometry(0.07, 0.1, 6, 16), fm);
    motor.rotation.x = Math.PI / 2;
    motor.position.z = -0.08;
    headG.add(motor);
    const cage = mesh(new THREE.TorusGeometry(0.24, 0.008, 6, 48), fm);
    headG.add(cage);
    for (let i = 0; i < 12; i++) {
      const spoke = mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.48, 4), fm);
      spoke.rotation.z = (i / 12) * Math.PI;
      headG.add(spoke);
    }
    const blades = new THREE.Group();
    headG.add(blades);
    for (let i = 0; i < 3; i++) {
      const bl = mesh(new THREE.SphereGeometry(0.1, 16, 8), new THREE.MeshPhysicalMaterial({ color: "#7fb4d8", roughness: 0.3, transparent: true, opacity: 0.85 }));
      bl.scale.set(0.55, 1, 0.12);
      bl.position.y = 0.1;
      const holder = new THREE.Group();
      holder.rotation.z = (i / 3) * Math.PI * 2;
      holder.add(bl);
      blades.add(holder);
    }
    R.fanBlades = blades;
  }

  // gaming chair: group at the seat; back on a hinge so it can recline
  {
    const chairM = clay("#3b3f6e", { rough: 0.55, bump: 0.6 });
    const accent = clay("#c94f3d", { rough: 0.55, bump: 0.4 });
    const chair = new THREE.Group();
    chair.position.set(KID.x, KID.y + 0.42, KID.z);
    g.add(chair);
    const seat = mesh(new RoundedBoxGeometry(0.7, 0.12, 0.62, 5, 0.05), chairM);
    chair.add(seat);
    const hinge = new THREE.Group();
    hinge.position.set(0, 0.05, -0.3);
    chair.add(hinge);
    const back = mesh(new RoundedBoxGeometry(0.72, 1.05, 0.16, 5, 0.08), chairM);
    back.position.set(0, 0.58, -0.04);
    hinge.add(back);
    for (const s of [-1, 1]) {
      const st = mesh(new RoundedBoxGeometry(0.08, 0.95, 0.02, 2, 0.01), accent);
      st.position.set(s * 0.2, 0.58, 0.045);
      hinge.add(st);
    }
    const pillowC = mesh(new RoundedBoxGeometry(0.4, 0.16, 0.08, 4, 0.04), accent);
    pillowC.position.set(0, 1.03, 0.07);
    hinge.add(pillowC);
    for (const s of [-1, 1]) {
      const rest = mesh(new RoundedBoxGeometry(0.07, 0.05, 0.38, 3, 0.02), clay("#202024", { rough: 0.4 }));
      rest.position.set(s * 0.4, 0.25, -0.05);
      chair.add(rest);
      const post = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.2, 8), clay("#202024", { rough: 0.4 }));
      post.position.set(s * 0.4, 0.13, -0.05);
      chair.add(post);
    }
    const stem = mesh(new THREE.CylinderGeometry(0.035, 0.035, KID.y + 0.3, 12), clay("#202024", { rough: 0.3 }));
    stem.position.set(0, -(KID.y + 0.3) / 2, 0);
    chair.add(stem);
    R.chair = chair;
    R.chairBack = hinge;
  }

  // desk (light wood) with drawers
  const deskTex = woodTex("#a57b55", "#5c3b22", 4, 8);
  const deskM = clay("#ffffff", { map: deskTex, rough: 0.5, bump: 0.3, sheen: 0 });
  const top = mesh(new RoundedBoxGeometry(2.7, 0.06, 0.8, 3, 0.02), deskM);
  top.position.set(0.2, DESK_Y - 0.03, 0.75);
  g.add(top);
  const frontM = clay("#8e6747", { rough: 0.55, bump: 0.3 });
  const front = mesh(new RoundedBoxGeometry(2.6, DESK_Y - 0.06, 0.04, 2, 0.015), frontM);
  front.position.set(0.2, (DESK_Y - 0.06) / 2, 1.1);
  g.add(front);
  for (const [x, w] of [
    [-0.7, 0.7],
    [0.2, 0.7],
    [1.1, 0.7],
  ]) {
    const drawer = mesh(new RoundedBoxGeometry(w, 0.2, 0.03, 2, 0.012), clay("#9c7552", { rough: 0.5, bump: 0.3 }));
    drawer.position.set(x, DESK_Y - 0.17, 1.125);
    g.add(drawer);
    const knob = mesh(new THREE.SphereGeometry(0.02, 12, 10), clay("#2b2b30", { rough: 0.3 }));
    knob.position.set(x, DESK_Y - 0.17, 1.15);
    g.add(knob);
  }

  // desk lamp (left), its head is the warm key light source
  {
    const lamp = new THREE.Group();
    lamp.position.set(-1.0, DESK_Y, 0.55);
    g.add(lamp);
    const lm = clay("#2f3a4a", { rough: 0.35, bump: 0.2 });
    const b = mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.03, 24), lm);
    b.position.y = 0.015;
    lamp.add(b);
    const a1 = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.5, 8), lm);
    a1.position.set(0.05, 0.25, 0);
    a1.rotation.z = -0.25;
    lamp.add(a1);
    const a2 = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.38, 8), lm);
    a2.position.set(0.2, 0.52, 0);
    a2.rotation.z = -1.2;
    lamp.add(a2);
    const shade = mesh(new THREE.ConeGeometry(0.1, 0.14, 24, 1, true), new THREE.MeshPhysicalMaterial({ color: "#2f3a4a", roughness: 0.35, side: THREE.DoubleSide }));
    shade.position.set(0.36, 0.56, 0);
    shade.rotation.z = 0.6;
    lamp.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.4, 1.6) }));
    bulb.position.set(0.39, 0.52, 0);
    lamp.add(bulb);
    R.lampPos = new THREE.Vector3(-1.0 + 0.39, DESK_Y + 0.5, 0.55);
  }

  // desk clutter: mug, energy can, cup noodle, sticky notes
  {
    const mug = mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.11, 24), clay("#e9e4da", { rough: 0.4 }));
    mug.position.set(0.05, DESK_Y + 0.055, 1.0);
    g.add(mug);
    const handle = mesh(new THREE.TorusGeometry(0.03, 0.009, 8, 16), clay("#e9e4da", { rough: 0.4 }));
    handle.position.set(0.11, DESK_Y + 0.06, 1.0);
    g.add(handle);
    const coffee = mesh(new THREE.CircleGeometry(0.05, 20), clay("#3b2216", { rough: 0.2, bump: 0 }));
    coffee.rotation.x = -Math.PI / 2;
    coffee.position.set(0.05, DESK_Y + 0.1, 1.0);
    g.add(coffee);
    for (const [x, z, rot] of [
      [-0.75, 0.95, 0],
      [-0.66, 1.0, 1.4],
    ]) {
      const can = mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.12, 20), clay("#2e8c5a", { rough: 0.3, bump: 0.2 }));
      can.position.set(x, DESK_Y + (rot ? 0.033 : 0.06), z);
      can.rotation.z = rot;
      g.add(can);
    }
    const cup = mesh(new THREE.CylinderGeometry(0.07, 0.05, 0.12, 24), clay("#f3d36b", { rough: 0.6 }));
    cup.position.set(1.42, DESK_Y + 0.06, 0.95);
    g.add(cup);
    const lid = mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.008, 24), clay("#e9e4da", { rough: 0.4 }));
    lid.position.set(1.42, DESK_Y + 0.124, 0.95);
    lid.rotation.x = 0.25;
    g.add(lid);
  }

  return { group: g, R };
}

// laptop: base + lid; screen faces the kid (-z), back with sticker faces camera
export function buildLaptop() {
  const g = new THREE.Group();
  const shell = clay("#b8bcc8", { rough: 0.35, bump: 0.15, sheen: 0.1 });
  const base = mesh(new RoundedBoxGeometry(0.62, 0.025, 0.42, 3, 0.01), shell);
  g.add(base);
  const lid = new THREE.Group();
  lid.position.set(0, 0.012, 0.2);
  lid.rotation.x = 0.28;
  g.add(lid);
  const lidBox = mesh(new RoundedBoxGeometry(0.62, 0.42, 0.018, 3, 0.008), shell);
  lidBox.position.y = 0.21;
  lid.add(lidBox);
  const stickers = canvasTex(512, 340, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#1b1530";
    ctx.beginPath();
    ctx.roundRect(20, 40, 230, 100, 50);
    ctx.fill();
    ctx.fillStyle = "#8be0a4";
    ctx.font = "900 56px Nunito";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("ship it", 135, 92);
    ctx.fillStyle = "#f2b84b";
    ctx.beginPath();
    ctx.arc(390, 120, 70, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1b1530";
    ctx.font = "900 40px Nunito";
    ctx.fillText("vibe", 390, 105);
    ctx.fillText("only", 390, 145);
    ctx.fillStyle = "#e8553d";
    ctx.beginPath();
    ctx.roundRect(120, 210, 260, 90, 18);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = "900 44px Nunito";
    ctx.fillText("no bugs™", 250, 255);
  });
  const sticker = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.266), new THREE.MeshStandardMaterial({ map: stickers, roughness: 0.4, transparent: true }));
  sticker.position.set(0.0, 0.22, 0.0101);
  lid.add(sticker);
  const scr = canvasTex(1024, 680, () => {});
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.385), new THREE.MeshBasicMaterial({ map: scr, color: new THREE.Color(0.85, 0.85, 0.85) }));
  screen.position.set(0, 0.21, -0.0101);
  screen.rotation.y = Math.PI;
  lid.add(screen);
  // keyboard keys
  const keyM = clay("#3a3d48", { rough: 0.5, bump: 0.1 });
  const keys = new THREE.InstancedMesh(new RoundedBoxGeometry(0.036, 0.008, 0.034, 1, 0.004), keyM, 4 * 13);
  const m4 = new THREE.Matrix4();
  let k = 0;
  for (let row = 0; row < 4; row++)
    for (let col = 0; col < 13; col++) {
      m4.makeTranslation(-0.264 + col * 0.044, 0.016, -0.12 + row * 0.044);
      keys.setMatrixAt(k++, m4);
    }
  keys.castShadow = keys.receiveShadow = true;
  g.add(keys);
  const keyLocal = (row, col) => new THREE.Vector3(-0.264 + col * 0.044, 0.02, -0.12 + row * 0.044);
  // press: list of [row, col, depth 0..1]
  g.userData.pressKeys = (pressed) => {
    let i = 0;
    for (let row = 0; row < 4; row++)
      for (let col = 0; col < 13; col++) {
        const pr = pressed.find(([r, c]) => r === row && c === col);
        m4.makeTranslation(-0.264 + col * 0.044, 0.016 - (pr ? pr[2] * 0.005 : 0), -0.12 + row * 0.044);
        keys.setMatrixAt(i++, m4);
      }
    keys.instanceMatrix.needsUpdate = true;
  };
  g.userData.keyWorld = (row, col) => g.localToWorld(keyLocal(row, col));
  const pad = mesh(new RoundedBoxGeometry(0.2, 0.004, 0.11, 1, 0.002), clay("#a8acb8", { rough: 0.3, bump: 0.1 }));
  pad.position.set(0, 0.014, 0.13);
  g.add(pad);
  g.userData.screenTex = scr;
  g.userData.lid = lid;
  return g;
}

// web preview board on an easel-like stand, faces camera
export function buildWebBoard() {
  const g = new THREE.Group();
  const frame = mesh(new RoundedBoxGeometry(0.98, 0.66, 0.04, 3, 0.02), clay("#2a2a32", { rough: 0.35, bump: 0.1 }));
  g.add(frame);
  const tex = canvasTex(1200, 800, () => {});
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.94, 0.62), new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(0.9, 0.9, 0.9) }));
  face.position.z = 0.0215;
  g.add(face);
  const neck = mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.22, 12), clay("#2a2a32", { rough: 0.35 }));
  neck.position.set(0, -0.42, -0.04);
  g.add(neck);
  const foot = mesh(new RoundedBoxGeometry(0.3, 0.025, 0.2, 2, 0.01), clay("#2a2a32", { rough: 0.35 }));
  foot.position.set(0, -0.53, -0.04);
  g.add(foot);
  g.userData.tex = tex;
  return g;
}
