/** QA-only adapter. Reuse the installed browser tool; never install dependencies. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
let runtime;
const configured = process.env.ROSARIUM_PLAYWRIGHT_MODULE;
if (configured) {
  runtime = await import(configured.startsWith('file:') ? configured : pathToFileURL(path.resolve(configured)).href);
} else {
  try { runtime = await import('playwright'); }
  catch (error) {
    if (error.code !== 'ERR_MODULE_NOT_FOUND') throw error;
    const installed = path.join(os.homedir(), '.cache', 'codex-runtimes', 'codex-primary-runtime', 'dependencies', 'node', 'node_modules', 'playwright', 'index.mjs');
    if (!fs.existsSync(installed)) throw new Error('Set ROSARIUM_PLAYWRIGHT_MODULE to an existing Playwright module. No package is installed by this adapter.');
    runtime = await import(pathToFileURL(installed).href);
  }
}
export const { chromium, firefox, webkit } = runtime;
