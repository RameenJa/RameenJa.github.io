import type { Metadata } from "next";
import CreditStrip from "@/components/CreditStrip";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import VideoFrame from "@/components/VideoFrame";
import { clientWall, credits, person, reel } from "@/content/site";

export const metadata: Metadata = {
  title: "Film & Campaigns",
  description: `Film, television, commercial and campaign credits for ${person.name}.`,
};

export default function FilmPage() {
  const byKind = credits.reduce<Record<string, number>>((acc, c) => {
    acc[c.kind] = (acc[c.kind] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <>
      <PageHeader
        title="Film & campaigns"
        lede="Everything on record, most recent first. Hover a title to bring up the still."
        aside={
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {Object.entries(byKind).map(([kind, n]) => (
              <li key={kind} className="label">
                {kind} <span style={{ color: "var(--color-ink)" }}>{n}</span>
              </li>
            ))}
          </ul>
        }
      />

      <section className="gutter" style={{ paddingBottom: "clamp(4rem, 8vw, 6rem)" }}>
        <Reveal>
          <VideoFrame src={reel.src} poster={reel.poster} title={reel.title} meta={reel.meta} />
        </Reveal>
      </section>

      <section className="gutter" style={{ paddingBottom: "var(--section)" }}>
        <CreditStrip credits={credits} />
      </section>

      <section
        className="gutter"
        style={{ paddingBlock: "clamp(4rem, 8vw, 6rem)", borderTop: "1px solid var(--color-line)" }}
      >
        <p className="label mb-9">Productions and brands</p>
        <ul className="flex flex-wrap items-baseline gap-x-10 gap-y-4">
          {clientWall.map((c) => (
            <li key={c} className="display text-[clamp(1.25rem,2.6vw,1.875rem)]" style={{ color: "var(--color-ink-2)" }}>
              {c}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
