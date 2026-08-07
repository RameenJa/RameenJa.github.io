"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { subscribe } from "./scroll-engine";

/**
 * A photograph that drifts inside its frame as the page scrolls.
 *
 * This is the difference between "things fade in once" and a page that
 * responds continuously while you move. The image is oversized by `OVER`
 * so it can travel without exposing an edge, and only ever moves on the Y
 * axis by a transform, which the compositor handles without repainting.
 */
const OVER = 0.09; // 9% oversize, so ±4.5% of travel is always covered

export default function ParallaxFrame({
  src,
  alt,
  ratio,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  strength = 1,
  className = "",
  rounded = false,
}: {
  src: string;
  alt: string;
  ratio: string;
  priority?: boolean;
  sizes?: string;
  /** 0 disables the drift; 1 is the house default. */
  strength?: number;
  className?: string;
  rounded?: boolean;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const f = frame.current;
    const i = inner.current;
    if (!f || !i) return;

    const travel = OVER * 100 * 0.5 * strength; // percent of frame height
    return subscribe(f, (p) => {
      // p 0→1 maps to +travel→-travel: the image rises as you scroll down.
      const y = (0.5 - p) * 2 * travel;
      i.style.transform = `translate3d(0, ${y.toFixed(2)}%, 0)`;
    });
  }, [strength]);

  return (
    <div
      ref={frame}
      className={`relative overflow-hidden ${rounded ? "rounded-lg" : ""} ${className}`}
      style={{ aspectRatio: ratio, background: "var(--color-sand)" }}
      data-cursor-target="view"
    >
      <div
        ref={inner}
        className="absolute"
        style={{ inset: `${-OVER * 50}% 0`, willChange: "transform" }}
      >
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
      </div>
    </div>
  );
}
