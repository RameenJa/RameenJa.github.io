"use client";

import Image from "next/image";
import { useState } from "react";
import { headshots, type Credit } from "@/content/site";

/**
 * Credits as a sprocketed strip: frame number, title in the display face,
 * role and house in quiet ink. Hovering a row lifts it and brings up the
 * still in the sticky frame beside it.
 */
export default function CreditStrip({ credits }: { credits: Credit[] }) {
  const [active, setActive] = useState<number | null>(null);
  /* Defaults to the first credit that actually has a still. An empty panel
     with a "hover me" prompt is dead space on an image-led page. */
  const withStill = credits.findIndex((c) => c.still);
  const shown = credits[active ?? (withStill === -1 ? 0 : withStill)] ?? null;
  // The rose satin portrait against the plain wall, Rameen's pick.
  const fallbackImage = headshots[2] ?? headshots[0];

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">
      <ol>
        {credits.map((c, i) => (
          <li key={`${c.year}-${c.title}`}>
            <div
              className="grid grid-cols-[2.5rem_1fr] items-baseline gap-x-5 py-6 transition-colors duration-300 sm:grid-cols-[2.5rem_1fr_9rem]"
              style={{
                borderBottom: "1px solid var(--color-line)",
                backgroundColor: active === i ? "var(--color-sand)" : "transparent",
                paddingInline: active === i ? "1rem" : "0",
                marginInline: active === i ? "-1rem" : "0",
              }}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              tabIndex={0}
            >
              <span className="label" style={{ color: "var(--color-ink-3)" }}>
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0">
                <h3 className="display text-[clamp(1.375rem,2.6vw,2rem)]">{c.title}</h3>
                <p className="mt-1.5 text-[0.9375rem]" style={{ color: "var(--color-ink-2)" }}>
                  {c.role}
                </p>
                <p className="text-[0.875rem]" style={{ color: "var(--color-ink-3)" }}>
                  {c.house}
                </p>
                {c.note && (
                  <p className="mt-2 max-w-[52ch] text-[0.875rem]" style={{ color: "var(--color-ink-3)" }}>
                    {c.note}
                  </p>
                )}
              </div>

              <div className="col-start-2 mt-3 flex items-baseline gap-4 sm:col-start-3 sm:mt-0 sm:flex-col sm:items-end sm:gap-1">
                <span
                  className="text-[0.9375rem] tabular-nums"
                  style={{ color: "var(--color-ink)", fontVariantNumeric: "tabular-nums" }}
                >
                  {c.year}
                </span>
                <span className="label" style={{ color: "var(--color-accent-ink)" }}>
                  {c.kind}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ol>

      {/* Sticky still. Hidden below lg where there is no room for it to earn its place. */}
      <div className="hidden lg:block">
        <div className="sticky top-28">
          {/* A credit without a still falls back to a portfolio frame,
              captioned as one. Labelling a portfolio photo "still from
              Freddie" would be a small lie on a page casting will check. */}
          <div
            className="relative overflow-hidden"
            style={{ aspectRatio: "3 / 4", background: "var(--color-sand)" }}
          >
            <Image
              key={shown?.still ?? fallbackImage.src}
              src={shown?.still ?? fallbackImage.src}
              alt={shown?.still ? `Still from ${shown.title}` : fallbackImage.alt}
              fill
              sizes="22rem"
              className="object-cover"
            />
          </div>
          <p className="label mt-3">
            {shown?.still ? `${shown.title} · ${shown.year}` : "Portfolio"}
          </p>
        </div>
      </div>
    </div>
  );
}
