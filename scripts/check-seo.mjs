import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const site = "https://printbridge.vergil.page";
const dist = new URL("../docs/.vitepress/dist/", import.meta.url);
const read = (file) => readFile(new URL(file, dist), "utf8");
const sitemap = await read("sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const index = await read("llms.txt");
const bundle = await read("llms-full.txt");
const titles = new Set();
const descriptions = new Set();

assert.ok((await read("robots.txt")).includes(`Sitemap: ${site}/sitemap.xml`));
assert.ok(urls.includes(site + "/"), "Missing homepage in sitemap");
assert.equal(new Set(urls).size, urls.length, "Duplicate sitemap URL");
assert.doesNotMatch(bundle, /<script setup>|<DownloadOptions|<ClientOnly>|\]\([^)]*\.md\)/);

for (const url of urls) {
  assert.ok(url.startsWith(site + "/") && !url.endsWith(".html"), url);
  const path = url.slice(site.length + 1);
  const html = await read(path.replace(/(^|\/)$/, "$1index") + ".html");
  const slug = path.replace(/^zh-CN\//, "");
  const en = site + "/" + slug;
  const zh = site + "/zh-CN/" + slug;
  assert.ok(urls.includes(en) && urls.includes(zh), `Missing translation for ${url}`);
  assert.equal(html.match(/<h1\b/g)?.length, 1, url);
  assert.equal(html.match(/rel="canonical" href="([^"]+)"/)?.[1], url);
  assert.ok(html.includes(`property="og:url" content="${url}"`), url);
  for (const [lang, href] of Object.entries({ en, "zh-CN": zh, "x-default": en })) {
    assert.ok(html.includes(`hreflang="${lang}" href="${href}"`), `${url} → ${lang}`);
  }
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), `Missing or duplicate title on ${url}`);
  assert.ok(description && !descriptions.has(description), `Missing or duplicate description on ${url}`);
  titles.add(title);
  descriptions.add(description);
  const data = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)?.[1];
  assert.ok(data && JSON.parse(data)["@graph"].length, `Missing structured data on ${url}`);
  assert.ok(index.includes(`](${url})`), `Missing from llms.txt: ${url}`);
  assert.ok(bundle.includes(`\n${url}\n\n`), `Missing from llms-full.txt: ${url}`);
}

console.log(`Verified SEO and AI discovery files for ${urls.length} pages.`);
