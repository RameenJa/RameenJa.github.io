"use client";

import Image from "next/image";
import { useState } from "react";
import Lightbox from "./Lightbox";
import Reveal from "./Reveal";
import type { Photo } from "@/content/site";

/**
 * `masonry` keeps native aspect ratios (the book, where the crop is the point).
 * `grid` forces a uniform 3:4 (headshots, where consistency is the point).
 */
export default function Gallery({
  photos,
  variant = "masonry",
}: {
  photos: Photo[];
  variant?: "masonry" | "grid";
}) {
  const [open, setOpen] = useState<number | null>(null);

  const Frame = ({ photo, i }: { photo: Photo; i: number }) => (
    <Reveal delay={(i % 3) * 90} className={variant === "masonry" ? "mb-5 break-inside-avoid" : ""}>
      <button
        type="button"
        onClick={() => setOpen(i)}
        data-cursor-target="view"
        className="group block w-full text-left"
        aria-label={`Open ${photo.caption ?? photo.alt} in full screen`}
      >
        <div
          className="relative overflow-hidden"
          style={{
            background: "var(--color-sand)",
            aspectRatio: variant === "grid" ? "3 / 4" : `${photo.w} / ${photo.h}`,
          }}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-[900ms] group-hover:scale-[1.035]"
            style={{ transitionTimingFunction: "var(--ease-out-expo)" }}
          />
        </div>

        {/* No caption or category strip under the frames. "Edinburgh /
            Editorial" meant nothing to a visitor and interrupted the grid;
            the photographs carry themselves. The captions still live in
            content/site.ts and appear in the lightbox and the alt text. */}
      </button>
    </Reveal>
  );

  return (
    <>
      {variant === "masonry" ? (
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {photos.map((photo, i) => (
            <Frame key={photo.src} photo={photo} i={i} />
          ))}
        </div>
      ) : (
        <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))" }}>
          {photos.map((photo, i) => (
            <Frame key={photo.src} photo={photo} i={i} />
          ))}
        </div>
      )}

      <Lightbox photos={photos} index={open} onClose={() => setOpen(null)} onMove={setOpen} />
    </>
  );
}
