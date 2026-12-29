import { essayCategories, essayCategoryPath } from "../data/essay-categories.mjs";
export const manualRoutes = ["", "about", "sitemap", "garden-notes", "career", "cases", "essays", ...essayCategories.map(essayCategoryPath)];
