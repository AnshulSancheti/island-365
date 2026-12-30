// Draws only what the camera can see, in lighter shapes the further away it is.
import * as THREE from 'three';

const FULL = 140, MID = 60;   // screen pixels per unit from which a thing earns its full, or its middle, shape
export class Herd {
  // geo: what Kit.done() returns. solid and leaf are the two materials. cap is the most there will ever be.
  constructor(scene, geo, solid, leaf, cap) {
    this.n = 0; this.cap = cap; this.at = new Float32Array(cap * 16); this.tint = new Float32Array(cap * 3).fill(1); this.ball = new Float32Array(cap * 4); this.was = new Uint8Array(cap); this.lod = new Uint8Array(cap); this.now = new Uint8Array(cap); this.stale = true;
    const s = new THREE.Sphere(), b = new THREE.Box3(); for (const g of [geo.body, geo.leaf]) if (g) { g.computeBoundingBox(); b.union(g.boundingBox); } b.getBoundingSphere(s); this.mid = s.center; this.rad = s.radius;
    this.levels = [geo, ...geo.lite].map(shape => {
      const at = new THREE.InstancedBufferAttribute(new Float32Array(cap * 16), 16).setUsage(THREE.DynamicDrawUsage), tint = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3).setUsage(THREE.DynamicDrawUsage), L = { at, tint, meshes: [], seen: 0, all: 0 };
      for (const [g, mat] of [[shape.body, solid], [shape.leaf, leaf]]) if (g) {
        const m = new THREE.InstancedMesh(g, mat, 0); m.instanceMatrix = at; if (mat === solid) m.instanceColor = tint; m.count = 0; m.frustumCulled = false; m.castShadow = m.receiveShadow = true; m.layers.enable(mat === solid ? 2 : 3);
        // Things out of sight can still throw a shadow into view: they sit behind the visible ones in the list
        m.onBeforeShadow = () => { m.count = L.all; }; m.onAfterShadow = () => { m.count = L.seen; }; L.meshes.push(m); scene.add(m);
      } return L;
    });
    this.meshes = this.levels[0].meshes;
  }
  set(i, m) { const e = m.elements, j = i * 4, c = this.mid; this.at.set(e, i * 16); this.ball[j] = e[0] * c.x + e[4] * c.y + e[8] * c.z + e[12]; this.ball[j + 1] = e[1] * c.x + e[5] * c.y + e[9] * c.z + e[13]; this.ball[j + 2] = e[2] * c.x + e[6] * c.y + e[10] * c.z + e[14]; this.ball[j + 3] = this.rad * Math.max(Math.hypot(e[0], e[1], e[2]), Math.hypot(e[4], e[5], e[6]), Math.hypot(e[8], e[9], e[10])) + .02; this.stale = true; }
  color(i, c) { this.tint[i * 3] = c.r; this.tint[i * 3 + 1] = c.g; this.tint[i * 3 + 2] = c.b; this.stale = true; }
  size(n) { this.n = n; this.stale = true; }
  // e: an Eye. now[i] is 0 for skipped, 1 to 3 for seen at that shape, 4 to 6 for only casting a shadow
  cull(e) {
    const { ball, was, now, lod, n } = this; let same = !this.stale && !e.shade;
    for (let i = 0; i < n; i++) {
      const j = i * 4, x = ball[j], y = ball[j + 1], z = ball[j + 2], r = ball[j + 3]; let v = 0;
      if (e.all) v = 3; else { const seen = e.sees(x, y, z, r); if (seen || (e.shade && e.shades(x, y, z, r))) { const px = e.k / Math.max(.05, Math.hypot(x - e.x, y - e.y, z - e.z) - r), old = lod[i]; lod[i] = px > FULL * (old === 0 ? .92 : 1) ? 0 : px > MID * (old < 2 ? .92 : 1) ? 1 : 2; v = lod[i] + (seen ? 1 : 4); } }
      now[i] = v; if (v < 4 ? v !== was[i] : was[i]) same = false; was[i] = v < 4 ? v : 0;
    }
    if (same) return; this.stale = !!e.all;
    this.levels.forEach((L, l) => {
      let k = 0; const put = i => { L.at.array.set(this.at.subarray(i * 16, i * 16 + 16), k * 16); L.tint.array.set(this.tint.subarray(i * 3, i * 3 + 3), k * 3); k++; };
      for (let i = 0; i < n; i++) if (now[i] === l + 1) put(i); L.seen = k; if (e.shade) for (let i = 0; i < n; i++) if (now[i] === l + 4) put(i); L.all = k;
      for (const m of L.meshes) { m.count = L.seen; m.visible = k > 0; } if (k) for (const [a, w] of [[L.at, 16], [L.tint, 3]]) { a.clearUpdateRanges(); a.addUpdateRange(0, k * w); a.needsUpdate = true; }
    });
  }
}

// What the camera takes in this frame, and the square of ground the sun's shadow map covers
export class Eye {
  constructor() { this.f = new THREE.Frustum(); this.m = new THREE.Matrix4(); this.p = new Float32Array(20); this.a = new THREE.Vector3(); this.b = new THREE.Vector3(); this.all = false; this.shade = false; }
  look(cam, height) { cam.updateMatrixWorld(); this.f.setFromProjectionMatrix(this.m.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); [0, 1, 2, 3, 5].forEach((q, i) => { const P = this.f.planes[q]; this.p.set([P.normal.x, P.normal.y, P.normal.z, P.constant], i * 4); }); ({ x: this.x, y: this.y, z: this.z } = cam.position); this.k = height / (2 * Math.tan(cam.fov * Math.PI / 360)); this.all = false; }
  sees(x, y, z, r) { const p = this.p; for (let i = 0; i < 20; i += 4) if (p[i] * x + p[i + 1] * y + p[i + 2] * z + p[i + 3] < -r) return false; return true; }
  sun(dir, target, span) { this.a.set(dir.z, 0, -dir.x).normalize(); this.b.crossVectors(dir, this.a); this.t = target; this.span = span; }
  shades(x, y, z, r) { x -= this.t.x; y -= this.t.y; z -= this.t.z; const { a, b, span } = this; return Math.abs(a.x * x + a.z * z) < span + r && Math.abs(b.x * x + b.y * y + b.z * z) < span + r; }
}
