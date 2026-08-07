"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/** Nothing stays hidden longer than this, whatever else goes wrong. */
const FAILSAFE_MS = 2500;

/**
 * Scroll reveal. Three guarantees, in order:
 *
 *  1. The element renders in its FINAL state. Hiding requires JS to add
 *     `data-reveal="pending"`, so no-JS and server renders show content.
 *  2. A failsafe timer clears `pending` unconditionally, so a stalled
 *     observer or a paused compositor costs the animation, never content.
 *  3. Elements already on screen at mount still play, one frame later.
 *     Skipping them meant the whole first screen had no motion at all,
 *     which is why the animation read as "nothing is happening".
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

    el.dataset.reveal = "pending";
    el.style.transitionDelay = `${delay}ms`;

    const show = () => {
      el.dataset.reveal = "in";
    };
    const failsafe = window.setTimeout(show, FAILSAFE_MS);

    const rect = el.getBoundingClientRect();
    const onScreen = rect.top < window.innerHeight && rect.bottom > 0;

    if (onScreen) {
      // Already visible: play on the next frame so the browser paints the
      // hidden state first and the transition actually runs.
      const raf = requestAnimationFrame(() => requestAnimationFrame(show));
      return () => {
        cancelAnimationFrame(raf);
        window.clearTimeout(failsafe);
      };
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        show();
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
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
