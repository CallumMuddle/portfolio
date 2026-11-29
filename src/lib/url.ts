/**
 * Base-path-safe links. Always build internal links with these helpers so the
 * site works both at the domain root and in a GitLab Pages sub-folder.
 */
const rawBase = import.meta.env.BASE_URL;
export const BASE = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

/** url('projects/foo/') → '/portfolio/projects/foo/' (or '/projects/foo/'). */
export function url(path = ''): string {
  const clean = path.replace(/^\/+/, '');
  return `${BASE}${clean}`;
}

/** Link to a homepage section, e.g. homeSection('timeline') → '/#timeline'. */
export const homeSection = (id: string) => `${BASE}#${id}`;

export const projectUrl = (id: string) => url(`projects/${id}/`);
