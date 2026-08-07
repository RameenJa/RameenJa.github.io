import type { Metadata } from "next";
import { castingFacts, credits, person, skills, stats, training } from "@/content/site";

/**
 * Print source for public/downloads/rameen-jafri-resume.pdf.
 *
 * Casting prints these and staples them to the back of a headshot, so this
 * is black-on-white and sized to one A4 page. Same content object as the
 * site, so the PDF can never drift from the web résumé.
 *
 * Regenerate with `npm run downloads`.
 */
export const metadata: Metadata = {
  title: `${person.name} — Résumé`,
  robots: { index: false, follow: false },
};

const KIND_ORDER = ["Film", "Television", "Commercial", "Campaign", "Theatre", "Music Video"] as const;

export default function PrintResume() {
  const grouped = KIND_ORDER.map((kind) => ({
    kind,
    rows: credits.filter((c) => c.kind === kind),
  })).filter((g) => g.rows.length > 0);

  return (
    <div className="sheet">
      <style>{`
        .sheet { background:#fff; color:#111; padding:14mm 15mm; font-size:9pt; line-height:1.45; }
        .sheet h1 { font-family: var(--font-bodoni), Georgia, serif; font-size:26pt; line-height:1; letter-spacing:-0.02em; color:#111; margin:0; }
        .sheet h2 { font-size:7.5pt; letter-spacing:.16em; text-transform:uppercase; color:#666; margin:0 0 4pt; font-weight:600; }
        .sheet table { width:100%; border-collapse:collapse; table-layout:fixed; }
        .sheet td { padding:2.4pt 0; vertical-align:top; border-bottom:.4pt solid #e2e2e2; }
        .sheet .rule { border:0; border-top:.8pt solid #111; margin:7pt 0; }
        .sheet .muted { color:#555; }
        .sheet .cols { display:grid; grid-template-columns:1fr 1fr; gap:0 12mm; }
        .sheet .stat { display:flex; justify-content:space-between; gap:6pt; padding:1.6pt 0; border-bottom:.4pt solid #e8e8e8; }
        @page { size:A4; margin:0; }
      `}</style>

      <header style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "10mm" }}>
        <div>
          <h1>{person.name}</h1>
          <p className="muted" style={{ margin: "3pt 0 0" }}>
            {person.roles.join(" · ")} · {person.location}
          </p>
        </div>
        <div style={{ textAlign: "right" }}>
          <p style={{ margin: 0 }}>{person.email}</p>
          {person.agency && (
            <p className="muted" style={{ margin: 0 }}>
              {person.agency.name} · {person.agency.contact}
            </p>
          )}
          {castingFacts.find((f) => f.label === "Union") && (
            <p className="muted" style={{ margin: 0 }}>
              {castingFacts.find((f) => f.label === "Union")?.value}
            </p>
          )}
        </div>
      </header>

      <hr className="rule" />

      {(stats.length > 0 || castingFacts.length > 0) && (
      <div className="cols">
        {stats.length > 0 && (
        <section>
          <h2>Appearance</h2>
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <span className="muted">{s.label}</span>
              <span>{s.value}</span>
            </div>
          ))}
        </section>
        )}
        {castingFacts.length > 0 && (
        <section>
          <h2>Casting</h2>
          {castingFacts.map((s) => (
            <div className="stat" key={s.label}>
              <span className="muted">{s.label}</span>
              <span style={{ textAlign: "right" }}>{s.value}</span>
            </div>
          ))}
        </section>
        )}
      </div>
      )}

      <hr className="rule" />

      {grouped.map((g) => (
        <section key={g.kind} style={{ marginBottom: "6pt" }}>
          <h2>{g.kind}</h2>
          <table>
            <colgroup>
              <col style={{ width: "34%" }} />
              <col style={{ width: "24%" }} />
              <col style={{ width: "32%" }} />
              <col style={{ width: "10%" }} />
            </colgroup>
            <tbody>
              {g.rows.map((c) => (
                <tr key={c.title}>
                  <td>{c.title}</td>
                  <td>{c.role}</td>
                  <td className="muted">{c.house}</td>
                  <td className="muted" style={{ textAlign: "right" }}>
                    {c.year}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}

      {(training.length > 0 || skills.length > 0) && (
      <>
      <hr className="rule" />

      <div className="cols">
        {training.length > 0 && (
        <section>
          <h2>Training</h2>
          {training.map((t) => (
            <div key={t.what} style={{ padding: "2pt 0", borderBottom: ".4pt solid #e8e8e8" }}>
              <div>{t.what}</div>
              <div className="muted" style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{t.where}</span>
                <span>{t.year}</span>
              </div>
            </div>
          ))}
        </section>
        )}
        {skills.length > 0 && (
        <section>
          <h2>Special skills</h2>
          {skills.map((s) => (
            <p key={s.group} style={{ margin: "0 0 3pt" }}>
              <span className="muted">{s.group}: </span>
              {s.items.join(", ")}
            </p>
          ))}
        </section>
        )}
      </div>
      </>
      )}
    </div>
  );
}
