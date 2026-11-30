// Writes public/sitemap.xml before every build: static pages + every service and project slug.
// Slugs come from Sanity (same project the site reads); if it cannot be reached, from src/data/site.js.
import { writeFileSync } from 'node:fs'
import { services as staticServices, projects as staticProjects } from '../src/data/site.js'

const SITE = 'https://vrmengineeringsolutions.co.ke'
const projectId = (process.env.VITE_SANITY_PROJECT_ID || 'bbl7h451').trim()
const dataset = (process.env.VITE_SANITY_DATASET || 'production').trim()

async function slugs(type, fallback) {
  try {
    const q = encodeURIComponent(`*[_type == "${type}" && defined(slug.current)].slug.current`)
    const res = await fetch(`https://${projectId}.apicdn.sanity.io/v2025-01-01/data/query/${dataset}?query=${q}`, { signal: AbortSignal.timeout(8000) })
    const { result } = await res.json()
    if (Array.isArray(result) && result.length) return result.filter((s) => {
      const ok = /^[a-z0-9-]+$/i.test(s)
      if (!ok) console.warn(`sitemap: skipping ${type} slug "${s}" (not URL-safe, regenerate it in the CMS)`)
      return ok
    })
  } catch (e) {
    console.warn(`sitemap: Sanity unavailable for ${type} (${e.message}); using built-in content`)
  }
  return fallback.map((x) => x.slug)
}

const paths = [
  '/', '/about', '/team', '/careers', '/services', '/projects', '/contact',
  ...(await slugs('service', staticServices)).map((s) => `/services/${s}`),
  ...(await slugs('project', staticProjects)).map((s) => `/projects/${s}`),
]
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE}${p === '/' ? '' : p}</loc></url>`).join('\n')}
</urlset>
`
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml)
console.log(`sitemap: ${paths.length} URLs`)
