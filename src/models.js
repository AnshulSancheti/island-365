// Every building, at real scale: one unit is 20 metres, a storey is about 0.16. +z faces the coast.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { rng } from './layout.js';
import { M } from './materials.js';

export const KINDS = ['Build', 'Study', 'Earn', 'Move', 'People', 'Rest'];
export const WALLS = [
  ['#e8eaea', '#cfd6da', '#d9d2c6', '#b9c4cc'], ['#fff4ea', '#ffe6d6', '#fff0e4', '#f2dccd'], ['#f3ead6', '#efdcb4', '#e6e2d8', '#f0d9c0'],
  ['#2f7f9e', '#2c6fae', '#3c8f86', '#b5563f'], ['#f4ede0', '#f0d2b4', '#e9c3a4', '#dfe3da', '#f3e2b8', '#e8b9a2', '#cfdbe0'], ['#ffffff', '#f3efe6', '#ffffff', '#eeeeee'],
];
// What each kind's plot is paved with
export const YARD = [M.CONCRETE, M.PAVING, M.SLABS, M.GRASS, M.GRASS, M.GRASS];
const WHITE = '#e9e6de', DARK = '#2b2f33', STONE = '#d8cdb8', TRIM = '#efe9dc', STEEL = '#8d969c', IRON = '#23272b', GREEN = '#7f9450', LAWN = '#ffffff', OLIVE = '#6d8244', YELLOW = '#eab02a';

