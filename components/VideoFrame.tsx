"use client";

import { useRef, useState } from "react";

/**
 * 2.39:1 letterbox. Muted, playsInline, never autoplays with sound.
 * Controls appear once playing so the poster stays clean until asked.
 */
export default function VideoFrame({
  src,
  poster,
  title,
  meta,
  className = "",
}: {
  src: string;
  poster: string;
  title: string;
  meta?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    const v = ref.current;
    if (!v) return;
    v.play();
    setPlaying(true);
  };

  return (
    <figure className={className}>
      <div
        className="group relative overflow-hidden"
        style={{ aspectRatio: "2.39 / 1", background: "var(--color-espresso)" }}
        data-cursor-target={playing ? undefined : "play"}
      >
        <video
          ref={ref}
          src={src}
          poster={poster}
          muted
          playsInline
          loop
          controls={playing}
          preload="metadata"
          aria-label={title}
          className="h-full w-full object-cover"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />

        {!playing && (
          <button
            type="button"
            onClick={start}
            className="absolute inset-0 flex items-end justify-start p-6 transition-colors duration-500 sm:p-10"
            style={{ background: "color-mix(in oklab, var(--color-espresso) 22%, transparent)" }}
            aria-label={`Play ${title}`}
          >
            {/* This overlay sits on the video frame, not on paper, so it
                carries its own light-on-dark treatment. */}
            <span className="flex items-center gap-3">
              <span
                className="grid h-12 w-12 place-items-center rounded-full transition-transform duration-500 group-hover:scale-110"
                style={{ background: "var(--color-accent-strong)", color: "var(--color-bg)" }}
              >
                <svg width="11" height="13" viewBox="0 0 11 13" fill="currentColor" aria-hidden>
                  <path d="M0 0l11 6.5L0 13z" />
                </svg>
              </span>
              <span
                className="label"
                style={{
                  color: "#fff",
                  textShadow: "0 1px 12px rgba(0,0,0,.55)",
                }}
              >
                Play {title}
              </span>
            </span>
          </button>
        )}
      </div>

      {meta && (
        <figcaption className="label mt-3">
          {title} · {meta}
        </figcaption>
      )}
    </figure>
  );
}
