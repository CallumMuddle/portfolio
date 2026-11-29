/**
 * Content collections: the rules each Markdown file's frontmatter must follow.
 * If a project has a typo (for example a missing title), the build stops and
 * tells you which file and which field to fix.
 *
 * Empty fields are fine: Obsidian writes an empty property as `null`, which is
 * treated as "not set".
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Optional field that also accepts null/empty (Obsidian-friendly). */
const optional = <T extends z.ZodType>(schema: T) =>
  schema.nullish().transform((value) => value ?? undefined);

const optionalText = optional(z.coerce.string().trim()).transform((v) => (v ? v : undefined));

const textList = z
  .array(z.coerce.string())
  .nullish()
  .transform((value) => (value ?? []).map((v) => v.trim()).filter(Boolean));

const cssPosition = optional(z.string()).transform((v) => v ?? 'center');

const projects = defineCollection({
  // One folder per project: src/content/projects/<folder>/index.md
  // The folder name becomes the page address: /projects/<folder>/
  // Folders starting with "_" are ignored.
  loader: glob({
    pattern: '[!_]*/index.md',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.split('/')[0]!,
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      displayDate: optionalText,
      category: z.string(),
      description: z.string(),
      status: optionalText,

      cover: optional(image()),
      coverAlt: optionalText,
      coverPosition: cssPosition,
      /** amber = tinted at rest, full colour on hover. none = always full colour. */
      coverTint: optional(z.enum(['amber', 'none'])).transform((v) => v ?? 'amber'),

      background: optional(image()),
      backgroundPosition: cssPosition,
      backgroundOverlay: optional(z.number().min(0).max(1)),
      backgroundTint: optional(z.enum(['amber', 'mono', 'none'])).transform((v) => v ?? 'amber'),

      accent: optional(
        z
          .string()
          .regex(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i, 'accent must be a hex colour in quotes, like "#FFB347"'),
      ),
      skills: textList,
      links: z
        .array(z.object({ label: z.string(), url: z.string() }))
        .nullish()
        .transform((v) => v ?? []),
      featured: optional(z.boolean()).transform((v) => v ?? false),
      draft: optional(z.boolean()).transform((v) => v ?? false),
      entryId: optional(z.number().int().positive()),
    }),
});

const about = defineCollection({
  loader: glob({ pattern: 'index.md', base: './src/content/about', generateId: () => 'about' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      handle: optionalText,
      role: optionalText,
      location: optionalText,
      status: optionalText,
      interests: textList,
      expertise: textList,
      portrait: optional(image()),
      portraitAlt: optionalText,
      /** Optional CV / résumé file in the about folder, e.g. ./cv.pdf */
      cv: optionalText,
      cvLabel: optionalText,
    }),
});

const contact = defineCollection({
  loader: glob({ pattern: 'index.md', base: './src/content/contact', generateId: () => 'contact' }),
  schema: z.object({
    heading: optionalText,
    email: optionalText,
    gitlab: optionalText,
    github: optionalText,
    linkedin: optionalText,
    itch: optionalText,
    other: z
      .array(z.object({ label: z.string(), url: z.string() }))
      .nullish()
      .transform((v) => v ?? []),
  }),
});

export const collections = { projects, about, contact };
