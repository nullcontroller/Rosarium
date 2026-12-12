/** Creation dates are author-approved Git first-appearance dates, never publication/update fallbacks. */
export function compareCreationDate(a, b) {
  const dateOrder = (b.data.created_at ?? "").localeCompare(a.data.created_at ?? "");
  return dateOrder || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
}

/** Essay indexes place series covers before standalone essays, then use the shared creation-date order. */
export function compareEssayOrder(a, b) {
  return Number(Boolean(b.data.series)) - Number(Boolean(a.data.series)) || compareCreationDate(a, b);
}
