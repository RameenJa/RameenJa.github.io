import VideoFrame from "./VideoFrame";
import { reel } from "@/content/site";

/**
 * The reel, or an honest note that it's being cut. Saying "audition reel in
 * production" is a normal, credible thing for casting to read; showing
 * somebody else's footage is not.
 */
export default function ReelSlot() {
  if (reel) {
    return <VideoFrame src={reel.src} poster={reel.poster} title={reel.title} meta={reel.meta} />;
  }

  return (
    <div
      className="flex flex-col items-start justify-center gap-3 rounded-2xl px-8 py-14 sm:px-12"
      style={{ background: "var(--color-sand)", border: "1px solid var(--color-line)" }}
    >
      <p className="label">Reel</p>
      <p className="display text-[clamp(1.5rem,3.4vw,2.25rem)]">Audition reel in production</p>
      <p className="measure text-[1rem]" style={{ color: "var(--color-ink-2)" }}>
        Currently being cut. Selected stills and campaign work are below in the meantime,
        and footage can be sent on request.
      </p>
    </div>
  );
}
