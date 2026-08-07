"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { subscribe } from "./scroll-engine";

/**
 * Moves its children as the page scrolls. Sideways by default, which reads
 * far more clearly than vertical drift because nothing else on the page
 * moves that way.
 *
 * The travel scales down on narrow screens. At full strength a 90px slide
 * pushed content past the right edge of a phone and gave the whole document
 * 70px of horizontal overflow — a sideways scrollbar is a much worse bug
 * than a slightly quieter effect.
 *
 * Uses the shared scroll engine: cached geometry, one rAF loop, transform
 * only.
 */
function travelScale(width: number) {
  if (width < 640) return 0.28;
  if (width < 1024) return 0.6;
  return 1;
}

export default function ScrollDrift({
  children,
  x = 0,
  y = 0,
  className = "",
}: {
  children: ReactNode;
  /** Pixels travelled across the full pass through the viewport, at desktop width. */
  x?: number;
  y?: number;
  className?: string;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;

    let scale = travelScale(window.innerWidth);
    const onResize = () => {
      scale = travelScale(window.innerWidth);
    };
    window.addEventListener("resize", onResize, { passive: true });

    const stop = subscribe(o, (p) => {
      const k = (0.5 - p) * 2; // +1 entering → -1 leaving
      i.style.transform = `translate3d(${(k * x * scale).toFixed(1)}px, ${(k * y * scale).toFixed(1)}px, 0)`;
    });

    return () => {
      window.removeEventListener("resize", onResize);
      stop();
    };
  }, [x, y]);

  return (
    <div ref={outer} className={className}>
      <div ref={inner}>{children}</div>
    </div>
  );
}
