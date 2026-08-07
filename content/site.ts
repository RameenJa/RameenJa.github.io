/* ============================================================
   EVERYTHING RAMEEN EDITS LIVES HERE.
   ------------------------------------------------------------
   Components read from this file and never hardcode a string.
   To swap a photo: drop your file into public/photos/... using
   the same filename, or change the `src` below. That's it.

   Anything marked  // PLACEHOLDER  is stand-in content and
   should be replaced before the site goes public.
   ============================================================ */

export type Photo = {
  src: string;
  alt: string;
  /** Native aspect ratio. Keeps the masonry from jumping while loading. */
  w: number;
  h: number;
  caption?: string;
  credit?: string;
  tag?: "Editorial" | "Campaign" | "Beauty" | "Runway" | "Motion";
};

export type Clip = {
  src: string;
  poster: string;
  title: string;
  meta: string;
};

export type Credit = {
  year: string;
  title: string;
  role: string;
  /** Production company, network, brand, or director. */
  house: string;
  kind: "Film" | "Television" | "Commercial" | "Campaign" | "Theatre" | "Music Video";
  still?: string;
  note?: string;
};

/* ---------- Identity ---------- */

export const person = {
  name: "Rameen Jafri",
  first: "Rameen",
  last: "Jafri",
  roles: ["Actor", "Model"],
  /** Shown under the name on the home page. One line, no adjectives. */
  strapline: "Film, television and campaign work. Based in San Francisco, travelling for the right job.",
  location: "San Francisco, CA",
  /** Set to null when not currently available. */
  availability: "Available for bookings", // PLACEHOLDER
  email: "hello@rameenjafri.com", // PLACEHOLDER
  instagram: "https://instagram.com/", // PLACEHOLDER
  imdb: null as string | null, // PLACEHOLDER — paste the IMDb URL when there is one
  /** Leave `agency: null` if unrepresented; the contact block adapts. */
  agency: null as { name: string; contact: string; email: string } | null,
};

/* ---------- The stat block. Casting reads this first. ---------- */
/* Model measurements follow the standard comp-card set: height,
   bust/waist/hips, dress, shoe, hair, eyes.                       */

export const stats: { label: string; value: string }[] = [
  { label: "Height", value: "5′7″ / 170 cm" }, // PLACEHOLDER
  { label: "Bust", value: "32″ / 81 cm" }, // PLACEHOLDER
  { label: "Waist", value: "24″ / 61 cm" }, // PLACEHOLDER
  { label: "Hips", value: "34″ / 86 cm" }, // PLACEHOLDER
  { label: "Dress", value: "US 2 / EU 34" }, // PLACEHOLDER
  { label: "Shoe", value: "US 7.5 / EU 38" }, // PLACEHOLDER
  { label: "Hair", value: "Black" }, // PLACEHOLDER
  { label: "Eyes", value: "Dark brown" }, // PLACEHOLDER
];

export const castingFacts: { label: string; value: string }[] = [
  { label: "Union", value: "SAG-AFTRA eligible" }, // PLACEHOLDER
  { label: "Plays age", value: "21 – 30" }, // PLACEHOLDER
  { label: "Accents", value: "Neutral American, British RP, Urdu-inflected English" }, // PLACEHOLDER
  { label: "Languages", value: "English (native), Urdu (native), Hindi (fluent)" }, // PLACEHOLDER
  { label: "Work auth.", value: "US work authorised" }, // PLACEHOLDER
  { label: "Travel", value: "Passport current, will travel" }, // PLACEHOLDER
];

/* ---------- Reel ---------- */

export const reel = {
  src: "/video/reel.mp4",
  poster: "/video/reel-poster.jpg",
  title: "Showreel", // PLACEHOLDER footage
  meta: "2026 · 1 min 12 sec",
};

export const clips: Clip[] = [
  { src: "/video/clip-01.mp4", poster: "/video/clip-01-poster.jpg", title: "Dramatic reel", meta: "Scene work · 0:48" }, // PLACEHOLDER
  { src: "/video/clip-02.mp4", poster: "/video/clip-02-poster.jpg", title: "Commercial reel", meta: "Brand work · 0:36" }, // PLACEHOLDER
  { src: "/video/clip-03.mp4", poster: "/video/clip-03-poster.jpg", title: "Motion test", meta: "Studio · 0:22" }, // PLACEHOLDER
];

/* ---------- Headshots ---------- */
/* Alt text describes the frame, not the file. It is part of the voice. */

/* Headshots render on a forced 3:4 grid, where uniformity is the point, so
   `w`/`h` here are only used by the lightbox. */
