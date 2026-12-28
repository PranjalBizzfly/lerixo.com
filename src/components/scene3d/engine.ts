// One WebGL renderer for the whole site. A page scene borrows it while it is mounted, so moving between
// pages never piles up graphics contexts. Loaded lazily by PageScene.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { applyTheme, iconTile, sin, wave } from './kit';
import { MODELS, type ModelName } from './models';

export type SceneHandle = { setPlaying: (on: boolean) => void; setVisible: (on: boolean) => void; dispose: () => void };
export type SceneOptions = { host: HTMLElement; model: ModelName; iconSvg: string; seed: number; playing: boolean };

/** Moment shown while paused: far enough in for every model to be fully built up. */
const STILL_TIME = 2.6;

let renderer: THREE.WebGLRenderer | null = null;
let env: THREE.Texture | null = null;
function getRenderer() {
  if (renderer) return renderer;
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  const pmrem = new THREE.PMREMGenerator(renderer);
  env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  return renderer;
}

const isDark = () => document.documentElement.dataset.theme !== 'light';
const disposeTree = (o: THREE.Object3D) => o.traverse((c) => { if (c instanceof THREE.Mesh) (c.geometry as THREE.BufferGeometry).dispose(); });

export function mountScene({ host, model, iconSvg, seed, playing }: SceneOptions): SceneHandle {
  const gl = getRenderer();
  const scene = new THREE.Scene();
  scene.environment = env;
  scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight(0xffffff, 1.7);
  key.position.set(3, 4, 5);
  const rim = new THREE.DirectionalLight(0x6ee7b7, 1.1);
  rim.position.set(-4, 1, -3);
  scene.add(key, rim);
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 60);

  const built = MODELS[model]();
  const spin = new THREE.Group(); // turned by the visitor
  spin.add(built.root);
  scene.add(spin);

  // The icon tile takes one of four corners and one of three ways of moving.
  const corner = seed % 4, style = Math.floor(seed / 4) % 3;
  const tx = corner % 2 ? 1.62 : -1.62, ty = corner < 2 ? 1.02 : -1.02;
  let tile = new THREE.Group();
  let dark = isDark();
  const setTheme = () => { dark = isDark(); applyTheme(dark); disposeTree(tile); spin.remove(tile); tile = iconTile(iconSvg, dark); spin.add(tile); };
  setTheme();

  const pose = (t: number) => {
    built.tick(t);
    built.root.rotation.y = baseY + sin(t, 0.55, seed) * 0.32;
    built.root.position.y = sin(t, 1.1) * 0.05;
    tile.position.set(tx, ty + sin(t, 1.6, seed) * 0.09, 0.75);
    tile.rotation.set(sin(t, 1.2) * 0.12, -Math.sign(tx) * 0.35 + sin(t, 0.9) * 0.22, sin(t, 1.4) * 0.06);
    if (style === 1) tile.rotation.y += Math.PI * 2 * smooth((t % 5) / 5, 0.7, 0.95);
    if (style === 2) { const v = wave(t, 6); tile.position.x = tx * (1 - 0.18 * v); tile.position.z = 0.75 + v * 0.35; }
  };
  const smooth = (p: number, a: number, b: number) => { const v = Math.min(1, Math.max(0, (p - a) / (b - a))); return v * v * (3 - 2 * v); };
  const baseY = seed % 2 ? 0.28 : -0.28;
  built.root.rotation.x += 0.1;

  // ---- drag to turn: follows the pointer, keeps its momentum, then swings back to the front
  let rx = 0, ry = 0, vx = 0, vy = 0, drag: { id: number; x: number; y: number } | null = null;
  const down = (e: PointerEvent) => {
    if (e.button !== 0 || (e.target as Element).closest('button')) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    host.setPointerCapture(e.pointerId);
    host.dataset.dragging = 'true';
    request();
  };
  const move = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    vy = (e.clientX - drag.x) * 0.011;
    vx = e.pointerType === 'touch' ? 0 : (e.clientY - drag.y) * 0.007;
    ry += vy; rx = Math.max(-0.9, Math.min(0.9, rx + vx));
    drag.x = e.clientX; drag.y = e.clientY;
    request();
  };
  const up = (e: PointerEvent) => { if (drag?.id === e.pointerId) { drag = null; delete host.dataset.dragging; request(); } };
  host.addEventListener('pointerdown', down);
  host.addEventListener('pointermove', move);
  host.addEventListener('pointerup', up);
  host.addEventListener('pointercancel', up);

  // ---- loop: runs only while visible and playing (or while a drag is settling)
  let time = STILL_TIME, last = 0, raf = 0, visible = true, dead = false;
  const settle = (dt: number) => {
    if (drag) return true;
    const home = Math.round(ry / (Math.PI * 2)) * Math.PI * 2, f = Math.min(1, dt * 60);
    ry += vy * f; rx += vx * f;
    vy *= Math.pow(0.94, f); vx *= Math.pow(0.9, f);
    if (Math.abs(vy) < 0.02) ry += (home - ry) * Math.min(1, dt * 2.2);
    rx += (0 - rx) * Math.min(1, dt * 2.4);
    return Math.abs(ry - home) > 0.002 || Math.abs(rx) > 0.002 || Math.abs(vy) > 0.001;
  };
  const frame = (now: number) => {
    raf = 0;
    if (dead) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
    last = now;
    if (playing) time += dt;
    const moving = settle(dt);
    pose(time);
    spin.rotation.set(rx, ry, 0);
    gl.render(scene, camera);
    host.dataset.ready = 'true';
    if (visible && (playing || moving)) raf = requestAnimationFrame(frame); else last = 0;
  };
  const request = () => { if (!raf && !dead && visible) raf = requestAnimationFrame(frame); };

  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    gl.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep a 4.3 × 3.3 unit area in view whatever the shape of the box.
    const half = Math.tan((camera.fov * Math.PI) / 360);
    camera.position.set(0, 0.25, Math.max(3.3 / 2 / half, 4.3 / 2 / half / camera.aspect) + 0.9);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    request();
  };
  host.prepend(gl.domElement);
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  const themeWatch = new MutationObserver(() => { if (isDark() !== dark) { setTheme(); request(); } });
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  resize();

  return {
    setPlaying: (on) => { playing = on; request(); },
    setVisible: (on) => { visible = on; if (on) request(); else { cancelAnimationFrame(raf); raf = 0; last = 0; } },
    dispose: () => {
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      themeWatch.disconnect();
      host.removeEventListener('pointerdown', down);
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerup', up);
      host.removeEventListener('pointercancel', up);
      disposeTree(scene);
      if (gl.domElement.parentNode === host) gl.domElement.remove();
    },
  };
}
