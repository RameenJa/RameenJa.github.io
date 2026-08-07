import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import PageHeader from "@/components/PageHeader";
import { downloads, headshots, person } from "@/content/site";

export const metadata: Metadata = {
  title: "Headshots",
  description: `Theatrical, commercial and beauty headshots for ${person.name}, plus current digitals. Print resolution available.`,
};

export default function HeadshotsPage() {
  const zip = downloads.find((d) => d.file.endsWith(".zip"));

  return (
    <>
      <PageHeader
        title="Headshots"
        lede="Theatrical, commercial and beauty, plus digitals shot in natural light without makeup. Click any frame for full screen; arrow keys move between them."
        aside={
          zip && (
            <a
              href={zip.file}
              download
              data-cursor-target="link"
              className="inline-flex items-baseline gap-2.5 rounded-full px-5 py-2.5 text-[0.875rem]"
              style={{ border: "1px solid var(--color-line)", color: "var(--color-ink)" }}
            >
              Download all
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
        <Gallery photos={headshots} variant="grid" />
      </section>
    </>
  );
}
