# Design

## Theme

**Name:** Key Light

**Scene:** A screening room. The walls are matte black and unlit; the only light in the room comes off the print. Cool violet spill from the projector head, one warm practical lamp by the door.

That scene forces the decisions. The surface is near-black at zero chroma so nothing on the page glows except a photograph. Warmth is not in the background; it comes from one amber practical used four or five times on the whole site. The cool violet is the key light and carries every interactive state.

**Mode:** Dark, committed. Not "dark mode" with a light counterpart. There is one theme.

**Color strategy:** Restrained. Near-black surface, off-white ink, one accent at under 10% of surface area. On an image-led brief the photographs already supply all the color; a Committed or Drenched palette would fight them.

**Aesthetic lane:** Film-print monochrome (A24 / MUBI title-card lineage). Deliberately *not* the editorial-typographic lane — no ruled three-column metadata, no italic display serif over an empty page, no tracked-caps eyebrow above each section. This page is drenched in imagery, which is the opposite of that lane's fingerprint.

## Color

All values OKLCH. Defined in `app/globals.css` under `@theme`.

| Token | Value | Role |
|---|---|---|
| `--color-bg` | `oklch(0.13 0 0)` | Body. Near-black, **chroma exactly 0** — no hidden warmth. |
| `--color-bg-deep` | `oklch(0.09 0 0)` | Letterbox bars, lightbox scrim, footer well. |
| `--color-surface` | `oklch(0.19 0.006 285)` | Raised panels, table row hover. Violet whisper only. |
| `--color-line` | `oklch(0.30 0.008 285)` | Hairlines, table rules, input borders. |
| `--color-ink` | `oklch(0.97 0 0)` | Headings, primary text. **17.8:1** on bg. |
| `--color-ink-2` | `oklch(0.78 0.005 285)` | Body copy. **7.9:1** on bg. |
| `--color-ink-3` | `oklch(0.66 0.006 285)` | Labels, captions, table meta. **4.9:1** on bg — passes AA for body size. |
| `--color-key` | `oklch(0.72 0.15 288)` | The key light. Links, focus rings, cursor ring, active nav, filter pills. **6.4:1** on bg. |
| `--color-practical` | `oklch(0.81 0.13 62)` | The warm practical. Reserved for "currently booked" / availability status and the résumé download. Used sparingly, by design. |

Contrast floor: no text below 4.5:1. `--color-ink-3` is the lowest and clears it; nothing quieter exists in the system.

## Typography

Two families on a real contrast axis: a Didone against a neo-grotesque.

- **Display — Bodoni Moda** (variable, optical-size axis). The film title card and the fashion masthead in one face. Used for the name, section titles, and pull quotes only; its hairlines are too fragile below ~28px.
- **Text — Archivo** (variable, weight axis). Newsprint grotesque. Body copy, navigation, labels, credits tables, forms, buttons.

Neither family is a reflex pick — Playfair, Cormorant, Fraunces, Instrument Serif, Inter, DM Sans and Space Grotesk were all rejected as training-data defaults.

**Scale** — fluid `clamp()`, ratio ≈1.3:

| Step | Size |
|---|---|
| `--text-display` | `clamp(3.5rem, 11vw, 6rem)` — ceiling held at 96px |
| `--text-h1` | `clamp(2.5rem, 6vw, 4rem)` |
| `--text-h2` | `clamp(1.75rem, 3.5vw, 2.75rem)` |
| `--text-h3` | `clamp(1.25rem, 2vw, 1.5rem)` |
| body | `1.0625rem` / `1.7` |
| label | `0.75rem`, `0.14em` tracking, caps |

Display letter-spacing floor `-0.03em` (never tighter than -0.04em). Light-on-dark gets +0.08 line-height over the light-mode equivalent. `text-wrap: balance` on h1–h3, `pretty` on prose. Measure capped at 68ch.

## Layout

