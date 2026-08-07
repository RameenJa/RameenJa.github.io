"use client";

/**
 * Film grain + vignette. Fixed, non-scrolling, pointer-events none.
 * The turbulence is inlined as a data URI so there is no extra request
 * and no flash of a clean page before the grain arrives.
 */
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export default function Grain() {
  return (
    <>
      <div className="grain-layer" style={{ ["--grain-url" as string]: GRAIN }} aria-hidden />
      <div className="vignette-layer" aria-hidden />
    </>
  );
}
