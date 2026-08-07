"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

type CursorState = "default" | "view" | "play" | "link";

type Flash = { id: number; x: number; y: number };

/**
 * A little camera that follows the pointer, and fires its flash when you
 * click. Over an image the lens opens wide; over video it becomes a record
 * dot; over a link it tilts.
 *
 * The flash is deliberately a small local burst, not a full-screen white
 * frame. Full-screen flashing repeated on every click would breach WCAG
 * 2.3.1 (three flashes in a second) and is a genuine seizure risk. This
 * version is a single non-repeating burst peaking at 55% opacity over about
 * 260px — well under 25% of the viewport, so it is nowhere near the flash
 * threshold — and is disabled entirely under prefers-reduced-motion.
 *
 * Unmounts on coarse pointers, so it never appears on iPhone or iPad.
 *
 * Note on `mix-blend-mode`: it was tried here to keep the camera legible
 * over any photograph. It pulls the page into a single blending group in
 * this compositing path and renders the whole backdrop black — on a wrapper
 * and on the marks alike. The pale halo does the same job. Don't add it back.
 */
export default function CustomCursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<CursorState>("default");
  const [visible, setVisible] = useState(false);
  const [firing, setFiring] = useState(false);
  const [flashes, setFlashes] = useState<Flash[]>([]);
  const flashId = useRef(0);

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const camX = useSpring(x, { stiffness: 380, damping: 30, mass: 0.5 });
  const camY = useSpring(y, { stiffness: 380, damping: 30, mass: 0.5 });
  const tilt = useSpring(0, { stiffness: 260, damping: 22 });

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

  const fire = useCallback((cx: number, cy: number) => {
    const id = ++flashId.current;
    setFlashes((f) => [...f, { id, x: cx, y: cy }]);
    setFiring(true);
    window.setTimeout(() => setFiring(false), 150);
    window.setTimeout(() => setFlashes((f) => f.filter((n) => n.id !== id)), 600);
  }, []);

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
      tilt.set(next === "link" ? -8 : 0);
    };

    const onDown = (e: PointerEvent) => fire(e.clientX, e.clientY);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
    };
  }, [enabled, visible, x, y, tilt, fire]);

  if (!enabled) return null;

  const big = state === "view" || state === "play";
  const scale = big ? 1.4 : 1;
  const lens = big ? 7.5 : 5.5; // the lens opens up over a photograph
  const bulbLit = firing;

  return (
    <>
      {/* The camera */}
      <motion.div
        aria-hidden
        className="cursor-mark pointer-events-none fixed top-0 left-0"
        style={{
          x: camX,
          y: camY,
          rotate: tilt,
          marginLeft: -15,
          marginTop: -12,
          zIndex: "var(--z-cursor)",
          filter: "drop-shadow(0 2px 6px rgba(0,0,0,.28))",
        }}
        animate={{ opacity: visible ? 1 : 0, scale }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Rendered at 30x24 against a 38x30 viewBox: about a fifth
            smaller than it was, with the proportions untouched. */}
        <svg width="30" height="24" viewBox="0 0 38 30" fill="none">
          {/* flash bulb, lights up on click */}
          <rect
            x="23"
            y="0.5"
            width="7"
            height="4"
            rx="1"
            fill={bulbLit ? "#fff" : "var(--color-accent)"}
            stroke="var(--color-espresso)"
            strokeWidth="1"
          />
          {/* body */}
          <rect
            x="1"
            y="5"
            width="36"
            height="24"
            rx="4.5"
            fill="var(--color-espresso)"
            stroke="color-mix(in oklab, var(--color-bg) 88%, transparent)"
            strokeWidth="1.5"
          />
          {/* viewfinder hump */}
          <rect x="9" y="2.5" width="10" height="4" rx="1.5" fill="var(--color-espresso)" />

          {/* Lens: a silver barrel around dark glass, which is what a lens
              actually looks like. The persimmon version read as a toy. */}
          <circle cx="19" cy="17" r={lens + 3} fill="#b9bcc0" />
          <circle cx="19" cy="17" r={lens + 1.6} fill="#8f9398" />
          <motion.circle
            cx="19"
            cy="17"
            r={lens}
            fill="url(#lensGlass)"
            animate={{ r: lens }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          />
          <circle cx="19" cy="17" r={lens * 0.4} fill="#0d1013" />
          {/* the coating catches the light, the way real glass does */}
          <circle cx={19 - lens * 0.34} cy={17 - lens * 0.36} r={lens * 0.3} fill="#fff" opacity="0.55" />
          <circle cx={19 + lens * 0.36} cy={17 + lens * 0.34} r={lens * 0.16} fill="#fff" opacity="0.22" />

          {/* shutter button */}
          <rect x="4" y="7.5" width="4" height="2" rx="1" fill="#c8ccd0" />

          <defs>
            <radialGradient id="lensGlass" cx="34%" cy="30%" r="78%">
              <stop offset="0%" stopColor="#5c6b74" />
              <stop offset="52%" stopColor="#2b3339" />
              <stop offset="100%" stopColor="#12171b" />
            </radialGradient>
          </defs>
        </svg>
      </motion.div>

      {/* The flash. One burst per click, local rather than full-screen. */}
      {flashes.map((f) => (
        <motion.div
          key={f.id}
          aria-hidden
          className="cursor-mark pointer-events-none fixed top-0 left-0 rounded-full"
          style={{
            x: f.x,
            y: f.y,
            width: 260,
            height: 260,
            marginLeft: -130,
            marginTop: -130,
            zIndex: "var(--z-cursor)",
            background:
              "radial-gradient(circle, rgba(255,255,255,.9) 0%, rgba(255,255,255,.45) 32%, rgba(255,255,255,0) 68%)",
          }}
          initial={{ opacity: 0.55, scale: 0.2 }}
          animate={{ opacity: 0, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
    </>
  );
}
