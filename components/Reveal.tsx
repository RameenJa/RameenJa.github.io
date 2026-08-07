"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/** Nothing stays hidden longer than this, whatever else goes wrong. */
const FAILSAFE_MS = 2500;

/**
 * Enhances an already-painted default. Three guarantees, in order:
 *
 *  1. The element renders in its FINAL state. Hiding requires JS to add
 *     `data-reveal="pending"`, so no-JS and server renders show content.
 *  2. Anything already on screen at mount is never hidden at all.
 *  3. A failsafe timer clears `pending` unconditionally. A stalled
 *     IntersectionObserver, a background tab, or a paused compositor
 *     costs the animation and never the content.
 */
export default function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Already on screen: leave it alone, there is nothing to reveal.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    el.dataset.reveal = "pending";
    el.style.transitionDelay = `${delay}ms`;

    const show = () => {
      el.dataset.reveal = "in";
    };

    const failsafe = window.setTimeout(show, FAILSAFE_MS);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        show();
        io.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    io.observe(el);
    return () => {
      window.clearTimeout(failsafe);
      io.disconnect();
    };
  }, [delay]);

  return (
    <Tag ref={ref} className={`reveal ${className}`}>
      {children}
    </Tag>
  );
}
