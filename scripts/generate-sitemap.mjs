// Writes public/sitemap.xml from the static routes and every published Perspective.
// Run: npm run sitemap (also runs before every build).
import { readFileSync, writeFileSync } from "node:fs";

const ORIGIN = (process.env.VITE_SITE_URL || "https://offtempo.co.uk").replace(/\/$/, "");
const STATIC = [
  "/",
  "/angles",
  "/spectrum-scan",
  "/perspectives",
  "/sample-audit",
  "/legal",
  "/legal/website-terms",
  "/legal/privacy",
  "/legal/cookies",
  "/legal/terms-of-business",
  "/legal/revenue-share",
];

const articles = [];
for (const file of ["src/data/perspectives.ts", "src/data/perspective-seo-cluster.ts"]) {
  const src = readFileSync(file, "utf8");
  const re = /slug:\s*"([^"]+)"[\s\S]*?status:\s*"([^"]+)"[\s\S]*?publishedAt:\s*"([^"]+)"/g;
  for (const m of src.matchAll(re)) {
    if (m[2] === "published") articles.push({ slug: m[1], date: m[3] });
  }
}

const urls = [
  ...STATIC.map((p) => `  <url><loc>${ORIGIN}${p}</loc></url>`),
  ...articles.map(
    (a) => `  <url><loc>${ORIGIN}/perspectives/${a.slug}</loc><lastmod>${a.date}</lastmod></url>`,
  ),
];

writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
);
console.log(`sitemap.xml: ${urls.length} URLs`);
