import assert from "node:assert/strict";

const base = (process.argv[2] || "http://127.0.0.1:3000").replace(/\/$/, "");
const urls = ["/", "/projects"];
const htmlByPath = new Map();
const files = new Set([
  "/CV-Yasser-Etebbai.pdf",
  "/portrait.webp",
  "/projects/onishi.webp",
  "/projects/fitspace.webp",
  "/opengraph-image",
  "/icon",
  "/apple-icon",
]);

async function read(path) {
  const response = await fetch(`${base}${path}`, {
    signal: AbortSignal.timeout(30000),
  });
  assert.equal(response.status, 200, `${path}: HTTP ${response.status}`);
  return response;
}

const sitemap = await (await read("/sitemap.xml")).text();
for (const match of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
  const path = new URL(match[1]).pathname;
  if (!urls.includes(path)) urls.push(path);
}
assert.equal(
  urls.length,
  14,
  "The sitemap must contain home, archive, and twelve projects",
);

for (const path of urls) {
  const response = await read(path);
  const html = await response.text();
  assert.match(response.headers.get("content-type"), /text\/html/);
  assert.equal(
    (html.match(/<h1(?:\s|>)/g) || []).length,
    1,
    `${path}: exactly one h1`,
  );
  assert.match(html, /<html[^>]*lang="fr"/, `${path}: French language`);
  assert.match(html, /<title>[^<]+<\/title>/, `${path}: title`);
  assert.match(html, /name="description"/, `${path}: description`);
  assert.match(html, /rel="canonical"/, `${path}: canonical`);
  assert.ok(/property="og:image"/.test(html), `${path}: social image`);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(
    ids.length,
    new Set(ids).size,
    `${path}: no duplicate element IDs`,
  );
  htmlByPath.set(path, html);
  console.log(`OK page ${path}`);
}

for (const [path, html] of htmlByPath) {
  for (const match of html.matchAll(/href="([^"]+)"/g)) {
    const href = match[1].replaceAll("&amp;", "&");
    if (!href.startsWith("/") && !href.startsWith("#")) continue;
    const url = new URL(href, `${base}${path}`);
    if (url.pathname.startsWith("/_next/")) {
      files.add(url.pathname + url.search);
      continue;
    }
    if (files.has(url.pathname) || url.pathname.endsWith(".pdf")) {
      files.add(url.pathname + url.search);
      continue;
    }
    const target = htmlByPath.get(url.pathname);
    assert.ok(target, `${path}: valid local target ${href}`);
    if (url.hash)
      assert.ok(
        target.includes(`id="${url.hash.slice(1)}"`),
        `${path}: valid anchor ${href}`,
      );
  }
}

for (const path of files) {
  const response = await read(path);
  const bytes = new Uint8Array(await response.arrayBuffer());
  assert.ok(bytes.length > 0, `${path}: nonempty file`);
  if (path.endsWith(".pdf"))
    assert.equal(
      new TextDecoder().decode(bytes.slice(0, 5)),
      "%PDF-",
      "CV is a real PDF",
    );
  if (
    /\.(webp)$/.test(path) ||
    ["/opengraph-image", "/icon", "/apple-icon"].includes(path)
  )
    assert.match(
      response.headers.get("content-type"),
      /^image\//,
      `${path}: image type`,
    );
}

const root = htmlByPath.get("/");
for (const id of ["projects", "about", "experience", "skills", "contact"])
  assert.ok(root.includes(`id="${id}"`), `Home section ${id}`);
assert.match(root, /application\/ld\+json/);
assert.match(root, /mailto:yasser\.etebbai@gmail\.com/);
assert.ok(root.includes("Mettre l’animation en pause"));
const robots = await (await read("/robots.txt")).text();
assert.match(robots, /Sitemap:/);
const missing = await fetch(`${base}/projects/this-project-does-not-exist`);
assert.equal(missing.status, 404, "Unknown projects return 404");
assert.match(await missing.text(), /Cette page n’existe pas/);
console.log(
  `\nVerified: ${urls.length} pages, ${files.size} assets, internal links, metadata, CV, sitemap, robots, and 404.`,
);
