// Photo materials, sky and sea. One shader draws every solid surface: each vertex says what it is made of.
import * as THREE from 'three';
import { coast, WEDGE, ROADS, ROAD, WALK, LAMP_GAP } from './layout.js';
import { TRACE, blank } from './trace.js';

// Colour is lifted inside the tone curve itself, so it reaches every surface and every quality level for free. Greys stay grey.
{ const C = THREE.ShaderChunk, head = 'vec3 ACESFilmicToneMapping( vec3 color ) {', [a, b] = C.tonemapping_pars_fragment.split(head); C.tonemapping_pars_fragment = `${a}vec3 lively( vec3 c ) { float l = dot( c, vec3( .2126, .7152, .0722 ) ), hi = max( c.r, max( c.g, c.b ) ), s = ( hi - min( c.r, min( c.g, c.b ) ) ) / ( hi + 1e-4 ); return saturate( mix( vec3( l ), c, 1. + .42 * smoothstep( .04, .3, s ) * ( 1. - .55 * s ) ) ); }\n${head}${b.replace('return saturate( color );', 'return lively( saturate( color ) );')}`; }

export const M = { GRASS: 0, SAND: 1, ASPHALT: 2, SLABS: 3, BRICK: 4, STUCCO: 5, CONCRETE: 6, TILES: 7, SLATE: 8, WOOD: 9, SHEET: 10, BARK: 11, LITTER: 12, RUBBER: 13, ROCK: 14, PAVING: 15, WINDOW: 16, LAMP: 17, PAINT: 18, METAL: 19, POOL: 20, LOT: 22 };
const TILES = [6, 1.6, 8, 9, 7, 8, 5, 7, 9, 8, 7, 12, 10, 8, 5, 8], TAU = Math.PI * 2;
export const SKIES = ['day', 'gold', 'dusk', 'night'];

const picture = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('missing ' + src)); i.src = src; });
async function layers(src, srgb) {
  const img = await picture(src), n = img.width, c = document.createElement('canvas'); c.width = n; c.height = img.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
  const t = new THREE.DataArrayTexture(new Uint8Array(x.getImageData(0, 0, n, img.height).data.buffer), n, n, img.height / n);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t;
}
async function flat(src, o = {}) { const t = new THREE.Texture(await picture(src)); Object.assign(t, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: 8 }, o); t.needsUpdate = true; return t; }
export async function gather() {
  const [color, relief, leaves, water, ...skies] = await Promise.all([layers('/m/color.webp', true), layers('/m/relief.webp'), flat('/m/leaves.webp', { colorSpace: THREE.SRGBColorSpace }), flat('/m/water.webp', { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping }), ...SKIES.map(s => flat(`/m/sky-${s}.webp`, { wrapS: THREE.RepeatWrapping }))]);
  return { color, relief, leaves, water, skies };
}

export const NOISE = `float hash(vec2 v){ v=fract(v*vec2(123.34,456.21)); v+=dot(v,v+45.32); return fract(v.x*v.y); }
float noise(vec2 v){ vec2 i=floor(v), f=fract(v); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }`;
const SKY = `uniform sampler2D uSkyA, uSkyB; uniform float uSkyMix, uSunAz, uSkyGain; uniform vec3 uSunDir, uSunCol;
vec3 skyAt(vec3 d, float lod){ vec2 u=vec2(.5+(atan(d.x,-d.z)-uSunAz)/6.2831853, 1.-acos(clamp(d.y,-.085,1.))/3.14159265*1.88235);
  vec3 a=pow(textureLod(uSkyA,u,lod).rgb,vec3(2.2)), b=pow(textureLod(uSkyB,u,lod).rgb,vec3(2.2)); return mix(a,b,uSkyMix)*2.*uSkyGain; }`;

