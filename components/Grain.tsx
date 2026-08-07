"use client";

/**
 * Paper tooth. Fixed, non-scrolling, pointer-events none.
 *
 * The turbulence is inlined as a data URI so there is no extra request and no
 * flash of a clean page before the texture arrives. On the light surface it
 * multiplies, so it reads as stock texture rather than as a grey wash.
 *
 * The dark theme's radial vignette is gone: on paper it only ever looked like
 * a dirty lens.
 */
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.86' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export default function Grain() {
  return <div className="grain-layer" style={{ ["--grain-url" as string]: GRAIN }} aria-hidden />;
}
