import type { NextConfig } from "next";

/**
 * Static export. GitHub Pages serves plain files, so there is no Next.js
 * server to optimize images at request time — `unoptimized` is required.
 * `trailingSlash` makes /portfolio resolve to /portfolio/index.html.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
