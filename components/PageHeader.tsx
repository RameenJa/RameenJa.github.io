import type { ReactNode } from "react";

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
    <header className="gutter pt-40 pb-16 sm:pt-48">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <h1 className="display text-[var(--text-h1)]">{title}</h1>
        {aside}
      </div>
      {lede && (
        <p className="measure mt-7 text-[1.0625rem]" style={{ color: "var(--color-ink-2)" }}>
          {lede}
        </p>
      )}
      <hr className="rule mt-14" />
    </header>
  );
}
