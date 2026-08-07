import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ParallaxFrame from "@/components/ParallaxFrame";
import ScrollShowcase from "@/components/ScrollShowcase";
import ScrollDrift from "@/components/ScrollDrift";
import Reveal from "@/components/Reveal";
import StatBlock from "@/components/StatBlock";
import ReelSlot from "@/components/ReelSlot";
import MagneticLink from "@/components/MagneticLink";
import { book, clientWall, credits, downloads, headshots, person } from "@/content/site";

export default function Home() {
  const featured = book.slice(0, 5);
  const recent = credits.slice(0, 4);

  return (
    <>
      {/* Hero and marquee are one unit that fills the opening screen, so
          the dark band sits flush on the fold. Left to themselves they came
          up 37px short and left a strip of bare paper under the band. */}
      <div className="flex min-h-[100svh] flex-col">
        <Hero />
        <Marquee />
      </div>

      {/* The reel sits immediately under the fold. Casting leads with it. */}
      <section className="gutter" style={{ paddingBlock: "clamp(4rem, 8vw, 7rem)" }}>
        <Reveal>
          <ReelSlot />
        </Reveal>
      </section>

      {/* Facts before pictures. Six seconds to decide.
          Banded in sand so the page reads as sections rather than one
          continuous field of paper. */}
      <section className="band-sand">
        <div className="gutter" style={{ paddingBlock: "var(--section)" }}>
        <Reveal>
          <StatBlock />
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-14 flex flex-wrap gap-3">
            {downloads.map((d) => (
              <a
                key={d.file}
                href={d.file}
                download
                data-cursor-target="link"
                className="group inline-flex items-baseline gap-2.5 rounded-full px-5 py-2.5 text-[0.875rem] transition-colors duration-300"
                style={{ border: "1px solid var(--color-line)", color: "var(--color-ink)" }}
              >
                {d.label}
                <span className="label" style={{ fontSize: "0.6875rem" }}>
                  {d.meta}
                </span>
                <span aria-hidden style={{ color: "var(--color-accent-ink)" }}>
                  ↓
                </span>
              </a>
            ))}
          </div>
        </Reveal>
        </div>
      </section>

      {/* Selected work: an asymmetric run of five frames, not a card grid. */}
      <section style={{ paddingBlock: "var(--section)" }}>
        <div className="gutter mb-12 flex flex-wrap items-baseline justify-between gap-6">
          <ScrollDrift x={40}>
            <h2 className="display text-[var(--text-h2)]">Selected work</h2>
          </ScrollDrift>
          <MagneticLink
            href="/portfolio"
            className="label transition-colors duration-300"
            strength={0.3}
          >
            <span style={{ color: "var(--color-accent-ink)" }}>See the full book →</span>
          </MagneticLink>
        </div>

        <div className="gutter grid gap-5 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <ParallaxFrame src={featured[0].src} alt={featured[0].alt} ratio="4 / 5" priority sizes="(max-width: 768px) 100vw, 58vw" />
          </Reveal>
          <Reveal delay={90} className="md:col-span-5 md:pt-16">
            <ParallaxFrame src={featured[1].src} alt={featured[1].alt} ratio="3 / 4" sizes="(max-width: 768px) 100vw, 42vw" />
          </Reveal>
          <Reveal delay={40} className="md:col-span-4">
            <ParallaxFrame src={featured[2].src} alt={featured[2].alt} ratio="3 / 4" sizes="(max-width: 768px) 100vw, 34vw" />
          </Reveal>
          <Reveal delay={120} className="md:col-span-8 md:pt-10">
            <ParallaxFrame src={featured[3].src} alt={featured[3].alt} ratio="16 / 10" sizes="(max-width: 768px) 100vw, 66vw" strength={1.3} />
          </Reveal>
          <Reveal delay={60} className="md:col-span-6 md:col-start-4">
            <ParallaxFrame src={featured[4].src} alt={featured[4].alt} ratio="4 / 5" sizes="(max-width: 768px) 100vw, 50vw" />
          </Reveal>
        </div>
      </section>

      {/* The scrubbed moment: this photograph grows to full bleed as you
          scroll through it. One per page — a second would stop being a
          moment. */}
      <ScrollShowcase
        photo={book[1]}
        kicker="Portfolio"
        line="See the full set of photographs →"
        href="/portfolio"
      />

      {/* Credibility wall. The one espresso band in the body of the page:
          it stops the paper field, and the names are the loudest proof
          she has. Set in the display face, so no logo files are needed. */}
      <section className="band-dark">
        <div className="gutter" style={{ paddingBlock: "clamp(4.5rem, 9vw, 7rem)" }}>
          <p className="label mb-9">Worked with</p>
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

      {/* Recent credits, abbreviated. The full list lives on /film. */}
      <section className="gutter" style={{ paddingBlock: "var(--section)" }}>
        <div className="mb-12 flex flex-wrap items-baseline justify-between gap-6">
          <ScrollDrift x={40}>
            <h2 className="display text-[var(--text-h2)]">Recent credits</h2>
          </ScrollDrift>
          <MagneticLink href="/film" className="label" strength={0.3}>
            <span style={{ color: "var(--color-accent-ink)" }}>All film &amp; campaigns →</span>
          </MagneticLink>
        </div>

        <ol>
          {recent.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 60}>
              <div
                className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-5 sm:grid-cols-[7rem_1fr_auto]"
                style={{ borderBottom: "1px solid var(--color-line)" }}
              >
                <span
                  className="label order-1 sm:order-none"
                  style={{ color: "var(--color-ink-3)", fontVariantNumeric: "tabular-nums" }}
                >
                  {c.year}
                </span>
                <div className="order-0 col-span-2 sm:order-none sm:col-span-1">
                  <h3 className="display text-[clamp(1.25rem,2.2vw,1.625rem)]">{c.title}</h3>
                  <p className="text-[0.9375rem]" style={{ color: "var(--color-ink-3)" }}>
                    {c.role} · {c.house}
                  </p>
                </div>
                <span className="label order-2 text-right sm:order-none" style={{ color: "var(--color-accent-ink)" }}>
                  {c.kind}
                </span>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Headshot teaser, the last block before the footer. Its bottom
          padding is deliberately short: a full --section under it left an
          empty slab of paper above the dark band, which read as a mistake
          rather than as breathing room. */}
      <section className="gutter" style={{ paddingBottom: "clamp(2.5rem, 5vw, 4rem)" }}>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <div className="grid grid-cols-3 gap-4 lg:grid-cols-3">
              {headshots.slice(0, 3).map((h) => (
                <div key={h.src} className="relative" style={{ aspectRatio: "3 / 4", background: "var(--color-sand)" }}>
                  <Image src={h.src} alt={h.alt} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h2 className="display text-[var(--text-h2)]">Headshots</h2>
            <p className="measure mt-5" style={{ color: "var(--color-ink-2)" }}>
              Current headshots in natural light, filed with the rest of the work. Every
              frame downloads at full resolution, and the set comes as one zip.
            </p>
            <Link
              href="/portfolio"
              data-cursor-target="link"
              className="label mt-8 inline-block"
              style={{ color: "var(--color-accent-ink)" }}
            >
              Open the portfolio →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* No closing contact block here on purpose. The footer already ends
          every page with the address set at display size; stacking two
          giant mailto links 200px apart reads as a mistake. */}
    </>
  );
}

