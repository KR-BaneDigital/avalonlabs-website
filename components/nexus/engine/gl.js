// Avalon Nexus light engine: the three.js light: filaments, dust, core, auras, rays, bloom.
// Plain JavaScript on purpose. It is the same code that renders the Avalon Nexus films, so the
// homepage and the films stay frame-for-frame alike. See README.md in this folder before editing.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { W, H, F, rng, TAU, bez } from './util.js';

const NOISE = `
vec3 m289(vec3 x){return x-floor(x*(1./289.))*289.;}vec2 m289(vec2 x){return x-floor(x*(1./289.))*289.;}
vec3 perm(vec3 x){return m289(((x*34.)+1.)*x);}
float sn(vec2 v){const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);
vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);
vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=m289(i);
vec3 p=perm(perm(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));
vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m=m*m;m=m*m;
vec3 x=2.*fract(p*C.www)-1.;vec3 h=abs(x)-.5;vec3 ox=floor(x+.5);vec3 a0=x-ox;
m*=1.79284291400159-.85373472095314*(a0*a0+h*h);
vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.*dot(m,g);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*sn(p);p=p*2.02+vec2(17.3,9.1);a*=.5;}return s;}`;

export function makeGL(canvas, END) {
  THREE.ColorManagement.enabled = false;
  const r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, preserveDrawingBuffer: true });
  r.outputColorSpace = THREE.LinearSRGBColorSpace;
  r.setPixelRatio(1); r.setSize(W, H, false);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(2 * Math.atan(H / 2 / F) * 180 / Math.PI, W / H, 20, 40000);

  // ---------- background ----------
  const bgM = new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false,
    uniforms: { par: { value: new THREE.Vector2() }, core: { value: new THREE.Vector2(.5, .5) }, ce: { value: 1 }, dim: { value: 1 }, lp: { value: new THREE.Vector2(1, 0) }, neb: { value: 1 }, rays: { value: .2 } },
    vertexShader: `varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,1.,1.);}`,
    fragmentShader: `uniform vec2 par,core,lp;uniform float ce,dim,neb,rays;varying vec2 vUv;${NOISE}
void main(){vec2 p=(vUv-.5)*vec2(1.7778,1.);
vec3 base=mix(vec3(.010,.013,.030),vec3(.018,.026,.058),smoothstep(-.7,.7,p.y));
vec2 q=p*1.15+par+lp*.22;float n1=fbm(q);float n2=fbm(q*1.6+vec2(5.2,1.3)-lp*.3);
vec3 nb=vec3(.04,.40,.33)*smoothstep(.0,.95,n1)*.16+vec3(.24,.15,.60)*smoothstep(.05,.95,n2)*.18;
float d=length((vUv-core)*vec2(1.7778,1.));
vec3 halo=vec3(.10,.55,.46)*exp(-d*3.4)*.30*ce+vec3(.30,.22,.70)*exp(-d*1.5)*.10*ce;
vec2 dv=(vUv-core)*vec2(1.7778,1.);float ang=atan(dv.y,dv.x);vec2 an=vec2(cos(ang),sin(ang));
float r1=sn(an*2.6+lp*.30+vec2(1.7,9.2)),r2=sn(an*6.1-lp*.42+vec2(4.1,2.2)),r3=sn(an*13.+lp*.6+vec2(8.3,5.7));
float ry=pow(clamp(.5+.5*r1,0.,1.),3.)*.75+pow(clamp(.5+.5*r2,0.,1.),4.)*.6+pow(clamp(.5+.5*r3,0.,1.),6.)*.5;
vec3 rc=mix(vec3(.10,.80,.66),vec3(.42,.36,1.),clamp(.5+.5*r2,0.,1.))*ry*(exp(-d*1.25)*.55+exp(-d*4.)*.6)*smoothstep(.0,.07,d)*rays;
vec3 c=base+nb*neb*(.45+.55*exp(-d*1.1))+halo+rc;gl_FragColor=vec4(c*dim,1.);}`
  });
  const bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), bgM); bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

  // ---------- strands ----------
  const NB = 11, NS = 26, NL = 6, K = 14, S = 72;
  const NT = NB * NS + NL * K, NV = NT * S * 2;
  const pos = new Float32Array(NV * 3), prv = new Float32Array(NV * 3), nxt = new Float32Array(NV * 3);
  const aSide = new Float32Array(NV), aU = new Float32Array(NV), aSeed = new Float32Array(NV), aW = new Float32Array(NV), aSpd = new Float32Array(NV), aCol = new Float32Array(NV * 3);
  const aAmp = new Float32Array(NV), aPk = new Float32Array(NV), aPkA = new Float32Array(NV);
  const idx = [];
  const R = rng(7);
  const pal = [[.24, 1., .75], [.10, .83, .77], [.48, .36, 1.], [.62, .50, 1.], [.85, .95, 1.]];
  const pick = () => { const x = R(); return x < .30 ? pal[0] : x < .50 ? pal[1] : x < .76 ? pal[2] : x < .93 ? pal[3] : pal[4]; };
  const rv = (s = 1) => { let x, y, z, l; do { x = R() * 2 - 1; y = R() * 2 - 1; z = R() * 2 - 1; l = x * x + y * y + z * z; } while (l > 1 || l < .01); return [x * s, y * s, z * s]; };
  const bundles = [];
  for (let b = 0; b < NB; b++) {
    const a = (b / NB) * TAU + (R() - .5) * .5, el = (R() - .5) * 1.1;
    const dir = [Math.cos(a) * Math.cos(el) * 1.55, Math.sin(a) * Math.cos(el) * .95, -.22 + R() * 1.1];
    const Rr = 1500 + R() * 1300;
    const tg = [-Math.sin(a), Math.cos(a), (R() - .5)], sw = (R() < .5 ? -1 : 1) * (.35 + R() * .45);
    const a2 = a + (R() - .5) * 2.2, ar = [Math.cos(a2) * 1.3, Math.sin(a2) * .8, (R() - .5)];
    bundles.push({ dir, Rr, tg, sw, ar, ph: R() * TAU, ph2: R() * TAU, spread: 130 + R() * 210 });
  }
  const strands = [];
  let v = 0;
  for (let i = 0; i < NT; i++) {
    const link = i >= NB * NS, col = link ? pal[i % 2 === 0 ? 0 : 1] : pick();
    const st = { link, b: link ? Math.floor((i - NB * NS) / K) : Math.floor(i / NS), off: rv(), ax: rv(), bx: rv(), k1: 3 + R() * 6, k2: 2 + R() * 5, p1: R() * TAU, p2: R() * TAU, n: 1 + Math.floor(R() * 2), m: 1 + Math.floor(R() * 2), wamp: 30 + R() * 70, e: .45 + R() * .55, v0: v };
    strands.push(st);
    const seed = R(), wpx = link ? 1.6 + R() * 1.4 : 1.2 + R() * 1.8, spd = (link ? 5 : 2) + Math.floor(R() * 3);
    for (let j = 0; j < S; j++) for (let e = 0; e < 2; e++) {
      aSide[v] = e * 2 - 1; aU[v] = j / (S - 1); aSeed[v] = seed; aW[v] = wpx; aSpd[v] = spd;
      aCol[v * 3] = col[0]; aCol[v * 3 + 1] = col[1]; aCol[v * 3 + 2] = col[2];
      if (j < S - 1 && e === 0) { idx.push(v, v + 1, v + 2, v + 1, v + 3, v + 2); }
      v++;
    }
  }
  const g = new THREE.BufferGeometry();
  const A = (n, arr, k, dyn) => { const at = new THREE.BufferAttribute(arr, k); if (dyn) at.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, at); return at; };
  const atP = A('position', pos, 3, 1), atV = A('prevP', prv, 3, 1), atN = A('nextP', nxt, 3, 1);
  A('side', aSide, 1); A('u', aU, 1); A('seed', aSeed, 1); A('wpx', aW, 1); A('spd', aSpd, 1); A('col', aCol, 3);
  const atA = A('amp', aAmp, 1, 1), atK = A('pk', aPk, 1, 1), atKA = A('pkAmp', aPkA, 1, 1);
  g.setIndex(idx);
  const sM = new THREE.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { res: { value: new THREE.Vector2(W, H) }, tn: { value: 0 }, gain: { value: 1 }, cut: { value: 0 } },
    vertexShader: `attribute vec3 prevP,nextP,col;attribute float side,u,seed,wpx,amp,pk,pkAmp,spd;uniform vec2 res;
varying float vSide,vU,vSeed,vAmp,vPk,vPkA,vSpd;varying vec3 vCol;
void main(){mat4 m=projectionMatrix*modelViewMatrix;vec4 c=m*vec4(position,1.),a=m*vec4(prevP,1.),b=m*vec4(nextP,1.);
vec2 sa=a.xy/max(a.w,1e-3)*res*.5,sb=b.xy/max(b.w,1e-3)*res*.5;vec2 d=sb-sa;float l=length(d);d=l>1e-4?d/l:vec2(1.,0.);vec2 n=vec2(-d.y,d.x);
if(c.w<60.||a.w<60.||b.w<60.){gl_Position=vec4(3.,3.,3.,1.);return;}
float sc=clamp(${F.toFixed(1)}/max(c.w,1.),.4,2.4);c.xy+=n*side*wpx*sc/(res*.5)*c.w;gl_Position=c;
vSide=side;vU=u;vSeed=seed;vAmp=amp;vPk=pk;vPkA=pkAmp;vSpd=spd;vCol=col;}`,
    fragmentShader: `uniform float tn,gain,cut;varying float vSide,vU,vSeed,vAmp,vPk,vPkA,vSpd;varying vec3 vCol;
void main(){float e=1.-abs(vSide);float pr=e*e*(3.-2.*e);
float fl=fract(vU*1.3-tn*vSpd+vSeed);float pulse=exp(-pow((fl-.5)*5.,2.));
float fi=smoothstep(0.,.2,vU);float hot=smoothstep(.72,1.,vU);
float I=(.24+1.15*pulse)*fi*(1.+hot*.35)*vAmp;
float head=exp(-pow((vU-vPk)/.05,2.))*vPkA;
vec3 c=vCol*I+mix(vCol,vec3(1.),.7)*head*2.4+vec3(1.)*hot*.06*vAmp*fi;
gl_FragColor=vec4(c*pr*gain*(1.-cut*smoothstep(.885,.992,vU)),1.);}`
  });
  const sMesh = new THREE.Mesh(g, sM); sMesh.frustumCulled = false; sMesh.renderOrder = 2; scene.add(sMesh);

  // ---------- dust ----------
  const ND = 9000, dB = new Float32Array(ND * 3), dPh = new Float32Array(ND * 4), dS = new Float32Array(ND), dC = new Float32Array(ND * 3);
  const R2 = rng(99);
  for (let i = 0; i < ND; i++) {
    dB[i * 3] = (R2() * 2 - 1) * 3400; dB[i * 3 + 1] = (R2() * 2 - 1) * 1400; dB[i * 3 + 2] = -1100 + R2() * 3800;
    dPh[i * 4] = R2() * TAU; dPh[i * 4 + 1] = R2() * TAU; dPh[i * 4 + 2] = R2() * TAU; dPh[i * 4 + 3] = 1 + Math.floor(R2() * 2);
    dS[i] = 1.2 + Math.pow(R2(), 3) * 5; const c = R2() < .6 ? pal[0] : R2() < .6 ? pal[2] : pal[4];
    dC[i * 3] = c[0]; dC[i * 3 + 1] = c[1]; dC[i * 3 + 2] = c[2];
  }
  const dg = new THREE.BufferGeometry();
  dg.setAttribute('position', new THREE.BufferAttribute(dB, 3)); dg.setAttribute('ph', new THREE.BufferAttribute(dPh, 4));
  dg.setAttribute('sz', new THREE.BufferAttribute(dS, 1)); dg.setAttribute('col', new THREE.BufferAttribute(dC, 3));
  const dM = new THREE.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { tn: { value: 0 }, gain: { value: 1 } },
    vertexShader: `attribute vec4 ph;attribute float sz;attribute vec3 col;uniform float tn;varying vec3 vC;varying float vA;
void main(){float w=6.2831853*tn*ph.w;vec3 p=position+vec3(sin(w+ph.x),cos(w+ph.y),sin(w+ph.z))*70.;
vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;float sc=${F.toFixed(1)}/max(-mv.z,60.);
float s=sz*sc;gl_PointSize=clamp(s,1.,42.);vA=(.55+.45*sin(w*2.+ph.y))*clamp(3.2/max(s,1.),.05,1.)*smoothstep(60.,260.,-mv.z);vC=col;}`,
    fragmentShader: `uniform float gain;varying vec3 vC;varying float vA;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);float a=smoothstep(1.,.15,r);gl_FragColor=vec4(vC*a*vA*gain*.8,1.);}`
  });
  const dust = new THREE.Points(dg, dM); dust.frustumCulled = false; dust.renderOrder = 1; scene.add(dust);

  // ---------- core ----------
  const cM = new THREE.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { e: { value: 1 }, sz: { value: 1100 }, st: { value: 1 } },
    vertexShader: `uniform float sz;varying vec2 vP;void main(){vP=position.xy;vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.);mv.xy+=position.xy*sz;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `uniform float e,st;varying vec2 vP;void main(){float r=length(vP);
float gl=exp(-r*r*900.)*2.6+exp(-r*26.)*.9+exp(-r*8.)*.22+exp(-r*3.)*.05;
float s1=exp(-pow(vP.y*85.,2.))*exp(-abs(vP.x)*2.6)*.85+exp(-pow(vP.y*300.,2.))*exp(-abs(vP.x)*1.3)*.7;
float fade=smoothstep(1.,.7,r);
vec3 c=mix(vec3(.25,1.,.78),vec3(1.),smoothstep(0.,.7,gl))*gl+vec3(.5,.82,1.)*s1*st;gl_FragColor=vec4(c*e*fade,1.);}`
  });
  const core = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), cM); core.frustumCulled = false; core.renderOrder = 3; scene.add(core);

  // ---------- panel auras ----------
  const auras = [0, 1, 2].map(() => {
    const m = new THREE.ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
      uniforms: { e: { value: 0 }, hs: { value: new THREE.Vector2(100, 100) }, qd: { value: new THREE.Vector2(300, 300) }, rad: { value: 20 } },
      vertexShader: `varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform float e,rad;uniform vec2 hs,qd;varying vec2 vP;void main(){vec2 p=vP*qd;vec2 q=abs(p)-(hs-rad);float dd=length(max(q,0.))+min(max(q.x,q.y),0.)-rad;
float g=dd>0.?exp(-dd/80.)*.85+exp(-dd/22.)*.85:.34;float edge=smoothstep(1.,.6,max(abs(vP.x),abs(vP.y)));
vec3 col=mix(vec3(.20,1.,.74),vec3(.46,.36,1.),smoothstep(-.9,.9,vP.x*.7-vP.y*.6));gl_FragColor=vec4(col*g*e*edge,1.);}`
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); mesh.frustumCulled = false; mesh.renderOrder = 0; mesh.visible = false; scene.add(mesh); return mesh;
  });

  // ---------- post ----------
  const comp = new EffectComposer(r, new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType }));
  comp.setSize(W, H);
  comp.addPass(new RenderPass(scene, cam));
  const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), .7, .5, .22); bloom.highPassUniforms.smoothWidth.value = .5; comp.addPass(bloom);
  const grade = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, fr: { value: 0 }, vig: { value: .42 }, flash: { value: 0 } },
    vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform sampler2D tDiffuse;uniform float fr,vig,flash;varying vec2 vUv;
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;vec2 q=vUv-.5;c*=1.-vig*smoothstep(.22,.92,length(q*vec2(1.15,1.)));
c+=flash*vec3(.8,1.,.95);c=1.-exp(-c*1.2);float n=hs(gl_FragCoord.xy+fr*17.)+hs(gl_FragCoord.xy*1.7+fr*31.)-1.;c+=n*(1.6/255.);gl_FragColor=vec4(c,1.);}`
  });
  comp.addPass(grade);

  const tmp = [0, 0, 0], tmpA = [0, 0, 0], tmpB = [0, 0, 0];
  const put = (arr, vi, p) => { arr[vi * 3] = p[0]; arr[vi * 3 + 1] = -p[1]; arr[vi * 3 + 2] = -p[2]; };
  const pts = new Float32Array(S * 3);

  function render(t, c, st) {
    const tn = t / END, C = [st.core.x, st.core.y, st.core.z];
    cam.position.set(c.x, -c.y, -c.z); cam.updateMatrixWorld();
    const links = st.links || [];
    for (let i = 0; i < NT; i++) {
      const s = strands[i];
      let amp = 0, pk = -1, pkA = 0;
      if (!s.link) {
        const b = bundles[s.b], w1 = Math.sin(TAU * tn + b.ph), w2 = Math.cos(TAU * tn + b.ph2);
        const S0 = [C[0] + b.dir[0] * b.Rr, C[1] + b.dir[1] * b.Rr, C[2] + b.dir[2] * b.Rr];
        const k = b.Rr * b.sw;
        tmpA[0] = S0[0] - b.dir[0] * b.Rr * .3 + b.tg[0] * k + w1 * 60; tmpA[1] = S0[1] - b.dir[1] * b.Rr * .3 + b.tg[1] * k + w2 * 50; tmpA[2] = S0[2] - b.dir[2] * b.Rr * .3 + b.tg[2] * k * .5;
        tmpB[0] = C[0] + b.ar[0] * b.Rr * .28 + w2 * 40; tmpB[1] = C[1] + b.ar[1] * b.Rr * .28 + w1 * 40; tmpB[2] = C[2] + b.ar[2] * b.Rr * .2;
        for (let j = 0; j < S; j++) {
          const u = j / (S - 1), tp = Math.pow(1 - u, .85);
          bez(S0, tmpA, tmpB, C, u, tmp);
          const wv = Math.sin(u * s.k1 + s.p1 + TAU * s.n * tn) * s.wamp * tp * (.35 + u), wv2 = Math.cos(u * s.k2 + s.p2 - TAU * s.m * tn) * s.wamp * tp * (.35 + u);
          pts[j * 3] = tmp[0] + s.off[0] * b.spread * tp + s.ax[0] * wv + s.bx[0] * wv2;
          pts[j * 3 + 1] = tmp[1] + s.off[1] * b.spread * tp + s.ax[1] * wv + s.bx[1] * wv2;
          pts[j * 3 + 2] = tmp[2] + s.off[2] * b.spread * tp + s.ax[2] * wv + s.bx[2] * wv2;
        }
        amp = s.e * (st.amb == null ? 1 : st.amb);
      } else {
        const L = links[s.b];
        if (L && L.e > .001) {
          const a = L.a, b = L.b, dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], len = Math.hypot(dx, dy, dz) || 1, bend = L.bend == null ? .22 : L.bend;
          tmpA[0] = a[0] + dx * .3 - dy * bend; tmpA[1] = a[1] + dy * .3 + dx * bend; tmpA[2] = a[2] + dz * .15 - len * .12;
          tmpB[0] = a[0] + dx * .72 - dy * bend * .5; tmpB[1] = a[1] + dy * .72 + dx * bend * .5; tmpB[2] = a[2] + dz * .8 - len * .05;
          for (let j = 0; j < S; j++) {
            const u = j / (S - 1), bu = Math.sin(Math.PI * u);
            bez(a, tmpA, tmpB, b, u, tmp);
            const wv = Math.sin(u * s.k1 + s.p1 + TAU * s.n * 2 * tn) * 7 * bu, sp = (L.spread || 20) * bu;
            pts[j * 3] = tmp[0] + s.off[0] * sp + s.ax[0] * wv; pts[j * 3 + 1] = tmp[1] + s.off[1] * sp + s.ax[1] * wv; pts[j * 3 + 2] = tmp[2] + s.off[2] * sp * .6;
          }
          amp = L.e * (.6 + .4 * s.e) * 1.5; pk = L.pk == null ? -1 : L.pk; pkA = L.pkA || 0;
        } else { for (let j = 0; j < S * 3; j++) pts[j] = 0; }
      }
      let vi = s.v0;
      for (let j = 0; j < S; j++) {
        const jp = Math.max(0, j - 1) * 3, jn = Math.min(S - 1, j + 1) * 3, jc = j * 3;
        for (let e = 0; e < 2; e++) {
          pos[vi * 3] = pts[jc]; pos[vi * 3 + 1] = -pts[jc + 1]; pos[vi * 3 + 2] = -pts[jc + 2];
          prv[vi * 3] = pts[jp]; prv[vi * 3 + 1] = -pts[jp + 1]; prv[vi * 3 + 2] = -pts[jp + 2];
          nxt[vi * 3] = pts[jn]; nxt[vi * 3 + 1] = -pts[jn + 1]; nxt[vi * 3 + 2] = -pts[jn + 2];
          aAmp[vi] = amp; aPk[vi] = pk; aPkA[vi] = pkA; vi++;
        }
      }
    }
    atP.needsUpdate = atV.needsUpdate = atN.needsUpdate = atA.needsUpdate = atK.needsUpdate = atKA.needsUpdate = true;
    sM.uniforms.tn.value = tn; sM.uniforms.gain.value = st.sgain == null ? 1 : st.sgain; sM.uniforms.cut.value = st.cut || 0;
    dM.uniforms.tn.value = tn; dM.uniforms.gain.value = st.dgain == null ? 1 : st.dgain;
    core.position.set(C[0], -C[1], -C[2]);
    const fl = 1 + .05 * Math.sin(TAU * 3 * tn) + .03 * Math.sin(TAU * 7 * tn + 1.3);
    cM.uniforms.e.value = st.core.e * fl; cM.uniforms.sz.value = st.core.sz || 1100; cM.uniforms.st.value = st.core.streak == null ? 1 : st.core.streak;
    const sc = F / (C[2] - c.z);
    bgM.uniforms.core.value.set((W / 2 + (C[0] - c.x) * sc) / W, 1 - (H / 2 + (C[1] - c.y) * sc) / H);
    bgM.uniforms.ce.value = st.core.e; bgM.uniforms.dim.value = st.dim == null ? 1 : st.dim; bgM.uniforms.neb.value = st.neb == null ? 1 : st.neb;
    bgM.uniforms.par.value.set(c.x * .00016, -c.y * .00016);
    bgM.uniforms.lp.value.set(Math.cos(TAU * tn), Math.sin(TAU * tn));
    bgM.uniforms.rays.value = st.rays == null ? .2 : st.rays;
    const au = st.auras || [];
    auras.forEach((m, i) => { const a = au[i]; if (!a || a.e <= .001 || a.w < 2) { m.visible = false; return; } m.visible = true; const mg = 270, qx = a.w * .5 + mg, qy = a.h * .5 + mg;
      m.position.set(a.x, -a.y, -(a.z + 2)); m.scale.set(qx, qy, 1); m.material.uniforms.e.value = a.e; m.material.uniforms.hs.value.set(a.w * .5, a.h * .5); m.material.uniforms.qd.value.set(qx, qy); m.material.uniforms.rad.value = Math.min(a.rad || 20, a.w * .5, a.h * .5); });
    bloom.strength = st.bloom == null ? .7 : st.bloom;
    grade.uniforms.fr.value = 0; grade.uniforms.flash.value = st.flash || 0; grade.uniforms.vig.value = st.vig == null ? .42 : st.vig;
    comp.render();
  }
  return { render, r, dbg: { pos, aAmp, prv, nxt, strands, bundles } };
}
