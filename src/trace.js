// Ray-traced light, kept cheap. The island is drawn once from straight above, as colour and height. Rays are marched
// through that picture: a spread of them from every patch of ground gives soft shade and light bounced off its neighbours,
// worked out only when the island or the sun has changed, a strip per frame. Water and glass near you trace live reflections.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

const R = 17, TOP = 4, DEEP = 5, STRIPS = 8;
export const TRACE = `uniform highp sampler2D uTopZ; uniform sampler2D uTop, uAmb; uniform float uRays;
  vec2 fromTop(vec2 p){ return vec2(p.x,-p.y)*${(1 / (2 * R)).toFixed(8)}+.5; }
  float tall(vec2 p){ return ${TOP}.-${DEEP}.*textureLod(uTopZ,fromTop(p),0.).r; }
  float hillAt(float r){ float t = clamp((r-3.7)/10.4,0.,1.); return .80-.64*(t*.6+t*t*(3.-2.*t)*.4); }
  vec4 follow(vec3 o, vec3 d){ float t = .05, was = 0.;
    for (int i = 0; i < 18; i++) { vec3 q = o+d*t; if (q.y > 3. || max(abs(q.x),abs(q.z)) > ${R - .1}) break;
      if (q.y < tall(q.xz)) { for (int j = 0; j < 4; j++) { float m = (was+t)*.5; vec3 h = o+d*m; if (h.y < tall(h.xz)) t = m; else was = m; } vec4 c = textureLod(uTop,fromTop((o+d*t).xz),0.); return vec4(c.rgb, c.a*smoothstep(9.,5.,t)); }
      was = t; t *= 1.33; } return vec4(0.); }`;

export const blank = () => { const t = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1), far = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); t.needsUpdate = far.needsUpdate = true; return { uTop: t, uTopZ: far, uAmb: t }; };

export class Trace {
  constructor(isle, small) {
    this.isle = isle; const N = small ? 512 : 1024, B = this.B = small ? 256 : 512, map = () => new THREE.WebGLRenderTarget(N, N, { type: THREE.HalfFloatType, depthTexture: new THREE.DepthTexture(N, N, THREE.UnsignedIntType) }), out = () => new THREE.WebGLRenderTarget(B, B, { type: THREE.HalfFloatType, depthBuffer: false });
    this.bare = map(); this.leafy = map(); this.back = out(); this.front = out(); this.none = blank(); this.stage = -1; this.stale = true; this.wait = 0;
    const c = this.cam = new THREE.OrthographicCamera(-R, R, R, -R, 0, DEEP); c.position.set(0, TOP, 0); c.up.set(0, 0, -1); c.lookAt(0, 0, 0);
    this.quad = new FullScreenQuad(new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms: { a: { value: this.bare.texture }, az: { value: this.bare.depthTexture }, b: { value: this.leafy.texture }, bz: { value: this.leafy.depthTexture } },
      vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy,0.,1.); }',
      fragmentShader: `uniform sampler2D a, b; uniform highp sampler2D az, bz; varying vec2 v; float hill(float r){ float t = clamp((r-3.7)/10.4,0.,1.); return .80-.64*(t*.6+t*t*(3.-2.*t)*.4); }
      void main(){ vec2 p = (v-.5)*${(2 * R).toFixed(1)}; float own = ${TOP}.-${DEEP}.*texture2D(az,v).r, y = min(own, hill(length(p))+.13)+.008, over = ${TOP}.-${DEEP}.*texture2D(bz,v).r; float open = 0.; vec3 got = vec3(0.);
        for (int i = 0; i < 14; i++) { float w = (float(i)+.5)*.448799, d = .05, sa = 0., sb = 0.; vec2 dir = vec2(cos(w),sin(w));
          for (int j = 0; j < 10; j++) { vec2 q = v+dir*d*${(1 / (2 * R)).toFixed(8)}; float ha = max(0.,${TOP}.-${DEEP}.*texture2D(az,q).r-y), hb = max(0.,${TOP}.-${DEEP}.*texture2D(bz,q).r-y), na = ha*ha/(ha*ha+d*d), nb = hb*hb/(hb*hb+d*d);
            if (na > sa) { vec3 c = min(texture2D(a,q).rgb,vec3(4.)); got += mix(c, vec3(dot(c,vec3(.3,.6,.1)))*vec3(.74,.7,.64), smoothstep(.03,.1,ha))*(na-sa); sa = na; } if (nb > sb) { got += min(texture2D(b,q).rgb,vec3(4.))*(nb-sb)*.35*(1.-sa); sb = nb; } d *= 1.5; }
          open += 1.-mix(sa,max(sa,sb),.45); }
        gl_FragColor = vec4(got/14., open/14.*(over > y+.1 && own < y+.02 ? .72 : 1.)); }` }));
  }
  point(t) { const u = this.isle.m.u; u.uTop.value = t ? this.leafy.texture : this.none.uTop; u.uTopZ.value = t ? this.leafy.depthTexture : this.none.uTopZ; u.uAmb.value = t ? this.front.texture : this.none.uAmb; }
  draw(leaves) {
    const { isle } = this, r = isle.r, need = r.shadowMap.needsUpdate, col = r.getClearColor(new THREE.Color()), a = r.getClearAlpha(), e = isle.eye; this.point(false); e.all = true; for (const h of isle.herds) h.cull(e); e.all = false;
    this.cam.layers.set(2); if (leaves) this.cam.layers.enable(3); r.shadowMap.needsUpdate = false; r.setClearColor(0, 0); r.setRenderTarget(leaves ? this.leafy : this.bare); r.clear(); r.render(isle.scene, this.cam); r.setRenderTarget(null); r.setClearColor(col, a); r.shadowMap.needsUpdate = need; this.point(true);
  }
  // A little work each frame
  step() {
    if (this.stage < 0) { if (!this.stale || --this.wait > 0) return; this.stale = false; this.stage = 0; }
    const s = this.stage++; if (s === 0) this.draw(false); else if (s === 1) this.draw(true); else { const r = this.isle.r, t = this.back, h = this.B / STRIPS; t.scissorTest = true; t.scissor.set(0, (s - 2) * h, this.B, h); r.setRenderTarget(t); this.quad.render(r); r.setRenderTarget(null); if (s === STRIPS + 1) { [this.front, this.back] = [this.back, this.front]; this.stage = -1; this.wait = 24; this.point(true); } }
  }
}
