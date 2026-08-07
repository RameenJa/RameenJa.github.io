import { person } from "@/content/site";

/**
 * A slim band of moving type under the hero. Two jobs: it stops the top of
 * the page being one static field of paper, and its movement is the cue
 * that there is more below.
 *
 * The track is duplicated and shifted by exactly -50%, which is what makes
 * the loop seamless. `aria-hidden` on the copy so a screen reader hears the
 * words once, not twice.
 */
export default function Marquee() {
  const words = [person.name, ...person.roles, person.location];

  const Run = ({ hidden = false }: { hidden?: boolean }) => (
    <span className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="flex shrink-0 items-center">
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
      ))}
    </span>
  );

  return (
    <div className="band-dark overflow-hidden py-5">
      <div className="marquee-track">
        <Run />
        <Run hidden />
      </div>
    </div>
  );
}
