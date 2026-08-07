# Design

## Theme

**Name:** Print Room

**Scene:** A photographer's print room on a bright afternoon. Warm paper stock on a big table, prints laid out in rows, espresso ink, and one saturated persimmon that catches the eye every time it appears.

**Mode:** Light, warm, committed. There is one theme.

**History worth keeping.** The first build was the inverse: a near-black "screening room" with a violet key light. It was coherent and it was wrong. Rameen's read was exact — it looked like a music app and it felt depressing. A portfolio has to feel like somewhere you want to spend time, and for an actor and model that means warm and welcoming, not moody. The dark theme is gone. Don't reintroduce it.

**Color strategy:** Committed. Paper carries the page, espresso and persimmon carry the brand, and the photographs supply the rest. The failure mode of a warm-light palette is one endless flat field of cream, so the page is explicitly **banded**: paper → sand → paper → espresso → paper. Rhythm is what stops light from reading as bland.

**Aesthetic lane:** Warm editorial print, not magazine-typographic. The page is drenched in photographs, which is the opposite of that lane's text-only fingerprint.

## Color

All values OKLCH, defined in `app/globals.css` under `@theme`.

| Token | Value | Role |
|---|---|---|
| `--color-bg` | `oklch(0.966 0.011 74)` | Paper. The default surface. |
| `--color-sand` | `oklch(0.928 0.019 72)` | Banded sections, image placeholders. |
| `--color-espresso` | `oklch(0.235 0.021 48)` | Drenched bands, footer, lightbox scrim. |
| `--color-line` | `oklch(0.855 0.016 70)` | Hairlines, table rules, pill borders. |
| `--color-ink` | `oklch(0.255 0.022 48)` | Headings, primary text. **13.9:1** on paper. |
| `--color-ink-2` | `oklch(0.435 0.021 48)` | Body copy. **7.2:1**. |
| `--color-ink-3` | `oklch(0.5 0.02 48)` | Labels, captions. **5.3:1** — the quietest thing in the system, and it still clears AA. |
| `--color-on-dark` | `oklch(0.962 0.01 74)` | Text on espresso. |
| `--color-on-dark-2` | `oklch(0.8 0.014 70)` | Secondary text on espresso. |
| `--color-accent` | `oklch(0.575 0.168 38)` | Persimmon. Rules, dots, borders, large type. |
| `--color-accent-ink` | `oklch(0.485 0.155 38)` | Persimmon at body size on paper. |
| `--color-accent-strong` | `oklch(0.515 0.168 38)` | **Filled buttons only.** Paper on `--color-accent` measures 4.26:1, just under the floor for 13px caps. This clears it. Use it for any filled persimmon surface carrying text. |
| `--color-accent-soft` | `oklch(0.9 0.045 45)` | The availability chip and other tints. |

Contrast floor: nothing below 4.5:1. Verified two ways — computed styles resolved through a canvas to sRGB (`lab()` values make a regex over the numbers meaningless), and rendered-pixel sampling for text sitting over photography. The pixel check is polarity-agnostic: it takes the backdrop as the median and the glyphs as whichever extreme sits furthest from it. A check that assumes light-on-dark reports every light theme as a 1:1 failure.

## Typography

Two families on a real contrast axis: a Didone against a neo-grotesque.

- **Display — Bodoni Moda** (variable, optical-size axis). The fashion masthead. Name, section titles, credit titles, the client wall, the email sign-off. Its hairlines are fragile below ~28px, so it never sets body copy.
- **Text — Archivo** (variable). Newsprint grotesque. Body, navigation, labels, credits tables, forms.

Neither is a reflex pick — Playfair, Cormorant, Fraunces, Instrument Serif, Inter, DM Sans and Space Grotesk were all rejected as training-data defaults.

**Scale** — fluid `clamp()`, ratio ≈1.3. Display ceiling `5.75rem` (92px), under the 96px shouting line. Letter-spacing floor `-0.025em`. `text-wrap: balance` on h1–h3, `pretty` on prose, measure capped at 68ch.

## Layout

- Page gutter `clamp(1.25rem, 5vw, 5rem)`; section rhythm `clamp(5rem, 10vw, 9rem)`, deliberately uneven.
- **The hero is a magazine cover, not a photo with text on it.** Name on paper at the left, the photograph in a tall frame at the right bleeding off the page edge. No scrim is needed to make type legible, so the first screen is bright.
- Galleries: CSS columns masonry for the book (native aspect ratios, real rhythm), `repeat(auto-fit, minmax(min(280px,100%), 1fr))` for headshots where uniformity is the point.
- Z-index is a named scale: `--z-sticky: 100`, `--z-scrim: 200`, `--z-lightbox: 300`, `--z-cursor: 400`.

