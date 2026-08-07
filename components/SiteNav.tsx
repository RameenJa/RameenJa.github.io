"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, person } from "@/content/site";

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className="fixed inset-x-0 top-0 transition-colors duration-500"
      style={{
        zIndex: "var(--z-sticky)",
        backgroundColor: lifted || open ? "color-mix(in oklab, var(--color-bg) 88%, transparent)" : "transparent",
        backdropFilter: lifted || open ? "blur(14px)" : "none",
        borderBottom: `1px solid ${lifted && !open ? "var(--color-line)" : "transparent"}`,
      }}
    >
      {/* Top scrim. The nav sits over a full-bleed photograph on the home
          page, and a blown-out highlight behind the wordmark makes it
          unreadable. Only needed before the bar itself goes opaque. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-28 transition-opacity duration-500"
        style={{
          opacity: lifted || open ? 0 : 1,
          background:
            "linear-gradient(to bottom, color-mix(in oklab, var(--color-bg-deep) 72%, transparent), transparent)",
        }}
      />

      <div className="gutter relative flex items-center justify-between py-5">
        <Link
          href="/"
          data-cursor-target="link"
          className="display text-[1.25rem] leading-none tracking-[-0.01em]"
          style={{ color: "var(--color-ink)" }}
        >
          {person.name}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                data-cursor-target="link"
                aria-current={active ? "page" : undefined}
                className="relative py-2 text-[0.8125rem] font-medium tracking-[0.06em] uppercase transition-colors duration-300"
                style={{ color: active ? "var(--color-ink)" : "var(--color-ink-3)" }}
              >
                {item.label}
                <span
                  aria-hidden
                  className="absolute bottom-0.5 left-0 h-px w-full origin-left transition-transform duration-500"
                  style={{
                    background: "var(--color-key)",
                    transform: active ? "scaleX(1)" : "scaleX(0)",
                    transitionTimingFunction: "var(--ease-out-expo)",
                  }}
                />
              </Link>
            );
          })}
          <a
            href={`mailto:${person.email}`}
            data-cursor-target="link"
            className="rounded-full px-5 py-2 text-[0.8125rem] font-medium tracking-[0.06em] uppercase transition-all duration-300 hover:brightness-110"
            style={{ border: "1px solid var(--color-key)", color: "var(--color-key)" }}
          >
            Contact
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="label md:hidden"
          style={{ color: "var(--color-ink)" }}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="gutter flex flex-col gap-1 pb-10 md:hidden">
          <hr className="rule mb-6" />
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="display py-2 text-[2rem]"
              style={{ color: pathname === item.href ? "var(--color-key)" : "var(--color-ink)" }}
            >
              {item.label}
            </Link>
          ))}
          <a href={`mailto:${person.email}`} className="display py-2 text-[2rem]" style={{ color: "var(--color-ink)" }}>
            Contact
          </a>
        </div>
      )}
    </header>
  );
}
