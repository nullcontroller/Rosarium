import type { APIRoute } from "astro";
import { brandAsset } from "../lib/brand-assets.mjs";

// Shortcut icon metadata only: keep ordinary browser navigation, with no worker.
export const GET: APIRoute = () => new Response(JSON.stringify({
  name: "Rosarium",
  display: "browser",
  icons: [{
    src: "/" + brandAsset("icons/favicon-512.png"),
    sizes: "512x512",
    type: "image/png",
    purpose: "maskable",
  }],
}), { headers: { "Content-Type": "application/manifest+json; charset=utf-8" } });
