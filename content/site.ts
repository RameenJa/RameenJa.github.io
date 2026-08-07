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
  tag?: "Headshots" | "Portfolio";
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
  strapline: "Film and brand work, based in San Francisco. Currently taking on background, campaign and social shoots while building an audition reel.",
  location: "San Francisco, CA",
  /** Set to null when not currently available. */
  availability: "Available for bookings",
  email: "rameenjafri@hotmail.com",
  instagram: "https://instagram.com/rameenjafri_",
  imdb: null as string | null, // PLACEHOLDER — paste the IMDb URL when there is one
  /** Leave `agency: null` if unrepresented; the contact block adapts. */
  agency: null as { name: string; contact: string; email: string } | null,
};

/* ---------- The stat block. Casting reads this first. ---------- */
/* Model measurements follow the standard comp-card set: height,
   bust/waist/hips, dress, shoe, hair, eyes.                       */

/**
 * MEASUREMENTS — hidden until you have them.
 *
 * The section is built and ready; it just does not render while this list
 * is empty, so the résumé and comp card stay clean instead of showing
 * blank rows. Uncomment the lines below and fill in the values and it
 * reappears everywhere at once: the résumé page, the home stat block, and
 * the back of the comp card. Nothing else needs changing.
 *
 * Standard agency set. Rough is fine to start; get them measured properly
 * before signing with anyone.
 */
export const stats: { label: string; value: string }[] = [
  // { label: "Height", value: "" },
  // { label: "Bust",   value: "" },
  // { label: "Waist",  value: "" },
  // { label: "Hips",   value: "" },
  // { label: "Dress",  value: "" },
  // { label: "Shoe",   value: "" },
  // { label: "Hair",   value: "" },
  // { label: "Eyes",   value: "" },
];

/** Same rule: only what is verifiably true. */
export const castingFacts: { label: string; value: string }[] = [
  { label: "Based in", value: "San Francisco, CA" },
  // { label: "Union",      value: "" },  // SAG-AFTRA / eligible / non-union
  // { label: "Plays age",  value: "" },
  // { label: "Accents",    value: "" },
  // { label: "Languages",  value: "" },
  // { label: "Work auth.", value: "" },
];

/* ---------- Reel ---------- */

/**
 * Set to `null` until the audition reel exists. Everywhere the reel appears
 * falls back to an honest "in production" note rather than showing footage
 * that isn't hers.
 *
 * When the reel is ready: drop `reel.mp4` and `reel-poster.jpg` into
 * public/video/ and uncomment the object below.
 */
export const reel: { src: string; poster: string; title: string; meta: string } | null = null;
// export const reel = {
//   src: "/video/reel.mp4",
//   poster: "/video/reel-poster.jpg",
//   title: "Audition reel",
//   meta: "2026 · 1 min",
// };

export const clips: Clip[] = [];

/* ---------- Headshots ---------- */
/* Alt text describes the frame, not the file. It is part of the voice. */

/* Headshots render on a forced 3:4 grid, where uniformity is the point, so
   `w`/`h` here are only used by the lightbox. */
export const headshots: Photo[] = [
  { src: "/photos/headshots/headshot-01.jpg", alt: "Headshot in a black top against a warm wall, direct eye line", w: 1000, h: 1500, tag: "Headshots", caption: "Natural light" },
  { src: "/photos/headshots/headshot-02.jpg", alt: "Headshot in a blue-green top, smiling to camera", w: 1000, h: 1500, tag: "Headshots", caption: "Commercial" },
  { src: "/photos/headshots/headshot-03.jpg", alt: "Headshot in a rose satin kurta, natural light", w: 1000, h: 1500, tag: "Headshots", caption: "Colour" },
];

/* ---------- The book ---------- */

/* `w` and `h` are the file's real pixel dimensions, not a guess. The masonry
   sizes each frame from them, so a wrong number crops the photograph. When
   you swap a file, update the pair. The mix of ratios is deliberate: twelve
   identical 2:3 frames read as a database, not a book. */
export const book: Photo[] = [
  { src: "/photos/book/book-01.jpg", alt: "Bridal portrait in red and gold, looking back over the shoulder", w: 1200, h: 1800, tag: "Portfolio", caption: "Bridal" },
  { src: "/photos/book/book-02.jpg", alt: "Red and gold lehenga spread wide, shot from below", w: 1538, h: 1800, tag: "Portfolio", caption: "Movement" },
  { src: "/photos/book/book-03.jpg", alt: "Beside a red telephone box on Westminster Bridge Road, Big Ben behind", w: 1200, h: 1800, tag: "Portfolio", caption: "London" },
  { src: "/photos/book/book-04.jpg", alt: "At the railings of Buckingham Palace in a black top and denim", w: 1200, h: 1800, tag: "Portfolio", caption: "Westminster" },
  { src: "/photos/book/book-05.jpg", alt: "Walking Whitehall in the afternoon sun, Big Ben in the distance", w: 1200, h: 1800, tag: "Portfolio", caption: "On the street" },
  { src: "/photos/book/book-06.jpg", alt: "Outside St Giles' Cathedral in Edinburgh, sunglasses pushed up", w: 1200, h: 1800, tag: "Portfolio", caption: "Edinburgh" },
];

/**
 * Headshots and the book render on ONE page, not two tabs.
 *
 * Splitting nine photographs across two navigation items left both looking
 * thin, and a visitor has to click twice to see everything. They are one
 * gallery with a Headshots filter, which keeps the casting-specific set one
 * click away without giving it a half-empty page of its own.
 *
 * `headshots` stays a separate array because other things depend on it: the
 * comp card, the credit-strip fallback, and the print-resolution zip.
 */
export const gallery: Photo[] = [...headshots, ...book];

/* Plain words. "Editorial" and "Beauty" are industry shorthand that meant
   nothing to Rameen and would mean nothing to most visitors either; with
   nine photographs the split that actually helps is headshots vs the rest.
   Add finer categories back when there is enough work to need them. */
export const bookFilters = ["All", "Headshots", "Portfolio"] as const;

/* ---------- Credits ---------- */

/**
 * Real work only. Roles are described exactly as they were: "Background
 * artist" is not padded into anything else, and a social shoot is called a
 * social shoot. Casting checks, and one inflated credit costs more than ten
 * missing ones.
 *
 * `still` points at a frame from the job. Leave it out until there is one.
 */
export const credits: Credit[] = [
  {
    year: "2026",
    title: "Zuri",
    role: "Model",
    house: "Clothing brand · social campaign",
    kind: "Campaign",
    note: "Shot 14 July 2026.",
  },
  {
    year: "2026",
    title: "Waba Grill",
    role: "Talent",
    house: "Brand social shoot",
    kind: "Campaign",
    note: "Shot 23 June 2026.",
  },
  {
    year: "2026",
    title: "Freddie",
    role: "Background artist",
    house: "Feature film",
    kind: "Film",
    note: "Filmed 19 June 2026.",
  },
];

/** Brands and productions shown as a wall of names. Real ones only. */
export const clientWall: string[] = ["Freddie", "Waba Grill", "Zuri"];

/* ---------- Résumé ---------- */

/** Empty until there is real training to list. The section hides itself. */
export const training: { year: string; what: string; where: string }[] = [
  // { year: "2026", what: "", where: "" },
];

/**
 * Only things you'd be happy to be asked to do on the day. A skill listed
 * and then not delivered on set is worse than never listing it.
 */
export const skills: { group: string; items: string[] }[] = [
  // { group: "Performance", items: [] },
  // { group: "Movement",    items: [] },
  // { group: "Voice",       items: [] },
  // { group: "Other",       items: [] },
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
