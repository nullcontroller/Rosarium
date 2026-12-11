import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";

test("abolished dictionaries and their dedicated panel are absent", () => {
  for(const file of ["src/pages/reference.astro","src/components/ReferencePanel.astro","src/components/ReferenceSearch.astro","src/styles/reference-search.css","src/lib/reference.ts"])
    assert(!fs.existsSync(file),file);
  assert(!fs.existsSync("src/content/reference/glossary.md"));
  assert(!fs.existsSync("src/content/reference/mathematical-reference.md"));
});
test("normal site search, mathematical rendering and ordinary TOC survive dictionary removal", () => {
  const config=fs.readFileSync("astro.config.mjs","utf8");
  assert(config.includes('"remark-math"'));
  assert(config.includes('"rehype-katex"'));
  assert(!config.includes("referenceSearchBuild"));
  for(const file of ["src/components/GlobalSearch.astro","src/lib/page-contents.mjs"])
    assert(fs.existsSync(file),file);
});

test("right panel implementation and saved-view preferences are retired", () => {
  for(const file of ["src/components/RightSidebarControls.astro", "src/lib/reference-panel.mjs"]) assert(!fs.existsSync(file),file);
  const layout=fs.readFileSync("src/layouts/Site.astro","utf8");
  assert(!/right-sidebar|rightSidebar|RightSidebarControls/.test(layout));
  assert(layout.includes("pageOpening(contents.html, pageHeadings, bookNavigation"));
});
