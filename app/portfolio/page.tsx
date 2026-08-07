import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PortfolioBrowser from "@/components/PortfolioBrowser";
import { downloads, person } from "@/content/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description: `Headshots, editorial and personal work by ${person.name}.`,
};

export default function PortfolioPage() {
  const zip = downloads.find((d) => d.file.endsWith(".zip"));

  return (
    <>
      <PageHeader
        title="Portfolio"
        lede="Headshots and personal work in one place. Filter by category, or open any frame full screen — arrow keys move between them."
        aside={
          zip && (
            <a
              href={zip.file}
              download
              data-cursor-target="link"
              className="inline-flex items-baseline gap-2.5 rounded-full px-5 py-2.5 text-[0.875rem]"
              style={{ border: "1px solid var(--color-line)", color: "var(--color-ink)" }}
            >
              Download headshots
              <span className="label" style={{ fontSize: "0.6875rem" }}>
                {zip.meta}
              </span>
              <span aria-hidden style={{ color: "var(--color-accent-ink)" }}>
                ↓
              </span>
            </a>
          )
        }
      />
      <section className="gutter" style={{ paddingBottom: "var(--section)" }}>
        <PortfolioBrowser />
      </section>
    </>
  );
}