- Page gutter: `clamp(1.25rem, 5vw, 5rem)`.
- Section rhythm is deliberately uneven — `clamp(6rem, 12vw, 11rem)` between narrative sections, tightening to `3rem` inside a group. Uniform vertical rhythm is the template tell.
- Galleries: CSS columns masonry for the editorial book (`columns: 1 / 2 / 3` by breakpoint) so frames keep their native aspect ratio; `repeat(auto-fit, minmax(min(280px,100%), 1fr))` grid for headshots where uniformity is the point.
- The hero and the film strip are full-bleed. Everything else sits in a max-width column.
- Z-index is a named scale in `globals.css`: `--z-sticky: 100`, `--z-scrim: 200`, `--z-lightbox: 300`, `--z-cursor: 400`. No bare 9999.

## Motion

Library: `motion` (Framer Motion) for orchestration, `lenis` for smooth scroll.

- **Arrival (once, on the home page):** the name reveals from behind a clip-path mask while the hero frame settles from `scale(1.06)`. One orchestrated moment, then silence.
- **Easing:** ease-out-expo `cubic-bezier(0.16, 1, 0.3, 1)`. No bounce, no elastic, no spring overshoot on anything the user reads.
- **Reveals fit what they reveal.** Photographs wipe up from a clip-path, as a print dropping into a tray. Credit rows stagger at 40ms. Body copy does not animate at all. There is no single fade-on-scroll applied uniformly.
- **Content is visible by default.** Reveal styles are applied by an `IntersectionObserver` on top of an already-painted default, so a headless render or a background tab never ships a blank section.
- **Reduced motion:** Lenis off, all reveals become instant, hero settles without scaling, the trailing cursor unmounts and the system cursor returns. Handled in one `useReducedMotion` hook plus a global `@media` block.

## Signature elements

**The cursor (key light).** A 6px dot tracking the pointer exactly, and a 34px ring lagging behind it on a spring (stiffness 220, damping 26). Over an image the ring scales ×3.4 and fills with the label `VIEW`; over video, `PLAY`; over a link it goes magnetic, pulled toward the element's center. Pointer-events none, `z-index: var(--z-cursor)`, unmounted entirely on coarse pointers and under reduced motion.

Both marks are white with a 1px dark halo and a soft shadow, which keeps them legible over a blown-out highlight and over the near-black page. They are two bare `position: fixed` siblings, deliberately **not** wrapped in a `fixed inset-0` container.

`mix-blend-mode: difference` is the obvious way to get that legibility for free, and it was built and tested here. It pulls the page into a single blending group in this compositing path and renders the entire backdrop black, on a full-viewport wrapper and on the 6px marks alike. Verified twice, with and without a forced repaint. The halo gets the same result and composites normally. Do not reintroduce the blend mode.

**Film grain.** A tiled SVG `feTurbulence` at 3.5% opacity over the whole page, plus a soft radial vignette. Fixed, non-scrolling, `pointer-events: none`. It is what makes a flat dark page read as a print rather than a dark UI.

Static, not animated. The first build shifted the tile on an infinite 0.8s loop over a layer inset by -50% (four times the viewport) with `will-change: transform` set permanently. A full-screen composited layer repainting forever is the wrong trade on a page that has to load fast on a casting director's laptop, and here it broke compositing outright: everything behind it rendered black until the animation was stopped. A still grain reads identically. Keep it still.

**The strip.** The film-and-campaigns credits render as a sprocketed strip: a hairline rule per row, frame number in Archivo tabular figures, title in Bodoni, role and year in `--color-ink-3`. Hovering lifts the row to `--color-surface` and reveals the still.

## Components

`CustomCursor` · `Grain` · `SiteNav` (5 links + persistent Contact button) · `Hero` · `StatBlock` · `Masonry` · `Lightbox` (keyboard-trapped) · `FilterBar` · `CreditStrip` · `LogoWall` · `VideoFrame` (2.39:1 letterbox, poster, muted, controls) · `Reveal` · `MagneticLink` · `SiteFooter`.

## Content

All copy, credits, stats and asset manifests live in `content/site.ts`. Components read from it and never hardcode strings. Swapping the placeholder photography for Rameen's real work is an edit to that one file plus dropping files into `public/`.
