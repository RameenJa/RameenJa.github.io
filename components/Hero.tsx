import Image from "next/image";
import { person } from "@/content/site";

/**
 * A magazine cover, not a photo with text on top.
 *
 * The earlier build put the name over a full-bleed photograph, which needs a
 * heavy scrim to stay legible and turns the whole first screen dark. Here the
 * photograph takes a tall offset frame on the right and the name sits on
 * paper, crossing over its edge. The palette is visible immediately and
 * nothing has to be dimmed to make type readable.
 *
 * Deliberately zero JavaScript. Two rules do the work:
 *
 *  1. The natural state of every element here IS its final state. The
 *     entrance is a keyframe that plays it in, so a paused rAF (hidden tab,
 *     headless render, busy main thread) can only ever cost the animation,
 *     never the content.
 *  2. Parallax runs on the scroll timeline, not a rAF loop. A JS-driven
 *     transform means `will-change` and a promoted layer, which is fragile.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-14 sm:pt-28 lg:pt-32 lg:pb-20">
      <div className="gutter">
        {/* items-center, not items-end: the type block is much shorter than
            the frame, and bottom-aligning it leaves a dead quarter-screen
            above the name. */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-0">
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
              className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3"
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
                  style={{
                    color: "var(--color-accent-ink)",
                    background: "var(--color-accent-soft)",
                  }}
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
              className="measure mt-7 text-[1.125rem] lg:pr-20"
              style={{ color: "var(--color-ink-2)", animation: "hero-fade 1s var(--ease-out-expo) 0.75s both" }}
            >
              {person.strapline}
            </p>
          </div>

          {/* The frame. Pulled right and up so the name crosses its edge. */}
          <div
            /* No `justify-self`: on a grid item it collapses the box to
               shrink-to-fit, and the `w-full` frame inside then measures
               zero. The negative right margin is what bleeds it off the
               page edge. */
            className="order-1 lg:order-2 lg:col-span-5 lg:-mr-[var(--gutter)] lg:-ml-24"
            style={{ animation: "hero-wipe 1.2s var(--ease-out-expo) both" }}
          >
            <div
              /* The file is cropped to 4:5 and the frame is 4:5, so the
                 whole photograph shows and CSS crops nothing, at every
                 width. Deliberately no `max-height`: combined with
                 `aspect-ratio` it constrains the height and shrinks the
                 *width* to keep the ratio, which is what left half an iPad
                 screen empty before. `object-top` is belt and braces — if
                 anything ever does trim, it takes the dress, not her face. */
              className="hero-parallax relative w-full overflow-hidden aspect-[4/5]"
              style={{ background: "var(--color-sand)" }}
            >
              <Image
                src="/photos/hero.jpg"
                alt="Rameen Jafri in bridal red and gold, looking back over her shoulder"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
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
