"use client";

import { useState } from "react";
import Gallery from "./Gallery";
import Reveal from "./Reveal";
import VideoFrame from "./VideoFrame";
import { book, bookFilters, clips } from "@/content/site";

export default function PortfolioBrowser() {
  const [filter, setFilter] = useState<(typeof bookFilters)[number]>("All");
  const shown = filter === "All" ? book : book.filter((p) => p.tag === filter);
  // Only when there is actually footage to show. `filter` is typed from
  // bookFilters, which no longer contains "Motion", so the clip section
  // just follows whether clips exist at all.
  const showMotion = clips.length > 0;

  return (
    <>
      <div className="mb-12 flex flex-wrap gap-2.5" role="tablist" aria-label="Filter the book">
        {bookFilters.map((f) => {
          const active = f === filter;
          const count = f === "All" ? book.length : book.filter((p) => p.tag === f).length;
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
                backgroundColor: active ? "color-mix(in oklab, var(--color-accent-ink) 12%, transparent)" : "transparent",
              }}
            >
              {f}
              <span style={{ fontSize: "0.75rem", color: "var(--color-ink-3)", fontVariantNumeric: "tabular-nums" }}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {shown.length > 0 ? (
        <Gallery key={filter} photos={shown} variant="masonry" />
      ) : (
        <p className="py-20 text-center" style={{ color: "var(--color-ink-3)" }}>
          Nothing filed under {filter} yet.
        </p>
      )}

      {showMotion && (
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
