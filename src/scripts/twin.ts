// "Digital Twin"-Szenen fuer die Zielgruppen-Karten (Three.js).
// Gebaeude als leuchtendes Wireframe auf dunklem Grund, rote Energiefluesse, langsames Drehen.
// Rendert nur, solange die Karte sichtbar ist. Antippen schaltet das Licht (Fenster) an.
import * as THREE from 'three';

const RED = 0xc8202b;
const EDGE = 0xd9e2ec;
const BG = 0x0e1014;

type Built = { root: THREE.Group; tick: (t: number) => void; windows: THREE.Mesh[] };

const glowTex = (() => {
  let tex: THREE.Texture | null = null;
  return () => {
    if (tex) return tex;
    const cv = document.createElement('canvas'); cv.width = cv.height = 64;
    const x = cv.getContext('2d')!;
    const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,110,110,1)'); g.addColorStop(.3, 'rgba(200,32,43,.85)'); g.addColorStop(1, 'rgba(200,32,43,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    return (tex = new THREE.CanvasTexture(cv));
  };
})();

function kit(root: THREE.Group) {
  const edgeMat = new THREE.LineBasicMaterial({ color: EDGE, transparent: true, opacity: .9 });
  const fineMat = new THREE.LineBasicMaterial({ color: 0x66717e, transparent: true, opacity: .85 });
  const faceMat = new THREE.MeshBasicMaterial({ color: 0x1a2028, transparent: true, opacity: .6, side: THREE.DoubleSide });
  const winOff = () => new THREE.MeshBasicMaterial({ color: 0x232a33, transparent: true, opacity: .9, side: THREE.DoubleSide });
  const windows: THREE.Mesh[] = [];
  const solid = (geo: THREE.BufferGeometry, x: number, y: number, z: number, edges = edgeMat) => {
    const m = new THREE.Mesh(geo, faceMat); m.position.set(x, y, z); root.add(m);
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edges); e.position.set(x, y, z); root.add(e);
    return m;
  };
  const box = (w: number, h: number, d: number, x: number, y: number, z: number, edges = edgeMat) => solid(new THREE.BoxGeometry(w, h, d), x + w / 2, y + h / 2, z + d / 2, edges);
  // Fenster auf einer Fassade: axis 'z' = Flaeche zeigt nach +z, 'x' = nach +x
  const win = (axis: 'x' | 'z', at: number, u0: number, y0: number, w: number, h: number) => {
    const g = new THREE.PlaneGeometry(w, h);
    const m = new THREE.Mesh(g, winOff());
    if (axis === 'z') m.position.set(u0 + w / 2, y0 + h / 2, at + .01);
    else { m.rotation.y = Math.PI / 2; m.position.set(at + .01, y0 + h / 2, u0 + w / 2); }
    root.add(m); windows.push(m);
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(g), fineMat); e.position.copy(m.position); e.rotation.copy(m.rotation); root.add(e);
  };
  const flow = (pts: [number, number, number][], n = 5) => {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', .05);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 96, .028, 6), new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: .55 })));
    const sprites = Array.from({ length: n }, () => {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
      s.scale.set(.7, .7, 1); root.add(s); return s;
    });
    return (t: number) => sprites.forEach((s, i) => s.position.copy(curve.getPointAt((t * .22 + i / n) % 1)));
  };
  const redLines = (pts: number[]) => {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: RED })); root.add(l); return l;
  };
  const fan = (x: number, y: number, z: number, r = .45) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.x = -Math.PI / 2; root.add(g);
    g.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.CircleGeometry(r, 32)), new THREE.LineBasicMaterial({ color: RED })));
    const blades = new THREE.Group(); g.add(blades);
    const bl = new THREE.BufferGeometry(); bl.setAttribute('position', new THREE.Float32BufferAttribute([-r * .85, 0, 0, r * .85, 0, 0, 0, -r * .85, 0, 0, r * .85, 0], 3));
    blades.add(new THREE.LineSegments(bl, new THREE.LineBasicMaterial({ color: RED })));
    return (t: number) => { blades.rotation.z = t * 3; };
  };
  return { box, solid, win, flow, redLines, fan, windows, edgeMat, fineMat };
}

function roofGeo(w: number, d: number, h: number) {
  // Satteldach, First entlang x
  const g = new THREE.BufferGeometry();
  const v = [0, 0, 0, w, 0, 0, w, h, d / 2, 0, h, d / 2, 0, 0, d, w, 0, d, w, h, d / 2, 0, h, d / 2, w, 0, 0, w, 0, d, w, h, d / 2, 0, 0, 0, 0, 0, d, 0, h, d / 2];
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.setIndex([0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6, 8, 9, 10, 11, 13, 12]);
  return g;
}

