// Avalon Nexus light engine: the hero scene and the 2D light effects (sparks, comets, glows).
// Plain JavaScript on purpose. It is the same code that renders the Avalon Nexus films, so the
// homepage and the films stay frame-for-frame alike. See README.md in this folder before editing.
import { makeGL } from './gl.js';
import { W, H, F, cl, lerp, seg, eio, eio5, eo, ei, TAU, kf, proj, h } from './util.js';
import { buildSite, buildPortal, buildPhone } from './ui.js';

// On the website the stage always runs in homepage mode: the page supplies the words, the stage supplies the light.
// The stage's elements are bound when a scene boots, so the page can mount, unmount and mount again.
let stage, world, fx, fxb, glCanvas;
export function bind(root) {
  stage = root.querySelector('#stage'); world = root.querySelector('#world'); glCanvas = root.querySelector('#gl');
  fx = root.querySelector('#fx').getContext('2d'); fxb = root.querySelector('#fxb').getContext('2d');
}
const lin = x => x;
const pulse = (t, t0, up, dn) => t < t0 ? 0 : t < t0 + up ? (t - t0) / up : Math.max(0, 1 - (t - t0 - up) / dn);
const camFor = (P, s, sx = W / 2, sy = H / 2) => ({ x: P[0] - (sx - W / 2) / s, y: P[1] - (sy - H / 2) / s, z: P[2] - F / s });
const MINT = '61,255,192', WHITE = '255,255,255', EMBER = '255,180,84', GOLD = '255,222,160';
const R01 = (i, s) => { const x = Math.sin(i * 127.1 + s * 311.7 + 1.3) * 43758.5453; return x - Math.floor(x); };

