import Image from "next/image";
import { person } from "@/content/site";

/**
 * A magazine cover: name on paper at the left, photograph in a tall frame
 * at the right.
 *
 * Sized so the name AND the whole photograph land inside the first screen.
 * That is the constraint everything else here bends to — an opening screen
 * you have to scroll to understand is a bad opening screen.
 *
 * The frame is 4:5 and the file is cropped to 4:5, so nothing is cropped by
 * CSS at any width. Because a portrait frame gets tall fast, the width is
 * capped rather than the height: capping height alongside `aspect-ratio`
 * shrinks the width instead and leaves the column half empty.
 *
 * Zero JavaScript. The entrance is CSS keyframes whose natural state is the
 * final state, so a paused rAF costs the animation and never the content.
 */
export default function Hero() {
  return (
    <section className="relative flex flex-1 items-center overflow-hidden pt-24 pb-8 sm:pt-28 lg:pt-24 lg:pb-12">
      {/* A soft warm wash behind the name. The left half was a flat field of
          paper with type floating on it; this gives it some depth without
          putting a decorative object on the page. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-40 hidden lg:block"
        style={{
          width: "60rem",
          height: "50rem",
          background:
            "radial-gradient(closest-side, color-mix(in oklab, var(--color-accent-soft) 62%, transparent), transparent)",
          opacity: 0.55,
        }}
      />

      <div className="gutter relative w-full">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Type column. Sits above the photograph where they overlap. */}
          <div className="relative z-10 order-2 lg:order-1 lg:col-span-7">
            <div style={{ overflow: "hidden", paddingBottom: "0.12em" }}>
              <h1
                className="display"
                style={{
                  fontSize: "var(--text-display)",
                  animation: "hero-rise 1.15s var(--ease-out-expo) 0.15s both",
                }}
              >
                {person.name}
              </h1>
            </div>

            <div
              className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3"
              style={{ animation: "hero-fade 0.9s var(--ease-out-expo) 0.55s both" }}
            >
              <p className="label" style={{ color: "var(--color-ink)" }}>
                {person.roles.join(" · ")}
              </p>
              <span aria-hidden style={{ width: 28, height: 1, background: "var(--color-line-strong)" }} />
              <p className="label">{person.location}</p>
              {person.availability && (
                <p
                  className="label inline-flex items-center gap-2 rounded-full px-3 py-1.5"
                  style={{ color: "var(--color-accent-ink)", background: "var(--color-accent-soft)" }}
                >
                  <span
                    aria-hidden
                    className="inline-block h-1.5 w-1.5 rounded-full"
                    style={{ background: "var(--color-accent)" }}
                  />
                  {person.availability}
                </p>
              )}
            </div>

            <p
              className="measure mt-6 text-[1.0625rem] lg:pr-16"
              style={{ color: "var(--color-ink-2)", animation: "hero-fade 1s var(--ease-out-expo) 0.75s both" }}
            >
              {person.strapline}
            </p>
          </div>

          {/* The frame.
              Side by side it is sized by HEIGHT — `height: 64svh` with a
              4:5 ratio, so the width follows. That fills the screen as
              large as it can while staying inside the fold. (Setting
              max-height alongside aspect-ratio does the opposite: it
              constrains a width-driven box and shrinks it. That was the
              earlier bug.) Stacked, it goes back to width-driven. */}
          <div
            className="order-1 flex w-full justify-center lg:order-2 lg:col-span-5 lg:justify-end"
            style={{ animation: "hero-wipe 1.2s var(--ease-out-expo) both" }}
          >
            <div
              className="hero-parallax relative aspect-[4/5] w-full max-w-[26rem] overflow-hidden lg:w-[min(100%,54svh)] lg:max-w-none"
              style={{ background: "var(--color-sand)" }}
            >
              <Image
                src="/photos/hero.jpg"
                alt="Rameen Jafri in bridal red and gold, looking back over her shoulder"
                fill
                priority
                sizes="(max-width: 1024px) min(100vw, 26rem), min(45vw, 54vh)"
                className="object-cover object-top"
                style={{ animation: "hero-settle 1.6s var(--ease-out-expo) both" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
