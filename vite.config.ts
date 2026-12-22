import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Base path resolution for GitHub Pages.
 *
 * - On GitHub Actions, GITHUB_REPOSITORY is "owner/repo", so the site is served
 *   from https://owner.github.io/repo/ and the base must be "/repo/".
 * - A user/organisation page ("owner.github.io") is served from the domain root.
 * - BASE_PATH overrides everything (custom domain -> BASE_PATH=/).
 */
function resolveBase(): string {
  const override = process.env.BASE_PATH
  if (override) return override.endsWith('/') ? override : `${override}/`

  const repository = process.env.GITHUB_REPOSITORY
  if (repository) {
    const name = repository.split('/')[1] ?? ''
    if (!name || name.endsWith('.github.io')) return '/'
    return `/${name}/`
  }

  return '/'
}

export default defineConfig({
  base: resolveBase(),
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
})
