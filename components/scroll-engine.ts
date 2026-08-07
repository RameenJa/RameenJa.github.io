"use client";

/**
 * One scroll listener and one rAF loop for the whole page.
 *
 * Every scroll-linked effect on the site registers here instead of adding
 * its own listener. A dozen components each attaching their own handler is
 * how a page starts to feel heavy, and the work has to be batched into one
 * frame to avoid layout thrash anyway.
 *
 * Each subscriber is called with `p`, its progress through the viewport:
 *   0   the element's top edge is at the bottom of the screen
 *   0.5 the element is centred
 *   1   the element's bottom edge is at the top of the screen
 *
 * Subscribers must only write transform and opacity. Anything that triggers
 * layout inside this loop costs frames on every scroll.
 */

type Entry = {
  el: HTMLElement;
  onFrame: (p: number) => void;
  visible: boolean;
};

const entries = new Set<Entry>();
let frame = 0;
let observer: IntersectionObserver | null = null;

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function progressOf(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight || 1;
  const total = vh + r.height; // entering at the bottom → leaving at the top
  const travelled = vh - r.top;
  return Math.min(1, Math.max(0, travelled / total));
}

function tick() {
  frame = 0;
  for (const e of entries) {
    if (!e.visible) continue;
    e.onFrame(progressOf(e.el));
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
          // Settle it the moment it appears, so it is never caught
          // mid-effect from an earlier scroll position.
          if (r.isIntersecting) e.onFrame(progressOf(e.el));
        }
      }
    },
    { rootMargin: "20% 0px 20% 0px" },
  );
  return observer;
}

export function subscribe(el: HTMLElement, onFrame: (p: number) => void) {
  if (prefersReducedMotion()) return () => {};

  const entry: Entry = { el, onFrame, visible: false };
  entries.add(entry);

  const io = ensureObserver();
  io.observe(el);

  if (entries.size === 1) {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
  }
  schedule();

  return () => {
    entries.delete(entry);
    io.unobserve(el);
    if (entries.size === 0) {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}
