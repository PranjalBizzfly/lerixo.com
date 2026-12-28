// Small modelling kit for the page scenes: shared materials, primitive helpers and timing curves.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';

const mat = (color: number, roughness = 0.42, metalness = 0.05) => new THREE.MeshStandardMaterial({ color, roughness, metalness });

export const M = {
  main: mat(0x10b981), deep: mat(0x047857), mint: mat(0x86efc5), paper: mat(0xffffff, 0.6), line: mat(0xb7cbc2, 0.7),
  ink: mat(0x1f3a30), steel: mat(0x93a89d, 0.3, 0.55), gold: mat(0xf5b83d, 0.28, 0.45), coral: mat(0xf2705a), sky: mat(0x5fd3a8),
  glow: new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.9 }),
  glass: new THREE.MeshStandardMaterial({ color: 0xbff3df, roughness: 0.1, transparent: true, opacity: 0.38, depthWrite: false }),
};
export type Mat = THREE.Material;

/** Dark parts get lighter on the dark theme so they never sink into the page. */
export function applyTheme(dark: boolean) {
  M.ink.color.set(dark ? 0x4f7d69 : 0x1f3a30);
  M.paper.color.set(dark ? 0xdfe8ec : 0xffffff);
  M.line.color.set(dark ? 0x8fab9e : 0xb7cbc2);
  M.deep.color.set(dark ? 0x07976c : 0x047857);
}

type Obj = THREE.Object3D;
const put = <T extends Obj>(o: T, x = 0, y = 0, z = 0) => { o.position.set(x, y, z); return o; };

export const box = (w: number, h: number, d: number, m: Mat, x = 0, y = 0, z = 0, r = 0.06) =>
  put(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.02, h / 2.02, d / 2.02)), m), x, y, z);
export const cyl = (top: number, bottom: number, h: number, m: Mat, x = 0, y = 0, z = 0, seg = 40) =>
  put(new THREE.Mesh(new THREE.CylinderGeometry(top, bottom, h, seg), m), x, y, z);
/** Flat disc facing the camera. */
export const disc = (r: number, d: number, m: Mat, x = 0, y = 0, z = 0, seg = 40) => { const c = cyl(r, r, d, m, x, y, z, seg); c.rotation.x = Math.PI / 2; return c; };
export const ball = (r: number, m: Mat, x = 0, y = 0, z = 0) => put(new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), m), x, y, z);
export const cone = (r: number, h: number, m: Mat, x = 0, y = 0, z = 0, seg = 32) => put(new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), m), x, y, z);
export const ring = (r: number, tube: number, m: Mat, x = 0, y = 0, z = 0, arc = Math.PI * 2) => put(new THREE.Mesh(new THREE.TorusGeometry(r, tube, 14, 56, arc), m), x, y, z);
export const group = (...c: Obj[]) => { const g = new THREE.Group(); g.add(...c); return g; };
/** Group whose origin (the point it turns around) sits at x, y, z. */
export const pivot = (x: number, y: number, z: number, ...c: Obj[]) => put(group(...c), x, y, z);

/** Rounded tube through points. */
export const tube = (pts: [number, number, number?][], r: number, m: Mat, smooth = true) => {
  const v = pts.map(([x, y, z = 0]) => new THREE.Vector3(x, y, z));
  let curve: THREE.Curve<THREE.Vector3>;
  if (smooth) curve = new THREE.CatmullRomCurve3(v);
  else { const p = new THREE.CurvePath<THREE.Vector3>(); for (let i = 1; i < v.length; i++) p.add(new THREE.LineCurve3(v[i - 1], v[i])); curve = p; }
  const o = group(new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(12, pts.length * 8), r, 8), m));
  o.add(ball(r, m, v[0].x, v[0].y, v[0].z), ball(r, m, v[v.length - 1].x, v[v.length - 1].y, v[v.length - 1].z));
  return o;
};
export const extrude = (shape: THREE.Shape, d: number, m: Mat, x = 0, y = 0, z = 0) => {
  const geo = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 20 });
  geo.translate(0, 0, -d / 2);
  return put(new THREE.Mesh(geo, m), x, y, z);
};
export const poly = (...p: [number, number][]) => new THREE.Shape(p.map(([x, y]) => new THREE.Vector2(x, y)));