// =====================================================================================
// 2D light effects (pure functions of time)
// =====================================================================================
function clearFx(c) { c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, W, H); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round'; }
function glow(c, x, y, r, a, col = MINT) {
  if (a <= .003 || r <= .5) return; a = Math.min(1, a); const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(.12, `rgba(${col},${a * .8})`); g.addColorStop(.45, `rgba(${col},${a * .22})`); g.addColorStop(1, `rgba(${col},0)`);
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
}
function streak(c, x, y, len, th, a, col = WHITE) {
  if (a <= .003) return; a = Math.min(1, a); c.save(); c.translate(x, y); c.scale(len / th, 1);
  const g = c.createRadialGradient(0, 0, 0, 0, 0, th); g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(.3, `rgba(${col},${a * .5})`); g.addColorStop(1, `rgba(${col},0)`);
  c.fillStyle = g; c.fillRect(-th, -th, th * 2, th * 2); c.restore();
}
// streak sparks thrown from a point, slowed by drag, pulled down a little, cooling to embers
function burst(c, age, ox, oy, o = {}) {
  const n = o.n || 40, spd = o.spd || 600, life = o.life || .7, k = o.k || 3.2, grav = o.grav == null ? 380 : o.grav, cols = o.cols || [WHITE, MINT, GOLD], w = o.w || 2.2, seed = o.seed || 1, r0 = o.r0 || 0, stag = o.stag || 0, tl = o.tl || 1;
  if (age < 0 || age > life + stag + .05) return;
  if (!o.noflash) { const f = Math.max(0, 1 - age / .24); glow(c, ox, oy, (o.fr || 120) * (.55 + .9 * age / .24), f * f * (o.fa == null ? .9 : o.fa), o.fc || MINT); }
  for (let i = 0; i < n; i++) {
    const a0 = o.fan ? o.fan[0] + (R01(i, seed) - .5) * o.fan[1] : R01(i, seed) * TAU, v = spd * (.3 + .7 * R01(i, seed + 1)), L = life * (.45 + .55 * R01(i, seed + 2)), ta = age - stag * R01(i, seed + 3);
    if (ta <= 0 || ta >= L) continue;
    const dx = Math.cos(a0), dy = Math.sin(a0), p = ta / L, tb = Math.max(0, ta - (.035 + .03 * R01(i, seed + 4)) * tl);
    const d1 = v / k * (1 - Math.exp(-k * ta)), d0 = v / k * (1 - Math.exp(-k * tb));
    const x1 = ox + dx * (r0 + d1), y1 = oy + dy * (r0 + d1) + grav * ta * ta * .5, x0 = ox + dx * (r0 + d0), y0 = oy + dy * (r0 + d0) + grav * tb * tb * .5;
    const al = Math.pow(1 - p, 1.4), col = cols[Math.floor(R01(i, seed + 5) * cols.length) % cols.length], lw = w * (.6 + .7 * R01(i, seed + 6)) * (1 - .5 * p);
    c.strokeStyle = `rgba(${col},${al * .55})`; c.lineWidth = lw * 2.4; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
    c.strokeStyle = `rgba(255,255,255,${al * .95})`; c.lineWidth = lw * .8; c.beginPath(); c.moveTo(x0 + (x1 - x0) * .35, y0 + (y1 - y0) * .35); c.lineTo(x1, y1); c.stroke();
  }
}
const b2 = (P, u) => { const v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u; return [P[0][0] * a + P[1][0] * b + P[2][0] * c + P[3][0] * d, P[0][1] * a + P[1][1] * b + P[2][1] * c + P[3][1] * d]; };
const arc = (p0, p3, d1, d2) => [p0, [p0[0] + d1[0], p0[1] + d1[1]], [p3[0] + d2[0], p3[1] + d2[1]], p3];
// a comet: bright head, soft tail that drains after arrival, sparks shed along the way
function comet(c, t, t0, t1, P, o = {}) {
  const col = o.col || MINT, sc = o.sc || 1, seed = o.seed || 3, N = 96, dt = .0027;
  if (t < t0 || t > t1 + .75) return;
  const U = tt => Math.pow(seg(tt, t0, t1), 1.7);
  if (t <= t1 + N * dt) {
    let prev = null; c.lineCap = 'butt';
    for (let i = N; i >= 0; i--) {
      const tt = t - i * dt; if (tt < t0) continue; const p = b2(P, U(tt)), kk = 1 - i / (N + 1);
      glow(c, p[0], p[1], (5 + 13 * kk) * sc, .15 * kk * kk, col);
      if (prev) { c.strokeStyle = `rgba(255,255,255,${.9 * kk})`; c.lineWidth = (.6 + 2.8 * kk) * sc; c.beginPath(); c.moveTo(prev[0], prev[1]); c.lineTo(p[0], p[1]); c.stroke(); }
      prev = p;
    }
    c.lineCap = 'round';
    if (t <= t1) { const hd = b2(P, U(t)); glow(c, hd[0], hd[1], 76 * sc, .95, col); glow(c, hd[0], hd[1], 20 * sc, 1, WHITE); streak(c, hd[0], hd[1], 170 * sc, 7 * sc, .7, col); }
  }
  const M = o.shed == null ? 16 : o.shed;
  for (let j = 0; j < M; j++) {
    const tb = t0 + (j + R01(j, seed)) / M * (t1 - t0), ta = t - tb, L = .3 + .38 * R01(j, seed + 1); if (ta <= 0 || ta >= L) continue;
    const u = U(tb), p = b2(P, u), q = b2(P, Math.min(1, u + .01)), tx = q[0] - p[0], ty = q[1] - p[1], tl = Math.hypot(tx, ty) || 1;
    const sd = R01(j, seed + 2) < .5 ? -1 : 1, v = 60 + 140 * R01(j, seed + 3), d = v / 4 * (1 - Math.exp(-4 * ta));
    const x = p[0] - ty / tl * sd * d - tx / tl * 18 * ta, y = p[1] + tx / tl * sd * d + 280 * ta * ta * .5, al = Math.pow(1 - ta / L, 1.3);
    glow(c, x, y, (5 + 5 * R01(j, seed + 4)) * sc, al * .9, R01(j, seed + 5) < .65 ? GOLD : col);
  }
}

