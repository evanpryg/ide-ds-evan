/**
 * Resolve a path inside `public/` against the deployment base path.
 * Required for GitHub Pages, where the site lives under `/<repo>/`.
 */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL || '/'
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`
}
