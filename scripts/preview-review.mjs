import fs from "node:fs";
import { spawnSync } from "node:child_process";
import { readReviewTargets } from "./review-targets.mjs";
const action = process.argv[2];
if (action && !["stop", "status", "logs"].includes(action))
  throw new Error("Use no argument, stop, status, or logs.");
if (!action) {
  if (!fs.existsSync("dist-review/index.html"))
    throw new Error(
      "Run npm run build and node scripts/build-review.mjs first.",
    );
  console.log("Local review: http://localhost:4325/ (127.0.0.1 only)");
  console.log(
    "Stop: node scripts/preview-review.mjs stop ; status: node scripts/preview-review.mjs status",
  );
  if (fs.existsSync("dist-review/review-build.json"))
    console.log(fs.readFileSync("dist-review/review-build.json", "utf8"));
}
const args = [
  "node_modules/astro/bin/astro.mjs",
  "preview",
  ...(action ? [action] : ["--background"]),
  "--host",
  "127.0.0.1",
  "--port",
  "4325",
];
const result = spawnSync(process.execPath, args, {
  env: {
    ...process.env,
    ASTRO_TELEMETRY_DISABLED: "1",
    ROSARIUM_DRAFT_PREVIEW: readReviewTargets().join(","),
  },
  stdio: "inherit",
});
if (result.error) throw result.error;
process.exit(result.status ?? 1);