export function kit(tex) {
  const u = {
    uC: { value: tex.color }, uR: { value: tex.relief }, uLit: { value: 0 }, uDay: { value: 1 }, uT: { value: 0 }, uWave: { value: tex.water },
    uSkyA: { value: tex.skies[0] }, uSkyB: { value: tex.skies[0] }, uSkyMix: { value: 0 }, uSkyGain: { value: 1 }, uSunAz: { value: 0 }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color() },
    uDeep: { value: new THREE.Color() }, uShallow: { value: new THREE.Color() }, uHaze: { value: .0022 }, uRays: { value: 1 },
  };
  for (const [k, t] of Object.entries(blank())) u[k] = { value: t };
  const N = 1024, shore = new Float32Array(N); for (let i = 0; i < N; i++) shore[i] = coast(i / N * TAU);
  u.uCoast = { value: new THREE.DataTexture(shore, N, 1, THREE.RedFormat, THREE.FloatType) }; u.uCoast.value.needsUpdate = true;
  const SHORE = `uniform sampler2D uCoast; float shore(float a){ float k=fract(a/6.2831853)*1024.; int i=int(k); return mix(texelFetch(uCoast,ivec2(i&1023,0),0).r, texelFetch(uCoast,ivec2((i+1)&1023,0),0).r, fract(k)); }`;
  const use = (s, ...names) => names.forEach(n => { s.uniforms[n] = u[n]; });
  const HEAD = `uniform highp sampler2DArray uC, uR; uniform float uLit, uDay, uT; ${NOISE}\nvec3 mGlow; float mRough, mMetal; vec3 mBump;`;
  const LIT = ['uTop', 'uTopZ', 'uAmb', 'uRays'];
  // Shade from the traced sky, and light picked up from whatever stands near. Both fade with height above the street.
  const AMBIENT = (at, k) => `{ vec4 am = textureLod(uAmb, fromTop(${at}), 0.); float k = ${k}, ao = mix(1., am.a, k); reflectedLight.indirectDiffuse *= ao; reflectedLight.indirectSpecular *= ao; reflectedLight.directDiffuse *= mix(1., ao, .22); reflectedLight.indirectDiffuse += am.rgb*diffuseColor.rgb*k*1.5; }`;
  const FINISH = s => s.replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mRough;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = mMetal;')
    .replace('#include <normal_fragment_maps>', 'normal = normalize(normal * mBump.z + vT * mBump.x + vB * mBump.y);').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += mGlow;');

  // ---- Everything built
  const solid = new THREE.MeshStandardMaterial({ vertexColors: true });
  solid.onBeforeCompile = s => {
    use(s, 'uC', 'uR', 'uLit', 'uDay', 'uT', 'uWave', ...LIT);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute float aWall, aMat; attribute vec4 aWin; varying vec3 vT, vB; varying vec2 vUv2; varying vec4 vWin; flat varying float vM, vRnd, vSub; varying vec3 vWorld, vWn;
      const float TILE[16] = float[16](${TILES.map(t => t.toFixed(2)).join()});`)
      .replace('#include <color_vertex>', `vColor = color;
      #ifdef USE_INSTANCING_COLOR
      vColor *= mix(vec3(1.), instanceColor, aWall);
      #endif`)
      .replace('#include <project_vertex>', `#include <project_vertex>
      { float m = aMat; bool own = m >= 32.; if (own) m -= 32.; vM = floor(m + .001); vRnd = fract(m + .001); vSub = floor(aWall + .5); vWin = aWin; int l = vM == 22. ? int(vSub) : int(min(vM, 15.));
        vec3 n = normal, t = abs(n.y) > .97 ? vec3(1.,0.,0.) : normalize(vec3(n.z, 0., -n.x)), b = cross(n, t); vec3 q = transformed;
        vUv2 = (own ? aWin.xy : vec2(dot(q,t), dot(q,b))) * TILE[l];
        mat3 im = mat3(modelMatrix);
        #ifdef USE_INSTANCING
        im = mat3(instanceMatrix); vRnd = fract(vRnd + dot(instanceMatrix[3].xz, vec2(3.17, 7.31))); vWorld = (modelMatrix * instanceMatrix * vec4(q, 1.)).xyz;
        #else
        vWorld = (modelMatrix * vec4(q, 1.)).xyz;
        #endif
        vWn = im * n; vT = normalize(mat3(viewMatrix) * (im * t)); vB = normalize(mat3(viewMatrix) * (im * b)); }`);
    s.fragmentShader = FINISH(s.fragmentShader.replace('#include <common>', `#include <common>\n${HEAD}\n${TRACE}\nuniform sampler2D uWave; varying vec3 vT, vB, vWorld, vWn; varying vec2 vUv2; varying vec4 vWin; flat varying float vM, vRnd, vSub;`)
      .replace('#include <color_fragment>', `mGlow = vec3(0.); mMetal = 0.; mBump = vec3(0.,0.,1.); mRough = .6; vec3 tint = vColor; vec3 col = tint;
      if (vM < 15.5 || vM == 22.) {
        float l = vM == 22. ? vSub : vM; vec4 c = texture(uC, vec3(vUv2, l)); vec3 r = texture(uR, vec3(vUv2, l)).rgb;
        if (l < .5) { float n = noise(vWorld.xz*3.1), n2 = noise(vWorld.xz*.7+9.); c.rgb = mix(c.rgb, texture(uC, vec3(vUv2*.23, l)).rgb, .45) * (.78+.3*n+.22*n2); c.rgb = mix(c.rgb, c.rgb*vec3(1.35,1.12,.62), .35*smoothstep(.45,.9,n2)); }
        else if (vM != 22.) c.rgb *= .88 + .2*noise(vWorld.xy*9.+vWorld.z*7.);                      // weathering
        if (l == 0.) c.rgb *= vec3(.94,1.14,.72); else if (l == 7.) c.rgb *= vec3(1.16,.94,.8); else if (l == 8.) c.rgb *= vec3(.82,.98,1.24); else if (l == 4.) c.rgb *= vec3(1.1,.98,.92); col = c.rgb * tint; mRough = r.b; mBump = vec3(r.rg*2.-1., 1.); mBump.xy *= l == 5. ? .6 : 1.; mMetal = l == 10. ? .35 : 0.;
        if (vM == 22.) { vec2 e = min(vWin.xy, 1.-vWin.xy)*vWin.zw; float k = min(e.x,e.y), w = fwidth(k); float edge = 1.-smoothstep(.014-w,.014+w,k); vec3 kc = texture(uC, vec3(vUv2*.8, 6.)).rgb; col = mix(col, kc*.8, edge); mRough = mix(mRough,.85,edge); }
      } else if (vM == 16.) {                                                                       // a window with a room behind it
        vec2 p = vWin.xy, sz = vWin.zw, e = min(p, 1.-p)*sz; float k = min(e.x,e.y), w = fwidth(k), fr = .0055;
        float bar = sz.x > .062 ? abs(p.x-.5)*sz.x : 1.; if (sz.y > .13) bar = min(bar, abs(p.y-.68)*sz.y); float frame = max(1.-smoothstep(fr-w,fr+w,k), 1.-smoothstep(.002-w*.5,.002+w,bar));
        vec3 v = normalize(vViewPosition), d = vec3(-dot(v,vT), -dot(v,vB), max(.05,dot(v,normalize(vNormal)))), o = vec3((p-.5)*sz, 0.), h = vec3(max(.075,sz.x*.55), max(.07,sz.y*.55), .15);
        vec3 t3 = vec3((sign(d.x)*h.x-o.x)/(abs(d.x)<1e-4?1e-4:d.x), (sign(d.y)*h.y-o.y)/(abs(d.y)<1e-4?1e-4:d.y), h.z/d.z); float t = min(t3.x,min(t3.y,t3.z)); vec3 q = o+d*t;
        float r1 = fract(vRnd*17.3), r2 = fract(vRnd*31.7), r3 = fract(vRnd*57.1); vec3 wall = mix(vec3(.82,.72,.58), mix(vec3(.62,.72,.74), vec3(.86,.6,.5), r2), r1*.7);
        vec3 room = t == t3.y ? (d.y > 0. ? vec3(.9) : vec3(.42,.3,.2)) : wall*(t == t3.z ? 1. : .72); room *= 1.-.45*q.z/h.z;
        if (t == t3.z) { float s = step(abs(q.x+h.x*(r3-.5)), h.x*.38)*step(q.y,-h.y*.15); room = mix(room, vec3(.24,.18,.15)+r2*.2, s); }
        float cur = r3 < .55 ? smoothstep(.27,.3,abs(p.x-.5)) : r3 > .85 ? step(1.-r1*.7,p.y) : 0.; vec3 cloth = mix(vec3(.85,.8,.7), wall, .4)*(.8+.2*sin(p.x*sz.x*900.)); room = mix(room, cloth, cur*.92);
        float on = step(fract(vRnd*7.77), uLit*.66); vec3 lamp = mix(vec3(1.,.6,.27), vec3(1.,.78,.52), r1);
        float shade = smoothstep(0.,.018,(1.-p.y)*sz.y)*.6+.4; room = max(room,0.); mGlow = (room*.13*uDay*shade + room*lamp*on*(1.5+.9*r2)*(.55+.45*smoothstep(-h.y,h.y,q.y)))*(1.-frame);
        col = mix(vec3(.3,.36,.4), tint, frame); mRough = mix(.05,.5,frame); mMetal = mix(.55,0.,frame); mBump.xy = (vec2(noise(vWorld.xy*14.+vWorld.z*14.), noise(vWorld.zy*14.+3.))-.5)*.035*(1.-frame);
      } else if (vM == 17.) { col = tint*.6; mGlow = tint*(uLit*6.+.02); mRough = .3; }
      else if (vM == 19.) { mMetal = .75; mRough = .34; }
      else if (vM == 20.) { vec2 w = texture(uWave, vWorld.xz*1.3+uT*.012).xy+texture(uWave, vWorld.zx*2.1-uT*.016).xy-1.; col = tint*.35; mRough = .06; mMetal = .1; mBump.xy = w*.14; }
      else mRough = .5;
      diffuseColor.rgb = col;`)
      // Glass and ponds near you reflect what is really across the street
      .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
      if (uRays > .5 && (vM == 16. || vM == 20.) && distance(cameraPosition, vWorld) < 9.) { vec3 wn = inverseTransformDirection(normal, viewMatrix), d = reflect(normalize(vWorld-cameraPosition), wn); vec4 hit = follow(vWorld+wn*.012, d); radiance = mix(radiance, hit.rgb*(vM == 16. ? .8 : 1.), hit.a*.9); }`)
      .replace('#include <aomap_fragment>', AMBIENT('vWorld.xz+normalize(vWn).xz*.07', 'exp(-max(0., vWorld.y-hillAt(length(vWorld.xz))-.05)*4.5)')));
  };

  // ---- Leaves: cut-out cards whose normals point away from the crown, so light wraps round them
  const leaf = new THREE.MeshStandardMaterial({ vertexColors: true, map: tex.leaves, alphaTest: .42, side: THREE.DoubleSide, roughness: .72 });
  leaf.onBeforeCompile = s => {
    use(s, 'uT', 'uLit', 'uSunDir', 'uSunCol');
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT; varying vec3 vWn;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
      { vec3 c = vec3(0.);
        #ifdef USE_INSTANCING
        c = instanceMatrix[3].xyz;
        #endif
        float k = position.y*position.y*.5; transformed.x += k*.045*sin(uT*1.4+c.x*2.+position.z*5.)+.0025*sin(uT*4.3+position.x*40.+c.z*9.); transformed.z += k*.03*sin(uT*1.1+c.z*2.+position.x*5.); }`)
      .replace('#include <project_vertex>', `#include <project_vertex>
      vWn = normal;
      #ifdef USE_INSTANCING
      vWn = mat3(instanceMatrix)*normal;
      #endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uLit; uniform vec3 uSunDir, uSunCol; varying vec3 vWn;')
      .replace('#include <map_fragment>', `vec4 lt = texture2D(map, vMapUv); vec2 tx = vMapUv*1024.; float lod = max(0.,.5*log2(max(dot(dFdx(tx),dFdx(tx)),dot(dFdy(tx),dFdy(tx))))); lt.a *= 1.+min(lod,5.)*.24; diffuseColor *= vec4(lt.rgb*1.35, lt.a);`)
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb*uSunCol*(.05+.2*max(0.,dot(normalize(vWn),-uSunDir)))*(1.-uLit*.8);');
  };

  // ---- Ground: grass, streets, paths and beach are worked out per pixel, so edges stay sharp at any distance
  const land = new THREE.MeshStandardMaterial();
  land.onBeforeCompile = s => {
    use(s, 'uC', 'uR', 'uLit', 'uDay', 'uT', 'uCoast', ...LIT);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP, vT, vB;').replace('#include <project_vertex>', '#include <project_vertex>\nvP = transformed; vT = mat3(viewMatrix)*vec3(1.,0.,0.); vB = mat3(viewMatrix)*vec3(0.,0.,-1.);');
    s.fragmentShader = FINISH(s.fragmentShader.replace('#include <common>', `#include <common>\n${HEAD}\n${SHORE}\n${TRACE}\nvarying vec3 vP, vT, vB;
      float line(float d, float w){ float f = fwidth(d); return 1.-smoothstep(w-f,w+f,abs(d)); }
      void lay(float l, vec2 uv, float k, inout vec3 c, inout vec3 r){ if (k > .002) { c = mix(c, texture(uC, vec3(uv,l)).rgb, k); r = mix(r, texture(uR, vec3(uv,l)).rgb, k); } }`)
      .replace('#include <color_fragment>', `mGlow = vec3(0.); mMetal = 0.; vec2 p = vP.xz; float r = length(p), a = atan(p.x,-p.y), sh = shore(a), d = r-sh; vec2 q = vec2(p.x,-p.y);
      float aw = mod(a+${(WEDGE / 2).toFixed(6)}, ${WEDGE.toFixed(6)})-${(WEDGE / 2).toFixed(6)}, lat = r*sin(aw), along = r*cos(aw), aa = fwidth(r)+fwidth(lat)*.5;
      float ring = min(min(abs(r-${ROADS[0]}),abs(r-${ROADS[1]})),abs(r-${ROADS[2]}))-${ROAD}, av = max(abs(lat)-${ROAD}, max(${ROADS[0]}-r, d+.3)), road = min(ring,av);
      float path = abs(d+.33)-.075, n1 = noise(p*2.3), n2 = noise(p*.55+4.), n3 = noise(p*13.);
      vec3 c = mix(texture(uC, vec3(q*6.,0.)).rgb, texture(uC, vec3(q*1.37,0.)).rgb, .45)*(.76+.3*n1+.26*n2), rl = texture(uR, vec3(q*6.,0.)).rgb; c = mix(c, c*vec3(1.4,1.14,.6), .4*smoothstep(.45,.9,n2))*vec3(.94,1.14,.72);
      lay(1., q*1.6, smoothstep(-.03,.05,d+(n3-.5)*.16+(n1-.5)*.12+.02), c, rl);
      float paved = 1.-smoothstep(-aa,aa,min(road-${(WALK - ROAD).toFixed(2)}, path)); if (d > -.2) paved *= smoothstep(-.18,-.22,d); lay(3., vec2(a*r,r)*9., paved, c, rl);
      lay(15., q*7., 1.-smoothstep(3.55-aa,3.55+aa,r), c, rl); float sq = min(abs(r-1.9),abs(r-3.2)); c *= 1.-.32*(1.-smoothstep(.02,.02+aa,sq))*step(r,3.5);
      float curb = (1.-smoothstep(.011,.011+aa,abs(road-.008))); c = mix(c, vec3(.55), curb*.6*step(d,-.2));
      float asp = 1.-smoothstep(-aa,aa,road); lay(2., q*5., asp, c, rl); c *= mix(vec3(1.), vec3(1.5,1.43,1.34)*(.86+.3*noise(p*5.)*noise(p*1.7)), asp);
      float mk = 0.; if (asp > .01) { float arc = a*r; bool onAv = av < ring; float inX = smoothstep(.0,.02,max(av,ring)); float wear = .55+.45*n3;
        if (onAv) { mk = line(lat,.0035)*step(fract(along*2.6),.5)*inX; mk = max(mk, line(abs(lat)-${(ROAD - .014).toFixed(3)},.002)*inX); float cw = step(.03,ring)*step(ring,.085)*step(abs(lat),.125); mk = max(mk, cw*step(fract(lat*22.),.5)); }
        else { float rc = r-(r<6.?${ROADS[0]}:r<10.?${ROADS[1]}:${ROADS[2]}); mk = line(rc,.0035)*step(fract(arc*2.6),.5)*inX; mk = max(mk, line(abs(rc)-${(ROAD - .014).toFixed(3)},.002)*inX); } c = mix(c, vec3(.8,.79,.74), mk*wear*asp); }
      float wet = smoothstep(.05,-.005,vP.y+(.012*sin(uT*.7+n1*5.))); c *= mix(1.,.52,wet*step(-.1,d)); rl.b = mix(rl.b,.18,wet*step(-.1,d)); c = mix(c, c*vec3(.55,.9,.85), smoothstep(.0,-.25,vP.y));
      float k = floor((along-4.45)/${LAMP_GAP}+.5), side = mod(k,2.) < .5 ? .19 : -.19; vec2 lp = vec2(along-4.45-k*${LAMP_GAP}, lat-side); float pool = exp(-dot(lp,lp)*22.)*step(3.9,along)*step(d,-.4);
      float rr = r<6.?${ROADS[0]}:r<10.?${ROADS[1]}:${ROADS[2]}, cnt = floor(6.2831853*rr/${LAMP_GAP}+.5), ka = 6.2831853/cnt, da = (mod(a+ka*.5,ka)-ka*.5)*rr; pool = max(pool, exp(-(da*da+(r-rr+.19)*(r-rr+.19))*22.)); pool = max(pool,.5*exp(-pow(r-2.6,2.)*2.));
      mGlow = c*vec3(1.,.6,.28)*pool*uLit*1.5; diffuseColor.rgb = c; mRough = clamp(rl.b,.12,1.); mBump = vec3((rl.rg*2.-1.)*(1.-mk), 1.);`).replace('#include <aomap_fragment>', AMBIENT('vP.xz', 'smoothstep(-.1,.03,vP.y)')));
  };

  // ---- Sea
  const sea = new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false,
    vertexShader: 'varying vec3 w; void main(){ w = position; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }',
    fragmentShader: `precision highp float; varying vec3 w; uniform sampler2D uWave; uniform float uT, uLit, uHaze; uniform vec3 uDeep, uShallow; ${NOISE}\n${SHORE}\n${SKY}\n${TRACE}
      void main(){
        vec2 p = w.xz; float r = length(p), d = r-shore(atan(p.x,-p.y))-.95, dist = length(cameraPosition-w); vec3 V = (cameraPosition-w)/dist;
        vec3 a = texture2D(uWave,p*.06+uT*vec2(.0021,.0013)).xyz-.5, b = texture2D(uWave,p.yx*.21-uT*vec2(.0052,.0031)).xyz-.5, c = texture2D(uWave,p*.83+uT*vec2(.011,-.014)).xyz-.5;
        float calm = smoothstep(-.2,5.,d)*.7+.3; vec2 s = (a.xy*.75+b.xy*.6+c.xy*.45*smoothstep(60.,6.,dist))*calm; vec3 N = normalize(vec3(-s.x*.34,1.,s.y*.34));
        float f = .02+.98*pow(1.-max(dot(N,V),0.),5.); f = min(f,.85); vec3 R = reflect(-V,N); R.y = abs(R.y)+.015; vec3 sky = skyAt(normalize(R),2.5);
        if (uRays > .5 && d < 8.) { vec3 T = reflect(-V,normalize(vec3(-s.x*.09,1.,s.y*.09))); T.y = max(T.y,.03); vec4 hit = follow(vec3(p.x,.012,p.y),T); sky = mix(sky,hit.rgb,hit.a); f = mix(f,min(.8,f*1.5+.16),hit.a); }
        float deep = 1.-exp(-max(d,0.)*.42); float patchy = noise(p*.33)*.5+noise(p*.9+7.)*.5; vec3 body = mix(uShallow,uDeep,clamp(deep+(patchy-.5)*.28*deep*(1.-deep)*4.,0.,1.));
        float sunUp = clamp(dot(N,uSunDir),0.,1.); body *= .55+.6*sunUp; body += uShallow*.12*max(0.,a.z+b.z)*(1.-deep*.6);
        vec3 H = normalize(V+uSunDir); float spec = pow(max(dot(N,H),0.),mix(260.,900.,smoothstep(80.,8.,dist))); vec3 col = mix(body,sky,f)+uSunCol*spec*(.5+3.*f);
        float lap = d+.1*sin(uT*.55+noise(p*.6)*6.)+(b.z+c.z)*.22, chop = smoothstep(.36,.5,a.z*.7+b.z*.7)*smoothstep(3.,9.,d)*smoothstep(90.,30.,dist), tx = d < 3.4 || chop > 0. ? noise(p*7.+a.xy*9.)*.6+noise(p*19.-uT*.15)*.4 : 0., foam = smoothstep(.17,-.02,lap)*smoothstep(-.6,-.02,lap)*(.35+.9*tx);
        if (d < 3.4) for (int i = 0; i < 2; i++) { float ph = fract(uT*.045+float(i)*.5), at = mix(2.3,.12,ph), br = noise(p*.7+float(i)*31.); foam += smoothstep(.13,.0,abs(d-at-(br-.5)*.9))*smoothstep(.35,.75,br)*smoothstep(.3,.62,tx)*sin(ph*3.14159)*.75; }
        foam += chop*smoothstep(.45,.8,tx)*.35;
        col = mix(col, vec3(.92,.96,.97)*(uSunCol*.22+skyAt(vec3(0.,1.,0.),6.)*.75+.02), clamp(foam,0.,.95));
        float h = 1.-exp(-pow(dist*uHaze,2.)); vec3 hz = skyAt(normalize(vec3(-V.x,.012,-V.z)),3.); col = mix(col,hz,h);
        gl_FragColor = vec4(col, clamp(mix(smoothstep(-.12,1.1,d)*.62+.3,1.,smoothstep(.7,2.6,d))+foam,0.,1.)*smoothstep(-.32,-.06,lap));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const dome = new THREE.ShaderMaterial({
    uniforms: u, side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 d; void main(){ d = position; vec4 q = projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position = q.xyww; }',
    fragmentShader: `varying vec3 d; ${SKY}\nvoid main(){ vec3 n = normalize(d); vec3 c = skyAt(vec3(n.x,max(n.y,.004),n.z),0.); float s = max(dot(n,uSunDir),0.); c += uSunCol*(pow(s,2600.)*4.+pow(s,60.)*.05); gl_FragColor = vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
  });
  // What surfaces reflect: the same sky, over a dull sea-green floor
  const around = new THREE.ShaderMaterial({ uniforms: u, side: THREE.BackSide, depthWrite: false, toneMapped: false, vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: `varying vec3 d; ${SKY}\nvoid main(){ vec3 n = normalize(d); vec3 c = skyAt(vec3(n.x,abs(n.y)*.98+.02,n.z),1.); c = mix(c, c*vec3(.34,.36,.28), smoothstep(.02,-.08,n.y)); gl_FragColor = vec4(c,1.); }` });
  return { u, solid, leaf, land, sea, dome, around };
}
