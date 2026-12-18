// Avalon Nexus light engine: the homepage. It starts the live hero, the three product demos, the
// converge diagram, the scroll reveals, the film and the closing logo ignition on markup that the
// page has already rendered (components/nexus/home-sections.tsx). See README.md in this folder.
import { boot, burst, glow, pulse, WHITE, EMBER, GOLD, MINT } from './stage.js';
import { buildSite, buildPortal, buildPhone } from './ui.js';
import { cl, lerp, seg, eo, ei, eio, kf } from './util.js';

let current = null;

// startHome(root) -> stop(). Safe to call twice on the same page: the second call returns the first
// instance. stop() only tears down once the page's markup has really left the document, so React's
// development double-mount does not restart the light.
export function startHome(root = document) {
  const hero0 = root.querySelector('.h-hero');
  if (!hero0) return () => 0;
  if (current && current.hero === hero0) return current.stop;
  if (current) current.teardown();

  const html = document.documentElement, ac = new AbortController(), observers = [], made = [];
  let dead = false, cardTimer = 0, rdyTimer = 0;
  const listen = (target, type, fn, opts) => target.addEventListener(type, fn, { ...opts, signal: ac.signal });
  const watch = (fn, opts) => { const o = new IntersectionObserver(fn, opts); observers.push(o); return o; };
  html.classList.add('js');

  const $ = (s, r = root) => r.querySelector(s), $$ = (s, r = root) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, NOFB = /nofb/.test(location.search);
  const mq = matchMedia('(max-width: 860px)');
  const hero = $('.h-hero'), vis = $('.h-vis'), stage = $('#stage'), fbv = $('.h-fb'), capBox = $('.h-caps'), caps = $$('.h-cap'), copy = $('.h-copy');
  const sm = x => x * x * (3 - 2 * x), DBG = window.nxHome = { demo: {} };   // test hooks: pose any part at a time, read the state
  const lapAt = (t, t0, d = .7) => { const a = t - t0; if (a < 0 || a >= d) return null; const x = a / d; return [Math.pow(Math.sin(Math.PI * x), .5), 15 + 360 * sm(x)]; };

  // ------------------------------------------------------------------ hero layout
  const L = { sx: 1320, zoom: 1, notype: false };
  function fit() {
    const vw = html.clientWidth, vh = window.innerHeight;
    if (mq.matches) {                                   // small screens: copy on top, a centred crop of the stage below
      const B = Math.round(Math.min(vw * 1.02, 600)), crop = 640, S = B / crop;
      L.sx = 960; L.zoom = .57; L.notype = true; hero.style.height = ''; vis.style.height = B + 'px';
      stage.style.transform = `translate(${vw / 2 - 960 * S}px,${-(1080 - crop) / 2 * S}px) scale(${S})`;

      capBox.style.transform = ''; copy.style.top = copy.style.transform = '';
    } else {                                            // wide screens: the full composition, copy on the dark left side
      const S = vw / 1920, full = 1080 * S, Hh = Math.round(Math.max(full * .84, Math.min(full, vh))), off = (full - Hh) * .75;
      L.sx = 1320; L.zoom = 1; L.notype = false; hero.style.height = Hh + 'px'; vis.style.height = '';
      stage.style.transform = `translate(0,${-off}px) scale(${S})`;
      capBox.style.transform = `translate(${1320 * S}px,${Math.min(Hh - 66, 950 * S - off)}px)`;
      // the copy always fits between the nav and the legal line: it shrinks as one block on short windows
      const top = 84, av = Hh - top - 58, k = Math.min(1, av / copy.offsetHeight);
      copy.style.top = (top + av * .5 + 4) + 'px'; copy.style.transform = `translateY(-50%) scale(${k.toFixed(4)})`;
    }
  }
  fit(); listen(window, 'resize', fit); document.fonts.ready.then(() => { if (!dead) fit(); });

  // ------------------------------------------------------------------ hero loop

  const setCaps = co => caps.forEach((e, i) => { e.style.opacity = co[i]; e.style.transform = `translate(-50%,${(1 - eo(co[i])) * 10}px)`; });
  let sc = null, tm = 0, last = 0, on = false, inView = true, fb = false, pn = 0, pacc = 0;
  function tick(now) {
    if (!on || dead) return;
    const dt = Math.min(.1, Math.max(0, (now - last) / 1000)); last = now; tm = (tm + dt) % sc.END;
    setCaps(sc.frame(tm).co);
    if (!NOFB && pn < 111) { pn++; if (pn > 20) pacc += dt; if (pn === 110 && pacc / 90 > .042) return useVideo(); }   // too slow on this machine: play the film of it instead
    requestAnimationFrame(tick);
  }
  const run = v => { const want = v && inView && !document.hidden && sc && !fb && !RM && !dead; if (want && !on) { on = true; last = performance.now(); requestAnimationFrame(tick); } else if (!want) on = false; };
  function useVideo() {
    fb = true; on = false; hero.classList.add('fb');
    setCaps([0,0,0]);
    if (RM) return;
    fbv.muted = true; fbv.src = fbv.dataset.src;
    if (inView && !document.hidden) fbv.play().catch(() => 0);
  }
  watch(es => { inView = es[0].isIntersecting; run(true); if (fb && !RM) inView && !document.hidden ? fbv.play().catch(() => 0) : fbv.pause(); }, { threshold: .02 }).observe(hero);
  listen(document, 'visibilitychange', () => {
    run(true);
    if (fb && !RM) { if (inView && !document.hidden) fbv.play().catch(() => 0); else fbv.pause(); }
  });
  if (RM) { html.classList.add('rdy'); useVideo(); }
  else boot(root, { layout: () => L }).then(s => {
    if (dead) { s.dispose(); return; }
    sc = s; html.classList.add('rdy');
    DBG.hero = t => { on = false; pn = 999; tm = t; setCaps(sc.frame(t).co); };
    DBG.state = () => ({ on, fb, tm, pn, avg: pn > 20 ? pacc / (pn - 20) : 0 });
    sc.frame(0); run(true);
  }).catch(() => { if (dead) return; html.classList.add('rdy'); useVideo(); });   // no WebGL here: play the film of the hero instead

  // ------------------------------------------------------------------ product demos (same panels, same light)
  const D = 7.4;
  const scripts = {
    site(p, A, t, c, k) {
      const live = t < 6.75, c1 = kf([[.35, [430, 470]], [1.28, A.slot, eio], [1.55, A.slot], [2.2, A.btn, eio]], t), lp = lapAt(t, 2.3) || [0, 0];
      p.set({ cx: c1[0], cy: c1[1], cv: seg(t, .35, .6) * (1 - seg(t, 2.6, 2.85)), dn: pulse(t, 1.35, .05, .16) + pulse(t, 2.3, .05, .16),
        rp: t < 1.9 ? seg(t, 1.35, 1.8) : seg(t, 2.3, 2.75), rx: t < 1.9 ? A.slot[0] : A.btn[0], ry: t < 1.9 ? A.slot[1] : A.btn[1],
        sel: t >= 1.35 && live, sent: live ? eo(seg(t, 2.3, 2.62)) : 0,
        chg: t < 2.3 ? ei(seg(t, 1.7, 2.3)) : t < 3 ? 1 - seg(t, 2.3, 2.6) : 0, sw: t >= 2.3 && t < 2.85 ? lerp(-1, 1, seg(t, 2.32, 2.8)) : -1, dn2: pulse(t, 2.3, .05, .22),
        halo: pulse(t, 2.3, .12, 1.1), glow: .22 + .75 * pulse(t, 2.32, .12, .9), ro: lp[0], ra: lp[1] });
      const ps = [A.L.slot[0] * k, A.L.slot[1] * k], pb = [A.L.btn[0] * k, A.L.btn[1] * k];
      burst(c, t - 1.35, ps[0], ps[1], { n: 12, spd: 260 * k, life: .4, cols: [WHITE, GOLD], w: 1.6, seed: 41, fr: 46 * k, fa: .6, fc: GOLD });
      glow(c, pb[0], pb[1], 130 * k, .5 * (t < 2.3 ? ei(seg(t, 1.7, 2.3)) : 0), EMBER);
      burst(c, t - 2.3, pb[0], pb[1], { n: 46, spd: 640 * k, life: .75, k: 3.3, grav: 520, cols: [GOLD, EMBER, WHITE], w: 2.5, seed: 43, fr: 150 * k, fc: EMBER });
    },
    portal(p, A, t, c, k) {
      const live = t < 6.75, c2 = kf([[1.4, [600, 430]], [2.32, A.cbtn, eio]], t), lp = lapAt(t, .8, .65) || lapAt(t, 2.5, .65) || [0, 0];
      p.set({ cx: c2[0], cy: c2[1], cv: seg(t, 1.4, 1.65) * (1 - seg(t, 2.8, 3.05)), dn: pulse(t, 2.5, .05, .16), rp: seg(t, 2.5, 2.95), rx: A.cbtn[0], ry: A.cbtn[1],
        row: live ? eo(seg(t, .8, 1.15)) : 0, conf: t >= 2.5 && live ? 1 : 0, chg: t < 2.5 ? ei(seg(t, 1.85, 2.5)) : 0,
        sw: t < 1.4 ? lerp(-1, 1, seg(t, .82, 1.3)) : lerp(-1, 1, seg(t, 2.5, 2.95)), hot: pulse(t, .8, .1, 1.0) + pulse(t, 2.5, .08, .8),
        pop: pulse(t, .98, .08, .5), sfl: pulse(t, 2.58, .08, .9), glow: .22 + .7 * pulse(t, .8, .12, .9) + .6 * pulse(t, 2.5, .1, .8), ro: lp[0], ra: lp[1] });
      const pr = [A.L.row[0] * k, A.L.row[1] * k], pc = [A.L.cbtn[0] * k, A.L.cbtn[1] * k], cn = [A.L.cnt[0] * k, A.L.cnt[1] * k];
      burst(c, t - .8, pr[0], pr[1], { n: 36, spd: 540 * k, life: .62, grav: 420, cols: [MINT, WHITE, GOLD], seed: 49, fr: 140 * k });
      burst(c, t - .98, cn[0], cn[1], { n: 10, spd: 220 * k, life: .4, cols: [MINT, WHITE], w: 1.5, seed: 51, fr: 50 * k, fa: .5 });
      glow(c, pc[0], pc[1], 110 * k, .5 * (t < 2.5 ? ei(seg(t, 1.85, 2.5)) : 0), MINT);
      burst(c, t - 2.5, pc[0], pc[1], { n: 42, spd: 600 * k, life: .7, grav: 480, cols: [MINT, WHITE, GOLD], w: 2.4, seed: 53, fr: 140 * k });
    },
    phone(p, A, t, c, k) {
      const live = t < 6.75, lp = lapAt(t, .8, .65) || [0, 0];
      p.set({ nt: live ? eo(seg(t, .8, 1.15)) * (1 - ei(seg(t, 3.4, 3.7))) : 0, nfl: pulse(t, .8, .06, .5), s2: live ? eo(seg(t, 1.5, 1.8)) : 0, p2: pulse(t, 1.5, .1, .4),
        s3: live ? eo(seg(t, 2.3, 2.6)) : 0, p3: pulse(t, 2.3, .1, .4), glow: .22 + .8 * pulse(t, .8, .12, 1.0) + .3 * pulse(t, 1.5, .1, .5) + .3 * pulse(t, 2.3, .1, .5), ro: lp[0], ra: lp[1] });
      const a = [A.L.nt[0] * k, A.L.nt[1] * k], b = [A.L.s2[0] * k, A.L.s2[1] * k], d = [A.L.s3[0] * k, A.L.s3[1] * k];
      burst(c, t - .8, a[0], a[1], { n: 38, spd: 560 * k, life: .65, grav: 460, cols: [MINT, WHITE, GOLD], seed: 59, fr: 150 * k });
      burst(c, t - 1.5, b[0], b[1], { n: 14, spd: 240 * k, life: .42, cols: [GOLD, WHITE, MINT], w: 1.6, seed: 71, fr: 44 * k, fa: .6 });
      burst(c, t - 2.3, d[0], d[1], { n: 14, spd: 240 * k, life: .42, cols: [GOLD, WHITE, MINT], w: 1.6, seed: 73, fr: 44 * k, fa: .6 });
    }
  };
  const builders = { site: buildSite, portal: buildPortal, phone: buildPhone };
  $$('[data-demo]').forEach(el => {
    const kind = el.dataset.demo, p = builders[kind](), box = $('.h-box', el), inner = document.createElement('div'), cv = document.createElement('canvas'), c = cv.getContext('2d'), M = 150;
    inner.className = 'h-in'; inner.style.width = p.w + 'px'; inner.style.height = p.h + 'px'; inner.appendChild(p.el); box.appendChild(inner); cv.className = 'h-fx'; box.appendChild(cv);
    p.el.style.visibility = 'visible';
    const A = p.measure(); let k = 1, dpr = 1, t = 0, last = 0, on = false, seen = false;
    const size = () => {
      k = Math.min(1, el.clientWidth / p.w, (kind === 'phone' ? Math.min(660, window.innerHeight * .78) : 9999) / p.h);
      box.style.width = p.w * k + 'px'; box.style.height = p.h * k + 'px'; inner.style.transform = `scale(${k})`;
      dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round((p.w * k + 2 * M) * dpr); cv.height = Math.round((p.h * k + 2 * M) * dpr);
      cv.style.width = p.w * k + 2 * M + 'px'; cv.style.height = p.h * k + 2 * M + 'px'; cv.style.left = cv.style.top = -M + 'px'; draw();
    };
    const draw = () => {
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, cv.width, cv.height);
      c.setTransform(dpr, 0, 0, dpr, M * dpr, M * dpr); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
      scripts[kind](p, A, t, c, k); p.lt.style.opacity = .5 * pulse(t, 6.6, .15, .4);       // a soft wash of light covers the reset
    };
    const tick = now => { if (!on || dead) return; t = (t + Math.min(.1, Math.max(0, (now - last) / 1000))) % D; last = now; draw(); requestAnimationFrame(tick); };
    if (RM) t = 4.6;
    size(); listen(window, 'resize', size); made.push(inner, cv);
    DBG.demo[kind] = x => { on = false; seen = true; t = x; draw(); };
    watch(es => {
      const v = es[0].isIntersecting && !RM;
      if (v && !on) { if (!seen) { seen = true; t = 0; } on = true; last = performance.now(); requestAnimationFrame(tick); } else if (!v) on = false;
    }, { threshold: .3 }).observe(el);
  });

  // ------------------------------------------------------------------ converge diagram: four parts, one record
  (() => {
    const conv = $('#conv'), svg = $('#lines'), chips = $$('.h-chip', conv), rec = $('#record'), cells = $$('.h-rcell', conv), NS = 'http://www.w3.org/2000/svg';
    const mk = (tag, cls) => { const e = document.createElementNS(NS, tag); e.setAttribute('class', cls); svg.appendChild(e); made.push(e); return e; };
    // each part sends a bundle of three filaments; the middle one carries the light
    const strands = chips.map(() => [mk('path', 'strand'), mk('path', 'strand')]);
    const base = chips.map(() => mk('path', 'base')), runs = chips.map(() => mk('path', 'run'));
    const heads = chips.map(() => { const c = mk('circle', 'head'); c.setAttribute('r', 3.4); return c; });
    let len = [], Hs = 190;
    const layout = () => {
      const r0 = svg.getBoundingClientRect(), w = r0.width; Hs = r0.height || Hs; svg.setAttribute('viewBox', `0 0 ${w} ${Hs}`);
      const rows = new Set(chips.map(c => Math.round(c.getBoundingClientRect().bottom)));
      chips.forEach((ch, i) => {
        const r = ch.getBoundingClientRect(), x = r.left + r.width / 2 - r0.left, y0 = rows.size > 1 && r.bottom < Math.max(...rows) - 4 ? -4 : 0, s = Math.min(26, r.width * .11);
        const d = `M${x} ${y0}C${x} ${Hs * .55} ${w / 2} ${Hs * .42} ${w / 2} ${Hs - 6}`; base[i].setAttribute('d', d); runs[i].setAttribute('d', d); len[i] = runs[i].getTotalLength();
        strands[i].forEach((p, k) => { const o = k ? s : -s; p.setAttribute('d', `M${x + o} ${y0}C${x + o} ${Hs * (.66 - k * .1)} ${w / 2 + o * .5} ${Hs * (.3 + k * .1)} ${w / 2} ${Hs - 6}`); });
      });
    };
    layout(); listen(window, 'resize', layout); if (document.fonts) document.fonts.ready.then(() => { if (!dead) layout(); });
    // a light runs down each bundle in turn: the part lights as it leaves, the core swells as it lands and that
    // part's entry on the record comes on. When all four are in, the record is whole; it holds, then starts again.
    const STEP = 1.05, LAND = .8, WHOLE = 3 * STEP + LAND + .45, END = 7.5, CY = 8.5; let t = 0, last = 0, on = false;
    const draw = () => {
      let p = 0;
      chips.forEach((ch, i) => {
        const a = t - i * STEP, u = seg(a, 0, .85), e = u * u * (3 - 2 * u), g = Math.max(40, len[i] * .22), lit = a > 0 && a < .95;
        runs[i].style.opacity = lit ? Math.sin(Math.PI * cl(a / .95)) ** .6 : 0;
        runs[i].setAttribute('stroke-dasharray', `${g} ${len[i] + g}`); runs[i].setAttribute('stroke-dashoffset', `${g - e * (len[i] + g)}`);
        const pt = runs[i].getPointAtLength(cl(e * (len[i] + g), 0, len[i])); heads[i].setAttribute('cx', pt.x); heads[i].setAttribute('cy', pt.y);
        heads[i].style.opacity = lit && e < .97 ? Math.sin(Math.PI * cl(a / .95)) ** .4 : 0;
        ch.classList.toggle('hot', a > -.12 && a < .6); if (cells[i]) cells[i].classList.toggle('on', a >= LAND && t < END);
        p = Math.max(p, pulse(a, .8, .08, .8));
      });
      const whole = t >= WHOLE && t < END; if (rec) rec.classList.toggle('done', whole);
      if (whole) p = Math.max(p, .3 + .3 * pulse(t, WHOLE + .1, .12, 1.4));
      conv.style.setProperty('--p', p.toFixed(3));
    };
    const tick = now => { if (!on || dead) return; t = (t + Math.min(.1, Math.max(0, (now - last) / 1000))) % CY; last = now; draw(); requestAnimationFrame(tick); };
    DBG.conv = x => { on = false; t = x; draw(); };
    if (RM) { t = 6; draw(); return; }
    watch(es => { const v = es[0].isIntersecting; if (v && !on) { on = true; last = performance.now(); requestAnimationFrame(tick); } else if (!v) on = false; }, { threshold: .25 }).observe(conv);
  })();


  // ------------------------------------------------------------------ systems rail: each node lights as the light reaches it
  (() => {
    const rail = $('.h-sys'); if (!rail || RM) return;
    const items = $$('li', rail), V = 142;   // px a second: the light keeps one speed however long the rail is
    const time = () => {
      const H = rail.clientHeight - 46, cy = Math.min(10, Math.max(4.5, (H + 110) / V));
      rail.style.setProperty('--cy', cy.toFixed(2) + 's');
      items.forEach(li => li.style.setProperty('--dl', (cy * (li.offsetTop + 43.25) / (H + 110) - .13 * cy).toFixed(2) + 's'));
    };
    time(); listen(window, 'resize', time); if (document.fonts) document.fonts.ready.then(() => { if (!dead) time(); });
    DBG.rail = () => ({ cy: rail.style.getPropertyValue('--cy'), dl: items.map(li => li.style.getPropertyValue('--dl')) });
  })();


  // ------------------------------------------------------------------ reveals and cards
  const io = watch(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .18, rootMargin: '0px 0px -6% 0px' });
  $$('[data-rv], .h-rvl').forEach(e => io.observe(e));
  (() => {   // a light passes through the eight cards in turn while they are on screen
    const cards = $$('.h-card'), grid = $('.h-grid'); let i = -1;
    const step = () => { cards.forEach((c, j) => c.classList.toggle('hot', j === i)); i = (i + 1) % (cards.length + 2); };
    if (!RM) watch(es => { if (es[0].isIntersecting && !cardTimer) { i = 0; cardTimer = setInterval(step, 620); } else if (!es[0].isIntersecting && cardTimer) { clearInterval(cardTimer); cardTimer = 0; cards.forEach(c => c.classList.remove('hot')); } }, { threshold: .3 }).observe(grid);
    cards.forEach(cd => listen(cd, 'pointermove', ev => { const r = cd.getBoundingClientRect(); cd.style.setProperty('--mx', ev.clientX - r.left + 'px'); cd.style.setProperty('--my', ev.clientY - r.top + 'px'); }));
  })();

  // ------------------------------------------------------------------ film and closing ignition
  const frame = $('#frame'), film = $('#filmv'), endv = $('#endv'); let played = false;
  listen($('#playb'), 'click', () => { if (!film.src) film.src = film.dataset.src; film.controls = true; frame.classList.add('on'); film.play().catch(() => 0); });
  if (!RM) watch(es => { if (es[0].isIntersecting && !played) { played = true; endv.muted = true; endv.src = endv.dataset.src; endv.play().catch(() => 0); } }, { threshold: .45 }).observe(endv);

  // if the fonts or the light never report back, show the words anyway
  rdyTimer = setTimeout(() => html.classList.add('rdy'), 4000);

  const teardown = () => {
    if (dead) return;
    dead = true; ac.abort(); observers.forEach(o => o.disconnect()); clearInterval(cardTimer); clearTimeout(rdyTimer);
    [fbv, film, endv].forEach(v => { try { v.pause(); } catch { /* not playing */ } });
    made.forEach(e => e.remove()); if (sc) sc.dispose();
    html.classList.remove('js', 'rdy'); if (window.nxHome === DBG) delete window.nxHome;
    if (current && current.hero === hero0) current = null;
  };
  const stop = () => setTimeout(() => { if (!hero0.isConnected) teardown(); }, 0);
  current = { hero: hero0, stop, teardown };
  return stop;
}