export const headshots: Photo[] = [
  { src: "/photos/headshots/headshot-01.jpg", alt: "Theatrical headshot, low key, three-quarter turn to camera", w: 1400, h: 1960, caption: "Theatrical" },
  { src: "/photos/headshots/headshot-02.jpg", alt: "Warm natural-light headshot, direct eye line", w: 1400, h: 2099, caption: "Commercial" },
  { src: "/photos/headshots/headshot-03.jpg", alt: "Black and white beauty headshot, hard side light", w: 1400, h: 2100, caption: "Beauty" },
  { src: "/photos/headshots/headshot-04.jpg", alt: "Outdoor headshot, soft overcast light, hair down", w: 1400, h: 2097, caption: "Natural" },
  { src: "/photos/headshots/headshot-05.jpg", alt: "Studio headshot on grey seamless, shoulders square", w: 1400, h: 1750, caption: "Studio" },
  { src: "/photos/headshots/headshot-06.jpg", alt: "Close portrait, minimal makeup, neutral expression", w: 1400, h: 2100, caption: "Digitals" },
];

/* ---------- The book ---------- */

/* `w` and `h` are the file's real pixel dimensions, not a guess. The masonry
   sizes each frame from them, so a wrong number crops the photograph. When
   you swap a file, update the pair. The mix of ratios is deliberate: twelve
   identical 2:3 frames read as a database, not a book. */
export const book: Photo[] = [
  { src: "/photos/book/book-01.jpg", alt: "Street editorial, slip dress against a wet pavement", w: 1600, h: 2000, tag: "Editorial", caption: "Untitled series", credit: "Ph. — TBC" },
  { src: "/photos/book/book-02.jpg", alt: "Beauty close-up against a saturated red ground", w: 1600, h: 2400, tag: "Beauty", caption: "Colour study", credit: "Ph. — TBC" },
  { src: "/photos/book/book-03.jpg", alt: "Tailoring editorial, checked blazer, hands in pockets", w: 1600, h: 1600, tag: "Editorial", caption: "Tailoring", credit: "Ph. — TBC" },
  { src: "/photos/book/book-04.jpg", alt: "Hair in motion, black and white, backlit", w: 1600, h: 2130, tag: "Beauty", caption: "Movement", credit: "Ph. — TBC" },
  { src: "/photos/book/book-05.jpg", alt: "Oversized grey coat, studio, arms folded", w: 1600, h: 2400, tag: "Campaign", caption: "Outerwear", credit: "Ph. — TBC" },
  { src: "/photos/book/book-06.jpg", alt: "Cobalt suit on a bright sunlit wall, seated", w: 1600, h: 1070, tag: "Campaign", caption: "Colour block", credit: "Ph. — TBC" },
  { src: "/photos/book/book-07.jpg", alt: "Documentary frame, walking a narrow street", w: 1600, h: 2000, tag: "Editorial", caption: "On location", credit: "Ph. — TBC" },
  { src: "/photos/book/book-08.jpg", alt: "Black and white portrait, shoulder turned away", w: 1600, h: 2400, tag: "Editorial", caption: "Monochrome", credit: "Ph. — TBC" },
  { src: "/photos/book/book-09.jpg", alt: "Studio beauty frame, hard light across the cheekbone", w: 1600, h: 2130, tag: "Beauty", caption: "Studio light", credit: "Ph. — TBC" },
  { src: "/photos/book/book-10.jpg", alt: "Campaign frame on a clean seamless, full length", w: 1600, h: 1600, tag: "Campaign", caption: "Seamless", credit: "Ph. — TBC" },
  { src: "/photos/book/book-11.jpg", alt: "Amber scarf, low sun, eyes to camera", w: 1600, h: 2400, tag: "Editorial", caption: "Golden hour", credit: "Ph. — TBC" },
  { src: "/photos/book/book-12.jpg", alt: "Cinematic frame, shallow depth, practical light behind", w: 1600, h: 900, tag: "Motion", caption: "Film still", credit: "Dir. — TBC" },
];

export const bookFilters = ["All", "Editorial", "Campaign", "Beauty", "Motion"] as const;

/* ---------- Credits ---------- */

