import assert from "node:assert/strict";
import test from "node:test";
import { onRequest } from "../functions/_middleware.js";

const legacy = "https://printbridge.pages.dev";
const site = "https://printbridge.vergil.page";

function route(url, method = "GET") {
  return onRequest({ request: new Request(url, { method }), next: () => "pass" });
}

test("moves legacy pages to the custom domain in one redirect", () => {
  for (const [from, to] of [
    ["/", "/"],
    ["/zh-CN/index.html", "/zh-CN/"],
    ["/guide/sdk.html?src=web", "/guide/sdk?src=web"],
    ["/zh-CN/download", "/zh-CN/download"],
    ["/sitemap.xml", "/sitemap.xml"],
  ]) {
    const response = route(legacy + from);
    assert.equal(response.status, 301);
    assert.equal(response.headers.get("location"), site + to);
  }
});

test("preserves production, previews, update endpoints and existing package sources", () => {
  assert.equal(route(site + "/faq"), "pass");
  assert.equal(route("https://preview.printbridge.pages.dev/"), "pass");
  assert.equal(route(legacy + "/faq", "POST"), "pass");
  for (const path of ["/apt/dists/stable/InRelease", "/rpm/printbridge.repo", "/releases/latest.json", "/install.ps1"]) {
    assert.equal(route(legacy + path, "HEAD"), "pass");
  }
});
