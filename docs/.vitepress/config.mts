import { defineConfig } from "vitepress";
import { canonicalUrl, siteImage, siteUrl, structuredData, writeGuideBundle } from "./seo";
import release from "../public/releases/latest.json";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "PrintBridge",
  description: "开源本机打印 Agent，让 Web 应用稳定下发静默打印",
  cleanUrls: true,
  buildEnd: writeGuideBundle,
  sitemap: {
    hostname: siteUrl,
  },
  head: [
    ["link", { rel: "icon", type: "image/png", href: "/brand/app-icon.png" }],
    // Only redirect new arrivals so switching to English and reloading still work.
    ["script", {}, `
      if (location.pathname === "/" &&
          !document.referrer.startsWith(location.origin + "/") &&
          performance.getEntriesByType("navigation")[0]?.type === "navigate") {
        const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
        if (languages.some(lang => /^zh(-|$)/i.test(lang))) {
          location.replace("/zh-CN/" + location.search + location.hash);
        }
      }
    `],
  ],
  transformPageData(pageData) {
    let title = "PrintBridge";
    if (pageData.frontmatter.titleTemplate === false && pageData.title) {
      title = pageData.title;
    } else if (pageData.title) {
      title = `${pageData.title} | PrintBridge`;
    }
    const description =
      pageData.description ||
      pageData.frontmatter.description ||
      "PrintBridge is an open-source local print agent for web applications.";
    const url = canonicalUrl(pageData.relativePath);
    const relativePath = pageData.relativePath.replace(/^zh-CN\//, "");
    const enUrl = canonicalUrl(relativePath);
    const zhUrl = canonicalUrl("zh-CN/" + relativePath);

    const lang = url === zhUrl ? "zh-CN" : "en";
    const imageAlt = lang === "en" ? "PrintBridge printer settings" : "PrintBridge 打印机设置";
    if (pageData.relativePath.endsWith("download.md")) {
      pageData.frontmatter.releaseVersion = release.version;
    }

    pageData.frontmatter.head ??= [];
    pageData.frontmatter.head.push(
      ["link", { rel: "canonical", href: url }],
      ["link", { rel: "alternate", hreflang: "en", href: enUrl }],
      ["link", { rel: "alternate", hreflang: "zh-CN", href: zhUrl }],
      ["link", { rel: "alternate", hreflang: "x-default", href: enUrl }],
      ["script", { type: "application/ld+json" }, structuredData(url, lang, pageData.title, description)],
      ["meta", { property: "og:type", content: "website" }],
      ["meta", { property: "og:locale", content: lang === "en" ? "en_US" : "zh_CN" }],
      ["meta", { property: "og:site_name", content: "PrintBridge" }],
      ["meta", { property: "og:title", content: title }],
      ["meta", { property: "og:description", content: description }],
      ["meta", { property: "og:url", content: url }],
      ["meta", { property: "og:image", content: siteImage }],
      ["meta", { property: "og:image:width", content: "960" }],
      ["meta", { property: "og:image:height", content: "680" }],
      ["meta", { property: "og:image:alt", content: imageAlt }],
      ["meta", { name: "twitter:card", content: "summary_large_image" }],
      ["meta", { name: "twitter:title", content: title }],
      ["meta", { name: "twitter:description", content: description }],
      ["meta", { name: "twitter:image", content: siteImage }],
      ["meta", { name: "twitter:image:alt", content: imageAlt }],
    );
  },
  locales: {
    root: {
      label: "English",
      lang: "en",
      title: "PrintBridge",
      description:
        "PrintBridge is an open-source local print agent that enables silent printing from web applications to local printers. Supports PDF, Office, ESC/POS, ZPL and raw printer commands.",
      themeConfig: {
        logo: {
          src: "/brand/app-icon.png",
          alt: "PrintBridge",
        },
        nav: [
          { text: "Home", link: "/" },
          { text: "Live Demo", link: "/demo" },
          { text: "Download", link: "/download" },
          { text: "Quick Start", link: "/guide/getting-started" },
          { text: "SDK", link: "/guide/sdk" },
          { text: "Remote Tasks", link: "/guide/remote-tasks" },
          { text: "Deployment", link: "/guide/deployment" },
          { text: "Technical Docs", link: "/technical" },
        ],
        sidebar: {
          "/": [
            {
              text: "Get Started",
              items: [
                { text: "Download", link: "/download" },
                { text: "Quick Start", link: "/guide/getting-started" },
                { text: "SDK Integration", link: "/guide/sdk" },
                { text: "Live Demo", link: "/demo" },
                { text: "Remote Tasks", link: "/guide/remote-tasks" },
              ],
            },
            {
              text: "Deployment and Security",
              items: [
                {
                  text: "Deployment and Configuration",
                  link: "/guide/deployment",
                },
                { text: "Security Boundaries", link: "/guide/security" },
              ],
            },
            {
              text: "Reference",
              items: [
                { text: "Technical Docs", link: "/technical" },
                { text: "FAQ", link: "/faq" },
              ],
            },
          ],
        },
      },
    },
    "zh-CN": {
      label: "中文",
      lang: "zh-CN",
      title: "PrintBridge",
      description:
        "PrintBridge 是一个开源本地打印代理，让 Web 应用实现向本地打印机的静默打印。支持 PDF、Office 文档、ESC/POS、ZPL 以及原始打印指令。",
      themeConfig: {
        logo: {
          src: "/brand/app-icon.png",
          alt: "PrintBridge",
        },
        nav: [
          { text: "首页", link: "/zh-CN/" },
          { text: "在线示例", link: "/zh-CN/demo" },
          { text: "下载", link: "/zh-CN/download" },
          { text: "快速开始", link: "/zh-CN/guide/getting-started" },
          { text: "SDK 接入", link: "/zh-CN/guide/sdk" },
          { text: "远程任务", link: "/zh-CN/guide/remote-tasks" },
          { text: "部署", link: "/zh-CN/guide/deployment" },
          { text: "技术文档", link: "/zh-CN/technical" },
        ],
        sidebar: {
          "/zh-CN/": [
            {
              text: "开始使用",
              items: [
                { text: "下载", link: "/zh-CN/download" },
                { text: "快速开始", link: "/zh-CN/guide/getting-started" },
                { text: "SDK 接入", link: "/zh-CN/guide/sdk" },
                { text: "在线示例", link: "/zh-CN/demo" },
                { text: "远程任务", link: "/zh-CN/guide/remote-tasks" },
              ],
            },
            {
              text: "部署与安全",
              items: [
                { text: "部署与配置", link: "/zh-CN/guide/deployment" },
                { text: "安全边界", link: "/zh-CN/guide/security" },
              ],
            },
            {
              text: "技术参考",
              items: [
                { text: "技术文档", link: "/zh-CN/technical" },
                { text: "常见问题", link: "/zh-CN/faq" },
              ],
            },
          ],
        },
      },
    },
  },
  themeConfig: {
    logo: {
      src: "/brand/app-icon.png",
      alt: "PrintBridge",
    },
    nav: [{ text: "Home", link: "/" }],
    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/vergil-lai/print-bridge",
      },
    ],
  },
});
