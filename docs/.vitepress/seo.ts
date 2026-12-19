import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { SiteConfig } from "vitepress";

export const siteUrl = "https://printbridge.vergil.page";
export const siteImage = siteUrl + "/screenshots/1.png";
const repository = "https://github.com/vergil-lai/print-bridge";
const license = "https://www.apache.org/licenses/LICENSE-2.0";
const appId = siteUrl + "/#software";

export function canonicalUrl(path: string) {
  return siteUrl + "/" + path.replace(/(^|\/)index\.md$/, "$1").replace(/\.md$/, "");
}

export function structuredData(url: string, lang: string, name: string, description: string) {
  const home = lang === "en" ? siteUrl + "/" : siteUrl + "/zh-CN/";
  const graph: object[] = [];
  if (url === home) {
    graph.push(
      { "@type": "WebSite", name: "PrintBridge", url: siteUrl + "/", inLanguage: ["en", "zh-CN"] },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "PrintBridge",
        description,
        url: home,
        screenshot: siteImage,
        image: siteUrl + "/brand/app-icon.png",
        isAccessibleForFree: true,
        applicationCategory: "UtilitiesApplication",
        operatingSystem: ["Windows", "macOS", "Linux"],
        downloadUrl: home + "download",
        offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
        sameAs: repository,
        license,
      },
      {
        "@type": "SoftwareSourceCode",
        name: "PrintBridge",
        codeRepository: repository,
        targetProduct: { "@id": appId },
        license,
      },
    );
  } else {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "PrintBridge", item: home },
        { "@type": "ListItem", position: 2, name, item: url },
      ],
    });
    const article = url.includes("/guide/") || url.endsWith("/technical");
    graph.push({
      "@type": article ? "TechArticle" : "WebPage",
      name,
      ...(article && { headline: name }),
      description,
      url,
      inLanguage: lang,
      about: { "@id": appId },
    });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

// Keep the full-text export in sync with the same bilingual Markdown readers see.
export async function writeGuideBundle({ srcDir, outDir, pages }: SiteConfig) {
  const sections = [await readFile(join(srcDir, "public/llms.txt"), "utf8")];
  for (const path of pages.filter(p => p.endsWith(".md") && p !== "404.md").sort()) {
    const url = canonicalUrl(path);
    const body = (await readFile(join(srcDir, path), "utf8"))
      .replace(/^---\r?\n[\s\S]*?\r?\n---\s*/, "")
      .replace(/<script setup>[\s\S]*?<\/script>|<ClientOnly>[\s\S]*?<\/ClientOnly>|<DownloadOptions \/>/g, "")
      .replace(/^::: warning (.+)$/gm, "### $1")
      .replace(/^:::$/gm, "")
      .replace(/\]\((\.{0,2}\/[^)\s]+)\)/g, (_, link) =>
        `](${new URL(link.replace(/\.md(?=#|$)/, ""), url)})`);
    sections.push(url + "\n\n" + body.trim());
  }
  await writeFile(join(outDir, "llms-full.txt"), sections.join("\n\n---\n\n") + "\n");
}
