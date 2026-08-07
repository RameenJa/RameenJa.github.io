import Link from "next/link";
import { nav, person, downloads } from "@/content/site";

/** The one espresso band every page ends on. */
export default function SiteFooter() {
  return (
    <footer className="band-dark">
      <div className="gutter pt-24 pb-14">
        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="label mb-5">Bookings</p>
            <a
              href={`mailto:${person.email}`}
              data-cursor-target="link"
              /* Sized to fit the column, not to look big. A longer address
                 than the one this was built with overflowed into the Pages
                 list; `break-words` makes that impossible whatever the
                 address becomes. */
              className="display block break-words text-[clamp(1.5rem,3.2vw,2.25rem)] transition-colors duration-300"
            >
              {person.email}
            </a>
            {person.agency ? (
              <p className="mt-5 text-sm" style={{ color: "var(--color-on-dark-2)" }}>
                Represented by {person.agency.name} · {person.agency.contact} · {person.agency.email}
              </p>
            ) : (
              <p className="mt-5 text-sm" style={{ color: "var(--color-on-dark-2)" }}>
                Direct enquiries only. {person.location}.
              </p>
            )}
          </div>

          <div>
            <p className="label mb-5">Pages</p>
            <ul className="space-y-1.5">
              {[...nav, { href: "/contact", label: "Contact" }].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    data-cursor-target="link"
                    className="inline-block py-1 text-[0.9375rem] transition-colors duration-300"
                    style={{ color: "var(--color-on-dark-2)" }}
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
                    className="inline-block py-1 text-[0.9375rem] transition-colors duration-300"
                    style={{ color: "var(--color-on-dark-2)" }}
                  >
                    {d.label}{" "}
                    <span style={{ color: "var(--color-on-dark-2)", opacity: 0.72, fontSize: "0.8125rem" }}>
                      {d.meta}
                    </span>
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
                    className="inline-block py-1 text-[0.9375rem] transition-colors duration-300"
                    style={{ color: "var(--color-on-dark-2)" }}
                  >
                    Instagram{" "}
                    <span style={{ color: "var(--color-on-dark-2)", opacity: 0.72, fontSize: "0.8125rem" }}>
                      @{person.instagram.replace(/\/$/, "").split("/").pop()}
                    </span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <hr
          className="mt-20 mb-6"
          style={{ border: 0, borderTop: "1px solid color-mix(in oklab, var(--color-on-dark) 20%, transparent)" }}
        />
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