// place a panel; k = presence (1 = in place, 0 = folded into the core at screen point cs)
function place(pn, P, cam, k = 1, cs) {
  const s0 = F / (P[2] - cam.z), x0 = W / 2 + (P[0] - cam.x) * s0, y0 = H / 2 + (P[1] - cam.y) * s0;
  if (k <= .002) { pn.el.style.visibility = 'hidden'; pn.k = 0; pn.scr = [cs ? cs[0] : x0, cs ? cs[1] : y0, 0, cs ? cs[0] : x0, cs ? cs[1] : y0]; return pn.scr; }
  const s = s0 * k, x = cs ? lerp(cs[0], x0, k) : x0, y = cs ? lerp(cs[1], y0, k) : y0;
  pn.el.style.visibility = 'visible';
  pn.el.style.transform = `translate(${x - pn.w * s / 2}px,${y - pn.h * s / 2}px) scale(${s})`; pn.el.style.zIndex = Math.round(2000 - P[2]);
  pn.lt.style.opacity = cl(1 - (k - .22) / .62);
  pn.scr = [x - pn.w * s / 2, y - pn.h * s / 2, s, x, y]; pn.k = k; return pn.scr;
}
const at = (pn, L) => [pn.scr[0] + L[0] * pn.scr[2], pn.scr[1] + L[1] * pn.scr[2]];

const CORE = [0, -330, 500];
const scenes = {};

