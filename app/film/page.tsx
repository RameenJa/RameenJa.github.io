import type { Metadata } from "next";
import CreditStrip from "@/components/CreditStrip";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import ScrollDrift from "@/components/ScrollDrift";
import ReelSlot from "@/components/ReelSlot";
import { clientWall, credits, person } from "@/content/site";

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
          <ReelSlot />
        </Reveal>
      </section>

      <section className="gutter" style={{ paddingBottom: "var(--section)" }}>
        <CreditStrip credits={credits} />
      </section>

      <section className="band-dark">
        <div className="gutter" style={{ paddingBlock: "clamp(4.5rem, 9vw, 7rem)" }}>
          <p className="label mb-9">Productions and brands</p>
          <ScrollDrift x={-90}>
            <ul className="flex flex-wrap items-baseline gap-x-10 gap-y-5">
              {clientWall.map((c, i) => (
                <Reveal as="li" key={c} delay={i * 45}>
                  <span className="display text-[clamp(1.5rem,3.4vw,2.5rem)]">{c}</span>
                </Reveal>
              ))}
            </ul>
          </ScrollDrift>
        </div>
      </section>
    </>
  );
}