const tmp = new THREE.Color(), V3 = THREE.Vector3;
let detail = 1; export const setDetail = d => { detail = d; };   // phones get fewer, larger leaf cards
export class Kit {
  constructor(seed = 1) { this.body = []; this.cards = { p: [], n: [], c: [], u: [], at: [] }; this.rand = rng(seed); }
  put(g, mat, tint = '#ffffff', x = 0, y = 0, z = 0, o = {}) {
    if (g.index) g = g.toNonIndexed();
    if (o.sx || o.sy || o.sz) g.scale(o.sx || 1, o.sy || 1, o.sz || 1);
    if (o.rx) g.rotateX(o.rx); if (o.rz) g.rotateZ(o.rz); if (o.ry) g.rotateY(o.ry); g.translate(x, y, z);
    const n = g.attributes.position.count, p = g.attributes.position, uv = g.attributes.uv, c = new Float32Array(n * 3), m = new Float32Array(n), w = new Float32Array(n * 4), wall = new Float32Array(n).fill(o.wall ? 1 : 0);
    if (!o.smooth) g.computeVertexNormals(); tmp.set(tint); const [su, sv] = o.smooth || o.size || [1, 1];
    for (let i = 0; i < n; i++) {
      const s = o.flat || mat === M.WINDOW || mat === M.LAMP ? 1 : .7 + .3 * Math.min(1, Math.max(0, p.getY(i)) / .07);
      c[i * 3] = tmp.r * s; c[i * 3 + 1] = tmp.g * s; c[i * 3 + 2] = tmp.b * s; m[i] = mat + (o.smooth ? 32 : 0) + (mat === M.WINDOW ? o.rnd : 0);
      if (uv) { w[i * 4] = uv.getX(i) * (o.smooth ? su : 1); w[i * 4 + 1] = uv.getY(i) * (o.smooth ? sv : 1); w[i * 4 + 2] = su; w[i * 4 + 3] = sv; }
    }
    g.deleteAttribute('uv'); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setAttribute('aMat', new THREE.BufferAttribute(m, 1)); g.setAttribute('aWin', new THREE.BufferAttribute(w, 4)); g.setAttribute('aWall', new THREE.BufferAttribute(wall, 1));
    this.body.push(g); return this;
  }
  box(w, h, d, x, y, z, mat, tint, o) { return this.put(new THREE.BoxGeometry(w, h, d), mat, tint, x, y + h / 2, z, o); }
  cyl(r, h, x, y, z, mat, tint, o = {}) { const top = o.top ?? r, seg = o.seg || 10; return this.put(new THREE.CylinderGeometry(top, r, h, seg, 1, !!o.open), mat, tint, x, y + h / 2, z, o.round === false || seg < 9 ? o : { ...o, smooth: [6.283 * r, h] }); }
  ball(r, x, y, z, mat, tint, o = {}) { return this.put(new THREE.SphereGeometry(r, o.seg || 12, o.seg2 || 8), mat, tint, x, y, z, { smooth: [6.283 * r, 3.14 * r], ...o }); }
  rock(r, x, y, z, tint = '#ffffff') { const g = new THREE.IcosahedronGeometry(r, 1), p = g.attributes.position, a = this.rand() * 9; for (let i = 0; i < p.count; i++) { const v = new V3().fromBufferAttribute(p, i), k = 1 + .24 * Math.sin(v.x / r * 3.1 + a) * Math.cos(v.z / r * 2.7 + a * 2) + .12 * Math.sin(v.y / r * 5 + a); p.setXYZ(i, v.x * k, v.y * k * .72, v.z * k); } return this.put(g, M.ROCK, tint, x, y, z); }
  tube(a, b, r, mat, tint, o = {}) { const A = new V3(...a), B = new V3(...b), d = B.clone().sub(A), L = d.length(), g = new THREE.CylinderGeometry(o.top ?? r, r, L, o.seg || 6, 1); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), d.normalize())); const m = A.add(B).multiplyScalar(.5); return this.put(g, mat, tint, m.x, m.y, m.z, { ...o, smooth: [6.283 * r, L] }); }
  tri(w, h, d, x, y, z, mat, tint, o = {}) { const g = new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(o.peak ?? 0, h)]), { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return this.put(g, mat, tint, x, y, z, o); }
  // Pitched roof with real overhang and thickness; the ridge runs along z unless turned
  roof(w, h, d, x, y, z, mat, tint, wallMat, wallTint, o = {}) {
    const over = o.over ?? .025, L = Math.hypot(w / 2, h), a = Math.atan2(h, w / 2), W = L + over, t = .014; const turn = o.ry || 0;
    this.tri(w, h, d - .004, x, y, z, wallMat, wallTint, { wall: o.wall, ry: turn });
    for (const s of [-1, 1]) { const off = (W - L) / 2, g = new THREE.BoxGeometry(W, t, d + over * 2); g.rotateZ(-s * a); g.translate(s * (w / 4 + off * Math.cos(a)), h / 2 - off * Math.sin(a) + t * .5, 0); if (turn) g.rotateY(turn); this.put(g, mat, tint, x, y, z, { flat: true }); }
    return this;
  }
  hip(w, h, d, x, y, z, mat, tint) { const g = new THREE.CylinderGeometry(.02, Math.SQRT1_2, h, 4, 1); g.rotateY(Math.PI / 4); g.scale(w, 1, d); this.put(g, mat, tint, x, y + h / 2, z); return this.box(w * 1, .012, d * 1, x, y - .012, z, M.PAINT, TRIM); }
  pane(w, h, x, y, z, ry = 0, tint = WHITE) { return this.put(new THREE.PlaneGeometry(w, h), M.WINDOW, tint, x, y + h / 2, z, { ry, size: [w, h], rnd: this.rand() * .98 }); }
  // Rows of windows round a box. sides picks faces: front, right, back, left
  windows(w, d, x, z, floors, nx, nz, o = {}) {
    const ww = o.w || .055, hh = o.h || .085, sill = o.sill !== false;
    for (let f = 0; f < 4; f++) {
      if (o.sides && !o.sides.includes(f)) continue; const n = f % 2 ? nz : nx, span = f % 2 ? d : w, off = (f % 2 ? w : d) / 2, ry = f * Math.PI / 2, s = Math.sin(ry), c = Math.cos(ry);
      for (let i = 0; i < n; i++) floors.forEach((y, j) => {
        const u = ((i + .5) / n - .5) * span; if (o.skip && f === 0 && j === 0 && o.skip.includes(i)) return; const at = (out, up) => [x + c * u + s * (off + out), y + up, z - s * u + c * (off + out)];
        const [px, py, pz] = at(.002, 0); this.pane(ww, hh, px, py, pz, ry, o.tint);
        if (sill) { const [a, b, e] = at(.004, -.008); this.box(ww + .016, .008, .014, a, b, e, M.CONCRETE, o.trim || TRIM, { ry }); }
        if (o.lintel) { const [a, b, e] = at(.003, hh); this.box(ww + .02, .014, .008, a, b, e, M.CONCRETE, o.trim || TRIM, { ry }); }
        if (o.shutter) for (const q of [-1, 1]) { const v = u + q * (ww / 2 + .013); this.box(.02, hh, .006, x + c * v + s * (off + .002), y, z - s * v + c * (off + .002), M.WOOD, o.shutter, { ry }); }
      });
    }
    return this;
  }
  door(x, z, w = .045, h = .105, tint = '#7d5a3c', ry = 0, y = 0) { const s = Math.sin(ry), c = Math.cos(ry); this.box(w + .014, h + .008, .01, x, y, z, M.CONCRETE, TRIM, { ry }); return this.box(w, h, .01, x + s * .003, y, z + c * .003, M.WOOD, tint, { ry }); }

  // ---- Planting
  card(x, y, z, w, h, q, normal, tint, cell, bend = 0) {
    const { p, n, c, u } = this.cards; this.cards.at.push(p.length / 3, bend ? 24 : 6); const cu = cell % 2 * .5, cv = cell < 2 ? .5 : 0; tmp.set(tint.c || tint); const s = tint.s ?? 1, seg = bend ? 4 : 1;
    const at = (a, t) => { const v = new V3(a * w / 2, t * h, bend ? -bend * t * t * h : 0); v.applyQuaternion(q); return [x + v.x, y + v.y, z + v.z]; };
    for (let i = 0; i < seg; i++) { const t0 = i / seg, t1 = (i + 1) / seg; for (const [a, t] of [[-1, t0], [1, t0], [1, t1], [-1, t0], [1, t1], [-1, t1]]) { p.push(...at(a, t)); n.push(normal.x, normal.y, normal.z); c.push(tmp.r * s, tmp.g * s, tmp.b * s); u.push(cu + (a * .485 + .5) * .5, cv + (t * .97 + .015) * .5); } }
  }
  crown(x, y, z, r, h, n, tints, cell = 0, size = .95) {
    const q = new THREE.Quaternion(), e = new THREE.Euler(), rnd = this.rand; n = Math.max(4, Math.round(n * detail)); size /= Math.sqrt(detail);
    for (let i = 0; i < n; i++) {
      const cy = 1 - 2 * (i + .5) / n, a = i * 2.39996 + rnd(), s = Math.sqrt(1 - cy * cy), k = .5 + .5 * Math.sqrt(rnd()), d = new V3(s * Math.cos(a), cy, s * Math.sin(a)), w = r * size * (.9 + rnd() * .4);
      e.set(rnd() * 6.28, rnd() * 6.28, rnd() * 6.28); q.setFromEuler(e); const o = new V3(0, w / 2, 0).applyQuaternion(q);
      this.card(x + d.x * r * k - o.x, y + d.y * h * k - o.y, z + d.z * r * k - o.z, w, w, q, new V3(d.x, d.y * .8 + .45, d.z).normalize(), { c: tints[Math.floor(rnd() * tints.length)], s: (.5 + .5 * k) * (.74 + .28 * (cy * .5 + .5)) * (.93 + rnd() * .14) }, cell);
    }
    return this;
  }
  tree(x, z, h = .45, tints = [GREEN, OLIVE], o = {}) {
    const r = h * (o.wide || .3), y = o.y || 0, lean = (this.rand() - .5) * .06; this.tube([x, y - .02, z], [x + lean, y + h * .5, z], h * .032, M.BARK, '#ffffff', { top: h * .018, seg: 6 });
    for (let i = 0; i < 3; i++) { const a = i * 2.1 + this.rand(), q = .62 + this.rand() * .16; this.tube([x + lean * .7, y + h * .34, z], [x + lean + Math.cos(a) * r * .55, y + h * q, z + Math.sin(a) * r * .55], h * .013, M.BARK, '#ffffff', { top: h * .005, seg: 5 }); this.crown(x + lean + Math.cos(a) * r * .42, y + h * (.6 + .08 * i), z + Math.sin(a) * r * .42, r * .72, h * .23, Math.round((o.n || 17) * 1.5), tints); }
    return this.crown(x + lean, y + h * .78, z, r * .72, h * .24, Math.round((o.n || 17) * 1.5), tints);
  }
  pine(x, z, h = .6, tints, snow = 0) {
    this.tube([x, -.02, z], [x, h * .95, z], h * .022, M.BARK, '#ffffff', { top: h * .004, seg: 6 }); const q = new THREE.Quaternion(), q2 = new THREE.Quaternion(), R = this.rand; tmp.set('#ffffff');
    const rows = detail < 1 ? 9 : 14; for (let i = 0; i < rows; i++) { const t = i / (rows - 1), y = h * (.12 + t * .8), L = h * (.25 - .19 * t) * (.88 + R() * .24), n = Math.round(8 - t * 3); for (let j = 0; j < n; j++) { const a = j / n * 6.283 + i * .7 + R() * .3; q.setFromAxisAngle(new V3(0, 1, 0), a); q2.setFromAxisAngle(new V3(1, 0, 0), 1.75 - t * .75 + R() * .15); q.multiply(q2); this.card(x, y, z, L * .92, L, q, new V3(Math.sin(a) * .7, .7, Math.cos(a) * .7).normalize(), { c: snow && R() < snow ? '#f3f7fa' : tints[j % tints.length], s: .62 + .38 * t + R() * .14 }, 1); } }
    return this;
  }
  palm(x, z, h = .4, y = 0) {
    const R = this.rand, a = R() * 6.28, l = h * .16; let px = x, pz = z; for (let i = 0; i < 5; i++) { const t = (i + 1) / 5, nx = x + Math.cos(a) * l * t * t, nz = z + Math.sin(a) * l * t * t; this.tube([px, y + h * i / 5 - (i ? 0 : .03), pz], [nx, y + h * t, nz], h * .026 * (1 - t * .3), M.BARK, '#d8c8b0', { seg: 6 }); px = nx; pz = nz; }
    const q = new THREE.Quaternion(), q2 = new THREE.Quaternion(); for (let i = 0; i < 17; i++) { const b = i * 2.4, up = i < 6 ? .35 : i < 12 ? .85 : 1.35; q.setFromAxisAngle(new V3(0, 1, 0), b); q2.setFromAxisAngle(new V3(1, 0, 0), up); q.multiply(q2); this.card(px, y + h, pz, h * .27, h * .62, q, new V3(Math.sin(b) * .4, .85, Math.cos(b) * .4).normalize(), { c: i > 14 ? '#b5a25a' : i % 2 ? '#7f9c45' : '#92ad4e', s: .8 + R() * .3 }, 2, -.42); } return this;
  }
  tuft(x, z, h = .05, tint = GREEN, y = 0) { const q = new THREE.Quaternion(), a = this.rand() * 3; for (let i = 0; i < 2; i++) { q.setFromAxisAngle(new V3(0, 1, 0), a + i * 1.57); this.card(x, y, z, h * 1.1, h, q, new V3(0, 1, 0), { c: tint, s: .8 + this.rand() * .3 }, 3); } return this; }
  bush(x, z, r = .05, tints = [OLIVE, GREEN], y = 0) { return this.crown(x, y + r * .75, z, r, r * .85, 14, tints, 0, 1.05); }
  hedge(x0, z0, x1, z1, h = .045) { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(2, Math.round(L / .05)); this.box(L, h * .85, .026, (x0 + x1) / 2, 0, (z0 + z1) / 2, M.GRASS, '#7d8f55', { ry: -Math.atan2(z1 - z0, x1 - x0) }); for (let i = 0; i <= n; i++) this.crown(x0 + (x1 - x0) * i / n, h * .62, z0 + (z1 - z0) * i / n, .03, h * .5, 5, [OLIVE, '#6d8a42'], 0, 1.2); return this; }
  flowers(x, z, w, d, n, tints) { for (let i = 0; i < n; i++) { const px = x + (this.rand() - .5) * w, pz = z + (this.rand() - .5) * d, h = .018 + this.rand() * .016; if (i % 3 === 0) this.tuft(px, pz, h * 1.5, OLIVE); this.put(new THREE.OctahedronGeometry(.0065, 0), M.PAINT, tints[i % tints.length], px, h, pz, { flat: true }); } return this; }
  bench(x, z, ry = 0, y = 0) { const s = Math.sin(ry), c = Math.cos(ry); this.box(.085, .004, .022, x, y + .022, z, M.WOOD, '#e0b98a', { ry }); this.box(.085, .02, .004, x - s * .012, y + .03, z - c * .012, M.WOOD, '#e0b98a', { ry }); for (const q of [-.034, .034]) this.box(.004, .024, .022, x + c * q, y, z - s * q, M.METAL, IRON, { ry }); return this; }
  lamp(x, z, h = .24, y = 0, ry = 0) { const s = Math.sin(ry), c = Math.cos(ry); this.tube([x, y - .01, z], [x, y + h, z], .0031, M.METAL, IRON, { top: .0019, seg: 6 }); this.tube([x, y + h, z], [x + s * .04, y + h + .012, z + c * .04], .0017, M.METAL, IRON, { seg: 5 }); this.box(.0085, .0034, .024, x + s * .05, y + h + .0095, z + c * .05, M.METAL, IRON, { ry }); return this.box(.007, .0018, .019, x + s * .05, y + h + .0082, z + c * .05, M.LAMP, '#ffcf8a', { ry }); }
  umbrella(x, y, z, tint, r = .06) { this.tube([x, y, z], [x, y + .125, z], .0022, M.METAL, WHITE, { seg: 5 }); this.put(new THREE.ConeGeometry(r, .028, 8, 1, true), M.PAINT, tint, x, y + .12, z); this.cyl(.019, .003, x, y + .036, z, M.WOOD, '#e8d4b8', { seg: 9 }); this.tube([x, y, z], [x, y + .036, z], .003, M.METAL, STEEL, { seg: 5 }); for (let i = 0; i < 3; i++) { const a = i * 2.1; this.box(.016, .022, .016, x + .035 * Math.cos(a), y, z + .035 * Math.sin(a), M.WOOD, '#c9a27a', { ry: a }); } return this; }
  rail(x0, z0, x1, z1, y, h = .05, tint = IRON) { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(2, Math.round(L / .035)), ry = -Math.atan2(z1 - z0, x1 - x0); this.box(L, .004, .006, (x0 + x1) / 2, y + h, (z0 + z1) / 2, M.METAL, tint, { ry }); for (let i = 0; i <= n; i++) this.box(.0025, h, .0025, x0 + (x1 - x0) * i / n, y, z0 + (z1 - z0) * i / n, M.METAL, tint); return this; }
  done() {
    const { p, n, c, u } = this.cards, self = this, leaf = (p, n, c, u) => { if (!p.length) return null; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); return g; };
    // lite: the same thing from further off. Parts too thin to see are left out, and fewer, larger leaf cards stand in for many
    return { body: this.body.length ? mergeGeometries(this.body) : null, leaf: leaf(p, n, c, u), get lite() { return [[.007, 2, 1.34], [.02, 4, 1.65]].map(([thin, step, grow]) => { const b = self.body.filter(g => self.thick(g) >= thin); return { body: b.length ? mergeGeometries(b) : null, leaf: leaf(...self.thinned(step, grow)) }; }); } };
  }
  thick(g) { return g.userData.thick ??= this.width(g); }
  width(g) { const m = g.attributes.aMat.array[0] % 32; if (m >= 17 && m < 18) return 9; g.computeBoundingBox(); const s = g.boundingBox.getSize(new V3()); return [s.x, s.y, s.z].sort((a, b) => a - b)[1]; }
  thinned(step, grow) {
    const { p, n, c, u, at } = this.cards, P = [], N = [], C = [], U = [];
    for (let j = 0; j < at.length; j += 2) {
      const from = at[j], palm = at[j + 1] === 24, pine = !palm && u[from * 2] >= .5 && u[from * 2 + 1] >= .5; if (!palm && j / 2 % (pine ? step / 2 : step)) continue; const pick = !palm ? [0, 1, 2, 3, 4, 5] : step < 3 ? [...Array(24).keys()] : [0, 1, 8, 0, 8, 11, 12, 13, 20, 12, 20, 23], k = palm || (pine && step < 3) ? 1 : pine ? 1.3 : grow; let x = 0, y = 0, z = 0; for (const q of [0, 1, 2, 5]) { x += p[(from + q) * 3] / 4; y += p[(from + q) * 3 + 1] / 4; z += p[(from + q) * 3 + 2] / 4; }
      for (const q of pick) { const i = (from + q) * 3; P.push(x + (p[i] - x) * k, y + (p[i + 1] - y) * k, z + (p[i + 2] - z) * k); N.push(n[i], n[i + 1], n[i + 2]); C.push(c[i], c[i + 1], c[i + 2]); U.push(u[(from + q) * 2], u[(from + q) * 2 + 1]); }
    } return [P, N, C, U];
  }
}

