import { defineConfig } from "astro/config";
import { referenceSearchBuild } from "./scripts/reference-search-build.mjs";
import { pwaBuild } from "./scripts/pwa-build.mjs";
import { unified } from "@astrojs/markdown-remark";
import directive from "remark-directive";
import math from "remark-math";
import katex from "rehype-katex";
import {
  semanticDirectives,
  localUrls,
} from "./src/lib/markdown.mjs";
export default defineConfig({
  integrations: [referenceSearchBuild(), pwaBuild()],
  site: "https://rosarium-tech.com",
  trailingSlash: "always",
  // Review output is isolated from the ordinary production build.
  outDir: process.env.ROSARIUM_DRAFT_PREVIEW ? "./dist-review" : "./dist",
  markdown: {
    processor: unified({
      remarkPlugins: [directive, semanticDirectives, math],
      rehypePlugins: [localUrls, katex],
      syntaxHighlight: "shiki",
      shikiConfig: { themes: { light: "github-light", dark: "github-dark" } },
    }),
  },
});
