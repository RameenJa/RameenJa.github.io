import Link from "next/link";

export default function NotFound() {
  return (
    <section className="gutter grid min-h-[70svh] content-center">
      <p className="label mb-5">404</p>
      <h1 className="display text-[var(--text-h1)]">That page is not on file.</h1>
      <p className="measure mt-5" style={{ color: "var(--color-ink-2)" }}>
        The link may be out of date. Everything current sits on the home page.
      </p>
      <Link
        href="/"
        data-cursor-target="link"
        className="label mt-9 inline-block"
        style={{ color: "var(--color-accent-ink)" }}
      >
        Back to the start →
      </Link>
    </section>
  );
}