const awning = (k, w, x, y, z, d, tint) => { const n = Math.round(w / .035); for (let i = 0; i < n; i++) { k.box(w / n, .003, d, x - w / 2 + (i + .5) * w / n, y, z, M.PAINT, i % 2 ? '#f4f0e6' : tint, { rx: .42 }); k.box(w / n, .014, .002, x - w / 2 + (i + .5) * w / n, y - d * .2 - .013, z + d * .455, M.PAINT, i % 2 ? '#f4f0e6' : tint); } };
const flood = (k, x, z, h) => { k.tube([x, 0, z], [x, h, z], .007, M.METAL, STEEL, { top: .004, seg: 6 }); k.box(.07, .035, .01, x, h, z, M.METAL, STEEL); for (let i = 0; i < 6; i++) k.box(.015, .011, .004, x - .022 + (i % 3) * .022, h + .005 + (i > 2 ? .014 : 0), z + (z > 0 ? -.006 : .006), M.LAMP, '#eaf2ff'); };
const unit = (k, x, y, z, s = 1) => { k.box(.07 * s, .045 * s, .05 * s, x, y, z, M.METAL, '#c4c9cc'); k.cyl(.018 * s, .006, x, y + .045 * s, z, M.METAL, DARK, { seg: 10 }); };
const line = (k, w, d, x, z, y = .0075) => k.box(w, .0012, d, x, y, z, M.PAINT, '#f2f2ee', { flat: true });
const circle = (k, r, x, z, y = .0088) => k.put(new THREE.RingGeometry(r - .0035, r, 28), M.PAINT, '#f2f2ee', x, y, z, { rx: -Math.PI / 2, flat: true });

