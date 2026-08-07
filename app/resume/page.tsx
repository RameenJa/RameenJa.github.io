import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import StatBlock from "@/components/StatBlock";
import { book, credits, downloads, person, skills, training } from "@/content/site";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Appearance, casting facts, training, special skills and full credits for ${person.name}.`,
};

const KIND_ORDER = ["Film", "Television", "Commercial", "Campaign", "Theatre", "Music Video"] as const;

export default function ResumePage() {
  const pdf = downloads.find((d) => d.file.endsWith("resume.pdf"));
  const edinburgh = book.find((p) => p.caption === "Edinburgh") ?? book[0];
  const grouped = KIND_ORDER.map((kind) => ({
    kind,
    rows: credits.filter((c) => c.kind === kind),
  })).filter((g) => g.rows.length > 0);

  return (
    <>
      <PageHeader
        title="Résumé"
        lede="Every credit to date, and the casting facts. The one-page PDF is the same information, formatted for a casting file."
        aside={
          pdf && (
            <a
              href={pdf.file}
              download
              data-cursor-target="link"
              className="inline-flex items-baseline gap-2.5 rounded-full px-5 py-2.5 text-[0.875rem]"
              style={{ border: "1px solid var(--color-accent-ink)", color: "var(--color-accent-ink)" }}
            >
              Download résumé
              <span className="label" style={{ fontSize: "0.6875rem", color: "inherit", opacity: 0.75 }}>
                {pdf.meta}
              </span>
              <span aria-hidden>↓</span>
            </a>
          )
        }
      />

      <section className="gutter" style={{ paddingBottom: "clamp(4rem, 8vw, 6rem)" }}>
        <div className="grid gap-14 lg:grid-cols-[1fr_18rem] lg:gap-20">
          <Reveal>
            <StatBlock />
          </Reveal>
          <Reveal delay={100}>
            <div className="relative" style={{ aspectRatio: "3 / 4", background: "var(--color-sand)" }}>
              <Image
                src={edinburgh.src}
                alt={edinburgh.alt}
                fill
                sizes="18rem"
                className="object-cover object-[50%_35%]"
              />
            </div>
            <p className="label mt-3">Edinburgh, 2026</p>
          </Reveal>
        </div>
      </section>

      {/* Credits, grouped by type the way a casting file reads them. */}
      <section className="gutter" style={{ paddingBottom: "clamp(4rem, 8vw, 6rem)" }}>
        <h2 className="display mb-12 text-[var(--text-h2)]">Credits</h2>

        <div className="space-y-14">
          {grouped.map((group) => (
            <Reveal key={group.kind}>
              <h3 className="label mb-5" style={{ color: "var(--color-accent-ink)" }}>
                {group.kind}
              </h3>
              {/* table-layout: fixed with an explicit colgroup. Auto layout
                  sizes each group's columns independently, so Role and
                  Production land at a different x in every block and the
                  page stops being scannable. */}
              <table className="w-full text-left" style={{ tableLayout: "fixed", borderCollapse: "collapse" }}>
                <caption className="sr-only">{group.kind} credits</caption>
                <colgroup>
                  <col style={{ width: "34%" }} />
                  <col style={{ width: "24%" }} />
                  <col style={{ width: "30%" }} />
                  <col style={{ width: "12%" }} />
                </colgroup>
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Title</th>
                    <th scope="col">Role</th>
                    <th scope="col">Production</th>
                    <th scope="col">Year</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map((c) => (
                    <tr key={c.title} style={{ borderBottom: "1px solid var(--color-line)" }}>
                      <td className="py-3.5 pr-6 align-top" style={{ color: "var(--color-ink)" }}>
                        {c.title}
                      </td>
                      <td className="py-3.5 pr-6 align-top" style={{ color: "var(--color-ink-2)" }}>
                        {c.role}
                      </td>
                      <td
                        className="hidden py-3.5 pr-6 align-top sm:table-cell"
                        style={{ color: "var(--color-ink-3)" }}
                      >
                        {c.house}
                      </td>
                      <td
                        className="py-3.5 text-right align-top tabular-nums"
                        style={{ color: "var(--color-ink-3)", fontVariantNumeric: "tabular-nums" }}
                      >
                        {c.year}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          ))}
        </div>
      </section>

      {(training.length > 0 || skills.length > 0) && (
      <section className="gutter" style={{ paddingBottom: "clamp(4rem, 8vw, 6rem)" }}>
        <div className={`grid gap-16 lg:gap-20 ${training.length && skills.length ? "lg:grid-cols-2" : ""}`}>
          {training.length > 0 && (
          <Reveal>
            <h2 className="display mb-9 text-[var(--text-h2)]">Training</h2>
            <dl>
              {training.map((t) => (
                <div key={t.what} className="py-4" style={{ borderBottom: "1px solid var(--color-line)" }}>
                  <dt style={{ color: "var(--color-ink)" }}>{t.what}</dt>
                  <dd className="mt-0.5 flex flex-wrap justify-between gap-x-6 text-[0.875rem]">
                    <span style={{ color: "var(--color-ink-3)" }}>{t.where}</span>
                    <span style={{ color: "var(--color-ink-3)", fontVariantNumeric: "tabular-nums" }}>{t.year}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
          )}

          {skills.length > 0 && (
          <Reveal delay={100}>
            <h2 className="display mb-9 text-[var(--text-h2)]">Special skills</h2>
            <div className="space-y-8">
              {skills.map((s) => (
                <div key={s.group}>
                  <p className="label mb-3">{s.group}</p>
                  <ul className="flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full px-3.5 py-1.5 text-[0.8125rem]"
                        style={{ border: "1px solid var(--color-line)", color: "var(--color-ink-2)" }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
          )}
        </div>
      </section>
      )}

      {/* Downloads repeat at the foot of a long page so casting does not
          have to scroll back up. The address is not repeated here; the
          footer carries it at display size on every page. */}
      <section className="gutter" style={{ paddingBottom: "var(--section)" }}>
        <hr className="rule mb-12" />
        <div className="flex flex-wrap items-center gap-3">
          {downloads.map((d) => (
            <a
              key={d.file}
              href={d.file}
              download
              data-cursor-target="link"
              className="inline-flex items-baseline gap-2 rounded-full px-4 py-2 text-[0.875rem]"
              style={{ border: "1px solid var(--color-line)", color: "var(--color-ink)" }}
            >
              {d.label} <span aria-hidden style={{ color: "var(--color-accent-ink)" }}>↓</span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