export const shieldShape = (s = 1) => {
  const h = new THREE.Shape();
  h.moveTo(0, 1.15 * s); h.quadraticCurveTo(0.5 * s, 0.85 * s, 0.95 * s, 0.8 * s); h.lineTo(0.95 * s, 0);
  h.quadraticCurveTo(0.9 * s, -0.8 * s, 0, -1.2 * s); h.quadraticCurveTo(-0.9 * s, -0.8 * s, -0.95 * s, 0); h.lineTo(-0.95 * s, 0.8 * s); h.quadraticCurveTo(-0.5 * s, 0.85 * s, 0, 1.15 * s);
  return h;
};
export const heartShape = (s = 1) => {
  const h = new THREE.Shape();
  h.moveTo(0, -s); h.bezierCurveTo(-0.5 * s, -0.55 * s, -1.15 * s, -0.1 * s, -1.1 * s, 0.4 * s); h.bezierCurveTo(-1.05 * s, 0.95 * s, -0.3 * s, 1.05 * s, 0, 0.5 * s);
  h.bezierCurveTo(0.3 * s, 1.05 * s, 1.05 * s, 0.95 * s, 1.1 * s, 0.4 * s); h.bezierCurveTo(1.15 * s, -0.1 * s, 0.5 * s, -0.55 * s, 0, -s);
  return h;
};
export const starShape = (r: number) => poly(...Array.from({ length: 10 }, (_, i): [number, number] => {
  const a = Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.48 : r;
  return [Math.cos(a) * q, Math.sin(a) * q];
}));
export const gearShape = (r: number, teeth: number) => {
  const p: [number, number][] = [];
  for (let i = 0; i < teeth; i++) for (const [o, q] of [[-0.3, 0.8], [-0.18, 1], [0.18, 1], [0.3, 0.8]]) {
    const a = ((i + o) / teeth) * Math.PI * 2;
    p.push([Math.cos(a) * r * q, Math.sin(a) * r * q]);
  }
  const s = poly(...p);
  s.holes.push(new THREE.Path().absarc(0, 0, r * 0.32, 0, Math.PI * 2));
  return s;
};
export const tick = (s: number, m: Mat, x = 0, y = 0, z = 0) => put(tube([[-0.42 * s, 0], [-0.1 * s, -0.32 * s], [0.46 * s, 0.36 * s]], 0.085 * s, m, false), x, y, z);

/** Sheet of paper with text lines. Lines are returned so a scene can animate them. */
export const sheet = (w = 1.5, h = 2, rows = 5, m: Mat = M.paper) => {
  const page = box(w, h, 0.07, m);
  const lines = Array.from({ length: rows }, (_, i) => {
    const lw = w * (i === 0 ? 0.45 : i % 3 === 2 ? 0.55 : 0.74);
    const bar = box(lw, 0.09, 0.04, i === 0 ? M.main : M.line, lw / 2, 0, 0);
    return pivot(-w * 0.37, h * 0.36 - (i * h * 0.72) / Math.max(1, rows - 1), 0.05, bar);
  });
  return { root: group(page, ...lines), lines };
};
/** Browser window: title bar with dots around an empty page. */
export const win = (w = 2.5, h = 1.75) => group(
  box(w, h, 0.12, M.ink, 0, 0, 0, 0.1), box(w - 0.14, h - 0.42, 0.06, M.paper, 0, -0.13, 0.06),
  ...[M.coral, M.gold, M.main].map((m, i) => ball(0.055, m, -w / 2 + 0.18 + i * 0.17, h / 2 - 0.15, 0.07)),
);

// ---------------------------------------------------------------- timing (t in seconds)
/** Smooth 0 → 1 → 0 with the given period. */
export const wave = (t: number, period: number, phase = 0) => 0.5 - 0.5 * Math.cos(((t / period) + phase) * Math.PI * 2);
export const saw = (t: number, period: number, phase = 0) => { const v = (t / period + phase) % 1; return v < 0 ? v + 1 : v; };
/** Eased 0..1 while p moves from a to b. */
export const seg = (p: number, a: number, b: number) => { const v = Math.min(1, Math.max(0, (p - a) / (b - a))); return v * v * (3 - 2 * v); };
/** Rises at a..b and falls at c..d. */
export const hold = (p: number, a: number, b: number, c: number, d: number) => seg(p, a, b) - seg(p, c, d);
export const sin = (t: number, speed = 1, phase = 0) => Math.sin(t * speed + phase);

/** Floating tile with the page's icon raised on it. `svg` is the markup of a lucide icon (24 × 24, strokes only). */
export function iconTile(svg: string, dark: boolean) {
  const root = group(box(0.74, 0.74, 0.17, dark ? M.deep : M.main, 0, 0, 0, 0.14));
  const S = 0.46 / 24;
  for (const path of new SVGLoader().parse(svg).paths) {
    for (const sub of path.subPaths) {
      const pts = sub.getPoints(8).map((p): [number, number, number] => [(p.x - 12) * S, (12 - p.y) * S, 0.1]);
      const clean = pts.filter((p, i) => !i || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > 1e-4);
      if (clean.length > 1) root.add(tube(clean, 0.02, M.paper, false));
      else if (clean.length) root.add(ball(0.024, M.paper, ...clean[0]));
    }
  }
  return root;
}
