// /llms.txt: the campaign in plain facts for answer engines
// (src/lib/campaign.ts, llmsText). Its Pages list is the sitemap's route
// list, so the two always name the same pages. It takes the place of
// @backgold/astro's llms.txt (turned off in astro.config.mjs).
import type { APIRoute } from 'astro'
import { getBackgold } from '@backgold/astro/server'
import { llmsText } from '../lib/campaign'
import { routesFor } from '../lib/routes'

export const prerender = false

export const GET: APIRoute = async (context) => {
  const bg = await getBackgold(context)
  if (bg.setup) return new Response('The site is not configured.\n', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } })
  const routes = await routesFor(bg.client, bg.siteUrl)
  return new Response(llmsText(routes), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
