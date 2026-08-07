import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { castingFacts, downloads, headshots, person } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Booking and casting enquiries for ${person.name}, ${person.location}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Get in touch"
        lede="Casting, campaign and representation enquiries. The quickest route is the form; everything on it lands in the same inbox as a direct email."
      />

      <section className="gutter" style={{ paddingBottom: "var(--section)" }}>
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
          <Reveal>
            <div className="rounded-2xl p-6 sm:p-9" style={{ background: "var(--color-sand)" }}>
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative mb-10" style={{ aspectRatio: "3 / 4", background: "var(--color-sand)" }}>
              <Image
                src={headshots[1].src}
                alt={headshots[1].alt}
                fill
                sizes="(max-width: 1024px) 100vw, 30vw"
                className="object-cover"
              />
            </div>

            <p className="label mb-4">Direct</p>
            <a
              href={`mailto:${person.email}`}
              data-cursor-target="link"
              className="display block text-[clamp(1.375rem,3vw,1.875rem)]"
            >
              {person.email}
            </a>
            <p className="mt-3 text-[0.9375rem]" style={{ color: "var(--color-ink-2)" }}>
              {person.agency
                ? `Represented by ${person.agency.name}. ${person.agency.contact} · ${person.agency.email}`
                : `Direct enquiries only. Based in ${person.location}, travelling for the right job.`}
            </p>

            <hr className="rule my-9" />

            <p className="label mb-4">Good to know</p>
            <dl>
              {castingFacts.slice(0, 4).map((f) => (
                <div
                  key={f.label}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-2.5"
                  style={{ borderBottom: "1px solid var(--color-line)" }}
                >
                  <dt className="text-[0.8125rem]" style={{ color: "var(--color-ink-3)" }}>
                    {f.label}
                  </dt>
                  <dd className="text-[0.9375rem]" style={{ color: "var(--color-ink)" }}>
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-wrap gap-3">
              {downloads.map((d) => (
                <a
                  key={d.file}
                  href={d.file}
                  download
                  data-cursor-target="link"
                  className="inline-flex items-baseline gap-2 rounded-full px-4 py-2 text-[0.875rem]"
                  style={{ border: "1px solid var(--color-line)", color: "var(--color-ink)" }}
                >
                  {d.label}{" "}
                  <span aria-hidden style={{ color: "var(--color-accent-ink)" }}>
                    ↓
                  </span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
