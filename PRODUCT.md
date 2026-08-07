# Product

## Register

brand

## Users

Three people, in this order of priority:

1. **Casting directors and casting associates.** Context: 11pm, laptop, dim room, flicking through forty submissions before a Monday session. They have roughly six seconds per submission. They need, in order: does she look right, can she act, is she available, who do I call. They will try to download a headshot at print resolution and a one-page résumé. If either takes more than two clicks they leave.
2. **Brand and agency creatives** casting a campaign. Context: phone, in transit. They want proof she has carried a brand before, what she looks like in motion, and her stats against a wardrobe spec.
3. **Agents and bookers** vetting her before signing or submitting. They want the stat block, union status, and the credits list to be scannable and accurate.

The job to be done is not "browse a gallery." It is "decide, then get the file."

## Product Purpose

The single URL Rameen Jafri sends instead of a PDF, a Dropbox folder, and three Instagram links. It has to work as a portfolio (the photographs are the argument) and as a document (headshots, résumé, stats, credits, contact). Success is a booking that traces back to the site, and never having to email a comp card again.

## Brand Personality

Warm, poised, unhurried. Welcoming without being casual. The voice states facts and lets the photographs carry the feeling: never cute, never emoji, never exclamation points. The emotional goal is that a visitor assumes she is already working, and enjoys the two minutes they spend finding that out.

## Anti-references

- **UGC-creator sites** (the reference Rameen shared, yantranugc.github.io). Right instincts on structure: single scroll, an at-a-glance stat block, a client-logo wall as proof, one-click asset download. Wrong register: emoji, "Hey! 👋", "Let's make something together!", plain black-on-white, cards with Paid/Organic tags. Keep the architecture. Drop the tone entirely.
- **Squarespace actor templates.** White page, centered headshot, three nav links, Georgia italic. Reads as unrepresented.
- **One flat field of cream.** Warm and light is the brief; a single unbroken sand-coloured page with thin serif headings and tracked "ABOUT" eyebrows is the saturated AI version of it. The bands exist to prevent exactly this.
- **A dark portfolio.** Built once and rejected: it read as a music app and felt depressing. Warm and welcoming is the point.
- **Agency-board clone.** A grid of thumbnails with no point of view is a database, not a portfolio.
- **Motion for its own sake.** WebGL distortion on a headshot actively hurts her; casting needs to see the face.

## Design Principles

1. **Warm and light, banded for rhythm.** Paper carries the page, espresso and persimmon carry the brand, the photographs supply the rest. A single unbroken field of cream is the failure mode; alternating bands are the fix.
2. **Decide in six seconds, download in two clicks.** Reel, stats, and the résumé/headshot downloads are reachable from the first screen. Craft is never allowed to add a step.
3. **Document first, art direction second.** Every credit, measurement, and skill is real, current, and scannable. A beautiful site with a vague résumé fails the only reader who matters.
4. **State facts, never adjectives.** "Height 5'7\", Hair Black, Eyes Dark Brown, SAG-AFTRA eligible" beats "versatile and captivating." Copy adds information or it gets cut.
5. **Motion that survives the real world.** Scroll reveals throughout, but content is visible by default and a failsafe clears any pending state. iPhone and iPad are primary, so nothing depends on a feature iOS Safari lacks.

## Accessibility & Inclusion

- WCAG 2.2 AA. Body text ≥4.5:1, large text ≥3:1, verified against paper, sand and espresso, and against text sitting over photography.
- `prefers-reduced-motion` is a first-class path, not a fallback: smooth scroll off, reveals become instant, the trailing cursor is disabled and the system cursor returns.
- The custom cursor never carries information that is not also available another way. It is decoration with labels, not an affordance.
- Full keyboard operation, including the lightbox (arrows to move, Escape to close, focus trapped and restored).
- Every image has alt text written in the brand voice and describing the frame, not the file.
- Video is muted, `playsInline`, never autoplays with sound, and has visible controls plus a poster frame.
