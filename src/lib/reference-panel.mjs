/** Browser-only view preferences; never reads article or bookmark storage. */
export function panelPreferences(value) {
  const scale = Number.isFinite(value?.scale) ? Math.round(value.scale / 10) * 10 : 100;
  const width = Number.isFinite(value?.width) ? value.width : 420;
  return { version: 1, scale: Math.min(150, Math.max(70, scale)), width: Math.min(720, Math.max(320, width)) };
}
export function panelWidthBounds(viewport, leftRail = 220) {
  return { min: 320, max: Math.max(320, Math.min(720, Math.floor(viewport - leftRail - 560))) };
}