export const credits: Credit[] = [
  // PLACEHOLDER — replace every row with real work.
  { year: "2026", title: "The Quiet Part", role: "Noor (Supporting)", house: "Dir. A. Rahman · Feature", kind: "Film", still: "/photos/film/still-01.jpg", note: "Premiered at a regional festival circuit." },
  { year: "2026", title: "Meridian", role: "Zoya (Recurring)", house: "Streaming limited series", kind: "Television", still: "/photos/film/still-02.jpg" },
  { year: "2025", title: "Fall / Winter Campaign", role: "Principal", house: "Global apparel brand", kind: "Campaign", still: "/photos/film/still-03.jpg", note: "Print, out-of-home and social cutdowns." },
  { year: "2025", title: "Everyday Ritual", role: "Lead", house: "National beauty spot, 30s", kind: "Commercial", still: "/photos/film/still-04.jpg" },
  { year: "2025", title: "Rooms We Left", role: "Sara (Lead)", house: "Short film · 18 min", kind: "Film" },
  { year: "2024", title: "Resort '25 Lookbook", role: "Principal", house: "Independent label", kind: "Campaign" },
  { year: "2024", title: "Static", role: "Featured", house: "Music video, dir. J. Okonkwo", kind: "Music Video" },
  { year: "2023", title: "A House in Lahore", role: "Ayesha", house: "Regional theatre, 6-week run", kind: "Theatre" },
];

/** Brands and productions shown as a credibility wall. Text only, set in the display face. */
export const clientWall: string[] = [
  // PLACEHOLDER
  "Meridian", "Atelier Sud", "Kaya Beauty", "Northbound", "Studio Fenn", "Cormo", "Lyra Films", "Halcyon",
];

/* ---------- Résumé ---------- */

export const training: { year: string; what: string; where: string }[] = [
  // PLACEHOLDER
  { year: "2024 – 2026", what: "Meisner technique, two-year conservatory", where: "Studio TBC, San Francisco" },
  { year: "2025", what: "On-camera audition intensive", where: "Casting workshop, Los Angeles" },
  { year: "2024", what: "Voice and dialects", where: "Private coaching" },
  { year: "2023", what: "Movement for camera", where: "Workshop series" },
];

export const skills: { group: string; items: string[] }[] = [
  // PLACEHOLDER
  { group: "Performance", items: ["Meisner", "Improvisation", "Scene study", "Cold reading", "Self-tape (full home setup)"] },
  { group: "Movement", items: ["Classical Kathak", "Contemporary", "Yoga (intermediate)", "Horse riding", "Swimming"] },
  { group: "Voice", items: ["Neutral American", "British RP", "Urdu-inflected English", "Voiceover", "Singing (mezzo)"] },
  { group: "Other", items: ["Full clean driving licence", "Manual transmission", "Calligraphy", "Basic stage combat"] },
];

/* ---------- Downloads ---------- */
/* Casting will look for these. Keep the files in public/downloads/. */

export const downloads: { label: string; file: string; meta: string }[] = [
  { label: "Résumé", file: "/downloads/rameen-jafri-resume.pdf", meta: "PDF · one page" }, // PLACEHOLDER file
  { label: "Comp card", file: "/downloads/rameen-jafri-comp-card.pdf", meta: "PDF · A5, both sides" }, // PLACEHOLDER file
  { label: "Headshots", file: "/downloads/rameen-jafri-headshots.zip", meta: "ZIP · print resolution" }, // PLACEHOLDER file
];

/* ---------- Contact form ---------- */
/**
 * GitHub Pages serves static files, so a form needs a third-party endpoint
 * to receive submissions. Until one is set here, the form falls back to
 * opening a pre-filled email — it always works, it just costs the sender a
 * step on mobile.
 *
 * To switch it on, pick either service (both have a free tier that covers a
 * portfolio's volume) and paste the URL below:
 *
 *   Formspree   https://formspree.io  →  https://formspree.io/f/xxxxxxxx
 *   Web3Forms   https://web3forms.com →  https://api.web3forms.com/submit
 *
 * Web3Forms also needs its access key; put it in `formAccessKey`.
 */
export const formEndpoint: string | null = null; // PLACEHOLDER
export const formAccessKey: string | null = null; // Web3Forms only

export const enquiryTypes = [
  "Casting / audition",
  "Campaign or brand",
  "Editorial",
  "Agency representation",
  "Something else",
] as const;

/* ---------- Navigation ---------- */

export const nav = [
  { href: "/", label: "Home" },
  { href: "/headshots", label: "Headshots" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/film", label: "Film & Campaigns" },
  { href: "/resume", label: "Résumé" },
];

export const siteUrl = "https://rameenja.github.io"; // update when the custom domain is connected

/* ---------- Search engine visibility ---------- */
/**
 * While the site still carries placeholder credits, measurements and stock
 * photography, it must not be indexed. Those are invented facts published
 * under a real person's name, and a casting director finding them in a
 * search result is a real problem.
 *
 * Flip this to `true` once every `// PLACEHOLDER` above has been replaced
 * with Rameen's own work. Nothing else needs to change.
 */
export const contentIsReal = false;
