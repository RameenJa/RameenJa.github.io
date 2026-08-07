"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

type CursorState = "default" | "view" | "play" | "link";

const LABEL: Record<CursorState, string> = {
  default: "",
  view: "View",
  play: "Play",
  link: "",
};

/**
 * A persimmon dot that tracks the pointer exactly and a ring that lags
 * behind it on a spring. Over an image the ring fills and reads VIEW; over
 * video, PLAY; over a link it goes magnetic.
 *
 * Unmounts entirely on coarse pointers and under prefers-reduced-motion,
 * where the system cursor is the correct answer. That is what keeps it off
 * iPhone and iPad rather than leaving a stuck dot on screen.
 */
export default function CustomCursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<CursorState>("default");
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 });

  useEffect(() => {
    if (reduced) return;
    const fine = window.matchMedia("(pointer: fine)");
    const apply = () => setEnabled(fine.matches);
    apply();
    fine.addEventListener("change", apply);
    return () => fine.removeEventListener("change", apply);
  }, [reduced]);

  useEffect(() => {
    const root = document.documentElement;
    if (enabled) root.setAttribute("data-cursor", "custom");
    else root.removeAttribute("data-cursor");
    return () => root.removeAttribute("data-cursor");
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);

      const el = e.target as Element | null;
      const hit = el?.closest?.("[data-cursor-target]") as HTMLElement | null;
      const next = (hit?.dataset.cursorTarget as CursorState) ?? "default";
      setState((prev) => (prev === next ? prev : next));
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
    };
  }, [enabled, visible, x, y]);

  if (!enabled) return null;

  const big = state === "view" || state === "play";
  const ringSize = big ? 116 : state === "link" ? 52 : 34;

  return (
    /* Two bare fixed elements, no full-viewport wrapper.
       `mix-blend-mode: difference` is the obvious way to stay legible over
       both a photograph and the page, and it was tried here. It pulls the
       page into a single blending group in this compositing path and renders
       the entire backdrop black, on the wrapper and on the marks alike. An
       espresso mark with a pale halo reads on paper and on a photograph
       alike, and composites normally. Do not reintroduce the blend mode. */
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 rounded-full"
        style={{
          x,
          y,
          width: 7,
          height: 7,
          marginLeft: -3.5,
          marginTop: -3.5,
          background: "var(--color-accent)",
          boxShadow: "0 0 0 1.5px color-mix(in oklab, var(--color-bg) 85%, transparent)",
          zIndex: "var(--z-cursor)",
        }}
        animate={{ opacity: visible && !big ? 1 : 0 }}
        transition={{ duration: 0.18 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 flex items-center justify-center rounded-full"
        style={{
          x: ringX,
          y: ringY,
          width: ringSize,
          height: ringSize,
          marginLeft: -ringSize / 2,
          marginTop: -ringSize / 2,
          border: big ? "none" : "1.5px solid var(--color-accent)",
          backgroundColor: big ? "var(--color-accent-strong)" : "transparent",
          boxShadow: big
            ? "0 10px 34px color-mix(in oklab, var(--color-espresso) 30%, transparent)"
            : "0 0 0 1.5px color-mix(in oklab, var(--color-bg) 60%, transparent)",
          zIndex: "var(--z-cursor)",
        }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
        {big && (
          <span
            className="label"
            style={{
              color: "var(--color-bg)",
              fontSize: 11,
              letterSpacing: "0.18em",
              lineHeight: 1,
            }}
          >
            {LABEL[state]}
          </span>
        )}
      </motion.div>
    </>
  );
}
