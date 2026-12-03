/**
 * Archive stats for the About panel, counted from the projects every time the
 * site builds. Nothing here needs editing when you add a project.
 */
import { siteConfig } from '../config/site.config';
import type { Project } from './projects';

export interface ArchiveStats {
  /** Year of the oldest entry. */
  since?: number;
  /** "NOV 2026": month of the newest entry. */
  latest?: string;
  /** Entries with at least one file to download (a build, project files, a PDF…). */
  downloads: number;
  /** Entries whose status is "Live". */
  live: number;
  /** Entries whose status says they're still being made ("In development", "In progress", "Ongoing"…). */
  inDevelopment: number;
  /** Entries per field, biggest first. Every category with "game" in it counts as Games. */
  fields: { label: string; count: number }[];
}

const monthFormatter = new Intl.DateTimeFormat(siteConfig.lang, { month: 'short', year: 'numeric', timeZone: 'UTC' });

/** A Markdown link on a line of its own to a file in the project folder (the site's download buttons). */
const DOWNLOAD_LINK = /^[ \t]*\[[^\]\n]+\]\((?:\.\/)?(?![a-z][a-z0-9+.-]*:)[^)\s]+\.(?!md\b|html?\b)[a-z0-9]{2,5}(?:\s+"[^"]*")?\)[ \t]*$/im;

const fieldOf = (category: string) => (/game/i.test(category) ? 'Games' : category.trim());

export function archiveStats(projects: Project[]): ArchiveStats {
  const byDate = [...projects].sort((a, b) => a.data.date.getTime() - b.data.date.getTime());
  const oldest = byDate[0];
  const newest = byDate[byDate.length - 1];

  const fieldCounts = new Map<string, number>();
  for (const p of projects) {
    const field = fieldOf(p.data.category);
    fieldCounts.set(field, (fieldCounts.get(field) ?? 0) + 1);
  }

  return {
    since: oldest?.data.date.getUTCFullYear(),
    latest: newest ? monthFormatter.format(newest.data.date).replace(/\./g, '').toUpperCase() : undefined,
    downloads: projects.filter((p) => DOWNLOAD_LINK.test(p.entry.body ?? '')).length,
    live: projects.filter((p) => /^\s*live\b/i.test(p.data.status ?? '')).length,
    inDevelopment: projects.filter((p) => /development|progress|ongoing|\bwip\b/i.test(p.data.status ?? '')).length,
    fields: [...fieldCounts]
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label)),
  };
}
