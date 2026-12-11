// Shared helpers: seeded rng, canvas textures, clay materials, palette.
import * as THREE from "../../../lib/three/three.module.js";
import { RoundedBoxGeometry } from "../../../lib/three/addons/RoundedBoxGeometry.js";

export { THREE, RoundedBoxGeometry };

export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const lerp = (a, b, k) => a + (b - a) * k;
export const clamp01 = (x) => Math.min(1, Math.max(0, x));
export const smooth = (x) => {
  x = clamp01(x);
  return x * x * (3 - 2 * x);
};

export function canvasTex(w, h, draw, { srgb = true, repeat = null } = {}) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  if (repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
  }
  tex.userData.ctx = ctx;
  tex.userData.canvas = c;
  return tex;
}

// clay: soft blobs + fingerprint-like arcs, used as bump
export const clayBump = canvasTex(
  1024,
  1024,
  (ctx, w, h) => {
    const r = rng(7);
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 3500; i++) {
      const x = r() * w,
        y = r() * h,
        rad = 3 + r() * 16,
        v = 105 + r() * 50;
      ctx.fillStyle = `rgba(${v},${v},${v},0.22)`;
      ctx.beginPath();
      ctx.ellipse(x, y, rad, rad * (0.4 + r() * 0.6), r() * 3.14, 0, Math.PI * 2);
      ctx.fill();
    }
    // fingerprint swirls
    ctx.lineWidth = 1.4;
    for (let i = 0; i < 26; i++) {
      const cx = r() * w,
        cy = r() * h,
        rot = r() * 3.14;
      for (let k = 0; k < 9; k++) {
        const v = k % 2 ? 150 : 100;
        ctx.strokeStyle = `rgba(${v},${v},${v},0.35)`;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 6 + k * 4, 4 + k * 3, rot, 0.3, Math.PI * 1.6);
        ctx.stroke();
      }
    }
  },
  { srgb: false, repeat: [1.5, 1.5] },
);

export const knitBump = canvasTex(
  256,
  256,
  (ctx, w, h) => {
    // vertical ribs (rib-knit beanie), each rib a column of small stitch bumps
    ctx.fillStyle = "#3a3a3a";
    ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 32) {
      const g = ctx.createLinearGradient(x, 0, x + 32, 0);
      g.addColorStop(0, "#3a3a3a");
      g.addColorStop(0.5, "#c8c8c8");
      g.addColorStop(1, "#3a3a3a");
      ctx.fillStyle = g;
      ctx.fillRect(x, 0, 32, h);
      ctx.fillStyle = "rgba(40,40,40,0.35)";
      for (let y = 0; y < h; y += 16) ctx.fillRect(x + 6, y, 20, 2);
    }
  },
  { srgb: false, repeat: [28, 3] },
);

// soft vertical folds for cloth
export const clothBump = canvasTex(
  512,
  512,
  (ctx, w, h) => {
    const r = rng(21);
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 40; i++) {
      const x = r() * w;
      const g = ctx.createLinearGradient(x - 20, 0, x + 20, 0);
      const v = r() > 0.5 ? 160 : 90;
      g.addColorStop(0, "rgba(128,128,128,0)");
      g.addColorStop(0.5, `rgba(${v},${v},${v},0.5)`);
      g.addColorStop(1, "rgba(128,128,128,0)");
      ctx.fillStyle = g;
      ctx.save();
      ctx.translate(x, h / 2);
      ctx.rotate((r() - 0.5) * 0.5);
      ctx.fillRect(-20, -h, 40, h * 2);
      ctx.restore();
    }
    for (let i = 0; i < 20000; i++) {
      const v = 110 + r() * 40;
      ctx.fillStyle = `rgba(${v},${v},${v},0.25)`;
      ctx.fillRect(r() * w, r() * h, 1.5, 1.5);
    }
  },
  { srgb: false },
);

export function clay(color, { rough = 0.62, bump = 1.0, map = null, sheen = 0.25, bumpMap = clayBump } = {}) {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: rough,
    metalness: 0,
    bumpMap,
    bumpScale: bump,
    map,
    sheen,
    sheenRoughness: 0.7,
    sheenColor: new THREE.Color(color).lerp(new THREE.Color("#ffffff"), 0.35),
  });
}

export function skinMat() {
  return new THREE.MeshPhysicalMaterial({
    color: "#F0BC98",
    roughness: 0.5,
    bumpMap: clayBump,
    bumpScale: 0.35,
    sheen: 0.6,
    sheenRoughness: 0.6,
    sheenColor: new THREE.Color("#ff9c84"),
  });
}

export function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast;
  m.receiveShadow = receive;
  return m;
}

export const C = {
  blush: "#EE8580",
  beanie: "#C9952F",
  jersey: "#E9DDC3",
  navy: "#2B2D52",
  pants: "#23242F",
  shoe: "#EDEDF0",
  hair: "#33241D",
  bot: "#C2603A",
  ink: "#17130F",
};

export function fontsReady() {
  const fams = ["900 40px Nunito", "800 40px Nunito", "700 40px Nunito", "italic 900 40px Nunito", "700 22px 'JetBrains Mono'"];
  return Promise.race([Promise.all(fams.map((f) => document.fonts.load(f))), new Promise((r) => setTimeout(r, 3000))]);
}
