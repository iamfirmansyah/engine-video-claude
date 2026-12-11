// Cel-shaded stage: MeshToonMaterial (4-step ramp) + ink lines from a depth/normal edge pass,
// film grain, optional fisheye + round vignette (door peephole), light bloom.
import { THREE } from "./core.js";
import { EffectComposer } from "../../../lib/three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "../../../lib/three/addons/postprocessing/RenderPass.js";
import { Pass, FullScreenQuad } from "../../../lib/three/addons/postprocessing/Pass.js";
import { UnrealBloomPass } from "../../../lib/three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "../../../lib/three/addons/postprocessing/OutputPass.js";

export const ramp = (() => {
  const t = new THREE.DataTexture(new Uint8Array([46, 118, 196, 255]), 4, 1, THREE.RedFormat);
  t.minFilter = t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
})();

// faded palette: pull saturation down a little so nothing reads as bright kids' plastic
export function toonMat(color, o = {}) {
  const c = new THREE.Color(color);
  if (!o.raw) c.offsetHSL(0, -0.12, 0);
  return new THREE.MeshToonMaterial({ color: c, gradientMap: ramp, ...o, raw: undefined });
}

// convert every lit material under root (clay/physical from the reused rigs) to toon
export function toonify(root) {
  const cache = new Map();
  const conv = (m) => {
    if (!m || m.isMeshToonMaterial || m.isMeshBasicMaterial || m.isShaderMaterial || m.isMeshNormalMaterial) return m;
    if (!cache.has(m)) {
      const t = toonMat(m.color, { map: m.map ?? null, transparent: m.transparent, opacity: m.opacity, side: m.side, depthWrite: m.depthWrite });
      if (m.emissive) t.emissive.copy(m.emissive);
      cache.set(m, t);
    }
    return cache.get(m);
  };
  root.traverse((o) => {
    if (o.isMesh) o.material = Array.isArray(o.material) ? o.material.map(conv) : conv(o.material);
  });
}

const INK_FS = /* glsl */ `
uniform sampler2D tDiffuse, tNormal, tDepth;
uniform vec2 res;
uniform float near, far, time, grain, fish, ink;
varying vec2 vUv;
float lin(float d) { float z = d * 2.0 - 1.0; return 2.0 * near * far / (far + near - z * (far - near)); }
vec2 warp(vec2 uv) {
  if (fish <= 0.0) return uv;
  vec2 c = uv - 0.5;
  float a = res.x / res.y;
  c.x *= a;
  c *= 1.0 + fish * dot(c, c) * 1.8;
  c.x /= a;
  return c / (1.0 + fish * 0.45) + 0.5;
}
void main() {
  vec2 uv = warp(vUv);
  vec2 px = 2.2 / res;
  float d0 = lin(texture2D(tDepth, uv).x);
  vec3 n0 = texture2D(tNormal, uv).xyz;
  float dd = 0.0, nn = 0.0;
  vec2 o[8];
  o[0] = vec2(1, 0); o[1] = vec2(-1, 0); o[2] = vec2(0, 1); o[3] = vec2(0, -1);
  o[4] = vec2(1, 1); o[5] = vec2(-1, -1); o[6] = vec2(1, -1); o[7] = vec2(-1, 1);
  for (int i = 0; i < 8; i++) {
    vec2 q = uv + o[i] * px;
    dd += max(0.0, lin(texture2D(tDepth, q).x) - d0);
    nn += distance(texture2D(tNormal, q).xyz, n0);
  }
  float eD = smoothstep(0.04, 0.11, dd / d0);
  float eN = smoothstep(0.55, 1.2, nn);
  float e = max(eD, eN) * ink * (1.0 - smoothstep(6.0, 14.0, d0) * 0.6);
  vec4 col = texture2D(tDiffuse, uv);
  col.rgb = mix(col.rgb, vec3(0.012, 0.012, 0.03), clamp(e, 0.0, 1.0) * 0.92);
  float g = fract(sin(dot(vUv * res + time * 61.7, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  col.rgb *= 1.0 + g * grain;
  if (fish > 0.0) {
    vec2 c = (vUv - 0.5) * vec2(res.x / res.y, 1.0);
    col.rgb *= smoothstep(0.47, 0.41, length(c));
  }
  gl_FragColor = col;
}`;

class InkPass extends Pass {
  constructor(scene, camera, w, h) {
    super();
    this.scene = scene;
    this.camera = camera;
    this.nt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType });
    this.nt.depthTexture = new THREE.DepthTexture(w, h);
    this.nmat = new THREE.MeshNormalMaterial();
    this.uniforms = {
      tDiffuse: { value: null },
      tNormal: { value: this.nt.texture },
      tDepth: { value: this.nt.depthTexture },
      res: { value: new THREE.Vector2(w, h) },
      near: { value: camera.near },
      far: { value: camera.far },
      time: { value: 0 },
      grain: { value: 0.09 },
      fish: { value: 0 },
      ink: { value: 1 },
    };
    this.fsq = new FullScreenQuad(
      new THREE.ShaderMaterial({ uniforms: this.uniforms, vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: INK_FS }),
    );
    this._cc = new THREE.Color();
  }
  render(renderer, writeBuffer, readBuffer) {
    const { scene, camera } = this;
    const bg = scene.background,
      mask = camera.layers.mask,
      au = renderer.shadowMap.autoUpdate,
      ca = renderer.getClearAlpha();
    renderer.getClearColor(this._cc);
    scene.background = null;
    scene.overrideMaterial = this.nmat;
    camera.layers.set(0); // decals / light streaks live on layer 1: no ink around them
    renderer.shadowMap.autoUpdate = false;
    renderer.setRenderTarget(this.nt);
    renderer.setClearColor(0x000000, 0);
    renderer.clear();
    renderer.render(scene, camera);
    scene.background = bg;
    scene.overrideMaterial = null;
    camera.layers.mask = mask;
    renderer.shadowMap.autoUpdate = au;
    renderer.setClearColor(this._cc, ca);
    this.uniforms.tDiffuse.value = readBuffer.texture;
    this.uniforms.near.value = camera.near;
    this.uniforms.far.value = camera.far;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    this.fsq.render(renderer);
  }
  setSize(w, h) {
    this.nt.setSize(w, h);
    this.uniforms.res.value.set(w, h);
  }
}

export function createStage(canvas, { width = 1080, height = 1920 } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(width, height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap; // hard edges suit the cel look

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#070a18");
  const camera = new THREE.PerspectiveCamera(92, width / height, 0.03, 30);
  camera.layers.enable(1);

  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(1);
  composer.setSize(width, height);
  composer.addPass(new RenderPass(scene, camera));
  const ink = new InkPass(scene, camera, width, height);
  composer.addPass(ink);
  const bloom = new UnrealBloomPass(new THREE.Vector2(width / 2, height / 2), 0.3, 0.5, 0.95);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  return { renderer, scene, camera, composer, ink: ink.uniforms, bloom, render: () => composer.render() };
}
