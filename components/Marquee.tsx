import { person } from "@/content/site";

/**
 * A slim band of moving type under the hero. Two jobs: it stops the top of
 * the page being one static field of paper, and its movement cues that
 * there is more below.
 *
 * The loop: the track holds two identical halves and slides by exactly
 * -50%, so the second half arrives precisely where the first began. That is
 * only seamless if a single half is at least as wide as the viewport —
 * otherwise the tail runs out mid-screen and you get a gap before the text
 * comes round again. One pass of the words measures ~866px, so a half of
 * one pass left a 574px hole at 1440px wide and a 1694px hole on an
 * ultrawide. Repeating the words per half fixes it at every screen size.
 */
const PASSES_PER_HALF = 4; // ~3.4k px per half; covers ultrawide displays

const WORDS = [person.name, ...person.roles, person.location];

/* Declared outside Marquee: a component created during render is a new
   component type on every render, so React remounts it and the marquee
   animation restarts from zero. */
function Half({ hidden = false }: { hidden?: boolean }) {
  return (
    <span className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {Array.from({ length: PASSES_PER_HALF }).map((_, pass) =>
        WORDS.map((w, i) => (
          <span key={`${pass}-${w}-${i}`} className="flex shrink-0 items-center">
            <span
              className="display px-7 text-[clamp(1.375rem,2.6vw,2rem)] whitespace-nowrap"
              style={{ color: "var(--color-on-dark)" }}
            >
              {w}
            </span>
            <span
              aria-hidden
              className="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ background: "var(--color-accent)" }}
            />
          </span>
        )),
      )}
    </span>
  );
}

export default function Marquee() {
  return (
    <div className="band-dark overflow-hidden py-5">
      {/* Only the first half is read out; the second is a visual duplicate. */}
      <div className="marquee-track">
        <Half />
        <Half hidden />
      </div>
    </div>
  );
}