const scenes: Record<string, (root: THREE.Group) => Built> = {
  people(root) {
    const k = kit(root);
    k.box(6, 3, 4, -3, 0, -2);
    k.solid(roofGeo(6, 4, 1.9), -3, 3, -2);
    for (const x of [-2.5, -1.1]) k.win('z', 2, x, .8, .9, 1.1);
    for (const x of [.9, 2.1]) k.win('z', 2, x, .8, .9, 1.1);
    k.win('z', 2, -.05, 0, .8, 1.9);
    k.win('x', 3, -1.4, .9, 1, 1.1); k.win('x', 3, .4, .9, 1, 1.1);
    // PV auf der vorderen Dachflaeche
    const pv = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.PlaneGeometry(4.4, 1.6, 4, 2)), new THREE.LineBasicMaterial({ color: RED }));
    pv.position.set(-.2, 3.97, 1.04); pv.rotation.x = -Math.atan2(2, 1.9); root.add(pv);
    k.box(1.2, 1, .7, 4, 0, .6);
    const f = k.fan(4.6, 1.02, .95, .28);
    const fl = k.flow([[-1.8, 3.6, 1.45], [1.5, 3.05, 2.1], [2.8, 2.2, 2.05], [3.05, .2, 2.05], [3.9, .05, 1.6], [4.3, .4, 1.3]]);
    return { root, windows: k.windows, tick: (t) => { fl(t); f(t); } };
  },
  factory(root) {
    const k = kit(root);
    k.box(7, 3, 5, -4.5, 0, -2.5);
    k.box(3, 5, 4, 2.5, 0, -2);
    for (const x of [-3.8, -1.6]) k.win('z', 2.5, x, 0, 1.7, 2.2);
    for (let i = 0; i < 6; i++) k.win('z', 2.5, -3.9 + i * 1.05, 2.45, .8, .35);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) k.win('z', 2, 2.75 + c * .9, .5 + r * 1.1, .65, .7);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) k.win('x', 5.5, -1.7 + c * 1.2, .5 + r * 1.1, .9, .7);
    k.box(1.4, .6, 1.2, -3.2, 3, -1.4); k.box(1.4, .6, 1.2, -1, 3, -1.4);
    const f1 = k.fan(-2.5, 3.62, -.8, .4), f2 = k.fan(-.3, 3.62, -.8, .4);
    const fl = k.flow([[-4.3, 2.9, 2.55], [2.3, 2.9, 2.55], [2.5, 2.9, 2.05], [2.6, 4.6, 2.05]], 6);
    return { root, windows: k.windows, tick: (t) => { fl(t); f1(t); f2(-t); } };
  },
  crane(root) {
    const k = kit(root);
    for (let f = 0; f < 3; f++) {
      k.box(6, .25, 4.4, -2.5, f * 1.4, -2.2);
      for (const [x, z] of [[-2.4, 2], [0.4, 2], [3.3, 2], [3.3, -2.1], [-2.4, -2.1], [0.4, -2.1]]) k.box(.15, 1.15, .15, x, f * 1.4 + .25, z, k.fineMat);
    }
    k.box(6, .25, 4.4, -2.5, 4.2, -2.2);
    // naechstes Geschoss als rotes Drahtmodell
    const rw = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(6, 1.4, 4.4)), new THREE.LineBasicMaterial({ color: RED, transparent: true, opacity: .9 }));
    rw.position.set(.5, 5.15, 0); root.add(rw);
    for (let f = 0; f < 3; f++) for (let c = 0; c < 3; c++) k.win('z', 2.2, -2 + c * 1.9, f * 1.4 + .45, 1.3, .75);
    // Kran
    k.box(.35, 7.6, .35, -5, 0, -1.2);
    k.box(9.5, .3, .3, -7, 7.6, -1.15);
    k.box(1, .7, .5, -7, 7.1, -1.25);
    const tie = new THREE.BufferGeometry(); tie.setAttribute('position', new THREE.Float32BufferAttribute([-4.85, 8.8, -1, -6.8, 7.9, -1, -4.85, 8.8, -1, 1.5, 7.9, -1, -4.85, 7.6, -1, -4.85, 8.8, -1], 3));
    root.add(new THREE.LineSegments(tie, k.edgeMat));
    const hook = new THREE.Group(); root.add(hook);
    const rope = new THREE.BufferGeometry(); rope.setAttribute('position', new THREE.Float32BufferAttribute([0, 7.6, -1, 0, 6.6, -1], 3));
    const ropeL = new THREE.LineSegments(rope, k.fineMat); hook.add(ropeL);
    const beam = new THREE.Mesh(new THREE.BoxGeometry(1.8, .18, .4), new THREE.MeshBasicMaterial({ color: RED }));
    beam.position.set(0, 6.5, -1); hook.add(beam);
    return { root, windows: k.windows, tick: (t) => {
      const p = (Math.sin(t * .5) + 1) / 2;
      hook.position.x = -1 + p * 2.2;
      const drop = Math.max(0, Math.sin(t * .5 + 1)) * .8;
      beam.position.y = 6.5 - drop; (rope.attributes.position as THREE.BufferAttribute).setY(1, 6.6 - drop); rope.attributes.position.needsUpdate = true;
    } };
  },
  public(root) {
    const k = kit(root);
    k.box(10, .25, 6.4, -5, 0, -3.2); k.box(9.4, .25, 5.8, -4.7, .25, -2.9);
    k.box(8.6, 3, 4.4, -4.3, .5, -2.6);
    k.box(9, .3, 4.8, -4.5, 3.5, -2.8);
    k.box(3.6, 1.4, 2.6, -1.8, 3.8, -1.3);
    for (let i = 0; i < 9; i++) k.box(.22, 3, .22, -4.3 + i * 1.05, .5, 2.15, k.fineMat);
    for (let i = 0; i < 8; i++) k.win('z', 1.8, -4.05 + i * 1.05, .7, .7, 2.5);
    for (let i = 0; i < 4; i++) k.win('z', 1.3, -1.6 + i * .85, 4.1, .6, .7);
    for (let i = 0; i < 3; i++) k.win('x', 4.3, -2 + i * 1.4, .9, 1, 2);
    const fl = k.flow([[-7, .05, 3.6], [-3, .05, 3.6], [-.2, .05, 3.6], [-.2, .55, 2.4]], 5);
    return { root, windows: k.windows, tick: (t) => fl(t) };
  },
};

