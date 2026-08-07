"use client";

import { useState } from "react";
import Gallery from "./Gallery";
import Reveal from "./Reveal";
import VideoFrame from "./VideoFrame";
import { bookFilters, clips, gallery } from "@/content/site";

/**
 * One gallery, filtered — not a Headshots tab and a Portfolio tab.
 * See the note on `gallery` in content/site.ts for why.
 */
export default function PortfolioBrowser() {
  const [filter, setFilter] = useState<(typeof bookFilters)[number]>("All");
  const shown = filter === "All" ? gallery : gallery.filter((p) => p.tag === filter);

  return (
    <>
      <div className="mb-12 flex flex-wrap gap-2.5" role="tablist" aria-label="Filter the gallery">
        {bookFilters.map((f) => {
          const active = f === filter;
          const count = f === "All" ? gallery.length : gallery.filter((p) => p.tag === f).length;
          if (count === 0) return null; // never show a pill that leads to nothing
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f)}
              className="inline-flex items-baseline gap-2 rounded-full px-4 py-2 text-[0.875rem] transition-colors duration-300"
              style={{
                border: `1px solid ${active ? "var(--color-accent-ink)" : "var(--color-line)"}`,
                color: active ? "var(--color-accent-ink)" : "var(--color-ink-2)",
                backgroundColor: active
                  ? "color-mix(in oklab, var(--color-accent-ink) 12%, transparent)"
                  : "transparent",
              }}
            >
              {f}
              <span
                style={{
                  fontSize: "0.75rem",
                  color: "var(--color-ink-3)",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <Gallery key={filter} photos={shown} variant="masonry" />

      {clips.length > 0 && (
        <div style={{ paddingTop: "clamp(4rem, 8vw, 6rem)" }}>
          <h2 className="display mb-10 text-[var(--text-h2)]">In motion</h2>
          <div className="grid gap-10 lg:grid-cols-2">
            {clips.map((c, i) => (
              <Reveal key={c.src} delay={i * 80}>
                <VideoFrame src={c.src} poster={c.poster} title={c.title} meta={c.meta} />
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
