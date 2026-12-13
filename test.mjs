import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
const routes = readdirSync("out", { recursive: true }).filter(
  (p) => p.endsWith("index.html") && !/^(404|_)/.test(p),
);
test("Exportação inclui as principais páginas", () => {
  for (const path of [
    "",
    "pneus/",
    "rodas/",
    "galeria/",
    "servicos/",
    "orcamento/",
    "nossa-loja/",
    "como-chegar/",
  ])
    assert.ok(routes.includes(path + "index.html"), path);
});
for (const path of routes)
  test(path, () => {
    const html = readFileSync("out/" + path, "utf8");
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /property="og:title"/);
    assert.equal([...html.matchAll(/<h1[ >]/g)].length, 1);
    for (const [, url] of html.matchAll(/(?:src|href)="(\/[^"?#]*)/g)) {
      assert.ok(
        existsSync(
          "out" +
            decodeURIComponent(url) +
            (url.endsWith("/") ? "index.html" : ""),
        ),
        url,
      );
    }
  });
if (existsSync("out/sitemap.xml")) {
  test("Sitemap contém somente páginas públicas", () => {
    const sitemap = readFileSync("out/sitemap.xml", "utf8");
    assert.doesNotMatch(
      sitemap,
      /\/(404|_not-found|orcamento|privacidade|termos)\//,
    );
    assert.match(sitemap, /\/pneus\/<\/loc>/);
  });
}
