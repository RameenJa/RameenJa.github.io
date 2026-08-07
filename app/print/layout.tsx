/**
 * Print surfaces reuse the root layout (App Router allows only one root),
 * so the site chrome is suppressed here rather than restructured into route
 * groups. These routes exist only as the source for the PDFs in
 * public/downloads and are marked noindex.
 */
export default function PrintLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`
        body > header,
        body > footer,
        body > a[href="#main"],
        .grain-layer,
        .vignette-layer,
        .cursor-mark { display: none !important; }
        html, body { background: #fff !important; }
        body { overflow: visible !important; }
        main { padding: 0 !important; }
      `}</style>
      {children}
    </>
  );
}
