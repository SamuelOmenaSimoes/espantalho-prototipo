import fs from "node:fs";
import { createHash } from "node:crypto";
const base = process.env.SITE_URL;
if (base && new URL(base).origin !== base)
  throw Error("SITE_URL must be origin");
let urls = [];
for (const path of fs
  .readdirSync("out", { recursive: true })
  .filter((x) => x.endsWith(".html"))) {
  const f = "out/" + path,
    s = fs.readFileSync(f, "utf8");
  const hashes = [...s.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
    .filter((x) => x[1])
    .map(
      (x) =>
        "'sha256-" + createHash("sha256").update(x[1]).digest("base64") + "'",
    );
  const csp =
    "default-src 'self'; base-uri 'none'; object-src 'none'; frame-src https://www.google.com; form-action 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; script-src 'self' " +
    hashes.join(" ");
  fs.writeFileSync(
    f,
    s.replace(
      "<head>",
      '<head><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="' +
        csp +
        '">',
    ),
  );
  if (
    path.endsWith("index.html") &&
    !/^(pneus\/.+\/|termos|privacidade|orcamento|404|_)/.test(path)
  )
    urls.push(path.replace("index.html", ""));
}
fs.writeFileSync(
  "out/robots.txt",
  base
    ? `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`
    : "User-agent: *\nDisallow: /\n",
);
if (base)
  fs.writeFileSync(
    "out/sitemap.xml",
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      urls.map((p) => "<url><loc>" + base + "/" + p + "</loc></url>").join("") +
      "</urlset>",
  );
fs.writeFileSync(
  "out/_headers",
  `/*
  X-Frame-Options: DENY
  Content-Security-Policy: frame-ancestors 'none'
  Strict-Transport-Security: max-age=31536000
  Referrer-Policy: no-referrer
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Content-Type-Options: nosniff
`,
);
