"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * Pulled toward the pointer within its own bounds. Strength stays low
 * enough that the hit area never leaves the visible element.
 */
export default function MagneticLink({
  href,
  children,
  className = "",
  strength = 0.22,
  external = false,
  onClick,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  strength?: number;
  external?: boolean;
  onClick?: () => void;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 20 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 20 });

  const onMove = (e: React.PointerEvent) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const inner = (
    <motion.span ref={ref} style={{ x, y, display: "inline-block" }}>
      {children}
    </motion.span>
  );

  const shared = {
    className,
    onPointerMove: onMove,
    onPointerLeave: reset,
    onClick,
    "data-cursor-target": "link",
  };

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" {...shared}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} {...shared}>
      {inner}
    </Link>
  );
}
