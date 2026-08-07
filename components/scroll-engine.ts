"use client";

/**
 * One scroll listener and one rAF loop for the whole page.
 *
 * The critical rule here: **no layout reads inside the frame loop.** The
 * first version called getBoundingClientRect() per element per frame, which
 * forces a synchronous layout on every one — the classic cause of scroll
 * jank, and exactly what the comment then warned against. Geometry is now
 * measured once per element and refreshed only on resize, on load, and when
 * an element enters view. Each frame reads `window.scrollY` and does
 * arithmetic, nothing more.
 *
 * Each subscriber is called with `p`, its progress through the viewport:
 *   0   the element's top edge is at the bottom of the screen
 *   0.5 the element is centred
 *   1   the element's bottom edge is at the top of the screen
 *
 * Subscribers must only write transform and opacity.
 */

type Entry = {
  el: HTMLElement;
  onFrame: (p: number) => void;
  visible: boolean;
  /** Cached document-space geometry. Never read during a frame. */
  top: number;
  height: number;
};

const entries = new Set<Entry>();
let frame = 0;
let observer: IntersectionObserver | null = null;
let viewportH = 0;

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** The only place that touches layout. Called outside the frame loop. */
function measure(e: Entry) {
  const r = e.el.getBoundingClientRect();
  e.top = r.top + window.scrollY;
  e.height = r.height;
}

function measureAll() {
  viewportH = window.innerHeight || 1;
  for (const e of entries) measure(e);
  schedule();
}

function tick() {
  frame = 0;
  const y = window.scrollY; // cheap; does not force layout
  for (const e of entries) {
    if (!e.visible) continue;
    const total = viewportH + e.height;
    const travelled = y + viewportH - e.top;
    const p = travelled / total;
    e.onFrame(p < 0 ? 0 : p > 1 ? 1 : p);
  }
}

function schedule() {
  if (frame) return;
  frame = requestAnimationFrame(tick);
}

function ensureObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (records) => {
      for (const r of records) {
        for (const e of entries) {
          if (e.el !== r.target) continue;
          e.visible = r.isIntersecting;
          if (r.isIntersecting) measure(e); // geometry may have shifted
        }
      }
      schedule();
    },
    { rootMargin: "20% 0px 20% 0px" },
  );
  return observer;
}

export function subscribe(el: HTMLElement, onFrame: (p: number) => void) {
  if (prefersReducedMotion()) return () => {};

  const entry: Entry = { el, onFrame, visible: false, top: 0, height: 0 };
  entries.add(entry);
  ensureObserver().observe(el);

  if (entries.size === 1) {
    viewportH = window.innerHeight || 1;
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measureAll, { passive: true });
    // Images changing the page height would invalidate every cached offset.
    window.addEventListener("load", measureAll);
  }

  measure(entry);
  schedule();

  return () => {
    entries.delete(entry);
    observer?.unobserve(el);
    if (entries.size === 0) {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measureAll);
      window.removeEventListener("load", measureAll);
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}
