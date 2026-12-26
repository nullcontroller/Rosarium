/** Recolour only source-owned SVGs rendered by the current build.
 * Read existing theme tokens; never touch labels, geometry, or unused assets.
 * Run after build: node scripts/visual-flow-palette.mjs [--write]
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { load } from 'cheerio';
import { createHash } from 'node:crypto';

const roles = {
  light: {
    accent: ['#145b4f', '#165f54'],
    ink: ['#243439', '#1d3032'],
    muted: ['#4a6057', '#4a6262'],
    line: ['#718b7e', '#9eafa4', '#657a77'],
    soft: ['#f1f6f2', '#e0ece4'],
    surface: ['#f5f7f1', '#f5f8f2'],
  },
  dark: {
    accent: ['#92d5c1', '#9bd0bb', '#96d1c2'],
    ink: ['#e3ece8', '#deebe6', '#edf5ef'],
    muted: ['#a6b9ba', '#bfd2ce'],
    line: ['#637b79', '#92aa9e', '#92aaa5'],
    soft: ['#20332d', '#283f3e'],
    surface: ['#1c282c', '#1c2b2e'],
  },
};

export function diagramPalette(css, theme, asset = '') {
  const block = theme === 'dark'
    ? css.match(/@media \(prefers-color-scheme: dark\)\s*\{\s*:root\s*\{([^}]+)\}/)?.[1]
    : css.match(/:root\s*\{([^}]+)\}/)?.[1];
  if (!block) throw new Error(`Missing ${theme} theme tokens`);
  return Object.fromEntries(Object.entries(roles[theme]).flatMap(([role, colors]) => {
    const value = block.match(new RegExp(`--${role === 'line' && theme === 'light' ? 'muted' : role}:\\s*(#[a-f0-9]{6})`, 'i'))?.[1];
    if (!value) throw new Error(`Missing --${role}`);
    // Benefit curves and human-role marks use green as an identifier, not decoration.
    const semantic = role === 'accent' && /(?:it-investment-lifetime|ecrs-handoff)-/.test(asset);
    return colors.map(color => [color, semantic ? color : value]);
  }));
}

export function recolorSvg(svg, palette) {
  // Only colour-valued attributes and CSS declarations. Text nodes stay literal.
  const recolor = text => text.replace(/#[a-fA-F0-9]{6}\b/g, color => palette[color.toLowerCase()] ?? color);
  const result = svg.replace(/<style\b[^>]*>[\s\S]*?<\/style>/g, recolor)
    .replace(/\b(?:fill|stroke|color|stop-color|flood-color|style)="[^"]*"/g, recolor);
  if (colorInvariantSvg(result) !== colorInvariantSvg(svg)) throw new Error('Non-colour SVG content changed');
  return result;
}

// Keep all non-colour CSS, geometry and literal labels in the preservation hash.
export function colorInvariantSvg(svg) {
  const neutral = text => text.replace(/#[a-fA-F0-9]{6}\b/g, '#COLOR');
  return svg.replace(/<style\b[^>]*>[\s\S]*?<\/style>/g, neutral)
    .replace(/\b(?:fill|stroke|color|stop-color|flood-color|style)="[^"]*"/g, neutral)
    .replaceAll('\r\n', '\n');
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry =>
    entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]);
}

export function renderedSvgAssets(buildDir = 'dist') {
  const assets = new Set();
  for (const file of walk(buildDir).filter(file => file.endsWith('.html'))) {
    const $ = load(fs.readFileSync(file, 'utf8'));
    if ($('meta[http-equiv="refresh"]').length) continue;
    const canonical = $('link[rel="canonical"]').attr('href');
    if (!canonical) continue;
    const route = new URL(canonical).pathname;
    const relative = path.relative(buildDir, file).replaceAll('\\', '/');
    if (relative !== (route === '/' ? 'index.html' : `${route.slice(1)}index.html`)) continue;
    $('main img').each((_, img) => {
      const asset = $(img).attr('src');
      if (asset?.startsWith('/diagrams/') && asset.endsWith('.svg')) assets.add(asset);
    });
  }
  return [...assets].sort();
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const css = fs.readFileSync('src/styles/global.css', 'utf8');
  // Light borders use --muted to retain graphical contrast on --soft.
  const changed = [];
  for (const asset of renderedSvgAssets()) {
    const file = `public${asset}`, original = fs.readFileSync(file, 'utf8');
    const theme = asset.endsWith('-dark.svg') ? 'dark' : 'light';
    const next = recolorSvg(original, diagramPalette(css, theme, asset));
    if (next === original) continue;
    if (process.argv.includes('--write')) fs.writeFileSync(file, next);
    changed.push(asset);
  }
  console.log(JSON.stringify({ write: process.argv.includes('--write'), changed }, null, 2));
}
