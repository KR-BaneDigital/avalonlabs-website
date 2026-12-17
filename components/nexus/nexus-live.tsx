"use client";

import { useEffect } from "react";

/**
 * Starts the homepage's light: the live hero, the three product demos, the converge diagram,
 * the scroll reveals, the film and the closing logo ignition. The markup is already on the
 * page (home-sections.tsx); this only brings it to life. The engine is loaded on demand so
 * three.js stays out of the first load, and Next serves it as one of its own script chunks,
 * which keeps it inside the site's Content Security Policy.
 */
export function NexusLive() {
  useEffect(() => {
    const html = document.documentElement;
    let cancelled = false;
    let stop: (() => void) | undefined;
    html.classList.add("js");
    import("./engine/home.js")
      .then(({ startHome }) => {
        if (!cancelled) {
          stop = startHome(document);
        }
      })
      .catch(() => {
        // Without the engine the page still reads top to bottom: show everything, move nothing.
        html.classList.remove("js");
      });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);
  return null;
}