const DRAW = [
  [ // Build
    k => {
      k.box(.6, .012, .62, 0, 0, 0, M.CONCRETE, '#c9c6bf').box(.56, .2, .44, 0, .01, -.08, M.BRICK, '#ffffff', { wall: true }).box(.575, .014, .455, 0, .2, -.08, M.CONCRETE, STONE);
      k.roof(.56, .13, .44, 0, .212, -.08, M.SHEET, '#7f98a8', M.BRICK, '#ffffff', { over: .035, wall: true });
      k.box(.2, .145, .008, -.12, .012, .143, M.SHEET, '#5f7d92').box(.215, .012, .02, -.12, .157, .146, M.METAL, DARK).box(.012, .15, .014, -.226, .01, .146, M.METAL, DARK).box(.012, .15, .014, -.014, .01, .146, M.METAL, DARK);
      k.door(.07, .144, .05, .11, '#46616f', 0, .01).pane(.1, .075, .185, .075, .1425, 0, DARK).windows(.56, .44, 0, -.08, [.085], 0, 3, { w: .08, h: .075, tint: DARK, lintel: true });
      for (let i = 0; i < 4; i++) k.box(.2, .011, .05, .2, .012 + i * .013, .28, M.WOOD, i % 2 ? '#ffffff' : '#e2c8a4', { ry: .06 * i });
      k.cyl(.02, .06, -.2, .012, .3, M.METAL, '#3c6fa8', { seg: 10 }).cyl(.02, .06, -.15, .012, .33, M.METAL, '#c86a35', { seg: 10 }).cyl(.028, .1, .17, .3, -.16, M.METAL, STEEL, { seg: 10 }).cyl(.036, .012, .17, .4, -.16, M.METAL, STEEL, { seg: 10 }).lamp(.3, .32, .2);
      k.tuft(-.38, .4, .05).tuft(.4, .1, .05).bush(.39, -.36, .05);
    },
    k => {
      k.box(.8, .012, .8, 0, 0, 0, M.CONCRETE, '#cbc8c1').box(.66, .66, .5, 0, .01, -.08, M.BRICK, '#e6d2c6', { wall: true });
      k.windows(.66, .5, 0, -.08, [.05, .21, .37, .53], 5, 4, { w: .098, h: .105, tint: DARK, lintel: true, skip: [2], trim: '#c9bda8' });
      for (const y of [.185, .345, .505]) k.box(.67, .01, .51, 0, y, -.08, M.CONCRETE, '#c9bda8'); k.box(.69, .03, .53, 0, .67, -.08, M.CONCRETE, '#c9bda8').box(.63, .004, .47, 0, .698, -.08, M.ASPHALT, '#b8b8b8');
      for (let i = 0; i < 3; i++) { const x = -.18 + i * .18; k.tri(.16, .085, .34, x, .7, -.1, M.CONCRETE, '#d8d8d4', { peak: -.075 }); const g = new THREE.PlaneGeometry(.34, .16); g.rotateX(-Math.PI / 2 + .5); g.rotateY(Math.PI / 2); k.put(g, M.WINDOW, DARK, x + .008, .745, -.1, { size: [.34, .16], rnd: k.rand() * .98 }); }
      unit(k, .26, .7, .08); unit(k, .26, .7, .0, .8); k.box(.17, .008, .11, 0, .165, .22, M.METAL, DARK); for (const x of [-.075, .075]) k.box(.006, .155, .006, x, .01, .268, M.METAL, DARK); k.pane(.11, .13, 0, .012, .1735, 0, DARK);
      k.cyl(.055, .1, -.24, .78, .06, M.WOOD, '#c9a27a', { seg: 12 }).cyl(.062, .035, -.24, .88, .06, M.SHEET, '#8b8f92', { seg: 12, top: .006 }); for (const [x, z] of [[-.28, .02], [-.2, .02], [-.28, .1], [-.2, .1]]) k.box(.006, .085, .006, x, .7, z, M.METAL, IRON);
      k.bench(-.24, .3, 0, .012).bench(.24, .3, 0, .012).tree(-.38, .38, .3, [GREEN, OLIVE], { n: 12 }).tree(.38, .38, .32, [GREEN, OLIVE], { n: 12 }).lamp(.12, .36, .2);
    },
    k => {
      k.box(.86, .012, .9, 0, 0, 0, M.SLABS, '#d8d4cc').box(.74, .02, .72, 0, .012, -.02, M.CONCRETE, '#d0ccc4');
      for (let f = 0; f < 4; f++) { const a = f * Math.PI / 2, s = Math.sin(a), c = Math.cos(a); for (let i = 0; i < 4; i++) { const u = -.225 + i * .15; k.pane(.146, .2, c * u + s * .31, .032, -.02 - s * u + c * .31, a, IRON); } }
      for (const x of [-.33, .33]) for (const z of [-.35, .31]) k.box(.028, .21, .028, x, .03, z, M.CONCRETE, '#e2ded6'); k.box(.74, .035, .74, 0, .235, -.02, M.CONCRETE, '#e6e2da');
      const H = 10, F = .148, y0 = .27, W = .56; for (let j = 0; j < H; j++) { const y = y0 + j * F; k.box(W + .012, .016, W + .012, 0, y, -.02, M.CONCRETE, '#ffffff', { wall: true }); for (let f = 0; f < 4; f++) { const a = f * Math.PI / 2, s = Math.sin(a), c = Math.cos(a); for (let i = 0; i < 5; i++) { const u = (i - 2) * W / 5; k.pane(W / 5 - .004, F - .017, c * u + s * (W / 2 - .008), y + .016, -.02 - s * u + c * (W / 2 - .008), a, '#59636b'); } } }
      const T = y0 + H * F; for (const x of [-1, 1]) for (const z of [-1, 1]) k.box(.022, H * F, .022, x * (W / 2 - .004), y0, -.02 + z * (W / 2 - .004), M.CONCRETE, '#ffffff', { wall: true });
      k.box(W - .02, H * F, W - .02, 0, y0, -.02, M.PAINT, '#20282d').box(W + .02, .05, W + .02, 0, T, -.02, M.CONCRETE, '#ffffff', { wall: true }).box(W - .03, .004, W - .03, 0, T + .049, -.02, M.ASPHALT, '#c0c0c0').box(.26, .11, .22, -.04, T + .05, -.06, M.SHEET, '#aeb8be');
      unit(k, .17, T + .05, .12); unit(k, .17, T + .05, .02); unit(k, -.16, T + .05, .14, .8); k.tube([.05, T + .16, -.06], [.05, T + .42, -.06], .006, M.METAL, '#d8d8d8', { top: .002 }).ball(.009, .05, T + .425, -.06, M.LAMP, '#ff5a3c', { seg: 8, seg2: 6 });
      k.box(.2, .008, .1, 0, .17, .4, M.METAL, DARK); for (const x of [-.36, -.18, .18, .36]) k.tree(x, .42, .26, [GREEN, OLIVE], { n: 10 }); k.hedge(-.4, -.42, .4, -.42);
    },
  ],
  [ // Study
    k => {
      k.box(.52, .03, .46, 0, 0, -.06, M.CONCRETE, STONE).box(.48, .24, .42, 0, .03, -.06, M.BRICK, '#ffffff', { wall: true }).windows(.48, .42, 0, -.06, [.08], 4, 3, { w: .055, h: .13, skip: [1, 2], lintel: true });
      k.box(.51, .018, .45, 0, .262, -.06, M.CONCRETE, TRIM).hip(.55, .17, .49, 0, .28, -.06, M.SLATE, '#ffffff'); k.box(.24, .012, .14, 0, 0, .27, M.CONCRETE, STONE).box(.24, .022, .1, 0, 0, .24, M.CONCRETE, STONE).box(.24, .032, .08, 0, 0, .21, M.CONCRETE, STONE);
      for (const x of [-.095, -.035, .035, .095]) k.cyl(.011, .19, x, .03, .225, M.STUCCO, TRIM, { seg: 10, top: .009 }).box(.028, .01, .028, x, .22, .225, M.CONCRETE, TRIM); k.box(.24, .022, .1, 0, .23, .2, M.CONCRETE, TRIM).tri(.25, .06, .1, 0, .252, .2, M.CONCRETE, TRIM).door(0, .152, .06, .14, '#5d3d28', 0, .03).ball(.009, 0, .2, .2, M.LAMP, '#ffd9a0', { seg: 8, seg2: 6 });
      k.cyl(.02, .08, -.13, .37, -.1, M.BRICK, '#ffffff', { seg: 4 }).tree(-.36, .3, .4).tree(.37, .32, .36).hedge(-.4, -.4, .4, -.4).bench(.26, .28, -.5).lamp(-.2, .38, .2); k.flowers(-.2, .22, .12, .08, 14, ['#c9485b', '#f2efe6']);
    },
    k => {
      k.box(.86, .016, .84, 0, 0, 0, M.CONCRETE, STONE).box(.8, .016, .76, 0, .016, 0, M.CONCRETE, STONE).box(.75, .016, .7, 0, .032, 0, M.CONCRETE, STONE).box(.62, .4, .46, 0, .048, -.09, M.BRICK, '#f4e2d6', { wall: true }).windows(.62, .46, 0, -.09, [.09, .29], 5, 4, { w: .06, h: .135, sides: [1, 2, 3], lintel: true });
      for (let i = 0; i < 6; i++) { const x = -.275 + i * .11; k.cyl(.024, .012, x, .048, .26, M.CONCRETE, TRIM, { seg: 12 }).cyl(.019, .36, x, .06, .26, M.STUCCO, TRIM, { seg: 14, top: .0155 }).box(.046, .014, .046, x, .42, .26, M.CONCRETE, TRIM); if (i < 5 && i !== 2) k.pane(.062, .24, x + .055, .1, .1435); } k.door(0, .145, .075, .2, '#4d3424', 0, .048).pane(.075, .06, 0, .275, .1455);
      k.box(.67, .045, .68, 0, .434, 0, M.CONCRETE, TRIM).box(.7, .012, .71, 0, .479, 0, M.CONCRETE, TRIM).roof(.68, .16, .68, 0, .49, 0, M.SLATE, '#ffffff', M.CONCRETE, TRIM, { over: .02 }); k.cyl(.045, .006, 0, .545, .343, M.CONCRETE, STONE, { seg: 16, rx: Math.PI / 2 });
      k.lamp(-.36, .4, .2).lamp(.36, .4, .2); for (const x of [-.4, .4]) k.bush(x, .2, .045).bush(x, .05, .04).bush(x, -.12, .045);
    },
    k => {
      k.box(.88, .014, .98, 0, 0, 0, M.PAVING, '#e8e2d6'); for (const s of [-1, 1]) { k.box(.28, .42, .56, s * .28, .012, -.12, M.BRICK, '#ffffff', { wall: true }).windows(.28, .56, s * .28, -.12, [.06, .24], 2, 5, { w: .055, h: .11, lintel: true }).box(.295, .016, .575, s * .28, .2, -.12, M.CONCRETE, TRIM).box(.3, .018, .58, s * .28, .425, -.12, M.CONCRETE, TRIM).roof(.28, .17, .56, s * .28, .44, -.12, M.SLATE, '#ffffff', M.BRICK, '#f2e2d8', { wall: true }); for (const z of [-.26, .02]) k.box(.05, .07, .05, s * .28 + s * .09, .5, z, M.BRICK, '#f2e2d8').roof(.06, .035, .06, s * .28 + s * .09, .57, z, M.SLATE, '#ffffff', M.BRICK, '#ffffff', { over: .006, ry: Math.PI / 2 }); }
      k.box(.3, .34, .3, 0, .012, -.18, M.BRICK, '#ffffff', { wall: true }).box(.31, .014, .31, 0, .35, -.18, M.CONCRETE, TRIM).box(.21, .98, .21, 0, .012, .02, M.BRICK, '#ffffff', { wall: true }); for (const y of [.36, .72]) k.box(.225, .014, .225, 0, y, .02, M.CONCRETE, TRIM); k.windows(.21, .21, 0, .02, [.42, .57], 1, 1, { w: .05, h: .11, lintel: true });
      for (let f = 0; f < 4; f++) { const a = f * Math.PI / 2, s = Math.sin(a), c = Math.cos(a), o = .107; k.put(new THREE.CircleGeometry(.062, 24), M.PAINT, '#f5f0e2', s * o, .84, .02 + c * o, { ry: a, flat: true }).put(new THREE.TorusGeometry(.063, .006, 6, 24), M.CONCRETE, TRIM, s * o, .84, .02 + c * o, { ry: a }); for (const [l, r] of [[.045, .4], [.03, -1.1]]) { const g = new THREE.BoxGeometry(.005, l, .002); g.translate(0, l / 2, .003); g.rotateZ(r); k.put(g, M.PAINT, '#22201e', s * o, .84, .02 + c * o, { ry: a, flat: true }); } }
      k.box(.245, .03, .245, 0, .985, .02, M.CONCRETE, TRIM); for (const x of [-.09, .09]) for (const z of [-.07, .11]) k.box(.026, .11, .026, x, 1.015, z, M.CONCRETE, TRIM); k.box(.25, .02, .25, 0, 1.125, .02, M.CONCRETE, TRIM).ball(.03, 0, 1.07, .02, M.METAL, '#b98a3c', { seg: 10 }).hip(.25, .36, .25, 0, 1.15, .02, M.SLATE, '#dfe8e4').tube([0, 1.5, .02], [0, 1.6, .02], .004, M.METAL, '#c9a24a');
      k.door(0, .128, .07, .16, '#4d3424', 0, .012).box(.42, .006, .26, -.0, .013, .35, M.GRASS, LAWN).box(.05, .008, .3, 0, .013, .34, M.PAVING, '#ffffff').tree(-.34, .36, .4).tree(.34, .36, .42).bench(-.13, .4, 1.57, .014).bench(.13, .4, -1.57, .014).lamp(.06, .46, .2);
    },
  ],
  [ // Earn
    k => {
      const stall = (x, z, w, tint, ry = 0) => { k.box(w, .045, .1, x, .008, z, M.WOOD, '#e6c9a2', { ry }); for (const a of [-w / 2, w / 2]) for (const b of [-.06, .08]) k.box(.007, b > 0 ? .12 : .155, .007, x + a, .008, z + b, M.WOOD, '#c9a27a'); awning(k, w + .03, x, .142, z + .012, .19, tint); const c = ['#c4452f', '#d98a2b', '#7f9f3a', '#e8c23a', '#8a3f5c', '#b7c95a']; for (let i = 0; i < 6; i++) { const cx = x - w / 2 + (i + .5) * w / 6; k.box(w / 6 - .006, .014, .08, cx, .053, z + .008, M.WOOD, '#f0d8b4', { rx: .16 }); for (let j = 0; j < 9; j++) k.put(new THREE.OctahedronGeometry(.0085, 0), M.PAINT, c[(i + (x > 0 ? 2 : 0)) % 6], cx + (j % 3 - 1) * .013, .071 - (j / 3 | 0) * .004, z - .012 + (j / 3 | 0) * .02, { flat: true }); } };
      stall(-.2, -.18, .3, YELLOW); stall(.2, -.18, .3, '#d9d3c2'); stall(-.2, .16, .3, '#c96a3c'); stall(.2, .16, .3, YELLOW); for (const [x, z] of [[-.38, .3], [.37, .02], [.02, -.32]]) k.box(.05, .035, .04, x, .008, z, M.WOOD, '#e6c9a2').box(.045, .03, .04, x, .043, z + .004, M.WOOD, '#d6b488', { ry: .2 });
      k.tree(0, 0, .38, [GREEN, OLIVE], { n: 14 }).lamp(-.02, .36, .2).bench(0, .24, 0); for (let i = 0; i < 9; i++) k.ball(.0065, -.36 + i * .09, .19 - .03 * Math.sin(i / 8 * 3.14), 0, M.LAMP, '#ffd08a', { seg: 6, seg2: 4 });
    },
    k => {
      const c = ['#ffffff', '#f3e3c8', '#e4d9cc']; [-.27, 0, .27].forEach((x, i) => { const h = [.36, .42, .34][i]; k.box(.268, h, .46, x, .008, -.12, M.STUCCO, c[i], { wall: true }).box(.274, .022, .475, x, h, -.12, M.CONCRETE, TRIM); k.pane(.15, .11, x - .035, .026, .1125, 0, DARK).pane(.05, .125, x + .085, .01, .1125, 0, DARK).box(.25, .03, .012, x, .148, .116, M.WOOD, ['#3f5a4b', '#7a3a2c', '#2f4a63'][i]); awning(k, .25, x, .137, .165, .12, [YELLOW, '#b5452f', '#3f6f63'][i]); k.windows(.268, .46, x, -.12, [.215], 3, 0, { w: .05, h: .095, sides: [0, 2], lintel: true }); });
      k.windows(.81, .46, 0, -.12, [.06, .2], 0, 3, { w: .05, h: .08, sides: [1, 3] }); unit(k, -.27, .385, -.18); unit(k, .02, .445, -.2); unit(k, .28, .365, -.1, .8); k.umbrella(-.27, .008, .33, '#f1ead8').umbrella(0, .008, .36, YELLOW).umbrella(.27, .008, .33, '#f1ead8').lamp(-.13, .42, .2).lamp(.14, .42, .2);
    },
    k => {
      k.box(.8, .24, .84, 0, .008, -.04, M.BRICK, '#f0ddce', { wall: true }).box(.815, .018, .855, 0, .245, -.04, M.CONCRETE, TRIM).windows(.8, .84, 0, -.04, [.07], 0, 7, { w: .08, h: .13, tint: DARK, lintel: true });
      const v = new THREE.CylinderGeometry(.4, .4, .86, 26, 1, true, -Math.PI / 2, Math.PI); v.rotateX(-Math.PI / 2); v.scale(1, .82, 1); k.put(v, M.SHEET, '#c4ccd0', 0, .26, -.04); const box = new THREE.BoxGeometry(.12, .05, .8); k.put(box, M.METAL, '#dfe3e4', 0, .6, -.04); for (const s of [-1, 1]) for (let i = 0; i < 6; i++) k.pane(.12, .04, s * .061, .578, -.375 + i * .134, s * Math.PI / 2, DARK);
      for (const s of [1, -1]) { const z = -.04 + s * .422; for (let i = 0; i < 6; i++) { const x = -.325 + i * .13, h = Math.sqrt(Math.max(0, .37 ** 2 - x * x)) * .82; k.pane(.126, h, x, .265, z, s > 0 ? 0 : Math.PI, IRON); } const t = new THREE.TorusGeometry(.4, .012, 6, 26, Math.PI); t.scale(1, .82, 1); k.put(t, M.METAL, '#e4e6e4', 0, .262, z + s * .006); for (const x of [-.24, 0, .24]) k.pane(.15, .17, x, .012, z + s * .0015, s > 0 ? 0 : Math.PI, DARK); }
      for (const x of [-.24, 0, .24]) awning(k, .17, x, .2, .425, .1, YELLOW); k.lamp(-.36, .47, .2).lamp(.36, .47, .2); for (const x of [-.12, .12]) k.box(.05, .035, .04, x, .008, .46, M.WOOD, '#e6c9a2');
    },
  ],
  [ // Move
    k => {
      k.box(.78, .006, .96, 0, 0, 0, M.RUBBER, '#4d7a52').box(.6, .007, .84, 0, 0, 0, M.RUBBER, '#ffffff', { wall: true }); line(k, .56, .005, 0, .4); line(k, .56, .005, 0, -.4); line(k, .005, .8, .28, 0); line(k, .005, .8, -.28, 0); line(k, .56, .005, 0, 0); circle(k, .07, 0, 0); for (const s of [-1, 1]) { line(k, .2, .005, 0, s * .22); line(k, .005, .18, .1, s * .31); line(k, .005, .18, -.1, s * .31); circle(k, .07, 0, s * .22); k.tube([0, 0, s * .45], [0, .15, s * .45], .006, M.METAL, DARK).tube([0, .15, s * .45], [0, .165, s * .39], .005, M.METAL, DARK).box(.09, .055, .003, 0, .145, s * .388, M.PAINT, '#f4f4f2').put(new THREE.TorusGeometry(.0125, .0016, 6, 16), M.METAL, '#d2562c', 0, .155, s * .372, { rx: Math.PI / 2 }); }
      for (const x of [-.4, .4]) { for (let i = 0; i < 7; i++) k.tube([x, 0, -.48 + i * .16], [x, .17, -.48 + i * .16], .0028, M.METAL, '#4d5a52', { seg: 5 }); for (const y of [.01, .09, .168]) k.box(.0025, .0025, .96, x, y, 0, M.METAL, '#4d5a52'); } k.bench(-.36, .2, 1.57).bench(-.36, -.2, 1.57); flood(k, .37, -.46, .36); flood(k, -.37, .46, .36); k.ball(.006, .12, .013, .1, M.PAINT, '#c8642a', { seg: 8 });
    },
    k => {
      for (let i = 0; i < 8; i++) k.box(.62, .006, .115, .09, 0, -.4025 + i * .115, M.GRASS, i % 2 ? '#ffffff' : '#d3e2b8'); for (const z of [-.43, 0, .43]) line(k, .56, .005, .09, z); for (const x of [-.19, .37]) line(k, .005, .865, x, 0); circle(k, .075, .09, 0); for (const s of [-1, 1]) { line(k, .28, .004, .09, s * .31); for (const x of [-.05, .23]) line(k, .004, .12, x, s * .37); for (const x of [.03, .15]) k.tube([x, 0, s * .43], [x, .05, s * .43], .0028, M.METAL, '#ffffff'); k.tube([.03, .05, s * .43], [.15, .05, s * .43], .0028, M.METAL, '#ffffff'); }
      for (let i = 0; i < 6; i++) k.box(.036, .02 + i * .02, .7, -.255 - i * .036, 0, 0, M.CONCRETE, '#d6d2c8').box(.018, .012, .68, -.255 - i * .036, .02 + i * .02, 0, M.PAINT, '#ffffff', { wall: true }); k.box(.17, .006, .74, -.37, .28, 0, M.SHEET, '#dfe4e6', { rz: -.1 }); for (const z of [-.33, 0, .33]) k.tube([-.44, 0, z], [-.44, .275, z], .005, M.METAL, STEEL); flood(k, .43, -.46, .42); flood(k, .43, .46, .42);
    },
    k => {
      const prof = [[.285, .02]]; for (let i = 0; i < 9; i++) { const r = .29 + i * .021, y = .025 + i * .021; prof.push([r, y], [r + .02, y], [r + .0205, y + .02]); } prof.push([.49, .22], [.49, .0]);
      k.put(new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(...p)), 44), M.CONCRETE, '#d9d5cc', 0, 0, 0, { sx: .88, sz: 1.02 }); for (let i = 0; i < 9; i++) { const r = .302 + i * .021, g = new THREE.CylinderGeometry(r + .004, r + .004, .009, 44, 1, true); k.put(g, M.PAINT, '#ffffff', 0, .031 + i * .021, 0, { sx: .88, sz: 1.02, wall: true }); const c = new THREE.RingGeometry(r - .008, r + .004, 44); k.put(c, M.PAINT, '#ffffff', 0, .0357 + i * .021, 0, { rx: -Math.PI / 2, sx: .88, sy: 1.02, wall: true, flat: true }); }
      for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283, x = Math.sin(a), z = Math.cos(a); k.box(.014, .31, .03, x * .445, 0, z * .515, M.CONCRETE, '#ebe7de', { ry: a }); k.tube([x * .435, .31, z * .505], [x * .33, .345, z * .385], .004, M.METAL, '#eceeee', { seg: 5 }); if (i % 2) k.pane(.07, .09, x * .4335, .06, z * .5025, a, DARK); }
      const cv = new THREE.LatheGeometry([[.36, .345], [.5, .305], [.5, .312], [.36, .352]].map(p => new THREE.Vector2(...p)), 44); k.put(cv, M.PAINT, '#f1f2f0', 0, 0, 0, { sx: .9, sz: 1.03 });
      for (let i = 0; i < 7; i++) k.box(.36, .012, .068, 0, 0, -.204 + i * .068, M.GRASS, i % 2 ? '#ffffff' : '#d3e2b8'); k.cyl(.285, .01, 0, 0, 0, M.RUBBER, '#a8553f', { seg: 36, sx: .88, sz: 1.02 }); line(k, .3, .004, 0, 0, .0125); circle(k, .05, 0, 0, .0135); for (const s of [-1, 1]) line(k, .3, .004, 0, s * .22, .0125);
      for (const x of [-.36, .36]) for (const z of [-.42, .42]) flood(k, x, z, .52);
    },
  ],
  [ // People
    k => {
      k.box(.4, .19, .32, -.04, .008, -.1, M.STUCCO, '#ffffff', { wall: true }).box(.41, .02, .33, -.04, 0, -.1, M.ROCK, '#ffffff').roof(.32, .14, .4, -.04, .198, -.1, M.TILES, '#ffffff', M.STUCCO, '#ffffff', { ry: Math.PI / 2, over: .035, wall: true }).windows(.4, .32, -.04, -.1, [.07], 4, 2, { w: .05, h: .075, skip: [1], shutter: '#7f9a92' }); k.pane(.05, .05, -.2425, .235, -.1, -Math.PI / 2).pane(.05, .05, .1625, .235, -.1, Math.PI / 2);
      k.door(-.09, .0605, .046, .11, '#59786f', 0, .008).box(.12, .006, .075, -.09, .14, .1, M.TILES, '#ffffff', { rx: .3 }); for (const x of [-.14, -.04]) k.box(.006, .13, .006, x, 0, .132, M.WOOD, '#f0e6d4'); k.box(.05, .16, .045, .08, .24, -.16, M.BRICK, '#ffffff').box(.06, .01, .055, .08, .4, -.16, M.CONCRETE, STONE);
      k.box(.045, .006, .36, -.09, 0, .27, M.PAVING, '#ffffff').hedge(-.42, .46, -.14, .46).hedge(-.04, .46, .4, .46).hedge(.42, .44, .42, -.42).hedge(-.43, .44, -.43, -.42).tree(.27, .2, .46, [GREEN, '#a5b95a', OLIVE]).tree(-.32, .28, .24, ['#a7b85a', '#d99aa8'], { n: 10 }).flowers(-.2, .1, .14, .04, 16, ['#d8566b', '#f3e9da', '#e7a63a']).flowers(.06, .1, .16, .04, 16, ['#8a62b8', '#f3e9da']).bench(.12, .3, -.6);
    },
    k => {
      [[-.205, .34, .13, '#ffffff', 1], [.205, .32, .12, '#f1dcc6', 0]].forEach(([x, h, r, t, w]) => { k.box(.4, h, .42, x, .008, -.14, M.STUCCO, t, { wall: !!w }).box(.41, .02, .43, x, 0, -.14, M.ROCK, '#ffffff').roof(.42, r, .4, x, h + .008, -.14, M.TILES, '#ffffff', M.STUCCO, t, { ry: Math.PI / 2, over: .028, wall: !!w }).windows(.4, .42, x, -.14, [.055, .205], 4, 2, { w: .052, h: .088, skip: [1, 2], shutter: w ? '#5d7f8f' : '#87694c' }).pane(.1, .11, x + .03, .014, .0725, 0, DARK); k.door(x - .06, .072, .045, .11, w ? '#36586b' : '#7c4a30', 0, .008); k.box(.045, .12, .04, x + .12, h + .07, -.2, M.BRICK, '#ffffff').box(.055, .008, .05, x + .12, h + .19, -.2, M.CONCRETE, STONE); awning(k, .36, x, .14, .115, .1, w ? '#3f6f7f' : '#b5553a'); });
      k.box(.86, .007, .38, 0, 0, .28, M.PAVING, '#ffffff').umbrella(-.28, .007, .28, '#f1ead8').umbrella(-.08, .007, .36, '#c9654a').umbrella(.14, .007, .28, '#f1ead8').umbrella(.32, .007, .36, '#c9654a').tree(-.4, .42, .3, [GREEN, OLIVE], { n: 11 }).lamp(.03, .43, .2); for (let i = 0; i < 10; i++) k.ball(.0055, -.36 + i * .08, .19 - .022 * Math.sin(i / 9 * 3.14), .24, M.LAMP, '#ffd08a', { seg: 6, seg2: 4 }); for (const x of [-.38, 0, .39]) k.bush(x, .1, .028);
    },
    k => {
      const F = .152; k.box(.74, F * 4 + .02, .5, 0, .008, -.12, M.STUCCO, '#ffffff', { wall: true }).box(.76, .025, .52, 0, 0, -.12, M.ROCK, '#ffffff').windows(.74, .5, 0, -.12, [.05, .05 + F, .05 + 2 * F, .05 + 3 * F], 6, 3, { w: .055, h: .092, skip: [2, 3] });
      for (let j = 1; j < 4; j++) for (const x of [-.247, .247]) { const y = .008 + j * F; k.box(.24, .012, .085, x, y, .17, M.CONCRETE, TRIM); k.rail(x - .118, .21, x + .118, .21, y + .012, .048); k.rail(x - .118, .13, x - .118, .21, y + .012, .048); k.rail(x + .118, .13, x + .118, .21, y + .012, .048); if ((j + (x > 0)) % 2) k.bush(x + .08, .19, .018, [OLIVE, '#c96a7a'], y + .012); }
      const T = .008 + F * 4 + .02; k.box(.77, .02, .53, 0, T, -.12, M.CONCRETE, TRIM).box(.46, F, .34, -.11, T + .02, -.17, M.STUCCO, '#ffffff', { wall: true }).windows(.46, .34, -.11, -.17, [T + .05], 4, 3, { w: .06, h: .095 }).roof(.34, .1, .46, -.11, T + .02 + F, -.17, M.TILES, '#ffffff', M.STUCCO, '#ffffff', { ry: Math.PI / 2, over: .03, wall: true });
      k.umbrella(.24, T + .02, -.05, '#f1ead8').umbrella(.27, T + .02, -.25, '#c9654a').rail(-.37, .13, .37, .13, T + .02, .045).rail(.37, .13, .37, -.37, T + .02, .045).bush(.33, .08, .03, [OLIVE, GREEN], T + .02).bush(.17, .09, .026, [OLIVE, GREEN], T + .02);
      k.pane(.12, .125, 0, .012, .1325, 0, DARK).box(.2, .008, .09, 0, .15, .17, M.METAL, DARK).box(.1, .007, .3, 0, 0, .32, M.PAVING, '#ffffff').hedge(-.4, .44, -.08, .44).hedge(.08, .44, .4, .44).tree(-.27, .33, .32, [GREEN, OLIVE], { n: 12 }).tree(.28, .33, .34, [GREEN, OLIVE], { n: 12 }).lamp(.07, .4, .2).bench(-.08, .3, 1.57);
    },
  ],
  [ // Rest
    k => {
      k.box(.05, .006, .96, 0, 0, 0, M.PAVING, '#ffffff').box(.8, .006, .05, 0, 0, 0, M.PAVING, '#ffffff').cyl(.1, .008, 0, 0, 0, M.PAVING, '#ffffff', { seg: 20 }).cyl(.05, .03, 0, .006, 0, M.CONCRETE, STONE, { seg: 16 }).cyl(.044, .003, 0, .034, 0, M.POOL, '#4f7f86', { seg: 16 }).cyl(.006, .05, 0, .034, 0, M.CONCRETE, STONE, { seg: 9 }).ball(.014, 0, .09, 0, M.CONCRETE, STONE);
      [[-.21, -.24, ['#8a62b8', '#b58ad6', '#f3e9da']], [.21, -.24, ['#e7a63a', '#f3e9da', '#d8566b']], [-.21, .24, ['#d8566b', '#f0b7c2', '#f3e9da']], [.21, .24, ['#8a62b8', '#e8e2f2', '#6f7fc4']]].forEach(([x, z, c]) => { k.box(.28, .009, .3, x, 0, z, M.LITTER, '#8a7a68').flowers(x, z, .24, .26, 54, c); k.hedge(x - .14, z - .155, x + .14, z - .155, .03).hedge(x - .14, z + .155, x + .14, z + .155, .03); });
      k.tree(-.36, -.44, .46, ['#a5b95a', GREEN]).tree(.37, .43, .42, [GREEN, OLIVE]).bench(.12, .1, -2.3).bench(-.12, -.1, .8).lamp(.09, -.1, .2);
    },
    k => {
      const s = new THREE.Shape(); for (let i = 0; i <= 28; i++) { const a = i / 28 * 6.283, r = .32 + .045 * Math.sin(a * 2 + 1) + .03 * Math.sin(a * 3); s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r * 1.15); } k.put(new THREE.ShapeGeometry(s), M.POOL, '#48737a', 0, .007, .02, { rx: -Math.PI / 2, flat: true });
      for (let i = 0; i < 34; i++) { const a = i / 34 * 6.283, r = .335 + .045 * Math.sin(a * 2 + 1) + .03 * Math.sin(a * 3); k.rock(.017 + k.rand() * .017, Math.cos(a) * r, .004, .02 - Math.sin(a) * r * 1.15, i % 3 ? '#ffffff' : '#d8d2c4'); if (i % 3 === 0 && i < 24) k.tuft(Math.cos(a) * r * 1.03, .02 - Math.sin(a) * r * 1.17, .07 + k.rand() * .05, i % 2 ? '#a9b45c' : OLIVE); }
      for (const [x, z] of [[-.1, .1], [-.05, .15], [.08, -.12], [.13, -.06], [-.14, .05]]) k.cyl(.019, .0015, x, .0085, z, M.PAINT, '#5d8a47', { seg: 10 }); k.ball(.007, -.1, .014, .1, M.PAINT, '#f4cfd8', { seg: 6, seg2: 4 }).tree(-.36, -.38, .5, ['#b4bf5a', '#98ac4e', GREEN], { wide: .36, n: 22 }).tree(.36, -.4, .36).box(.1, .008, .26, .26, .016, .3, M.WOOD, '#ffffff'); for (const z of [.2, .4]) for (const x of [.215, .305]) k.cyl(.005, .05, x, -.01, z, M.WOOD, '#c9a27a', { seg: 6 }); k.bench(-.3, .43, 2.6).lamp(.4, .42, .2);
    },
    k => {
      k.cyl(.45, .007, 0, 0, 0, M.POOL, '#456e76', { seg: 40, sx: .96, sz: 1.08 }); for (let i = 0; i < 46; i++) { const a = i / 46 * 6.283; k.rock(.016 + k.rand() * .016, Math.cos(a) * .435, .004, Math.sin(a) * .49, i % 3 ? '#ffffff' : '#d8d2c4'); if (i % 5 === 0) k.tuft(Math.cos(a) * .42, Math.sin(a) * .47, .08 + k.rand() * .04, '#a9b45c'); }
      k.cyl(.17, .035, -.04, 0, -.1, M.CONCRETE, STONE, { seg: 8 }).cyl(.16, .006, -.04, .035, -.1, M.WOOD, '#ffffff', { seg: 8 }); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + .39, x = -.04 + .14 * Math.sin(a), z = -.1 + .14 * Math.cos(a), b = a + .785; k.box(.009, .15, .009, x, .04, z, M.WOOD, '#f0e2cc', { ry: a }); if (i !== 0) k.rail(x, z, -.04 + .14 * Math.sin(b), -.1 + .14 * Math.cos(b), .04, .04, '#e9e0cf'); } k.cyl(.19, .012, -.04, .19, -.1, M.WOOD, '#e8d6ba', { seg: 8 }).cyl(.2, .12, -.04, .2, -.1, M.SLATE, '#ffffff', { seg: 8, top: .012 }).ball(.012, -.04, .33, -.1, M.METAL, '#b98a3c').ball(.011, -.04, .165, -.1, M.LAMP, '#ffd9a0', { seg: 8, seg2: 6 });
      for (let i = 0; i < 12; i++) { const t = (i + .5) / 12; k.box(.075, .007, .034, .02 + t * .06, .025 + .045 * Math.sin(t * Math.PI), .08 + t * .39, M.WOOD, '#ffffff', { rx: -.36 * Math.cos(t * Math.PI) }); } for (const s of [-.036, .036]) for (let i = 0; i < 6; i++) { const t = i / 6, u = (i + 1) / 6, at = q => [.02 + q * .06 + s, .03 + .045 * Math.sin(q * Math.PI), .08 + q * .39]; const a = at(t), b = at(u); a[1] += .042; b[1] += .042; k.tube(a, b, .003, M.WOOD, '#f0e2cc', { seg: 5 }).box(.004, .045, .004, a[0], a[1] - .045, a[2], M.WOOD, '#f0e2cc'); }
      for (const [x, z] of [[.24, -.12], [.28, -.06], [.2, .02], [-.28, .16], [-.22, .2]]) k.cyl(.02, .0015, x, .0075, z, M.PAINT, '#5d8a47', { seg: 10 }); k.tree(-.38, .42, .4, ['#d58aa0', '#e3a6b4', '#c97a92']).tree(.4, -.42, .48, [GREEN, OLIVE]).tree(-.4, -.42, .42, ['#a5b95a', GREEN]).bush(.4, .42, .05);
    },
  ],
];
export const model = (kind, size) => { const k = new Kit(kind * 7 + size + 3); DRAW[kind][size - 1](k); return k.done(); };

