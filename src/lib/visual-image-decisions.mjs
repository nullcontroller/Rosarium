// Explicit editorial decisions, separate from canonical imported manuscripts.
export const unadoptedInlineIllustrations = new Set([
  '/assets/imported/zenn/30150315b05f79f0.png',
  '/assets/imported/zenn/76ed12dcc7e5d7-cover.jpg',
]);
export function isInlineIllustrationAdopted(source) {
  const pathname = String(source ?? '').replace(/^\/Rosarium\//, '/');
  return !unadoptedInlineIllustrations.has(pathname);
}
