"use client";

import { useEffect, useRef } from "react";
import { subscribePage } from "./scroll-engine";

/**
 * A hairline that fills as you move down the page. Deliberately the one
 * piece of motion that responds to EVERY scroll on EVERY page — the
 * parallax and reveals only fire where there is something to move, which
 * left the résumé and contact pages feeling inert.
 *
 * scaleX on a single fixed element: one composited layer, no layout, no
 * paint. Kept out of the way under prefers-reduced-motion, where a bar
 * jumping around is exactly the kind of thing people turn that setting on
 * to avoid.
 */
export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    return subscribePage((p) => {
      el.style.transform = `scaleX(${p.toFixed(4)})`;
    });
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0"
      style={{ height: 2, zIndex: "var(--z-sticky)" }}
    >
      <div
        ref={bar}
        className="h-full w-full origin-left"
        style={{ background: "var(--color-accent)", transform: "scaleX(0)" }}
      />
    </div>
  );
}
