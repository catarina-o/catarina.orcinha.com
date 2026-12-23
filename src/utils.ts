import { getCollection, type CollectionEntry, type CollectionKey } from 'astro:content';

type Dated = { data: { date: Date; draft?: boolean } };

const byDateDesc = (a: Dated, b: Dated) => b.data.date.valueOf() - a.data.date.valueOf();

/** Published entries, newest first. Drafts show in `astro dev` only. */
export async function getPublished<C extends 'essays' | 'notes'>(
  collection: C,
): Promise<CollectionEntry<C>[]> {
  const entries = (await getCollection(collection)) as CollectionEntry<C>[];
  return entries
    .filter((e) => import.meta.env.DEV || !(e.data as { draft?: boolean }).draft)
    .sort(byDateDesc);
}

export async function getProjects(): Promise<CollectionEntry<'projects'>[]> {
  const entries = await getCollection('projects');
  return entries.sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}

export function readingTime(body = ''): string {
  const words = body.replace(/```[\s\S]*?```/g, '').split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}

const fmt = (opts: Intl.DateTimeFormatOptions) => (d: Date) =>
  // en-GB writes September as "Sept"; keep every month to three letters.
  new Intl.DateTimeFormat('en-GB', { ...opts, timeZone: 'UTC' }).format(d).replace('Sept', 'Sep');

export const formatDate = fmt({ day: 'numeric', month: 'short', year: 'numeric' });
export const formatDayMonth = fmt({ day: 'numeric', month: 'short' });
export const formatLong = fmt({ day: 'numeric', month: 'long', year: 'numeric' });

/** The most recent date anything on the site was written or updated. */
export async function lastTended(): Promise<Date> {
  const all: Dated[] = [
    ...(await getPublished('essays')),
    ...(await getPublished('notes')),
  ];
  const dates = all.flatMap((e) => {
    const d = e.data as { date: Date; updated?: Date };
    return d.updated ? [d.date, d.updated] : [d.date];
  });
  return dates.length ? new Date(Math.max(...dates.map((d) => d.valueOf()))) : new Date();
}

export type { CollectionKey };

/**
 * Text in the site's lowercase style, for places CSS can't reach (like the
 * browser tab title): everything lowercase except the word "I".
 */
export function toSiteCase(text: string): string {
  return text.toLowerCase().replace(/(?<![\p{L}\p{N}_])i(?![\p{L}\p{N}_])/gu, 'I');
}
