# Avalon Nexus light engine

The live hero, the three product demos, the converge diagram, the scroll reveals, the film and
the closing logo ignition on the homepage. It is the same code that renders the Avalon Nexus
films, so the homepage and the films stay alike.

| File | What it holds |
| --- | --- |
| `home.js` | `startHome(root)`: brings the homepage to life on markup the page has already rendered. Returns a `stop` function. |
| `stage.js` | The hero scene and the 2D light effects (sparks, comets, glows). |
| `gl.js` | The three.js light: filaments converging on the core, particles, bloom. |
| `ui.js` | The product panels as DOM (sample practice website, front desk portal, patient phone), the mark and the wordmark. |
| `util.js` | Easing, timing and projection helpers. |

## How it is loaded

`components/nexus/nexus-live.tsx` imports `home.js` on demand inside an effect, so three.js stays
out of the first load and Next serves the engine as one of its own script chunks. That keeps it
inside the site's Content Security Policy (`proxy.ts`): no inline engine code, no third-party host.

The markup it drives is in `components/nexus/home-sections.tsx` and its styles are in
`app/nexus-home.css`. The class names (`h-…`, and the panels' `st-`, `wg-`, `pt-`, `rq-`, `ph-`)
and the ids (`stage`, `gl`, `fx`, `fxb`, `world`, `lines`, `core`, `conv`, `frame`, `filmv`,
`playb`, `endv`) are shared by all three, so rename them in all three or not at all.

## What it does when things go wrong

- No WebGL, or frames slower than about 42 ms on average: the hero plays `/nexus/hero-loop.mp4`
  with the captions kept in step.
- Reduced motion: the hero shows a still (`/nexus/hero-poster.jpg`) and nothing animates.
- The engine fails to load: `nexus-live.tsx` removes the `js` class and the page reads as a
  normal static page.

## Rules that are part of the design

- Every name, time and number on the product panels is invented sample data. Keep
  "Illustrative workflow · Sample data" beside every demo.
- The sample practice wears its own colours (navy and white), never Avalon's. The palette is the
  `--s-*` variables in `app/nexus-home.css`; the class `s-clay` switches to the second sample.
- The Avalon Nexus logo is only ever white or black.
- Fonts are asked for by family name (Outfit, Geist, Geist Mono, Bricolage Grotesque) and are
  declared in `app/globals.css` from files in `public/fonts/`.

## Checks

`window.nxHome` is a test hook: `hero(t)` draws the hero at time `t` seconds, `demo.site(t)`,
`demo.portal(t)` and `demo.phone(t)` draw a demo, `conv(t)` draws the converge diagram and
`state()` reports whether the hero is live or on its fallback. `?nofb` in the address keeps the
live hero on even when frames are slow, which is what a screenshot run needs.

These files are plain JavaScript on purpose and are left out of the linter and formatter
(`biome.jsonc`), so they can be compared line for line with the source that renders the films.
