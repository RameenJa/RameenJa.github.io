"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import type { Photo } from "@/content/site";

/**
 * Keyboard-first: ← → to move, Escape to close, focus trapped inside and
 * restored to the trigger on close.
 */
export default function Lightbox({
  photos,
  index,
  onClose,
  onMove,
}: {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onMove: (next: number) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const open = index !== null;

  const step = useCallback(
    (delta: number) => {
      if (index === null) return;
      onMove((index + delta + photos.length) % photos.length);
    },
    [index, onMove, photos.length],
  );

  useEffect(() => {
    if (!open) return;
    restoreRef.current = document.activeElement as HTMLElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab") {
        // Only the close and arrow buttons are focusable; keep the ring inside.
        const nodes = dialogRef.current?.querySelectorAll<HTMLElement>("button");
        if (!nodes?.length) return;
        const list = Array.from(nodes);
        const first = list[0];
        const last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      restoreRef.current?.focus?.();
    };
  }, [open, onClose, step]);

  if (!open || index === null) return null;
  const photo = photos[index];

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${photo.caption ?? "Photograph"}, ${index + 1} of ${photos.length}`}
      tabIndex={-1}
      className="fixed inset-0 flex flex-col"
      style={{ zIndex: "var(--z-lightbox)", background: "color-mix(in oklab, var(--color-espresso) 96%, transparent)" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* The scrim is espresso, so this chrome uses the on-dark ink
          ramp. Inheriting the paper tokens here renders it invisible. */}
      <div className="gutter flex items-center justify-between py-5">
        <p className="label" style={{ color: "var(--color-on-dark-2)" }}>
          {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
        </p>
        <button type="button" onClick={onClose} className="label" style={{ color: "var(--color-on-dark)" }}>
          Close
        </button>
      </div>

      <div className="relative min-h-0 flex-1 px-4 pb-4">
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="100vw"
          className="object-contain"
          priority
        />
      </div>

      <div className="gutter flex items-center justify-between gap-6 py-5">
        <div className="min-w-0">
          <p className="truncate text-sm" style={{ color: "var(--color-on-dark)" }}>
            {photo.caption}
          </p>
          {photo.credit && (
            <p className="truncate text-xs" style={{ color: "var(--color-on-dark-2)" }}>
              {photo.credit}
            </p>
          )}
        </div>
        <div className="flex shrink-0 gap-6">
          <button type="button" onClick={() => step(-1)} className="label" style={{ color: "var(--color-on-dark)" }}>
            ← Prev
          </button>
          <button type="button" onClick={() => step(1)} className="label" style={{ color: "var(--color-on-dark)" }}>
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
