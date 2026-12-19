// Cover art for the Avalon Nexus blog: light strands on the site's dark ground.
// Drawn in a 2000 x 1125 space. window.drawArt(canvas, motif, opts) paints one picture.
(function () {
  const W = 2000;
  const H = 1125;
  const SPEC = {
    lav: [186, 175, 233],
    lavS: [143, 142, 219],
    peri: [140, 174, 234],
    blue: [128, 186, 235],
    aqua: [140, 226, 227],
    mint: [185, 239, 226],
    core: [227, 251, 244],
    site: [61, 255, 192],
    violet: [122, 92, 255],
  };
  const RAMP = [SPEC.lav, SPEC.lavS, SPEC.peri, SPEC.blue, SPEC.aqua, SPEC.mint];

  function mulberry(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const clamp = (t) => Math.min(1, Math.max(0, t));
  const mix = (a, b, t) => a + (b - a) * t;
  const mixC = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
  const rgba = (c, a) =>
    "rgba(" + Math.round(c[0]) + "," + Math.round(c[1]) + "," + Math.round(c[2]) + "," + Math.max(0, a).toFixed(4) + ")";
  const smooth = (t) => {
    const u = clamp(t);
    return u * u * (3 - 2 * u);
  };
  function ramp(t) {
    const u = clamp(t) * (RAMP.length - 1);
    const i = Math.min(RAMP.length - 2, Math.floor(u));
    return mixC(RAMP[i], RAMP[i + 1], u - i);
  }

  let K = 1; // line weight multiplier (the small share picture needs a little more)

  function trace(ctx, pts) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i][0], pts[i][1]);
    }
  }
  function stroke(ctx, pts, style, width, blur) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.filter = blur ? "blur(" + blur + "px)" : "none";
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = style;
    trace(ctx, pts);
    ctx.stroke();
    ctx.restore();
  }
  // stops: [x, colour, alpha] in picture coordinates
  function gradX(ctx, stops, k) {
    const x0 = stops[0][0];
    const x1 = stops[stops.length - 1][0];
    const g = ctx.createLinearGradient(x0, 0, x1, 0);
    for (const s of stops) {
      g.addColorStop(clamp((s[0] - x0) / (x1 - x0)), rgba(s[1], s[2] * k));
    }
    return g;
  }
  function filament(ctx, pts, stops, w, k) {
    const ww = (w || 1.5) * K * 1.45;
    const kk = k === undefined ? 1 : k;
    stroke(ctx, pts, gradX(ctx, stops, 0.05 * kk), ww * 15, 18);
    stroke(ctx, pts, gradX(ctx, stops, 0.17 * kk), ww * 4.2, 5);
    stroke(ctx, pts, gradX(ctx, stops, 0.9 * kk), ww, 0);
  }
  function glow(ctx, x, y, r, c, a) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rgba(c, a));
    g.addColorStop(0.22, rgba(c, a * 0.42));
    g.addColorStop(0.55, rgba(c, a * 0.1));
    g.addColorStop(1, rgba(c, 0));
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    ctx.restore();
  }
  function node(ctx, x, y, s, c) {
    glow(ctx, x, y, 260 * s, c, 0.1);
    glow(ctx, x, y, 84 * s, c, 0.38);
    glow(ctx, x, y, 26 * s, SPEC.core, 0.95);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = "rgba(255,255,255,0.96)";
    ctx.beginPath();
    ctx.arc(x, y, 4.4 * s * Math.sqrt(K), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // The dark ground and the darkened corners are painted over the whole canvas by drawArt,
  // so a picture can be placed at any size and position without an edge showing.
  function ground(ctx, w, h) {
    ctx.fillStyle = "#05070e";
    ctx.fillRect(0, 0, w, h);
    const lin = ctx.createLinearGradient(0, 0, 0, h);
    lin.addColorStop(0, "rgba(14,18,40,0.55)");
    lin.addColorStop(0.55, "rgba(6,8,18,0)");
    ctx.fillStyle = lin;
    ctx.fillRect(0, 0, w, h);
  }
  function backdrop(ctx, fx, fy) {
    glow(ctx, W * 0.16, H * 0.02, 1050, SPEC.violet, 0.11);
    glow(ctx, fx, fy, 1250, SPEC.blue, 0.05);
    glow(ctx, fx, fy, 760, SPEC.site, 0.05);
  }
  function vignette() {}
  function corners(ctx, w, h) {
    const v = ctx.createRadialGradient(w / 2, h / 2, h * 0.42, w / 2, h / 2, w * 0.74);
    v.addColorStop(0, "rgba(3,4,10,0)");
    v.addColorStop(1, "rgba(3,4,10,0.62)");
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, w, h);
  }
  // Faint far strands for depth.
  function depth(ctx, rand, cy) {
    for (let i = 0; i < 7; i++) {
      const y0 = cy + (rand() - 0.5) * H * 0.9;
      const a = 60 + rand() * 120;
      const f = 0.5 + rand() * 0.9;
      const ph = rand() * 6.28;
      const pts = [];
      for (let x = -40; x <= W + 40; x += 10) {
        pts.push([x, y0 + a * Math.sin((x / W) * 6.28 * f + ph)]);
      }
      const c = ramp(rand());
      stroke(ctx, pts, rgba(c, 0.03), 26 * K, 22);
      stroke(ctx, pts, rgba(c, 0.05), 1.1 * K, 0);
    }
  }
  function dust(ctx, rand, n) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < n; i++) {
      const x = rand() * W;
      const y = rand() * H;
      const r = (0.5 + rand() * 1.1) * Math.sqrt(K);
      ctx.fillStyle = rgba(ramp(x / W), 0.05 + rand() * 0.16);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 6.283);
      ctx.fill();
    }
    ctx.restore();
  }
  function colourStops(x0, x1, alphaAt, shift) {
    const stops = [];
    const n = 10;
    for (let i = 0; i <= n; i++) {
      const x = mix(x0, x1, i / n);
      stops.push([x, ramp(x / W + (shift || 0)), alphaAt(x)]);
    }
    return stops;
  }

  // ------------------------------------------------------------------
  // 1. The path: five points on one line, strands leaving between them.
  // ------------------------------------------------------------------
  function pathArt(ctx, rand) {
    const cy = H * 0.52;
    const base = (x) => cy + 52 * Math.sin((x / W) * Math.PI * 1.5 + 0.5);
    const nodes = [0.15, 0.325, 0.5, 0.675, 0.85].map((t) => t * W);
    const gap = 0.175 * W;
    backdrop(ctx, nodes[4], base(nodes[4]));
    depth(ctx, rand, cy);
    dust(ctx, rand, 150);
    const env = (x) => {
      let m = 1;
      for (const n of nodes) {
        m = Math.min(m, Math.abs(x - n) / (gap * 0.5));
      }
      return smooth(Math.min(1, m));
    };
    const leave = [8, 7, 5, 4];
    const stay = 8;
    const plan = [];
    leave.forEach((count, k) => {
      for (let j = 0; j < count; j++) {
        plan.push(k);
      }
    });
    for (let j = 0; j < stay; j++) {
      plan.push(-1);
    }
    plan.forEach((k, i) => {
      const side = i % 2 === 0 ? 1 : -1;
      const amp = side * (8 + rand() * 46);
      const f = 1.3 + rand() * 2.1;
      const ph = rand() * 6.283;
      const wide = (x) => 1.55 - 0.75 * clamp(x / W);
      const off = (x) => amp * wide(x) * Math.sin((x / W) * 6.283 * f + ph) * (0.05 + 0.95 * env(x));
      const calm = (x) => 0.4 + 0.6 * smooth((x - W * 0.05) / (W * 0.62));
      const pts = [];
      if (k < 0) {
        for (let x = -40; x <= W + 40; x += 6) {
          pts.push([x, base(x) + off(x) * (x > nodes[4] ? 0.55 : 1)]);
        }
        const stops = colourStops(-40, W + 40, calm);
        filament(ctx, pts, stops, 1.7, 1);
        return;
      }
      const xe = nodes[k] + gap * (0.22 + rand() * 0.34);
      const len = W * (0.1 + rand() * 0.1);
      const dir = Math.sign(off(xe + 20)) || side;
      const reach = 150 + rand() * 210;
      for (let x = -40; x <= xe + len; x += 6) {
        const t = clamp((x - xe) / len);
        // once a strand has left, it stops following the bundle
        const follow = off(x) * (1 - smooth(t * 1.4));
        const hold = off(xe) * smooth(t * 1.4);
        pts.push([x, base(x) + follow + hold + dir * reach * Math.pow(t, 2.1)]);
      }
      const end = xe + len;
      const stops = colourStops(-40, end, (x) => {
        const t = clamp((x - xe) / len);
        return 0.9 * calm(x) * (1 - smooth(t)) * (1 - 0.3 * smooth(t * 3));
      });
      filament(ctx, pts, stops, 1.45, 0.92);
    });
    const sizes = [0.62, 0.68, 0.76, 0.86, 1.25];
    nodes.forEach((x, i) => {
      node(ctx, x, base(x), sizes[i], i === 4 ? SPEC.site : ramp(x / W));
    });
    vignette(ctx);
  }

  // ------------------------------------------------------------------
  // 2. Phone tag: two strands reach toward each other in turn, then meet.
  // ------------------------------------------------------------------
  function tagArt(ctx, rand) {
    const cy = H * 0.5;
    const xm = W * 0.79;
    const P = W * 0.22;
    const xc0 = xm - 3 * P;
    const A = 238;
    const crossings = [xc0, xc0 + P, xc0 + 2 * P];
    const join = (x) => 1 - smooth((x - (xm - P * 0.5)) / (P * 0.5)) * 0.999;
    const wave = (x) => -Math.sin((Math.PI * (x - xc0)) / P) * A * (x > xm - P * 0.5 ? 0.35 + 0.65 * join(x) : 1);
    backdrop(ctx, xm, cy);
    depth(ctx, rand, cy);
    dust(ctx, rand, 150);
    const pinch = (x) => 0.08 + 0.92 * smooth((xm - x) / (W * 0.2));
    const bundle = (sign, colours, back) => {
      // behind: the strand dims where it passes under the other one
      const under = (x) => {
        let a = 1;
        crossings.forEach((xc, i) => {
          if (back(i)) {
            a = Math.min(a, 0.1 + 0.9 * smooth((Math.abs(x - xc) - 26) / 70));
          }
        });
        return a;
      };
      for (let i = 0; i < 10; i++) {
        const amp = (i % 2 === 0 ? 1 : -1) * (5 + rand() * 40);
        const f = 1.2 + rand() * 2.2;
        const ph = rand() * 6.283;
        const pts = [];
        for (let x = -40; x <= xm; x += 5) {
          pts.push([x, cy + sign * wave(x) + amp * Math.sin((x / W) * 6.283 * f + ph) * pinch(x)]);
        }
        const stops = [];
        const n = 90;
        for (let j = 0; j <= n; j++) {
          const t = j / n;
          const x = mix(-40, xm, t);
          stops.push([x, mixC(colours[0], colours[1], t), (0.5 + 0.5 * smooth(t * 1.1)) * under(x)]);
        }
        filament(ctx, pts, stops, 1.6, 0.66);
      }
    };
    bundle(1, [SPEC.lav, SPEC.lavS], (i) => i % 2 === 0);
    bundle(-1, [SPEC.aqua, SPEC.mint], (i) => i % 2 === 1);
    // after they meet: one line
    for (let i = 0; i < 7; i++) {
      const amp = (i % 2 === 0 ? 1 : -1) * (1 + rand() * 6);
      const f = 2 + rand() * 3;
      const ph = rand() * 6.283;
      const pts = [];
      for (let x = xm; x <= W + 40; x += 5) {
        pts.push([x, cy + amp * Math.sin((x / W) * 6.283 * f + ph) * smooth((x - xm) / 170)]);
      }
      filament(ctx, pts, [
        [xm, SPEC.core, 1],
        [mix(xm, W + 40, 0.5), SPEC.mint, 0.95],
        [W + 40, SPEC.site, 0.82],
      ], 1.7, 1);
    }
    node(ctx, xm, cy, 1.35, SPEC.site);
    vignette(ctx);
  }

  // ------------------------------------------------------------------
  // 3. Booking: a calendar of dim squares, one lit, a strand arriving.
  // ------------------------------------------------------------------
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function gridArt(ctx, rand) {
    const cols = 7;
    const rows = 4;
    const s = 132;
    const gp = 30;
    const gw = cols * s + (cols - 1) * gp;
    const gh = rows * s + (rows - 1) * gp;
    const gx = W * 0.925 - gw;
    const gy = (H - gh) / 2 + 18;
    const lit = [2, 1];
    const lx = gx + lit[0] * (s + gp);
    const ly = gy + lit[1] * (s + gp);
    const fx = lx + s / 2;
    const fy = ly + s / 2;
    backdrop(ctx, fx, fy);
    depth(ctx, rand, H * 0.5);
    dust(ctx, rand, 120);
    const taken = new Set(["0,0", "3,0", "4,0", "5,1", "0,2", "3,2", "4,2", "6,2", "2,3", "5,3"]);
    // weekday marks
    ctx.save();
    for (let c = 0; c < cols; c++) {
      ctx.fillStyle = "rgba(185,196,218,0.2)";
      roundRect(ctx, gx + c * (s + gp) + s / 2 - 20, gy - 40, 40, 5, 2.5);
      ctx.fill();
    }
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (c === lit[0] && r === lit[1]) {
          continue;
        }
        const x = gx + c * (s + gp);
        const y = gy + r * (s + gp);
        const near = 1 - clamp(Math.hypot(x + s / 2 - fx, y + s / 2 - fy) / 620);
        const busy = taken.has(c + "," + r);
        roundRect(ctx, x, y, s, s, 24);
        ctx.fillStyle = busy ? rgba(SPEC.peri, 0.085 + near * 0.03) : rgba([255, 255, 255], 0.02 + near * 0.012);
        ctx.fill();
        ctx.lineWidth = 1.6 * K;
        ctx.strokeStyle = rgba([200, 212, 240], 0.1 + near * 0.1);
        ctx.stroke();
        if (busy) {
          ctx.fillStyle = rgba(SPEC.peri, 0.2);
          roundRect(ctx, x + 22, y + 26, s - 64, 7, 3.5);
          ctx.fill();
          ctx.fillStyle = rgba(SPEC.peri, 0.11);
          roundRect(ctx, x + 22, y + 44, s - 84, 7, 3.5);
          ctx.fill();
        }
      }
    }
    ctx.restore();
    // the strand arrives from the left
    const x0 = -40;
    const y0 = H * 0.71;
    const x1 = lx + 4;
    const y1 = fy;
    const pinch = (x) => 0.06 + 0.94 * smooth((x1 - x) / 520);
    for (let i = 0; i < 12; i++) {
      const amp = (i % 2 === 0 ? 1 : -1) * (4 + rand() * 30);
      const f = 1.6 + rand() * 2.6;
      const ph = rand() * 6.283;
      const pts = [];
      for (let x = x0; x <= x1; x += 5) {
        const t = (x - x0) / (x1 - x0);
        const y = mix(y0, y1, smooth(t)) + 34 * Math.sin(t * Math.PI * 2) * (1 - t);
        pts.push([x, y + amp * Math.sin(t * 6.283 * f + ph) * pinch(x)]);
      }
      const stops = [];
      for (let j = 0; j <= 10; j++) {
        const t = j / 10;
        const x = mix(x0, x1, t);
        stops.push([x, t > 0.86 ? mixC(SPEC.mint, SPEC.site, (t - 0.86) / 0.14) : ramp(t * 1.12), 0.5 + 0.5 * smooth(t * 1.3)]);
      }
      filament(ctx, pts, stops, 1.6, 0.95);
    }
    // the lit square
    glow(ctx, fx, fy, 520, SPEC.site, 0.12);
    glow(ctx, fx, fy, 230, SPEC.site, 0.22);
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.filter = "blur(14px)";
    ctx.fillStyle = rgba(SPEC.site, 0.5);
    roundRect(ctx, lx - 3, ly - 3, s + 6, s + 6, 26);
    ctx.fill();
    ctx.restore();
    ctx.save();
    const fill = ctx.createLinearGradient(lx, ly, lx + s, ly + s);
    fill.addColorStop(0, "#d9fff2");
    fill.addColorStop(0.45, "#7dffd6");
    fill.addColorStop(1, "#3dffc0");
    ctx.fillStyle = fill;
    roundRect(ctx, lx, ly, s, s, 24);
    ctx.fill();
    ctx.fillStyle = "rgba(5,7,14,0.7)";
    roundRect(ctx, lx + 22, ly + 26, s - 64, 8, 4);
    ctx.fill();
    ctx.fillStyle = "rgba(5,7,14,0.36)";
    roundRect(ctx, lx + 22, ly + 46, s - 84, 8, 4);
    ctx.fill();
    ctx.restore();
    vignette(ctx);
  }

  // ------------------------------------------------------------------
  // 4. Marketing: several coloured strands run to one point. Some arrive.
  // ------------------------------------------------------------------
  function sourceArt(ctx, rand, o) {
    const cx = W * 0.8;
    const cy = H * 0.5;
    backdrop(ctx, cx, cy);
    depth(ctx, rand, cy);
    dust(ctx, rand, 150);
    // variant "few": five strands, two arrive
    const lanes = o && o.variant === "few" ? [
      { y: 0.13, c: [SPEC.aqua, SPEC.mint], reach: 0.47 },
      { y: 0.3, c: [SPEC.blue, SPEC.aqua], reach: 1 },
      { y: 0.48, c: [SPEC.peri, SPEC.blue], reach: 0.63 },
      { y: 0.68, c: [SPEC.lavS, SPEC.peri], reach: 0.37 },
      { y: 0.86, c: [SPEC.lav, SPEC.lavS], reach: 1 },
    ] : [
      { y: 0.2, c: [SPEC.lav, SPEC.lavS], reach: 1 },
      { y: 0.31, c: [SPEC.lavS, SPEC.peri], reach: 0.5 },
      { y: 0.42, c: [SPEC.peri, SPEC.blue], reach: 1 },
      { y: 0.53, c: [SPEC.blue, SPEC.aqua], reach: 0.66 },
      { y: 0.64, c: [SPEC.aqua, SPEC.mint], reach: 1 },
      { y: 0.75, c: [SPEC.mint, SPEC.aqua], reach: 0.4 },
      { y: 0.86, c: [SPEC.lav, SPEC.blue], reach: 0.58 },
    ];
    for (const lane of lanes) {
      const y0 = lane.y * H;
      const n = lane.reach === 1 ? 7 : 6;
      for (let i = 0; i < n; i++) {
        const amp = (i % 2 === 0 ? 1 : -1) * (3 + rand() * 17);
        const f = 2 + rand() * 3;
        const ph = rand() * 6.283;
        const pts = [];
        const xEnd = lane.reach === 1 ? cx : mix(-40, cx, lane.reach + (rand() - 0.5) * 0.1);
        const fray = (rand() - 0.5) * 2;
        for (let x = -40; x <= xEnd; x += 5) {
          const t = (x + 40) / (cx + 40);
          const y = mix(y0, cy, mix(Math.pow(clamp(t), 2.3), smooth(t), 0.3));
          const pinch = lane.reach === 1 ? 0.04 + 0.96 * smooth((cx - x) / 620) : 1;
          const tt = lane.reach === 1 ? 0 : smooth((x - (xEnd - W * 0.16)) / (W * 0.16));
          pts.push([x, y + amp * Math.sin(t * 6.283 * f + ph) * pinch + fray * 46 * tt * tt]);
        }
        const stops = [];
        for (let j = 0; j <= 10; j++) {
          const t = j / 10;
          const x = mix(-40, xEnd, t);
          const a = lane.reach === 1 ? 0.6 + 0.4 * smooth(t * 1.2) : 0.62 * (1 - smooth((t - 0.45) / 0.55));
          stops.push([x, mixC(lane.c[0], lane.c[1], t), a]);
        }
        filament(ctx, pts, stops, 1.55, lane.reach === 1 ? 0.98 : 0.86);
      }
    }
    // what arrived carries on as one line
    for (let i = 0; i < 7; i++) {
      const amp = (i % 2 === 0 ? 1 : -1) * (1 + rand() * 6);
      const f = 2 + rand() * 3;
      const ph = rand() * 6.283;
      const pts = [];
      for (let x = cx; x <= W + 40; x += 5) {
        pts.push([x, cy + amp * Math.sin((x / W) * 6.283 * f + ph) * smooth((x - cx) / 170)]);
      }
      filament(ctx, pts, [
        [cx, SPEC.core, 1],
        [mix(cx, W + 40, 0.5), SPEC.mint, 0.95],
        [W + 40, SPEC.site, 0.82],
      ], 1.75, 1);
    }
    node(ctx, cx, cy, 1.4, SPEC.site);
    vignette(ctx);
  }

  // ------------------------------------------------------------------
  // Helpers for strands that run in any direction.
  // ------------------------------------------------------------------
  // stops: [t, colour, alpha], with t from 0 at the first point to 1 at the last
  function gradLine(ctx, p0, p1, stops, k) {
    const g = ctx.createLinearGradient(p0[0], p0[1], p1[0], p1[1]);
    for (const s of stops) {
      g.addColorStop(clamp(s[0]), rgba(s[1], s[2] * k));
    }
    return g;
  }
  function filamentL(ctx, pts, stops, w, k) {
    const ww = (w || 1.5) * K * 1.45;
    const kk = k === undefined ? 1 : k;
    const p0 = pts[0];
    const p1 = pts[pts.length - 1];
    stroke(ctx, pts, gradLine(ctx, p0, p1, stops, 0.05 * kk), ww * 15, 18);
    stroke(ctx, pts, gradLine(ctx, p0, p1, stops, 0.17 * kk), ww * 4.2, 5);
    stroke(ctx, pts, gradLine(ctx, p0, p1, stops, 0.9 * kk), ww, 0);
  }
  // A bundle of filaments from a to b: loose on the way, tight where it arrives.
  // o: c [from, to] colours, n filaments, amp looseness, bend sideways sweep, pinch (share of the
  // way over which it tightens), tightStart, a0 starting alpha, w width, k strength.
  function bundleTo(ctx, rand, a, b, o) {
    const n = o.n || 6;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy);
    const nx = -dy / len;
    const ny = dx / len;
    const a0 = o.a0 === undefined ? 0.5 : o.a0;
    const steps = Math.max(24, Math.round(len / 6));
    for (let i = 0; i < n; i++) {
      const amp = (i % 2 === 0 ? 1 : -1) * ((o.amp0 || 4) + rand() * (o.amp === undefined ? 26 : o.amp));
      const f = 1.4 + rand() * 2.4;
      const ph = rand() * 6.283;
      const pts = [];
      for (let j = 0; j <= steps; j++) {
        const t = j / steps;
        const bend = (o.bend || 0) * Math.sin(Math.PI * t);
        const tight = 0.05 + 0.95 * smooth((1 - t) / (o.pinch || 0.45));
        const start = o.tightStart ? 0.05 + 0.95 * smooth(t / 0.3) : 1;
        const off = bend + amp * Math.sin(t * 6.283 * f + ph) * tight * start;
        pts.push([a[0] + dx * t + nx * off, a[1] + dy * t + ny * off]);
      }
      const stops = [];
      for (let j = 0; j <= 10; j++) {
        const t = j / 10;
        stops.push([t, mixC(o.c[0], o.c[1], t), a0 + (1 - a0) * smooth(t * 1.2)]);
      }
      filamentL(ctx, pts, stops, o.w || 1.55, o.k === undefined ? 0.95 : o.k);
    }
  }
  function bar(ctx, x, y, w, h, style) {
    ctx.fillStyle = style;
    roundRect(ctx, x, y, w, h, h / 2);
    ctx.fill();
  }
  // A shape filled with the site's green light, with a soft glow under it.
  function litShape(ctx, x, y, w, h, r) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.filter = "blur(14px)";
    ctx.fillStyle = rgba(SPEC.site, 0.5);
    roundRect(ctx, x - 3, y - 3, w + 6, h + 6, r + 2);
    ctx.fill();
    ctx.restore();
    ctx.save();
    const fill = ctx.createLinearGradient(x, y, x + w, y + h);
    fill.addColorStop(0, "#d9fff2");
    fill.addColorStop(0.45, "#7dffd6");
    fill.addColorStop(1, "#3dffc0");
    ctx.fillStyle = fill;
    roundRect(ctx, x, y, w, h, r);
    ctx.fill();
    ctx.restore();
  }
  // The one line that carries on to the right edge after strands have met.
  function carryOn(ctx, rand, x0, y) {
    for (let i = 0; i < 7; i++) {
      const amp = (i % 2 === 0 ? 1 : -1) * (1 + rand() * 6);
      const f = 2 + rand() * 3;
      const ph = rand() * 6.283;
      const pts = [];
      for (let x = x0; x <= W + 40; x += 5) {
        pts.push([x, y + amp * Math.sin((x / W) * 6.283 * f + ph) * smooth((x - x0) / 170)]);
      }
      filament(ctx, pts, [
        [x0, SPEC.core, 1],
        [mix(x0, W + 40, 0.5), SPEC.mint, 0.95],
        [W + 40, SPEC.site, 0.82],
      ], 1.7, 1);
    }
  }

  // ------------------------------------------------------------------
  // 5. The map: faint streets, a few dim points, one point every strand runs to.
  // ------------------------------------------------------------------
  function pinArt(ctx, rand, o) {
    const fx = W * 0.66;
    const fy = H * 0.5;
    backdrop(ctx, fx, fy);
    dust(ctx, rand, 110);
    const ang = -0.19;
    const su = 168;
    const sv = 214;
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(ang);
    ctx.lineCap = "round";
    const seg = 56;
    const street = (along, k, step) => {
      const main = k % 3 === 0;
      for (let s = -1700; s < 1700; s += seg) {
        if (!main && rand() < 0.16) {
          continue;
        }
        const u = along ? s + seg / 2 : k * step;
        const v = along ? k * step : s + seg / 2;
        const near = Math.pow(1 - clamp(Math.hypot(u, v) / 1250), 1.7);
        ctx.strokeStyle = rgba([200, 212, 240], (main ? 0.07 : 0.04) + (main ? 0.3 : 0.19) * near);
        ctx.lineWidth = (main ? 3.4 : 1.7) * K;
        ctx.beginPath();
        if (along) {
          ctx.moveTo(s, k * step);
          ctx.lineTo(s + seg - 6, k * step);
        } else {
          ctx.moveTo(k * step, s);
          ctx.lineTo(k * step, s + seg - 6);
        }
        ctx.stroke();
      }
    };
    for (let k = -9; k <= 9; k++) {
      street(true, k, sv);
      street(false, k, su);
    }
    // other places on the map
    const others = [[2, -1], [-3, 1], [-1, -2], [3, 2], [-5, -1], [1, 2], [4, -2], [-2, 3]];
    for (const [a, b] of others) {
      const x = a * su;
      const y = b * sv;
      glow(ctx, x, y, 96, SPEC.peri, 0.26);
      ctx.fillStyle = rgba([205, 216, 242], 0.74);
      ctx.beginPath();
      ctx.arc(x, y, 8.5 * Math.sqrt(K), 0, 6.283);
      ctx.fill();
    }
    ctx.restore();
    const from = [
      [[-40, H * 0.13], 70, [SPEC.lav, SPEC.lavS]],
      [[-40, H * 0.5], -46, [SPEC.lavS, SPEC.peri]],
      [[-40, H * 0.88], -80, [SPEC.peri, SPEC.blue]],
      [[W * 0.2, -40], -90, [SPEC.blue, SPEC.aqua]],
      [[W * (o.share ? 0.1 : 0.31), H + 40], 84, [SPEC.aqua, SPEC.mint]],
    ];
    from.forEach(([a, bend, c], i) => {
      // on the share picture the strand from the top would run through the title
      if (!(o.share && i === 3)) {
        bundleTo(ctx, rand, a, [fx, fy], { amp: 24, bend, c, n: 6, pinch: 0.5 });
      }
    });
    node(ctx, fx, fy, 1.5, SPEC.site);
  }

  // ------------------------------------------------------------------
  // 6. Callbacks: three tries leave the line and come back. The third lands.
  // ------------------------------------------------------------------
  function hopsArt(ctx, rand) {
    const cy = H * 0.72;
    const xs = [0.12, 0.345, 0.57, 0.795].map((t) => t * W);
    const xm = xs[3];
    backdrop(ctx, xm, cy);
    depth(ctx, rand, H * 0.5);
    dust(ctx, rand, 150);
    // the line the calls come back to
    for (let i = 0; i < 6; i++) {
      const amp = (i % 2 === 0 ? 1 : -1) * (2 + rand() * 9);
      const f = 1.5 + rand() * 2.5;
      const ph = rand() * 6.283;
      const pts = [];
      for (let x = -40; x <= xm; x += 6) {
        pts.push([x, cy + amp * Math.sin((x / W) * 6.283 * f + ph) * (0.1 + 0.9 * smooth((xm - x) / 400))]);
      }
      filament(ctx, pts, colourStops(-40, xm, (x) => 0.3 + 0.45 * smooth((x + 40) / (xm + 40))), 1.4, 0.75);
    }
    const heights = [372, 304, 430];
    for (let k = 0; k < 3; k++) {
      const x0 = xs[k];
      const x1 = xs[k + 1];
      const last = k === 2;
      for (let i = 0; i < 8; i++) {
        const amp = (i % 2 === 0 ? 1 : -1) * (4 + rand() * 30);
        const f = 1 + rand() * 1.8;
        const ph = rand() * 6.283;
        const pts = [];
        for (let x = x0; x <= x1; x += 4) {
          const t = (x - x0) / (x1 - x0);
          const lift = Math.sin(Math.PI * Math.pow(t, 1.16));
          pts.push([x, cy - heights[k] * Math.pow(lift, 0.92) + amp * Math.sin(t * 6.283 * f + ph) * lift]);
        }
        const stops = [];
        for (let j = 0; j <= 10; j++) {
          const t = j / 10;
          const x = mix(x0, x1, t);
          const c = last && t > 0.8 ? mixC(SPEC.mint, SPEC.site, (t - 0.8) / 0.2) : ramp((x / W) * 1.12);
          stops.push([x, c, last ? 0.6 + 0.4 * smooth(t * 1.3) : 0.72 - 0.34 * smooth((t - 0.5) / 0.5)]);
        }
        filament(ctx, pts, stops, 1.55, last ? 1 : 0.84);
      }
    }
    node(ctx, xs[0], cy, 0.5, ramp(xs[0] / W));
    node(ctx, xs[1], cy, 0.56, ramp(xs[1] / W));
    node(ctx, xs[2], cy, 0.62, ramp(xs[2] / W));
    carryOn(ctx, rand, xm, cy);
    node(ctx, xm, cy, 1.4, SPEC.site);
  }

  // ------------------------------------------------------------------
  // 7. The answer: strands from several pages run into one panel. One line is lit.
  // ------------------------------------------------------------------
  function sheet(ctx, x, y, w, h, near) {
    roundRect(ctx, x, y, w, h, 20);
    ctx.fillStyle = rgba([255, 255, 255], 0.024 + near * 0.014);
    ctx.fill();
    ctx.lineWidth = 1.6 * K;
    ctx.strokeStyle = rgba([200, 212, 240], 0.13 + near * 0.1);
    ctx.stroke();
  }
  function answerArt(ctx, rand, o) {
    const px = W * 0.585;
    const py = H * 0.2;
    const pw = W * 0.335;
    const ph = H * 0.6;
    const rowH = ph / 7;
    const lx = px + 72;
    const ly = py + rowH * 3;
    const lw = (pw - 144) * 0.9;
    backdrop(ctx, lx + lw / 2, ly);
    depth(ctx, rand, H * 0.5);
    dust(ctx, rand, 120);
    const pages = [
      { x: W * 0.075, y: H * 0.1 },
      { x: W * 0.15, y: H * 0.33 },
      { x: W * 0.065, y: H * 0.56 },
      { x: W * 0.14, y: H * 0.77 },
    ];
    ctx.save();
    for (const p of pages) {
      sheet(ctx, p.x, p.y, 176, 150, 0.85);
      bar(ctx, p.x + 26, p.y + 34, 92, 8, rgba(SPEC.peri, 0.34));
      bar(ctx, p.x + 26, p.y + 62, 124, 7, rgba(SPEC.peri, 0.19));
      bar(ctx, p.x + 26, p.y + 86, 104, 7, rgba(SPEC.peri, 0.19));
      bar(ctx, p.x + 26, p.y + 110, 68, 7, rgba(SPEC.peri, 0.19));
    }
    // the panel the answer is written in
    sheet(ctx, px, py, pw, ph, 1);
    const widths = [0.84, 0.66, 0.9, 0.74, 0.58, 0.8];
    widths.forEach((wd, r) => {
      if (r !== 2) {
        bar(ctx, lx, py + rowH * (r + 1) - 6, (pw - 144) * wd, 12, rgba([200, 212, 240], r < 2 ? 0.2 : 0.14));
      }
    });
    ctx.restore();
    const cols = [
      [SPEC.lav, SPEC.lavS],
      [SPEC.lavS, SPEC.peri],
      [SPEC.peri, SPEC.aqua],
      [SPEC.blue, SPEC.mint],
    ];
    pages.forEach((p, i) => {
      const a = [p.x + 176, p.y + 75];
      const bend = (i < 2 ? -1 : 1) * (36 + rand() * 44);
      // on the share picture the strand from the top page would run under the title
      if (o.share && i === 0) {
        return;
      }
      bundleTo(ctx, rand, a, [lx - 6, ly], { amp: 20, bend, c: cols[i], n: 5, pinch: 0.5, tightStart: true });
    });
    glow(ctx, lx + lw / 2, ly, 520, SPEC.site, 0.1);
    glow(ctx, lx + lw / 2, ly, 250, SPEC.site, 0.14);
    litShape(ctx, lx, ly - 9, lw, 18, 9);
    node(ctx, lx, ly, 0.82, SPEC.site);
  }

  // ------------------------------------------------------------------
  // 8. The page: a strand runs down a page of rows and lights each one it passes.
  //    variant "card": a profile card whose fields light up from the top.
  // ------------------------------------------------------------------
  function pageArt(ctx, rand, o) {
    if (o.variant === "card") {
      const x0 = W * 0.5;
      const y0 = H * 0.17;
      const cw = W * 0.4;
      const ch = H * 0.66;
      const ax = x0 + 64;
      const ay = y0 + 62;
      const as = 128;
      backdrop(ctx, ax + as / 2, ay + as / 2);
      depth(ctx, rand, H * 0.5);
      dust(ctx, rand, 120);
      ctx.save();
      sheet(ctx, x0, y0, cw, ch, 1);
      bar(ctx, ax + as + 40, ay + 26, 330, 18, rgba(SPEC.core, 0.78));
      bar(ctx, ax + as + 40, ay + 70, 214, 11, rgba([200, 212, 240], 0.24));
      const fy0 = ay + as + 74;
      const gap = (y0 + ch - 64 - fy0) / 4;
      const values = [0.82, 0.58, 0.74, 0.5, 0.66];
      const lit = [SPEC.peri, SPEC.aqua, SPEC.mint];
      values.forEach((wd, i) => {
        const y = fy0 + i * gap;
        bar(ctx, ax, y - 5, 96, 10, rgba([200, 212, 240], 0.17));
        const full = cw - 128 - 150;
        if (i < 3) {
          ctx.save();
          ctx.globalCompositeOperation = "lighter";
          ctx.filter = "blur(10px)";
          bar(ctx, ax + 150, y - 7, full * wd, 14, rgba(lit[i], 0.3));
          ctx.restore();
          bar(ctx, ax + 150, y - 7, full * wd, 14, rgba(lit[i], 0.8 - i * 0.12));
        } else {
          bar(ctx, ax + 150, y - 6, full * wd, 12, rgba([200, 212, 240], 0.13));
        }
      });
      ctx.restore();
      bundleTo(ctx, rand, [-40, H * 0.72], [ax + 4, ay + as / 2], { amp: 32, bend: 110, c: [SPEC.lav, SPEC.aqua], k: 0.8, n: 9, pinch: 0.5 });
      glow(ctx, ax + as / 2, ay + as / 2, 480, SPEC.site, 0.11);
      glow(ctx, ax + as / 2, ay + as / 2, 220, SPEC.site, 0.2);
      litShape(ctx, ax, ay, as, as, 26);
      return;
    }
    const px = W * 0.555;
    const py = H * 0.075;
    const pw = W * 0.3;
    const ph = H * 0.85;
    const rows = 9;
    const top = py + 104;
    const rowH = (ph - 170) / (rows - 1);
    const mx = px + 74;
    const head = 5;
    const hy = top + head * rowH;
    backdrop(ctx, mx, hy);
    depth(ctx, rand, H * 0.5);
    dust(ctx, rand, 120);
    ctx.save();
    sheet(ctx, px, py, pw, ph, 1);
    const widths = [0.72, 0.9, 0.6, 0.8, 0.68, 0.86, 0.56, 0.76, 0.64];
    for (let r = 0; r < rows; r++) {
      const y = top + r * rowH;
      const full = pw - 74 - 60 - 64;
      if (r <= head) {
        const fresh = 0.45 + 0.55 * (r / head);
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.filter = "blur(9px)";
        bar(ctx, mx + 60, y - 7, full * widths[r], 14, rgba(ramp(0.35 + r * 0.11), 0.26 * fresh));
        ctx.restore();
        bar(ctx, mx + 60, y - 7, full * widths[r], 14, rgba(ramp(0.35 + r * 0.11), 0.34 + 0.46 * fresh));
      } else {
        bar(ctx, mx + 60, y - 6, full * widths[r], 12, rgba([200, 212, 240], 0.13));
        ctx.lineWidth = 1.6 * K;
        ctx.strokeStyle = rgba([200, 212, 240], 0.24);
        roundRect(ctx, mx - 13, y - 13, 26, 26, 7);
        ctx.stroke();
      }
    }
    ctx.restore();
    // one path: in from the side, over the first row, then straight down the markers
    const p0 = o.share ? [W * 0.2, -70] : [-40, H * 0.4];
    const p1 = o.share ? [mx - 20, -50] : [mx - 40, H * 0.015];
    const p2 = [mx, top];
    const N = 160;
    for (let i = 0; i < 9; i++) {
      const amp = (i % 2 === 0 ? 1 : -1) * (4 + rand() * 30);
      const f = 1.4 + rand() * 2.2;
      const ph0 = rand() * 6.283;
      const pts = [];
      for (let j = 0; j <= N; j++) {
        const t = j / N;
        const u = 1 - t;
        const x = u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0];
        const y = u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1];
        const tx = 2 * u * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
        const ty = 2 * u * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
        const tl = Math.hypot(tx, ty) || 1;
        const off = amp * Math.sin(t * 6.283 * f + ph0) * (0.04 + 0.96 * smooth((1 - t) / 0.42));
        pts.push([x - (ty / tl) * off, y + (tx / tl) * off]);
      }
      for (let y = top + 6; y <= hy; y += 6) {
        pts.push([mx + amp * 0.05 * Math.sin((y / H) * 6.283 * 3 + ph0), y]);
      }
      filamentL(ctx, pts, [
        [0, SPEC.lav, 0.45],
        [0.35, SPEC.lavS, 0.7],
        [0.6, SPEC.peri, 0.92],
        [0.8, SPEC.aqua, 1],
        [1, SPEC.mint, 1],
      ], 1.55, 0.9);
    }
    for (let r = 0; r < head; r++) {
      node(ctx, mx, top + r * rowH, 0.42 + r * 0.035, ramp(0.35 + r * 0.11));
    }
    node(ctx, mx, hy, 1.15, SPEC.site);
  }

  // ------------------------------------------------------------------
  // 9. The check: a loose band passes three openings, each narrower, and leaves as one line.
  // ------------------------------------------------------------------
  function gateArt(ctx, rand, o) {
    const cy = H * 0.5;
    const gates = [0.31, 0.47, 0.63].map((t) => t * W);
    const open = [176, 112, 60];
    const xm = W * 0.8;
    backdrop(ctx, xm, cy);
    depth(ctx, rand, cy);
    dust(ctx, rand, 150);
    ctx.save();
    gates.forEach((gx, i) => {
      const half = open[i] / 2;
      const tall = (o.share ? 128 : 250) - i * 16;
      const tone = rgba([205, 216, 242], 0.2 + i * 0.05);
      ctx.fillStyle = tone;
      roundRect(ctx, gx - 7, cy - half - tall, 14, tall, 7);
      ctx.fill();
      roundRect(ctx, gx - 7, cy + half, 14, tall, 7);
      ctx.fill();
      glow(ctx, gx, cy - half, 90, ramp(gx / W + 0.1), 0.22);
      glow(ctx, gx, cy + half, 90, ramp(gx / W + 0.1), 0.22);
    });
    ctx.restore();
    // half-height of the band along the way
    const marks = [
      [-40, 300],
      [gates[0] - 250, 250],
      [gates[0], open[0] * 0.36],
      [(gates[0] + gates[1]) / 2, 112],
      [gates[1], open[1] * 0.36],
      [(gates[1] + gates[2]) / 2, 66],
      [gates[2], open[2] * 0.36],
      [xm, 1.5],
    ];
    const halfAt = (x) => {
      for (let i = 0; i < marks.length - 1; i++) {
        if (x <= marks[i + 1][0]) {
          const t = (x - marks[i][0]) / (marks[i + 1][0] - marks[i][0]);
          return mix(marks[i][1], marks[i + 1][1], smooth(t));
        }
      }
      return marks[marks.length - 1][1];
    };
    const n = 19;
    for (let i = 0; i < n; i++) {
      const lane = (i / (n - 1)) * 2 - 1 + (rand() - 0.5) * 0.08;
      const wob = 0.05 + rand() * 0.13;
      const f = 1.3 + rand() * 2.6;
      const ph = rand() * 6.283;
      const pts = [];
      for (let x = -40; x <= xm; x += 5) {
        const h = halfAt(x);
        pts.push([x, cy + (lane * (1 - wob) + wob * Math.sin((x / W) * 6.283 * f + ph)) * h]);
      }
      const shade = (lane + 1) / 2;
      const stops = [];
      for (let j = 0; j <= 12; j++) {
        const t = j / 12;
        const x = mix(-40, xm, t);
        const c = t > 0.84 ? mixC(SPEC.mint, SPEC.site, (t - 0.84) / 0.16) : mixC(ramp(shade), ramp(shade * 0.5 + t * 0.6), t);
        stops.push([x, c, 0.4 + 0.6 * smooth(t * 1.15)]);
      }
      filament(ctx, pts, stops, 1.5, 0.82);
    }
    carryOn(ctx, rand, xm, cy);
    node(ctx, xm, cy, 1.4, SPEC.site);
  }

  function grain(ctx, rand, w, h, amount) {
    const img = ctx.getImageData(0, 0, w, h);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const n = (rand() - 0.5) * amount;
      d[i] += n;
      d[i + 1] += n;
      d[i + 2] += n;
    }
    ctx.putImageData(img, 0, 0);
  }

  // name: [drawing, its usual seed]. A different seed in posts.json redraws the same idea anew.
  const MOTIFS = {
    path: [pathArt, 11],
    tag: [tagArt, 23],
    grid: [gridArt, 37],
    source: [sourceArt, 51],
    pin: [pinArt, 67],
    hops: [hopsArt, 79],
    answer: [answerArt, 83],
    page: [pageArt, 97],
    gate: [gateArt, 109],
  };

  window.drawArt = function (canvas, motif, opts) {
    const o = opts || {};
    const ctx = canvas.getContext("2d");
    const scale = o.scale || 1;
    K = o.weight || 1;
    ground(ctx, canvas.width, canvas.height);
    ctx.save();
    ctx.setTransform(scale, 0, 0, scale, o.dx || 0, o.dy || 0);
    const entry = MOTIFS[motif];
    entry[0](ctx, mulberry(o.seed || entry[1]), o);
    ctx.restore();
    corners(ctx, canvas.width, canvas.height);
    grain(ctx, mulberry(977), canvas.width, canvas.height, 5);
  };
})();
