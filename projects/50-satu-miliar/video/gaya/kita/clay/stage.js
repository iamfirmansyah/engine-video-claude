// Renderer, night lighting and post (GTAO -> depth of field -> bloom -> output).
import { THREE } from "./core.js";
import { RoomEnvironment } from "../../../lib/three/addons/RoomEnvironment.js";
import { EffectComposer } from "../../../lib/three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "../../../lib/three/addons/postprocessing/RenderPass.js";
import { GTAOPass } from "../../../lib/three/addons/postprocessing/GTAOPass.js";
import { BokehPass } from "../../../lib/three/addons/postprocessing/BokehPass.js";
import { UnrealBloomPass } from "../../../lib/three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "../../../lib/three/addons/postprocessing/OutputPass.js";
import { KID, DESK_Y, WIN } from "./room.js";

export function createStage(canvas, { width = 1080, height = 1920 } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(width, height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#0d0b18");
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.12;

  // dim cool ambience (night)
  const hemi = new THREE.HemisphereLight("#5a6aa8", "#1c1410", 0.35);
  scene.add(hemi);

  // warm desk lamp: main key, soft shadows
  const lamp = new THREE.SpotLight("#ffb36b", 2.2, 6, 1.1, 0.9, 1.2);
  lamp.castShadow = true;
  lamp.shadow.mapSize.set(2048, 2048);
  lamp.shadow.radius = 8;
  lamp.shadow.bias = -0.0004;
  scene.add(lamp, lamp.target);

  // moonlight through the window: cool rim on the characters' backs and a patch on the floor
  const moon = new THREE.DirectionalLight("#8fa8ff", 1.1);
  moon.position.set((WIN.x0 + WIN.x1) / 2 + 1.2, 3.6, -5);
  moon.target.position.set(-0.2, 0.6, 0.6);
  moon.castShadow = true;
  moon.shadow.mapSize.set(2048, 2048);
  moon.shadow.camera.left = -3;
  moon.shadow.camera.right = 3;
  moon.shadow.camera.top = 3;
  moon.shadow.camera.bottom = -3;
  moon.shadow.radius = 5;
  moon.shadow.bias = -0.0006;
  scene.add(moon, moon.target);

  // gentle front fill from camera-left so faces aren't crushed
  const fill = new THREE.DirectionalLight("#c9b8ff", 0.45);
  fill.position.set(-2.5, 2.4, 5);
  scene.add(fill);

  // laptop screen glow on the kid's face
  const screen = new THREE.PointLight("#a9c8ff", 0.35, 1.8, 2);
  screen.position.set(KID.x, DESK_Y + 0.45, 0.45);
  scene.add(screen);

  // glow from the web preview monitor onto the bot
  const monitor = new THREE.PointLight("#dfe6ff", 0.9, 1.8, 1.5);
  monitor.position.set(0.75, DESK_Y + 0.55, 0.85);
  scene.add(monitor);

  const camera = new THREE.PerspectiveCamera(34, width / height, 0.05, 40);

  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(1);
  composer.setSize(width, height);
  composer.addPass(new RenderPass(scene, camera));
  const ao = new GTAOPass(scene, camera, width, height);
  ao.output = GTAOPass.OUTPUT.Default;
  ao.blendIntensity = 1.0;
  ao.updateGtaoMaterial({ radius: 0.18, distanceExponent: 1.5, thickness: 1.5, scale: 1.2, samples: 16 });
  ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 });
  composer.addPass(ao);
  const bokeh = new BokehPass(scene, camera, { focus: 6.5, aperture: 0.0015, maxblur: 0.01 });
  composer.addPass(bokeh);
  const bloom = new UnrealBloomPass(new THREE.Vector2(width / 2, height / 2), 0.55, 0.6, 0.92);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  const kidHead = new THREE.Vector3(KID.x, 1.4, KID.z);
  // dof: { focus (distance), aperture, maxblur }; lampPos placed by the room
  const render = (dof = {}) => {
    const u = bokeh.uniforms;
    u.focus.value = dof.focus ?? camera.position.distanceTo(dof.target ?? kidHead);
    u.aperture.value = dof.aperture ?? 0.0015;
    u.maxblur.value = dof.maxblur ?? 0.01;
    composer.render();
  };
  const placeLamp = (pos) => {
    lamp.position.copy(pos);
    lamp.target.position.set(0.1, DESK_Y + 0.3, 0.3);
  };
  return { renderer, scene, camera, render, placeLamp, lights: { lamp, moon, fill, screen, hemi }, post: { ao, bokeh, bloom } };
}
