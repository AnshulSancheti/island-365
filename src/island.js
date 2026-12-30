import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { PLOTS, MONTHS, WEDGE, DEPTH, ROADS, LAMP_GAP, coast, ground, hill, rng } from './layout.js';
import { model, wood, lighthouse, Kit, WALLS, FLOOR, YARD, setDetail } from './models.js';
import { kit, gather, M } from './materials.js';
import { Bike } from './bike.js';
import { Herd, Eye } from './cull.js';
import { Trace } from './trace.js';
import { Post } from './post.js';

const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
const ease = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const pop = t => { t = clamp(t); const c = .9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const near = (a, b) => b + Math.atan2(Math.sin(a - b), Math.cos(a - b));

// Light through the day: hour, sky photo, sun colour, sun power, sky power, deep sea, shallow sea, lamps, sun height, exposure, haze
const HOURS = [
  [0, 3, '#a9c2ff', 1.5, 2.4, '#052033', '#12495a', 1, .8, 1.5, '#0d1520'],
  [5, 3, '#a9c2ff', 1.5, 2.4, '#052033', '#12495a', 1, .8, 1.5, '#0d1520'],
  [6.6, 1, '#ffb27c', 2.6, 1, '#0d3348', '#3b8088', .4, .36, 1.05, '#a8968a'],
  [8.6, 0, '#fff0da', 4.7, 1.25, '#07507f', '#25aab0', 0, .72, 1.08, '#9dbbd6'],
  [15.4, 0, '#fff2e0', 4.8, 1.25, '#07507f', '#25aab0', 0, .84, 1.08, '#9dbbd6'],
  [17.4, 1, '#ffc080', 4.9, 1.35, '#0c4a6c', '#36979a', .08, .46, 1.1, '#b39c88'],
  [18.7, 2, '#ff9862', 1.7, 1.15, '#12283d', '#3c6470', .8, .26, 1.15, '#75616c'],
  [20.2, 3, '#a9c2ff', 1.5, 2.4, '#052033', '#12495a', 1, .8, 1.5, '#0d1520'],
  [24, 3, '#a9c2ff', 1.5, 2.4, '#052033', '#12495a', 1, .8, 1.5, '#0d1520'],
].map(r => r.map(v => typeof v === 'string' ? new THREE.Color(v) : v));

export class Island {
  static async make(canvas, o) { return new Island(canvas, await gather(), o); }
  constructor(canvas, tex, { still = false } = {}) {
    this.canvas = canvas; this.still = still; this.tex = tex; const phone = Math.min(innerWidth, innerHeight) < 500; this.level = phone ? 1 : 3; setDetail(phone ? .5 : 1);
    this.r = new THREE.WebGLRenderer({ canvas, antialias: phone, powerPreference: 'high-performance' });
    this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFSoftShadowMap; this.r.shadowMap.autoUpdate = false; this.r.toneMapping = THREE.ACESFilmicToneMapping; this.r.info.autoReset = false;
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(26, 1, 5, 4000); this.fog = this.scene.fog = new THREE.FogExp2('#9fb3c8', .0022);
    this.view = { a: 0, el: .66, d: 80, x: 0, y: 0, z: 0, ox: 0, oy: 0, sun: .9 }; this.goal = { ...this.view }; this.pace = 3;
    this.t = 0; this.days = Array(365).fill(null); this.born = new Float32Array(365).fill(-9); this.today = -1; this.dirty = true; this.puffs = []; this.herds = []; this.eye = new Eye();
    this.m = kit(tex); this.mat = this.m.solid; this.lit = this.m.u.uLit; this.pm = new THREE.PMREMGenerator(this.r); this.envScene = new THREE.Scene(); this.envScene.add(new THREE.Mesh(new THREE.SphereGeometry(10, 48, 24), this.m.around));
    const dome = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 24), this.m.dome); dome.frustumCulled = false; dome.renderOrder = .9; this.scene.add(dome);
    this.lights(); this.ground(); this.sea(); this.numbers(); this.names(); this.town(); this.extras(); this.bike = new Bike(this);
    this.post = new Post(this.r); this.trace = new Trace(this, phone); this.quality(this.level); this.setHour(10); this.paint(); this.controls(); this.resize();
  }

  // 3: live reflections and glow, 2: neither, 1: straight to the screen. Traced shade and vivid colour stay on in all of them
  quality(n) { this.level = n; this.post.glow = n > 2; this.m.u.uRays.value = n > 2 ? 1 : 0; if (this.w) this.resize(); }

  lights() {
    this.sun = new THREE.DirectionalLight(); this.sun.castShadow = true; const n = this.level === 1 ? 2048 : 4096; this.sun.shadow.mapSize.set(n, n); this.sun.shadow.bias = -.0005; this.sun.shadow.normalBias = .008; this.sun.shadow.radius = 2; this.sun.layers.enableAll(); this.scene.add(this.sun, this.sun.target);
  }

  setHour(h) {
    h = ((h % 24) + 24) % 24; this.hour = h; const i = Math.max(0, HOURS.findIndex((_, j) => j < HOURS.length - 1 && h >= HOURS[j][0] && h <= HOURS[j + 1][0])), A = HOURS[i], B = HOURS[i + 1], t = (h - A[0]) / (B[0] - A[0]), u = this.m.u;
    const mix = j => A[j] instanceof THREE.Color ? A[j].clone().lerp(B[j], t) : lerp(A[j], B[j], t); u.uSkyA.value = this.tex.skies[A[1]]; u.uSkyB.value = this.tex.skies[B[1]]; u.uSkyMix.value = A[1] === B[1] ? 0 : ease(t);
    this.sun.color.copy(mix(2)); this.sun.intensity = mix(3); u.uSkyGain.value = mix(4); u.uDeep.value.copy(mix(5)); u.uShallow.value.copy(mix(6)); this.lit.value = mix(7); u.uDay.value = 1 - .9 * this.lit.value; u.uSunCol.value.copy(this.sun.color).multiplyScalar(this.sun.intensity); this.sunEl = mix(8); this.r.toneMappingExposure = mix(9); this.fog.color.copy(mix(10)); this.sunKey = ''; if (this.trace && Math.abs((this.tracedAt ?? -9) - h) > .2) { this.tracedAt = h; this.trace.stale = true; }
    if (this.envAt === undefined || Math.abs(this.envAt - h) > (this.quick ? 1 : .3)) this.bounce(); this.numU.uInk.value.set('#f4f2e6').multiplyScalar(lerp(.75, .16, this.lit.value)); if (this.beam) this.beam.material.uniforms.k.value = this.lit.value; for (const n of this.labels) n.material.opacity = .5 - .2 * this.lit.value;
  }
  bounce() { this.envAt = this.hour; const old = this.env; this.env = this.pm.fromScene(this.envScene, 0, .1, 50); this.scene.environment = this.env.texture; old?.dispose(); }

  ground() {
    const S = 420, inner = 74, outer = 30, rows = inner + outer, p = [], ix = []; for (let j = 0; j <= rows; j++) for (let i = 0; i <= S; i++) { const a = i / S * TAU, c = coast(a), r = j <= inner ? (c - .4) * j / inner : c - .4 + (j - inner) / outer * 3.4; p.push(r * Math.sin(a), ground(r, a), -r * Math.cos(a)); if (j < rows && i < S) { const k = j * (S + 1) + i; ix.push(k, k + S + 1, k + 1, k + 1, k + S + 1, k + S + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); if (g.attributes.normal.getY(5000) < 0) { ix.reverse(); g.setIndex(ix); g.computeVertexNormals(); } 
    // Twelve slices that share one set of points, so the ones behind you can be skipped. Ground goes last: whatever stands on it hides it
    const order = g.index.array, cut = Array.from({ length: 12 }, () => []); for (let i = 0; i < order.length; i += 3) { const c = Math.min(order[i] % (S + 1), order[i + 1] % (S + 1), order[i + 2] % (S + 1)); cut[Math.min(11, Math.floor(c / S * 12))].push(order[i], order[i + 1], order[i + 2]); }
    cut.forEach((ix, w) => { const q = new THREE.BufferGeometry(); for (const n of ['position', 'normal']) q.setAttribute(n, g.attributes[n]); q.setIndex(ix); const a = (w + .5) * WEDGE; q.boundingSphere = new THREE.Sphere(new THREE.Vector3(9.4 * Math.sin(a), 0, -9.4 * Math.cos(a)), 10.2); const m = new THREE.Mesh(q, this.m.land); m.receiveShadow = true; m.renderOrder = .5; m.layers.enable(2); this.scene.add(m); });

    // One lot per day. Each owns a run of vertices so it can change on its own.
    const pos = [], nor = [], win = [], mt = [], col = [], sub = [], seg = 4; this.tileAt = []; const conc = new THREE.Color('#e2dccf');
    for (const P of PLOTS) {
      const from = pos.length / 3, y = P.y, g = .02, a0 = P.a - P.half + g / P.r, a1 = P.a + P.half - g / P.r, ri = P.r - DEPTH / 2 + g, ro = P.r + DEPTH / 2 - g, at = (r, a, h) => [r * Math.sin(a), h, -r * Math.cos(a)], low = hill(ro) - .03, li = hill(ri) - .03;
      const quad = (v, n, uv, m) => { for (const k of [0, 1, 2, 0, 2, 3]) { pos.push(...v[k]); nor.push(...n); win.push(...(uv ? uv[k] : [0, 0]), P.width - .04, DEPTH - .04); mt.push(m); col.push(conc.r, conc.g, conc.b); sub.push(0); } };
      for (let i = 0; i < seg; i++) { const s = i / seg, e = (i + 1) / seg, u = lerp(a0, a1, s), v = lerp(a0, a1, e); quad([at(ri, u, y), at(ri, v, y), at(ro, v, y), at(ro, u, y)], [0, 1, 0], [[s, 0], [e, 0], [e, 1], [s, 1]], M.LOT); } const top = pos.length / 3;
      for (let i = 0; i < seg; i++) { const u = lerp(a0, a1, i / seg), v = lerp(a0, a1, (i + 1) / seg), m = (u + v) / 2, o = [Math.sin(m), 0, -Math.cos(m)]; quad([at(ro, u, y), at(ro, v, y), at(ro, v, low), at(ro, u, low)], o, 0, M.CONCRETE); quad([at(ri, v, y), at(ri, u, y), at(ri, u, li), at(ri, v, li)], o.map(q => -q), 0, M.CONCRETE); }
      quad([at(ri, a0, y), at(ro, a0, y), at(ro, a0, low), at(ri, a0, li)], [-Math.cos(a0), 0, -Math.sin(a0)], 0, M.CONCRETE); quad([at(ro, a1, y), at(ri, a1, y), at(ri, a1, li), at(ro, a1, low)], [Math.cos(a1), 0, Math.sin(a1)], 0, M.CONCRETE); this.tileAt.push([from, top]);
    }
    const tg = new THREE.BufferGeometry(), F = (n, a, k) => tg.setAttribute(n, new THREE.Float32BufferAttribute(a, k)); F('position', pos, 3); F('normal', nor, 3); F('aWin', win, 4); F('aMat', mt, 1); F('color', col, 3); F('aWall', sub, 1); this.tileC = tg.attributes.color; this.tileG = tg.attributes.aWall;
    // The same surface shader, drawn from both sides
    const dbl = this.mat.clone(); dbl.onBeforeCompile = this.mat.onBeforeCompile; dbl.side = THREE.DoubleSide; const tiles = new THREE.Mesh(tg, dbl); tiles.receiveShadow = true; tiles.renderOrder = .4; tiles.layers.enable(2); this.scene.add(tiles);
  }

  sea() { const g = new THREE.RingGeometry(12, 3000, 128, 24); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getY(i)), k = 12 * Math.pow(250, (r - 12) / 2988); p.setXY(i, p.getX(i) / r * k, p.getY(i) / r * k); } g.rotateX(-Math.PI / 2); const s = new THREE.Mesh(g, this.m.sea); s.renderOrder = 1; s.frustumCulled = false; this.scene.add(s); }

  // Day numbers on empty plots, always the right way up.
  numbers() {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const x = c.getContext('2d'); this.numCanvas = c;
    this.numTex = new THREE.CanvasTexture(c); this.numTex.anisotropy = 8;
    this.drawNumbers = () => { x.clearRect(0, 0, 1024, 512); x.font = '600 104px "Barlow Condensed"'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; for (let i = 0; i < 31; i++) x.fillText(i + 1, (i % 8) * 128 + 64, (i >> 3) * 128 + 70); this.numTex.needsUpdate = true; };
    this.drawNumbers();
    const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(.5, .5); g.index = q.index; g.attributes.position = q.attributes.position; g.attributes.uv = q.attributes.uv;
    const at = new Float32Array(365 * 4); PLOTS.forEach((P, i) => at.set([P.x, P.y + .0025, P.z, P.d - 1], i * 4)); g.setAttribute('at', new THREE.InstancedBufferAttribute(at, 4));
    this.numOn = new THREE.InstancedBufferAttribute(new Float32Array(365), 1); g.setAttribute('on', this.numOn); g.instanceCount = 365;
    this.numU = { map: { value: this.numTex }, uA: { value: 0 }, uInk: { value: new THREE.Color('#4c6b2f') } };
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: this.numU, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      vertexShader: 'attribute vec4 at; attribute float on; uniform float uA; varying vec2 u; varying float o; void main(){ float c=cos(uA), s=sin(uA); vec2 q=vec2(position.x,-position.y); q=vec2(c*q.x-s*q.y, s*q.x+c*q.y); vec2 k=vec2(mod(at.w,8.), floor(at.w/8.)); u=(k+vec2(uv.x,1.-uv.y))/vec2(8.,4.); u.y=1.-u.y; o=on; gl_Position=projectionMatrix*viewMatrix*vec4(at.x+q.x, at.y, at.z+q.y, 1.); }',
      fragmentShader: 'uniform sampler2D map; uniform vec3 uInk; varying vec2 u; varying float o; void main(){ gl_FragColor=vec4(uInk, texture2D(map,u).a*o);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
    })); m.frustumCulled = false; this.scene.add(m); this.numMesh = m;
  }

  // Month names lettered on the water, flipped so they read from wherever you stand.
  names() {
    this.labels = [];
    this.drawNames = () => this.labels.forEach(l => l.userData.draw());
    MONTHS.forEach((name, m) => {
      const c = document.createElement('canvas'); c.width = 1024; c.height = 128; const x = c.getContext('2d'), tex = new THREE.CanvasTexture(c); tex.anisotropy = 8; tex.colorSpace = THREE.SRGBColorSpace;
      const draw = () => { x.clearRect(0, 0, 1024, 128); x.font = '600 108px "Barlow Condensed"'; x.letterSpacing = '26px'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText(name.toUpperCase(), 525, 70); tex.needsUpdate = true; }; draw();
      const mid = (m + .5) * WEDGE;
      for (const front of [false, true]) {
        const r0 = 17.5, r1 = 18.5, half = 4 / 18, S = 24, p = [], uv = [], ix = [];
        for (let i = 0; i <= S; i++) for (let k = 0; k < 2; k++) { const a = mid + (i / S * 2 - 1) * half, r = k ? r1 : r0; p.push(r * Math.sin(a), .03, -r * Math.cos(a)); uv.push(front ? 1 - i / S : i / S, front ? 1 - k : k); }
        for (let i = 0; i < S; i++) { const b = i * 2; ix.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
        const l = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide })); l.renderOrder = 2; l.userData = { mid, front, draw }; this.labels.push(l); this.scene.add(l);
      }
    });
  }

  town() {
    this.sets = {};
    const make = (key, geo, cap) => {
      const herd = new Herd(this.scene, geo, this.mat, this.m.leaf, cap), s = { list: [], herd, meshes: herd.meshes }; this.herds.push(herd);
      s.top = Math.max(.12, geo.body.boundingBox.max.y); this.sets[key] = s;
    };
    for (let k = 0; k < 6; k++) for (let z = 1; z <= 3; z++) make(`${k}${z}`, model(k, z), 365); for (let m = 0; m < 12; m++) make(`w${m}`, wood(m), 31);
    this.seeds = PLOTS.map(P => { const r = rng(P.day + 11); return { tint: r(), high: .97 + r() * .06, turn: r() < .3 ? Math.PI : 0, spin: Math.floor(r() * 2) * Math.PI }; });
    const pg = new THREE.SphereGeometry(.07, 10, 8); this.puffMesh = new THREE.InstancedMesh(pg, new THREE.MeshLambertMaterial({ color: '#d9cdb8', transparent: true, opacity: .28, depthWrite: false }), 240); this.puffMesh.count = 0; this.puffMesh.frustumCulled = false; this.scene.add(this.puffMesh);
  }

  extras() {
    const add = (geo, y = 0, afloat = false) => { const g = new THREE.Group(); for (const [q, mat] of [[geo.body, this.mat], [geo.leaf, this.m.leaf]]) if (q) { const b = new THREE.Mesh(q, mat); b.castShadow = b.receiveShadow = true; if (!afloat) b.layers.enable(mat === this.mat ? 2 : 3); g.add(b); } g.position.y = y; this.scene.add(g); return g; };
    const many = (geo, spots) => { const o = new THREE.Object3D(), h = new Herd(this.scene, geo, this.mat, this.m.leaf, spots.length); h.size(spots.length); spots.forEach(([x, y, z, ry, s = 1], i) => { o.position.set(x, y, z); o.rotation.y = ry; o.scale.setScalar(s); o.updateMatrix(); h.set(i, o.matrix); }); this.herds.push(h); };
    add(lighthouse(), hill(0)); const rand = rng(77), lamps = [], trees = [[], [], []], benches = [], palms = [[], [], []]; this.trunks = [];
    const spot = (A, along, lat) => { const x = along * Math.sin(A) + lat * Math.cos(A), z = -along * Math.cos(A) + lat * Math.sin(A), r = Math.hypot(x, z); return [x, ground(r, Math.atan2(x, -z)), z]; };
    for (let i = 0; i < 12; i++) { const A = i * WEDGE, end = coast(A) - .55; for (let k = 0; 4.45 + k * LAMP_GAP < end; k++) { const s = k % 2 ? -1 : 1, al = 4.45 + k * LAMP_GAP; lamps.push([...spot(A, al, s * .19), -A + (s > 0 ? -Math.PI / 2 : Math.PI / 2)]); for (const q of [-1, 1]) { const t = al + .45; if (t < end && ROADS.every(R => Math.abs(R - t) > .33)) { const p = spot(A, t, q * .285); trees[Math.floor(rand() * 3)].push([...p, rand() * 6.28, .85 + rand() * .35]); this.trunks.push([p[0], p[2]]); } } } if (i % 2) benches.push([...spot(A, 5.35, .24), -A - Math.PI / 2]); }
    for (const R of ROADS) { const n = Math.floor(TAU * R / LAMP_GAP + .5); for (let j = 0; j < n; j++) { const a = j / n * TAU, off = Math.abs(Math.atan2(Math.sin(a * 12), Math.cos(a * 12))) / 12 * R; if (off < .25) continue; const r = R - .19; lamps.push([r * Math.sin(a), hill(r), -r * Math.cos(a), Math.PI - a]); } }
    const one = f => { const k = new Kit(31); f(k); return k.done(); }; many(one(k => k.lamp(0, 0, .25)), lamps); many(one(k => k.bench(0, 0)), benches); [['#8fae5a', '#7e9a4c'], ['#a3b85c', '#8aa552'], ['#7a9a48', '#93ad55']].forEach((c, i) => { const k = new Kit(51 + i); k.tree(0, 0, .36, c, { wide: .27, n: 15 }); many(k.done(), trees[i]); });
    for (let i = 0; i < 74; i++) { const a = rand() * TAU, off = Math.abs(((a % WEDGE) + WEDGE) % WEDGE - WEDGE / 2); if (off > .235) continue; const d = .06 + rand() * .3, r = coast(a) + d; palms[i % 3].push([r * Math.sin(a), ground(r, a), -r * Math.cos(a), rand() * 6.28, .8 + rand() * .45]); this.trunks.push([r * Math.sin(a), -r * Math.cos(a)]); } palms.forEach((p, i) => { const k = new Kit(61 + i); k.palm(0, 0, .42 + i * .05); many(k.done(), p); });
    const c = new Kit(22); for (let i = 0; i < 90; i++) { const a = rand() * TAU, r = coast(a) + .75 + rand() * .75, q = .02 + rand() ** 3 * .1; c.rock(q, r * Math.sin(a), ground(r, a) + q * .2, -r * Math.cos(a), rand() < .5 ? '#ffffff' : '#d8d2c6'); }
    for (let i = 0; i < 26; i++) { const a = rand() * TAU, off = Math.abs(((a % WEDGE) + WEDGE) % WEDGE - WEDGE / 2); if (off > .2) continue; const r = coast(a) + .42 + rand() * .14, y = ground(r, a), x = r * Math.sin(a), z = -r * Math.cos(a), t = ['#d9604a', '#f1ead8', '#3f86a0', '#eab02a'][i % 4]; c.tube([x, y, z], [x + .004, y + .11, z], .0022, M.PAINT, '#f1ead8', { seg: 5 }); c.put(new THREE.ConeGeometry(.055, .026, 10, 1, true), M.PAINT, t, x + .004, y + .11, z); for (const s of [-.04, .04]) c.box(.03, .003, .085, x + s * Math.cos(a), y + .004, z + s * Math.sin(a), M.PAINT, i % 2 ? '#f4efe4' : t, { ry: -a }); }
    for (let i = 0; i < 12; i += 1) { const A = i * WEDGE, r0 = coast(A) + .3, L = i % 3 ? .95 : 1.7, at = q => [q * Math.sin(A), -q * Math.cos(A)]; for (let j = 0; j < L / .04; j++) { const [x, z] = at(r0 + j * .04); c.box(.1, .006, .036, x, .075, z, M.WOOD, j % 3 ? '#ffffff' : '#e6d8c4', { ry: -A }); } for (let j = 0; j < L / .2; j++) for (const s of [-.046, .046]) { const [x, z] = at(r0 + .05 + j * .2); c.cyl(.006, .32, x + s * Math.cos(A), -.22, z + s * Math.sin(A), M.WOOD, '#a89880', { seg: 7 }); } }
    add(c.done());
    // Sailing boats
    const b = new Kit(23), sh = new THREE.Shape(); sh.moveTo(0, .24); sh.bezierCurveTo(.075, .1, .075, -.1, .05, -.2); sh.lineTo(-.05, -.2); sh.bezierCurveTo(-.075, -.1, -.075, .1, 0, .24); const hull = new THREE.ExtrudeGeometry(sh, { depth: .07, bevelEnabled: false, curveSegments: 10 }), hp = hull.attributes.position; for (let i = 0; i < hp.count; i++) if (hp.getZ(i) < .01) hp.setXY(i, hp.getX(i) * .45, hp.getY(i) * .82); hull.rotateX(-Math.PI / 2); b.put(hull, M.PAINT, '#f5f3ee', 0, -.02, 0, { flat: true }); b.box(.06, .022, .14, 0, .05, -.01, M.PAINT, '#f5f3ee', { flat: true }).box(.075, .003, .36, 0, .05, -.01, M.WOOD, '#e8c79a').tube([0, .05, .03], [0, .66, .03], .004, M.METAL, '#e6e6e6').tube([0, .1, .03], [0, .1, -.2], .003, M.METAL, '#e6e6e6');
    for (const [z0, z1, h, w] of [[.022, -.195, .54, .03], [.04, .225, .46, -.026]]) { const n = 8, v = [], P = (s, t) => { const zz = lerp(z0, z1, s * (1 - t)); return [w * Math.sin(s * (1 - t) * 3.14) * (1 - t * .4), .11 + t * h, zz]; }; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const q = [P(i / n, j / n), P((i + 1) / n, j / n), P((i + 1) / n, (j + 1) / n), P(i / n, (j + 1) / n)]; for (const k of [0, 1, 2, 0, 2, 3, 0, 2, 1, 0, 3, 2]) v.push(...q[k]); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); b.put(g, M.PAINT, '#fbf9f2', 0, 0, 0, { flat: true }); }
    const bg = b.done(); this.boats = [[19.4, .2, .006], [23, 2.6, -.005], [20.2, 4.4, .006], [27, 5.4, .004], [31, 1.4, -.004], [25, 3.5, .005]].map(([r, a, v]) => ({ r, a, v, g: add(bg, 0, true) }));
    // The lighthouse beam is the hand of the year: it rests on today.
    const L = 15.5, cone = new THREE.CylinderGeometry(.95, .035, L, 40, 1, true); cone.translate(0, L / 2, 0); cone.rotateX(Math.PI / 2);
    this.beam = new THREE.Mesh(cone, new THREE.ShaderMaterial({ uniforms: { k: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying float t; varying vec3 n, v; void main(){ t = position.z/15.5; vec4 p = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-p.xyz); gl_Position = projectionMatrix*p; }', fragmentShader: 'uniform float k; varying float t; varying vec3 n, v; void main(){ float e = pow(clamp(abs(dot(normalize(n),normalize(v))),.0001,1.),2.2); gl_FragColor = vec4(vec3(1.,.86,.58)*e*(.02+k*.34)*pow(clamp(1.-t,.0001,1.),1.7),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }));
    this.beam.position.y = hill(0) + 2.27; this.beam.rotation.order = 'YXZ'; this.beam.renderOrder = 3; this.scene.add(this.beam); this.beamA = 0; this.beamGoal = 0;
    // Marker for the plot that is open today
    const gold = new THREE.MeshBasicMaterial({ color: '#ffbe2e' }), w = .46, d = .53; this.mark = new THREE.Group(); const fr = new THREE.Group(); for (const [bw, bd, bx, bz] of [[w * 2, .02, 0, d], [w * 2, .02, 0, -d], [.02, d * 2, w, 0], [.02, d * 2, -w, 0]]) { const q = new THREE.Mesh(new THREE.BoxGeometry(bw, .014, bd), gold); q.position.set(bx, .008, bz); fr.add(q); } this.mark.add(fr); this.pin = new THREE.Mesh(new THREE.SphereGeometry(.085, 24, 16), gold); const tip = new THREE.Mesh(new THREE.ConeGeometry(.079, .17, 24), gold); tip.rotation.x = Math.PI; tip.position.y = -.113; this.pin.add(tip); this.mark.add(this.pin); this.mark.visible = false; this.scene.add(this.mark);
  }

  // days: array of null (not yet), 'meadow' (before you joined), 'wild', or {kind, size}
  show(days, { grow = false, stagger = 0 } = {}) {
    let n = 0;
    for (let i = 0; i < 365; i++) {
      const was = this.days[i], is = days[i] ?? null, same = was === is || (was && is && was.kind !== undefined && was.kind === is.kind && was.size === is.size);
      this.days[i] = is;
      if (!same && is && is !== 'meadow') this.born[i] = grow && !this.still ? this.t + stagger * n++ : -9;
      if (!same && grow && !this.still && is?.kind !== undefined) this.puffs.push({ i, t: this.born[i] });
    }
    this.sort();
  }
  one(i, v, grow = true) { const d = this.days.slice(); d[i] = v; this.show(d, { grow }); }
  sort() {
    for (const k in this.sets) this.sets[k].list = [];
    this.days.forEach((d, i) => { const k = d === 'wild' ? `w${PLOTS[i].m}` : d?.kind !== undefined ? `${d.kind}${d.size}` : null; if (k) this.sets[k].list.push(i); }); const c = new THREE.Color();
    for (const k in this.sets) { const s = this.sets[k], h = s.herd; h.size(s.list.length); s.list.forEach((i, n) => { const w = k[0] === 'w' ? null : WALLS[+k[0]]; h.color(n, w ? c.set(w[Math.floor(this.seeds[i].tint * w.length)]) : c.setRGB(1, 1, 1)); }); }
    this.dirty = true; this.paint();
  }
  setToday(i, instant) { this.today = i; this.mark.visible = i >= 0 && i < 365; if (this.mark.visible) { const P = PLOTS[i]; this.mark.position.set(P.x, P.y, P.z); this.mark.rotation.y = Math.PI - P.a; this.mark.children[0].scale.x = P.width / .96; } this.point(i, instant); this.paint(); }
  point(i, instant) { this.beam.visible = i >= 0; const P = PLOTS[clamp(i, 0, 364)]; this.beamGoal = P.a; if (instant) this.beamA = P.a; }

  paint() {
    const c = new THREE.Color(), arr = this.tileC.array, dry = new THREE.Color('#f6f0d2'), green = new THREE.Color('#ffffff');
    for (let i = 0; i < 365; i++) {
      const d = this.days[i], P = PLOTS[i]; let layer = M.GRASS; if (d === 'wild') { layer = FLOOR[P.m][0]; c.set(FLOOR[P.m][1]); if (P.m === 0 || P.m === 11) { layer = M.STUCCO; } } else if (d === 'meadow') c.set('#e4ecd0'); else if (d) { layer = YARD[d.kind]; c.set('#ffffff'); } else c.copy((P.ring + P.d) % 2 ? green : dry).multiplyScalar(1.18);
      const [a, b] = this.tileAt[i]; for (let v = a; v < b; v++) { arr[v * 3] = c.r; arr[v * 3 + 1] = c.g; arr[v * 3 + 2] = c.b; this.tileG.array[v] = layer; } this.numOn.array[i] = d ? 0 : .8;
    }
    this.tileC.needsUpdate = this.tileG.needsUpdate = true; this.numOn.needsUpdate = true;
  }

  // Moves only instances whose set changed or that are still growing.
  place() {
    let live = false; const o = new THREE.Object3D();
    for (const k in this.sets) {
      const s = this.sets[k], wild = k[0] === 'w'; let moving = this.dirty;
      if (!moving) for (const i of s.list) if (this.t - this.born[i] < 1) { moving = true; break; }
      if (!moving || !s.list.length) continue;
      s.list.forEach((i, n) => {
        const P = PLOTS[i], e = this.seeds[i], g = this.born[i] < -5 ? 1 : (this.t - this.born[i]) / .7, v = pop(g); if (g < 1) live = true;
        const fit = Math.min(1, P.width / .97);
        o.position.set(P.x, P.y, P.z); o.rotation.y = Math.PI - P.a + (wild ? e.spin : e.turn);
        o.scale.set(fit * lerp(.6, 1, clamp(v)) || .001, Math.max(.001, v * (wild ? .85 + e.tint * .3 : e.high)), fit * lerp(.6, 1, clamp(v)) || .001); if (g <= 0) o.scale.setScalar(.0001);
        o.updateMatrix(); s.herd.set(n, o.matrix);
      });
      this.r.shadowMap.needsUpdate = this.trace.stale = true;
    }
    this.dirty = live;
    this.puffs = this.puffs.filter(p => this.t - p.t < .8); let n = 0;
    for (const p of this.puffs) { const a = (this.t - p.t) / .8, P = PLOTS[p.i]; if (a < 0) continue; for (let j = 0; j < 8 && n < 240; j++) { const u = j / 8 * TAU + p.i, r = .3 + .4 * ease(a); o.position.set(P.x + r * Math.sin(u), P.y + .03 + a * .12, P.z + r * Math.cos(u)); o.rotation.set(0, 0, 0); o.scale.setScalar(Math.max(.001, Math.sin(Math.min(1, a * 1.1) * Math.PI) * .8)); o.updateMatrix(); this.puffMesh.setMatrixAt(n++, o.matrix); } }
    this.puffMesh.count = n; if (n) this.puffMesh.instanceMatrix.needsUpdate = true;
  }

  // Camera: a is the bearing we stand at, el the height angle, d the distance, x/y/z what we look at.
  fit(pad = 1) { const v = THREE.MathUtils.degToRad(this.cam.fov) / 2, h = Math.atan(Math.tan(v) * this.cam.aspect); return pad * Math.max((this.cam.aspect < .8 ? 17.8 : 19.4) / Math.tan(h), 15.2 / Math.tan(v)); }
  whole(a = this.goal.a, more = {}) { this.go({ a, el: this.tilt(), d: this.fit(), x: 0, y: -.8, z: 0, ...more }); }
  tilt() { return this.cam.aspect < .8 ? .85 : .5; }
  focus(i, more = {}) { const P = PLOTS[i], k = this.cam.aspect < .8 ? 1.45 : 1; this.go({ a: P.a + .35, el: .56, d: 21 * k, x: P.x, y: P.y + .45, z: P.z, ...more }); }
  go(g, pace = 2.6) { this.pace = pace; if (g.a !== undefined) this.goal.sun = near(g.a + .95, this.view.sun); Object.assign(this.goal, g); if (g.a !== undefined) this.goal.a = near(g.a, this.view.a); if (this.still) Object.assign(this.view, this.goal); }
  shift(ox, oy) { this.goal.ox = ox; this.goal.oy = oy; }
  controls() {
    const el = this.canvas, pts = new Map(); let moved = 0, pinch = 0; const off = () => this.riding;
    el.addEventListener('pointerdown', e => { if (off()) return; el.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); if (pts.size === 1) moved = 0; pinch = 0; });
    el.addEventListener('pointermove', e => {
      const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; pts.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy);
      if (pts.size === 1 && moved > 5) { this.pace = 14; this.goal.a += dx * .0052 * clamp(this.goal.d / 60, .45, 1.2); this.goal.el = clamp(this.goal.el + dy * .004, .1, 1.4); this.onmove?.(); }
      if (pts.size === 2) { const [a, b] = [...pts.values()], q = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) this.zoom(pinch / q); pinch = q; }
    });
    const up = e => { if (e.type === 'pointerup' && pts.size === 1 && moved <= 5) { const i = this.pick(e.clientX, e.clientY); this.onpick?.(i); } pts.delete(e.pointerId); pinch = 0; };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('wheel', e => { e.preventDefault(); if (!off()) this.zoom(Math.exp(clamp(e.deltaY, -60, 60) * .0022)); }, { passive: false });
  }
  zoom(f) { const max = this.fit() * 1.15; this.pace = 9; const d = clamp(this.goal.d * f, 5, max); this.goal.d = d; const k = clamp((d - 20) / (max - 20)); if (f > 1 && k > .5) { this.goal.x *= .9; this.goal.z *= .9; } this.onmove?.(); }

  pick(cx, cy) {
    const b = this.canvas.getBoundingClientRect(), ray = new THREE.Raycaster(); ray.setFromCamera(new THREE.Vector2((cx - b.left) / b.width * 2 - 1, 1 - (cy - b.top) / b.height * 2), this.cam);
    const box = new THREE.Box3(), inv = new THREE.Matrix4(), o = new THREE.Object3D(), hit = new THREE.Vector3(), q = new THREE.Ray(); let best = -1, bd = 1e9;
    PLOTS.forEach((P, i) => {
      const d = this.days[i], top = d === 'wild' ? .7 : d?.kind !== undefined ? this.sets[`${d.kind}${d.size}`].top : .08;
      o.position.set(P.x, P.y, P.z); o.rotation.y = Math.PI - P.a; o.updateMatrix(); inv.copy(o.matrix).invert(); q.copy(ray.ray).applyMatrix4(inv); const s = top > .1 ? .42 : .5;
      box.min.set(-P.width * s, 0, -DEPTH * s); box.max.set(P.width * s, top, DEPTH * s); if (q.intersectBox(box, hit)) { const l = hit.distanceTo(q.origin); if (l < bd) { bd = l; best = i; } }
    });
    return best;
  }

  resize(w = innerWidth, h = innerHeight, ratio) {
    this.w = w; this.h = h; const pr = ratio ?? Math.min(devicePixelRatio, this.level === 1 ? 1.75 : 1.5) * (this.soft || 1); this.r.setPixelRatio(pr); this.r.setSize(w, h, !ratio); if (this.level > 1) this.post.size(w * pr, h * pr); this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
  }

  // Blades of grass, only around the rider
  blades() {
    if (!this.tufts) { const k = new Kit(71); for (let i = 0; i < 4; i++) k.tuft((i - 1.5) * .009, (i % 2 - .5) * .012, .0075 + (i % 3) * .0015, ['#66803a', '#728a3e', '#5b7534'][i % 3]); const g = k.done().leaf; this.tufts = new THREE.InstancedMesh(g, this.m.leaf, 5200); this.tufts.frustumCulled = false; this.tufts.receiveShadow = true; this.scene.add(this.tufts); }
    const C = .3, cx = Math.round(this.bike.x / C), cz = Math.round(this.bike.z / C), at = this.bike.eye, ang = Math.round(Math.atan2(this.bike.look.x - at.x, at.z - this.bike.look.z) * 4) / 4, key = cx + ',' + cz + ',' + ang; if (key === this.bladeKey) return; if (!this.bladeKey || this.patches.size > 900) this.patches = new Map(); this.bladeKey = key; const o = new THREE.Object3D(), sx = Math.sin(ang), sz = -Math.cos(ang), into = this.tufts.instanceMatrix; let n = 0;
    for (let i = cx - 4; i <= cx + 4; i++) for (let j = cz - 4; j <= cz + 4; j++) {
      const dx = i * C - at.x, dz = j * C - at.z, ahead = dx * sx + dz * sz, side = Math.abs(dx * sz - dz * sx); if (ahead < -.35 || side > ahead * 1.6 + .75) continue; const id = i * 1000 + j; let p = this.patches.get(id);
      if (!p) { const rand = rng(((i + 400) * 1009 + (j + 400)) | 0), out = []; for (let q = 0; q < 62; q++) { const x = (i + rand() - .5) * C, z = (j + rand() - .5) * C, s = .6 + rand() * .8, t = rand() * 6.28, r = Math.hypot(x, z), a = Math.atan2(x, -z), y = this.lawn(x, z, r, a); if (y === null) continue; o.position.set(x, y - .001, z); o.rotation.y = t; o.scale.set(s, s, s); o.updateMatrix(); out.push(...o.matrix.elements); } this.patches.set(id, p = new Float32Array(out)); }
      const k = Math.min(p.length, (5200 - n) * 16); into.array.set(p.subarray(0, k), n * 16); n += k / 16;
    }
    this.tufts.count = n; into.clearUpdateRanges(); into.addUpdateRange(0, n * 16); into.needsUpdate = true;
  }
  // Height of the grass here, or null on anything that isn't grass
  lawn(x, z, r, a) {
    if (r < 4.1 || r > coast(a) - .02) return null; const aw = a - Math.round(a / WEDGE) * WEDGE, lat = Math.abs(r * Math.sin(aw)); if (lat < .215 || ROADS.some(R => Math.abs(r - R) < .215) || Math.abs(r - coast(a) + .33) < .08) return null;
    this.cells ??= PLOTS.reduce((m, P) => { const k = `${P.m},${P.ring}`; (m[k] ??= []).push(P); return m; }, {}); const m = Math.floor(((a + TAU) % TAU) / WEDGE) % 12; for (let g = 0; g < 8; g++) for (const P of this.cells[`${m},${g}`] || []) { if (Math.abs(r - P.r) > DEPTH / 2) break; if (Math.abs(a - P.a + (a < 0 ? TAU : 0)) < P.half) { const d = this.days[P.day]; return !d || d === 'meadow' ? P.y : null; } } return ground(r, a);
  }
  // ---- Riding
  ride(on, a = 0, r) { this.riding = on; if (on) { this.bike.start(a, r); this.bladeKey = ''; } else { this.bike.stop(); this.cam.fov = 26; } if (this.tufts) this.tufts.visible = on; for (const l of this.labels) l.visible = false; this.mark.visible = !on && this.today >= 0; this.sunKey = ''; this.dirty = true; }

  // Slower machines step down: first contact shading, then sharpness, then the rest.
  watch(dt) { if (this.pinned || document.hidden) return; this.seen = (this.seen || 0) + 1; this.spent = (this.spent || 0) + dt; if (this.seen < 50) return; const ms = this.spent / this.seen * 1000; this.seen = this.spent = 0; if (this.warm = (this.warm || 0) + 1, this.warm < 2) return; if (ms > 27) { if (this.level === 3) this.quality(2); else if (!this.soft) { this.soft = .75; this.resize(); } else if (this.level === 2) this.quality(1); } }
  frame(dt, real = dt) {
    // Nothing moving but the sea: draw every other frame and save the battery.
    const calm = !this.riding && !this.quick && !this.dirty && !this.puffs.length && ['a', 'el', 'd', 'x', 'y', 'z', 'ox', 'oy', 'sun'].every(p => Math.abs(this.goal[p] - this.view[p]) < .002); if (calm && !this.pinned && (this.odd = !this.odd)) { this.owed = dt; return; } dt += this.owed || 0; this.owed = 0;
    this.t += dt; if (!calm) this.watch(real); const v = this.view, g = this.goal, k = 1 - Math.exp(-dt * this.pace); for (const p in v) v[p] += (g[p] - v[p]) * (p === 'sun' ? 1 - Math.exp(-dt * 1.6) : k); if (this.riding) { this.bike.step(dt); this.blades(); } this.render();
  }
  render() {
    const v = this.view, u = this.m.u, c = this.cam;
    if (!this.riding) { const ce = Math.cos(v.el); c.position.set(v.x + v.d * ce * Math.sin(v.a), Math.max(.12, v.y + v.d * Math.sin(v.el)), v.z - v.d * ce * Math.cos(v.a)); c.lookAt(v.x, v.y, v.z); c.near = Math.max(.05, v.d * .12); c.far = 4000; if (v.ox || v.oy) c.setViewOffset(this.w, this.h, v.ox * this.w, v.oy * this.h, this.w, this.h); else c.clearViewOffset(); c.updateProjectionMatrix(); }
    const haze = this.riding ? .0085 : .0022; u.uHaze.value = haze; this.fog.density = haze;
    // Sun and shadows. The shadow map is only redrawn when something it covers has changed.
    const span = this.riding ? 4.2 : clamp(v.d * .3, 3, 16.2), az = this.riding ? this.rideSun ??= v.sun : (this.rideSun = undefined, v.sun), fx = this.riding ? Math.round(this.bike.x / .7) * .7 : v.x * clamp(1.4 - span / 16.2), fz = this.riding ? Math.round(this.bike.z / .7) * .7 : v.z * clamp(1.4 - span / 16.2), ce = Math.cos(this.sunEl), key = [span, az, this.sunEl, fx, fz].map(n => n.toFixed(3)).join();
    if (key !== this.sunKey) { this.sunKey = key; const d = u.uSunDir.value.set(ce * Math.sin(az), Math.sin(this.sunEl), -ce * Math.cos(az)); u.uSunAz.value = az; this.sun.target.position.set(fx, .5, fz); this.sun.position.copy(this.sun.target.position).addScaledVector(d, 40); const s = this.sun.shadow.camera; s.left = s.bottom = -span; s.right = s.top = span; s.near = 5; s.far = 80; s.updateProjectionMatrix(); this.sun.shadow.normalBias = span * .0011 + .002; this.r.shadowMap.needsUpdate = true; if (Math.abs(near(az, this.envAz ?? 9) - (this.envAz ?? 9)) > (this.quick ? .9 : .25)) { this.envAz = az; this.bounce(); this.trace.stale = true; } }
    this.place(); u.uT.value = this.t; this.numU.uA.value = Math.PI + v.a; if (!this.riding) for (const l of this.labels) l.visible = l.userData.front === Math.cos(l.userData.mid - v.a) > 0;
    this.beamA += (near(this.beamGoal, this.beamA) - this.beamA) * .06; this.beam.rotation.set(.17, Math.PI - this.beamA, 0); this.beam.visible = this.beamOn !== false && this.lit.value > .05;
    for (const b of this.boats) { const a = b.a + this.t * b.v; b.g.position.set(b.r * Math.sin(a), .004 + .008 * Math.sin(this.t * 1.1 + b.r), -b.r * Math.cos(a)); b.g.rotation.set(.02 * Math.sin(this.t * .9 + b.a), Math.PI / 2 - a + (b.v < 0 ? Math.PI : 0), .07 + .03 * Math.sin(this.t * .8 + b.r)); }
    if (this.mark.visible) { this.pin.position.y = .62 + .05 * Math.sin(this.t * 2.2); this.pin.visible = !this.days[this.today]; }
    const e = this.eye; e.look(c, this.h); e.shade = this.r.shadowMap.needsUpdate; e.sun(u.uSunDir.value, this.sun.target.position, span); for (const h of this.herds) h.cull(e);
    this.r.info.reset(); if (this.level > 1) this.post.render(this.scene, c); else this.r.render(this.scene, c); this.trace.step();
  }

  // A still for sharing. Drawn and copied in one go, so the page never flickers.
  still2d(w, h, view = {}) {
    const keep = { ...this.view }, W = this.w, H = this.h, mark = this.mark.visible; this.resize(w, h, 1); this.mark.visible = false; Object.assign(this.view, { ox: 0, oy: 0, x: 0, y: -.8, z: 0, el: .62 }, view); this.view.d = view.d ?? this.fit(.98); this.render();
    const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(this.canvas, 0, 0); this.view = keep; this.mark.visible = mark; this.resize(W, H); this.render(); return c;
  }
  // Little portraits of all 18 buildings for the check-in.
  portraits(px = 170) {
    const out = [], s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(20, 1, .1, 50); s.background = new THREE.Color('#c9d8c0'); s.environment = this.env.texture; const u = this.m.u, sun = new THREE.DirectionalLight('#fff1de', 3.4); sun.position.set(-3, 4.4, 4); s.add(sun); const lit = u.uLit.value, day = u.uDay.value, expo = this.r.toneMappingExposure, n = Math.min(px, this.canvas.width, this.canvas.height), pr = this.r.getPixelRatio(), hr = this.hour; if (lit > .1) this.setHour(11); s.environment = this.env.texture; u.uLit.value = 0; u.uDay.value = 1; this.r.toneMappingExposure = 1; const rays = u.uRays.value; u.uRays.value = 0; this.trace.point(false);
    this.r.setScissorTest(true); this.r.setViewport(0, 0, n / pr, n / pr); this.r.setScissor(0, 0, n / pr, n / pr);
    for (let k = 0; k < 6; k++) for (let z = 1; z <= 3; z++) { const set = this.sets[`${k}${z}`], im = set.meshes.map(m => { const i = new THREE.InstancedMesh(m.geometry, m.material, 1); i.setMatrixAt(0, new THREE.Matrix4()); if (m.material === this.mat) i.setColorAt(0, new THREE.Color(WALLS[k][0])); s.add(i); return i; }), H = Math.max(.35, set.top); cam.position.set(-2.4, 1.5 + H * .5, 3.5).multiplyScalar(.72 + H * .4); cam.lookAt(0, H * .44, 0); this.r.render(s, cam); const c = document.createElement('canvas'); c.width = c.height = n; c.getContext('2d').drawImage(this.canvas, 0, this.canvas.height - n, n, n, 0, 0, n, n); out.push(c); im.forEach(i => { s.remove(i); i.dispose(); }); }
    this.r.setScissorTest(false); this.r.setViewport(0, 0, this.w, this.h); u.uLit.value = lit; u.uDay.value = day; this.r.toneMappingExposure = expo; u.uRays.value = rays; this.trace.point(true); if (lit > .1) this.setHour(hr); this.render(); return out;
  }
}