// =====================================================================================
// HERO LOOP (16 s, seamless): everything passes through the core
// =====================================================================================
scenes.hero = (X = {}) => {
  const END = 16, SY = 540, els = [], lay = X.layout; let SX = 1320, ZM = 1;
  const gl = X.gl || makeGL(glCanvas, END);
  const site = buildSite(), portal = buildPortal(), phone = buildPhone();
  [site, portal, phone].forEach(p => { world.appendChild(p.el); els.push(p.el); });
  const sA = site.measure(), pA = portal.measure(), fA = phone.measure();
  const labs = ['WEBSITE + CUSTOM WIDGET', 'ALL-IN-ONE PORTAL', 'PATIENT PHONE'].map(x => { const e = h(`<div class="lab"><i></i>${x}</div>`); world.appendChild(e); e.style.zIndex = 5000; els.push(e); return e; });
  const scrim = h('<div class="scrim"></div>'); scrim.style.zIndex = 6; stage.appendChild(scrim); els.push(scrim);
  const slotY = (hgt, s, peek) => { const sc = F / (CORE[2] + F / s); return (CORE[1] * sc + peek) / s + hgt / 2; };
  let S1, S2; const S3 = [0, -15, 0], setZ = z => { ZM = z; S1 = [0, slotY(580, 1.09 * z, 18), 0]; S2 = [0, slotY(600, 1.055 * z, 18), 0]; }; setZ(1);
  const az = v => [v[0] * ZM, v[1] * ZM];
  const G1 = [-262, 188, 0], G2 = [62, -134, 160], G3 = [412, 112, -200], LIFT = -197;
  const SK = [[0, 1.06], [3.1, 1.115, lin], [3.5, 1.17, ei], [4.05, 1.03, eo], [6.9, 1.08, lin], [7.3, 1.14, ei], [7.85, 1.10, eo], [10.8, 1.16, lin], [11.9, .775, eio5], [14.6, .80, lin], [15.6, 1.053, eio5], [16, 1.06, lin]];
  const fold = (t, a, b) => 1 - ei(seg(t, a, b)), unf = (t, a, b) => eo(seg(t, a, b));
  const k1 = t => t < 3.1 ? 1 : t < 3.5 ? fold(t, 3.1, 3.5) : t < 11.2 ? 0 : t < 14.65 ? unf(t, 11.2, 11.85) : t < 15.05 ? fold(t, 14.65, 15.05) : t < 15.2 ? 0 : unf(t, 15.2, 15.8);
  const k2 = t => t < 3.45 ? 0 : t < 6.9 ? unf(t, 3.45, 4.05) : t < 7.3 ? fold(t, 6.9, 7.3) : t < 11.05 ? 0 : t < 14.7 ? unf(t, 11.05, 11.7) : fold(t, 14.7, 15.1);
  const k3 = t => t < 7.25 ? 0 : t < 14.6 ? unf(t, 7.25, 7.85) : fold(t, 14.6, 15.0);

  function frame(t, o = {}) {
    t = ((t % END) + END) % END;
    const ta = o.ta == null ? t : o.ta, QT = !!o.quiet;
    if (lay) { const L = lay(); if (L.zoom !== ZM) setZ(L.zoom); SX = L.sx; if (scrim) scrim.style.display = L.notype ? 'none' : ''; }
    const ago = t0 => { let a = t - t0; if (a < 0) a += END; return a; };
    const pu = (t0, up, dn) => { const a = ago(t0); return a < up ? a / up : Math.max(0, 1 - (a - up) / dn); };
    const lap = (...ts) => { for (const [t0, d] of ts) { const a = ago(t0); if (a < d) { const x = a / d; return [Math.pow(Math.sin(Math.PI * x), .5), 15 + 360 * x * x * (3 - 2 * x)]; } } return [0, 0]; };
    // ---- camera, core, panels ----
    const w = eio5(seg(t, 10.8, 11.9)) * (1 - eio5(seg(t, 14.6, 15.6)));
    const cam = camFor([0, 26 * w, 0], kf(SK, t) * ZM, SX, SY); cam.z += o.dolly || 0;
    const C = [CORE[0], CORE[1] + LIFT * w, CORE[2]], cp = proj(C, cam), cs = [cp[0], cp[1]];
    const P1 = (t >= 5 && t < 15.12) ? G1 : S1, P2 = (t >= 9 && t < 15.5) ? G2 : S2, m3 = eio5(seg(t, 10.8, 11.9)), P3 = [lerp(S3[0], G3[0], m3), lerp(S3[1], G3[1], m3), lerp(S3[2], G3[2], m3)];
    const K1 = o.hide ? 0 : k1(t), K2 = o.hide ? 0 : k2(t), K3 = o.hide ? 0 : k3(t);
    place(site, P1, cam, K1, cs); place(portal, P2, cam, K2, cs); place(phone, P3, cam, K3, cs);
    // ---- website: pick a time, request ----
    const c1 = kf([[.35, [430, 470]], [1.28, sA.slot, eio], [1.55, sA.slot], [2.2, sA.btn, eio]], t), r1 = o.rims && o.rims[0][0] > 0 ? o.rims[0] : lap([15.72, .7], [12.8, .6]);
    site.set({
      cx: c1[0], cy: c1[1], cv: t < 5 ? seg(t, .35, .6) * (1 - seg(t, 2.6, 2.85)) : 0, dn: pulse(t, 1.35, .05, .16) + pulse(t, 2.3, .05, .16),
      rp: t < 1.9 ? seg(t, 1.35, 1.8) : seg(t, 2.3, 2.75), rx: t < 1.9 ? sA.slot[0] : sA.btn[0], ry: t < 1.9 ? sA.slot[1] : sA.btn[1],
      sel: t >= 1.35 && t < 15.15, sent: t < 15.15 ? eo(seg(t, 2.3, 2.62)) : 0,
      chg: t < 2.3 ? ei(seg(t, 1.7, 2.3)) : t < 3 ? 1 - seg(t, 2.3, 2.6) : 0, sw: t >= 2.3 && t < 2.85 ? lerp(-1, 1, seg(t, 2.32, 2.8)) : -1, dn2: pulse(t, 2.3, .05, .22),
      halo: pulse(t, 2.3, .12, 1.1), glow: .7 * pulse(t, 2.32, .12, .9) + .6 * pu(15.75, .12, .8) + .5 * pu(12.8, .1, .7), ro: r1[0], ra: r1[1]
    });
    // ---- portal: the request lands, staff confirm ----
    const c2 = kf([[5.0, [600, 430]], [5.92, pA.cbtn, eio]], t), r2 = o.rims && o.rims[1][0] > 0 ? o.rims[1] : lap([4.6, .65], [12.8, .6]);
    portal.set({
      cx: c2[0], cy: c2[1], cv: t < 8 ? seg(t, 5.0, 5.25) * (1 - seg(t, 6.4, 6.65)) : 0, dn: pulse(t, 6.1, .05, .16), rp: seg(t, 6.1, 6.55), rx: pA.cbtn[0], ry: pA.cbtn[1],
      row: eo(seg(t, 4.6, 4.95)), conf: t >= 6.1 ? 1 : 0, chg: t < 6.1 ? ei(seg(t, 5.45, 6.1)) : 0,
      sw: t < 5.2 ? lerp(-1, 1, seg(t, 4.62, 5.1)) : lerp(-1, 1, seg(t, 6.1, 6.55)), hot: pulse(t, 4.6, .1, 1.0) + pulse(t, 6.1, .08, .8),
      pop: pulse(t, 4.78, .08, .5), sfl: pulse(t, 6.18, .08, .9), glow: .7 * pulse(t, 4.6, .12, .9) + .6 * pulse(t, 6.1, .1, .8) + .5 * pu(12.8, .1, .7), ro: r2[0], ra: r2[1]
    });
    // ---- phone: the patient is told ----
    const r3 = o.rims && o.rims[2][0] > 0 ? o.rims[2] : lap([8.4, .65], [12.8, .6]);
    phone.set({
      nt: eo(seg(t, 8.4, 8.75)) * (1 - ei(seg(t, 10.3, 10.6))), nfl: pulse(t, 8.4, .06, .5), s2: eo(seg(t, 9.0, 9.3)), p2: pulse(t, 9.0, .1, .4), s3: eo(seg(t, 9.8, 10.1)), p3: pulse(t, 9.8, .1, .4),
      glow: .8 * pulse(t, 8.4, .12, 1.0) + .5 * pu(12.8, .1, .7), ro: r3[0], ra: r3[1]
    });
    // ---- light: core, rays, auras ----
    const flare = pu(3.05, .06, .9) + pu(6.85, .06, .9) + 1.15 * pu(11.0, .06, 1.1) + 1.3 * pu(15.1, .06, 1.1) + .55 * pu(12.2, .08, .7) + .8 * pu(14.0, .06, .8);
    const slow = pu(3.05, .08, 1.6) + pu(6.85, .08, 1.6) + 1.1 * pu(11.0, .08, 1.8) + 1.2 * pu(15.1, .08, 1.8) + .5 * pu(12.2, .1, 1.2) + .7 * pu(14.0, .08, 1.2);
    const charge = .4 * ((t < 3.05 ? ei(seg(t, 2.4, 3.05)) : 0) + (t < 6.85 ? ei(seg(t, 6.2, 6.85)) : 0) + (t < 14.0 ? ei(seg(t, 13.4, 14.0)) : 0) + (t < 15.1 ? ei(seg(t, 14.6, 15.1)) : 0));
    const emit = .4 * (pu(3.95, .1, .5) + pu(7.75, .1, .5));
    const ce = o.ce != null ? o.ce : .62 + .08 * Math.sin(TAU * t / END * 4) + .85 * flare + charge + emit, fl2 = QT ? 0 : flare, sl2 = QT ? (o.rays || 0) : slow;
    const aura = (pn, P, K, e, rad, o) => { const s0 = F / (P[2] - cam.z); return Object.assign({ x: cam.x + (pn.scr[3] - W / 2) / s0, y: cam.y + (pn.scr[4] - H / 2) / s0, z: P[2], w: pn.w * K, h: pn.h * K, rad: rad * K, e: K * K * e }, o); };
    const au = [
      aura(site, P1, K1, .42 + .55 * pu(2.32, .12, 1) + .45 * pu(15.75, .15, .9) + .4 * pu(12.8, .1, .8), 20),
      aura(portal, P2, K2, .46 + .5 * pu(4.6, .12, 1) + .45 * pu(6.1, .1, .9) + .4 * pu(12.8, .1, .8), 24),
      aura(phone, P3, K3, .40 + .55 * pu(8.4, .12, 1) + .3 * pu(9.0, .1, .5) + .3 * pu(9.8, .1, .5) + .4 * pu(12.8, .1, .8), 52)
    ];
    if (scrim) scrim.style.opacity = Math.max(0, 1 - 1.6 * (o.flash || 0)) * (o.scr == null ? 1 : o.scr);
    gl.render(ta, cam, { core: { x: C[0], y: C[1], z: C[2], e: ce, streak: .7 + .5 * fl2 }, amb: o.amb == null ? .95 : o.amb, dgain: o.dgain == null ? 1 : o.dgain, rays: .32 + .95 * sl2, flash: (QT ? 0 : .035 * (pu(3.05, .04, .25) + pu(6.85, .04, .25) + pu(11.0, .04, .3) + pu(15.1, .04, .3))) + (o.flash || 0), auras: au, links: [] });
    // ---- sparks and comets ----
    clearFx(fx); clearFx(fxb);
    if (!QT) [[3.05, 64, 1000, 3], [6.85, 64, 1000, 5], [11.0, 96, 1300, 7], [15.1, 120, 1400, 9], [14.0, 40, 800, 15], [3.47, 22, 520, 11], [7.27, 22, 520, 13]]
      .forEach(([t0, n, spd, seed]) => burst(fxb, ago(t0), cs[0], cs[1], { n, spd, life: .85, k: 2.9, grav: 160, cols: [WHITE, MINT, GOLD, GOLD], w: 2.4, seed, fr: 260 }));
    [[site, K1, MINT], [portal, K2, MINT], [phone, K3, MINT]].forEach(([pn, K, col]) => { if (K > .002 && K < .84) { const lo = cl(1 - (K - .22) / .62); glow(fx, pn.scr[3], pn.scr[4], Math.max(pn.w, pn.h) * pn.scr[2] * .8 + 50, lo * .75, col); } });
    if (K1 > .9) {
      const pb = at(site, sA.L.btn), ps = at(site, sA.L.slot), k = site.scr[2];
      burst(fx, t - 1.35, ps[0], ps[1], { n: 12, spd: 260 * k, life: .4, cols: [WHITE, GOLD], w: 1.6, seed: 41, fr: 46, fa: .6, fc: GOLD });
      glow(fx, pb[0], pb[1], 130 * k, .5 * (t < 2.3 ? ei(seg(t, 1.7, 2.3)) : 0), EMBER);
      burst(fx, t - 2.3, pb[0], pb[1], { n: 46, spd: 640 * k, life: .75, k: 3.3, grav: 520, cols: [GOLD, EMBER, WHITE], w: 2.5, seed: 43, fr: 150, fc: EMBER });
      comet(fx, t, 2.4, 3.05, arc(pb, cs, az([440, 0]), az([620, -40])), { seed: 45, sc: 1.15 });
      if (w > .5) {
        const pw = at(site, sA.L.wg);
        comet(fx, t, 12.2, 12.8, arc(cs, pw, az([-300, -40]), az([-150, -230])), { seed: 61 }); burst(fx, t - 12.8, pw[0], pw[1], { n: 22, spd: 380, life: .5, seed: 62, fr: 90 });
        comet(fx, t, 13.4, 14.0, arc(pw, cs, az([-150, -230]), az([-300, -40])), { seed: 63 });
      }
    }
    if (K2 > .9) {
      const pr = at(portal, pA.L.row), pc = at(portal, pA.L.cbtn), k = portal.scr[2];
      comet(fx, t, 4.0, 4.6, arc(cs, pr, az([-420, -30]), az([-330, -70])), { seed: 47, sc: 1.1 });
      burst(fx, t - 4.6, pr[0], pr[1], { n: 36, spd: 540 * k, life: .62, grav: 420, cols: [MINT, WHITE, GOLD], seed: 49, fr: 140 });
      const cnt = at(portal, pA.L.cnt); burst(fx, t - 4.78, cnt[0], cnt[1], { n: 10, spd: 220 * k, life: .4, cols: [MINT, WHITE], w: 1.5, seed: 51, fr: 50, fa: .5 });
      glow(fx, pc[0], pc[1], 110 * k, .5 * (t < 6.1 ? ei(seg(t, 5.45, 6.1)) : 0), MINT);
      burst(fx, t - 6.1, pc[0], pc[1], { n: 42, spd: 600 * k, life: .7, grav: 480, cols: [MINT, WHITE, GOLD], w: 2.4, seed: 53, fr: 140 });
      comet(fx, t, 6.2, 6.85, arc(pc, cs, az([360, 10]), az([400, -20])), { seed: 55, sc: 1.15 });
      if (w > .5) {
        const pq = at(portal, pA.L.rowc);
        comet(fx, t, 12.2, 12.8, arc(cs, pq, az([300, -90]), az([260, -30])), { seed: 65 }); burst(fx, t - 12.8, pq[0], pq[1], { n: 22, spd: 380, life: .5, seed: 66, fr: 90 });
        comet(fx, t, 13.4, 14.0, arc(pq, cs, az([260, -30]), az([300, -90])), { seed: 67 });
      }
    }
    if (K3 > .9) {
      const pn = at(phone, fA.L.nt), p2 = at(phone, fA.L.s2), p3 = at(phone, fA.L.s3), k = phone.scr[2];
      comet(fx, t, 7.8, 8.4, arc(cs, pn, az([-520, -150]), az([-430, 260])), { seed: 57, sc: 1.1 });
      burst(fx, t - 8.4, pn[0], pn[1], { n: 38, spd: 560 * k, life: .65, grav: 460, cols: [MINT, WHITE, GOLD], seed: 59, fr: 150 });
      burst(fx, t - 9.0, p2[0], p2[1], { n: 14, spd: 240 * k, life: .42, cols: [GOLD, WHITE, MINT], w: 1.6, seed: 71, fr: 44, fa: .6 });
      burst(fx, t - 9.8, p3[0], p3[1], { n: 14, spd: 240 * k, life: .42, cols: [GOLD, WHITE, MINT], w: 1.6, seed: 73, fr: 44, fa: .6 });
      if (w > .5) {
        const pq = at(phone, fA.L.s2);
        comet(fx, t, 12.2, 12.8, arc(cs, pq, az([330, -130]), az([70, -320])), { seed: 69 }); burst(fx, t - 12.8, pq[0], pq[1], { n: 22, spd: 380, life: .5, seed: 70, fr: 90 });
        comet(fx, t, 13.4, 14.0, arc(pq, cs, az([70, -320]), az([330, -130])), { seed: 75 });
      }
    }
    // ---- labels (portrait) and captions (close-ups) ----
    const lo = seg(t, 11.95, 12.3) * (1 - seg(t, 14.3, 14.55));
    [[site, 0, 1], [portal, 1, 0], [phone, 2, 1]].forEach(([pn, i, below]) => { const e = labs[i]; e.style.opacity = o.labs ? o.labs[i] : lo; e.style.transform = `translate(${pn.scr[0]}px,${below ? pn.scr[1] + pn.h * pn.scr[2] + 16 : pn.scr[1] - 46}px)`; });
    const co = [t < 8 ? 1 - seg(t, 2.95, 3.15) : seg(t, 15.65, 15.95), seg(t, 4.0, 4.3) * (1 - seg(t, 6.75, 6.95)), seg(t, 7.8, 8.1) * (1 - seg(t, 10.7, 10.95))];
    return { cs, co, site: site.scr, portal: portal.scr, phone: phone.scr };
  }
  // dispose: stop drawing, remove what the scene added to the page and release the WebGL context
  const dispose = () => { els.forEach(e => e.remove()); try { gl.r.dispose(); gl.r.forceContextLoss(); } catch { /* the context was already lost */ } };
  return { END, frame, dispose };
};

const FACES = ['300 20px Outfit', '500 20px Outfit', '600 20px Outfit', '400 20px Geist', '500 20px Geist', '600 20px Geist', '700 20px Geist', '500 12px "Geist Mono"', '600 12px "Geist Mono"', '700 20px "Bricolage Grotesque"', '600 20px "Bricolage Grotesque"'];
// fonts first (panel anchors are measured from real text), then the scene
export const boot = (root, X) => Promise.all(FACES.map(f => document.fonts.load(f).catch(() => 0))).then(() => { bind(root); return scenes.hero(X); });
export { burst, glow, pulse, MINT, WHITE, EMBER, GOLD };
