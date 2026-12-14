import type { RequestHandler } from '@sveltejs/kit'

const SITE_URL = 'https://purify.svelte.page'

const ROUTES = [
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/docs', changefreq: 'weekly', priority: '0.9' }
] as const

export const GET: RequestHandler = () => {
    const today = new Date().toISOString().slice(0, 10)
    const urls = ROUTES.map(
        ({ path, changefreq, priority }) =>
            `  <url>\n    <loc>${SITE_URL}${path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`
    ).join('\n')

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`

    return new Response(xml, {
        headers: {
            'Content-Type': 'application/xml',
            'Cache-Control': 'max-age=0, s-maxage=3600'
        }
    })
}
