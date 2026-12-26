import { isDraftPreview } from './draft-preview.mjs';
export const businessArchitectureId = 'essays/business-value-and-business-architecture';
export const businessArchitectureRelated = new Set([
  'essays/ai-investment-and-organizational-judgment',
  'essays/ai-capability-and-organization',
  'essays/from-ai-efficiency-to-value',
]);
// Selected review output only until publication; normal publication then uses the same links.
export const businessArchitectureVisible = (entry, selectedIds = '') => Boolean(entry && entry.id === businessArchitectureId && (
  (entry.data.status !== 'draft' && entry.data.public !== false && entry.data.lifecycle !== 'retired') || isDraftPreview(entry, selectedIds)
));
