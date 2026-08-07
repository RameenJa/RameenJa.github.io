import { stats, castingFacts } from "@/content/site";

/**
 * Two columns of facts, no adjectives. This is the thing casting and
 * bookers scan first, so it sits above every photograph but the hero.
 */
export default function StatBlock({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-x-14 gap-y-12 md:grid-cols-2">
      <div>
        <p className="label mb-6">Measurements</p>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-0">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex items-baseline justify-between gap-3 py-2.5"
              style={{ borderBottom: "1px solid var(--color-line)" }}
            >
              <dt className="text-[0.8125rem]" style={{ color: "var(--color-ink-3)" }}>
                {s.label}
              </dt>
              <dd
                className="text-[0.9375rem] tabular-nums"
                style={{ color: "var(--color-ink)", fontVariantNumeric: "tabular-nums" }}
              >
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {!compact && (
        <div>
          <p className="label mb-6">Casting</p>
          <dl>
            {castingFacts.map((s) => (
              <div
                key={s.label}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-2.5"
                style={{ borderBottom: "1px solid var(--color-line)" }}
              >
                <dt className="text-[0.8125rem]" style={{ color: "var(--color-ink-3)" }}>
                  {s.label}
                </dt>
                <dd className="text-[0.9375rem]" style={{ color: "var(--color-ink)" }}>
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </div>
  );
}
