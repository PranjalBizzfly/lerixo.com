// The 3D models. Each one acts out what its page is about and loops for ever; `tick` gets the time in seconds.
// Everything stays inside roughly 3.2 × 2.6 units around the origin. Purely decorative.
import type * as THREE from 'three';
import { M, ball, box, cone, cyl, disc, extrude, gearShape, group, heartShape, hold, pivot, poly, ring, saw, seg, sheet, shieldShape, sin, starShape, tick, tube, wave, win } from './kit';

type Built = { root: THREE.Object3D; tick: (t: number) => void };
const build = (root: THREE.Object3D, tick: Built['tick']): Built => ({ root, tick });
const { PI } = Math;

/** Standing figure used by the people scenes. */
const person = (m: THREE.Material, x: number, z = 0, s = 1) => {
  const g = pivot(x, 0, z, ball(0.27, M.gold, 0, 0.5, 0), cyl(0.2, 0.4, 0.85, m, 0, -0.25, 0), ball(0.2, m, 0, 0.17, 0));
  g.scale.setScalar(s);
  return g;
};
const coin = (x = 0, y = 0, z = 0) => pivot(x, y, z, cyl(0.42, 0.42, 0.13, M.gold), cyl(0.3, 0.3, 0.15, M.mint));

export const MODELS = {
  // ------------------------------------------------------------ audits and measurements
  gauge() {
    const needle = pivot(0, -0.55, 0.12, box(0.09, 1.05, 0.08, M.ink, 0, 0.48, 0));
    const arcs = [M.coral, M.gold, M.main].map((m, i) => { const a = ring(1.25, 0.17, m, 0, -0.55, 0, PI / 3 - 0.05); a.rotation.z = PI - ((i + 1) * PI) / 3 + 0.025; return a; });
    return build(group(...arcs, needle, disc(0.18, 0.2, M.ink, 0, -0.55, 0.14), box(1.1, 0.16, 0.2, M.deep, 0, -0.95, 0)),
      (t) => { const p = saw(t, 5); needle.rotation.z = 1.25 - 2.35 * hold(p, 0, 0.45, 0.85, 1) + sin(t, 9) * 0.03; });
  },
  lens() {
    const { root, lines } = sheet(1.9, 2.1, 6);
    const glass = pivot(0, 0, 0.55, ring(0.46, 0.08, M.deep), disc(0.42, 0.04, M.glass), pivot(0.36, -0.36, 0, tube([[0, 0], [0.42, -0.42]], 0.09, M.ink)));
    return build(group(root, glass), (t) => {
      const p = wave(t, 9); glass.position.set(sin(t, 1.7) * 0.5, 0.75 - p * 1.35, 0.55);
      lines.forEach((l) => { l.scale.y = 1 + 1.1 * Math.max(0, 1 - Math.abs(l.position.y - glass.position.y) * 3); });
    });
  },
  eye() {
    const lid = (s: number) => pivot(0, 0, 0, tube([[-1.4, 0], [-0.7, 0.62 * s], [0, 0.84 * s], [0.7, 0.62 * s], [1.4, 0]], 0.09, M.ink));
    const up = lid(1), down = lid(-1);
    const iris = pivot(0, 0, 0, ball(0.58, M.main), ball(0.32, M.ink, 0, 0, 0.36), ball(0.09, M.paper, 0.17, 0.17, 0.6));
    iris.scale.z = 0.7;
    return build(group(up, down, iris), (t) => {
      const blink = hold(saw(t, 4), 0.9, 0.94, 0.95, 1); up.scale.y = down.scale.y = 1 - blink * 0.94; iris.scale.y = 1 - blink * 0.9;
      iris.position.x = sin(t, 1.1) * 0.42; iris.rotation.y = sin(t, 1.1) * 0.5;
    });
  },
  pencil() {
    const { root, lines } = sheet(1.8, 2.1, 5);
    const pen = pivot(0, 0, 0.15, pivot(0, 0, 0, cone(0.11, 0.26, M.gold, 0, 0.13, 0), cyl(0.11, 0.11, 1.0, M.main, 0, 0.76, 0), cyl(0.11, 0.11, 0.16, M.coral, 0, 1.33, 0)));
    pen.children[0].rotation.set(0.5, 0, -0.65); pen.children[0].children[0].rotation.x = PI;
    return build(group(root, pen), (t) => {
      const p = saw(t, 8) * 5.6, i = Math.min(4, Math.floor(p)), f = Math.min(1, p - i);
      lines.forEach((l, k) => { l.scale.x = k < i ? 1 : k === i ? Math.max(0.02, f) : 0.02; });
      const w = i === 0 ? 0.81 : i % 3 === 2 ? 0.99 : 1.33;
      pen.position.set(-0.66 + w * f, lines[i].position.y + sin(t, 16) * 0.03, 0.12);
    });
  },
  book() {
    const leaf = (m: THREE.Material) => pivot(0, 0, 0, box(1.25, 1.75, 0.05, m, 0.64, 0, 0), ...[0.5, 0.2, -0.1, -0.4].map((y, i) => box(i % 2 ? 0.6 : 0.85, 0.07, 0.03, M.line, 0.62, y, 0.04)));
    const pages = [0, 1, 2].map(() => leaf(M.paper));
    const left = leaf(M.paper), right = leaf(M.paper); left.rotation.y = -PI + 0.18; right.rotation.y = -0.18;
    const covers = [box(1.36, 1.92, 0.09, M.main, 0.68, 0, -0.1), box(1.36, 1.92, 0.09, M.main, 0.68, 0, 0.1)].map((c, i) => { const g = pivot(0, 0, 0, c); g.rotation.y = i ? -PI + 0.1 : -0.1; return g; });
    const root = group(...covers, left, right, ...pages); root.rotation.x = -0.35;
    return build(root, (t) => pages.forEach((p, i) => { p.rotation.y = -0.2 - (PI - 0.4) * seg(saw(t, 6, i / 3), 0.05, 0.55); }));
  },
  click() {
    const btn = pivot(0, -0.1, 0.12, box(1.5, 0.5, 0.24, M.main, 0, 0, 0, 0.2), box(0.75, 0.08, 0.05, M.paper, 0, 0, 0.13));
    const cur = pivot(0, 0, 0.6, extrude(poly([0, 0], [0, -0.85], [0.2, -0.66], [0.34, -0.98], [0.5, -0.9], [0.36, -0.6], [0.62, -0.58]), 0.12, M.ink));
    return build(group(win(2.7, 1.9), btn, cur), (t) => {
      const p = saw(t, 4), go = hold(p, 0.05, 0.4, 0.75, 1), press = hold(p, 0.42, 0.48, 0.5, 0.58);
      cur.position.set(1.05 - go * 0.85, -0.65 + go * 0.55, 0.75 - press * 0.2); btn.position.z = 0.16 - press * 0.12; btn.scale.setScalar(1 + press * -0.05);
    });
  },
  layout() {
    const a = box(1.1, 0.95, 0.12, M.main), b = box(1.05, 0.42, 0.12, M.sky), c = box(1.05, 0.42, 0.12, M.gold);
    return build(group(win(2.7, 1.95), a, b, c), (t) => {
      const p = hold(saw(t, 6), 0.15, 0.35, 0.65, 0.85), up = Math.sin(p * PI) * 0.35;
      a.position.set(-0.6 + 1.2 * p, -0.15, 0.17 + up); b.position.set(0.6 - 1.2 * p, 0.12, 0.17); c.position.set(0.6 - 1.2 * p, -0.42, 0.17 + up * 0.5);
    });
  },
  pulse() {
    const n = 27, bars = Array.from({ length: n }, (_, i) => ball(0.075, M.glow, -1.4 + (i * 2.8) / (n - 1), 0, 0.12));
    const beat = (x: number) => (x > 0.3 && x < 0.4 ? -0.18 : x >= 0.4 && x < 0.5 ? 0.85 : x >= 0.5 && x < 0.58 ? -0.45 : x > 0.66 && x < 0.76 ? 0.22 : 0);
    return build(group(box(3.1, 2, 0.12, M.ink, 0, 0, -0.05, 0.16), ...bars), (t) => bars.forEach((b, i) => { b.position.y += (beat(saw(i / n - t * 0.35, 1)) - b.position.y) * 0.35; }));
  },
  terminal() {
    const lens = [1.2, 1.7, 0.9, 1.45], rows = lens.map((w, i) => pivot(-1.12, 0.36 - i * 0.29, 0.1, box(w, 0.1, 0.05, i % 2 ? M.mint : M.main, w / 2, 0, 0)));
    const caret = box(0.12, 0.2, 0.06, M.glow, 0, 0, 0.1);
    const dots = [M.coral, M.gold, M.main].map((m, i) => ball(0.055, m, -1.2 + i * 0.17, 0.78, 0.08));
    return build(group(box(2.8, 1.95, 0.14, M.ink, 0, 0, 0, 0.1), box(2.8, 0.04, 0.16, M.steel, 0, 0.6, 0), ...dots, ...rows, caret), (t) => {
      const p = saw(t, 7) * 5, i = Math.min(3, Math.floor(p)), f = Math.min(1, p - i);
      rows.forEach((r, k) => { r.scale.x = k < i ? 1 : k === i ? Math.max(0.01, f) : 0.01; });
      caret.position.set(-1.0 + lens[i] * f, rows[i].position.y, 0.1); caret.visible = f < 1 || saw(t, 0.8) < 0.5;
    });
  },
  gears() {
    const a = extrude(gearShape(0.95, 12), 0.26, M.main, -0.5, -0.12, 0), b = extrude(gearShape(0.64, 8), 0.26, M.ink, 0.86, 0.42, 0), c = extrude(gearShape(0.48, 6), 0.26, M.gold, 0.68, -0.72, 0);
    return build(group(a, b, c), (t) => { a.rotation.z = t * 0.5; b.rotation.z = -t * 0.75 + 0.2; c.rotation.z = -t; });
  },
  bars() {
    const cols = [0.7, 1.15, 0.9, 1.6, 2].map((h, i) => ({ h, g: pivot(-1.16 + i * 0.58, -1, 0, box(0.4, 1, 0.4, [M.mint, M.main, M.sky, M.main, M.deep][i], 0, 0.5, 0)) }));
    return build(group(box(3.1, 0.12, 0.8, M.ink, 0, -1.07, 0), ...cols.map((c) => c.g)), (t) => cols.forEach((c, i) => { c.g.scale.y = 0.12 + c.h * hold(saw(t, 6, -i * 0.05), 0.05, 0.32, 0.86, 1) + sin(t, 2, i) * 0.03; }));
  },
  trend() {
    const pts: [number, number][] = [[-1.3, -0.6], [-0.75, -0.15], [-0.25, -0.4], [0.3, 0.2], [0.75, 0.1], [1.3, 0.8]];
    const nodes = pts.map(([x, y]) => ball(0.13, M.glow, x, y, 0.08)), runner = ball(0.2, M.gold);
    return build(group(tube(pts.map(([x, y]) => [x, y, 0]), 0.055, M.main, false), box(0.09, 2.2, 0.09, M.ink, -1.55, -0.05, 0), box(3.2, 0.09, 0.09, M.ink, 0, -1.12, 0), ...nodes, runner), (t) => {
      const p = saw(t, 5) * 5, i = Math.min(4, Math.floor(p)), f = p - i;
      runner.position.set(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f, 0.1);
      nodes.forEach((n, k) => n.scale.setScalar(1 + 0.7 * Math.max(0, 1 - Math.abs(p - k) * 1.6)));
    });
  },
  funnel() {
    const balls = Array.from({ length: 7 }, (_, i) => ball(0.13, [M.coral, M.gold, M.sky, M.main][i % 4])), rim = ring(1.15, 0.06, M.deep, 0, 0.67, 0); rim.rotation.x = PI / 2;
    return build(group(cyl(1.15, 0.24, 1.05, M.glass, 0, 0.15, 0), rim, cyl(0.24, 0.24, 0.4, M.deep, 0, -0.55, 0), box(1.3, 0.14, 0.7, M.ink, 0, -1.2, 0), ...balls),
      (t) => balls.forEach((o, i) => { const p = saw(t, 4, i / 7), w = (1 - seg(p, 0.1, 0.55)) * 0.75, a = i * 2.4; o.position.set(Math.cos(a) * w, 1.25 - p * 2.3, Math.sin(a) * w); o.scale.setScalar(Math.max(0.01, 1 - seg(p, 0.92, 1))); }));
  },
  compare() {
    const a = sheet(1.15, 1.6, 4), b = sheet(1.15, 1.6, 4); const bar = box(0.07, 2.1, 0.3, M.glow, 0, 0, 0.1);
    a.root.rotation.y = 0.3; b.root.rotation.y = -0.3;
    return build(group(a.root, b.root, bar), (t) => { const p = wave(t, 5); a.root.position.set(-0.75, 0, -0.1 + p * 0.3); b.root.position.set(0.75, 0, 0.2 - p * 0.3); a.lines.forEach((l, i) => { l.scale.x = 0.6 + 0.4 * wave(t, 5, i * 0.1); }); b.lines.forEach((l, i) => { l.scale.x = 1 - 0.35 * wave(t, 5, i * 0.1); }); bar.scale.y = 0.85 + p * 0.15; });
  },
  // ------------------------------------------------------------ infrastructure and security
  shield() {
    const s = pivot(0, 0, 0, extrude(shieldShape(1.05), 0.26, M.main), extrude(shieldShape(0.8), 0.1, M.deep, 0, 0, 0.15)), ok = tick(1.15, M.paper, 0, 0, 0.27), scan = box(2.3, 0.05, 0.5, M.glow);
    return build(group(s, ok, scan), (t) => { const p = saw(t, 4.5); scan.position.y = 1.3 - seg(p, 0, 0.5) * 2.7; scan.visible = p < 0.52; ok.scale.setScalar(0.3 + 0.7 * hold(p, 0.42, 0.56, 0.95, 1)); s.scale.setScalar(1 + 0.05 * hold(p, 0.48, 0.55, 0.56, 0.7)); });
  },
  lock() {
    const sh = pivot(-0.42, 0.25, 0, tube([[0, -0.1], [0, 0.4], [0.13, 0.74], [0.42, 0.88], [0.71, 0.74], [0.84, 0.4], [0.84, -0.1]], 0.11, M.steel));
    const hole = pivot(0, -0.45, 0.3, disc(0.15, 0.08, M.ink, 0, 0.06, 0), box(0.12, 0.34, 0.08, M.ink, 0, -0.14, 0));
    return build(group(sh, box(1.55, 1.25, 0.56, M.main, 0, -0.42, 0, 0.16), hole), (t) => { const o = hold(saw(t, 5), 0.1, 0.22, 0.6, 0.7); sh.position.y = 0.25 + o * 0.3; sh.rotation.y = -o * 0.7; });
  },
  server() {
    const units = [0.72, 0, -0.72].map((y) => box(2.2, 0.6, 1, M.ink, 0, y, 0, 0.09));
    const leds = [0.72, 0, -0.72].flatMap((y, r) => [0, 1, 2].map((c) => ball(0.07, r === 1 && c === 1 ? M.gold : M.glow, -0.8 + c * 0.24, y, 0.52)));
    const grills = [0.72, 0, -0.72].map((y) => box(0.85, 0.09, 0.05, M.steel, 0.5, y, 0.5)), bits = [0, 1, 2].map(() => box(0.17, 0.17, 0.17, M.main));
    return build(group(...units, ...leds, ...grills, ...bits), (t) => { leds.forEach((l, i) => l.scale.setScalar(0.65 + 0.6 * wave(t, 0.9 + (i % 4) * 0.35, i * 0.3))); bits.forEach((b, i) => { const p = saw(t, 3, i / 3); b.position.set(1.7 - p * 0.75, 0.72 - i * 0.72, 0.1); b.rotation.set(t, t * 1.3, 0); b.scale.setScalar(Math.sin(p * PI)); }); });
  },
  chip() {
    const pins = [-0.6, -0.2, 0.2, 0.6].flatMap((v) => [box(0.12, 0.35, 0.08, M.steel, v, 1.08, 0), box(0.12, 0.35, 0.08, M.steel, v, -1.08, 0), box(0.35, 0.12, 0.08, M.steel, 1.08, v, 0), box(0.35, 0.12, 0.08, M.steel, -1.08, v, 0)]);
    const core = box(0.85, 0.85, 0.2, M.glow, 0, 0, 0.18, 0.1), sparks = [0, 1, 2, 3].map(() => ball(0.09, M.gold));
    return build(group(box(1.9, 1.9, 0.24, M.ink, 0, 0, 0, 0.12), ...pins, core, ...sparks), (t) => { core.scale.setScalar(0.92 + wave(t, 1.8) * 0.14); sparks.forEach((s, i) => { const p = 1.55 - saw(t, 2.4, i * 0.25) * 1.1, v = [-0.6, 0.2, 0.6, -0.2][i]; s.position.set(i % 2 ? v : (i ? -p : p), i % 2 ? (i > 1 ? -p : p) : v, 0.14); }); });
  },
  globe() {
    const land = [[0.4, 0.5, 0.35], [-0.6, 0.2, 0.3], [0.1, -0.5, 0.4], [0.8, -0.1, 0.25], [-0.3, 0.8, 0.22], [-0.7, -0.5, 0.26]].flatMap(([x, y, r], i) => [1, -1].map((z) => { const l = Math.hypot(x, y, 0.75); const b = ball(r, i % 2 ? M.main : M.mint, (x / l) * 0.98 * z, (y / l) * 0.98, (0.75 / l) * 0.98 * z); b.scale.setScalar(0.95); return b; }));
    const g = pivot(0, 0.08, 0, ball(1.12, M.sky), ...land), pin = pivot(0.25, 0.65, 1.05, ball(0.16, M.coral, 0, 0.36, 0), (() => { const c = cone(0.13, 0.36, M.coral, 0, 0.15, 0); c.rotation.x = PI; return c; })());
    return build(group(g, pin, cyl(0.6, 0.75, 0.12, M.ink, 0, -1.26, 0)), (t) => { g.rotation.y = t * 0.45; pin.position.y = 0.5 + Math.abs(sin(t, 2)) * 0.22; });
  },
  chain() {
    const link = (m: THREE.Material) => pivot(0, 0, 0, tube([[-0.3, 0.3], [0.3, 0.3], [0.56, 0.15], [0.56, -0.15], [0.3, -0.3], [-0.3, -0.3], [-0.56, -0.15], [-0.56, 0.15], [-0.3, 0.3]], 0.12, m));
    const a = link(M.main), b = link(M.ink), c = link(M.main); b.rotation.x = PI / 2;
    return build(group(a, b, c), (t) => { const p = hold(saw(t, 5), 0.1, 0.25, 0.5, 0.65); a.position.x = -0.82 - p * 0.38; c.position.x = 0.82 + p * 0.38; a.rotation.z = sin(t, 1.3) * 0.12 + p * 0.2; c.rotation.z = -sin(t, 1.3) * 0.12 - p * 0.2; b.rotation.x = PI / 2 + sin(t, 1.8) * 0.25; });
  },
  tree() {
    const P: [number, number][] = [[0, 0.95], [-1.1, 0], [0, 0], [1.1, 0], [-1.45, -0.95], [-0.75, -0.95], [0.75, -0.95], [1.45, -0.95]], E = [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [3, 6], [3, 7]];
    const nodes = P.map(([x, y], i) => box(i ? 0.42 : 0.62, i ? 0.42 : 0.5, 0.3, i ? (i < 4 ? M.main : M.mint) : M.ink, x, y, 0, 0.09)), dot = ball(0.13, M.gold);
    return build(group(...E.map(([a, b]) => tube([[...P[a], -0.02], [...P[b], -0.02]], 0.035, M.steel, false)), ...nodes, dot), (t) => { const p = saw(t, 8) * 4, r = Math.floor(p), f = p - r, path = [[0, 1, 4], [0, 3, 7], [0, 1, 5], [0, 3, 6]][r], i = f < 0.5 ? 0 : 1, k = seg(f * 2 - i, 0, 1), a = P[path[i]], b = P[path[i + 1]]; dot.position.set(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, 0.25); nodes.forEach((n, j) => n.scale.setScalar(1 + 0.22 * Math.max(0, 1 - Math.hypot(P[j][0] - dot.position.x, P[j][1] - dot.position.y) * 3))); });
  },
  key() {
    const k = pivot(0, 0, 0, ring(0.4, 0.13, M.gold, -0.85, 0, 0), box(1.7, 0.17, 0.15, M.gold, 0.35, 0, 0), box(0.14, 0.36, 0.15, M.gold, 0.75, -0.2, 0), box(0.14, 0.28, 0.15, M.gold, 1.05, -0.17, 0));
    const plate = box(0.35, 1.7, 0.95, M.main, 1.4, 0, -0.1);
    return build(group(k, plate), (t) => { const p = saw(t, 5), i = hold(p, 0.05, 0.3, 0.8, 1); k.position.x = -0.35 + i * 0.4; k.rotation.x = (hold(p, 0.35, 0.5, 0.65, 0.78)) * PI / 2; plate.position.x = 1.35 + hold(p, 0.45, 0.52, 0.6, 0.75) * 0.08; });
  },
  phone() {
    const dots = [0, 1, 2, 3, 4, 5].map((i) => ball(0.085, M.glow, -0.4 + i * 0.16, 0.2, 0.17)), ok = tick(0.6, M.main, 0, -0.42, 0.17);
    return build(group(box(1.3, 2.45, 0.2, M.ink, 0, 0, 0, 0.18), box(1.1, 2.1, 0.06, M.paper, 0, 0, 0.1), box(0.36, 0.06, 0.05, M.ink, 0, 0.92, 0.13), ...dots, ok), (t) => { const p = saw(t, 5) * 9; dots.forEach((d, i) => { d.scale.setScalar(0.35 + 0.65 * seg(p, i, i + 0.7)); }); ok.scale.setScalar(Math.max(0.01, hold(p, 6, 7, 8.6, 9))); });
  },
  barrier() {
    const arm = pivot(-1.1, -0.15, 0.15, ...[0, 1, 2, 3, 4].map((i) => box(0.47, 0.22, 0.14, i % 2 ? M.paper : M.coral, 0.28 + i * 0.45, 0, 0, 0.03)), disc(0.18, 0.22, M.ink)), car = box(0.62, 0.5, 0.5, M.main, 0, 0, 0, 0.12);
    return build(group(box(0.46, 1.1, 0.42, M.ink, -1.1, -0.6, -0.1), box(3.2, 0.12, 1, M.steel, 0, -1.2, 0), arm, car), (t) => { const p = saw(t, 6); arm.rotation.z = hold(p, 0.3, 0.42, 0.75, 0.9) * 0.8; car.position.set(0.35, -0.87, 0.75 - seg(p, 0, 0.25) * 0.2 - seg(p, 0.42, 0.75) * 1.4); car.scale.setScalar(Math.max(0.01, hold(p, 0, 0.1, 0.72, 0.8))); });
  },
  mask() {
    const hat = pivot(0, 0.5, 0, cyl(0.62, 0.78, 0.62, M.ink, 0, 0.32, 0), cyl(1.3, 1.3, 0.09, M.ink), cyl(0.8, 0.8, 0.14, M.main, 0, 0.1, 0)), head = ball(0.66, M.mint, 0, 0, 0);
    const specs = pivot(0, 0.02, 0.6, disc(0.25, 0.09, M.ink, -0.3, 0, 0), disc(0.25, 0.09, M.ink, 0.3, 0, 0), box(0.3, 0.06, 0.06, M.ink));
    return build(group(hat, head, specs, cyl(0.45, 1.05, 0.7, M.deep, 0, -0.98, 0)), (t) => { const p = hold(saw(t, 5), 0.2, 0.35, 0.5, 0.65); hat.position.y = 0.42 + p * 0.3; hat.rotation.z = p * -0.22; specs.position.y = 0.04 - p * 0.06; head.rotation.y = specs.rotation.y = sin(t, 0.9) * 0.2; });
  },
  // ------------------------------------------------------------ building and working
  blocks() {
    const S: [number, number][] = [[-0.68, -0.8], [0.02, -0.8], [0.72, -0.8], [-0.33, -0.12], [0.37, -0.12], [0.02, 0.56]], b = S.map(([x, y], i) => pivot(x, y, 0, box(0.64, 0.6, 0.64, [M.main, M.sky, M.main, M.gold, M.deep, M.coral][i], 0, 0, 0, 0.07), cyl(0.15, 0.15, 0.1, M.mint, 0, 0.33, 0)));
    return build(group(...b), (t) => b.forEach((o, i) => { const p = saw(t, 7), k = hold(p, i * 0.09, i * 0.09 + 0.12, 0.88, 0.98); o.position.y = S[i][1] + (1 - k) * 1.1; o.scale.setScalar(Math.max(0.01, k)); o.rotation.y = (1 - k) * 1.5; }));
  },
  modules() {
    const c = Array.from({ length: 9 }, (_, i) => box(0.72, 0.72, 0.3, [M.main, M.mint, M.deep][(i * 2) % 3], ((i % 3) - 1) * 0.86, (1 - Math.floor(i / 3)) * 0.86, 0, 0.1));
    return build(group(...c), (t) => c.forEach((o, i) => { const w = wave(t, 3.6, -((i % 3) + Math.floor(i / 3)) * 0.11); o.position.z = w * 0.55; o.rotation.x = w * 0.3; }));
  },
  switches() {
    const rows = [0.75, 0, -0.75].map((y) => { const knob = ball(0.23, M.paper, 0, 0, 0.14), on = box(1, 0.5, 0.2, M.main, 0, 0, 0.02, 0.24), off = box(0.98, 0.48, 0.2, M.steel, 0, 0, 0, 0.23); return { g: pivot(0.75, y, 0.08, off, on, knob), knob, on, label: box(1.05, 0.12, 0.06, M.line, -0.6, y, 0.12) }; });
    return build(group(box(3, 2.4, 0.14, M.paper, 0, 0, -0.05, 0.14), ...rows.flatMap((r) => [r.g, r.label])), (t) => rows.forEach((r, i) => { const v = hold(saw(t, 5, i * 0.28), 0.1, 0.18, 0.62, 0.7); r.knob.position.x = -0.24 + v * 0.48; r.on.position.z = -0.06 + v * 0.08; }));
  },
  wrench() {
    const w = pivot(0.1, 0.35, 0.15, box(0.28, 1.6, 0.16, M.steel, 0, -0.95, 0), ring(0.36, 0.13, M.steel, 0, 0, 0, PI * 1.55)); w.children[1].rotation.z = PI * 0.72;
    const nut = extrude(poly(...Array.from({ length: 6 }, (_, i): [number, number] => [Math.cos(i * PI / 3) * 0.27, Math.sin(i * PI / 3) * 0.27])), 0.3, M.gold, 0.1, 0.35, 0.1);
    return build(group(box(2.6, 2, 0.16, M.main, 0, 0, -0.2, 0.14), ...[[-1.05, 0.75], [1.05, 0.75], [-1.05, -0.75], [1.05, -0.75]].map(([x, y]) => disc(0.1, 0.08, M.deep, x, y, -0.09)), nut, w), (t) => { const p = saw(t, 2.6), a = hold(p, 0, 0.45, 0.6, 1); w.rotation.z = 0.7 - a * 1.1; w.position.z = 0.15 + hold(p, 0.5, 0.6, 0.9, 1) * 0.35; nut.rotation.z = -Math.floor(t / 2.6) * (PI / 3) - seg(p, 0, 0.45) * PI / 3; });
  },
  belt() {
    const rollers = [-1.3, -0.65, 0, 0.65, 1.3].map((x) => { const c = disc(0.16, 1, M.steel, x, -0.72, 0, 8); return c; }), boxes = [0, 1, 2].map((i) => box(0.52, 0.52, 0.52, [M.gold, M.sky, M.coral][i]));
    const gate = group(box(0.18, 1.5, 0.3, M.main, 0, 0.1, 0.72), box(0.18, 1.5, 0.3, M.main, 0, 0.1, -0.72), box(0.3, 0.26, 1.75, M.deep, 0, 0.92, 0)), beam = box(0.05, 1.3, 1.1, M.glass, 0, 0.15, 0);
    return build(group(box(3.3, 0.12, 1.05, M.ink, 0, -0.52, 0), ...rollers, ...boxes, gate, beam), (t) => { rollers.forEach((r) => { r.rotation.y = -t * 2.5; }); boxes.forEach((b, i) => { const p = saw(t, 6, i / 3); b.position.set(-1.6 + p * 3.2, -0.2, 0); b.scale.setScalar(Math.max(0.01, hold(p, 0, 0.08, 0.92, 1))); b.material = p > 0.5 ? M.main : [M.gold, M.sky, M.coral][i]; }); beam.scale.x = 1 + wave(t, 1) * 2; });
  },
  rocket() {
    const flame = pivot(0, -0.85, 0, (() => { const c = cone(0.26, 0.75, M.gold, 0, -0.35, 0); c.rotation.x = PI; return c; })(), (() => { const c = cone(0.15, 0.5, M.coral, 0, -0.24, 0.05); c.rotation.x = PI; return c; })());
    const fins = [0, 1, 2].map((i) => { const f = pivot(0, -0.6, 0, extrude(poly([0.3, 0.35], [0.75, -0.25], [0.3, -0.12]), 0.08, M.main)); f.rotation.y = (i * PI * 2) / 3 + 0.5; return f; });
    const ship = pivot(0, 0.1, 0, cyl(0.42, 0.34, 1.3, M.paper, 0, 0, 0), cone(0.42, 0.62, M.main, 0, 0.96, 0), ball(0.19, M.sky, 0, 0.25, 0.32), ...fins, flame), dust = [0, 1, 2, 3, 4].map((i) => box(0.04, 0.4, 0.04, i % 2 ? M.mint : M.line)); ship.rotation.z = -0.35;
    return build(group(ship, ...dust), (t) => { ship.position.set(sin(t, 1.1) * 0.12, 0.1 + sin(t, 2.1) * 0.1, 0); ship.rotation.y = t * 0.6; flame.scale.y = 0.8 + 0.35 * wave(t, 0.22); dust.forEach((d, i) => { const p = saw(t, 1.5, i * 0.21); d.position.set(-1.35 + i * 0.7 - p * 0.5, 1.4 - p * 2.8, -0.5); d.rotation.z = -0.35; d.scale.y = Math.sin(p * PI); }); });
  },
  puzzle() {
    const piece = (m: THREE.Material, tabX: number, tabY: number) => group(box(0.95, 0.95, 0.24, m, 0, 0, 0, 0.08), disc(0.19, 0.24, m, tabX * 0.55, tabY * 0.55, 0));
    const D: [number, number][] = [[-1, 1], [1, 1], [1, -1], [-1, -1]], p = [piece(M.main, 1, 0), piece(M.sky, 0, -1), piece(M.gold, -1, 0), piece(M.deep, 0, 1)];
    return build(group(...p), (t) => { const k = hold(saw(t, 5), 0.1, 0.35, 0.75, 0.95); p.forEach((o, i) => { const s = 0.49 + (1 - k) * 0.33; o.position.set(D[i][0] * s, D[i][1] * s, (1 - k) * (i % 2 ? 0.4 : -0.3)); o.rotation.z = (1 - k) * (i % 2 ? 0.25 : -0.25); }); });
  },
  flask() {
    const bub = Array.from({ length: 6 }, (_, i) => ball(0.08 + (i % 3) * 0.03, i % 2 ? M.mint : M.gold)), liquid = cone(0.95, 0.95, M.main, 0, -0.62, 0); liquid.scale.y = 1.05;
    return build(group(liquid, cone(1.12, 1.75, M.glass, 0, -0.32, 0), cyl(0.27, 0.27, 0.75, M.glass, 0, 0.72, 0), cyl(0.36, 0.36, 0.12, M.deep, 0, 1.08, 0), cyl(1.12, 1.12, 0.08, M.deep, 0, -1.2, 0), ...bub), (t) => { bub.forEach((b, i) => { const p = saw(t, 3, i / 6); b.position.set(sin(p * 9 + i) * (0.35 - p * 0.25), -0.9 + p * 2.3, 0.15); b.scale.setScalar(Math.sin(p * PI)); }); liquid.rotation.z = sin(t, 1.6) * 0.04; });
  },
  compass() {
    const n = pivot(0, 0, 0.22, extrude(poly([0, 0.85], [0.17, 0], [-0.17, 0]), 0.05, M.coral), extrude(poly([0, -0.85], [0.17, 0], [-0.17, 0]), 0.05, M.steel), ball(0.1, M.gold, 0, 0, 0.05));
    return build(group(disc(1.25, 0.24, M.main), disc(1.08, 0.1, M.paper, 0, 0, 0.1), ...[0, 1, 2, 3].map((i) => box(i % 2 ? 0.22 : 0.07, i % 2 ? 0.07 : 0.22, 0.05, M.ink, [0, 0.88, 0, -0.88][i], [0.88, 0, -0.88, 0][i], 0.16)), n), (t) => { n.rotation.z = sin(t, 0.7) * 1.1 + sin(t, 2.9) * 0.18; });
  },
  // ------------------------------------------------------------ documents
  report() {
    const { root, lines } = sheet(1.35, 1.6, 4), out = pivot(0, 0, 0.12, root);
    return build(group(box(2.5, 0.85, 1.1, M.ink, 0, 0.62, -0.1, 0.12), box(1.75, 0.1, 0.4, M.steel, 0, 0.26, 0.36), ball(0.07, M.glow, 0.95, 0.75, 0.47), out), (t) => { const p = saw(t, 5); out.position.set(0, 0.75 - seg(p, 0.05, 0.6) * 1.25, 0.3 + seg(p, 0.8, 1) * 0.5); out.scale.setScalar(1 - seg(p, 0.9, 1) * 0.99); lines.forEach((l) => { l.visible = p > 0.12; }); });
  },
  contract() {
    const { root } = sheet(1.75, 2.2, 5), sign = Array.from({ length: 14 }, (_, i) => ball(0.045, M.deep, -0.55 + i * 0.075, -0.93 + Math.sin(i * 1.4) * 0.07, 0.07));
    const pen = pivot(0, 0, 0.1, pivot(0, 0, 0, (() => { const c = cone(0.08, 0.24, M.steel, 0, 0.12, 0); c.rotation.x = PI; return c; })(), cyl(0.09, 0.08, 1.05, M.ink, 0, 0.75, 0))); pen.children[0].rotation.set(0.5, 0, -0.6);
    return build(group(root, ...sign, pen), (t) => { const p = saw(t, 5), n = seg(p, 0.1, 0.6) * 14; sign.forEach((s, i) => { s.visible = i < n; }); const i = Math.min(13, n); pen.position.set(-0.55 + i * 0.075, -0.93 + Math.sin(i * 1.4) * 0.07 + seg(p, 0.62, 0.75) * 0.3, 0.1 + seg(p, 0.62, 0.75) * 0.3); });
  },
  checklist() {
    const oks = [0.55, 0, -0.55].map((y) => tick(0.38, M.main, -0.5, y - 0.05, 0.14));
    return build(group(box(1.95, 2.35, 0.14, M.ink, 0, -0.05, -0.08, 0.12), box(1.7, 2, 0.08, M.paper, 0, -0.12, 0), box(0.75, 0.24, 0.2, M.steel, 0, 1.08, 0.05), ...[0.55, 0, -0.55].flatMap((y) => [box(0.34, 0.34, 0.06, M.mint, -0.5, y, 0.05), box(0.8, 0.1, 0.05, M.line, 0.25, y, 0.06)]), ...oks), (t) => oks.forEach((o, i) => { const k = hold(saw(t, 5), 0.1 + i * 0.18, 0.2 + i * 0.18, 0.9, 0.98); o.scale.setScalar(Math.max(0.01, k * (1 + 0.3 * (1 - k)))); }));
  },
  folder() {
    const f = pivot(0, -0.95, 0.24, box(2.4, 1.35, 0.1, M.main, 0, 0.68, 0, 0.08)), docs = [0, 1, 2].map((i) => sheet(1.3 + i * 0.1, 1.3, 3).root);
    return build(group(box(2.4, 1.6, 0.1, M.deep, 0, -0.15, -0.2, 0.08), box(0.95, 0.3, 0.1, M.deep, -0.72, 0.72, -0.2, 0.08), ...docs, f), (t) => { f.rotation.x = 0.18 + wave(t, 5) * 0.22; docs.forEach((d, i) => { const p = hold(saw(t, 5, -i * 0.08), 0.05, 0.35, 0.6, 0.9); d.position.set(0, -0.2 + p * (0.85 - i * 0.18), -0.1 + i * 0.09); d.rotation.z = (i - 1) * 0.07 * p; }); });
  },
  news() {
    const p = pivot(0, 0, 0, box(2.3, 2, 0.1, M.paper), box(1.9, 0.26, 0.05, M.ink, 0, 0.72, 0.07), box(0.9, 0.75, 0.06, M.main, -0.5, 0.05, 0.07), ...[0.35, 0.12, -0.11, -0.34, -0.6, -0.8].map((y, i) => box(i < 4 ? 0.85 : 1.9, 0.08, 0.04, M.line, i < 4 ? 0.52 : 0, y, 0.07)));
    const back = box(2.3, 2, 0.1, M.mint, 0.14, -0.12, -0.18);
    return build(group(back, p), (t) => { const k = saw(t, 7), s = seg(k, 0, 0.22); p.rotation.z = (1 - s) * -PI * 2; p.scale.setScalar(0.25 + 0.75 * s - 0.1 * seg(k, 0.9, 1)); p.position.z = sin(t, 1.5) * 0.06; });
  },
  cards() {
    const c = [M.main, M.sky, M.gold].map((m) => group(box(1.15, 1.6, 0.09, M.paper, 0, 0, 0, 0.1), box(0.95, 0.75, 0.05, m, 0, 0.3, 0.06), box(0.8, 0.09, 0.04, M.line, -0.05, -0.28, 0.06), box(0.55, 0.09, 0.04, M.line, -0.17, -0.48, 0.06)));
    return build(group(...c), (t) => c.forEach((o, i) => { const a = ((t / 2.4 + i) % 3), k = Math.floor(a), f = seg(a - k, 0.55, 1), X = [0, 0.95, -0.95, 0], Z = [0.45, -0.25, -0.25, 0.45]; o.position.set(X[k] + (X[k + 1] - X[k]) * f, 0, Z[k] + (Z[k + 1] - Z[k]) * f - (k === 1 ? Math.sin(f * PI) * 0.5 : 0)); o.rotation.y = -o.position.x * 0.45; }));
  },
  swatches() {
    const s = [M.deep, M.main, M.mint, M.gold, M.coral].map((m, i) => ({ i, g: pivot(-0.2, -1.05, i * 0.1 - 0.2, box(0.62, 1.95, 0.07, M.paper, 0, 0.92, 0, 0.08), box(0.5, 1.3, 0.05, m, 0, 1.14, 0.03)) }));
    return build(group(...s.map((x) => x.g), disc(0.1, 0.75, M.ink, -0.2, -0.98, 0)), (t) => { const k = 0.25 + 0.75 * wave(t, 5); s.forEach(({ i, g }) => { g.rotation.z = (2 - i) * 0.38 * k - 0.1; }); });
  },
  // ------------------------------------------------------------ communication
  mail() {
    const flap = pivot(0, 0.72, 0.13, extrude(poly([-1.2, 0], [1.2, 0], [0, -0.95]), 0.03, M.deep)), l = sheet(1.9, 1.3, 4).root;
    const face = extrude(poly([-1.22, 0.7], [0, -0.2], [1.22, 0.7], [1.22, -0.85], [-1.22, -0.85]), 0.05, M.main, 0, 0, 0.1);
    return build(group(box(2.5, 1.6, 0.06, M.deep, 0, -0.07, -0.1), l, face, flap), (t) => { const p = saw(t, 6), o = hold(p, 0.08, 0.25, 0.8, 0.95); flap.rotation.x = -o * PI * 0.95; flap.position.z = 0.15 - o * 0.25; l.position.set(0, -0.12 + hold(p, 0.25, 0.45, 0.65, 0.82) * 0.95, 0); });
  },
  chat() {
    const bub = (m: THREE.Material, d: number) => { const dots = [-0.32, 0, 0.32].map((x) => ball(0.09, M.paper, x, 0, 0.17)); return { dots, g: group(box(1.65, 0.85, 0.28, m, 0, 0, 0, 0.26), extrude(poly([0, 0], [0.4, 0], [d > 0 ? 0.45 : -0.05, -0.32]), 0.14, m, d * 0.45 - 0.2, -0.38, 0), ...dots) }; };
    const a = bub(M.main, -1), b = bub(M.ink, 1);
    return build(group(a.g, b.g), (t) => { const p = saw(t, 5), x = hold(p, 0, 0.12, 0.92, 1), y = hold(p, 0.35, 0.47, 0.92, 1); a.g.position.set(-0.6, 0.55, 0); b.g.position.set(0.6, -0.5, 0.25); a.g.scale.setScalar(Math.max(0.01, x)); b.g.scale.setScalar(Math.max(0.01, y)); [a, b].forEach((q) => q.dots.forEach((d, i) => { d.position.y = Math.max(0, sin(t, 5, -i * 0.8)) * 0.13; })); });
  },
  bell() {
    const b = pivot(0, 0.95, 0, ball(0.62, M.gold, 0, -0.55, 0), cyl(0.62, 0.95, 0.95, M.gold, 0, -1.0, 0), cyl(1.05, 1.05, 0.13, M.deep, 0, -1.48, 0), ball(0.12, M.deep, 0, 0.1, 0)), clap = pivot(0, 0.2, 0, ball(0.2, M.ink, 0, -1.0, 0));
    const waves = [1, -1].map((s) => { const r = ring(1.3, 0.045, M.main, 0, -0.1, 0, 0.9); r.rotation.z = s > 0 ? -0.45 : PI - 0.45; return r; });
    return build(group(b, clap, ...waves), (t) => { const p = saw(t, 3.2), a = Math.exp(-p * 3.2) * sin(p * 3.2, 11) * 0.5; b.rotation.z = a; clap.rotation.z = -a * 0.9; waves.forEach((w) => { w.scale.setScalar(0.85 + p * 0.3); w.visible = p < 0.45; }); });
  },
  horn() {
    const h = pivot(-0.45, 0, 0, (() => { const c = cyl(0.24, 0.85, 1.35, M.main, 0.35, 0, 0); c.rotation.z = PI / 2; return c; })(), (() => { const c = cyl(0.88, 0.88, 0.1, M.gold, 1.05, 0, 0); c.rotation.z = PI / 2; return c; })(), box(0.45, 0.55, 0.55, M.ink, -0.5, 0, 0), box(0.2, 0.75, 0.22, M.ink, -0.2, -0.55, 0));
    const w = [0, 1, 2].map((i) => pivot(1, 0.12, 0, tube([[0.2, 0.35 + i * 0.12], [0.3 + i * 0.03, 0], [0.2, -0.35 - i * 0.12]], 0.05, M.coral)));
    return build(group(h, ...w), (t) => { h.rotation.z = 0.15 + sin(t, 6) * 0.03 * hold(saw(t, 3), 0, 0.1, 0.6, 0.7); w.forEach((o, i) => { const p = saw(t, 1.6, -i * 0.2); o.position.x = 0.75 + p * 0.55; o.scale.setScalar(Math.max(0.01, Math.sin(p * PI))); }); h.rotation.x = 0.2; });
  },
  headset() {
    const cup = (x: number) => box(0.36, 0.78, 0.6, M.main, x, -0.3, 0, 0.16), mic = pivot(1.02, -0.55, 0.1, tube([[0, 0], [-0.1, -0.42, 0.25], [-0.55, -0.6, 0.5]], 0.05, M.steel), ball(0.14, M.coral, -0.6, -0.6, 0.52)), band = ring(1, 0.1, M.ink, 0, -0.05, 0, PI);
    const talk = [0, 1, 2].map((i) => box(0.1, 0.45, 0.1, M.glow, -0.28 + i * 0.28, -0.2, 0));
    return build(group(band, cup(-1.02), cup(1.02), mic, ...talk), (t) => { talk.forEach((b, i) => { b.scale.y = 0.3 + 1.1 * wave(t, 0.7 + i * 0.17, i * 0.3); }); mic.rotation.y = sin(t, 1.2) * 0.12; });
  },
  video() {
    const play = extrude(poly([-0.24, 0.34], [0.38, 0], [-0.24, -0.34]), 0.12, M.main, 0, 0.18, 0.2), bar = pivot(-1.15, -0.68, 0.12, box(2.3, 0.09, 0.06, M.glow, 1.15, 0, 0)), head = ball(0.1, M.paper, 0, -0.68, 0.15);
    return build(group(box(2.9, 1.95, 0.16, M.ink, 0, 0, 0, 0.12), box(2.6, 1.3, 0.05, M.mint, 0, 0.18, 0.07), box(2.3, 0.07, 0.05, M.steel, 0, -0.68, 0.09), play, bar, head), (t) => { const p = saw(t, 7); bar.scale.x = Math.max(0.01, p); head.position.x = -1.15 + 2.3 * p; play.scale.setScalar(1 + 0.14 * wave(t, 1.6)); play.rotation.y = seg(p, 0, 0.18) * PI * 2; });
  },
  // ------------------------------------------------------------ people and company
  people() {
    const a = [person(M.sky, -1, -0.2, 0.95), person(M.main, 0, 0.25, 1.15), person(M.coral, 1, -0.2, 0.95)];
    return build(group(...a, cyl(1.65, 1.75, 0.12, M.ink, 0, -0.95, 0)), (t) => a.forEach((o, i) => { const j = Math.max(0, sin(t, 2.4, -i * 1.1)); o.position.y = -0.1 + j * 0.28; o.rotation.y = sin(t, 1.2, i) * 0.5; }));
  },
  leader() {
    const top = person(M.main, 0, 0, 0.95), l = person(M.sky, -1.05, 0, 0.75), r = person(M.gold, 1.05, 0, 0.75), flag = pivot(0.55, 0.75, 0, cyl(0.035, 0.035, 1.05, M.ink, 0, 0, 0), extrude(poly([0, 0.5], [0.55, 0.32], [0, 0.14]), 0.03, M.coral));
    return build(group(box(1, 1, 0.8, M.deep, 0, -0.8, 0), box(0.95, 0.55, 0.8, M.mint, -1.03, -1.03, 0), box(0.95, 0.55, 0.8, M.mint, 1.03, -1.03, 0), top, l, r, flag), (t) => { top.position.y = 0.35; l.position.y = r.position.y = -0.24; l.rotation.z = sin(t, 1.8) * 0.08; r.rotation.z = -sin(t, 1.8) * 0.08; top.rotation.y = sin(t, 0.9) * 0.6; flag.rotation.y = sin(t, 2.2) * 0.45; });
  },
  trophy() {
    const h = (s: number) => { const r = ring(0.34, 0.07, M.gold, s * 0.78, 0.5, 0, PI); r.rotation.z = s > 0 ? -PI / 2 : PI / 2; return r; };
    const cup = pivot(0, 0, 0, cyl(0.8, 0.42, 1, M.gold, 0, 0.45, 0), h(1), h(-1), cyl(0.1, 0.16, 0.45, M.gold, 0, -0.25, 0), extrude(starShape(0.28), 0.08, M.paper, 0, 0.5, 0.68)), bits = Array.from({ length: 8 }, (_, i) => box(0.11, 0.11, 0.03, [M.main, M.coral, M.sky, M.mint][i % 4]));
    return build(group(cup, cyl(0.6, 0.6, 0.22, M.ink, 0, -0.58, 0), box(1.5, 0.35, 1, M.deep, 0, -0.88, 0), ...bits), (t) => { cup.rotation.y = sin(t, 0.8) * 0.7; bits.forEach((b, i) => { const p = saw(t, 3.5, i / 8), a = i * 2.4; b.position.set(Math.cos(a) * (0.5 + p), 1.35 - p * p * 2.3, Math.sin(a) * 0.7); b.rotation.set(t * 3 + i, t * 2, i); b.scale.setScalar(Math.max(0.01, 1 - seg(p, 0.8, 1))); }); });
  },
  stars() {
    const s = [-1.15, 0, 1.15].map((x, i) => extrude(starShape(i === 1 ? 0.72 : 0.52), 0.2, M.gold, x, i === 1 ? 0.25 : -0.05, 0));
    return build(group(...s, box(2.6, 0.12, 0.3, M.main, 0, -0.85, 0), box(1.6, 0.12, 0.3, M.line, 0, -1.12, 0)), (t) => s.forEach((o, i) => { const k = hold(saw(t, 4.5), i * 0.12, i * 0.12 + 0.18, 0.9, 1); o.scale.setScalar(Math.max(0.01, k)); o.rotation.z = (1 - k) * -2.2; o.rotation.y = sin(t, 1.8, i) * 0.4; }));
  },
  heart() {
    const h = extrude(heartShape(0.95), 0.36, M.coral, 0, 0.18, 0), palm = pivot(0, -1, 0, tube([[-1.15, 0.35], [-0.8, -0.05], [0, -0.2], [0.8, -0.05], [1.15, 0.35]], 0.14, M.main));
    return build(group(h, palm), (t) => { const p = saw(t, 1.5), b = hold(p, 0, 0.1, 0.12, 0.25) + 0.6 * hold(p, 0.26, 0.36, 0.38, 0.5); h.scale.setScalar(0.92 + b * 0.12); h.rotation.y = sin(t, 0.9) * 0.45; h.position.y = 0.2 + sin(t, 1.3) * 0.06; });
  },
  plant() {
    const leaf = (s: number) => { const l = ball(0.36, M.main, 0.36 * s, 0, 0); l.scale.set(1, 0.42, 0.6); return l; }, stem = pivot(0, -0.42, 0, cyl(0.055, 0.07, 1.6, M.deep, 0, 0.8, 0)), ls = [0.35, 0.65, 0.95, 1.25].map((y, i) => ({ y, s: i % 2 ? 1 : -1, g: pivot(0, y - 0.42, 0, leaf(i % 2 ? 1 : -1)) })), bud = ball(0.24, M.gold, 0, 1.22, 0);
    const plant = group(stem, ...ls.map((l) => l.g), bud);
    return build(group(cyl(0.62, 0.44, 0.75, M.coral, 0, -0.85, 0), cyl(0.68, 0.68, 0.14, M.coral, 0, -0.5, 0), plant), (t) => { const p = saw(t, 8), k = hold(p, 0, 0.45, 0.92, 1); stem.scale.y = Math.max(0.02, k); ls.forEach((l) => { const g = seg(k, l.y / 1.6, l.y / 1.6 + 0.2); l.g.scale.setScalar(Math.max(0.01, g)); l.g.rotation.z = l.s * (0.5 + sin(t, 1.7, l.y) * 0.1); }); bud.scale.setScalar(Math.max(0.01, seg(k, 0.85, 1))); plant.rotation.z = sin(t, 1.1) * 0.05; });
  },
  summit() {
    const flag = pivot(0.15, 0.85, 0, cyl(0.035, 0.035, 0.8, M.ink, 0, 0, 0), extrude(poly([0, 0.4], [0.55, 0.22], [0, 0.05]), 0.04, M.coral)), climber = ball(0.13, M.gold), P: [number, number][] = [[-1.45, -1], [-0.85, -0.5], [-0.95, -0.15], [-0.3, 0.05], [-0.25, 0.4], [0.05, 0.55]];
    return build(group(cone(1.25, 1.7, M.main, 0.15, -0.3, 0, 5), cone(0.44, 0.6, M.paper, 0.15, 0.27, 0.01, 5), cone(0.75, 1, M.deep, 1.05, -0.65, 0.2, 5), cone(0.7, 0.85, M.mint, -0.95, -0.72, 0.1, 5), flag, climber), (t) => { const p = saw(t, 7) * 5.8, i = Math.min(4, Math.floor(p)), f = seg(p - i, 0, 1); climber.position.set(P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f + Math.sin(f * PI) * 0.15 + 0.1, 0.85 - (i + f) * 0.13); flag.rotation.y = sin(t, 2.6) * 0.5; });
  },
  city() {
    const B: [number, number, number, THREE.Material][] = [[-1.15, 1.2, -0.1, M.sky], [-0.42, 1.9, 0, M.main], [0.38, 1.45, 0.15, M.ink], [1.12, 2.1, -0.1, M.deep]];
    const b = B.map(([x, h, z, m]) => pivot(x, -1.1, z, box(0.62, h, 0.62, m, 0, h / 2, 0, 0.04), ...Array.from({ length: Math.floor(h / 0.42) * 2 }, (_, i) => box(0.13, 0.16, 0.03, M.gold, i % 2 ? 0.14 : -0.14, 0.3 + Math.floor(i / 2) * 0.4, 0.31))));
    return build(group(box(3.2, 0.1, 1.3, M.steel, 0, -1.15, 0), ...b), (t) => b.forEach((g, i) => { g.scale.y = 0.1 + 0.9 * hold(saw(t, 7), i * 0.07, 0.2 + i * 0.07, 0.92, 1); g.children.slice(1).forEach((w, k) => { w.visible = Math.sin(Math.floor(t * 0.9) * 7.3 + k * 3.7 + i) > -0.45; }); }));
  },
  store() {
    const aw = [0, 1, 2, 3, 4].map((i) => { const g = pivot(-1.12 + i * 0.56, 0.75, 0.35, box(0.54, 0.62, 0.09, i % 2 ? M.paper : M.main, 0, -0.28, 0, 0.05)); return g; }), door = pivot(-0.75, -0.55, 0.42, box(0.62, 1.05, 0.07, M.gold, 0.31, 0, 0)), sign = box(1.1, 0.32, 0.12, M.coral, 0, 1.05, 0.2);
    return build(group(box(2.6, 1.9, 0.7, M.ink, 0, -0.2, 0, 0.06), box(0.95, 0.75, 0.06, M.mint, 0.6, -0.42, 0.36), ...aw, door, sign, box(3, 0.1, 1.3, M.steel, 0, -1.18, 0.1)), (t) => { aw.forEach((a, i) => { a.rotation.x = -0.75 + sin(t, 1.8, i * 0.5) * 0.12; }); door.rotation.y = -hold(saw(t, 5), 0.1, 0.3, 0.6, 0.8) * 1.2; sign.rotation.x = sin(t, 1.4) * 0.15; });
  },
  // ------------------------------------------------------------ money and commerce
  coins() {
    const s = [[-0.98, 2], [0, 4], [0.98, 6]].flatMap(([x, n], c) => Array.from({ length: n }, (_, i) => ({ o: coin(x), y: -1 + i * 0.27, d: c * 0.1 + i * 0.045 })));
    return build(group(...s.map((x) => x.o), box(3.2, 0.12, 1.1, M.deep, 0, -1.15, 0)), (t) => s.forEach(({ o, y, d }) => { const k = hold(saw(t, 6), d, d + 0.1, 0.92, 1); o.position.y = y + (1 - k) * 1.2; o.scale.setScalar(Math.max(0.01, k)); o.rotation.y = t * 0.6; }));
  },
  scale() {
    const beam = pivot(0, 0.85, 0, box(2.6, 0.11, 0.14, M.gold)), pan = () => pivot(0, 0, 0, tube([[0, 0], [-0.38, -0.75]], 0.022, M.steel, false), tube([[0, 0], [0.38, -0.75]], 0.022, M.steel, false), cyl(0.5, 0.34, 0.13, M.main, 0, -0.8, 0)), a = pan(), b = pan(); a.add(box(0.32, 0.32, 0.32, M.coral, 0, -0.58, 0)); b.add(ball(0.2, M.sky, 0, -0.55, 0));
    return build(group(cyl(0.08, 0.11, 2, M.ink, 0, -0.1, 0), ball(0.15, M.gold, 0, 0.95, 0), cyl(0.5, 0.65, 0.16, M.ink, 0, -1.15, 0), beam, a, b), (t) => { const r = sin(t, 1.2) * 0.2 * (0.5 + 0.5 * wave(t, 9)); beam.rotation.z = r; a.position.set(-1.22 * Math.cos(r), 0.85 - 1.22 * Math.sin(r), 0); b.position.set(1.22 * Math.cos(r), 0.85 + 1.22 * Math.sin(r), 0); });
  },
  bag() {
    const items = [box(0.36, 0.36, 0.36, M.gold), ball(0.22, M.sky), box(0.5, 0.26, 0.26, M.coral)];
    return build(group(box(1.75, 1.6, 0.12, M.main, 0, -0.45, 0.36, 0.06), box(1.75, 1.6, 0.12, M.deep, 0, -0.45, -0.36, 0.06), box(0.12, 1.6, 0.8, M.deep, -0.82, -0.45, 0, 0.05), box(0.12, 1.6, 0.8, M.deep, 0.82, -0.45, 0, 0.05), tube([[-0.4, 0.2], [-0.36, 0.7], [0, 0.88], [0.36, 0.7], [0.4, 0.2]].map(([x, y]) => [x, y, 0.45]), 0.05, M.ink), ...items), (t) => items.forEach((o, i) => { const p = saw(t, 4.5, i / 3); o.position.set((i - 1) * 0.35, 1.45 - seg(p, 0, 0.5) * 1.9, 0); o.rotation.set(t * 1.2, t, 0); o.scale.setScalar(Math.max(0.01, hold(p, 0, 0.12, 0.55, 0.65))); }));
  },
  tag() {
    const s = poly([-0.62, -1.1], [0.62, -1.1], [0.62, 0.45], [0.28, 0.9], [-0.28, 0.9], [-0.62, 0.45]), g = pivot(0, 1.2, 0, pivot(0, -0.95, 0, extrude(s, 0.16, M.main), disc(0.13, 0.22, M.paper, 0, 0.58, 0), ball(0.14, M.paper, -0.24, 0.08, 0.1), ball(0.14, M.paper, 0.24, -0.56, 0.1), tube([[-0.3, -0.62, 0.13], [0.3, 0.14, 0.13]], 0.05, M.paper, false)), tube([[0, 0.05], [0.05, -0.15], [0, -0.37]], 0.03, M.ink));
    return build(group(g, ball(0.1, M.ink, 0, 1.25, 0)), (t) => { g.rotation.z = sin(t, 1.9) * 0.28; g.rotation.y = sin(t, 0.8) * 0.7; });
  },
  card() {
    const c = pivot(0, 0, 0, box(2.1, 1.3, 0.09, M.main, 0, 0, 0, 0.1), box(2.1, 0.22, 0.1, M.ink, 0, 0.34, 0.01, 0.02), box(0.36, 0.28, 0.05, M.gold, -0.7, -0.08, 0.05), box(1.1, 0.08, 0.05, M.mint, -0.3, -0.42, 0.05));
    return build(group(c, box(2.6, 0.5, 0.95, M.ink, 0, -0.95, 0, 0.1), box(2.2, 0.06, 0.2, M.steel, 0, -0.69, 0.05), ball(0.08, M.glow, 1.05, -0.9, 0.47)), (t) => { const p = saw(t, 5); c.position.y = 0.55 - hold(p, 0.15, 0.35, 0.65, 0.85) * 0.75; c.rotation.y = seg(p, 0.85, 1) * PI * 2; });
  },
  // ------------------------------------------------------------ time and events
  clock() {
    const h = pivot(0, 0, 0.18, box(0.1, 0.6, 0.06, M.ink, 0, 0.26, 0)), m = pivot(0, 0, 0.22, box(0.07, 0.88, 0.06, M.deep, 0, 0.4, 0)), s = pivot(0, 0, 0.26, box(0.035, 1, 0.04, M.coral, 0, 0.38, 0));
    return build(group(disc(1.28, 0.26, M.main), disc(1.1, 0.1, M.paper, 0, 0, 0.11), ...Array.from({ length: 12 }, (_, i) => ball(i % 3 ? 0.035 : 0.065, M.ink, Math.sin(i * PI / 6) * 0.95, Math.cos(i * PI / 6) * 0.95, 0.17)), h, m, s, ball(0.09, M.ink, 0, 0, 0.28)), (t) => { m.rotation.z = -t * 0.5; h.rotation.z = -t * 0.5 / 12 - 1; s.rotation.z = -(Math.floor(t) + seg(t % 1, 0, 0.25)) * PI / 30; });
  },
  calendar() {
    const pg = pivot(0, 0.62, 0.1, box(2.15, 1.55, 0.05, M.paper, 0, -0.78, 0)), days = Array.from({ length: 12 }, (_, i) => box(0.3, 0.26, 0.06, i === 6 ? M.main : M.mint, -0.72 + (i % 4) * 0.48, 0.3 - Math.floor(i / 4) * 0.42, 0.06)), hot = days[6];
    return build(group(box(2.35, 2.2, 0.12, M.ink, 0, -0.1, -0.08, 0.1), box(2.15, 1.55, 0.05, M.paper, 0, -0.16, 0), box(2.35, 0.42, 0.24, M.coral, 0, 0.82, 0), ...[-0.6, 0.6].map((x) => cyl(0.06, 0.06, 0.45, M.steel, x, 1.02, 0.1)), ...days, pg), (t) => { const p = saw(t, 5), f = seg(p, 0.05, 0.4); pg.rotation.x = -f * 2.9; pg.visible = f > 0 && f < 0.98; hot.scale.set(1 + 0.25 * wave(t, 1.6), 1 + 0.25 * wave(t, 1.6), 1.6); });
  },
  cap() {
    const tas = pivot(0.85, 0.1, 0.85, cyl(0.025, 0.025, 0.65, M.gold, 0, -0.32, 0), cyl(0.05, 0.1, 0.24, M.gold, 0, -0.7, 0)), top = box(1.75, 0.1, 1.75, M.ink, 0, 0.1, 0, 0.03), c = pivot(0, 0, 0, top, cyl(0.62, 0.7, 0.45, M.main, 0, -0.18, 0), ball(0.07, M.gold, 0, 0.17, 0), tube([[0, 0.17, 0], [0.85, 0.16, 0.85]], 0.025, M.gold, false), tas);
    const books = [[1.7, M.coral, 0.05], [1.9, M.sky, -0.12], [2.1, M.deep, 0]].map(([w, m, r], i) => { const b = box(w as number, 0.24, 1.1, m as THREE.Material, 0, -0.75 - i * 0.26, 0, 0.05); b.rotation.y = r as number; return b; });
    return build(group(c, ...books), (t) => { const p = saw(t, 4.5), j = Math.sin(seg(p, 0.1, 0.6) * PI); c.position.y = -0.12 + j * 0.85; c.rotation.set(0.25, 0.75 + seg(p, 0.1, 0.6) * PI * 2, j * 0.3); tas.rotation.z = sin(t, 3) * 0.25; });
  },
  // ------------------------------------------------------------ odds and ends
  cookie() {
    const s = extrude(poly(...Array.from({ length: 48 }, (_, i): [number, number] => { const a = (i / 48) * PI * 2, d = Math.min(...[[1.05, 0.7], [0.62, 1.08], [1.2, 0.2]].map(([x, y]) => Math.hypot(Math.cos(a) * 1.15 - x, Math.sin(a) * 1.15 - y))); const r = d < 0.36 ? 0.86 : 1.15; return [Math.cos(a) * r, Math.sin(a) * r]; })), 0.26, M.gold);
    const chips = [[-0.5, 0.45], [0.1, 0.1], [-0.65, -0.3], [0.5, -0.5], [-0.05, -0.75], [0.05, 0.72]].map(([x, y]) => ball(0.13, M.ink, x, y, 0.16)), c = group(s, ...chips), crumbs = [0, 1, 2, 3].map((i) => ball(0.06 + i * 0.012, M.gold));
    return build(group(c, ...crumbs), (t) => { c.rotation.set(0, sin(t, 0.9) * 0.5, sin(t, 0.6) * 0.35); crumbs.forEach((o, i) => { const p = saw(t, 2.8, i / 4); o.position.set(1 + p * 0.35 + i * 0.05, 0.75 - p * p * 2, 0.1); o.scale.setScalar(Math.max(0.01, 1 - p)); }); });
  },
  cloud() {
    const c = pivot(0, 0.35, 0, ball(0.6, M.paper, 0, 0.18, 0), ball(0.45, M.paper, -0.65, -0.05, 0), ball(0.5, M.paper, 0.65, -0.02, 0), box(1.75, 0.55, 0.7, M.paper, 0, -0.24, 0, 0.27)), plug = pivot(0, 0, 0, box(0.36, 0.34, 0.3, M.coral), box(0.07, 0.2, 0.07, M.steel, -0.09, 0.24, 0), box(0.07, 0.2, 0.07, M.steel, 0.09, 0.24, 0), tube([[0, -0.15], [0.05, -0.4], [-0.25, -0.6], [-0.7, -0.62]], 0.045, M.ink));
    return build(group(c, plug, box(0.5, 0.16, 0.4, M.ink, 0, -0.18, 0)), (t) => { const p = saw(t, 4); plug.position.y = -0.95 + 0.33 * hold(p, 0.15, 0.4, 0.5, 0.58) - hold(p, 0.5, 0.6, 0.8, 1) * 0.1; plug.rotation.z = sin(t, 5) * 0.05; c.position.y = 0.38 + sin(t, 1.2) * 0.06; });
  },
  wall() {
    const fire = box(0.6, 0.42, 0.42, M.coral), b = Array.from({ length: 11 }, (_, i) => { const r = Math.floor(i / 4), off = r % 2 ? 0.36 : 0; return { x: -1.08 + (i % 4) * 0.72 + off, y: -0.9 + r * 0.5, o: box(0.68, 0.46, 0.45, i % 3 ? M.main : M.deep, 0, 0, 0, 0.05) }; });
    return build(group(...b.map((q) => { q.o.position.set(q.x - 0.1, q.y, 0); return q.o; }), fire), (t) => { const p = saw(t, 3), k = p < 0.45 ? seg(p, 0, 0.45) : 1, back = seg(p, 0.45, 1); fire.position.set(0.1 + back * 0.9, -0.1 + Math.sin(back * PI) * 0.9 - back * 0.4, 1.7 - k * 1.25 + back * 0.8); fire.rotation.set(back * 5, back * 3, 0); fire.scale.setScalar(Math.max(0.01, hold(p, 0, 0.1, 0.8, 0.98))); b.forEach((q) => { q.o.position.z = -0.16 * hold(p, 0.42, 0.47, 0.5, 0.8) * Math.max(0, 1 - Math.hypot(q.x - 0.1, q.y + 0.1)); }); });
  },
  sign() {
    const a = pivot(0, 0.72, 0.1, extrude(poly([-0.85, 0.24], [0.75, 0.24], [1.1, 0], [0.75, -0.24], [-0.85, -0.24]), 0.12, M.main), box(0.95, 0.09, 0.05, M.paper, -0.05, 0, 0.12)), b = pivot(0, 0.08, 0.1, extrude(poly([0.85, 0.24], [-0.75, 0.24], [-1.1, 0], [-0.75, -0.24], [0.85, -0.24]), 0.12, M.coral), box(0.95, 0.09, 0.05, M.paper, 0.05, 0, 0.12));
    return build(group(cyl(0.09, 0.09, 2.4, M.ink, 0, -0.05, 0), ball(0.14, M.gold, 0, 1.2, 0), cyl(0.7, 0.8, 0.14, M.deep, 0, -1.2, 0), a, b), (t) => { a.rotation.y = sin(t, 1) * 0.6; b.rotation.y = -sin(t, 1.3, 0.6) * 0.6; });
  },
  bin() {
    const lid = pivot(-0.72, 0.5, 0, cyl(0.78, 0.78, 0.13, M.ink, 0.72, 0, 0), box(0.4, 0.12, 0.16, M.ink, 0.72, 0.12, 0)), p1 = sheet(0.6, 0.75, 3).root;
    return build(group(cyl(0.7, 0.52, 1.5, M.coral, 0, -0.38, 0), ...[-0.3, 0, 0.3].map((x) => box(0.07, 1.05, 0.06, M.paper, x, -0.38, 0.6)), lid, p1), (t) => { const p = saw(t, 4.5); lid.rotation.z = hold(p, 0.05, 0.2, 0.6, 0.72) * 1.2; p1.position.set(0.15, 1.35 - seg(p, 0.15, 0.55) * 1.5, 0); p1.rotation.z = p * 3; p1.scale.setScalar(Math.max(0.01, hold(p, 0.05, 0.15, 0.48, 0.55))); });
  },
  history() {
    const s = [0, 1, 2, 3].map(() => sheet(1.7, 1.25, 3)), n = s.length;
    return build(group(...s.map((x) => x.root)), (t) => s.forEach((x, i) => { const p = saw(t, 8, i / n); x.root.position.set(0.55 - p * 1.1, -0.7 + p * 1.3, 0.9 - p * 1.8); x.root.scale.setScalar(Math.max(0.01, hold(p, 0, 0.1, 0.88, 1))); x.root.rotation.x = -0.2; }));
  },
} satisfies Record<string, () => Built>;

export type ModelName = keyof typeof MODELS;
