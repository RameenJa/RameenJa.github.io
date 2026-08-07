"use client";

import { useState } from "react";
import { enquiryTypes, formAccessKey, formEndpoint, person } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Static hosting means the form needs a third-party endpoint. Until one is
 * configured in content/site.ts it degrades to a pre-filled mailto, which
 * always works — so the form is never a dead end, it just costs a step.
 *
 * Native `required`, `type` and `autoComplete` do the validation. A custom
 * validation layer here would only get in the way of the browser's own,
 * which is already better on mobile.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real people never fill a hidden field.
    if (data.get("company_website")) return;

    if (!formEndpoint) {
      const body = [
        `Name: ${data.get("name")}`,
        `Email: ${data.get("email")}`,
        `Organisation: ${data.get("organisation") || "—"}`,
        `Enquiry: ${data.get("enquiry")}`,
        `Dates: ${data.get("dates") || "—"}`,
        "",
        String(data.get("message") ?? ""),
      ].join("\n");
      window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(
        `${data.get("enquiry")} — ${data.get("name")}`,
      )}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    setError(null);
    try {
      if (formAccessKey) data.set("access_key", formAccessKey);
      data.set("subject", `${data.get("enquiry")} — ${data.get("name")}`);

      const res = await fetch(formEndpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(`The server replied ${res.status}.`);
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  if (status === "sent") {
    return (
      <div
        className="rounded-lg px-6 py-10 text-center"
        style={{ background: "var(--color-accent-soft)", color: "var(--color-ink)" }}
        role="status"
      >
        <p className="display text-[1.75rem]">Thank you.</p>
        <p className="mt-2 text-[0.9375rem]" style={{ color: "var(--color-ink-2)" }}>
          Your message is with {person.first}. She replies to booking enquiries within
          a working day.
        </p>
      </div>
    );
  }

  const field =
    "w-full rounded-lg px-4 py-3 text-[1rem] transition-colors duration-200 outline-none";
  const fieldStyle = {
    background: "var(--color-bg)",
    border: "1px solid var(--color-line)",
    color: "var(--color-ink)",
  } as const;

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate={false}>
      {/* Honeypot. Off-screen rather than display:none, which some bots skip. */}
      <div aria-hidden className="absolute h-px w-px overflow-hidden opacity-0" style={{ left: -9999 }}>
        <label htmlFor="company_website">Leave this empty</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label mb-2 block">
            Your name
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            className={field}
            style={fieldStyle}
          />
        </div>
        <div>
          <label htmlFor="email" className="label mb-2 block">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            inputMode="email"
            autoComplete="email"
            className={field}
            style={fieldStyle}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="organisation" className="label mb-2 block">
            Production or brand <span style={{ textTransform: "none" }}>(optional)</span>
          </label>
          <input
            id="organisation"
            name="organisation"
            autoComplete="organization"
            className={field}
            style={fieldStyle}
          />
        </div>
        <div>
          <label htmlFor="enquiry" className="label mb-2 block">
            Type of enquiry
          </label>
          <select id="enquiry" name="enquiry" required className={field} style={fieldStyle}>
            {enquiryTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="dates" className="label mb-2 block">
          Shoot or audition dates <span style={{ textTransform: "none" }}>(optional)</span>
        </label>
        <input
          id="dates"
          name="dates"
          placeholder="e.g. week of 14 September, or flexible"
          className={field}
          style={fieldStyle}
        />
      </div>

      <div>
        <label htmlFor="message" className="label mb-2 block">
          Details
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="The role or campaign, usage, location, and anything else useful."
          className={`${field} resize-y`}
          style={fieldStyle}
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-[0.9375rem]" style={{ color: "var(--color-accent-ink)" }}>
          That didn&apos;t send. {error} You can email{" "}
          <a href={`mailto:${person.email}`} className="underline">
            {person.email}
          </a>{" "}
          directly instead.
        </p>
      )}

      <div className="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={status === "sending"}
          data-cursor-target="link"
          className="rounded-full px-7 py-3.5 text-[0.8125rem] font-medium tracking-[0.06em] uppercase transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-60"
          style={{ background: "var(--color-accent-strong)", color: "var(--color-bg)" }}
        >
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        <p className="text-[0.875rem]" style={{ color: "var(--color-ink-3)" }}>
          Or email{" "}
          <a href={`mailto:${person.email}`} data-cursor-target="link" className="underline">
            {person.email}
          </a>
        </p>
      </div>
    </form>
  );
}
