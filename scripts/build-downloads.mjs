/**
 * Generates the three files casting expects to be able to download:
 *
 *   public/downloads/rameen-jafri-resume.pdf     (A4, one page)
 *   public/downloads/rameen-jafri-comp-card.pdf  (A5, two sides)
 *   public/downloads/rameen-jafri-headshots.zip  (print resolution)
 *
 * The PDFs are printed from /print/resume and /print/comp-card, so they are
 * generated from the same content/site.ts as the website and cannot drift.
 *
 * Run:  npm run downloads
 * (Requires `npm run build` first, and playwright installed.)
 */
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { mkdirSync, existsSync, readdirSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public", "downloads");
const PORT = 4311;

if (!existsSync(path.join(ROOT, "out"))) {
  console.error("No ./out directory. Run `npm run build` first.");
  process.exit(1);
}
mkdirSync(OUT, { recursive: true });

const server = spawn("npx", ["--yes", "serve", "-l", String(PORT), path.join(ROOT, "out")], {
  stdio: "ignore",
  detached: false,
});

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

try {
  // Give `serve` a moment, then confirm it is actually answering.
  let up = false;
  for (let i = 0; i < 20 && !up; i++) {
    await wait(500);
    try {
      const res = await fetch(`http://localhost:${PORT}/`);
      up = res.ok;
    } catch {
      /* not yet */
    }
  }
  if (!up) throw new Error(`static server never came up on :${PORT}`);

  const browser = await chromium.launch();
  const page = await browser.newPage();

  const print = async (route, file, format) => {
    await page.goto(`http://localhost:${PORT}${route}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(900);
    await page.pdf({
      path: path.join(OUT, file),
      format,
      printBackground: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
    });
    console.log(`ok  ${file}`);
  };

  await print("/print/resume/", "rameen-jafri-resume.pdf", "A4");
  await print("/print/comp-card/", "rameen-jafri-comp-card.pdf", "A5");
  await browser.close();

  const headshotDir = path.join(ROOT, "public/photos/headshots");
  const files = readdirSync(headshotDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  if (!files.length) throw new Error(`no headshots found in ${headshotDir}`);
  const zipPath = path.join(OUT, "rameen-jafri-headshots.zip");
  rmSync(zipPath, { force: true }); // zip appends otherwise
  execFileSync("zip", ["-j", "-q", zipPath, ...files.map((f) => path.join(headshotDir, f))]);
  console.log(`ok  rameen-jafri-headshots.zip (${files.length} files)`);
} finally {
  server.kill();
}
