import type { ReactNode } from "react";
import ScrollDrift from "./ScrollDrift";

export default function PageHeader({
  title,
  lede,
  aside,
}: {
  title: string;
  lede?: string;
  aside?: ReactNode;
}) {
  return (
    <header className="gutter pt-32 pb-14 sm:pt-40">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <ScrollDrift x={34}>
          <h1
            className="display text-[var(--text-h1)]"
            style={{ animation: "hero-fade 0.8s var(--ease-out-expo) both" }}
          >
            {title}
          </h1>
          {/* A short accent rule under the title, the one persistent piece
              of brand furniture across the inner pages. */}
          <span
            aria-hidden
            className="mt-5 block"
            style={{ width: "3.5rem", height: 3, background: "var(--color-accent)" }}
          />
        </ScrollDrift>
        {aside}
      </div>
      {lede && (
        <p
          className="measure mt-7 text-[1.0625rem]"
          style={{ color: "var(--color-ink-2)", animation: "hero-fade 0.9s var(--ease-out-expo) 0.15s both" }}
        >
          {lede}
        </p>
      )}
    </header>
  );
}
