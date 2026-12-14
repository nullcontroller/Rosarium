/** Creation dates are author-approved Git first-appearance dates, never publication/update fallbacks. */
export function compareCreationDate(a, b) {
  const dateOrder = (b.data.created_at ?? "").localeCompare(a.data.created_at ?? "");
  return dateOrder || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
}

/** Essay lists use the same creation-date order as every other article list. */
export const compareEssayOrder = compareCreationDate;
