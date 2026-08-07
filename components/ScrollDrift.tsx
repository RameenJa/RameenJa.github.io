"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { subscribe } from "./scroll-engine";

/**
 * Moves its children as the page scrolls. Sideways by default, which reads
 * far more clearly than vertical drift because nothing else on the page
 * moves that way.
 *
 * Uses the same shared scroll engine as everything else: cached geometry,
 * one rAF loop, transform only.
 */
export default function ScrollDrift({
  children,
  x = 0,
  y = 0,
  className = "",
}: {
  children: ReactNode;
  /** Pixels travelled across the full pass through the viewport. */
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

    return subscribe(o, (p) => {
      const k = (0.5 - p) * 2; // +1 entering → -1 leaving
      i.style.transform = `translate3d(${(k * x).toFixed(1)}px, ${(k * y).toFixed(1)}px, 0)`;
    });
  }, [x, y]);

  return (
    <div ref={outer} className={className}>
      <div ref={inner}>{children}</div>
    </div>
  );
}
