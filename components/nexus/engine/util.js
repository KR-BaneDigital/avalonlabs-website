// Avalon Nexus light engine: maths, easing and DOM helpers.
// Plain JavaScript on purpose. It is the same code that renders the Avalon Nexus films, so the
// homepage and the films stay frame-for-frame alike. See README.md in this folder before editing.
export const W = 1920, H = 1080, F = 1600;
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const seg = (t, a, b) => cl((t - a) / (b - a));
export const eio = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
export const eio5 = x => x < .5 ? 16 * x * x * x * x * x : 1 - Math.pow(-2 * x + 2, 5) / 2;
export const eo = x => 1 - Math.pow(1 - x, 3);
export const eo5 = x => 1 - Math.pow(1 - x, 5);
export const ei = x => x * x * x;
export const expo = x => x >= 1 ? 1 : 1 - Math.pow(2, -10 * x);
export const smooth = x => x * x * (3 - 2 * x);
export const TAU = Math.PI * 2;
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
export const h = html => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; };
export const $ = (r, s) => r.querySelector(s);
export const $$ = (r, s) => [...r.querySelectorAll(s)];
// keyframe interpolation: ks = [[t, value(array|number), ease?], ...]
export function kf(ks, t, ease = eio) {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) {
    if (t <= ks[i][0]) {
      const a = ks[i - 1], b = ks[i], e = (b[2] || ease)(seg(t, a[0], b[0]));
      if (typeof a[1] === 'number') return lerp(a[1], b[1], e);
      return a[1].map((v, j) => lerp(v, b[1][j], e));
    }
  }
  return ks[ks.length - 1][1];
}
// project world point to screen for camera c {x,y,z}
export function proj(p, c) { const s = F / (p[2] - c.z); return [W / 2 + (p[0] - c.x) * s, H / 2 + (p[1] - c.y) * s, s]; }
export function bez(a, b, c, d, u, out) {
  const v = 1 - u, k0 = v * v * v, k1 = 3 * v * v * u, k2 = 3 * v * u * u, k3 = u * u * u;
  out[0] = a[0] * k0 + b[0] * k1 + c[0] * k2 + d[0] * k3;
  out[1] = a[1] * k0 + b[1] * k1 + c[1] * k2 + d[1] * k3;
  out[2] = a[2] * k0 + b[2] * k1 + c[2] * k2 + d[2] * k3;
  return out;
}
