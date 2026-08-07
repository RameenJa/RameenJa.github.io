import Link from "next/link";
import { nav, person, downloads } from "@/content/site";

export default function SiteFooter() {
  return (
    <footer style={{ background: "var(--color-bg-deep)", borderTop: "1px solid var(--color-line)" }}>
      <div className="gutter pt-24 pb-14">
        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="label mb-5">Bookings</p>
            <a
              href={`mailto:${person.email}`}
              data-cursor-target="link"
              className="display block text-[clamp(1.75rem,4.5vw,3rem)] transition-colors duration-300"
              style={{ color: "var(--color-ink)" }}
            >
              {person.email}
            </a>
            {person.agency ? (
              <p className="mt-5 text-sm" style={{ color: "var(--color-ink-3)" }}>
                Represented by {person.agency.name} · {person.agency.contact} · {person.agency.email}
              </p>
            ) : (
              <p className="mt-5 text-sm" style={{ color: "var(--color-ink-3)" }}>
                Direct enquiries only. {person.location}.
              </p>
            )}
          </div>

          <div>
            <p className="label mb-5">Pages</p>
            <ul className="space-y-1.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    data-cursor-target="link"
                    className="inline-block py-1 text-[0.9375rem] transition-colors duration-300 hover:text-[var(--color-key)]"
                    style={{ color: "var(--color-ink-2)" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label mb-5">Files</p>
            <ul className="space-y-1.5">
              {downloads.map((d) => (
                <li key={d.file}>
                  <a
                    href={d.file}
                    download
                    data-cursor-target="link"
                    className="inline-block py-1 text-[0.9375rem] transition-colors duration-300 hover:text-[var(--color-key)]"
                    style={{ color: "var(--color-ink-2)" }}
                  >
                    {d.label}{" "}
                    <span style={{ color: "var(--color-ink-3)", fontSize: "0.8125rem" }}>{d.meta}</span>
                  </a>
                </li>
              ))}
              {person.instagram && (
                <li>
                  <a
                    href={person.instagram}
                    target="_blank"
                    rel="noreferrer noopener"
                    data-cursor-target="link"
                    className="inline-block py-1 text-[0.9375rem] transition-colors duration-300 hover:text-[var(--color-key)]"
                    style={{ color: "var(--color-ink-2)" }}
                  >
                    Instagram
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <hr className="rule mt-20 mb-6" />
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="label">
            © {new Date().getFullYear()} {person.name}
          </p>
          <p className="label">{person.roles.join(" · ")}</p>
        </div>
      </div>
    </footer>
  );
}