### Breakpoints, and what broke at each

- **Nav switches to the Menu button at `lg` (1024px), not `md`.** At iPad-portrait width the full nav wrapped "Rameen Jafri" and "Film & Campaigns" onto two lines each.
- **The stacked hero frame uses a fixed `h-[52svh]`, not `aspect-ratio` + `max-height`.** The latter shrinks the *width* to preserve the ratio, which left half an iPad screen empty. A fixed height lets the frame fill the width and crop.
- **No `justify-self` on the hero frame's grid item.** It collapses the box to shrink-to-fit, and the `w-full` frame inside then measures zero. The bleed comes from a negative right margin.

Verified at 1440, 1180, 1024×768, 834×1112, 390×844 and 375×667.

## Motion

`motion` (Framer Motion) for the cursor spring, `lenis` for smooth scroll, CSS for everything else.

- **Scroll reveals** are IntersectionObserver-driven, not `animation-timeline`. Scroll-driven CSS animations don't ship in iOS Safari until 26, and iPhone and iPad are primary targets here. The hero parallax uses `scroll()` as a progressive enhancement that degrades to a static frame.
- **Easing:** ease-out-expo `cubic-bezier(0.16, 1, 0.3, 1)`. No bounce, no elastic.
- **Reveals fit what they reveal.** Photographs wipe up from a clip-path. Credit rows and client names stagger at 45–60ms. Body copy does not animate.
- **Content is visible by default.** Hiding requires JS to add `data-reveal="pending"`, and `Reveal` runs a failsafe timer that clears it unconditionally after 2.5s. A stalled observer, a background tab, or a paused compositor costs the animation and never the content. `animation-fill-mode: both` is banned here for the same reason: it holds the from-state during the delay, which is the stranding bug wearing a different hat.
- **Reduced motion:** Lenis off, reveals instant, the trailing cursor unmounts and the system cursor returns.

## Signature elements

**The cursor.** A 7px persimmon dot tracking the pointer exactly, and a ring lagging behind it on a spring (stiffness 220, damping 26). Over an image the ring scales ×3.4 and fills with `VIEW`; over video, `PLAY`; over a link it goes magnetic. Unmounted entirely on coarse pointers, so it never appears on iPhone or iPad.

`mix-blend-mode: difference` is the obvious way to stay legible over both a photograph and the page, and it was built and tested here. It pulls the page into a single blending group in this compositing path and renders the entire backdrop black — on a full-viewport wrapper and on the 6px marks alike, verified with and without a forced repaint. The pale halo gets the same result and composites normally. Do not reintroduce the blend mode.

**Paper tooth.** A tiled SVG `feTurbulence` at 5% opacity, `mix-blend-mode: multiply`, fixed and non-scrolling.

Static, not animated. The first build shifted the tile on an infinite 0.8s loop over a layer inset by -50% (four times the viewport) with `will-change: transform` set permanently. A full-screen composited layer repainting forever is the wrong trade on a page that has to load fast on a casting director's laptop, and it broke compositing outright: everything behind it rendered black until the animation was stopped. Keep it still.

The dark theme's radial vignette is gone. On paper it only ever looked like a dirty lens.

**The bands.** `.band-sand` and `.band-dark` are the rhythm. Two or three per page, never as a default surface. `.band-dark` remaps heading and label colours to the on-dark ramp, so anything nested inside it inherits correctly.

**The strip.** Film and campaign credits render as a sprocketed strip: frame number, title in Bodoni, role and house in quiet ink, kind in persimmon. Hovering lifts the row and swaps the still in the sticky frame beside it. That frame defaults to the first credit with a still rather than an empty "hover me" prompt.

## Components

`CustomCursor` · `Grain` · `SiteNav` (5 links + a persistent filled Contact button) · `Hero` · `StatBlock` · `Gallery` + `Lightbox` (keyboard-trapped) · `PortfolioBrowser` · `CreditStrip` · `VideoFrame` (2.39:1, poster, muted, `playsInline`) · `Reveal` · `MagneticLink` · `PageHeader` · `SiteFooter`.

## Content

All copy, credits, stats and asset manifests live in `content/site.ts`. The print routes under `app/print/` read the same object, so the résumé PDF and comp card can never drift from the website.
