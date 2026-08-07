import Image from "next/image";
import { person } from "@/content/site";

/**
 * The one orchestrated moment on the site. The frame settles from a slight
 * over-scale while the name lifts out from behind a clip mask, then the
 * whole frame parallaxes and deepens as it leaves.
 *
 * Deliberately zero JavaScript. Two rules are doing the work:
 *
 *  1. The natural state of every element here IS its final state. The
 *     entrance is a keyframe that plays it in, so a paused rAF (hidden tab,
 *     headless render, busy main thread) can only ever cost the animation,
 *     never the content.
 *  2. Parallax runs on the scroll timeline, not on a rAF loop. A JS-driven
 *     transform means `will-change: transform` and a promoted compositing
 *     layer, which is the fragile path. Nothing here needs repainting.
 */
export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
      {/* Normal positive stacking, no negative z-index. `body` paints a
          background, so a -z-10 layer would render behind it. */}
      <div className="hero-parallax absolute inset-0 z-0">
        <div
          className="relative h-[112%] w-full"
          style={{ animation: "hero-settle 1.6s var(--ease-out-expo) both" }}
        >
          <Image
            src="/photos/hero.jpg"
            alt="Rameen Jafri, close portrait against a red ground, eyes to camera over a black collar"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_46%]"
          />
        </div>

        {/* Bottom scrim. Opaque at the base so the name always clears 4.5:1,
            fully clear by 72% so the face is never dimmed. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, var(--color-bg) 0%, color-mix(in oklab, var(--color-bg) 86%, transparent) 20%, color-mix(in oklab, var(--color-bg) 34%, transparent) 46%, transparent 72%)",
          }}
        />
        {/* Deepens as the hero leaves, so the section below arrives out of black. */}
        <div
          className="hero-exit absolute inset-0"
          style={{ opacity: 0, background: "var(--color-bg)" }}
        />
      </div>

      <div className="gutter relative z-10 pb-16 sm:pb-24">
        {/* clip mask: the name lifts out from behind a hard edge */}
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
          className="mt-6 flex flex-wrap items-baseline gap-x-8 gap-y-3"
          style={{ animation: "hero-fade 0.9s var(--ease-out-expo) 0.6s both" }}
        >
          <p className="label" style={{ color: "var(--color-ink-2)" }}>
            {person.roles.join(" · ")}
          </p>
          <p className="label">{person.location}</p>
          {person.availability && (
            <p className="label inline-flex items-center gap-2" style={{ color: "var(--color-practical)" }}>
              <span
                aria-hidden
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: "var(--color-practical)" }}
              />
              {person.availability}
            </p>
          )}
        </div>

        <p
          className="measure mt-7 text-[1.0625rem]"
          style={{ color: "var(--color-ink-2)", animation: "hero-fade 1s var(--ease-out-expo) 0.8s both" }}
        >
          {person.strapline}
        </p>
      </div>
    </section>
  );
}
