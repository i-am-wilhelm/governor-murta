// Builds the deployable site into dist/ in the layout BackGold expects:
//   dist/client  the page, photos and static files
//   dist/server  the small Worker that serves them
//
// The public site address is filled in wherever %SITE_URL% appears
// (canonical link, share-card URLs, robots.txt, sitemap.xml).
// Set SITE_URL to change it, e.g.  SITE_URL=https://murtaforgovernor.com npm run build
import { cp, readFile, rm, writeFile, readdir, stat } from "node:fs/promises";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const SITE_URL = (process.env.SITE_URL || "https://governormurta.com").replace(/\/+$/, "");
const BUILD_DATE = new Date().toISOString().slice(0, 10);
const TEXT = new Set([".html", ".txt", ".xml", ".svg", ".json", ".webmanifest"]);

const dist = join(root, "dist");
await rm(dist, { recursive: true, force: true });
await cp(join(root, "public"), join(dist, "client"), { recursive: true });
await cp(join(root, "worker"), join(dist, "server"), { recursive: true });

async function fill(dir) {
  for (const name of await readdir(dir)) {
    const p = join(dir, name);
    if ((await stat(p)).isDirectory()) { await fill(p); continue; }
    if (!TEXT.has(extname(name))) continue;
    const before = await readFile(p, "utf8");
    const after = before.replaceAll("%SITE_URL%", SITE_URL).replaceAll("%BUILD_DATE%", BUILD_DATE);
    if (after !== before) await writeFile(p, after);
  }
}
await fill(join(dist, "client"));

console.log(`Built dist/ for ${SITE_URL}`);
