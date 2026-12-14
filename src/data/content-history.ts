import { publicationDate } from "../lib/publication-date.ts";
export { unknownPublicationDate } from "../lib/publication-date.ts";
import { recentGrowth, growthChangeTargets, growthChangeText } from "./recent-growth.ts";

export interface HistoryEvent {
  date: string | null;
  type: "published" | "republished" | "revised" | "integrated" | "retired";
  text?: string;
}
interface PublicationData {
  layer?: string;
  updated_at?: string | null;
  last_updated?: string;
  update_note?: string;
  published_at?: string | null;
  republished_at?: string;
  publication_date_basis?: "fallback";
  source?: { published_at?: string | null; publication_month?: string | null };
}


/** Only curated, reader-facing changes; file timestamps are not publication dates. */
export function contentHistory(id: string, data: PublicationData): HistoryEvent[] {
  const changes = recentGrowth.flatMap(entry => entry.changes.flatMap(change => {
    if (!growthChangeTargets(change).includes(id)) return [];
    const text = growthChangeText(change);
    const type = typeof change === "string" ? undefined : change.action;
    if (!type) return [];
    return [{ date: entry.date, type, text: text.replace(/^(?:新規公開|改訂|統合|退役)。\s*/, "") }];
  }));
  const recordedPublication = changes.filter(event => event.type === "published").sort((a,b) => a.date.localeCompare(b.date))[0];
  const noteDate = (data.last_updated ?? data.updated_at)?.match(/^\d{4}-\d{2}-\d{2}/)?.[0];
  if (data.update_note && noteDate) {
    const existing = changes.find(event => event.date === noteDate && event.type === "revised");
    if (existing) {
      if (!existing.text.includes(data.update_note)) existing.text += "\n" + data.update_note;
    } else changes.push({ date: noteDate, type: "revised", text: data.update_note });
  }
  const date = publicationDate(data, recordedPublication?.date);
  // Verified dates/months take precedence. The fallback is an explicit operating
  // convention, never a date inferred from updated_at or an import commit.
  return [
    { date, type: "published", text: recordedPublication?.date === date ? recordedPublication.text : undefined },
    ...changes.filter(event => event.type !== "published" || event.date !== date)
      .map(event => event.type === "published" && event.date === data.republished_at ? {...event,type:"republished" as const} : event)
      .sort((a, b) => a.date.localeCompare(b.date)),
  ];
}
