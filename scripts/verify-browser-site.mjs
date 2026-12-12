import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { load } from "cheerio";
import { brandAsset } from "../src/lib/brand-assets.mjs";
const root = process.argv[2] || "dist";
// Approved exception: icon-only manifest, not an app/worker restoration.
assert.deepEqual(JSON.parse(fs.readFileSync(path.join(root, "site.webmanifest"), "utf8")), {
  name: "Rosarium",
  display: "browser",
  icons: [{ src: "/" + brandAsset("icons/favicon-512.png"), sizes: "512x512", type: "image/png", purpose: "maskable" }],
});
for (const name of [
  "bookmarks.json",
  "bookmarks/index.html",
  "sw.js",
  "sw-staging.js",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-192.png",
  "icons/icon-maskable-512.png",
])
  assert(
    !fs.existsSync(path.join(root, name)),
    "Retired asset must not be shipped: " + name,
  );
const walk = (d) =>
  fs
    .readdirSync(d, { withFileTypes: true })
    .flatMap((e) =>
      e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)],
    );
let pages = 0;
for (const file of walk(root)) {
  if (file.endsWith(".html")) {
    const $ = load(fs.readFileSync(file, "utf8"));
    assert.equal(
      $(
        'meta[name="apple-mobile-web-app-capable"],meta[name="apple-mobile-web-app-title"],meta[name="application-name"],[data-page-reload],[data-pwa-status]',
      ).length,
      0,
      file,
    );
    if ($('link[rel="icon"]').length) {
      assert.equal($('link[rel="manifest"]').length, 1, file);
      assert.equal($('link[rel="manifest"]').attr("href"), "/site.webmanifest", file);
    }
    for (const script of $("script:not([src])").toArray())
      assert(
        !/serviceWorker\s*\.\s*register\s*\(/.test($(script).text()),
        file,
      );
    assert.equal($('[data-bookmark-toggle],[data-bookmarks-open],#bookmark-panel,[data-bookmark-list]').length, 0, file);
    assert.equal($('#right-sidebar,[data-right-sidebar-toggle],.reference-sidebar').length, 0, file);
    pages++;
  } else if (
    file.endsWith(".js") &&
    !file.includes(path.sep + "pagefind" + path.sep)
  )
    assert(
      !/serviceWorker\s*\.\s*register\s*\(|beforeinstallprompt/.test(
        fs.readFileSync(file, "utf8"),
      ),
      file,
    );
}
for (const file of walk(root).filter(file => /\.(?:js|css)$/.test(file) && !file.includes(path.sep + "pagefind" + path.sep))) {
  assert(!/rosarium\.bookmarks|bookmarks\.json|bookmark-panel|bookmark-toggle|bookmark-icon-button|rosarium-right-sidebar-closed|data-right-sidebar-toggle|right-sidebar-open/.test(fs.readFileSync(file, "utf8")), `Retired reading feature code remains: ${file}`);
}
if (root === "dist-review")
  assert.match(
    fs.readFileSync(path.join(root, "robots.txt"), "utf8"),
    /Disallow: \/(?:\r?\n|$)/,
  );
console.log(
  "Browser-only audit: " +
    pages +
    " HTML; browser-only icon manifest, no worker, install/update control or retired PWA assets.",
);
