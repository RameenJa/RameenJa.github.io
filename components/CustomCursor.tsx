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
 * The key light. A dot that tracks exactly and a ring that lags on a spring.
 * mix-blend-mode: difference keeps it visible over any photograph.
 *
 * Unmounts entirely on coarse pointers and under prefers-reduced-motion,
 * where the system cursor is the correct answer.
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
       both a blown-out highlight and the near-black page, and it was tried
       here. It pulls the page into a single blending group in this
       compositing path and renders the entire backdrop black, on the
       wrapper and on the marks alike. A white mark with a 1px dark halo
       reads on any backdrop and composites normally. Do not reintroduce it. */
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 rounded-full bg-white"
        style={{
          x,
          y,
          width: 6,
          height: 6,
          marginLeft: -3,
          marginTop: -3,
          boxShadow: "0 0 0 1px rgba(0,0,0,0.4), 0 1px 3px rgba(0,0,0,0.35)",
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
          border: "1px solid rgba(255,255,255,0.85)",
          backgroundColor: big ? "rgba(255,255,255,0.94)" : "transparent",
          boxShadow: big ? "0 8px 30px rgba(0,0,0,0.35)" : "0 0 0 1px rgba(0,0,0,0.28)",
          zIndex: "var(--z-cursor)",
        }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
        {big && (
          <span
            className="label"
            style={{ color: "#000", fontSize: 11, letterSpacing: "0.18em", lineHeight: 1 }}
          >
            {LABEL[state]}
          </span>
        )}
      </motion.div>
    </>
  );
}
