import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { scenes, type SceneId } from './scenes';

export interface World {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  /** Shared by every material: seconds elapsed and device pixel ratio. */
  uniforms: { uTime: { value: number }; uDpr: { value: number } };
  small: boolean;
}

export interface Actor {
  bloom?: { strength: number; radius: number; threshold: number };
  /** `pointer` is eased, in normalised device coordinates. */
  update?: (t: number, pointer: THREE.Vector2) => void;
  resize?: (aspect: number) => void;
}

/** Mounts a scene in `host` and returns a function that removes it. */
export function mountStage(host: HTMLElement, id: SceneId) {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({
    antialias: false,
    powerPreference: 'high-performance',
  });
  const small = host.clientWidth < 640;
  const dpr = Math.min(window.devicePixelRatio || 1, small ? 2 : 1.75);
  renderer.setPixelRatio(dpr);
  renderer.toneMapping = THREE.NeutralToneMapping;

  const canvas = renderer.domElement;
  canvas.style.cssText =
    'position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity 1.2s ease';
  host.appendChild(canvas);

  const world: World = {
    scene: new THREE.Scene(),
    camera: new THREE.PerspectiveCamera(35, 1, 0.1, 100),
    uniforms: { uTime: { value: 0 }, uDpr: { value: dpr } },
    small,
  };
  world.scene.background = new THREE.Color(0x000000);
  const actor = scenes[id](world);

  const composer = new EffectComposer(
    renderer,
    new THREE.WebGLRenderTarget(1, 1, {
      type: THREE.HalfFloatType,
      samples: 4,
    }),
  );
  const { strength, radius, threshold } = actor.bloom ?? {
    strength: 0.06,
    radius: 0.5,
    threshold: 0.4,
  };
  const bloom = new UnrealBloomPass(
    new THREE.Vector2(1, 1),
    strength,
    radius,
    threshold,
  );
  composer.addPass(new RenderPass(world.scene, world.camera));
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  const target = new THREE.Vector2();
  const pointer = new THREE.Vector2();
  let raf = 0;
  let last = 0;
  // Begin part-way in, so the first frame is already composed.
  let time = 12;

  const render = () => {
    world.uniforms.uTime.value = time;
    pointer.lerp(target, 0.05);
    actor.update?.(time, pointer);
    composer.render();
  };
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    composer.setPixelRatio(dpr);
    composer.setSize(w, h);
    world.camera.aspect = w / h;
    actor.resize?.(w / h);
    world.camera.updateProjectionMatrix();
    render();
  };
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    time += Math.min((now - last) / 1000, 0.05);
    last = now;
    render();
  };
  const move = (event: PointerEvent) => {
    const box = host.getBoundingClientRect();
    target.set(
      THREE.MathUtils.clamp(
        ((event.clientX - box.left) / box.width) * 2 - 1,
        -1,
        1,
      ),
      THREE.MathUtils.clamp(
        1 - ((event.clientY - box.top) / box.height) * 2,
        -1,
        1,
      ),
    );
  };

  const sizes = new ResizeObserver(resize);
  sizes.observe(host);
  const views = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(raf);
    if (entry.isIntersecting && !still) {
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }
  });
  views.observe(host);
  if (!still) window.addEventListener('pointermove', move, { passive: true });
  resize();
  canvas.style.opacity = '1';

  return () => {
    cancelAnimationFrame(raf);
    sizes.disconnect();
    views.disconnect();
    window.removeEventListener('pointermove', move);
    world.scene.traverse((object) => {
      const mesh = object as THREE.Mesh;
      mesh.geometry?.dispose();
      (mesh.material as THREE.Material | undefined)?.dispose();
    });
    bloom.dispose();
    composer.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}
