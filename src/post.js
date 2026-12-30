// Scene to screen: one smooth-edged picture, a small glow, and the tone curve, with as few full-size passes as possible.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
const VERT = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy,0.,1.); }';
export class Post {
  constructor(r) {
    this.r = r; this.glow = true; this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4, resolveDepthBuffer: false }); const half = () => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false }); this.a = [half(), half()]; this.b = [half(), half()];
    const pass = (uniforms, fragmentShader, o = {}) => new FullScreenQuad(new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader, depthTest: false, depthWrite: false, toneMapped: false, ...o }));
    this.bright = pass({ t: { value: null }, px: { value: new THREE.Vector2() } }, 'uniform sampler2D t; uniform vec2 px; varying vec2 v; void main(){ vec3 s = vec3(0.); float n = 0.; for (int i = 0; i < 4; i++) { vec3 c = min(texture2D(t,v+px*vec2(i%2==0?-1.:1.,i<2?-1.:1.)).rgb,vec3(12.)); float l = dot(c,vec3(.3,.6,.1)), w = 1./(1.+l); s += c*smoothstep(1.5,1.9,l)*w; n += w; } gl_FragColor = vec4(s/n,1.); }');
    this.blur = pass({ t: { value: null }, d: { value: new THREE.Vector2() } }, 'uniform sampler2D t; uniform vec2 d; varying vec2 v; void main(){ vec3 c = texture2D(t,v).rgb*.227; c += (texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316; c += (texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.0703; gl_FragColor = vec4(c,1.); }');
    this.last = pass({ t: { value: null }, a: { value: null }, b: { value: null }, k: { value: 1 } }, 'uniform sampler2D t, a, b; uniform float k; varying vec2 v; void main(){ gl_FragColor = vec4(texture2D(t,v).rgb+(texture2D(a,v).rgb*.16+texture2D(b,v).rgb*.2)*k,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}', { toneMapped: true });
  }
  size(w, h) { w = Math.round(w); h = Math.round(h); this.rt.setSize(w, h); const s = (l, q) => l.forEach(t => t.setSize(Math.max(1, w / q | 0), Math.max(1, h / q | 0))); s(this.a, 4); s(this.b, 12); }
  render(scene, cam) {
    const { r, rt, a, b } = this, go = (q, to) => { r.setRenderTarget(to); q.render(r); }, B = this.blur.material.uniforms; r.setRenderTarget(rt); r.render(scene, cam);
    if (this.glow) { const u = this.bright.material.uniforms; u.t.value = rt.texture; u.px.value.set(1 / rt.width, 1 / rt.height); go(this.bright, a[0]); for (const [src, t] of [[a[0], a], [a[0], b]]) { B.t.value = src.texture; B.d.value.set(1 / t[0].width, 0); go(this.blur, t[1]); B.t.value = t[1].texture; B.d.value.set(0, 1 / t[0].height); go(this.blur, t[0]); } }
    const u = this.last.material.uniforms; u.t.value = rt.texture; u.a.value = a[0].texture; u.b.value = b[0].texture; u.k.value = this.glow ? 1 : 0; go(this.last, null);
  }
}
