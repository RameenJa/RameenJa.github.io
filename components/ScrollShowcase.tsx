"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { subscribe, prefersReducedMotion } from "./scroll-engine";
import type { Photo } from "@/content/site";

/**
 * The scrubbed moment. A tall section with a sticky screen inside it: as you
 * scroll the photograph grows from an inset frame to full bleed and the
 * caption resolves. The animation is tied to scroll position rather than
 * played on a timer, so it runs forward when you scroll down and backward
 * when you scroll up.
 *
 * Everything moves by transform and opacity only. Scale is done with a
 * transform rather than width/height so it never triggers layout.
 *
 * Under prefers-reduced-motion the section collapses to a plain full-bleed
 * photograph with no sticky behaviour and no scrubbing.
 */
export default function ScrollShowcase({
  photo,
  kicker,
  line,
  href,
}: {
  photo: Photo;
  kicker: string;
  line: string;
  href?: string;
}) {
  const section = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  const reduced = typeof window !== "undefined" && prefersReducedMotion();

  useEffect(() => {
    const s = section.current;
    const m = media.current;
    const c = caption.current;
    if (!s || !m || !c) return;

    return subscribe(s, (p) => {
      // Ease the middle of the range so the growth reads as deliberate.
      const t = Math.min(1, Math.max(0, (p - 0.14) / 0.74));
      const eased = 1 - Math.pow(1 - t, 3);

      // Transform only. Writing border-radius each frame forces a style
      // recalc and a repaint of a full-screen layer, every frame.
      const scale = 0.62 + eased * 0.38; // 62% → full bleed
      m.style.transform = `scale(${scale.toFixed(4)})`;

      const fade = Math.min(1, Math.max(0, (eased - 0.55) / 0.35));
      c.style.opacity = fade.toFixed(3);
      c.style.transform = `translate3d(0, ${((1 - fade) * 22).toFixed(1)}px, 0)`;
    });
  }, []);

  if (reduced) {
    return (
      <section className="relative h-[70svh] w-full overflow-hidden">
        <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-cover object-[50%_18%]" />
      </section>
    );
  }

  return (
    <section ref={section} className="relative h-[210svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div
          ref={media}
          className="absolute inset-0 overflow-hidden will-change-transform"
          style={{ transform: "scale(0.62)", background: "var(--color-sand)" }}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="100vw"
            className="object-cover object-[50%_18%]"
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, color-mix(in oklab, var(--color-espresso) 92%, transparent) 0%, color-mix(in oklab, var(--color-espresso) 55%, transparent) 26%, transparent 58%)",
            }}
          />
          <div
            ref={caption}
            className="gutter absolute inset-x-0 bottom-0 pb-12 sm:pb-16"
            style={{ opacity: 0 }}
          >
            <p className="label" style={{ color: "var(--color-on-dark-2)" }}>
              {kicker}
            </p>
            {href ? (
              <Link
                href={href}
                data-cursor-target="link"
                className="display mt-3 inline-block max-w-[22ch] text-[clamp(1.75rem,4.5vw,3.25rem)]"
                style={{ color: "var(--color-on-dark)" }}
              >
                {line}
              </Link>
            ) : (
              <p
                className="display mt-3 max-w-[22ch] text-[clamp(1.75rem,4.5vw,3.25rem)]"
                style={{ color: "var(--color-on-dark)" }}
              >
                {line}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
