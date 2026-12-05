/**
 * Turns a path inside public/ into a URL that respects the Vite base path,
 * so assets keep working under /CalendarioAdviento/ on GitHub Pages.
 */
export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}