export function mountTwin(el: HTMLElement) {
  const kind = el.dataset.kind || 'people';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
  } catch { el.classList.add('no-gl'); return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  el.appendChild(renderer.domElement);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(BG); scene.fog = new THREE.Fog(BG, 16, 34);
  scene.add(new THREE.GridHelper(30, 30, 0x2a3038, 0x1a1f26));
  const cam = new THREE.PerspectiveCamera(30, 1.6, .1, 100);
  const camPos: Record<string, [number, number, number, number, number, number]> = {
    people: [13, 8.4, 15, .8, 2.1, 0], factory: [14.5, 9.6, 16.5, 0, 2.4, 0], crane: [16.5, 10.5, 18.5, -1, 4.3, 0], public: [14, 9, 16, 0, 2.1, 0],
  };
  const [cx, cy, cz, lx, ly, lz] = camPos[kind] ?? camPos.people;
  cam.position.set(cx, cy, cz); cam.lookAt(lx, ly, lz);
  const root = new THREE.Group(); scene.add(root);
  const built = (scenes[kind] ?? scenes.people)(root);
  // Scan-Ebene, die langsam nach oben laeuft
  const scan = new THREE.Mesh(new THREE.PlaneGeometry(11, 8), new THREE.MeshBasicMaterial({ color: 0x9fc2ff, transparent: true, opacity: .045, side: THREE.DoubleSide, depthWrite: false }));
  scan.rotation.x = -Math.PI / 2; root.add(scan);

  const size = () => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  size(); new ResizeObserver(size).observe(el);

  let lit = false;
  el.addEventListener('click', () => {
    lit = !lit;
    built.windows.forEach((m, i) => setTimeout(() => (m.material as THREE.MeshBasicMaterial).color.set(lit ? 0xffd27a : 0x232a33), lit ? i * 25 : 0));
    if (reduce) render(lastT);
  });

  let t0 = 0, lastT = 0, visible = false, raf = 0, startAt = -1;
  const render = (t: number) => {
    lastT = t;
    const grow = reduce ? 1 : startAt < 0 ? 0 : Math.min(1, (t - startAt) / 1.6);
    const e = 1 - Math.pow(1 - grow, 3);
    root.scale.set(1, Math.max(.001, e), 1);
    root.rotation.y = -0.35 + Math.sin(t * .22) * .35;
    built.tick(t);
    scan.position.y = .05 + ((t * .45) % 6);
    scan.visible = !reduce;
    renderer.render(scene, cam);
  };
  const loop = (n: number) => { if (!visible) return; if (!t0) t0 = n; render((n - t0) / 1000); raf = requestAnimationFrame(loop); };
  if (reduce) { render(2.5); el.classList.add('gl'); return; }
  new IntersectionObserver((es) => es.forEach((e) => {
    visible = e.isIntersecting;
    if (visible) { if (startAt < 0) startAt = lastT; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); }
  }), { threshold: .2 }).observe(el);
  render(0);
  el.classList.add('gl');
}
