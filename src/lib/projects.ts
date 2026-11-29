/**
 * Turns the projects collection into what the site needs: published projects,
 * newest first, numbered, and grouped by year. Nothing here needs editing when
 * you add a project.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { siteConfig } from '../config/site.config';
import { projectUrl } from './url';

export type ProjectEntry = CollectionEntry<'projects'>;

export interface Project {
  id: string;
  data: ProjectEntry['data'];
  entry: ProjectEntry;
  url: string;
  year: number;
  /** 1-based number, oldest = 1 (or the pinned `entryId`). */
  entryNumber: number;
  /** "ENTRY 004" */
  entryLabel: string;
  /** "004" */
  entryCode: string;
  /** "29 NOV 2026" or the custom displayDate. */
  dateLabel: string;
  /** ISO date for <time datetime> */
  isoDate: string;
}

export interface YearGroup {
  year: number;
  projects: Project[];
}

const dateFormatter = new Intl.DateTimeFormat(siteConfig.lang, {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export const formatDate = (date: Date) => dateFormatter.format(date).replace(/\./g, '').toUpperCase();

const isVisible = (entry: ProjectEntry) =>
  !entry.data.draft || (import.meta.env.DEV && siteConfig.timeline.showDraftsInDev);

let cache: Promise<Project[]> | undefined;

/** All published projects, newest first. */
export function getProjects(): Promise<Project[]> {
  cache ??= (async () => {
    const entries = (await getCollection('projects')).filter(isVisible);

    // Number entries chronologically (oldest = 001) unless pinned with entryId.
    const oldestFirst = [...entries].sort(
      (a, b) => a.data.date.getTime() - b.data.date.getTime() || a.data.title.localeCompare(b.data.title),
    );
    const numbers = new Map<string, number>();
    oldestFirst.forEach((entry, index) => numbers.set(entry.id, entry.data.entryId ?? index + 1));

    const digits = siteConfig.timeline.entryDigits;
    return oldestFirst.reverse().map((entry) => {
      const entryNumber = numbers.get(entry.id)!;
      const entryCode = String(entryNumber).padStart(digits, '0');
      return {
        id: entry.id,
        data: entry.data,
        entry,
        url: projectUrl(entry.id),
        year: entry.data.date.getUTCFullYear(),
        entryNumber,
        entryCode,
        entryLabel: `ENTRY ${entryCode}`,
        dateLabel: entry.data.displayDate ?? formatDate(entry.data.date),
        isoDate: entry.data.date.toISOString().slice(0, 10),
      };
    });
  })();
  return cache;
}

/** Projects grouped by year, newest year first. */
export function groupByYear(projects: Project[]): YearGroup[] {
  const groups: YearGroup[] = [];
  for (const project of projects) {
    const last = groups.at(-1);
    if (last && last.year === project.year) last.projects.push(project);
    else groups.push({ year: project.year, projects: [project] });
  }
  return groups;
}

/** Small status vocabulary → LED style. Anything else still shows, as "other". */
export function statusKind(status?: string): 'complete' | 'active' | 'paused' | 'archived' | 'other' {
  const s = (status ?? '').toLowerCase();
  if (/complete|released|finished|shipped|done/.test(s)) return 'complete';
  if (/progress|development|prototype|active|ongoing|wip/.test(s)) return 'active';
  if (/hold|paused|hiatus/.test(s)) return 'paused';
  if (/archiv|cancel|abandon/.test(s)) return 'archived';
  return 'other';
}
