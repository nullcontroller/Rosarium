import fs from "node:fs";
import path from "node:path";
import { gunzipSync } from "node:zlib";

/** Enumerate build/source files in native readdir order. Do not follow directory symlinks.
 * Keep missing/unreadable roots fatal: quality checks must not silently inspect zero files.
 * @param {string} directory
 * @returns {string[]}
 */
export function walkFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? walkFiles(file) : [file];
  });
}

/** Read Pagefind's gzip fragments, retaining its prefix before the JSON payload.
 * Corrupt/missing input remains fatal, as in the original validators.
 * @param {string} root Built site root, not the fragment directory.
 * @returns {any[]}
 */
export function readSearchFragments(root) {
  const directory = path.join(root, "pagefind", "fragment");
  return fs.readdirSync(directory).map(file => {
    const text = gunzipSync(fs.readFileSync(path.join(directory, file))).toString("utf8");
    return JSON.parse(text.slice(text.indexOf("{")));
  });
}
