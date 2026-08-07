# Rameen Jafri — acting & modelling portfolio

Static site. Next.js exported to plain HTML, hosted free on GitHub Pages.

- **Put it online:** [DEPLOY.md](DEPLOY.md)
- **Why it looks like this:** [PRODUCT.md](PRODUCT.md) and [DESIGN.md](DESIGN.md)

## Everything you edit is in one file

[`content/site.ts`](content/site.ts) holds every word, credit, measurement and
photo filename on the site. Components read from it, so you never have to touch
code to change content.

Anything marked `// PLACEHOLDER` in that file is stand-in content and needs
replacing before the site goes public. That includes the email address, all
measurements, every credit, and the training and skills lists.

## Swapping the photography

Every photograph on the site right now is a stock placeholder.

Drop your files into `public/photos/` using the same filenames and the site
picks them up with no other change:

| Folder | What goes there | How it's cropped |
|---|---|---|
| `public/photos/headshots/` | `headshot-01.jpg` … `-06.jpg` | forced to 3:4 |
| `public/photos/book/` | `book-01.jpg` … `-12.jpg` | native ratio |
| `public/photos/film/` | `still-01.jpg` … `-04.jpg` | wide |
| `public/photos/hero.jpg` | the landing image | full bleed |
| `public/video/` | `reel.mp4` + `reel-poster.jpg`, `clip-01..03` | 2.39:1 |

Two rules:

1. **The book keeps native aspect ratios**, so after swapping a `book-*.jpg`
   update its `w` and `h` in `content/site.ts` to the file's real pixel size.
   A wrong pair crops the photograph. Check a file's size with:
   ```bash
   sips -g pixelWidth -g pixelHeight public/photos/book/book-01.jpg
   ```
2. **Hero and reel need a dark lower third.** The name and the play button sit
   there. A bright bottom edge makes them hard to read.

Export at roughly 1600px on the long edge and 80–85% JPEG quality. Bigger files
make casting wait; these are viewed on screen, not printed from the page.

## Commands

```bash
npm run dev
```

Local preview at http://localhost:3000, reloads as you edit.

```bash
npm run build
```

Builds the static site into `out/`. Run before `downloads`.

```bash
npm run downloads
```

Regenerates `public/downloads/`: the one-page résumé PDF, the A5 comp card, and
the headshot ZIP. All three are generated from `content/site.ts`, so they can
never disagree with the website. Run this after changing any credit,
measurement, or headshot.

## Structure

```
app/                 pages: /, /headshots, /portfolio, /film, /resume
  print/             hidden print layouts, the source of the PDFs
components/          cursor, grain, gallery, lightbox, credit strip, nav, footer
content/site.ts      ← all content
public/photos/       photography
public/video/        showreel and clips
public/downloads/    generated PDFs and ZIP (do not edit by hand)
scripts/             the downloads generator
```

## Accessibility

The site is built to WCAG 2.2 AA and was verified, not assumed: text contrast
including text sitting over photographs, keyboard operation of the lightbox
(arrows to move, Escape to close, focus restored), `prefers-reduced-motion`,
and a full render with JavaScript disabled.

If you add content, keep to it: write real alt text describing the frame, and
don't drop text onto a bright part of a photograph without a scrim behind it.
