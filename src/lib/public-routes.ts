import { essayCategories, essayCategoryPath } from "../data/essay-categories.mjs";
export const manualRoutes = ["", "about", "sitemap", "garden-notes", "career", "cases", "projects", "essays", ...essayCategories.map(essayCategoryPath)];