// Wild plots: each month has its own woods.
const WOODS = [
  ['pine', ['#7d9a86', '#6c8a78'], M.GRASS, '#e9eef2', .5], ['pine', ['#6f9078', '#5f8068'], M.GRASS, '#cfd9d0', .22], ['round', ['#eab6c4', '#dd9db0', '#f3d2da'], M.GRASS, '#f0eed8'], ['round', ['#f1ccd5', '#a9bb62', '#e3a9b8'], M.GRASS, '#ffffff'],
  ['round', ['#a8bd58', '#92ac4e'], M.GRASS, '#ffffff'], ['round', ['#8ba94c', '#7a9a45'], M.GRASS, '#ffffff'], ['round', ['#7a9a45', '#688a3e'], M.GRASS, '#e6eedc'], ['round', ['#6f9040', '#86a04a'], M.GRASS, '#e6eedc'],
  ['round', ['#b4ab4a', '#98a048', '#c9b04a'], M.LITTER, '#c8c79a'], ['round', ['#d68a32', '#c9702c', '#e0aa45'], M.LITTER, '#ffffff'], ['round', ['#b4522c', '#c97034', '#94402a'], M.LITTER, '#f2d8c4'], ['pine', ['#7d9a86', '#6c8a78'], M.GRASS, '#f2f5f8', .6],
];
export const FLOOR = WOODS.map(w => [w[2], w[3]]);
export function wood(m) {
  const [shape, colors, , , snow] = WOODS[m], k = new Kit(m + 40), spots = [[-.28, -.34], [.08, -.38], [.33, -.16], [-.06, -.06], [-.33, .14], [.22, .17], [-.1, .38], [.32, .42]];
  spots.forEach(([x, z], i) => { x += (k.rand() - .5) * .1; z += (k.rand() - .5) * .1; const h = .36 + k.rand() * .22; shape === 'pine' ? k.pine(x, z, h * 1.35, colors, snow) : k.tree(x, z, h * 1.08, colors, { wide: .34 }); if (i % 2) k.bush(x + .1, z - .08, .035, [OLIVE, colors[0]]); });
  for (let i = 0; i < 14; i++) k.tuft((k.rand() - .5) * .8, (k.rand() - .5) * 1, .035 + k.rand() * .03, shape === 'pine' ? '#8f9a72' : GREEN); return k.done();
}

