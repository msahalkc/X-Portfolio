// Runs after every build (npm "postbuild"): writes dist/sitemap.xml with the home page and one entry
// per project page, so Google Search Console can find them all. public/robots.txt points to it.
import { writeFile } from "node:fs/promises";
import { loadContent } from "./load-content.mjs";

const SITE = "https://msahalkc.com";
const { products } = await loadContent();
const today = new Date().toISOString().slice(0, 10);
const urls = ["/", ...products.map((p) => `/projects/${p.slug}`)];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`;

await writeFile(new URL("../dist/sitemap.xml", import.meta.url), xml);
console.log(`sitemap: wrote ${urls.length} URLs`);
