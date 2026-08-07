import type { Metadata } from "next";
import { book, headshots, person, stats } from "@/content/site";

/**
 * Print source for public/downloads/rameen-jafri-comp-card.pdf.
 *
 * Two A5 pages, the industry standard: front is one clean headshot with the
 * name; back is four frames showing range plus the vital stats. Agencies
 * print these at 5.5 × 8.5in / A5, so the layout is fixed to that ratio.
 *
 * Regenerate with `npm run downloads`.
 */
export const metadata: Metadata = {
  title: `${person.name} — Comp card`,
  robots: { index: false, follow: false },
};

export default function PrintCompCard() {
  // Four frames that show range. Guarded so a shorter book cannot crash it.
  const back = [headshots[1], book[0], book[1], book[2]].filter(Boolean);

  return (
    <>
      <style>{`
        @page { size:A5; margin:0; }
        .card { width:148mm; height:210mm; background:#faf4ea; color:#22201d; overflow:hidden; position:relative; page-break-after:always; }
        .card:last-child { page-break-after:auto; }
        .card .name { font-family: var(--font-bodoni), Georgia, serif; font-size:30pt; line-height:.95; letter-spacing:-.02em; }
        .card .meta { font-size:7pt; letter-spacing:.16em; text-transform:uppercase; color:#6b6357; }
        /* Flex column with min-height:0 on the image grid. The grid takes
           whatever is left after the stats block and can never push past
           the page edge, however many stats are listed. */
        .back { display:flex; flex-direction:column; height:100%; }
        .grid2 { display:grid; grid-template-columns:1fr 1fr; grid-template-rows:1fr 1fr; gap:2mm; flex:1 1 auto; min-height:0; }
        .grid2 img { width:100%; height:100%; object-fit:cover; display:block; min-height:0; }
        .foot { flex:0 0 auto; padding-top:5mm; }
        .stats { display:grid; grid-template-columns:1fr 1fr; gap:0 8mm; font-size:8pt; }
        .stats div { display:flex; justify-content:space-between; gap:3mm; padding:1.2mm 0; border-bottom:.4pt solid #ddd3c4; }
      `}</style>

      {/* Front */}
      <div className="card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={headshots[0].src}
          alt={headshots[0].alt}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, #faf4ea 6%, rgba(250,244,234,.72) 26%, transparent 52%)",
          }}
        />
        <div style={{ position: "absolute", left: "10mm", right: "10mm", bottom: "10mm" }}>
          <div className="name">{person.name}</div>
          <div className="meta" style={{ marginTop: "2.5mm" }}>
            {person.roles.join(" · ")} · {person.location}
          </div>
        </div>
      </div>

      {/* Back */}
      <div className="card" style={{ padding: "8mm" }}>
        <div className="back">
          <div className="grid2">
            {back.map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.src} src={p.src} alt={p.alt} />
            ))}
          </div>

          <div className="foot">
            {stats.length > 0 && (
            <div className="stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <span style={{ color: "#6b6357" }}>{s.label}</span>
                  <span>{s.value}</span>
                </div>
              ))}
            </div>
            )}
            <div
              className="meta"
              style={{ marginTop: "4mm", display: "flex", justifyContent: "space-between", gap: "4mm" }}
            >
              <span>{person.name}</span>
              <span>{person.email}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
