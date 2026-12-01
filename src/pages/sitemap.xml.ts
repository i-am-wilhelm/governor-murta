// /sitemap.xml, from the route list (src/lib/routes.ts): BackGold's pages
// with the date each last changed there, and the topic pages kept in code
// with their own. It takes the place of @backgold/astro's sitemap (turned
// off in astro.config.mjs), which knows BackGold's pages only.
import type { APIRoute } from 'astro'
import { getBackgold } from '@backgold/astro/server'
import { routesFor } from '../lib/routes'

export const prerender = false

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')

export const GET: APIRoute = async (context) => {
  const bg = await getBackgold(context)
  if (bg.setup) return new Response('The site is not configured.\n', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } })
  const routes = await routesFor(bg.client, bg.siteUrl)
  const lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
  for (const r of routes) {
    lines.push(`  <url><loc>${escape(`${bg.siteUrl}${r.path}`)}</loc>${r.lastmod ? `<lastmod>${r.lastmod}</lastmod>` : ''}</url>`)
  }
  lines.push('</urlset>', '')
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
