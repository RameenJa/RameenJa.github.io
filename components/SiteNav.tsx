"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, person } from "@/content/site";

/**
 * Solid paper from the first pixel. The nav no longer floats over a
 * photograph, so it needs no scrim and never has a legibility problem.
 */
export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);

  /* The lifted state is a DOM attribute, not React state. Storing it in
     state meant a setState on every scroll event and a re-render of the
     whole nav with it; this writes one attribute and lets CSS do the rest.
     It also settles the lint rule against setState inside an effect body. */
  useEffect(() => {
    const el = header.current;
    if (!el) return;
    let lifted: boolean | null = null;
    const sync = () => {
      const next = window.scrollY > 16;
      if (next === lifted) return;
      lifted = next;
      el.dataset.lifted = String(next);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    return () => window.removeEventListener("scroll", sync);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      ref={header}
      data-open={open || undefined}
      className="site-nav fixed inset-x-0 top-0"
      style={{ zIndex: "var(--z-sticky)" }}
    >
      <div className="gutter flex items-center justify-between py-4">
        <Link
          href="/"
          data-cursor-target="link"
          className="display text-[1.3rem] leading-none tracking-[-0.01em] whitespace-nowrap"
        >
          {person.name}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                data-cursor-target="link"
                aria-current={active ? "page" : undefined}
                className="relative py-2 text-[0.8125rem] font-medium tracking-[0.06em] whitespace-nowrap uppercase transition-colors duration-300"
                style={{ color: active ? "var(--color-ink)" : "var(--color-ink-3)" }}
              >
                {item.label}
                <span
                  aria-hidden
                  className="absolute bottom-0.5 left-0 h-[2px] w-full origin-left transition-transform duration-500"
                  style={{
                    background: "var(--color-accent)",
                    transform: active ? "scaleX(1)" : "scaleX(0)",
                    transitionTimingFunction: "var(--ease-out-expo)",
                  }}
                />
              </Link>
            );
          })}
          <Link
            href="/contact"
            data-cursor-target="link"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className="rounded-full px-5 py-2.5 text-[0.8125rem] font-medium tracking-[0.06em] uppercase transition-transform duration-300 hover:-translate-y-0.5"
            style={{ background: "var(--color-accent-strong)", color: "var(--color-bg)" }}
          >
            Contact
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="label py-2 lg:hidden"
          style={{ color: "var(--color-ink)" }}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="gutter flex flex-col gap-1 pb-10 lg:hidden">
          <hr className="rule mb-6" />
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="display py-2 text-[2rem]"
              style={{ color: pathname === item.href ? "var(--color-accent-ink)" : "var(--color-ink)" }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="display py-2 text-[2rem]"
            style={{ color: pathname === "/contact" ? "var(--color-accent-ink)" : "var(--color-ink)" }}
          >
            Contact
          </Link>
        </div>
      )}
    </header>
  );
}
