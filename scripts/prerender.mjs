// Saves every page in the sitemap as a plain HTML file next to the built assets.
// Cloudflare then serves them straight from its network: quicker, free, and never
// near the free plan's per-request CPU limit. Any other address still reaches the Worker.
// Runs by itself after `npm run build`.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const OUT = ".output/public";
const urls = [...readFileSync("public/sitemap.xml", "utf8").matchAll(/<loc>(.*?)<\/loc>/g)].map(
  (m) => new URL(m[1]),
);

const { default: worker } = await import(pathToFileURL(".output/server/index.mjs").href);
const env = { ASSETS: { fetch: async () => new Response(null, { status: 404 }) } };
const ctx = { waitUntil() {}, passThroughOnException() {} };

for (const url of urls) {
  const res = await worker.fetch(new Request(url), env, ctx);
  const html = await res.text();
  if (res.status !== 200 || !html.includes("</html>")) {
    throw new Error(`Could not build ${url.pathname}: ${res.status}`);
  }
  const file = join(OUT, url.pathname === "/" ? "index.html" : `${url.pathname}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}
console.log(`Saved ${urls.length} pages as plain files`);
process.exit(0);