export function lighthouse() {
  const k = new Kit(5), H = 1.9, y0 = .16, R = '#b8301f';
  for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283, r = i < 22 ? .84 + k.rand() * .12 : .62 + k.rand() * .14; k.rock(.09 + k.rand() * .09, r * Math.sin(a * (i < 22 ? 40 / 22 : 40 / 18)), .02 + (i < 22 ? 0 : .06), r * Math.cos(a * (i < 22 ? 40 / 22 : 40 / 18)), i % 2 ? '#ffffff' : '#ddd6c8'); }
  k.cyl(.72, y0, 0, 0, 0, M.ROCK, '#e4ddd0', { seg: 28, top: .66, round: false }).cyl(.44, .03, 0, y0, 0, M.CONCRETE, STONE, { seg: 28 });
  const rad = t => .27 - .11 * t + .03 * (1 - t) ** 4, n = 5; for (let i = 0; i < n; i++) { const pts = []; for (let j = 0; j <= 5; j++) { const t = (i + j / 5) / n; pts.push(new THREE.Vector2(rad(t), t * H)); } k.put(new THREE.LatheGeometry(pts, 36), M.STUCCO, i % 2 ? R : '#f4f0e8', 0, y0 + .03, 0, { smooth: [1.4, H / n] }); }
  const T = y0 + .03 + H; k.cyl(.17, .05, 0, T - .02, 0, M.CONCRETE, '#f0ece2', { seg: 28, top: .245 }).cyl(.25, .014, 0, T + .03, 0, M.CONCRETE, '#f0ece2', { seg: 28 }); for (let i = 0; i < 28; i++) { const a = i / 28 * 6.283, b = (i + 1) / 28 * 6.283, q = .238; k.tube([q * Math.sin(a), T + .04, q * Math.cos(a)], [q * Math.sin(a), T + .105, q * Math.cos(a)], .002, M.METAL, IRON, { seg: 4 }); for (const y of [.075, .105]) k.tube([q * Math.sin(a), T + y, q * Math.cos(a)], [q * Math.sin(b), T + y, q * Math.cos(b)], .0025, M.METAL, IRON, { seg: 4 }); }
  k.cyl(.125, .05, 0, T + .04, 0, M.PAINT, '#f4f0e8', { seg: 24 }); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; k.tube([.12 * Math.sin(a), T + .08, .12 * Math.cos(a)], [.12 * Math.sin(a), T + .29, .12 * Math.cos(a)], .003, M.METAL, IRON, { seg: 4 }); } for (const y of [.15, .22, .29]) k.put(new THREE.TorusGeometry(.12, .003, 4, 24), M.METAL, IRON, 0, T + y, 0, { rx: Math.PI / 2 });
  k.ball(.055, 0, T + .18, 0, M.LAMP, '#fff0c4', { sy: 1.4 }).cyl(.145, .02, 0, T + .29, 0, M.METAL, R, { seg: 24 }).put(new THREE.SphereGeometry(.135, 24, 8, 0, 6.2832, 0, 1.5708), M.METAL, R, 0, T + .305, 0, { smooth: [1, 1], sy: .8 }).ball(.018, 0, T + .425, 0, M.METAL, R).tube([0, T + .43, 0], [0, T + .56, 0], .003, M.METAL, IRON);
  for (const [t, a] of [[.2, 0], [.42, 1.9], [.62, 3.6], [.8, .6]]) { const r = rad(t) + .004; k.pane(.05, .085, r * Math.sin(a), y0 + .03 + t * H, r * Math.cos(a), a); } k.door(0, .302, .075, .15, '#36586b', 0, y0 + .03).box(.13, .02, .12, 0, y0 + .008, .36, M.CONCRETE, STONE);
  k.box(.34, .18, .24, .62, .14, .34, M.STUCCO, '#f4f0e8', { ry: .5 }).roof(.24, .1, .34, .62, .32, .34, M.TILES, '#ffffff', M.STUCCO, '#f4f0e8', { ry: .5 + Math.PI / 2 });
  for (let i = 0; i < 12; i++) { const a = (i + .5) * Math.PI / 6, r = 2.55; k.tree(r * Math.sin(a), r * Math.cos(a), .4 + k.rand() * .08, [GREEN, OLIVE], { n: 14 }).put(new THREE.TorusGeometry(.09, .008, 6, 18), M.CONCRETE, STONE, r * Math.sin(a), .004, r * Math.cos(a), { rx: Math.PI / 2 }); const b = i * Math.PI / 6 + .13, q = 2.62; k.bench(q * Math.sin(b), q * Math.cos(b), b + Math.PI); if (i % 2) k.lamp(2.3 * Math.sin(b), 2.3 * Math.cos(b), .26, 0, b); const c = (i + .5) * Math.PI / 6, e = 1.55; for (let j = -2; j <= 2; j++) { const w = c + j * .06; k.box(.1, .02, .12, e * Math.sin(w), 0, e * Math.cos(w), M.LITTER, '#8a7a68', { ry: w }); k.flowers(e * Math.sin(w), e * Math.cos(w), .1, .1, 9, i % 3 ? ['#d8566b', '#f3e9da'] : ['#8a62b8', '#e7a63a']); } }
  return k.done();
}
